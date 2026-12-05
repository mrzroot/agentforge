<p align="center"><a href="https://mrzroot.github.io/agentforge/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/mrz-banner-dark.svg"><img src=".github/assets/mrz-banner-light.svg" alt="AgentForge: One rules file for every AI coding agent" width="100%"></picture></a></p>

<p align="center">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/mrzroot/agentforge?style=flat-square"></a>
  <img alt="Node 18+" src="https://img.shields.io/badge/node-18%2B-339933?style=flat-square">
  <a href="https://github.com/mrzroot/agentforge/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/mrzroot/agentforge?style=flat-square"></a>
</p>

<p align="center"><a href="https://mrzroot.github.io/agentforge/">Website</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="CONTRIBUTING.md">Contributing</a></p>

<div align="center">

# ⚡ AgentForge
### *The Universal AI Coding Agent Toolkit & Operating System*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org)
[![Version](https://img.shields.io/badge/version-v1.1.0-blue.svg)](https://github.com/mrzroot/agentforge/releases/tag/v1.1.0)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub Stars](https://img.shields.io/github/stars/mrzroot/agentforge?style=social)](https://github.com/mrzroot/agentforge)

**Single Source of Truth for all your AI Coding Agents + AST Context Compressor + Rule Linter + 7 Built-in Agent Skills.**

[Quickstart](#-quickstart-in-30-seconds) • [Features](#-core-features) • [Comparison](#-comparison-matrix) • [Web Studio](#-interactive-web-studio) • [Skills Library](#-curated-skills-library)

---

</div>

## 💥 The Problem

Developers using AI coding assistants are trapped in fragmented configurations:
1. **Rule Fragmentation**: You have to manually maintain `.cursorrules`, `.cursor/rules/*.mdc`, `CLAUDE.md`, `.windsurfrules`, `.agents/AGENTS.md`, `.github/copilot-instructions.md`, and `.aider.conf.yml`.
2. **Context Window & Token Burn**: Feeding raw source files burns thousands of tokens per prompt, costing money and degrading model reasoning.
3. **Prompt Drift & Secret Leaks**: Rule files often contain prompt conflicts, vague directives, or accidentally leaked API keys.

## 🚀 The Solution: AgentForge

AgentForge acts as the **Universal Operating System** for your AI workflow:
- 🔄 **One-Command Multi-Agent Sync**: Edit rules once in `.agentforge.yaml` $\to$ automatically compiles to all 7+ agent formats.
- ⚡ **Token-Killer AST Skeletonizer**: Shrinks codebases into AST signature skeletons, keeping signatures and dropping bodies (the bundled samples shrink by 8-23%; heavier files with long function bodies shrink more).
- 🛡️ **Rule & Prompt Linter**: Audits rules for security vulnerabilities, exposed API keys, prompt conflicts, and bloat.
- 🧩 **Built-in Skills Marketplace**: 1-click install modular capabilities (`tdd-architect`, `security-auditor`, `minimalist-architect`, `fastapi-master`, etc.).
- 🎨 **Visual Web Studio & TUI**: Interactive Terminal UI and local dark-mode glassmorphism web dashboard.

---

## ⚡ Quickstart in 30 Seconds

> **Note:** AgentForge is **not published on npm yet**, so `npx agentforge` / `npm install -g agentforge` will not work. Run it from GitHub instead (Node.js 18+, npm 10+ recommended).

Run directly from GitHub with `npx` (it builds on install):

```bash
# 1. Initialize AgentForge in any project (auto-detects language & framework)
npx github:mrzroot/agentforge init

# 2. Compile & Synchronize rules across all AI agents
npx github:mrzroot/agentforge sync

# 3. Compress codebase into a token-optimized context bundle
npx github:mrzroot/agentforge pack --out CONTEXT.md

# 4. Audit rules & prompt health
npx github:mrzroot/agentforge lint

# 5. Launch interactive Web Dashboard
npx github:mrzroot/agentforge ui
```

Or install from source and link the `agentforge` command globally:

```bash
git clone https://github.com/mrzroot/agentforge.git
cd agentforge
npm install          # also builds via the prepare script
npm link             # `agentforge` (and `af`) are now on your PATH
```

---

## 📊 Comparison Matrix

| Feature | Manual Rules | Cursor Only | Claude Only | **AgentForge** ⚡ |
| :--- | :---: | :---: | :---: | :---: |
| **Multi-Agent Sync** (Cursor, Claude, Windsurf, Antigravity, Copilot, Aider, Cline) | ❌ | ❌ | ❌ | **✅ Full Support** |
| **AST Token Compression** | ❌ | ❌ | ❌ | **✅ Built-in** |
| **Secret & API Key Scanner in Rules** | ❌ | ❌ | ❌ | **✅ Built-in** |
| **Prompt Conflict & Bloat Linter** | ❌ | ❌ | ❌ | **✅ Built-in** |
| **Curated Skills Library** | ❌ | ❌ | ❌ | **✅ 7 Built-in Skills** |
| **Local Visual Web Studio UI** | ❌ | ❌ | ❌ | **✅ Zero-Config** |

---

## 🛠️ CLI Commands & Usage

### 1. `agentforge sync`
Compiles your single source of truth (`.agentforge.yaml`) into targeted formats:
- 🎯 **Cursor**: `.cursorrules` & `.cursor/rules/project-rules.mdc`
- 🧠 **Claude Code**: `CLAUDE.md`
- 🏄 **Windsurf**: `.windsurfrules`
- 🛸 **Google Antigravity**: `.agents/AGENTS.md`
- 🤖 **GitHub Copilot**: `.github/copilot-instructions.md`
- 🦙 **Aider**: `.aider.conf.yml` & `.aider.prompt.md`
- 🦘 **Roo Code / Cline**: `.clinerules`
- 🤖 **OpenAI Codex**: `AGENTS.md`
- ✨ **Gemini CLI**: `GEMINI.md`

```bash
agentforge sync --targets cursor claude windsurf codex gemini
agentforge doctor --json --strict
```

### 2. `agentforge pack` (Token-Killer Engine)
Extracts structural interfaces, function signatures, types, and docstrings while stripping bulky routine bodies.

```bash
agentforge pack --out PROJECT_CONTEXT.md
```

**Measure it yourself:** `npm run benchmark` prints the real reduction on the bundled samples (22.5% on the sample file when last run on 2026-10-31) next to a *simulated* 50-turn session estimate. Your savings depend on how much of your code is function bodies.

### 3. `agentforge lint`
Calculates an automated **Agent Health Score (0 - 100%)**:
- 🚨 **CRITICAL**: Detects leaked OpenAI / Claude / Gemini API keys, dangerous shell commands (`rm -rf /`).
- ⚠️ **WARNING**: Detects contradicting prompt rules and bloated directives (>80 tokens per rule).
- ℹ️ **INFO**: Flags vague prompt phrasing ("make it clean", "best practices") and suggests concrete constraints.

### 4. `agentforge skills add <name>`
Installs battle-tested personas and skills directly into your agent instructions:

```bash
agentforge skills list
agentforge skills add tdd-architect
agentforge skills add security-auditor
agentforge skills add minimalist-architect
```

### 5. `agentforge ui`
Launches the interactive Web Studio on `http://localhost:3737`:
- Real-time visual rule editor with 1-click sync toggles.
- Live AST code compression playground with instant token calculation.
- Circular health score widget and interactive fix suggestions.
- Visual skills browser.

---

## 🧩 Curated Skills Library

- 🧠 `minimalist-architect`: Enforces minimalist senior dev philosophy (YAGNI, standard library first, zero bloat).
- 🧪 `tdd-architect`: Strict Test-Driven Development (Red-Green-Refactor) with boundary isolation.
- 🛡️ `security-auditor`: OWASP Top 10 hardening, input sanitization, and SQL injection prevention.
- ⚡ `token-optimizer`: Context window management and prompt payload compression.
- 🐍 `fastapi-master`: Pydantic v2 schemas, async route handlers, and dependency injection.
- ⚛️ `react-nextjs-pro`: React Server Components (RSC), App Router, Server Actions, and performance.
- 🐳 `docker-devops`: Multi-stage, distroless, non-root hardened Dockerfiles.

---

## 🤝 Contributing

Contributions are warmly welcomed! Feel free to submit an issue, open a pull request, or add new skills to the registry.

```bash
git clone https://github.com/mrzroot/agentforge.git
cd agentforge
npm install
npm run build
npm test
```

---

## 📄 License

MIT © [MRZ](https://github.com/mrzroot) - Built with ❤️ for AI Agent Developers worldwide.
