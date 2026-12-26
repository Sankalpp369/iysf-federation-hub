# Source fetch report

The official site's `https://www.iysf.org/robots.txt` endpoint could not be read by the available web fetcher (internal fetch error). Pages below were available in the public web index/crawl; inaccessible Google Sheets, LearnWorlds and image binaries were not worked around.

See [PENDING_ITEMS.md](./PENDING_ITEMS.md) for the upload checklist that corresponds to the remaining page placeholders.

| Source | Status | Reason / saved location |
|---|---|---|
| https://www.iysf.org/ | FAILED | The public crawl exposed a partial excerpt, but a complete page capture timed out on retry; only the event excerpt is saved to `home/home.md`. |
| Home page letter | FAILED | No letter was present in the fetched home page text. Upload the letter source. |
| https://www.iysf.org/championship-results/ | FETCHED | Listing saved to `results/results.md`. |
| Malaysian Championship 2025 results rankings | FAILED | The source page exposed result images, not a downloadable structured results file; image binaries could not be saved/read. |
| Malaysian Championship 2025 replay | FETCHED (links) | The 2025 page's four replay links were resolved and saved to `results/replay-url.txt`. |
| https://www.iysf.org/about/yoga-as-a-sport/ | FETCHED | Exact crawled text saved to `about/yoga-as-a-sport.md`. |
| https://www.iysf.org/about/ | FETCHED | Exact crawled text saved to `about/about.md`. |
| About page images | FAILED | Image assets were not retrievable as downloadable files through the available source reader. |
| https://www.iysf.org/athletes/ and posture-selection-assistant | FETCHED (text/links) | Text saved to `athletes/athletes.md`; linked Google Sheets returned cache-miss errors. |
| Athlete / assistant images | FAILED | No image binaries were downloadable through the available source reader. |
| https://www.iysf.org/education/training/ | FETCHED | Exact crawled text saved to `academy/training.md`. |
| https://www.iysf.org/education/judging/ | FETCHED | Exact crawled text saved to `academy/judging.md`. |
| Judges' training link destination | FAILED | The official course target redirected to `yogasport.org` and could not be safely opened by the public source reader; the original link remains the source-linked CTA. |
| https://www.iysf.org/education/iysf-academy/ | FETCHED | Exact crawled text saved to `academy/overview.md`. |
| https://www.iysf.org/education/coaching-3/ | FETCHED | Exact crawled classification content saved to `academy/coaching.md`; requested LearnWorlds coach profiles are separate below. |
| https://iysf.learnworlds.com/coaches | FAILED | Public fetcher reported the URL inaccessible. |
| Academy images | FAILED | No image binaries were downloadable through the available source reader. |
| https://www.iysf.org/ (17th Championship information) | FETCHED (text only) | Public event text saved to `events/2026/event.md`; event-page image binaries could not be saved. |
| 17th Championship images | FAILED | No image binaries were downloadable through the available source reader. |
| Event schedule / invitation / rules / entry documents | FAILED | No source document files were exposed in the fetched event text. |
| `/content/home/images/` source gallery | FAILED | No source images could be downloaded. |
| `/content/results/16th-wcys-results.*` original results file | FAILED | No downloadable original file surfaced; only linked result graphics. |
