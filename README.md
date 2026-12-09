# PlagiScan AI

An experimental open-source text similarity and writing-analysis application, originally developed as an academic project by [Yash Khatri](https://theyashkhatri.dev).

## Features

- Sentence-level similarity analysis using multiple external source services.
- Source matching and highlighted passages for manual review.
- Configurable sensitivity and heuristic AI-writing indicators.
- Node.js and Express backend with streamed analysis progress.

## Local setup

Install a supported Node.js LTS release and Git.

```bash
git clone https://github.com/theyashkhatri/PlagiaScanAI.git
cd PlagiaScanAI
npm ci
npm start
```

Open http://localhost:3000. The current server implementation does not require a Gemini API key. External search services require network access and may impose limits.

## Architecture

- `server.js`: Express server, analysis endpoint and progress streaming.
- `lib/algorithms.js`: text processing and similarity algorithms.
- `lib/ai-detector.js`: heuristic writing analysis.
- `lib/sources.js`: external source retrieval.

The analysis endpoint accepts text via POST /api/analyze. Use at least 50 characters of synthetic text when testing.

## Important limitations and privacy

Similarity scores are estimates, not proof of plagiarism. AI-writing indicators cannot reliably establish authorship. Source coverage is incomplete and results can vary as external services change. Verify sources and citations manually; never use these scores alone to make academic or employment decisions.

The server sends search queries derived from submitted text to external services. Do not submit confidential, unpublished or personally identifiable material without appropriate permission. Run locally for evaluation; public deployment requires security and privacy review.

## Contributing

Bug reports, reproducible tests, documentation, accessibility improvements and source adapter fixes are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [development roadmap](ROADMAP.md). Report security concerns using [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Copyright 2026 Yash Shyamkumar Khatri.
