# Turkish writing assistant evaluation

Run `node benchmark.js` and `node --test core.test.js` with Node.js 22 or newer. No packages, network access or private documents are required.

## What is measured

The ranking function indexes 38 public Turkish examples and short aliases. Turkish case folding, accent normalization and five-character prefixes allow approximate matches. Shared terms are weighted by inverse document frequency. Title matches receive additional weight and longer entries are normalized by the square root of their feature count. A low score can produce an empty result. Scores are ranking signals, not probabilities.

| Local development set | First choice | Within three |
| --- | ---: | ---: |
| Initial run | 23/24 | 24/24 |
| v0.6.0 after vocabulary adjustment | 24/24 | 24/24 |

One query about an incorrect graduation program name in YÖKSİS initially ranked a graduation review first. We expanded the correction vocabulary and reran the same cases. These synthetic examples were used for tuning. The figures cannot establish performance on independent queries, field adoption or writing accuracy.

## Review limits

- The 30 dictionary entries cover selected common errors. Inflected forms, proper names and unusual capitalizations may need manual review.
- Spaces, repeated words, calendar dates, references, attachment mentions and duplicate closings are checked separately. The first 60 findings are shown. Fix or dismiss the underlying issues and review again.
- Numbers with 11 digits and email-like text prompt a privacy reminder. Names, phone numbers and student numbers may go undetected. The reminder does not anonymize the document.
- Formal authority, factual accuracy, the actual presence of files, deadlines and legal compliance require human review. Exports are drafts.

## Independent pilot protocol

Before tuning, freeze a release tag and collect new synthetic prompts from volunteers. Each volunteer records an intended workflow or “none” before seeing results. Report first-choice hits, top-three hits, false suggestions for unmatched prompts and the number of prompts. For writing checks use paired correct and erroneous sentences and report false positives separately. Publish only aggregate counts and independently authored synthetic regression cases. Never submit actual correspondence.

## Manual regression

1. In Turkish enter “Bir çok belge,ekte iletilmiştir. 31.02.2026 tarihinde incelenecektir.” in the body with an empty attachment list. Expect four findings. Apply “Birçok”, expect three, undo and expect four.
2. Enter two programs with bases 40 and 41 at 15% rounded up. Expect 13. Edit the second base to 40. Expect 12 and two rows in the workbook.
3. Search for “yok” in official sources. Expect YÖK and YÖK Atlas. Verify the empty state with an unrelated term.
4. Save a synthetic unfinished letter as JSON. Reload and reopen it. Confirm that placeholders still block document export.
5. Test right-to-left layout, mobile keyboard navigation, DOCX paragraphs and a multipage print preview before distribution.
