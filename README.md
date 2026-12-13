# Öğrenci İşleri Asistanı

Built for student affairs offices at universities in Türkiye, this offline app helps staff draft letters, reply to students and calculate program quotas. **Turkish is the primary language.** The interface offers 11 other languages. Templates, closing phrases and writing checks stay in Turkish.

[Download v0.1 for Windows](https://github.com/batahan/ogrenci-isleri-asistani/releases/download/v0.1/ogrenci-isleri-asistani-v0.1.zip) · [English guide](README.en.md) · [Türkçe kullanım](#türkçe-kullanım)

## Türkçe kullanım

Bir fakülteden güncel kontenjan tablosunu istemek, not itirazını ilgili birime iletmek veya öğrenciye eksik belgesini bildirmek için 38 örnekten birini seçebilirsiniz. Yazışmalarda Türkiye’deki üniversitelerin öğrenci işleri birimleri esas alındı.

**Başlamak için** ZIP dosyasını bir klasöre çıkarın. Windows’ta **Ogrenci-Isleri-Asistani.exe** dosyasını çalıştırın. Başlatıcı, uygulamayı tarayıcınızda açar. Diğer işletim sistemlerinde **index.html** dosyasını doğrudan açabilirsiniz.

### Yazı hazırlama

1. Yazı yardımcısına “Fakülteden güncel kontenjan tablosunu iste” yazın veya işlem listesinden bir örnek seçin.
2. Muhatabı ve konuyu yazın. Köşeli parantezlerdeki açıklamaları kendi bilgilerinizle değiştirin.
3. Uyarıya tıklayarak ilgili satıra gidin. Önerilen değişiklikleri tek tek uygulayabilir, sonuncusunu geri alabilirsiniz.
4. Kapanışı muhataba göre seçin. Metnin sonunda zaten bir kapanış varsa menüden **—** seçin.
5. Word veya TXT olarak indirin. PDF için yazdırma penceresini kullanın.

**Dağıtımlı üst yazı örneği**

> Biriminize ait bilgilerin kontrol edilerek 15 Mart tarihine kadar Başkanlığımıza bildirilmesi hususunda gereğini bilgilerinize arz ederim.

Yarım kalan yazıyı **Taslağı kaydet** ile saklayın. Daha sonra **Dosya aç** ile aynı JSON dosyasından devam edebilirsiniz. Sayfayı kapatmadan önce çalışmanızı kaydedin.

### Kontenjan hesabı

Programı, esas kontenjanı, oranı ve yuvarlama yöntemini girin. **Hesapla +** ile her programı ayrı satıra ekleyin. Örneğin %15 oranı yukarı yuvarlandığında 41 kişilik program için 7, 40 kişilik program için 6 kontenjan hesaplanır. **Excel indir** iki satırı ve toplam 13 kontenjanı aynı dosyaya yazar. Oranı ve yuvarlama yöntemini kurum kararından kontrol edin.

### Verileriniz

Yazı ve hesaplamalar tarayıcınızda işlenir. Kaydedilen dosyalar şifrelenmez. Ekler alanına belge adını yazmak dosyayı gönderime eklemez. İmzayı, ekleri ve alıcıları EBYS’de ayrıca kontrol edin. Resmî kaynakları açmak için internet bağlantısı gerekir.

[Destek](SUPPORT.md) · [Katkı](CONTRIBUTING.md) · [Güvenlik](SECURITY.md) · [Testler](EVALUATION.md) · [Sürüm hazırlama](RELEASING.md) · [MIT](LICENSE)
