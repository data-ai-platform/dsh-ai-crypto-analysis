# AI Crypto Analysis

[简体中文](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/blob/main/README.zh.md) · [Mac ZIP](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3-mac.zip) · [DSH .tgz](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3.tgz)

Did BTC and ETH fall together? Compare them with SOL and BNB over the same 90 days, then switch from indexed prices to drawdowns, correlations and turnover.

> Compare BTC, ETH, SOL and BNB over the last 90 days. Analyze returns, volatility, maximum drawdown and trading volume trends. Generate normalized price charts, a correlation heatmap and drawdown curves.

[![BTC, ETH, SOL and BNB over 90 days](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/tour-en.gif)](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/comparison-en.png)

[Indexed prices](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/comparison-en.png) · [Correlation heatmap](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/correlation-en.png) · Historical example, 2026-09-22 – 2026-12-20

## Get started

Use DeepSeek Harness 0.3 and a cloud account. **Your question goes to the cloud service and may use account credits.** Run DSH and your browser on the same computer.

1. **Mac desktop:** Start DSH once, then quit. Extract the [Mac installer](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3-mac.zip) and run `bash install.command` in the extracted folder. The installer backs up your desktop profile. Alternatively, download the [plugin package](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3.tgz) and install it by local path in DSH.
2. Restart DSH. Open **Plugins → AI Crypto Analysis → Sign in** and authorize in your browser.
3. Send the prompt above. The card checks progress every 12 seconds while the chat is open. Analysis continues in the cloud if you leave.
4. Switch charts or select a chart to enlarge it. Choose **View full report** to inspect the methodology and ask follow-up questions in the original session.

## Two more prompts

- Compare BTC/USDT and ETH/USDT over the last 30 complete UTC days. Plot both starting at 100 and mark each maximum drawdown.
- For the same pairs, compare 7-day average quote turnover with the preceding 7 days. Show the dates and units.

## Reading the report

Binance spot daily candles from Crypto Daily Trading Data. The example uses USDT pairs and completed UTC days. Check the exchange, quote asset and last complete day before comparing pairs. Historical data is for research only. The plugin has no live quotes or order execution.

The card extracts highlights locally from the cloud report. Time series show recent rows first. Available charts depend on the response. The interface supports English and Chinese and defaults to English. Report text and chart labels may use a different language.

## Troubleshooting

- **Updates paused?** Select Refresh after 20 minutes. If submission was interrupted, check the original session before retrying to avoid a second charge.
- **Missing chart or metric?** Open the full report to check coverage or view charts that could not load in chat.
- **Sign-in stuck?** Complete authorization on the DSH computer. The callback uses a temporary loopback address. Reconnect in plugin settings if access expires.

## Data and permissions

The plugin sends your question, dataset ID and analysis instructions to the cloud service. Follow-ups include the conversation ID. The plugin reads the matching response and loads chart images. Credentials are stored in a local file shared by compatible plugins and profiles under the same OS user. Use a trusted computer. Keep credentials and private account details out of prompts and issue reports.

## Build from source

Run these commands at the repository root with Node.js 22.18+ and npm. Tests use fixtures and do not submit cloud analyses.

```sh
npm ci
npm test
npm run check:package
```

With the DSH CLI installed, add your local build to the web profile.

```sh
dsh plugin --profile web add "file:$PWD/dist/dsh-ai-crypto-analysis-0.2.3.tgz"
```

For the desktop archive, run `npm run pack:mac`. The installer and package appear in `dist/`.

OAuth and host integration adapted from [AI Visual Data Report](https://github.com/data-ai-platform/dsh-ai-visual-data-report) and [AI Video Generator](https://github.com/data-ai-platform/dsh-ai-video-generator). [Report an issue](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/issues).
