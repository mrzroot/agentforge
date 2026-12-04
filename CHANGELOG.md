# Changelog

Notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This file was started on 2026-10-31; for anything earlier,
see the [commit history](https://github.com/mrzroot/agentforge/commits).

## [Unreleased]

### Changed
- README rewritten: banner, plain-language introduction, quick start and contributing sections.
- Added issue templates and this changelog.

## [1.1.1] - 2026-12-04

### Fixed
- Web Studio saves core rules in the existing configuration file without overwriting other rule groups.
- Web Studio syncs only the explicitly selected targets and reports the resulting file count.
- The CLI reports the packaged version, and the installable archive includes the compiled CLI and Web Studio.

### Changed
- Web Studio listens only on this computer.

## [1.1.0] - 2026-11-26

### Added
- `agentforge doctor [--json] [--strict]`: audits `.agentforge.yaml` validity, detects missing or drifted target rule files, and summarizes rule health score with actionable fixes.
- `codex` (`AGENTS.md`) and `gemini` (`GEMINI.md`) sync targets.
