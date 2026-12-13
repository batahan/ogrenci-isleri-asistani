# Öğrenci İşleri Asistanı

**Student Affairs Assistant** was built for student affairs offices at universities in Türkiye. Staff can draft a letter to a faculty, reply to a student, check a quota table and prepare documents for review. The app runs offline in a browser. **Turkish is the primary language.** The interface offers 11 additional languages.

[Download for Windows](https://github.com/batahan/ogrenci-isleri-asistani/releases/latest) · [Türkçe kullanım](#türkçe-kullanım) · [38 yazı örneği](#38-yazı-örneği)

| Task | What you can do |
| --- | --- |
| Write a letter | Describe the task in Turkish, choose a template and review the live preview. |
| Check the draft | Find missing fields, spelling errors, invalid dates, repeated closings and references to missing attachments. |
| Save or share | Reopen a JSON draft, edit a DOCX in Word, download plain text or print to PDF. |
| Plan quotas | Compare programs, choose how each result is rounded and export the table to Excel. |
| Look up a source | Search the directory of six Turkish public services. Opening a website requires internet access. |

<details>
<summary>English guide</summary>

### Getting started

Extract the entire ZIP. On Windows x64, open **Ogrenci-Isleri-Asistani.exe** to launch your default browser. You can also open **index.html** directly. No account, API key or Office installation is required.

Choose **English** from the **Dil** menu. The interface supports Turkish, English, Chinese, Hindi, Spanish, Arabic, French, Bengali, Portuguese, Russian, Indonesian and Urdu. Arabic and Urdu use a right-to-left layout. The letters, workflow names and writing advice stay in Turkish.

### Drafting correspondence

Type a short Turkish request such as “not itirazı” to see up to three suggested templates. You can also browse the workflow list. It covers student replies, transfer requests, enrolment, examinations, graduation, committee meetings, official correspondence and records corrections.

Fill in the institution, reference number, date, recipient, subject, supporting reference, body, closing, signatory, attachments and distribution. The preview updates while you type. Click any missing field to jump to it. Enter the recipient, subject and body and replace all bracketed prompts to enable export. You can reset the form or reload the selected example.

Enter the sending office and recipient to see a suggested Turkish closing. You can override the inferred relationship or specify a delegated signing authority. The suggestion changes the letter only when you accept it. Choose one of ten closing phrases or **—** to omit the closing. The selected phrase starts in an indented paragraph after one blank line above the signature.

### Reviewing the text

The checker combines 30 dictionary entries with checks for spacing, punctuation, repeated words, impossible dates, missing attachments or references, vague deadlines and duplicate closings. An email address or an 11-digit number prompts a privacy reminder. Select the flagged phrase to locate it. Apply individual corrections and undo the most recent one before editing again.

### Saving work

| Format | Use |
| --- | --- |
| JSON | Save an incomplete letter and reopen it later, including letters from previous versions. |
| DOCX | Edit the formatted draft in Word. |
| TXT | Transfer the text to another system. |
| Print / PDF | Use your browser’s print dialog. |
| XLSX | Export the separate quota table and its total. |

### Quotas and reference sites

Enter the program, base and percentage. Choose rounding up, down or to the nearest integer. Check the live result before adding a row. Edit, cancel or remove rows as needed. The total updates after each saved change. Verify the rate and rounding policy with your institution.

Search the directory of YÖK, ÖSYM, Resmî Gazete, Mevzuat Bilgi Sistemi, YÖK Atlas and CİMER with or without Turkish accents. Opening an external site requires internet access.

### Before closing

Save the letter and spreadsheet separately. There is no automatic draft history. Downloads are unencrypted. The checker cannot reliably identify every mistake or personal detail. Attach the actual files, verify the recipient and signing authority, and send the letter through your institution’s own system.

</details>

## Türkçe kullanım

Fakülte geçen yılın kontenjan tablosunu mu gönderdi? “Güncel tabloyu iste” yazın, önerilen metni biriminize göre düzenleyin. Yanıt geldiğinde programların kontenjanlarını hesaplayıp tek bir Excel dosyasında toplayabilirsiniz.

**[Son sürümü indirin](https://github.com/batahan/ogrenci-isleri-asistani/releases/latest)** ve ZIP dosyasının tamamını bir klasöre çıkarın. Windows x64’te **Ogrenci-Isleri-Asistani.exe** dosyasına çift tıklayın. Başlatıcı uygulamayı varsayılan tarayıcınızda açar. Diğer sistemlerde **index.html** dosyasını açabilirsiniz. Hesap, Office kurulumu veya API anahtarı gerekmez.

### Bir yazı nasıl hazırlanır?

1. **Yazı yardımcısına** “Fakülteden güncel kontenjan tablosunu iste” yazın. En fazla üç öneri görünür. Dilerseniz doğrudan işlem listesinden de seçim yapabilirsiniz.
2. **Yazıyı düzenleyin.** Kurum ve birim, sayı, tarih, muhatap, konu, ilgi, metin, kapanış, imzalayan ve unvan, ekler ve dağıtım alanlarını doldurun. Köşeli parantezli açıklamaların yerine kendi bilgilerinizi yazın.
3. **Önizlemeyi kontrol edin.** Değişiklikler anında görünür. Eksik alanın adına tıklayınca ilgili kutuya gidersiniz. Muhatap, konu, metin ve örnekte kalan boşluklar tamamlanınca belge indirme düğmeleri açılır.
4. **Kapanışı seçin.** On kapanış kalıbı bulunur. Metnin sonunda zaten bir kapanış varsa **—** seçeneğiyle ikinci kapanışı kaldırın. Örneği yeniden yükleyebilir veya formu temizleyebilirsiniz.

**Dağıtımlı üst yazıdan bir bölüm**

```text
Biriminize ait bilgilerin kontrol edilerek 15 Mart tarihine kadar
Başkanlığımıza bildirilmesi gerekmektedir.

    Gereğini bilgilerinize arz ederim.
```

Son cümleyle kapanış arasında bir boş satır kalır. Kapanış paragrafı içeriden başlar. İmza sağ altta yer alır.

### Hangi makama nasıl hitap edilmeli?

**Kurum ve birim** alanına göndereni, **Muhatap** alanına yazının gideceği makamı yazın. **Makama göre kapanış** bölümü karşılaştırmayı, gerekçeyi ve önerilen ifadeyi gösterir. **Öneriyi uygula** düğmesine basana kadar seçtiğiniz kapanış korunur.

| Gönderen | Muhatap | Önerinin gerekçesi |
| --- | --- | --- |
| Öğrenci İşleri Daire Başkanlığı | Rektörlük | Üst makama arz |
| Öğrenci İşleri Daire Başkanlığı | Personel Daire Başkanlığı | Aynı düzeydeki makama arz |
| Daire Başkanlığı | Kendisine bağlı şube müdürlüğü | Alt makama rica |
| Üniversite | Dışişleri Bakanlığı, mahkeme veya başsavcılık | Açık bir ast-üst ilişkisi saptanmadığında arz |
| Daire Başkanlığı | Genel Sekreterlik ve bağlı şube müdürlüğü | Karma dağıtımda arz ve rica |

Listede 57 makam ve kurum örneği bulunur. Bakanlıklar, adliyeler, mahkemeler, savcılıklar, büyükelçilikler, konsolosluklar ve yerel idareler de yer alır. Tam resmî adresi ve hitap ekini kendiniz kontrol edin.

- Dağıtımda her muhatabı ayrı satıra yazın. Parantez içindeki alt birim yerine ilk satırdaki idare esas alınır.
- Başka bir makam adına imza atılıyorsa yetkiyi devreden makamı girin. Örneğin rektör adına imzalanan yazıda Rektörlük seçilir.
- Karşılaştırma, birim adları ve örnek bir üniversite teşkilatı üzerinden yapılır. Kurumun güncel teşkilat şeması veya imza yönergesi farklıysa konumu elle seçin. Gönderen, imza, muhatap veya dağıtım değiştiğinde otomatik değerlendirmeye dönülür.
- Önerinin gerekçesi yalnızca ekranda görünür. Makam tercihleri JSON taslağına kaydedilir.

[Resmî Yazışmalar Yönetmeliği, madde 16/12](https://www.tuik.gov.tr/media/corporatecontent/21.5.2646Resmi_Yazismalarda_Uygulanacak_Usul_ve_Esaslar_Hakkinda_Yonetmelik.pdf#page=6) · [Yazışma kılavuzu](https://rayp.adalet.gov.tr/resimler/619/dosya/kilavuz25-03-20263-21-pm.pdf#page=34)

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

### Sık sorulan sorular

**Uygulama açılmıyor.** Tüm dosyaları ZIP’ten aynı klasöre çıkarın. Başlatıcı açılmazsa index.html dosyasına çift tıklayın.

**Word veya TXT düğmesi neden kapalı?** Muhatap, konu ve yazı metnini kontrol edin. Önizlemenin üstünde görünen eksik alanlara tıklayarak köşeli parantezli ifadeleri tamamlayın.

**Excel dosyasını neden indiremiyorum?** En az bir program ekleyin. Bir satırı düzenliyorsanız önce Güncelle veya İptal düğmesine basın.

[Hata bildir / Report an issue](https://github.com/batahan/ogrenci-isleri-asistani/issues/new) · [Katkı ve testler](CONTRIBUTING.md) · [Güvenlik](SECURITY.md) · [Sürüm notları](https://github.com/batahan/ogrenci-isleri-asistani/releases) · [MIT](LICENSE)

