const assert = require('node:assert/strict');
const { once } = require('node:events');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { createServer } = require('../dist/server/app.js');

test('saving core rules preserves the original config file and other fields', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'agentforge-studio-'));
  const configPath = path.join(directory, '.agentforge.json');
  const original = {
    version: '1.0.0',
    name: 'Studio test',
    targets: ['codex'],
    rules: { core: ['First rule.'], testing: ['Keep this testing rule.'] }
  };
  await fs.writeFile(configPath, JSON.stringify(original));
  const server = createServer(directory).listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const route = `http://127.0.0.1:${server.address().port}/api/config/core`;
    const patch = rules => fetch(route, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ rules })
    });
    assert.equal((await patch([5])).status, 400);
    const valid = await patch(['Updated core rule.']);
    assert.equal(valid.status, 200);
    assert.deepEqual(await valid.json(), { success: true });
    const current = JSON.parse(await fs.readFile(configPath, 'utf8'));
    assert.deepEqual(current.rules, {
      core: ['Updated core rule.'],
      testing: original.rules.testing
    });
    assert.equal(current.name, original.name);
    assert.deepEqual(current.targets, original.targets);
    assert.deepEqual(await fs.readdir(directory), ['.agentforge.json']);
  } finally {
    const closed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections();
    await closed;
    await fs.rm(directory, { recursive: true, force: true });
  }
});
