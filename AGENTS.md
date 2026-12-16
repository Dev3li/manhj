
# Engineering Quality Standards

Before completing any task:

## React
- Follow official React documentation and best practices.
- Respect Rules of Hooks and component purity.
- Avoid unnecessary effects and redundant state.
- Keep components maintainable and responsibilities clear.
- Run React Doctor on changed code.
- Fix critical errors before completing the task.

## Supabase
- Follow official Supabase Agent Skills.
- Verify Supabase APIs against current documentation.
- Enable RLS on exposed tables.
- Review every RLS policy for security vulnerabilities.
- Never expose service_role or secret keys.
- Review database functions, triggers and permissions.
- Follow Postgres Best Practices.
- Use migrations for database changes.

## Verification
- Run TypeScript checks.
- Run ESLint.
- Run relevant tests.
- Run Supabase Advisors when database changes are made.
- Never claim a check passed without actually running it.

## Code Review
- Explain important architectural decisions.
- Identify security and performance risks.
- Do not refactor unrelated code.
- Do not make destructive database changes without approval.
