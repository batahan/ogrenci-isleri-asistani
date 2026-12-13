# Testing the app

Use Node.js 22 or later. No package installation is required.

| Command | What to check |
| --- | --- |
| `node --test core.test.js` | Quota rounding, saved drafts, 38 templates, closings, translations, exports and spelling rules |
| `node benchmark.js` | Which templates appear first for 24 sample requests |
| `node verify.js` | Files needed by the browser and Windows launcher |

The 24 prompts are development examples. They helped tune the search vocabulary, so they cannot predict accuracy on new requests. Add a new example when reporting a missed match. Use fictional data.

## Manual checks

1. Open the app in a browser set to English. It should start in Turkish. Switch to English and verify that the letter stays in Turkish.
2. Select the first template. The next line should begin with an indented “Gereğini bilgilerinize arz ederim.” Check the same layout in TXT, Word and print preview. Save a draft, change the closing and reopen the saved file.
3. Enter “Bir çok belge,ekte iletilmiştir. 31.02.2026 tarihinde incelenecektir.” with no attachments. Check the four warnings. Apply the spelling suggestion and undo it.
4. Add programs with bases 40 and 41 at 15% rounded up. The total should be 13. Change 41 to 40 and check for 12 in the spreadsheet.
5. Search for “yok” in official sources. Check for YÖK and YÖK Atlas.

## Limits

The checker uses a small dictionary and pattern matching. It shows up to 60 findings. Names, inflected words and ambiguous dates may need manual review. Privacy reminders cannot reliably detect personal information. Review all recipients and attachments before sending.

