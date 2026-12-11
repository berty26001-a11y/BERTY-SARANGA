export interface BarthesSignOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface BarthesReadingQuestion {
  id: string;
  excerpt: string;
  question: string;
  options: BarthesSignOption[];
}

export interface BookBarthesActivity {
  bookId: string;
  symbolTitle: string;
  introSummary: string;
  // Tahap 1: Makna Denotatif (Arti langsung yang tertulis di cerita)
  denotativeQuestions: BarthesReadingQuestion[];
  // Tahap 2: Makna Konotatif (Pesan baik atau arti kiasan di balik cerita)
  connotativeQuestions: BarthesReadingQuestion[];
  // Tahap 3: Tanda, Arti Langsung, dan Pesan Kebaikan
  signifierLabel: string;
  signifierDescription: string;
  signifiedQuestion: string;
  signifiedOptions: BarthesSignOption[];
  mythQuestion: string;
  mythOptions: BarthesSignOption[];
  takeawaySummary: {
    denotasi: string;
    konotasi: string;
    mitos: string;
  };
}

export const BARTHES_ACTIVITIES: Record<string, BookBarthesActivity> = {
  'honai-dan-ebeai': {
    bookId: 'honai-dan-ebeai',
    symbolTitle: 'Rumah Honai & Ebe’ai',
    introSummary:
      'Makna denotatif adalah arti langsung yang bisa kita lihat atau baca di cerita. Makna konotatif adalah pesan baik atau arti kiasan di balik cerita.',
    denotativeQuestions: [
      {
        id: 'h-den-1',
        excerpt:
          '“Bangunan Honai terdiri dari dua lantai. Lantai atas berdinding kayu rapat berfungsi sebagai tempat tidur yang hangat, sedangkan lantai bawah yang lapang dimanfaatkan untuk membahas masalah warga...”',
        question:
          'Menurut bacaan di atas, apa guna lantai atas dan lantai bawah di rumah Honai?',
        options: [
          {
            id: 'h-den-1a',
            text: 'Lantai atas dipakai untuk rapat warga desa, sedangkan lantai bawah untuk tempat tidur keluarga.',
            isCorrect: false,
            feedback:
              'Terbalik. Di cerita tertulis lantai atas untuk tidur, sedangkan lantai bawah untuk rapat warga.',
          },
          {
            id: 'h-den-1b',
            text: 'Lantai atas berdinding kayu rapat untuk tidur hangat, sedangkan lantai bawah yang luas untuk rapat warga.',
            isCorrect: true,
            feedback:
              'Benar! Itulah guna lantai atas dan lantai bawah yang tertulis langsung di cerita.',
          },
          {
            id: 'h-den-1c',
            text: 'Kedua lantai Honai punya dinding terbuka agar angin dingin pegunungan bisa masuk ke dalam kamar.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Dinding lantai atas terbuat dari kayu rapat supaya penghuninya tetap hangat.',
          },
        ],
      },
      {
        id: 'h-den-2',
        excerpt:
          '“Begitu melangkah masuk [ke Ebe’ai], aroma hangat ubi jalar atau hipere yang dipanggang menyapa mereka. Nelu menjelaskan bahwa Ebe’ai adalah rumah bagi ibu dan anak-anak...”',
        question:
          'Apa yang langsung dicium dan dilihat Wene serta Nelu saat masuk ke rumah Ebe’ai?',
        options: [
          {
            id: 'h-den-2a',
            text: 'Mereka melihat orang tua sedang duduk di ruang besar untuk merencanakan kerja bakti kampung.',
            isCorrect: false,
            feedback:
              'Bukan di Ebe’ai. Rapat rencana kerja bakti dilakukan di lantai bawah Honai.',
          },
          {
            id: 'h-den-2b',
            text: 'Mereka mencium bau rumput kering yang baru dipotong untuk menutupi atap rumah adat yang tinggi.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Yang tercium di dalam Ebe’ai adalah bau hangat ubi jalar panggang.',
          },
          {
            id: 'h-den-2c',
            text: 'Mereka mencium bau hangat ubi jalar panggang di dalam rumah tempat tinggal ibu dan anak-anak.',
            isCorrect: true,
            feedback:
              'Tepat! Bau ubi jalar panggang dan penghuni Ebe’ai tertulis langsung di cerita.',
          },
        ],
      },
    ],
    connotativeQuestions: [
      {
        id: 'h-con-1',
        excerpt:
          '“Tanpa sudut yang tajam, arsitektur bulat ini dirancang secara cerdas oleh para leluhur... Bentuk melingkar ini juga melambangkan kesetaraan.”',
        question: 'Apa arti pesan baik (konotatif) dari bentuk dinding Honai yang melingkar tanpa sudut?',
        options: [
          {
            id: 'h-con-1a',
            text: 'Semua warga harus duduk jauh dari dinding rumah agar tidak terkena tiupan angin malam yang dingin.',
            isCorrect: false,
            feedback:
              'Menahan angin adalah guna fisiknya, bukan pesan tentang sikap duduk bersama.',
          },
          {
            id: 'h-con-1b',
            text: 'Semua orang dianggap sama tinggi dan sederajat saat duduk melingkar bersama di dalam rumah.',
            isCorrect: true,
            feedback:
              'Benar! Bentuk bulat tanpa sudut artinya tidak ada orang yang duduk lebih tinggi dari yang lain.',
          },
          {
            id: 'h-con-1c',
            text: 'Orang zaman dulu hanya punya sedikit kayu sehingga tidak bisa membangun rumah berbentuk kotak.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Bentuk bulat sengaja dibuat dengan cerdas oleh nenek moyang suku Dani.',
          },
        ],
      },
      {
        id: 'h-con-2',
        excerpt:
          '“Honai memberikan arah dan perlindungan komunitas melalui musyawarah, sementara Ebe’ai memberi nutrisi, ikatan emosional, dan keberlanjutan generasi.”',
        question: 'Apa arti hubungan antara rumah Honai dan Ebe’ai dalam cerita?',
        options: [
          {
            id: 'h-con-2a',
            text: 'Keduanya sengaja dipisah secara kaku supaya anak-anak dan ibu tidak ikut mendengar kabar kampung.',
            isCorrect: false,
            feedback:
              'Justru di cerita, pembagian Honai dan Ebe’ai bukan pemisahan yang kaku.',
          },
          {
            id: 'h-con-2b',
            text: 'Rumah Ebe’ai dianggap jauh lebih penting daripada Honai karena di sana selalu ada makanan hangat.',
            isCorrect: false,
            feedback:
              'Tidak tepat. Cerita bilang keduanya sama penting dan saling melengkapi.',
          },
          {
            id: 'h-con-2c',
            text: 'Keduanya bekerja seperti dua tangan yang saling bantu antara kasih sayang keluarga dan rapat warga.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Kasih sayang di Ebe’ai dan musyawarah di Honai saling melengkapi.',
          },
        ],
      },
    ],
    signifierLabel: 'Tanda di Cerita',
    signifierDescription:
      'Asap tipis yang naik dari atap jerami Honai dan Ebe’ai saat matahari mulai terbenam.',
    signifiedQuestion: 'Apa arti langsung dari asap tipis di atap rumah itu?',
    signifiedOptions: [
      {
        id: 'h-sig-a',
        text: 'Rasa sayang keluarga suku Dani yang selalu duduk rukun bersama pada waktu sore hari.',
        isCorrect: false,
        feedback:
          'Itu pesan baik di balik cerita, bukan arti langsung dari munculnya asap.',
      },
      {
        id: 'h-sig-b',
        text: 'Api perapian di dalam kedua rumah sudah dinyalakan untuk menghangatkan ruangan.',
        isCorrect: true,
        feedback:
          'Tepat! Asap tipis dari atap langsung berarti perapian di dalam rumah sedang menyala.',
      },
      {
        id: 'h-sig-c',
        text: 'Warga kampung sedang memasak pesta besar di tengah halaman luar untuk menyambut tamu.',
        isCorrect: false,
        feedback:
          'Tidak sesuai cerita. Asap itu keluar dari perapian di dalam atap jerami Honai dan Ebe’ai.',
      },
    ],
    mythQuestion:
      'Pesan kebaikan apa yang bisa kita pelajari dari kehidupan di Honai dan Ebe’ai?',
    mythOptions: [
      {
        id: 'h-myth-a',
        text: 'Rumah adat cukup diingat saat guru memberi tugas menggambar bangunan daerah di sekolah.',
        isCorrect: false,
        feedback:
          'Kurang tepat. Rumah adat mengajarkan nilai hidup rukun setiap hari, bukan hanya untuk tugas.',
      },
      {
        id: 'h-myth-b',
        text: 'Atap jerami yang tebal membuat rumah adat menjadi kuat dan aman saat angin gunung bertiup.',
        isCorrect: false,
        feedback:
          'Itu hanya penjelasan tentang bentuk bangunan, bukan pesan kebaikan untuk hidup bersama.',
      },
      {
        id: 'h-myth-c',
        text: 'Hidup akan rukun dan damai jika keluarga saling menyayangi serta warga mau bermusyawarah dengan adil.',
        isCorrect: true,
        feedback:
          'Benar sekali! Itulah pesan kebaikan yang dijaga oleh masyarakat suku Dani.',
      },
    ],
    takeawaySummary: {
      denotasi: 'Rumah bulat dua lantai beratap jerami tebal dengan perapian hangat di tengah ruangan.',
      konotasi: 'Semua orang duduk sederajat serta saling melengkapi seperti dua tangan yang bekerja bersama.',
      mitos: 'Kerukunan warga tumbuh dari kasih sayang di rumah dan musyawarah yang adil.',
    },
  },

  'tradisi-mumi-baliem': {
    bookId: 'tradisi-mumi-baliem',
    symbolTitle: 'Mumi Leluhur Suku Dani',
    introSummary:
      'Dalam kisah Koban dan Kakek Yali, kita belajar membedakan hal yang langsung terjadi di cerita (denotatif) dan pesan hormat kepada orang tua dulu (konotatif).',
    denotativeQuestions: [
      {
        id: 'm-den-1',
        excerpt:
          '“...ketika seorang pemimpin atau tokoh adat terpuji meninggal dunia, jasad beliau diawetkan secara khusus melalui proses pengasapan tradisional. Pengasapan ini dilakukan secara perlahan dan membutuhkan waktu bertahun-tahun...”',
        question:
          'Menurut bacaan, bagaimana cara masyarakat dulu menjaga jasad pemimpin adat supaya awet?',
        options: [
          {
            id: 'm-den-1a',
            text: 'Jasad diawetkan dengan cara diasapi perlahan selama bertahun-tahun agar tetap utuh dan tahan lama.',
            isCorrect: true,
            feedback:
              'Tepat! Itulah cara nyata yang dijelaskan Kakek Yali kepada Koban.',
          },
          {
            id: 'm-den-1b',
            text: 'Jasad dikubur di dalam tanah lalu dibuatkan patung kayu besar sebagai pengganti wajah tokoh.',
            isCorrect: false,
            feedback:
              'Tidak sesuai cerita. Jasad pemimpin adat diawetkan langsung lewat pengasapan tradisional.',
          },
          {
            id: 'm-den-1c',
            text: 'Pengasapan dilakukan sangat cepat dalam beberapa hari supaya warga bisa segera menyimpannya.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Di cerita tertulis pengasapan butuh waktu bertahun-tahun secara perlahan.',
          },
        ],
      },
      {
        id: 'm-den-2',
        excerpt:
          '“Pagi itu, Kakek Yali mengajak Koban ke area cagar budaya desa untuk mempelajari warisan leluhur suku Dani... Mumi disimpan dan dirawat di tempat khusus yang dihormati bersama.”',
        question:
          'Di manakah Koban dan Kakek Yali pergi melihat serta mempelajari mumi leluhur itu?',
        options: [
          {
            id: 'm-den-2a',
            text: 'Di lantai atas rumah Honai milik keluarga Koban tempat anak-anak biasa tidur malam.',
            isCorrect: false,
            feedback:
              'Bukan di lantai atas Honai. Mereka pergi ke area cagar budaya desa.',
          },
          {
            id: 'm-den-2b',
            text: 'Di area cagar budaya desa, di tempat khusus yang dirawat dan dihormati bersama oleh warga.',
            isCorrect: true,
            feedback:
              'Benar! Tempat itu tertulis langsung di dalam cerita Koban dan Kakek Yali.',
          },
          {
            id: 'm-den-2c',
            text: 'Di ruang perpustakaan sekolah dasar agar semua murid bisa melihatnya saat jam istirahat.',
            isCorrect: false,
            feedback:
              'Tidak sesuai teks. Mumi disimpan di tempat khusus di cagar budaya desa.',
          },
        ],
      },
    ],
    connotativeQuestions: [
      {
        id: 'm-con-1',
        excerpt:
          '“Mumi tersebut bukan sekadar peninggalan fisik masa lalu, melainkan lambang utama dari ingatan leluhur.”',
        question: 'Apa pesan baik (konotatif) dari mumi leluhur menurut Kakek Yali?',
        options: [
          {
            id: 'm-con-1a',
            text: 'Menunjukkan bahwa cara mengasapi zaman dulu lebih hebat daripada cara menyimpan barang zaman sekarang.',
            isCorrect: false,
            feedback:
              'Cerita bukan membandingkan alat, melainkan mengingat kebaikan orang-orang terdahulu.',
          },
          {
            id: 'm-con-1b',
            text: 'Menjadi pengingat atas jasa baik, kebijaksanaan, dan teladan pemimpin dulu untuk anak muda sekarang.',
            isCorrect: true,
            feedback:
              'Benar! Mumi mengingatkan anak-anak muda pada jasa baik para pemimpin zaman dulu.',
          },
          {
            id: 'm-con-1c',
            text: 'Hanya benda tua dari zaman dulu yang tidak ada hubungannya lagi dengan kehidupan anak sekolah.',
            isCorrect: false,
            feedback:
              'Salah. Kakek Yali bilang anak muda adalah penerus dari sejarah yang baik itu.',
          },
        ],
      },
      {
        id: 'm-con-2',
        excerpt:
          '“Setiap tahapannya mencerminkan rasa kasih sayang dan dedikasi keluarga serta komunitas untuk merawat raga sosok yang selalu melindungi warga.”',
        question: 'Perasaan apa yang ditunjukkan warga saat melakukan proses pengasapan dengan sangat hati-hati dan doa adat?',
        options: [
          {
            id: 'm-con-2a',
            text: 'Rasa terpaksa karena takut dicela oleh kampung sebelah bila tidak melaksanakan tradisi.',
            isCorrect: false,
            feedback:
              'Tidak sesuai teks. Warga melakukannya dengan tulus, bukan karena terpaksa.',
          },
          {
            id: 'm-con-2b',
            text: 'Keinginan untuk menunjukkan kekayaan keluarga pemimpin kepada seluruh tamu yang datang berkunjung.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Kutipan menekankan kasih sayang dan rasa hormat, bukan memamerkan harta.',
          },
          {
            id: 'm-con-2c',
            text: 'Rasa kasih sayang, kesopanan, dan penghormatan yang dalam kepada pemimpin yang dulu melindungi warga.',
            isCorrect: true,
            feedback:
              'Tepat! Hati-hati dan doa adat menunjukkan kasih sayang serta rasa hormat yang dalam.',
          },
        ],
      },
    ],
    signifierLabel: 'Tanda di Cerita',
    signifierDescription:
      'Jasad pemimpin adat yang diawetkan lewat pengasapan dan dirawat di cagar budaya desa.',
    signifiedQuestion: 'Apa arti langsung dari tanda tersebut?',
    signifiedOptions: [
      {
        id: 'm-sig-a',
        text: 'Janji anak muda untuk belajar rajin demi meneruskan sifat jujur dan rukun di kampung.',
        isCorrect: false,
        feedback:
          'Itu pesan kebaikan di akhir cerita, bukan arti langsung dari jasad yang diawetkan.',
      },
      {
        id: 'm-sig-b',
        text: 'Tubuh tokoh adat yang diawetkan pelan-pelan dengan asap sehingga tetap utuh dan tahan lama.',
        isCorrect: true,
        feedback:
          'Tepat! Itu adalah arti langsung dari proses pengasapan mumi.',
      },
      {
        id: 'm-sig-c',
        text: 'Rumah cagar budaya yang selalu dibuka setiap hari libur untuk tamu dari luar Lembah Baliem.',
        isCorrect: false,
        feedback:
          'Bukan bangunannya; tanda di cerita menunjuk pada tubuh tokoh adat yang diawetkan.',
      },
    ],
    mythQuestion:
      'Bagaimana cara anak muda seperti Koban menghormati jasa nenek moyang pada zaman sekarang?',
    mythOptions: [
      {
        id: 'm-myth-a',
        text: 'Menghormati leluhur hanya bisa dikerjakan oleh kakek-kakek dan tetua adat di cagar budaya.',
        isCorrect: false,
        feedback:
          'Kurang tepat. Anak-anak muda juga bisa menghormatinya lewat perbuatan baik setiap hari.',
      },
      {
        id: 'm-myth-b',
        text: 'Dengan belajar rajin, berbakti kepada orang tua, berkata jujur, dan menjaga kebersamaan.',
        isCorrect: true,
        feedback:
          'Benar sekali! Koban berjanji belajar rajin dan meneruskan kebaikan para pendahulunya.',
      },
      {
        id: 'm-myth-c',
        text: 'Dengan meninggalkan cara hidup modern dan tidak perlu lagi pergi bersekolah setiap hari.',
        isCorrect: false,
        feedback:
          'Tidak sesuai cerita. Koban justru bertekad belajar dengan giat di sekolah.',
      },
    ],
    takeawaySummary: {
      denotasi: 'Tubuh tokoh adat yang diawetkan lewat pengasapan perlahan dan dijaga di cagar budaya.',
      konotasi: 'Tanda kasih sayang keluarga dan pengingat jasa baik pemimpin zaman dulu.',
      mitos: 'Menghormati orang tua dulu dilakukan dengan rajin belajar, jujur, dan hidup rukun.',
    },
  },

  'tradisi-iki-palek': {
    bookId: 'tradisi-iki-palek',
    symbolTitle: 'Tradisi Iki Palek & Jari Tangan',
    introSummary:
      'Paman Yogi membantu Koban memahami apa yang terlihat langsung di cerita (denotatif) dan rasa cinta keluarga di balik tradisi Iki Palek (konotatif).',
    denotativeQuestions: [
      {
        id: 'i-den-1',
        excerpt:
          '“Paman Yogi mengangkat tangannya dan menunjukkan jemarinya kepada Koban. ‘Koban, bayangkan keluarga kita seperti jari-jari pada tangan,’ tutur Paman Yogi...”',
        question:
          'Apa yang dilakukan Paman Yogi dengan tangannya sebelum menjelaskan arti keluarga kepada Koban?',
        options: [
          {
            id: 'i-den-1a',
            text: 'Ia mengajak semua tetangga berkumpul di halaman rumah untuk menyalakan api unggun besar.',
            isCorrect: false,
            feedback:
              'Api unggun baru dinyalakan saat malam hari di bagian akhir cerita.',
          },
          {
            id: 'i-den-1b',
            text: 'Ia mengangkat tangannya lalu memperlihatkan jari-jari tangannya langsung di depan Koban.',
            isCorrect: true,
            feedback:
              'Benar! Paman Yogi mengangkat tangan dan menunjukkan jari-jarinya kepada Koban.',
          },
          {
            id: 'i-den-1c',
            text: 'Ia mengambil ranting kayu lalu menggambar lima garis lurus di atas tanah pelataran.',
            isCorrect: false,
            feedback:
              'Tidak ada menggambar di tanah; Paman Yogi langsung menunjuk jari tangannya sendiri.',
          },
        ],
      },
      {
        id: 'i-den-2',
        excerpt:
          '“Menjelang malam, keluarga besar berkumpul di halaman Honai. Di bawah hangatnya sinaran api unggun, mereka saling bercerita dan mengenang keteladanan nenek.”',
        question:
          'Apa yang dilakukan keluarga besar saat malam tiba di halaman Honai?',
        options: [
          {
            id: 'i-den-2a',
            text: 'Hanya Koban dan Paman Yogi saja yang duduk berdua di bawah pohon rindang menghadap bukit.',
            isCorrect: false,
            feedback:
              'Duduk berdua di bawah pohon terjadi lebih awal, bukan saat malam di halaman Honai.',
          },
          {
            id: 'i-den-2b',
            text: 'Warga berjalan keliling kampung sambil membawa obor untuk mengantarkan kepulangan kerabat.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Mereka duduk bersama di dekat api unggun halaman Honai.',
          },
          {
            id: 'i-den-2c',
            text: 'Keluarga besar duduk berkumpul di dekat api unggun sambil bercerita mengenang kebaikan nenek.',
            isCorrect: true,
            feedback:
              'Tepat! Semua kejadian itu tertulis langsung dalam kutipan cerita.',
          },
        ],
      },
    ],
    connotativeQuestions: [
      {
        id: 'i-con-1',
        excerpt:
          '“Setiap jari memiliki bentuk dan peran yang berbeda, tetapi mereka terikat dalam satu kesatuan tangan yang utuh dan saling melengkapi.”',
        question: 'Apa maksud perumpamaan jari-jari tangan yang diceritakan Paman Yogi?',
        options: [
          {
            id: 'i-con-1a',
            text: 'Semua anggota keluarga harus punya tugas yang sama persis supaya tetap akrab satu sama lain.',
            isCorrect: false,
            feedback:
              'Bukan sama persis. Setiap jari berbeda bentuk dan tugasnya, tetapi tetap satu kesatuan.',
          },
          {
            id: 'i-con-1b',
            text: 'Keluarga punya tugas berbeda-beda, namun tetap satu kesatuan yang saling jaga dan ikut merasa sedih.',
            isCorrect: true,
            feedback:
              'Benar! Jika satu anggota keluarga berduka, seluruh keluarga ikut merasakannya bersama.',
          },
          {
            id: 'i-con-1c',
            text: 'Tangan manusia hanya bisa bekerja dengan baik kalau kelima jarinya berukuran sama panjang.',
            isCorrect: false,
            feedback:
              'Bukan ukuran panjang jarinya, melainkan persatuan keluarga meski berbeda peran.',
          },
        ],
      },
      {
        id: 'i-con-2',
        excerpt:
          '“Secara konotatif, Iki Palek melambangkan rasa cinta yang abadi, ikatan kekeluargaan yang tak terputus, serta wujud rasa hormat yang tinggi.”',
        question: 'Mengapa tradisi ini membuat keluarga yang sedang berduka merasa lebih kuat?',
        options: [
          {
            id: 'i-con-2a',
            text: 'Karena menunjukkan bahwa seluruh kerabat dan tetangga hadir menemani dan ikut merasakan duka bersama.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Dalam budaya suku Dani, tidak ada orang yang menanggung sedih sendirian.',
          },
          {
            id: 'i-con-2b',
            text: 'Karena setiap warga harus menahan kesedihan dan berdiam diri di rumah masing-masing.',
            isCorrect: false,
            feedback:
              'Sebaliknya, kerabat dan tetangga datang berkumpul untuk saling menguatkan.',
          },
          {
            id: 'i-con-2c',
            text: 'Karena upacara itu membuat keluarga tampak paling terhormat di hadapan desa-desa tetangga.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Tujuannya adalah kasih sayang dan saling menghibur, bukan pamer.',
          },
        ],
      },
    ],
    signifierLabel: 'Tanda di Cerita',
    signifierDescription:
      'Sanak saudara dan tetangga berkumpul bersama di halaman Honai pada malam berkabung.',
    signifiedQuestion: 'Apa arti langsung dari berkumpulnya keluarga pada malam itu?',
    signifiedOptions: [
      {
        id: 'i-sig-a',
        text: 'Keluarga sedang berkumpul dalam suasana duka karena wafatnya nenek Koban tersayang.',
        isCorrect: true,
        feedback:
          'Tepat! Pertemuan itu langsung menandai momen berkabung atas kepergian nenek.',
      },
      {
        id: 'i-sig-b',
        text: 'Pesan baik bahwa gotong royong suku Dani harus selalu diajarkan kepada semua siswa SD.',
        isCorrect: false,
        feedback:
          'Itu pesan kebaikan dari cerita, bukan arti langsung dari kejadian malam berkabung itu.',
      },
      {
        id: 'i-sig-c',
        text: 'Rapat warga kampung setiap bulan untuk membagi jadwal kerja bakti membersihkan jalan.',
        isCorrect: false,
        feedback:
          'Tidak sesuai cerita. Pertemuan malam itu adalah saat mengenang kepergian nenek.',
      },
    ],
    mythQuestion:
      'Pesan kebaikan apa yang dipahami Koban di bawah langit berbintang pada akhir cerita?',
    mythOptions: [
      {
        id: 'i-myth-a',
        text: 'Supaya tidak lagi merasa sedih, kita sebaiknya melupakan semua kenangan tentang orang yang wafat.',
        isCorrect: false,
        feedback:
          'Justru keluarga saling bercerita mengenang kebaikan nenek agar bisa terus ditiru.',
      },
      {
        id: 'i-myth-b',
        text: 'Rasa sedih cukup ditanggung sendiri di dalam hati tanpa perlu diceritakan kepada siapa pun.',
        isCorrect: false,
        feedback:
          'Kurang tepat. Cerita mengajarkan pentingnya saling merangkul dalam keluarga.',
      },
      {
        id: 'i-myth-c',
        text: 'Kasih sayang keluarga dan gotong royong membuat duka terasa lebih ringan serta mengajak kita meniru kebaikan nenek.',
        isCorrect: true,
        feedback:
          'Benar! Saling menguatkan dan meneruskan kebaikan adalah pesan utama cerita ini.',
      },
    ],
    takeawaySummary: {
      denotasi: 'Tanda duka adat serta keluarga besar yang duduk bersama dekat api unggun halaman Honai.',
      konotasi: 'Cinta yang tak terputus, rasa hormat, dan keluarga yang bersatu seperti jari satu tangan.',
      mitos: 'Saling menolong saat susah membuat beban terasa ringan dan menjaga kebaikan tetap hidup.',
    },
  },

  'makna-wam-natan': {
    bookId: 'makna-wam-natan',
    symbolTitle: 'Wamko & Acara Bakar Batu',
    introSummary:
      'Dalam kisah Natan dan Kakek Yogima, kita membedakan tugas harian merawat babi ternak (denotatif) dengan rasa syukur dan senang berbagi (konotatif).',
    denotativeQuestions: [
      {
        id: 'w-den-1',
        excerpt:
          '“Setiap pagi sebelum berangkat sekolah, Natan dengan penuh tanggung jawab memberi Wamko rumput segar dan potongan ubi jalar.”',
        question:
          'Apa yang selalu dilakukan Natan pada pagi hari sebelum ia berangkat ke sekolah?',
        options: [
          {
            id: 'w-den-1a',
            text: 'Natan dan Wane merapikan pagar bambu kandang Wamko supaya aman dari angin gunung.',
            isCorrect: false,
            feedback:
              'Memperbaiki pagar kandang bersama Wane dilakukan pada sore hari, bukan setiap pagi.',
          },
          {
            id: 'w-den-1b',
            text: 'Natan memberi makan Wamko dengan rumput segar dan potongan ubi jalar di kandangnya.',
            isCorrect: true,
            feedback:
              'Benar! Memberi makan rumput segar dan ubi jalar tertulis langsung di awal cerita.',
          },
          {
            id: 'w-den-1c',
            text: 'Kakek Yogima membawa Wamko ke lapangan desa untuk acara makan bersama seluruh warga.',
            isCorrect: false,
            feedback:
              'Acara makan bersama di lapangan terjadi di pertengahan cerita saat pesta panen.',
          },
        ],
      },
      {
        id: 'w-den-2',
        excerpt:
          '“Natan dan Wane bahu-membahu membantu mengumpulkan kayu bakar dan menyusun batu-batu kali untuk persiapan tradisi masak bakar batu.”',
        question:
          'Barang apa saja yang dikumpulkan Natan dan Wane di lapangan desa untuk acara tersebut?',
        options: [
          {
            id: 'w-den-2a',
            text: 'Batang bambu panjang dan rumput hijau untuk membuat pagar kandang baru di tepi lapangan.',
            isCorrect: false,
            feedback:
              'Bambu digunakan untuk kandang di rumah, bukan untuk memasak bakar batu.',
          },
          {
            id: 'w-den-2b',
            text: 'Daun ubi jalar yang sudah dipotong dan keranjang anyaman untuk membawa buku sekolah.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Di kutipan jelas tertulis kayu bakar dan batu-batu kali.',
          },
          {
            id: 'w-den-2c',
            text: 'Kayu bakar dan batu-batu kali yang disusun untuk persiapan memasak tradisi bakar batu.',
            isCorrect: true,
            feedback:
              'Tepat! Kayu bakar dan batu-batu kali adalah benda nyata yang mereka siapkan.',
          },
        ],
      },
    ],
    connotativeQuestions: [
      {
        id: 'w-con-1',
        excerpt:
          '“Kakek mengingatkan bahwa merawat ternak wam bukan sekadar memberi makan harian. Bagi masyarakat Dani, wam adalah wujud rasa syukur atas rezeki.”',
        question: 'Apa makna baik (konotatif) dari tugas Natan merawat Wamko dengan rajin setiap pagi?',
        options: [
          {
            id: 'w-con-1a',
            text: 'Cara berlatih beternak supaya kelak Natan bisa menjual ternak dengan harga paling mahal.',
            isCorrect: false,
            feedback:
              'Bukan soal mencari untung dagang. Kakek mengajarkan tanggung jawab dan rasa syukur.',
          },
          {
            id: 'w-con-1b',
            text: 'Wujud rasa syukur atas rezeki dan latihan menjaga kepercayaan keluarga dengan penuh tanggung jawab.',
            isCorrect: true,
            feedback:
              'Benar sekali! Merawat Wamko dengan teliti melatih rasa syukur dan amanah keluarga.',
          },
          {
            id: 'w-con-1c',
            text: 'Tugas wajib dari sekolah dasar agar setiap murid punya bahan cerita saat hari Jumat.',
            isCorrect: false,
            feedback:
              'Merawat Wamko adalah kepercayaan keluarga Natan, bukan tugas dari sekolah.',
          },
        ],
      },
      {
        id: 'w-con-2',
        excerpt:
          '“Nilai kehormatan seseorang tidak diukur dari seberapa banyak harta yang ia miliki, melainkan dari keikhlasan untuk berbagi.”',
        question: 'Apa pesan dari kerelaan keluarga Natan menyumbangkan Wamko untuk makan bersama warga desa?',
        options: [
          {
            id: 'w-con-2a',
            text: 'Tanda ketulusan berbagi, rasa syukur bersama, dan cara mempererat persaudaraan warga kampung.',
            isCorrect: true,
            feedback:
              'Tepat! Kehormatan seseorang tumbuh dari hati yang tulus berbagi dan menjaga kerukunan.',
          },
          {
            id: 'w-con-2b',
            text: 'Bukti bahwa keluarga yang menyumbangkan babi paling gemuk berhak mengatur warga kampung.',
            isCorrect: false,
            feedback:
              'Salah! Kakek justru berpesan bahwa kehormatan tidak diukur dari banyaknya harta.',
          },
          {
            id: 'w-con-2c',
            text: 'Pengganti tugas kerja bakti supaya Natan dan Wane tidak perlu ikut mengangkat batu kali.',
            isCorrect: false,
            feedback:
              'Keliru. Natan dan Wane tetap ikut bekerja sama mengumpulkan kayu bakar dan batu kali.',
          },
        ],
      },
    ],
    signifierLabel: 'Tanda di Cerita',
    signifierDescription:
      'Warga desa mengumpulkan kayu bakar, batu kali, dan makanan ke lapangan kampung.',
    signifiedQuestion: 'Apa arti langsung dari kegiatan persiapan warga tersebut?',
    signifiedOptions: [
      {
        id: 'w-sig-a',
        text: 'Kehormatan warga diukur dari ketulusan hatinya membantu sesama tanpa mengharap balasan.',
        isCorrect: false,
        feedback:
          'Itu pesan moral cerita, bukan arti langsung dari menyiapkan kayu bakar dan batu kali.',
      },
      {
        id: 'w-sig-b',
        text: 'Warga bersiap memasak bersama lewat tradisi bakar batu untuk merayakan syukuran panen.',
        isCorrect: true,
        feedback:
          'Tepat! Kayu bakar dan batu kali langsung berarti persiapan memasak bersama.',
      },
      {
        id: 'w-sig-c',
        text: 'Warga hendak membangun dinding batu di pinggir sungai agar kandang ternak tidak kebanjiran.',
        isCorrect: false,
        feedback:
          'Batu kali di lapangan tidak dipakai membendung sungai, melainkan untuk masak bakar batu.',
      },
    ],
    mythQuestion:
      'Pesan kebaikan apa yang dipahami Natan saat berjalan pulang melewati perbukitan?',
    mythOptions: [
      {
        id: 'w-myth-a',
        text: 'Pekerjaan kampung hanya akan selesai kalau semua anak kelas enam membantu setelah pulang sekolah.',
        isCorrect: false,
        feedback:
          'Bukan hanya soal jam pulang sekolah; pesan utamanya adalah tentang kebahagiaan berbagi.',
      },
      {
        id: 'w-myth-b',
        text: 'Hidup warga akan lebih senang apabila setiap keluarga menyimpan semua hasil ternaknya sendiri.',
        isCorrect: false,
        feedback:
          'Kebalikannya! Cerita mengajarkan bahwa kebahagiaan datang saat kita mau berbagi.',
      },
      {
        id: 'w-myth-c',
        text: 'Kebahagiaan dan kehormatan sejati lahir dari rasa syukur, hati yang ikhlas berbagi, dan hidup rukun.',
        isCorrect: true,
        feedback:
          'Benar! Itulah nilai budaya baik masyarakat Lembah Baliem yang dipahami Natan.',
      },
    ],
    takeawaySummary: {
      denotasi: 'Merawat babi ternak setiap pagi serta memasak bersama warga dalam acara bakar batu.',
      konotasi: 'Tanda syukur atas rezeki, menjaga kepercayaan keluarga, dan menyambung persaudaraan.',
      mitos: 'Kehormatan sejati tumbuh dari hati yang tulus berbagi dan kerukunan kampung.',
    },
  },

  'rajutan-kasih-noken-linya': {
    bookId: 'rajutan-kasih-noken-linya',
    symbolTitle: 'Anyaman Tas Noken Linya',
    introSummary:
      'Bersama Linya dan Nenek Akun, kita mengenal bahan dan cara memakai tas noken (denotatif) lalu memahami pesan kesabaran dan kasih keluarga (konotatif).',
    denotativeQuestions: [
      {
        id: 'n-den-1',
        excerpt:
          '“Nenek Akun sedang menyiapkan serat alami dari kulit kayu pohon pilihan untuk dijadikan benang noken. Dengan sabar, Nenek memperlihatkan cara memisahkan untaian serat hingga menjadi halus dan siap dipilin.”',
        question:
          'Menurut bacaan, bahan apa yang disiapkan Nenek Akun untuk dibuat menjadi benang noken?',
        options: [
          {
            id: 'n-den-1a',
            text: 'Nenek langsung mewarnai tas noken yang sudah jadi dengan warna dari tumbuhan lokal.',
            isCorrect: false,
            feedback:
              'Pewarnaan baru dilakukan Linya setelah ia mahir memilin benang dan membuat simpul.',
          },
          {
            id: 'n-den-1b',
            text: 'Nenek menyiapkan dan memisahkan serat alami dari kulit kayu pohon pilihan hingga halus.',
            isCorrect: true,
            feedback:
              'Tepat! Bahan dan langkah awal yang dilakukan Nenek tertulis langsung di kutipan.',
          },
          {
            id: 'n-den-1c',
            text: 'Nenek mengisi noken tua dengan ubi jalar hasil panen sepulang berjalan dari kebun desa.',
            isCorrect: false,
            feedback:
              'Yang membawa noken tua berisi ubi jalar dari kebun adalah Linya di awal cerita.',
          },
        ],
      },
      {
        id: 'n-den-2',
        excerpt:
          '“Dengan rasa bangga, Linya menggantungkan tali noken barunya di dahi, menyangga beban kecil di punggungnya saat berjalan berdampingan bersama Nenek Akun menuju kebun desa.”',
        question:
          'Bagaimana cara Linya memakai tas noken barunya saat berjalan menuju kebun?',
        options: [
          {
            id: 'n-den-2a',
            text: 'Linya menyampirkan tali tas di satu bahu kanannya sambil memegang jarum kayu di tangan kiri.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Tali noken digantungkan di dahi untuk menyangga beban di punggung.',
          },
          {
            id: 'n-den-2b',
            text: 'Linya meminjamkan noken barunya kepada Riko agar dipakai membawa buku pelajaran ke sekolah.',
            isCorrect: false,
            feedback:
              'Riko punya noken buatannya sendiri, sedangkan Linya memakai nokennya menuju kebun.',
          },
          {
            id: 'n-den-2c',
            text: 'Linya menggantungkan tali noken di dahi dan bagian tas menyangga beban di punggungnya.',
            isCorrect: true,
            feedback:
              'Benar! Cara memakai noken itu tertulis langsung di dalam kutipan.',
          },
        ],
      },
    ],
    connotativeQuestions: [
      {
        id: 'n-con-1',
        excerpt:
          '“Noken bukan sekadar tas biasa... Noken merupakan lambang kehidupan, pemeliharaan, serta kasih sayang keluarga.”',
        question: 'Apa arti pesan baik (konotatif) dari tas noken bagi masyarakat Papua?',
        options: [
          {
            id: 'n-con-1a',
            text: 'Menunjukkan siapa perajin yang mampu membuat garis warna paling banyak di seluruh kampung.',
            isCorrect: false,
            feedback:
              'Bukan untuk bersaing, melainkan tanda ketelitian dan kasih sayang keluarga.',
          },
          {
            id: 'n-con-1b',
            text: 'Melambangkan kasih sayang keluarga, kesabaran, ketelitian, dan penjagaan dalam hidup sehari-hari.',
            isCorrect: true,
            feedback:
              'Benar! Setiap simpul rajutan menyimpan kesabaran dan kasih sayang keluarga.',
          },
          {
            id: 'n-con-1c',
            text: 'Menandakan bahwa tugas merajut dan berkebun di gunung hanya boleh dikerjakan oleh anak perempuan.',
            isCorrect: false,
            feedback:
              'Salah. Di cerita, Riko juga membuat dan bangga memakai noken untuk bersekolah.',
          },
        ],
      },
      {
        id: 'n-con-2',
        excerpt:
          '“Riko menunjukkan bahwa baik anak laki-laki maupun perempuan, pria maupun wanita, semuanya bangga memakai noken.”',
        question: 'Pesan baik apa yang kita pelajari saat Riko datang membawa noken buatannya sendiri?',
        options: [
          {
            id: 'n-con-2a',
            text: 'Noken adalah kebanggaan bersama yang boleh dipelajari dan dipakai oleh laki-laki maupun perempuan.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Semua anak sama-sama bangga menjaga dan memakai warisan budaya Papua.',
          },
          {
            id: 'n-con-2b',
            text: 'Noken buatan anak laki-laki dibuat lebih tebal karena khusus dipakai membawa buku pelajaran.',
            isCorrect: false,
            feedback:
              'Tidak ada perbedaan seperti itu; pesannya adalah kebanggaan yang sama bagi semua.',
          },
          {
            id: 'n-con-2c',
            text: 'Setiap siswa kelas enam wajib bertukar tas noken buatan sendiri sebelum maju ke depan kelas.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Riko berkunjung membawa nokennya sendiri, bukan untuk bertukar tas.',
          },
        ],
      },
    ],
    signifierLabel: 'Tanda di Cerita',
    signifierDescription:
      'Serat kulit kayu yang dipilin dan dirajut bergaris warna alami lalu digantung di dahi.',
    signifiedQuestion: 'Apa guna langsung dari tas anyaman tersebut?',
    signifiedOptions: [
      {
        id: 'n-sig-a',
        text: 'Rasa bangga anak Papua yang belajar sabar dan tenang saat berlatih bersama nenek.',
        isCorrect: false,
        feedback:
          'Itu pesan baik di balik proses merajutnya, bukan guna langsung dari tas noken.',
      },
      {
        id: 'n-sig-b',
        text: 'Wadah yang kuat untuk membawa hasil kebun, kayu bakar, buku sekolah, hingga menggendong bayi.',
        isCorrect: true,
        feedback:
          'Tepat! Itulah guna langsung noken dalam kegiatan sehari-hari warga.',
      },
      {
        id: 'n-sig-c',
        text: 'Jarum kayu milik Nenek Akun yang dipakai untuk mengunci pola garis warna-warni.',
        isCorrect: false,
        feedback:
          'Jarum kayu adalah alat untuk merajutnya, bukan guna langsung dari tas noken.',
      },
    ],
    mythQuestion:
      'Pesan kebaikan apa yang diyakini Linya saat berdiri memandang lembah hijau di akhir cerita?',
    mythOptions: [
      {
        id: 'n-myth-a',
        text: 'Tas noken baru dianggap indah kalau memakai pewarna tanaman dari hutan yang sulit dicari.',
        isCorrect: false,
        feedback:
          'Bukan soal warna yang sulit dicari; yang utama adalah menjaga keterampilan budaya dan kasih keluarga.',
      },
      {
        id: 'n-myth-b',
        text: 'Keterampilan merajut serat kulit kayu lama-kelamaan hanya perlu dikerjakan oleh para nenek di rumah.',
        isCorrect: false,
        feedback:
          'Sebaliknya, Linya yakin anak-anak muda Papua yang harus terus merajut dan menjaganya.',
      },
      {
        id: 'n-myth-c',
        text: 'Selama anak-anak Papua rajin belajar merajut dengan tekun, budaya dan kehangatan keluarga tetap terjaga.',
        isCorrect: true,
        feedback:
          'Benar sekali! Mewariskan keterampilan kepada anak muda menjaga budaya tetap hidup.',
      },
    ],
    takeawaySummary: {
      denotasi: 'Tas rajutan dari serat kulit kayu yang disandang di dahi untuk membawa berbagai barang.',
      konotasi: 'Kesabaran, ketelitian, lambang kasih sayang keluarga, dan kebanggaan bersama.',
      mitos: 'Budaya tetap hidup saat anak-anak muda tekun belajar dan bangga melestarikannya.',
    },
  },

  'pelajaran-budaya-kula': {
    bookId: 'pelajaran-budaya-kula',
    symbolTitle: 'Mengusap Tanah & Rasa Empati',
    introSummary:
      'Bersama Kula dan Kakek Hubi, kita melihat kejadian nyata di jalan desa (denotatif) lalu memahami arti rasa ikut peduli kepada teman yang berduka (konotatif).',
    denotativeQuestions: [
      {
        id: 'k-den-1',
        excerpt:
          '“Di sepanjang jalan desa, Kula melihat suasana hening saat warga berkumpul untuk menyatakan duka atas kepergian seorang tokoh desa. Beberapa warga tampak membubuhkan sedikit tanah ke lengan dan wajah mereka.”',
        question:
          'Apa yang dilihat langsung oleh Kula di sepanjang jalan desa saat pulang bersama Kakek Hubi?',
        options: [
          {
            id: 'k-den-1a',
            text: 'Warga duduk di bangku kayu depan Honai sambil mendengarkan Kakek Hubi bercerita tentang asal tanah.',
            isCorrect: false,
            feedback:
              'Duduk di bangku depan Honai baru dilakukan Kula dan Kakek Hubi pada halaman berikutnya.',
          },
          {
            id: 'k-den-1b',
            text: 'Warga berkumpul dengan suasana hening dan sebagian mengusapkan sedikit tanah ke lengan serta wajah.',
            isCorrect: true,
            feedback:
              'Benar! Suasana hening dan warga mengusapkan tanah terlihat langsung di jalan desa.',
          },
          {
            id: 'k-den-1c',
            text: 'Anak-anak kelas enam membawa ikat kayu bakar dan ubi jalar ke rumah keluarga tokoh yang meninggal.',
            isCorrect: false,
            feedback:
              'Membawa kayu bakar dan ubi jalar baru dilakukan Kula dan Deki keesokan harinya sepulang sekolah.',
          },
        ],
      },
      {
        id: 'k-den-2',
        excerpt:
          '“Seusai jam sekolah, Kula dan Deki bekerja sama membantu keluarga yang berduka. Mereka membawa ikat kayu bakar dan potongan ubi jalar untuk persiapan perjamuan sederhana kebersamaan desa...”',
        question:
          'Apa yang dikerjakan Kula dan Deki setelah jam pelajaran sekolah selesai?',
        options: [
          {
            id: 'k-den-2a',
            text: 'Mereka langsung maju ke depan kelas enam untuk bercerita tentang arti tradisi tanah dan lumpur.',
            isCorrect: false,
            feedback:
              'Bercerita di depan kelas baru dilakukan Kula pada hari Jumat setelah membantu keluarga Deki.',
          },
          {
            id: 'k-den-2b',
            text: 'Mereka berdua tetap duduk diam di halaman sekolah supaya tidak mengganggu warga yang berkabung.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Sepulang sekolah, Kula dan Deki ikut membantu keluarga yang berduka.',
          },
          {
            id: 'k-den-2c',
            text: 'Mereka membawa ikat kayu bakar dan potongan ubi jalar untuk membantu persiapan makan warga.',
            isCorrect: true,
            feedback:
              'Tepat! Membawa kayu bakar dan potongan ubi jalar tertulis langsung di kutipan cerita.',
          },
        ],
      },
    ],
    connotativeQuestions: [
      {
        id: 'k-con-1',
        excerpt:
          '“Kula kini memahami bahwa tradisi lumpur dalam duka bukan sekadar simbol fisik, melainkan bahasa kasih tanpa kata.”',
        question: 'Mengapa tradisi mengusapkan lumpur disebut sebagai “bahasa kasih tanpa kata”?',
        options: [
          {
            id: 'k-con-1a',
            text: 'Karena warga tidak diizinkan berbicara sama sekali ketika berjalan di jalanan desa saat berduka.',
            isCorrect: false,
            feedback:
              'Bukan dilarang berbicara; artinya perhatian dan sayang bisa terasa langsung lewat perbuatan nyata.',
          },
          {
            id: 'k-con-1b',
            text: 'Karena tindakan itu membuat keluarga yang sedih merasa dipeluk dan ditemani agar tidak merasa sendirian.',
            isCorrect: true,
            feedback:
              'Benar! Bagi keluarga Deki, tindakan tetangga terasa seperti pelukan hangat yang menguatkan hati.',
          },
          {
            id: 'k-con-1c',
            text: 'Karena warga ingin menunjukkan bahwa mereka tetap rajin pergi berkebun walaupun cuaca sedang mendung.',
            isCorrect: false,
            feedback:
              'Kurang tepat. Lumpur diusapkan saat berduka sebagai tanda ikut merasakan sedih bersama.',
          },
        ],
      },
      {
        id: 'k-con-2',
        excerpt:
          '“Dalam budaya Dani, tanah adalah tempat hidup bermula dan tempat manusia akan kembali.”',
        question: 'Pesan penting apa yang diajarkan oleh unsur tanah dalam penjelasan Kakek Hubi?',
        options: [
          {
            id: 'k-con-2a',
            text: 'Mengingatkan agar manusia tetap sederhana, ingat asal-usul hidup, serta menghormati alam dan sesama.',
            isCorrect: true,
            feedback:
              'Tepat sekali! Kesadaran itu membuat kita rendah hati dan saling menyayangi sesama.',
          },
          {
            id: 'k-con-2b',
            text: 'Mengajarkan bahwa tanah kebun harus dibagikan rata kepada seluruh warga sebelum acara dimulai.',
            isCorrect: false,
            feedback:
              'Tidak sesuai cerita. Kakek Hubi berbicara tentang kesederhanaan dan rasa hormat kepada alam.',
          },
          {
            id: 'k-con-2c',
            text: 'Menjelaskan bahwa jalan desa di Lembah Baliem sering berlumpur sehingga warga terbiasa memakainya.',
            isCorrect: false,
            feedback:
              'Salah. Tanah diusapkan dengan sengaja dan penuh hormat sebagai simbol kesederhanaan.',
          },
        ],
      },
    ],
    signifierLabel: 'Tanda di Cerita',
    signifierDescription:
      'Sedikit tanah atau lumpur yang diusapkan tetangga dan kerabat pada lengan serta wajah.',
    signifiedQuestion: 'Apa arti langsung dari tindakan warga tersebut?',
    signifiedOptions: [
      {
        id: 'k-sig-a',
        text: 'Tanda ikut berduka cita dari warga yang berkumpul saat seorang tokoh desa meninggal dunia.',
        isCorrect: true,
        feedback:
          'Tepat! Mengusapkan tanah langsung menandakan warga hadir untuk menyatakan duka cita.',
      },
      {
        id: 'k-sig-b',
        text: 'Pelajaran berharga tentang cara menanam ubi jalar yang baik agar subur di tanah pegunungan.',
        isCorrect: false,
        feedback:
          'Tidak sesuai cerita. Momen di jalan desa itu adalah suasana duka cita warga.',
      },
      {
        id: 'k-sig-c',
        text: 'Persiapan gotong royong mengangkat kayu bakar dan ubi jalar ke rumah keluarga Deki.',
        isCorrect: false,
        feedback:
          'Mengangkat kayu bakar adalah bantuan sesudah sekolah, bukan arti langsung dari mengusapkan tanah.',
      },
    ],
    mythQuestion:
      'Pesan kebaikan apa yang dipelajari Kula di akhir perjalanannya melintasi bukit hijau?',
    mythOptions: [
      {
        id: 'k-myth-a',
        text: 'Cara menghibur teman yang berduka cukup dengan bercerita di depan kelas saat pelajaran hari Jumat.',
        isCorrect: false,
        feedback:
          'Kula bukan hanya bercerita di kelas, tetapi benar-benar menemani Deki dan ikut membantu.',
      },
      {
        id: 'k-myth-b',
        text: 'Sikap peduli dan tolong-menolong cukup ditunjukkan ketika ada tetangga yang sedang berkabung saja.',
        isCorrect: false,
        feedback:
          'Kurang tepat. Kula belajar mau berbagi baik saat teman sedih maupun saat senang.',
      },
      {
        id: 'k-myth-c',
        text: 'Peduli sejati artinya mau berbagi saat sedih maupun senang, menjaga rukun, dan menghormati alam sekitar.',
        isCorrect: true,
        feedback:
          'Sempurna! Kula memadukan perasaan peduli dengan perbuatan nyata menolong sahabatnya.',
      },
    ],
    takeawaySummary: {
      denotasi: 'Mengusapkan sedikit tanah pada lengan dan wajah saat warga berkumpul dalam duka.',
      konotasi: 'Kesederhanaan, bahasa kasih tanpa kata, dan semua warga sama-sama ikut merasakan sedih.',
      mitos: 'Peduli sejati ditunjukkan dengan hadir menemani, menolong nyata, serta hormat pada alam dan sesama.',
    },
  },
};
