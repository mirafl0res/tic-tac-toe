# Copilot instructions — template

Project purpose
- One-line description of the project and primary entry files (replace with repo-specific info).

How to run
- List exact `package.json` scripts or commands that successfully start/build/test the project.

Key files and symbols
- Provide file paths and the specific exported symbols or functions agents should modify.

Current patterns (discoverable)
- State where the source-of-truth is (DOM, store, database), and any common DOM datasets or naming conventions.

Testing and CI
- Reference existing scripts or workflow files. If none exist, state "none detected".

Hotspots / gotchas
- Note any recurring bugs, fragile code, or files to avoid.

Teaching preference
- Optional section to state the user's preferred explanation level for suggested changes.

Proposals (label clearly)
- Short list of suggested refactors or improvements; label as proposals so agents don't assume they're implemented.

Agent rules
- Short actionable rules: rely only on repo files, run tests/lints if present, create small commits, ask before pushing.
