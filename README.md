# AWS Cloud Practitioner (CLF-C02) — Interactive Question Bank

An interactive, AWS-branded study site for the AWS Certified Cloud Practitioner (CLF-C02) exam, built with plain HTML/CSS/JS and hosted on GitHub Pages.

## Features

- **260 practice questions** organized by the 4 official exam domains, each with a full explanation, a one-sentence reason why every wrong option is wrong, and a keyword trick to help recognize the right answer
- **Study Mode** — search and filter by domain, with accordion-style question cards
- **Cheat Sheets** — a searchable merged keyword cheat sheet plus curated comparison tables for confusable/related AWS services (storage classes, EC2 purchasing options, databases, networking, IAM, monitoring, support plans, migration tools, DR strategies, cost tools, compute services)
- **Quiz Mode** — choose domains and number of questions, optional exam-paced timer, flag-for-review, scoring with a per-domain breakdown, and a full answer review

## Exam Domains

| Domain | Weight |
|---|---|
| 1. Cloud Concepts | 24% |
| 2. Security and Compliance | 30% |
| 3. Cloud Technology and Services | 34% |
| 4. Billing, Pricing, and Support | 12% |

## Running locally

This is a static site with no build step. From the project root:

```
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

- `index.html`, `css/`, `js/` — site shell, styles, and app logic
- `data/questions.json` — the question bank
- `data/keywords.json` — merged keyword cheat sheet
- `data/comparisons.json` — service comparison tables
- `tools/` — scripts used to parse/merge the source question banks into `data/questions.json`

## Additional resources

- [Manara Tech](https://manara.tech) — additional learning resources and tech career programs
