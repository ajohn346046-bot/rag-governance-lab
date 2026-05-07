# Three-Axis RAG Governance Lab for Indigenous Traditional Knowledge

A polished academic web app for evaluating RAG governance readiness in Indigenous Traditional Knowledge contexts.

The lab models governance across three axes:

- Authority and Consent
- Context and Cultural Integrity
- Benefit and Accountability

It includes scenario controls, deployment-risk comparison, readiness scoring, required review counts, exposure badges, and an exportable governance brief.

## Deployment Settings

The app compares these deployment contexts:

- Community-only archive / 僅限社群檔案庫
- Restricted research environment / 受限研究環境
- Classroom-only demonstration / 僅限課堂展示
- Controlled public portal / 受控公開入口
- Government pilot deployment / 政府試辦部署
- Public web deployment / 公開網路部署

Each setting changes the readiness score, risk band, and required review count based on exposure level, sensitive-material handling, and whether a community protocol is cited.

## Local Development

Install dependencies:

```bash
npm install
```

Run the local static server:

```bash
npm start
```

Open:

```text
http://localhost:4173
```

## Build

Generate the static site into `dist/`:

```bash
npm run build
```

Run validation:

```bash
npm test
```

## GitHub Pages

This repository includes a GitHub Actions workflow at:

```text
.github/workflows/deploy.yml
```

On push to `main`, the workflow builds the app and deploys the `dist/` folder to GitHub Pages.

Expected Pages URL:

```text
https://ajohn346046-bot.github.io/rag-governance-lab/
```

## Data Notice

This project uses synthetic governance scenarios only. It does not include private keys, tokens, passwords, or real sensitive Indigenous knowledge data.
