# Contributing Guidelines

Thanks for contributing to this project. Please follow these rules to keep the codebase clean and consistent.

## TypeScript Rules

- **Never use `any` in TypeScript.** Always provide explicit, meaningful types. If you truly don't know the type, use `unknown` and narrow it — never `any`.
- Enable and respect `strict` mode. Do not disable compiler checks.
- Prefer `const` over `let`. Never use `var`.

## Security Rules

- **Never hardcode secrets, API keys, tokens or passwords** in the source code. Use environment variables.
- Always validate and sanitize external input.

## Code Style

- Use single quotes for strings.
- Always terminate statements with a semicolon.
- Use strict equality (`===`), never loose equality (`==`).

## Database & Performance

- **Never make database calls inside loops** (N+1 problem). Batch queries instead.
- Avoid unnecessary re-renders in React components. Memoize where appropriate.

## Pull Requests

- Keep PRs focused and small.
- Every PR is automatically reviewed by **PR Guardian** before human review.
- Address all critical and high severity findings before requesting review.
