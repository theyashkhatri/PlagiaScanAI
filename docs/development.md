# Development and local deployment

Use Node.js 22 or 24. Run npm ci, then node --test. CI checks both versions.

For a local container, run docker compose up --build and open http://localhost:3000/PlagiaScanAI%20-%20Check%20Plagiarism.html . Stop with docker compose down.

The application makes external requests derived from submitted text. Use synthetic data. Do not expose the service publicly without authentication, resource controls, privacy review and security testing. The Docker Compose configuration binds the published port to loopback.

Dependency update proposals require review. Tests currently cover deterministic similarity algorithms; live source coverage and accuracy are not established.
