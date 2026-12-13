# Student Affairs Assistant

[Download the Windows package](https://github.com/batahan/ogrenci-isleri-asistani/releases/latest) · [Türkçe](README.md)

Extract the entire archive and open index.html. The optional Windows x64 launcher opens the same page in your browser. No account or server is required.

Select one of 38 Turkish workflows, enter a recipient and replace bracketed prompts. Check the live preview, attachments, distribution and signature. Save incomplete letters as JSON and reopen them later. Export completed drafts as DOCX or TXT, or print to PDF. Drafts require institutional review before use.

For quotas, enter the program name, base, percentage and rounding rule. Add each calculation to the table and export all rows and the total as XLSX. Quota rows are separate from the JSON letter file.

The interface supports 12 languages. Official terminology and letter content remain in Turkish. Data stays in memory until you download it. Saved files are unencrypted. Do not upload real student records to GitHub.

The Turkish writing assistant ranks up to three templates offline. It flags spelling, punctuation, impossible dates, missing attachments and possible personal data. Select a suggestion to apply it or undo the last edit. It does not access email or call a cloud model. See [evaluation](EVALUATION.md) and [release checks](RELEASING.md).

Run `node --test core.test.js` with Node.js 22 or newer. See [contributing](CONTRIBUTING.md), [security](SECURITY.md) and [support](SUPPORT.md).

