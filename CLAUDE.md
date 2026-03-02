# Project A — Coding Standards

## Stack
- Node.js + Express
- Built-in Node.js test runner (`node --test`)

## Conventions
- Use CommonJS (`require`/`module.exports`)
- Validate all user input with the validation utilities in `src/utils/`
- Return proper HTTP status codes (400 for validation errors, 404 for not found)
- Keep route handlers thin — business logic goes in separate modules

## Testing
- All new functionality must have tests
- Run tests with `npm test`
- Use `node:test` and `node:assert` (no external test frameworks)

## PR Conventions
- Branch naming: `fix/issue-N-description`, `feat/issue-N-description`
- Commit style: `Fix #N: description` or `Feat #N: description`
- PR description must reference the originating issue number

## Things You Must Never Do
- Never commit `.env` files or secrets
- Never use `eval()` or `Function()` constructors
- Never return raw error stack traces to the client
- Never skip input validation on user-facing endpoints
- Never push directly to `main` — always use PRs
