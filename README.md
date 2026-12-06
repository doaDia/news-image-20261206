# news-image-20261206

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/doaDia/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/doaDia/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

One image that sums up the world's news of Sunday 6 December 2026: the Fort Hood firing squad has carried out the execution — Nidal Hasan pronounced dead at 1:17 p.m. CT, the first US military execution in 65 years; the siege at Barrick's Reko Diq copper-gold mine in Pakistan ends with 8 hostages dead and all 7 attackers killed; the Saudi-led coalition launches a "decisive military response" after Houthi missiles aimed at Riyadh are intercepted and a Red Sea pier is hit; the Guinea-Bissau general election due today is cancelled, postponed to 26 November 2028; Isack Hadjar takes his maiden pole for the season-ending Abu Dhabi Grand Prix today; and Britain's spy chief puts Russian war dead past 600,000 — with China's satellite missile-intercept test, John Bolton's six-month sentence and Mike Waltz named press secretary in the footer.

The picture is a newspaper front page drawn for this day alone: the masthead names the date, the lead story is the completed Fort Hood execution, and five more stories cover Pakistan, Riyadh, Guinea-Bissau, Abu Dhabi and Ukraine. Every story is drawn from what news services reported on 6 December 2026 (UTC day) or filed overnight into it, checked on the morning of 6 December 2026. The US jobs report (-6,000 payrolls) and Bitcoin under $50,000 are deliberately not used — both are 4 December news, already the previous day's contest stories — and the Fujian tunnel fire is not repeated, as it was in yesterday's edition.

## Stories in the image

- **Fort Hood / Executed (lead):** Executed at Fort Hood — the firing squad of 14 (4 live rounds, 9 blanks) carries out the sentence at 1:17 p.m. CT on Saturday; the first US military execution in 65 years and the first by firing squad since the Second World War. 55 survivors and victims' relatives watched; Hasan spoke no last words.
- **Pakistan / Reko Diq:** 8 hostages dead, all attackers killed — the siege at Barrick's Reko Diq copper-gold camp in Balochistan ends: 8 hostages dead (1 Australian, 2 South Africans, 5 Pakistanis), 7 gunmen killed, 950+ people rescued.
- **Riyadh / Houthis:** Coalition hits back — after missiles aimed at Riyadh are intercepted and a ballistic missile hits a pier at the Farasan Red Sea port, the Saudi-led coalition strikes Sanaa; the Houthis threaten Al Faisaliah Tower and Aramco's Riyadh office.
- **Guinea-Bissau / Vote:** Vote due today is cancelled — the junta's decree moves the 6 December election to 26 November 2028, turning a promised one-year transition into about three years; ECOWAS urges a rethink.
- **Abu Dhabi / F1 finale:** Hadjar on pole — Isack Hadjar (Red Bull) takes his maiden pole, 1:23.956, for the season finale today at 13:00 UTC, 58 laps at Yas Marina. Kimi Antonelli is already champion; Red Bull and McLaren are tied on 456 points for third among constructors.
- **Ukraine / Russia:** 600,000+ Russian troops killed, UK says — Britain's spy chief puts Russian war dead past 600,000 as Kyiv's grid staggers under repeated strikes on power plants.
- **Footer:** China tests a satellite-based missile interception; John Bolton is jailed for six months for unlawfully retaining classified material; Donald Trump names Mike Waltz White House press secretary from 1 January.

## How it is built

`entry.png` is the finished 1024×1024 front page, rendered with a Python script (PIL + DejaVu fonts) from the verified stories of the day. `main.ts` is a small Node 22 program, standard library only: it checks `entry.png` is a real 1024×1024 PNG under 1 MiB and copies it to `/output/entry.png`, so both grading runs write byte-identical output and no network is needed at run time.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
