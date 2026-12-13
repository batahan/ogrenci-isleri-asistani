# Öğrenci İşleri Asistanı

[Windows paketini indir](https://github.com/batahan/ogrenci-isleri-asistani/releases/latest) · [English](README.en.md) · [Destek](SUPPORT.md) · [Değişiklikler](CHANGELOG.md)

Üniversite personeli için çevrimdışı yazışma ve kontenjan araçları. Tarayıcıda çalışır. Hesap, Office kurulumu veya API anahtarı gerekmez.

## İlk kullanım

ZIP dosyasının tamamını bir klasöre çıkarın. **index.html** dosyasını açın. Windows x64 paketindeki **Ogrenci-Isleri-Asistani.exe** aynı dosyayı varsayılan tarayıcıda açan isteğe bağlı başlatıcıdır. Kaynak arşivinde yalnızca başlatıcının Rust kodu bulunur.

## Bir yazıyı hazırlama

1. Resmî yazı taslağı sekmesinden 32 işlemden birini seçin. Örneğin **Not itirazı** işlemi için ders kodu, sınav türü ve birim bilgilerini hazırlayın.
2. Muhatap, konu ve metni doldurun. Köşeli parantezleri içerikleriyle birlikte değiştirin. Taslağı hazırla düğmesi sıradaki eksik alana götürür.
3. Yazıda ekten söz ediliyorsa ek listesini girin. Dağıtımı, imzalayanı ve kapanışı kontrol edin. Kapanışta **—** seçimi son satırı atlar.
4. **Taslağı kaydet** ile bitmemiş metni JSON olarak saklayın. Devam etmek için **Dosya aç** düğmesini kullanın.
5. Eksikler giderilince DOCX veya TXT indirin. PDF için yazdırma penceresinde PDF hedefini seçin.

| İşlem grubu | Örnekler |
| --- | --- |
| Kurumsal yazışmalar | CİMER, YÖK, ÖSYM, belge talepleri ve dağıtımlı üst yazı |
| Öğrenim hareketliliği | Yatay geçiş, Ek Madde 1, özel öğrencilik ve intibak |
| Kayıt ve sınav | Kayıt dondurma, muafiyet, mazeret ve not itirazı |
| Kurullar ve programlar | Davet, gündem, karar, çift ana dal ve yan dal |
| Mezuniyet ve kayıt sistemleri | Mezuniyet incelemesi, diploma, belge doğrulama ve YÖKSİS |

## Kontenjan çizelgesi

Program adını, esas kontenjanı, oranı ve yuvarlama yöntemini girin. **Hesapla +** her programı ayrı satıra ekler. Örneğin 41 kişilik A programında %15 yukarı yuvarlanırsa 7, 40 kişilik B programında %15 uygulanırsa 6 kişi hesaplanır. Excel dosyasında toplam 13 görünür. Bu örnekteki oranlar temsilîdir. Her satır için kurum kararını kontrol edin.

## Veri ve sınırlar

Uygulama yazıyı sunucuya göndermez. Sayfa kapanınca kaydedilmemiş çalışmalar kaybolabilir. JSON sadece yazıyı içerir. Kontenjan tablosunu Excel olarak ayrıca indirin. Dosyalar şifrelenmez. Gerçek öğrenci bilgilerini GitHub'a yüklemeyin.

Alan kontrolü içerik doğruluğunu, eklerin varlığını veya imza yetkisini doğrulamaz. Çıktı taslaktır. EBYS işlemleri ve güncel kurum kurallarına uygunluk kontrolü kullanıcıya aittir. Kaynak bağlantıları internet gerektirir.

## Dil ve katkı

Türkçe, English, 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو. İşlem adları, yazışma metinleri ve resmî kaynaklar Türkçe kalır.

Node.js 22 veya üzeriyle `node --test core.test.js` çalıştırın. [Katkı rehberi](CONTRIBUTING.md) · [Güvenlik](SECURITY.md) · [MIT](LICENSE)
