# Öğrenci İşleri Asistanı

**Student Affairs Assistant** was built for student affairs offices at universities in Türkiye. Staff can draft a letter to a faculty, reply to a student, check a quota table and prepare documents for review. The app runs offline in a browser. **Turkish is the primary language.** The interface offers 11 additional languages.

[Download for Windows](https://github.com/batahan/ogrenci-isleri-asistani/releases/latest) · [English guide](README.en.md) · [Türkçe kullanım](#türkçe-kullanım) · [38 yazı örneği](#38-yazı-örneği)

| Task | What you can do |
| --- | --- |
| Write a letter | Describe the task in Turkish, choose a template and review the live preview. |
| Check the draft | Find missing fields, spelling errors, invalid dates, repeated closings and references to missing attachments. |
| Save or share | Reopen a JSON draft, edit a DOCX in Word, download plain text or print to PDF. |
| Plan quotas | Compare programs, choose how each result is rounded and export the table to Excel. |
| Look up a source | Search the directory of six Turkish public services. Opening a website requires internet access. |

## Türkçe kullanım

Bir fakülteden gelen kontenjan tablosu geçen yıla aitse önce güncel tabloyu isteyebilir, yanıt geldiğinde programların kontenjanlarını hesaplayabilir ve sonuçları tek bir Excel dosyasında toplayabilirsiniz. Öğrenci İşleri Asistanı, Türkiye’deki üniversitelerin öğrenci işleri birimlerinde yürütülen bu tür günlük işlemler için hazırlandı.

**[Son sürümü indirin](https://github.com/batahan/ogrenci-isleri-asistani/releases/latest)** ve ZIP dosyasının tamamını bir klasöre çıkarın. Windows x64’te **Ogrenci-Isleri-Asistani.exe** dosyasına çift tıklayın. Başlatıcı uygulamayı varsayılan tarayıcınızda açar. Diğer sistemlerde **index.html** dosyasını açabilirsiniz. Hesap, Office kurulumu veya API anahtarı gerekmez.

### Bir yazı nasıl hazırlanır?

1. **Yazı yardımcısına** “Fakülteden güncel kontenjan tablosunu iste” yazın. En fazla üç öneri görünür. Dilerseniz doğrudan işlem listesinden de seçim yapabilirsiniz.
2. **Yazıyı düzenleyin.** Kurum ve birim, sayı, tarih, muhatap, konu, ilgi, metin, kapanış, imzalayan ve unvan, ekler ve dağıtım alanlarını doldurun. Köşeli parantezli açıklamaların yerine kendi bilgilerinizi yazın.
3. **Önizlemeyi kontrol edin.** Değişiklikler anında görünür. Eksik alanın adına tıklayınca ilgili kutuya gidersiniz. Muhatap, konu, metin ve örnekte kalan boşluklar tamamlanınca belge indirme düğmeleri açılır.
4. **Kapanışı seçin.** Dokuz kapanış kalıbı bulunur. Metnin sonunda zaten bir kapanış varsa **—** seçeneğiyle ikinci kapanışı kaldırın. Örneği yeniden yükleyebilir veya formu temizleyebilirsiniz.

**Dağıtımlı üst yazıdan bir bölüm**

```text
Biriminize ait bilgilerin kontrol edilerek 15 Mart tarihine kadar
Başkanlığımıza bildirilmesi gerekmektedir.
    Gereğini bilgilerinize arz ederim.
```

Kapanış, metnin hemen altındaki satırda girintili bir paragraf olarak başlar. İmza bu paragrafın altında sağda yer alır.

### Yazım ve içerik kontrolü

| Uyarı | Nasıl yardımcı olur? |
| --- | --- |
| Yazım ve noktalama | 30 sözlük girdisiyle yaygın hataları, kısaltmaları ve ayrı ya da bitişik yazılan sözcükleri kontrol eder. Fazla boşlukları, virgül ve noktalı virgülden sonra eksik boşlukları işaretler. |
| Tekrar ve anlatım | “ve ve” gibi tekrarları, iki kez yazılan kapanışı ve “en kısa sürede” gibi belirsiz süreleri gösterir. |
| Tarih ve dayanak | 31.02.2026 gibi geçersiz tarihleri ve ilgi yazısına atıf yapıldığı hâlde boş kalan ilgi alanını bildirir. |
| Ekler | “Ekte” veya “ilişikte” yazdığınızda ek listesi boşsa hatırlatır. Dosyayı gönderime ayrıca eklemeniz gerekir. |
| Kişisel bilgiler | E-posta adresi veya 11 haneli bir sayı gördüğünde alıcıları ve paylaşım gereğini gözden geçirmenizi hatırlatır. |

Her uyarıda alan adı, satır numarası ve kısa bir açıklama bulunur. İfadeye tıklayarak metindeki yerini görebilirsiniz. **Uygula** yalnızca seçtiğiniz öneriyi işler. Başka bir değişiklik yapmadan önce son düzeltmeyi geri alabilirsiniz.

### 38 yazı örneği

| İşlem grubu | Örnekler |
| --- | --- |
| Kurumsal yazışma · 6 | Dağıtımlı üst yazı, CİMER cevabı, YÖK veya ÖSYM cevabı, bilgi ve belge talebi, görev ve çalışma belgesi, imzalı cevap yazısının iletimi |
| Öğrenci ve kayıt · 8 | Öğrenci e-postası, başvuru alındı bildirimi, eksik belge bildirimi, kayıt dondurma, öğrenci affı, askerlik erteleme, öğrenci belgesi doğrulama, kayıt bilgilerinin teyidi |
| Geçiş ve özel statüler · 7 | Kurum içi yatay geçiş, kurumlararası yatay geçiş, Ek Madde 1 incelemesi, özel öğrencilik, uluslararası öğrenci işlemleri, çift ana dal, yan dal |
| Ders ve sınav · 6 | Hazırlık ve muafiyet, ders intibakı, mazeret sınavı, not itirazı, ders çakışması, öğretim programı güncellemesi |
| Kurul ve komisyon · 4 | Toplantı daveti, gündem, karar taslağı, gündem ve eklerinin iletimi |
| Duyuru ve mezuniyet · 4 | Staj duyurusu, akademik takvim duyurusu, mezuniyet incelemesi, diploma teslimi |
| Sistem ve planlama · 3 | YÖKSİS veya OBİS düzeltme talebi, kurum onay rolü talebi, kontenjan tablosunun yenilenmesi |

### Kontenjan hesabı

Program adını, esas kontenjanı, oranı ve yuvarlama yöntemini girin. Sonucu satırı eklemeden önce görebilirsiniz. **Hesapla +** ile programı tabloya ekleyin. Her satırı düzenleyebilir, değişikliği iptal edebilir veya satırı silebilirsiniz. Toplam yeniden hesaplanır.

| Örnek program | Esas kontenjan | Oran | Yuvarlama | Sonuç |
| --- | ---: | ---: | --- | ---: |
| A | 41 | %15 | Üste | 7 |
| B | 41 | %15 | En yakına | 6 |
| C | 41 | %15 | Alta | 6 |
| **Toplam** | | | | **19** |

Oranlar örnektir. Kurumunuzun belirlediği oranı ve yuvarlama yöntemini kullanın. Oran en fazla iki ondalık basamakla girilebilir.

### Hangi dosyayı seçmeliyim?

| İhtiyaç | Seçenek |
| --- | --- |
| Yazıya daha sonra devam etmek | **Taslağı kaydet** ile JSON indirin. **Dosya aç** ile önceki sürümde kaydettiğiniz yazıları da açabilirsiniz. |
| Metni Word’de düzenlemek | **Word (.docx)** ile başlık, paragraf, kapanış ve imza düzenini koruyun. |
| Metni başka bir sisteme aktarmak | **TXT indir** ile düz metin alın. |
| Yazdırmak veya PDF almak | **Yazdır / PDF** ile tarayıcının yazdırma penceresinden yazıcıyı veya PDF hedefini seçin. |
| Kontenjan çizelgesini paylaşmak | **Excel indir** ile programları ve toplamı XLSX olarak kaydedin. Çizelge, yazının JSON dosyasına eklenmez. |

### Kaynaklar ve dil desteği

**Resmî kaynaklar** sekmesinden YÖK, ÖSYM, Resmî Gazete, Mevzuat Bilgi Sistemi, YÖK Atlas ve CİMER’e ulaşabilirsiniz. Arama Türkçe karakterler olmadan da çalışır. Örneğin “yok” yazdığınızda YÖK ve YÖK Atlas listelenir.

Uygulama Türkçe açılır. Dil menüsünde Türkçe, İngilizce, Çince, Hintçe, İspanyolca, Arapça, Fransızca, Bengalce, Portekizce, Rusça, Endonezce ve Urduca bulunur. Arapça ve Urduca arayüz sağdan sola gösterilir. İşlem adları, yazı örnekleri ve denetim açıklamaları Türkçe kalır.

### Verileriniz ve son kontrol

Yazılar ve hesaplamalar tarayıcınızda işlenir. Uygulama e-postalarınıza bağlanmaz, taslakları sunucuya göndermez ve otomatik arşiv oluşturmaz. Sayfayı kapatmadan önce dosyalarınızı kaydedin. İndirilen dosyalar şifrelenmez.

Denetim her hatayı veya kişisel bilgiyi yakalayamaz. Uygulama yazıyı imzalamaz ve göndermez. Muhatabı, dayanağı, kapanışı, ekleri ve imza yetkisini EBYS’ye aktarmadan önce kontrol edin.

[Destek](SUPPORT.md) · [Katkı](CONTRIBUTING.md) · [Güvenlik](SECURITY.md) · [Testler](EVALUATION.md) · [Sürüm notları](CHANGELOG.md) · [Sürüm hazırlama](RELEASING.md) · [MIT](LICENSE)
