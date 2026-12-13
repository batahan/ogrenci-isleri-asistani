# Öğrenci İşleri Asistanı

Türkiye’deki üniversite birimleri için çevrimdışı resmî yazı taslağı ve kontenjan hesaplama aracı. Kurulum ve hesap gerekmeden tarayıcıda çalışır.

## Hızlı başlangıç

1. Depoyu indirin ve `index.html` dosyasını açın.
2. Yatay geçiş, CİMER, komisyon veya diğer 21 işlem türünden birini seçin.
3. Doğrulanmış bilgileri girin. Taslağı önizleyin ve TXT olarak indirin.
4. Kontenjan aracında esas sayıyı, oranı ve yuvarlama yöntemini seçin.

## Örnek

Hayalî bir kurulun 40 kontenjan için belirlediği %15 oranı, yukarı yuvarlamayla 6 kontenjan verir. Proje kurum adına oran belirlemez. Yazı metinlerini ve hesaplama girdilerini ilgili kurumun usulüne göre kontrol edin.

## Veri ve kapsam

Girdiler sayfa belleğinde işlenir. Uygulama sunucuya veri yollamaz veya kalıcı tarayıcı deposu kullanmaz. Örneklerde ve hata bildirimlerinde gerçek öğrenci verisi kullanmayın. Resmî kaynak bölümü doğrudan bağlantı sağlar. Canlı tarama, otomatik mevzuat yorumu, DOCX ve yapay zekâ entegrasyonu yol haritasındadır.

## Geliştirme

```sh
node --test core.test.js
```

Raporlarda sorunun adımlarını, beklenen sonucu ve anonim örnek girdiyi ekleyin. Şablon değişikliğinde dayanağı ve tarihi belirtin.

## Bakım planı

Kurumdan bağımsız şablonlar, dışa aktarma biçimleri ve kaynak bağlantılarının bakımı ilk önceliklerdir. Kullanım ölçütleri oluştuğunda indirilmeleri, katkıları ve saha geri bildirimlerini doğrulanabilir bağlantılarla kaydedin.



## Resmî yazı ve Excel

Kurum, birim, sayı, tarih, muhatap, konu, ilgi, imza, ek ve dağıtım alanlarıyla taslak hazırlayın. Kapanışı muhatap ve dağıtım hiyerarşisine göre seçin. Taslak EBYS üzerinden imzalanıp gönderilmeden önce kurumun yazışma kurallarına göre incelenmelidir.

Kontenjan sonucu gerçek XLSX biçiminde indirilebilir. Excel kurulumu hesaplama veya dosya oluşturma için gerekmez.

Windows paketindeki Ogrenci-Isleri-Asistani.exe, aynı klasördeki index.html dosyasını açar. ZIP'in tamamını çıkarın ve dosyaları birlikte tutun. Açık kaynak kodu windows-launcher.rs dosyasındadır.

İşleme göre örnek metin düğmesi 21 ayrı yazışma örneği sunar. Köşeli parantezli alanları gerçek ve doğrulanmış bilgilerle değiştirin. Yazışma düzeninde [Resmî Yazışmalar Yönetmeliği](https://www.resmigazete.gov.tr/eskiler/2020/06/20200610-8.pdf) ve kurumunuzun güncel uygulaması esas alınır.

## Languages / Dil desteği

Türkçe, English, 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو.

The interface follows the browser language when supported. Use the language menu to change it. Arabic and Urdu use right-to-left layout. The official-letter examples, procedure names and institution links retain their Turkish wording for use in Türkiye.

For contribution, support and security reporting, see CONTRIBUTING.md, SUPPORT.md and SECURITY.md.
