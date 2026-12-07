# Changelog

All notable changes to this project are documented here. This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-08

### Added
- Skill `design-doc-to-plan`: turns a design document into a spec frame, gap analysis, and ordered implementation slices.
- `references/spec-extraction-template.md`: 11-field extraction frame with stated/inferred/proposed tagging and a testability check for acceptance criteria.
- `references/task-slicing-patterns.md`: sizing rules, verification vocabulary, and per-doc-type slicing patterns.
- `scripts/validate-skill.mjs`: dependency-free validator for frontmatter, body size, reference links, and forbidden files.
- GitHub Actions workflow running the validator on every push and pull request.
