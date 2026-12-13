"use strict";
const draftExamples = [
"[İlgi yazı] kapsamında [konu] hakkında yürütülecek işlemlere esas bilgiler ekte gönderilmektedir. Biriminize ilişkin değerlendirmenin [tarih] tarihine kadar [birim adı] birimine iletilmesi hususunda",
"[Tarih] tarihli ve [numara] sayılı başvuruda belirtilen hususlar incelenmiştir. Birim kayıtlarına göre [doğrulanmış durum]. Başvuru sahibine iletilmek üzere",
"İlgi yazıda talep edilen [bilgi veya belge], [tarih] itibarıyla derlenmiş olup ekte sunulmaktadır. [Açıklama ve varsa kapsam sınırlaması].",
"Sayın [ad soyad], [konu] hakkındaki başvurunuz incelenmiştir. [Sonuç veya izlenecek adım]. [Son tarih ve resmî başvuru kanalı].",
"[İşlem] dosyasının incelenebilmesi için [belgelerin] [tarih] tarihine kadar [kanal] üzerinden iletilmesi hususunda",
"Birim kayıtlarına göre [ad soyad], [başlangıç] ile [bitiş] tarihleri arasında [birim adı] bünyesinde [görev] kapsamında görev yapmıştır. Bu taslak, ilgilinin [talep tarihi] tarihli talebi üzerine hazırlanmıştır.",
"[Komisyon adı], ekteki gündem maddelerini görüşmek üzere [tarih] günü saat [saat] itibarıyla [toplantı yeri] adresinde toplanacaktır. Katılım durumunun [yanıt tarihi] tarihine kadar bildirilmesi hususunda",
"[Komisyon] toplantısında [konu] başlığı altında [görüşülecek belgeler] değerlendirilecektir. Ekli gündemin toplantı öncesinde incelenmesi hususunda",
"[Tarih] tarihli toplantıda [madde] görüşülmüştür. Karar metni: [yetkili kurulca kabul edilen metin]. Uygulamadan sorumlu birim: [birim].",
"[Dönem] kurum içi yatay geçiş başvurusu, [ilan ve tarih] kapsamında ön incelemeye alınmıştır. [Kontrol edilen belgeler ve eksikler]. Dosyanın yetkili birime iletilmesi hususunda",
"[Dönem] kurumlararası yatay geçiş başvurusunda [program], [transkript] ve [ilan koşulları] kontrol edilmiştir. [Tespit]. Dosyanın kurul gündemine alınması hususunda",
"Merkezî yerleştirme puanıyla yatay geçiş başvurusunda [yerleşme yılı], [puan türü] ve [hedef program taban puanı] resmî kaynaklar üzerinden karşılaştırılacaktır. [Tespit ve kaynak].",
"[Başvuru tarihi] tarihli öğrenci affı talebi, yürürlükteki [düzenleme] ve kurum kayıtları çerçevesinde ön incelemeye alınmıştır. [Eksikler veya yönlendirme].",
"[Dönem] özel öğrencilik talebinde [dersler], [kurum görüşü] ve [başvuru belgeleri] incelenmiştir. Yetkili kurulun değerlendirmesine sunulması hususunda",
"[Dönem] uluslararası öğrenci başvurusu için [ilan bağlantısı], [belge listesi] ve [son tarih] hakkında bilgi verilmesi hususunda",
"Hazırlık veya muafiyet talebine ilişkin [sınav sonucu ve belge] teslim alınmıştır. [İlgili birim] görüşünün dosyaya eklenmesi hususunda",
"Askerlik erteleme talebine ilişkin [öğrenci durum bilgisi] kurum kayıtları üzerinden kontrol edilmiştir. [Eksik belge veya izlenecek işlem].",
"[Program] öğrencilerinin [dönem] staj işlemlerine ilişkin başvurular [tarih aralığı] içinde [kanal] üzerinden alınacaktır. Gerekli belgeler: [liste].",
"[Kayıt türü] için [mevcut kayıt] ile dayanak belge arasında [fark] tespit edilmiştir. [Doğru değer] kontrol edilerek düzeltmenin değerlendirilmesi hususunda",
"[Birim] adına [rol] kapsamında yetki talep edilmektedir. İş gerekçesi: [gerekçe]. Talep edilen kapsam ve süre: [kapsam ve süre].",
"[Program] öğretim planına ilişkin [değişiklik] önerisi ve [gerekçe] ekte sunulmaktadır. Önerinin ilgili kurul gündemine alınması hususunda"
];

