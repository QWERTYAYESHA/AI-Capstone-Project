@"

# Project Instructions

## Project

This is an AI-assisted web development capstone project.

## Tech Stack

* React
* JavaScript
* HTML
* CSS
* Node.js

## Coding Conventions

* Write clean and readable code.
* Use meaningful variable and function names.
* Keep components small and reusable.
* Avoid unnecessary dependencies.
* Follow the existing project structure.
* Do not make unnecessary changes.
* Explain major changes before implementing them.

## Git Conventions

Use Conventional Commits.

Examples:

* feat: add login page
* fix: resolve navigation issue
* docs: update README
* chore: update project configuration

"@ | Set-Content [CLAUDE.md](http://CLAUDE.md)



\## Project Rules



1\. Forms must validate before saving. Required fields, whitespace-only values, and invalid email addresses must be rejected with clear inline validation messages.



2\. Settings persistence must be verified. Any saved settings must persist across page refreshes, and missing or malformed localStorage data must be handled safely.



3\. Theme changes must apply immediately. Light and Dark theme selection must visibly update the application and remain consistent after a page refresh.



4\. Every user-facing form feature must include automated tests. Tests should cover valid submission, invalid input, reset behavior, persistence, and important feature-specific edge cases.



5\. Accessibility is required for forms. Every form control must have an associated label, be keyboard accessible, and communicate validation errors without relying only on color.



6\. Features must be verified before completion. Run the available test suite and build checks after implementation. Do not consider a feature complete based only on visual inspection.



7\. Avoid unrelated changes. When implementing a feature, modify only the files necessary for that feature and follow the existing project structure and conventions.

