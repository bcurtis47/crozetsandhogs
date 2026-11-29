# crozetsandhogs.com

Website for the Crozet Sandhogs (Blue Ridge Men's Baseball League). Static site built with Astro, hosted on AWS Amplify in the TotalCrews AWS account, tagged `Project = Sandhogs`.

## Updating
- Season data lives in `src/data/seasons/<year>/`: `season.json`, `schedule.json`, `roster.json`, `batting.json`, `pitching.json`.
- A new season is a new folder with the same five files. The Archive page picks it up automatically. Set `currentSeason` and `nextSeason` in `src/data/site.json`.
- Scores: `us` is always the Sandhogs score. Forfeits use `"forfeit": true` with no score.
- Push to `main` and Amplify rebuilds the site.

## Local
`npm ci && npm run dev`