draftExamples.push(
"[Dönem] için kayıt dondurma talebini içeren [başvuru tarihi] tarihli dilekçe ve ekleri incelenmiştir. [Belge durumu]. Talebin yetkili kurulca değerlendirilmesi hususunda",
"[Önceki program] kapsamında alınan derslerin içerikleri ve başarı durumları ekteki karşılaştırma çizelgesinde gösterilmiştir. [Hedef program] için intibak önerisinin kurul gündemine alınması hususunda",
"[Program] öğrencisinin mezuniyet incelemesinde ders yükü, staj ve diğer yükümlülükler kontrol edilmiştir. [Kontrol sonucu]. Ekteki çizelgenin incelenmesi hususunda",
"[Diploma dönemi] dönemine ait diploma teslim işlemleri [yer] adresinde yürütülecektir. [Teslim koşulları ve gerekli belgeler]. Ayrıntılı bilgi için [iletişim kanalı] üzerinden başvuru yapılabilir.",
"[Dönem] çift ana dal başvuruları [ilan] kapsamında ön incelemeye alınmıştır. [Kontenjan ve sıralama bilgisi]. Ekteki listenin ilgili komisyonca değerlendirilmesi hususunda",
"[Yan dal programı] başvurusuna ilişkin [belge durumu] tespit edilmiştir. Dosyanın [son tarih] tarihine kadar değerlendirilerek birimimize bilgi verilmesi hususunda",
"[Ders] sınavına katılamayan öğrencinin [tarih] tarihli mazeret başvurusu ekte sunulmaktadır. Başvurunun ilgili kurul gündemine alınması hususunda",
"[Ders kodu] kodlu dersin [sınav türü] sonucuna ilişkin itiraz dilekçesi ekte gönderilmektedir. İnceleme sonucunun [birim adı] birimine bildirilmesi hususunda",
"[Dersler] derslerinin [gün ve saat] aralığında çakıştığı bildirilmiştir. Ders programının incelenerek uygun çözüm önerisinin iletilmesi hususunda",
"İlgi yazı ekinde iletilen [tarih] tarihli ve [sayı] sayılı belge, kurum kayıtlarıyla karşılaştırılmıştır. [Yetki kapsamında paylaşılabilecek doğrulama sonucu].",
"[Akademik yıl] akademik takvimine göre [işlem] başvuruları [tarih aralığı] içinde [başvuru kanalı] üzerinden alınacaktır. [Belgeler ve iletişim bilgisi]."
);
draftExamples.push(
"Biriminizin [dönem] kontenjan önerileri incelenmiştir. İletilen çizelgede [tespit edilen eksiklik] bulunmaktadır.\n\nÖnerilerinizi ekteki güncel tabloya işleyerek [son tarih] tarihine kadar [iletim kanalı] üzerinden yeniden göndermenizi rica ederiz.",
"[Başvuru konusu] hakkındaki başvurunuza ilişkin [tarih] tarihli ve [sayı] sayılı cevap yazısı ekte sunulmaktadır.\n\n[Varsa başvuru sahibinin izleyeceği işlem].",
"[İşlem] başvurunuzun ön incelemesinde [eksik belge] dosyada bulunamamıştır.\n\nİncelemenin sürdürülebilmesi için söz konusu belgeyi [son tarih] tarihine kadar [başvuru kanalı] üzerinden iletmenizi rica ederiz.",
"[Komisyon adı] toplantısı [tarih] günü saat [saat] itibarıyla [yer] adresinde yapılacaktır. Gündem ve gündem maddelerine ilişkin belgeler ekte sunulmaktadır.\n\n[İncelenmesi istenen husus] hakkındaki görüşlerinizi [yanıt tarihi] tarihine kadar iletmenizi rica ederiz.",
"[Konu] hakkındaki başvurunuz [tarih] tarihinde [başvuru numarası] ile kayda alınmıştır. Başvurunuzun durumunu [takip kanalı] üzerinden inceleyebilirsiniz.",
"[Program] için iletilen [belge adı] ile [kayıt sistemi] kayıtları karşılaştırılmıştır. [Alan adı] bilgisinin iki kaynakta farklı olduğu görülmüştür.\n\nGüncel bilginin dayanağıyla birlikte [birim adı] birimine bildirilmesi hususunda");
if(typeof module!=="undefined") module.exports=draftExamples;
