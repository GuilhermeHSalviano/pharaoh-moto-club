## Code style

- Functions: 4-20 lines. Split if longer.
- Files: under 500 lines. Split by responsibility.
- One thing per function, one responsibility per module (SRP).
- Names: specific and unique. Avoid `data`, `handler`, `Manager`.
  Prefer names that return <5 grep hits in the codebase.
- Types: explicit. No `any`, no `Dict`, no untyped functions.
- No code duplication. Extract shared logic into a function/module.
- Early returns over nested ifs. Max 2 levels of indentation.
- Exception messages must include the offending value and expected shape.

## Comments

- Keep your own comments. Don't strip them on refactor — they carry
  intent and provenance.
- Write WHY, not WHAT. Skip `// increment counter` above `i++`.
- Docstrings on public functions: intent + one usage example.
- Reference issue numbers / commit SHAs when a line exists because
  of a specific bug or upstream constraint.

## Tests

- Tests run with a single command: `<project-specific>`.
- Every new function gets a test. Bug fixes get a regression test.
- Mock external I/O (API, DB, filesystem) with named fake classes,
  not inline stubs.
- Tests must be F.I.R.S.T: fast, independent, repeatable,
  self-validating, timely.

## Dependencies

- Inject dependencies through constructor/parameter, not global/import.
- Wrap third-party libs behind a thin interface owned by this project.

## Structure

- Follow the framework's convention (Rails, Django, Next.js, etc.).
- Prefer small focused modules over god files.
- Predictable paths: controller/model/view, src/lib/test, etc.

## Formatting

- Use the language default formatter (`cargo fmt`, `gofmt`, `prettier`,
  `black`, `rubocop -A`). Don't discuss style beyond that.

## Logging

- Structured JSON when logging for debugging / observability.
- Plain text only for user-facing CLI output.

## Architecture
- Use dependency injection when appropriate.
- Apply reusable components in Front-End.
- In backend, apply services but there's no need to use an interface for the services.


## Css conventions
- Write css code not in just one line. Make the classes readable by nesting the structure of the class and its properties.
- Use variables to store all the fonts, colors and common styles used throughout the project.
- Use Styled Components library.

## Functions
- If there are functions that will be used in more than one place, define then in a common file from where all of them will be imported.

## General rules
- Don't modify what is already working, except with explicit permission.
- All import declarations must be in the beginning of the file.

## Encoding Rules
- Always read and write all files using **UTF-8** encoding (without BOM).
- When using PowerShell or Python to write text containing Portuguese accents (`ç`, `ã`, `é`, `í`, `ó`, `ú`), explicitly specify `encoding='utf-8'`.