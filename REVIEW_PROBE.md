# CodeRabbit Review Probe

This branch intentionally adds a tiny usage-summary helper so we can verify whether CodeRabbit reviews a pull request and comments on reliability, edge cases, and maintainability.

Review focus for the owner:

- Does the implementation handle empty input safely?
- Does it validate incoming record shape?
- Does it return a useful result for non-engineer users?
- Can the review result be translated back into a plain-language decision report?
