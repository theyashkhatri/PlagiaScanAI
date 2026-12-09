# Development roadmap

Proposed priorities; these are not release commitments.

## P0 — Reliability and safety
- Validate request types and input limits; return consistent errors.
- Review static file serving, CORS, outbound URL fetching and request limits before public deployment.
- Add deterministic unit tests for similarity algorithms and mocked source adapters.
- Replace definitive plagiarism and AI-authorship verdicts with review-oriented language.
- Document outbound data flows and source coverage limitations.

## P1 — Contributor experience
- Document architecture, source adapters and local setup.
- Add reproducible synthetic fixtures and CI checks.
- Improve accessibility, keyboard navigation and error states.
- Document how to verify citations and reproduce results.

## P2 — Adoption
- Publish a versioned release after validation.
- Collect voluntary feedback from educators and developers using non-sensitive examples.
- Evaluate precision and recall on appropriately licensed datasets.
- Consider a reusable library only after defining a stable API.

Open an issue to discuss a task before implementing it. Prioritize real user needs over contribution counts.
