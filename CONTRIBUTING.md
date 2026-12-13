# Katkıda bulunma

Bir yazı örneği size doğal gelmiyorsa hangi işlemde, kime yazarken sorun yaşadığınızı anlatın. Önerdiğiniz cümleyi de ekleyin. Gerçek bir öğrenci kaydı, imzalı belge veya kurum içi yazışma paylaşmayın.

- Yazım hatası için yanlış ve doğru kullanımı yan yana verin. Kuralın uygulanmaması gereken bir örnek varsa onu da belirtin.
- Yeni işlem eklerken `core.js` ve `examples.js` dosyalarında aynı sırayı kullanın. Mevcut işlem adlarını değiştirirseniz eski taslakların açıldığını kontrol edin.
- Çeviri yaparken `i18n.js` içindeki alan sırasını koruyun. Arapça ve Urduca için sağdan sola görünümü de deneyin.

## Kontrol

Node.js 22 veya üzeri yeterlidir. Proje klasöründe şu komutları çalıştırın.

```sh
node --test core.test.js
node benchmark.js
node verify.js
```

İlk komut otomatik testleri çalıştırır. İkincisi, 24 örnek isteğin hangi şablonları önerdiğini gösterir. Bu örnekler geliştirme sırasında kullanıldığı için sonuçlar gerçek kullanıcı başarısını ölçmez. Son komut, paket dosyalarını ve başlatıcının kullandığı dosyaları karşılaştırır.

Önizleme, TXT ve Word çıktılarında son cümle ile kapanış arasında bir boş satır olmalı. Kapanışı kaldırdığınızda fazladan bir paragraf kalmamalı. Yarım bir taslağı kaydedip yeniden açın. Kontenjan hesabında 40 ve 41 kişilik iki programı %15 oranla yukarı yuvarladığınızda toplam 13 olmalı.

## Windows paketi

Windows x64 için Rust MSVC ve Visual Studio derleme araçları gerekir. Temiz bir çalışma klasöründe PowerShell ile çalıştırın.

```powershell
rustc --edition 2021 -O -C debuginfo=0 windows-launcher.rs -o Ogrenci-Isleri-Asistani.exe
node verify.js --windows
$files = @(Get-Content SHA256SUMS.txt | ForEach-Object { $_.Substring(66) }) + 'SHA256SUMS.txt'
Compress-Archive -LiteralPath $files -DestinationPath release.zip
Get-FileHash release.zip
```

ZIP’i boş bir klasöre çıkarın ve başlatıcıyı deneyin. Sürüm numarasını, değişiklikleri ve ZIP’in SHA-256 değerini [Releases](https://github.com/batahan/ogrenci-isleri-asistani/releases) sayfasında paylaşın.

## Contributions in English

Please use fictional examples. For a writing correction, show the original sentence, your revision and the intended recipient. Run the three Node.js commands above before opening a pull request. For security concerns, see [SECURITY.md](SECURITY.md).
