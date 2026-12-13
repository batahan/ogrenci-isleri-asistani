"use strict";
const draftExamples = [
"[İlgi yazı] kapsamında [konu] hakkında yürütülecek işlemlere esas bilgiler ekte gönderilmektedir. Biriminize ilişkin değerlendirmenin [tarih] tarihine kadar [birim]e iletilmesi hususunda",
"[Tarih] tarihli ve [numara] sayılı başvuruda belirtilen hususlar incelenmiştir. Birim kayıtlarına göre [doğrulanmış durum]. Başvuru sahibine iletilmek üzere",
"İlgi yazıda talep edilen [bilgi veya belge], [tarih] itibarıyla derlenmiş olup ekte sunulmaktadır. [Açıklama ve varsa kapsam sınırlaması].",
"Sayın [ad soyad], [konu] hakkındaki başvurunuz incelenmiştir. [Sonuç veya izlenecek adım]. [Son tarih ve resmî başvuru kanalı]. Saygılarımızla.",
"[İşlem] dosyasının incelenebilmesi için [belgelerin] [tarih] tarihine kadar [kanal] üzerinden iletilmesi hususunda",
"Birim kayıtlarına göre [ad soyad], [başlangıç] ile [bitiş] tarihleri arasında [birim]de [görev] kapsamında görev yapmıştır. Bu taslak, ilgilinin [talep tarihi] tarihli talebi üzerine hazırlanmıştır.",
"[Komisyon adı], ekteki gündem maddelerini görüşmek üzere [tarih] günü saat [saat]te [yer]de toplanacaktır. Katılım durumunun [tarih] tarihine kadar bildirilmesi hususunda",
"[Komisyon] toplantısında [konu] başlığı altında [görüşülecek belgeler] değerlendirilecektir. Ekli gündemin toplantı öncesinde incelenmesi hususunda",
"[Tarih] tarihli toplantıda [madde] görüşülmüştür. Karar metni: [yetkili kurulca kabul edilen metin]. Uygulamadan sorumlu birim: [birim].",
"[Dönem] kurum içi yatay geçiş başvurusu, [ilan ve tarih] kapsamında ön incelemeye alınmıştır. [Kontrol edilen belgeler ve eksikler]. Dosyanın yetkili birime iletilmesi hususunda",
"[Dönem] kurumlararası yatay geçiş başvurusunda [program], [transkript] ve [ilan koşulları] kontrol edilmiştir. [Tespit]. Dosyanın kurul gündemine alınması hususunda",
"Merkezî yerleştirme puanıyla yatay geçiş başvurusunda [yerleşme yılı], [puan türü] ve [hedef program taban puanı] resmî kaynaklar üzerinden karşılaştırılacaktır. [Tespit ve kaynak].",
"[Başvuru tarihi] tarihli öğrenci affı talebi, yürürlükteki [düzenleme] ve kurum kayıtları çerçevesinde ön incelemeye alınmıştır. [Eksikler veya yönlendirme].",
"[Dönem] özel öğrencilik talebinde [dersler], [kurum görüşü] ve [başvuru belgeleri] incelenmiştir. Yetkili kurulun değerlendirmesine sunulması hususunda",
"[Dönem] uluslararası öğrenci başvurusu için [ilan bağlantısı], [belge listesi] ve [son tarih] hakkında bilgi verilmesi hususunda",
"Hazırlık veya muafiyet talebine ilişkin [sınav sonucu ve belge] teslim alınmıştır. [İlgili birim] görüşünün dosyaya eklenmesi hususunda",
"Askerlik erteleme talebine ilişkin [öğrenci durum bilgisi] kurum kayıtları üzerinden kontrol edilmiştir. [Eksik veya yönlendirme] hakkında",
"[Program] öğrencilerinin [dönem] staj işlemlerine ilişkin başvurular [tarih aralığı] içinde [kanal] üzerinden alınacaktır. Gerekli belgeler: [liste].",
"[Kayıt türü] için [mevcut kayıt] ile dayanak belge arasında [fark] tespit edilmiştir. [Doğru değer] kontrol edilerek düzeltmenin değerlendirilmesi hususunda",
"[Birim] adına [rol] kapsamında yetki talep edilmektedir. İş gerekçesi: [gerekçe]. Talep edilen kapsam ve süre: [kapsam ve süre].",
"[Program] öğretim planına ilişkin [değişiklik] önerisi ve [gerekçe] ekte sunulmaktadır. Önerinin ilgili kurul gündemine alınması hususunda"
];
