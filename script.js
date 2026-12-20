const links = [
  "https://surgeryreference.aofoundation.org/cmf/trauma/mandible/condylar-process-and-head-simple-and-complex/definition",
  "https://surgeryreference.aofoundation.org/cmf/trauma/mandible/further-reading/teeth-in-the-line-of-fracture",
  "https://www.sdcep.org.uk/media/33nfexkn/sdcep-anticoagulants-quick-reference-guide-2nd-edition.pdf",
  "https://companion.sdcep.org.uk/management-of-dental-patients-taking-anticoagulants-or-antiplatelet-drugs/treatment-recommendations/direct-oral-anticoagulants-doacs/higher-risk-of-bleeding-complications/",
  "https://sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/dental-abscess/",
  "https://www.sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/acute-periodontal-conditions/local-measures/",
  "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/submandibular-space-infection?media=fu",
  "https://aaoms.org/wp-content/uploads/2024/03/mronj_position_paper.pdf",
  "https://www.aapd.org/globalassets/media/policies_guidelines/e_iadt-avulsion25.pdf"
];
const sources = ['AO Surgery Reference · Fraktur kondilus','AO Surgery Reference · Gigi pada garis fraktur','SDCEP · Antikoagulan, edisi kedua','SDCEP · DOAC dan risiko perdarahan tinggi','SDCEP · Abses dentoalveolar','SDCEP · Terapi lokal perikoronitis','MSD Manual · Infeksi ruang submandibula','AAOMS · MRONJ, pembaruan 2022','IADT · Avulsi gigi permanen'];
// Setiap baris berisi indeks sumber, topik, kasus, pertanyaan, opsi (kunci di awal), dan alasan.
const bank = [
[0,'Trauma mandibula','Setelah jatuh bertumpu pada dagu, pasien merasa gigi posterior kiri berkontak lebih dulu. Saat mengatup, gigi posterior kanan tetap terpisah dan garis tengah mandibula bergeser ke kiri. Oklusi sebelum trauma normal.',
'Mekanisme mana yang paling sesuai dengan ketiga temuan ini?',
['Pemendekan ramus kiri akibat fraktur kondilus kiri','Pemendekan ramus kanan akibat fraktur kondilus kanan','Pemendekan kedua ramus dengan derajat yang sama','Pelebaran simetris arkus akibat fraktur simfisis terisolasi','Pemanjangan efektif ramus kiri akibat distraksi fragmen'],
'Berkurangnya tinggi ramus membuat gigi sisi cedera berkontak lebih awal. Celah oklusal muncul di sisi berlawanan. Pergeseran garis tengah ke kiri juga menunjuk ke sisi kiri.'],
[1,'Klasifikasi fraktur','Pasien I mengalami fraktur angulus yang melewati ruang ligamen periodontal gigi 47 yang sudah erupsi. Pada pasien II, garis fraktur hanya mencapai daerah 48 yang sepenuhnya tertanam dalam tulang. Mukosa dan kulit kedua pasien utuh. Tidak ada jalur komunikasi lain.',
'Bagaimana klasifikasi kedua fraktur menurut AO?',
['I terbuka dan II tertutup','I tertutup dan II terbuka','Keduanya tertutup karena mukosa utuh','Keduanya terbuka karena melibatkan daerah bergigi','Klasifikasi memerlukan informasi pergeseran fragmen'],
'Ruang periodontal gigi yang sudah erupsi menyediakan jalur ke rongga mulut meski tidak tampak robekan. Pada pasien II, gigi belum erupsi dan jaringan penutupnya utuh sehingga fraktur tergolong tertutup.'],
[1,'Reduksi fraktur','Gigi 38 yang erupsi penuh berada pada garis fraktur angulus kiri. Gigi stabil, bebas karies dan infeksi, serta membantu memulihkan oklusi. Reduksi anatomis dapat dilakukan tanpa menggeser gigi. Pencabutan akan mengurangi tulang yang diperlukan untuk fiksasi.',
'Apa keputusan paling tepat saat reduksi dan fiksasi?',
['Pertahankan 38 dan pantau kondisi gigi selama penyembuhan','Cabut 38 karena setiap fraktur terbuka memerlukan ekstraksi','Cabut 38 setelah pemasangan pelat meski stabil','Lakukan perawatan saluran akar profilaksis sebelum reduksi','Tunda reduksi sampai vitalitas pulpa dapat dipastikan'],
'Gigi sehat yang membantu oklusi dan tidak menghalangi reduksi dapat dipertahankan. Kehilangan tulang saat ekstraksi dapat mengganggu fiksasi. Indikasi ekstraksi antara lain luksasi yang menghambat reduksi atau patologi aktif.'],
[2,'Hemostasis','Pasien dengan katup jantung mekanis menggunakan warfarin. INR stabil dan hasil pemeriksaan 12 jam lalu adalah 3,4, sesuai target pasien. Direncanakan ekstraksi sederhana satu gigi dengan luka terbatas. Tidak ada faktor risiko perdarahan tambahan.',
'Menurut SDCEP, bagaimana pengelolaan warfarin untuk tindakan ini?',
['Lanjutkan warfarin dan pastikan hemostasis lokal sebelum pasien pulang','Lewati satu dosis agar INR turun di bawah 3,0','Tunggu sampai INR turun di bawah 2,0 sebelum ekstraksi','Ganti warfarin dengan heparin untuk satu kali ekstraksi','Berikan vitamin K hingga INR mendekati normal'],
'SDCEP menggunakan ambang INR kurang dari 4 untuk tindakan dental tanpa menghentikan warfarin. Hasil 12 jam masih memenuhi waktu pemeriksaan yang dianjurkan. Gunakan hemostasis lokal dan pertimbangkan bahan hemostatik serta jahitan.'],
[3,'Bedah dentoalveolar','Pasien menggunakan apiksaban dua kali sehari untuk fibrilasi atrium stabil. Odontektomi elektif pagi hari memerlukan pembukaan flap dan pengambilan tulang. Tindakan termasuk kelompok risiko komplikasi perdarahan lebih tinggi menurut SDCEP. Tidak ada indikasi khusus yang mengharuskan antikoagulasi tanpa jeda.',
'Apa instruksi praoperasi sesuai rekomendasi SDCEP untuk kasus ini?',
['Lewati dosis pagi pada hari tindakan saja sebelum operasi','Minum dosis pagi seperti biasa tepat sebelum operasi','Minum separuh dosis pagi pada hari tindakan','Lewati dosis malam sebelumnya dan minum dosis pagi seperti biasa','Hentikan apiksaban selama 48 jam sebelum operasi'],
'Untuk tindakan berisiko lebih tinggi, SDCEP menyarankan melewatkan dosis pagi apiksaban. Dosis malam sebelumnya tetap diminum. Anjuran menunda dosis pagi berlaku untuk rivaroksaban atau edoksaban yang dijadwalkan pagi. Ini rekomendasi bersyarat untuk skenario tersebut.'],
[4,'Infeksi odontogenik','Pasien imunokompeten mengalami pembengkakan vestibular fluktuatif terbatas di regio 36. Gigi nekrotik dan tidak dapat direstorasi. Tidak ada demam, malaise, limfadenopati, selulitis, atau trismus. Anestesi dan drainase dapat dilakukan hari ini.',
'Apa penanganan awal yang paling sesuai menurut SDCEP?',
['Ekstraksi 36 dan drainase adekuat tanpa antibiotik sistemik rutin','Ekstraksi dan drainase disertai antibiotik karena terdapat pus','Antibiotik selama tiga hari sebelum mengupayakan drainase','Insisi saja dan pertahankan 36 sampai infeksi berulang','Antibiotik tunggal tanpa tindakan lokal sampai bengkak hilang'],
'Pada abses terlokalisasi, hilangkan sumber infeksi dan keluarkan pus. Keberadaan pus saja tidak mengharuskan antibiotik sistemik. Pertimbangkan antibiotik bila drainase segera tidak tercapai, ada penyebaran, gejala sistemik, atau risiko komplikasi tinggi.'],
[5,'Molar ketiga','Pasien mengalami episode pertama nyeri ringan di sekitar 48 yang erupsi sebagian. Terlihat debris di bawah operkulum yang meradang. Tidak ada trauma dari antagonis, pembengkakan wajah, demam, atau keterbatasan membuka mulut. Pasien sehat dan area dapat dibersihkan.',
'Apa terapi awal yang paling sesuai menurut SDCEP?',
['Irigasi di bawah operkulum, pembersihan mekanis, dan analgesia sesuai kebutuhan','Irigasi dan antibiotik sistemik rutin selama tiga hari','Antibiotik dahulu sampai operkulum tidak lagi nyeri saat disentuh','Kumur antiseptik saja tanpa membersihkan debris yang terperangkap','Pengasahan selektif gigi 18 sebagai tindakan utama'],
'Irigasi dan pembersihan mekanis menghilangkan penyebab lokal di bawah operkulum. Pada episode ringan ini tidak ada tanda penyebaran atau keterlibatan sistemik. Koreksi antagonis tidak menjawab masalah karena tidak ada trauma oklusal.'],
[6,'Kegawatdaruratan','Pasien dengan infeksi molar bawah tiba di IGD. Regio submandibula bilateral teraba keras, dasar mulut terangkat, dan pasien sulit menelan ludah. Suara napas mulai terdengar stridor meskipun saturasi oksigen masih 96%.',
'Tindakan mana yang harus diprioritaskan?',
['Aktifkan tim anestesi dan bedah untuk segera mengamankan jalan napas','Lakukan CT dengan kontras sebelum memanggil tim jalan napas','Cabut gigi sumber dengan sedasi intravena terlebih dahulu','Tunggu respons terhadap antibiotik intravena sebelum menilai jalan napas','Lakukan aspirasi untuk memastikan adanya pus sebelum intervensi lain'],
'Stridor, elevasi dasar mulut, dan ketidakmampuan menelan ludah menandakan ancaman obstruksi pada angina Ludwig. Saturasi yang masih baik tidak menyingkirkan perburukan cepat. Pencitraan, antibiotik, dan kontrol sumber tidak boleh menunda pengamanan jalan napas.'],
[7,'Patologi rahang','Pasien pengguna zoledronat memiliki tulang mandibula nekrotik yang terpapar selama 11 minggu, disertai nyeri dan supurasi. Tidak ada riwayat radiasi rahang atau metastasis ke rahang. CT menunjukkan osteolisis mencapai tepi inferior mandibula tanpa fraktur patologis.',
'Menurut AAOMS 2022, apa klasifikasi yang paling tepat?',
['MRONJ stadium 3','MRONJ stadium 2','MRONJ stadium 1','MRONJ stadium 0','Berisiko MRONJ tanpa penyakit klinis'],
'Paparan lebih dari delapan minggu dengan riwayat antiresorptif dan tanpa penyebab pengecualian memenuhi definisi kasus. Infeksi disertai osteolisis sampai tepi inferior mandibula sudah memenuhi stadium 3. Fraktur patologis bukan syarat wajib.'],
[8,'Trauma dentoalveolar','Gigi 11 permanen dengan apeks tertutup mengalami avulsi. Gigi kering selama 10 menit, lalu disimpan dalam susu selama 20 menit sebelum direplantasi. Tidak ada fraktur alveolar maupun rahang.',
'Menurut IADT, kombinasi stabilisasi dan waktu memulai perawatan saluran akar (PSA) mana yang tepat?',
['Splint pasif fleksibel 2 minggu, mulai PSA dalam 2 minggu setelah replantasi','Splint pasif fleksibel 2 minggu, tunggu radiolusensi apikal sebelum PSA','Splint kaku 4 minggu, mulai PSA dalam 2 minggu setelah replantasi','Splint pasif fleksibel 4 minggu, mulai PSA setelah splint dilepas','Splint kaku 2 minggu, tunggu tanda resorpsi sebelum PSA'],
'Tanpa fraktur tulang penyerta, IADT menganjurkan splint pasif fleksibel selama dua minggu. Pada apeks tertutup, PSA dimulai dalam dua minggu setelah replantasi. Menunggu kemungkinan revaskularisasi lebih relevan pada gigi imatur dengan apeks terbuka.']
];
const quiz=document.querySelector('#quiz');
const letters='ABCDE';
function shuffle(items){
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
links.push(...["https://www.nice.org.uk/guidance/ta1/resources/guidance-on-the-extraction-of-wisdom-teeth-pdf-63732983749","https://www.msdmanuals.com/professional/dental-disorders/dental-emergencies/postextraction-problems","https://www.msdmanuals.com/professional/dental-disorders/how-to-do-dental-procedures/how-to-do-an-inferior-alveolar-nerve-block?ruleredirectid=748","https://surgeryreference.aofoundation.org/cmf/trauma/midface/zygoma-isolated-arch/definition","https://surgeryreference.aofoundation.org/cmf/trauma/midface/le-fort-ii/definition","https://www.aapd.org/globalassets/media/policies_guidelines/e_fractures.pdf","https://www.ada.org/resources/ada-library/oral-health-topics/antibiotic-prophylaxis","https://www.msdmanuals.com/professional/dental-disorders/dental-emergencies/mandibular-dislocation","https://www.sdcep.org.uk/media/33nfexkn/sdcep-anticoagulants-quick-reference-guide-2nd-edition.pdf","https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/wisdom-tooth-surgery-advice-patients-considering-coronectomy","https://pmc.ncbi.nlm.nih.gov/articles/PMC3309298/","https://yourhealth.leicestershospitals.nhs.uk/library/musculoskeletal-specialist-surgery-mss/maxillofacial/3373-oro-antral-communication-oac/file","https://surgeryreference.aofoundation.org/cmf/trauma/midface/le-fort-iii/definition"]);
sources.push('NICE TA1 · Indikasi operasi molar ketiga','MSD Manual · Komplikasi ekstraksi','MSD Manual · Blok alveolar inferior','AO · Arkus zigomatikus','AO · Le Fort II','IADT · Fraktur dan luksasi gigi permanen','ADA · Profilaksis antibiotik','MSD Manual · Dislokasi mandibula','SDCEP · Antiplatelet','UCLH · Koronektomi','Anesthesia Progress · Paresis fasialis setelah blok','NHS Leicester · Komunikasi oroantral','AO · Le Fort III');
bank.push(
[9,'Molar ketiga','Pasien 22 tahun datang setelah perikoronitis ringan pertama di regio 48 sembuh dengan irigasi. Gigi 48 impaksi sebagian. Tidak ada karies, resorpsi 47, atau kelainan folikel.',
'Menurut NICE TA1, temuan tambahan mana yang paling mendukung indikasi operasi?',
['Episode perikoronitis kedua pada 48','Plak di distal 47 tanpa kerusakan jaringan','Akar 48 telah terbentuk sempurna','Angulasi mesial 48 tanpa lesi sekitar','Ruang retromolar lebih kecil dari lebar mahkota'],
'Episode pertama yang ringan belum cukup untuk indikasi operasi. Kekambuhan pada gigi yang sama dapat menjadi indikasi. Posisi gigi dan plak saja tidak membuktikan adanya penyakit.'],
[18,'Odontektomi','Pasien sehat membutuhkan operasi 38 karena perikoronitis berulang yang kini sudah reda. CBCT memperlihatkan akar berkontak langsung dengan kanalis mandibula. Gigi vital, bebas karies, dan tidak ada lesi periapikal.',
'Teknik apa yang secara khusus mengurangi manipulasi akar di dekat saraf sambil menghilangkan mahkota?',
['Koronektomi dengan mempertahankan akar stabil','Odontoseksi diikuti pengangkatan seluruh akar','Ostektomi bukal dan elevasi gigi utuh','Operkulektomi tanpa pemotongan gigi','Hemiseksi dan ekstraksi akar distal'],
'Koronektomi mengangkat mahkota dan mempertahankan akar yang sehat serta stabil. Tujuannya mengurangi risiko cedera nervus alveolaris inferior. Akar yang tertinggal dapat bermigrasi sehingga perlu pemantauan.'],
[10,'Nyeri pascaoperasi','Tiga hari setelah pencabutan 46, nyeri yang semula mereda menjadi hebat dan menjalar ke telinga. Soket kehilangan bekuan darah dan tulang tampak terbuka. Tidak ada pus, demam, atau edema progresif.',
'Apa diagnosis yang paling sesuai?',
['Osteitis alveolar','Osteomielitis supuratif akut','Abses ruang bukal','Neuropati nervus lingualis','Infeksi ruang submasseter'],
'Nyeri yang meningkat pada hari kedua atau ketiga, hilangnya bekuan, dan tulang soket yang terbuka khas untuk dry socket. Tidak adanya pembengkakan progresif dan demam mengurangi dugaan infeksi yang menyebar.'],
[10,'Penyembuhan soket','Lima minggu setelah ekstraksi 37, pasien masih demam dengan pembengkakan dan nyeri tekan pada korpus mandibula. Tidak ada riwayat radioterapi atau penggunaan obat antiresorptif. Dokter mencurigai osteomielitis.',
'Temuan CT mana yang paling kuat mendukung dugaan tersebut dibandingkan osteitis alveolar sederhana?',
['Fragmen tulang mati terpisah dari tulang sekitarnya','Soket masih tampak radiolusen sebagian','Penipisan ringan krista alveolar di lokasi pencabutan','Lamina dura soket masih terlihat sebagian','Pelebaran seragam ruang periodontal gigi tetangga'],
'Sekuestrum adalah bagian tulang nekrotik yang terpisah dari tulang di sekitarnya. Bersama demam dan pembengkakan menetap, temuan ini mendukung osteomielitis. Radiolusensi soket saja dapat terjadi selama penyembuhan.'],
[11,'Anestesi lokal','Sebelum ekstraksi 47, bibir bawah kanan dan separuh kanan lidah sudah baal. Uji pulpa 47 tidak menimbulkan respons, tetapi pasien masih merasakan nyeri tajam saat gingiva bukal 47 disentuh dengan sonde.',
'Saraf mana yang paling tepat menjadi sasaran anestesi tambahan?',
['Nervus buccalis panjang','Nervus mentalis','Nervus lingualis','Nervus incisivus mandibula','Nervus auriculotemporalis'],
'Gingiva bukal molar bawah mendapat persarafan dari nervus buccalis panjang. Baal bibir dan lidah tidak menjamin jaringan bukal molar ikut teranestesi.'],
[19,'Komplikasi anestesi','Saat blok alveolar inferior kanan, operator tidak merasakan kontak tulang sebelum deposisi. Beberapa menit kemudian pasien sulit menutup mata kanan, mengerutkan dahi kanan, dan mengangkat sudut mulut kanan. Bibir bawah belum baal.',
'Di mana anestetik paling mungkin terdeposit?',
['Di jaringan parotis posterior terhadap ramus','Di dekat foramen mentale kanan','Di sisi medial ramus tepat di atas lingula','Di mukosa bukal distal gigi 47','Di dasar mulut dekat duktus submandibula'],
'Deposisi terlalu posterior dapat mencapai parotis dan memblok cabang motorik nervus fasialis. Kelemahan melibatkan dahi, kelopak, dan mulut. Blok nervus alveolaris inferior sendiri bersifat sensorik pada area targetnya.'],
[12,'Trauma wajah','Setelah terkena pukulan pada pipi, pasien mengalami depresi lokal di atas arkus zigomatikus dan bukaan mulut terbatas. CT menunjukkan arkus bergeser ke medial. Kondilus utuh dan oklusi saat menutup tetap normal.',
'Struktur mana yang geraknya paling mungkin terhalang secara mekanis?',
['Prosesus koronoideus mandibula','Diskus artikularis sendi temporomandibula','Kaput kondilus kontralateral','Prosesus pterigoideus sfenoid','Prosesus alveolaris maksila'],
'Arkus yang terdorong ke medial dapat menghalangi pergerakan prosesus koronoideus saat membuka mulut. Hambatan ini menjelaskan trismus meskipun kondilus tetap utuh.'],
[13,'Trauma maksila','CT pascatrauma menunjukkan garis fraktur bilateral dari lempeng pterigoid melewati maksila, tepi inferior orbita, lalu bertemu di daerah pangkal hidung. Sutura frontozigomatika dan arkus zigomatikus utuh.',
'Pola fraktur klasik mana yang paling sesuai?',
['Le Fort II','Le Fort I','Le Fort III','Fraktur kompleks zigomatikomaksila unilateral','Fraktur naso-orbito-etmoid terisolasi'],
'Lintasan piramidal melalui maksila, tepi infraorbital, dan pangkal hidung khas Le Fort II. Le Fort I lebih rendah. Le Fort III melibatkan perlekatan lateral wajah tengah ke kranium.'],
[21,'Trauma kraniofasial','Pascakecelakaan, maksila, hidung, dan kedua zigoma bergerak sebagai satu kesatuan terhadap dahi. CT memperlihatkan fraktur bilateral pada sutura frontozigomatika, dinding lateral orbita, arkus zigomatikus, dan lempeng pterigoid.',
'Apa klasifikasi paling tepat untuk tingkat pemisahan tertinggi?',
['Le Fort III','Le Fort II','Le Fort I','Fraktur palatum sagital','Fraktur naso-orbito-etmoid terisolasi'],
'Terputusnya perlekatan lateral pada sutura frontozigomatika dan arkus memungkinkan seluruh wajah tengah bergerak terhadap kranium. Ini merupakan disjungsi kraniofasial atau Le Fort III.'],
[14,'Trauma gigi permanen','Gigi 21 anak usia 8 tahun mengalami intrusi 4 mm dengan apeks masih terbuka. Tidak ada fraktur alveolar. Pada evaluasi empat minggu, posisi gigi tetap sama tanpa tanda erupsi kembali atau infeksi.',
'Menurut IADT, apa langkah berikutnya?',
['Mulai reposisi ortodontik','Lanjutkan observasi tanpa intervensi sampai enam bulan','Lakukan apeksifikasi karena intrusi melebihi 3 mm','Lakukan ekstraksi dan replantasi segera','Pasang splint kaku pada posisi intrusi'],
'Pada gigi imatur, IADT memberi kesempatan erupsi spontan terlebih dahulu. Bila tidak ada erupsi kembali dalam empat minggu, mulai reposisi ortodontik. Intrusi saja tidak memastikan nekrosis pulpa.'],
[14,'Trauma gigi permanen','Gigi 11 permanen dengan apeks tertutup terdorong 8 mm ke arah apikal. Gigi imobil dan menghasilkan bunyi metalik saat perkusi. Tidak ada fraktur akar.',
'Menurut IADT, pendekatan reposisi apa yang dianjurkan pada kedalaman ini?',
['Reposisi bedah','Observasi erupsi spontan selama delapan minggu','Reposisi ortodontik saja setelah tiga bulan','Stabilisasi tanpa reposisi selama dua minggu','Ekstraksi definitif karena apeks sudah menutup'],
'Pada gigi matur dengan intrusi lebih dari 7 mm, IADT menganjurkan reposisi bedah. Pada kedalaman 3–7 mm, reposisi ortodontik juga dapat dipertimbangkan. Status apeks menentukan pilihan.'],
[14,'Fraktur dentoalveolar','Setelah benturan, gigi 12, 11, dan 21 bergerak bersama saat hanya 11 digerakkan. Terdapat perubahan oklusi dan garis fraktur melalui tulang di atas apeks ketiga gigi. Akar utuh.',
'Bagaimana tata laksana awal segmen yang bergeser menurut IADT?',
['Reposisi segmen dan splint pasif fleksibel selama 4 minggu','Reposisi 11 saja dan splint fleksibel selama 2 minggu','Reposisi segmen dan splint kaku selama 3 bulan','PSA semua gigi sebelum reposisi segmen','Observasi sampai mobilitas segmen hilang spontan'],
'Mobilitas beberapa gigi sebagai satu blok menunjukkan fraktur alveolar. Segmen direposisi, lalu distabilkan selama empat minggu. Respons pulpa perlu dipantau pada tiap gigi.'],
[14,'Fraktur akar','Tiga bulan setelah fraktur horizontal akar 11 di sepertiga tengah, muncul fistula dan radiolusensi pada garis fraktur. Pemeriksaan memastikan nekrosis serta infeksi fragmen koronal. Fragmen apikal tetap vital dan stabil.',
'Sejauh mana perawatan saluran akar umumnya dilakukan menurut IADT?',
['Pada fragmen koronal sampai garis fraktur','Melalui kedua fragmen sampai foramen apikal','Pada fragmen apikal saja melalui pembedahan','Pada kedua fragmen setelah penyatuan dengan pasak','Tidak dilakukan selama fragmen apikal masih vital'],
'Infeksi pascafraktur akar umumnya terbatas pada fragmen koronal. Batas preparasi dan pengisian adalah garis fraktur. Fragmen apikal vital tidak perlu diinstrumentasi.'],
[15,'Persiapan ekstraksi','Lima pasien dijadwalkan untuk ekstraksi sederhana. Riwayat di bawah merupakan satu-satunya kondisi medis masing-masing pasien.',
'Menurut AHA dan ADA, siapa yang memenuhi indikasi profilaksis endokarditis infektif?',
['Pasien dengan katup aorta prostetik transkateter','Pasien dengan stent koroner tanpa penyakit katup','Pasien dengan alat pacu jantung permanen','Pasien dengan prolaps katup mitral tanpa riwayat endokarditis','Pasien dengan riwayat operasi bypass koroner saja'],
'Katup jantung prostetik, termasuk yang dipasang melalui kateter, termasuk kelompok risiko tinggi. Ekstraksi memanipulasi gingiva dan jaringan periapikal. Riwayat pemasangan stent atau pacu jantung saja tidak memenuhi kriteria.'],
[15,'Profilaksis antibiotik','Seorang pasien sehat dengan prostesis lutut sejak lima tahun lalu akan menjalani ekstraksi 26. Tidak ada riwayat infeksi prostesis, komplikasi operasi sendi, penyakit jantung berisiko tinggi, atau infeksi gigi aktif.',
'Apa rekomendasi umum ADA terkait pencegahan infeksi sendi prostetik?',
['Tidak memberikan profilaksis rutin hanya karena prostesis lutut','Memberikan profilaksis karena ekstraksi menembus mukosa','Memberikan profilaksis khusus karena usia prostesis melebihi dua tahun','Memberikan antibiotik pascaoperasi sampai soket menutup','Menunda ekstraksi sampai prostesis diganti'],
'Pada pasien tanpa komplikasi, prostesis sendi saja umumnya tidak menjadi indikasi antibiotik profilaksis. Kriteria untuk pencegahan endokarditis berbeda dari pertimbangan pada sendi prostetik.'],
[16,'Sendi temporomandibula','Setelah menguap lebar, pasien tiba-tiba tidak dapat menutup mulut. Dagu tampak maju, garis tengah tetap simetris, dan teraba cekungan di kedua daerah preaurikular. Tidak ada riwayat benturan.',
'Diagnosis mana yang paling sesuai?',
['Dislokasi anterior kondilus bilateral','Pergeseran diskus bilateral tanpa reduksi dengan bukaan terbatas','Fraktur leher kondilus unilateral','Ankilosis fibrosa bilateral','Spasme muskulus masseter bilateral'],
'Mulut terkunci terbuka setelah pembukaan lebar khas dislokasi anterior. Simetri mendukung keterlibatan bilateral. Pergeseran diskus tanpa reduksi dengan bukaan terbatas menghambat pembukaan mulut.'],
[17,'Antiplatelet','Pasien dengan stent koroner sedang menggunakan aspirin dan klopidogrel. Ekstraksi sederhana satu gigi perlu dilakukan hari ini. Pasien tidak menggunakan antikoagulan dan tidak memiliki gangguan perdarahan lain.',
'Menurut SDCEP, bagaimana terapi antiplatelet dikelola?',
['Lanjutkan keduanya dan siapkan hemostasis lokal termasuk jahitan serta bahan hemostatik','Hentikan klopidogrel lima hari sambil mempertahankan aspirin','Hentikan aspirin tujuh hari sambil mempertahankan klopidogrel','Lewati kedua obat pada pagi hari tindakan saja','Ganti keduanya dengan heparin sebelum ekstraksi'],
'SDCEP menganjurkan melanjutkan terapi antiplatelet tunggal maupun ganda. Perdarahan dapat berlangsung lebih lama sehingga area tindakan dibatasi dan hemostasis lokal dipastikan sebelum pasien pulang.'],
[20,'Komplikasi ekstraksi','Beberapa jam setelah ekstraksi 16, pasien melaporkan air keluar dari lubang hidung kanan saat minum. Tidak ada gejala serupa sebelumnya. Tampak defek pada dasar soket dan belum ada saluran berlapis epitel.',
'Apa istilah paling tepat untuk keadaan ini?',
['Komunikasi oroantral akut','Fistula oroantral kronis','Komunikasi oronasal melalui palatum keras','Fistula duktus parotis','Sinusitis maksilaris tanpa komunikasi oral'],
'Soket molar atas dapat berhubungan dengan sinus maksilaris, lalu cairan mengalir ke hidung. Defek baru disebut komunikasi oroantral. Fistula menunjukkan saluran persisten yang sudah berepitel.'],
[7,'Patologi rahang','Pasien pengguna denosumab memiliki fistula intraoral yang dapat ditelusuri sampai tulang selama 10 minggu. Terdapat nyeri, eritema, dan pus. Lesi terbatas pada tulang alveolar, tanpa fraktur, fistula ekstraoral, atau komunikasi sinus. Tidak ada riwayat radiasi maupun metastasis di rahang.',
'Walaupun tulang tidak terlihat langsung, bagaimana klasifikasinya menurut AAOMS 2022?',
['MRONJ stadium 2','MRONJ stadium 0','MRONJ stadium 1','MRONJ stadium 3','Berisiko MRONJ tanpa manifestasi klinis'],
'Fistula yang dapat diprobing hingga tulang selama lebih dari delapan minggu memenuhi kriteria paparan. Infeksi simptomatik tanpa perluasan atau komplikasi stadium 3 sesuai stadium 2.'],
[8,'Avulsi','Gigi 21 permanen seorang remaja tersimpan kering selama 95 menit sebelum direplantasi. Orang tua bertanya mengapa replantasi masih dipertimbangkan meskipun prognosis jangka panjang buruk.',
'Menurut IADT, apa tujuan dan kemungkinan hasil biologis yang paling tepat?',
['Mempertahankan kontur alveolar sementara dengan risiko ankilosis dan resorpsi penggantian','Memulihkan seluruh ligamen periodontal karena waktu kering belum dua jam','Memastikan revaskularisasi pulpa dengan mengandalkan pembentukan bekuan','Menghilangkan risiko infraoklusi selama pertumbuhan rahang','Mencegah semua resorpsi akar selama splint tetap terpasang'],
'Setelah lebih dari 60 menit kering, sel ligamen periodontal diperkirakan tidak viabel. Replantasi dapat memulihkan fungsi serta estetika sementara dan mempertahankan kontur tulang. Ankilosis dengan resorpsi penggantian perlu diantisipasi.']
);
const $=s=>document.querySelector(s);
let size=1, current=0, finished=false;
const mobile=matchMedia('(max-width:850px)');
const total=bank.length;
const deck=shuffle(bank).map(([ref,topic,story,ask,answers,why])=>({
 ref,topic,story,ask,options:shuffle(answers),key:answers[0],why,pick:-1,locked:false
}));
function state(q){
 if(q.pick<0)return '';
 if(!q.locked)return 'chosen';
 return q.options[q.pick]===q.key?'right':'wrong';
}
function count(status){return deck.filter(q=>state(q)===status).length}
function sidebar(){
 const done=total-count('');
 $('#stats').textContent=done+' / '+total+' dijawab · '+count('right')+' benar';
 $('progress').value=done;
 const names={'':'Belum dijawab',chosen:'Sudah dipilih',right:'Benar',wrong:'Salah'};
 $('nav').innerHTML=deck.map((q,i)=>'<button class="'+state(q)+'" data-jump="'+i+'" aria-current="'+(i===current)+'" aria-label="Soal '+(i+1)+', '+names[state(q)]+'">'+(i+1)+'</button>').join('');
 $('#end').textContent=finished?'Lihat skor':'Selesaikan kuis';
}
function card(i){
 const q=deck[i],key=q.options.indexOf(q.key);
 let html='<small>Soal '+(i+1)+' · '+q.topic+'</small><p>'+q.story+'</p><h2>'+q.ask+'</h2>';
 q.options.forEach((o,j)=>{
   const selected=q.pick===j;
   const color=q.locked?(j===key?'good':selected?'bad':''):selected?'picked':'';
   html+='<button class="option '+color+'" data-pick="'+j+'" aria-pressed="'+selected+'" '+(q.locked?'disabled':'')+'><b>'+letters[j]+'</b>'+o+'</button>';
 });
 if(q.locked){
   const ok=key===q.pick;
   html+='<aside role="status"><strong class="'+(ok?'ok':'no')+'">'+(ok?'Benar!':q.pick<0?'Tidak dijawab.':'Kurang tepat.')+' Kunci '+letters[key]+'</strong><p>'+q.why+'</p><a href="'+links[q.ref]+'" target="_blank" rel="noopener noreferrer">'+sources[q.ref]+' ↗</a></aside>';
 }else{
   html+='<div class="actions"><span>Pilih satu jawaban</span><button class="primary check" '+(q.pick<0?'disabled':'')+'>Cek jawaban</button></div>';
 }
 return html;
}
function render(jump=false){
 const begin=Math.floor(current/size)*size, last=begin+size;
 $('#single').setAttribute('aria-pressed',size===1);
 $('#ten').setAttribute('aria-pressed',size===10);
 $('#range').textContent=(finished?'Tinjauan · ':'')+'Soal '+(begin+1)+(size===10?'–'+last:'')+' dari '+total;
 quiz.innerHTML=deck.slice(begin,last).map((q,n)=>'<section id="q'+(begin+n)+'" data-id="'+(begin+n)+'">'+card(begin+n)+'</section>').join('');
 $('#prev').disabled=begin===0;
 $('#next').textContent=last===total?(finished?'Lihat skor':'Selesaikan kuis'):size===10?'Berikutnya · '+(last+1)+'–'+(last+10)+' →':'Berikutnya →';
 $('#pager').hidden=false;
 sidebar();
 if(jump)$('#q'+current).scrollIntoView();else window.scrollTo(0,0);
}
function go(i,jump=false){
 current=Math.max(0,Math.min(total-1,i));
 if(mobile.matches)$('#list').open=false;
 render(jump);
}
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.jump,true)};
$('#single').onclick=()=>{size=1;go(current)};
$('#ten').onclick=()=>{size=10;go(current,current%10!==0)};
$('#prev').onclick=()=>go(Math.floor(current/size)*size-size);
$('#next').onclick=()=>{
 const next=(Math.floor(current/size)+1)*size;
 if(next>=total)finish();else go(next);
};
quiz.onclick=e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 if(b.id==='retry'){location.reload();return}
 if(b.id==='review'){go(0);return}
 const box=b.closest('section');
 current=+box.dataset.id;
 const q=deck[current];
 if(q.locked)return;
 if(b.hasAttribute('data-pick')){
   q.pick=+b.dataset.pick;
   box.querySelectorAll('.option').forEach((el,n)=>{
     el.classList.toggle('picked',q.pick===n);
     el.setAttribute('aria-pressed',q.pick===n);
   });
   box.querySelector('.check').disabled=false;
 }else if(q.pick>=0){
   q.locked=true;
   box.innerHTML=card(current);
   box.querySelector('aside').scrollIntoView({block:'nearest'});
 }
 sidebar();
};
function finish(){
 if(finished)return results();
 $('dialog h2').textContent='Selesaikan kuis?';
 $('dialog p').textContent=(count('')?count('')+' soal belum dijawab dan akan bernilai nol. ':'')+'Semua pilihan akan dikunci dan dinilai.';
 $('dialog').showModal();
}
$('#end').onclick=finish;
$('#cancel').onclick=()=>$('dialog').close();
$('#confirm').onclick=()=>{
 $('dialog').close();
 deck.forEach(q=>q.locked=true);
 finished=true;
 results();
};
function results(){
 sidebar();
 const right=count('right');
 $('#pager').hidden=true;
 $('#range').textContent='Hasil latihan';
 quiz.innerHTML='<section id="result"><small>Skor akhir</small><output>'+Math.round(right*100/total)+' / 100</output><p>'+right+' benar · '+count('wrong')+' salah · '+count('')+' kosong</p><p>Pilih nomor soal untuk melihat jawaban dan pembahasannya.</p><div class="actions"><button class="primary" id="review">Tinjau soal</button><button id="retry" class="primary">Ulangi & acak</button></div></section>';
 window.scrollTo(0,0);
}
go(0);
