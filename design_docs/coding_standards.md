# Coding standards

## Commit comments

- Use the [Conventional Commits](https://www.conventionalcommits.org/) format.
  `just _lint-commit` enforces it with commitlint, configured in
  `commitlint.config.mjs`.
- Give every subject a scope, as in `fix(ab): ...`.
- Limit the subject to 60 columns.
- Wrap body and footer lines to 60 columns.
- Mark a breaking change with both `!` in the subject and a `BREAKING CHANGE:`
  footer.

## Linter findings

- Fix linter errors, warnings, and suggestions in the source or configuration;
  do not suppress them merely to make a check pass.
- A suppression is allowed only for a documented, intentional exception
  authorized by the human that cannot be fixed without violating a required
  runtime or interface contract.
