# Release checklist

1. Use a clean checkout of the intended commit. Run `node --test core.test.js` and `node benchmark.js`. Review differences using [EVALUATION.md](EVALUATION.md).
2. On Windows x64 with a Rust MSVC toolchain and Visual Studio build tools, run `rustc --edition 2021 -O -C debuginfo=0 windows-launcher.rs -o Ogrenci-Isleri-Asistani.exe`.
3. Run `node verify.js` to check the public file list and HTML dependencies. Run `node verify.js --windows` to include the launcher. The latter also writes SHA256SUMS.txt. It verifies the file format marker only, not a publisher signature.
4. From PowerShell run `Compress-Archive -LiteralPath ((Get-Content SHA256SUMS.txt | ForEach-Object { $_.Substring(66) }) + 'SHA256SUMS.txt') -DestinationPath release.zip`. Use a versioned filename for the upload. Exclude private drafts, logs, build directories and debug symbols.
5. Extract the ZIP into a clean directory. Compare the manifest with the files, open the launcher on a standard account and complete the manual checks. Record limitations in the release notes.
6. Tag the reviewed commit and publish the archive with its SHA-256. Retain previous tags for rollback. Never automate submission of user data or real institutional records.
