# Virtue

**An open-source, zero-LLM deterministic rule-based conversational NLP chatbot with live Binance & CoinGecko market lookups.**

By **Luca Celebrano · [@Lukecele](https://github.com/Lukecele)**

[Try the Chatbot](https://virtue-ecru.vercel.app/#booth) · [Explore the Source](https://github.com/Lukecele/virtue) · [Portfolio](https://lucacelebrano.me/)

[![CI](https://github.com/Lukecele/virtue/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Lukecele/virtue/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-F0B90B?logo=pwa&logoColor=black)](https://virtue-ecru.vercel.app)

![Virtue's Forgiveness Booth responding to the message “I panic sold”](docs/images/chat.png)

*Virtue is a pure, token-free conversational software experiment built with Next.js 16, React 19, TypeScript, and an ELIZA-inspired deterministic rule engine — zero LLM API keys, zero wallet connections, and installable as a PWA.*

## What you can try

1. **Confess a trading regret:** open the [Forgiveness Booth](https://virtue-ecru.vercel.app/#booth) and send `I panic sold` or `I got liquidated on 50x leverage`. The rule engine matches intents, reflects pronouns grammatically, and returns a scripted response and penance. Send `/help` to list all capabilities.
2. **Ask for live crypto quotes:** send `btc price`, `eth price`, `bnb price`, `sol price`, `doge price`, `xrp price`, or `ada price`. The API route queries Binance first and falls back to CoinGecko if unavailable.
3. **Inspect public links:** paste a public X/Twitter or web URL into the chat to extract its live title/description or oEmbed text (with built-in SSRF checks blocking private/local hosts).

## Quick start

Use **Node.js 22.18+ or 24+** and npm.

```bash
git clone https://github.com/Lukecele/virtue.git
cd virtue
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API keys or environment variables are required.

You can also query the local conversation API directly:

```bash
curl http://localhost:3000/api/absolution \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"/help"}]}'
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the helper-level NLP tests in `tests/` |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Serve a completed production build |

## Architecture

| Component | Responsibility |
| --- | --- |
| [`app/page.tsx`](app/page.tsx) | Chatbot-first UI, quick prompt chips, in-memory conversation state & X share modal |
| [`app/api/absolution/route.ts`](app/api/absolution/route.ts) | Language heuristics, ordered regex rules, pronoun reflection, fuzzy keyword scoring, SSRF-guarded link inspection & Binance/CoinGecko price lookups |
| [`lib/nlp-engine.ts`](lib/nlp-engine.ts) | Unit-tested grammatical reflection, multilingual routing, and civility helpers |
| [`app/globals.css`](app/globals.css) | Responsive dark gold/purple styling |

## Disclaimer & License

Virtue is a free, open-source rule-based conversational chatbot created for educational and entertainment purposes. **There is no launched token, no contract address, and no financial advice.**

Released under the [MIT License](LICENSE).
