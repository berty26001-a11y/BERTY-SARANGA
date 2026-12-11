export type FacioneSkillLabel =
  | 'Memahami Arti (Interpretasi)'
  | 'Mencari Bukti (Analisis)'
  | 'Menilai Pendapat (Evaluasi)'
  | 'Menebak Akibat (Inferensi)'
  | 'Menjelaskan Alasan (Eksplanasi)';

export interface FacioneOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface FacioneQuestion {
  id: string;
  skill: FacioneSkillLabel;
  promptContext: string;
  question: string;
  options: FacioneOption[];
}

export interface BookFacioneActivity {
  bookId: string;
  topicTitle: string;
  introNote: string;
  // Tahap 1: Memahami Arti & Mencari Bukti
  interpretation: FacioneQuestion;
  analysis: FacioneQuestion;
  // Tahap 2: Menilai Pendapat & Menebak Akibat
  evaluation: FacioneQuestion;
  inference: FacioneQuestion;
  // Tahap 3: Menjelaskan Alasan & Bercermin pada Diri
  explanation: FacioneQuestion;
  selfRegulation: {
    prompt: string;
    guidingChoices: string[];
    placeholder: string;
  };
}

export const FACIONE_ACTIVITIES: Record<string, BookFacioneActivity> = {
  'honai-dan-ebeai': {
    bookId: 'honai-dan-ebeai',
    topicTitle: 'Berpikir Kritis: Rumah Honai & Ebe’ai',
    introNote:
      'Ayo berlatih berpikir kritis lewat kisah Wene dan Nelu saat mengamati rumah Honai dan Ebe’ai di kampung mereka.',
    interpretation: {
      id: 'fh-int',
      skill: 'Memahami Arti (Interpretasi)',
      promptContext:
        'Wene dan Nelu sadar bahwa pembagian Honai dan Ebe’ai bukan aturan yang memisah-misahkan, tetapi pembagian tempat tinggal yang saling melengkapi.',
      question: 'Apa arti kalimat itu menurut isi cerita Wene dan Nelu?',
      options: [
        {
          id: 'fh-int-a',
          text: 'Warga tidak boleh saling berkunjung antara rumah Honai dan Ebe’ai supaya kegiatan adat tetap terpisah.',
          isCorrect: false,
          feedback:
            'Bukan begitu. Di cerita, Nelu mengajak Wene masuk ke Ebe’ai dan keduanya belajar bersama.',
        },
        {
          id: 'fh-int-b',
          text: 'Kedua rumah punya tugas berbeda, tetapi saling membantu agar keluarga terawat dan warga rukun.',
          isCorrect: true,
          feedback:
            'Kedua rumah memang berbeda tugasnya, tetapi tetap bekerja sama demi kebaikan keluarga dan warga.',
        },
        {
          id: 'fh-int-c',
          text: 'Rumah Honai dan Ebe’ai dibuat sama persis ukurannya supaya semua warga tinggal di tempat serupa.',
          isCorrect: false,
          feedback:
            'Ukuran Honai lebih tinggi daripada Ebe’ai. Yang sama adalah tujuan baik keduanya untuk keluarga.',
        },
      ],
    },
    analysis: {
      id: 'fh-ana',
      skill: 'Mencari Bukti (Analisis)',
      promptContext:
        'Di cerita tertulis: “Bentuk dinding bulat Honai dan Ebe’ai dibuat dengan pintar oleh nenek moyang suku Dani untuk menghadapi alam Lembah Baliem.”',
      question: 'Bukti mana dari cerita yang paling cocok membuktikan kepintaran bentuk rumah itu?',
      options: [
        {
          id: 'fh-ana-a',
          text: 'Asap tipis keluar dari atap jerami pada sore hari saat warga mulai pulang ke rumah untuk beristirahat.',
          isCorrect: false,
          feedback:
            'Asap itu tanda perapian sedang menyala, bukan bukti tentang bentuk dinding bulat rumah.',
        },
        {
          id: 'fh-ana-b',
          text: 'Wene dan Nelu mendapat tugas dari sekolah untuk melihat bentuk rumah adat di halaman kampung mereka.',
          isCorrect: false,
          feedback:
            'Itu hanya cerita tugas sekolah Wene dan Nelu, bukan bukti mengapa bentuk rumah itu pintar.',
        },
        {
          id: 'fh-ana-c',
          text: 'Dinding bulat tanpa sudut tajam dan kayu yang rapat bisa menahan angin dingin dari pegunungan.',
          isCorrect: true,
          feedback:
            'Bentuk bulat tanpa sudut tajam dan dinding kayu rapat memang dibuat agar rumah tetap hangat.',
        },
      ],
    },
    evaluation: {
      id: 'fh-eva',
      skill: 'Menilai Pendapat (Evaluasi)',
      promptContext:
        'Ada teman berkata: “Karena rapat warga diadakan di Honai, berarti mendidik anak di Ebe’ai tidak terlalu penting untuk kampung.”',
      question: 'Menurut isi cerita, bagaimana pendapat teman tersebut?',
      options: [
        {
          id: 'fh-eva-a',
          text: 'Pendapatnya benar, karena lantai bawah Honai adalah satu-satunya tempat untuk merencanakan kerja bakti.',
          isCorrect: false,
          feedback:
            'Pendapat itu lupa bahwa sikap baik warga justru diajarkan lebih dulu di rumah Ebe’ai.',
        },
        {
          id: 'fh-eva-b',
          text: 'Pendapatnya kurang tepat, karena pendidikan sopan santun di Ebe’ai menjadi bekal sebelum rapat di Honai.',
          isCorrect: true,
          feedback:
            'Cerita menjelaskan bahwa sikap baik yang diajarkan di Ebe’ai sangat penting sebelum rapat di Honai.',
        },
        {
          id: 'fh-eva-c',
          text: 'Pendapatnya setengah benar, karena anak berumur dua belas tahun belum boleh ikut rapat warga dewasa.',
          isCorrect: false,
          feedback:
            'Yang kita nilai adalah penting atau tidaknya rumah Ebe’ai, bukan soal umur anak dalam rapat.',
        },
      ],
    },
    inference: {
      id: 'fh-inf',
      skill: 'Menebak Akibat (Inferensi)',
      promptContext:
        'Di dalam Honai, warga duduk melingkar tanpa sudut tajam agar semua orang punya kedudukan sama saat berbicara.',
      question: 'Apa akibatnya jika saat rapat warga ada kelompok yang tidak mau mendengarkan pendapat orang lain?',
      options: [
        {
          id: 'fh-inf-a',
          text: 'Hasil rapat bisa menjadi tidak adil karena hanya keinginan sebagian orang saja yang didengarkan.',
          isCorrect: true,
          feedback:
            'Jika tidak mau saling mendengar, keputusan bersama jadi kurang adil bagi seluruh warga.',
        },
        {
          id: 'fh-inf-b',
          text: 'Udara di lantai atas Honai akan langsung terasa sangat dingin walaupun perapian sudah menyala.',
          isCorrect: false,
          feedback:
            'Tidak nyambung. Sikap tidak mau mendengar berkaitan dengan rasa adil, bukan suhu udara.',
        },
        {
          id: 'fh-inf-c',
          text: 'Ubi jalar yang dipanggang oleh ibu di dalam Ebe’ai menjadi tidak terasa hangat lagi saat dimakan.',
          isCorrect: false,
          feedback:
            'Sikap saat rapat warga tidak ada hubungannya dengan hangat atau dinginnya ubi panggang.',
        },
      ],
    },
    explanation: {
      id: 'fh-exp',
      skill: 'Menjelaskan Alasan (Eksplanasi)',
      promptContext:
        'Wene dan Nelu harus menceritakan hasil pengamatan mereka tentang Honai dan Ebe’ai di depan teman sekelas.',
      question: 'Penjelasan mana yang paling jelas menerangkan bentuk rumah dan nilai kebaikan di dalamnya?',
      options: [
        {
          id: 'fh-exp-a',
          text: 'Honai dibuat tinggi untuk kaum laki-laki dan Ebe’ai dibuat lebih rendah agar mudah dibedakan dari jauh.',
          isCorrect: false,
          feedback:
            'Penjelasan ini baru menyebut tingginya saja, belum menjelaskan nilai kebersamaannya.',
        },
        {
          id: 'fh-exp-b',
          text: 'Rumah adat suku Dani dibangun di halaman kampung supaya Wene dan Nelu mudah menyalakan api unggun.',
          isCorrect: false,
          feedback:
            'Kurang tepat. Rumah adat dibangun untuk menjaga kehangatan dan kerukunan seluruh keluarga.',
        },
        {
          id: 'fh-exp-c',
          text: 'Bentuk bulat melindungi penghuni dari dingin gunung sekaligus melatih hidup rukun, adil, dan sayang keluarga.',
          isCorrect: true,
          feedback:
            'Kalimat ini menjelaskan kegunaan bentuk rumah sekaligus sikap rukun dan sayang keluarga.',
        },
      ],
    },
    selfRegulation: {
      prompt:
        'Bercermin pada Diri: Dulu mungkin kamu mengira rumah adat hanya tempat tidur biasa. Setelah membaca kisah Honai dan Ebe’ai, sikap baik apa yang bisa kamu tiru di rumah atau di kelas?',
      guidingChoices: [
        'Saya ingin mendengarkan pendapat semua teman dengan adil saat belajar kelompok di kelas.',
        'Saya belajar bahwa saling menyayangi di rumah membuat kita lebih rukun saat bermain bersama.',
        'Saya ingin menjaga kerukunan di rumah dan menghargai kebiasaan baik dari setiap daerah.',
      ],
      placeholder: 'Tulis pendapatmu sendiri atau pilih salah satu kalimat di atas...',
    },
  },

  'tradisi-mumi-baliem': {
    bookId: 'tradisi-mumi-baliem',
    topicTitle: 'Berpikir Kritis: Menghargai Jasa Leluhur',
    introNote:
      'Ayo berlatih berpikir kritis lewat cerita Koban dan Kakek Yali saat belajar tentang sejarah dan penghormatan kepada orang tua serta pendahulu.',
    interpretation: {
      id: 'fm-int',
      skill: 'Memahami Arti (Interpretasi)',
      promptContext:
        'Kakek Yali berkata kepada Koban: “Mumi menjadi jembatan sejarah yang menghubungkan masa lalu, masa kini, dan masa depan.”',
      question: 'Apa maksud kata “jembatan sejarah” yang diucapkan Kakek Yali?',
      options: [
        {
          id: 'fm-int-a',
          text: 'Warga membuat jalan kayu yang panjang dari rumah menuju tempat penyimpanan benda sejarah desa.',
          isCorrect: false,
          feedback:
            'Itu arti jembatan yang sebenarnya. Kakek Yali memakai kata jembatan sebagai kiasan.',
        },
        {
          id: 'fm-int-b',
          text: 'Semua anak muda masa sekarang wajib belajar mengawetkan jasad agar kebiasaan lama tidak pernah hilang.',
          isCorrect: false,
          feedback:
            'Bukan itu maksudnya. Kakek Yali mengajak Koban meneruskan kebaikan dan kejujuran leluhur.',
        },
        {
          id: 'fm-int-c',
          text: 'Mumi mengingatkan anak sekarang pada jasa pendahulu agar kebaikannya terus diteruskan nanti.',
          isCorrect: true,
          feedback:
            'Mumi menjadi pengingat jasa pendahulu supaya sikap baik mereka terus hidup sampai masa depan.',
        },
      ],
    },
    analysis: {
      id: 'fm-ana',
      skill: 'Mencari Bukti (Analisis)',
      promptContext:
        'Awalnya Koban hanya melihat mumi sebagai benda tua. Setelah berbicara dengan Kakek Yali, ia merasa sangat hormat.',
      question: 'Bagian cerita mana yang paling jelas menjelaskan alasan perasaan Koban berubah?',
      options: [
        {
          id: 'fm-ana-a',
          text: 'Kakek Yali bercerita tentang doa adat, kesabaran merawat, dan jasa pemimpin yang dulu menjaga warga.',
          isCorrect: true,
          feedback:
            'Penjelasan tentang jasa besar sang pemimpin dan doa adat membuat Koban paham maknanya.',
        },
        {
          id: 'fm-ana-b',
          text: 'Koban berjalan bersama Kakek Yali di pagi hari yang sejuk dan berkabut tipis menuju tempat bersejarah.',
          isCorrect: false,
          feedback:
            'Suasana pagi yang sejuk hanya latar tempat, bukan alasan yang mengubah pikiran Koban.',
        },
        {
          id: 'fm-ana-c',
          text: 'Matahari sore mulai turun di langit Lembah Baliem ketika Koban dan Kakek Yali berjalan pulang.',
          isCorrect: false,
          feedback:
            'Waktu sore hari saat pulang tidak menjelaskan mengapa Koban jadi lebih menghormati tradisi.',
        },
      ],
    },
    evaluation: {
      id: 'fm-eva',
      skill: 'Menilai Pendapat (Evaluasi)',
      promptContext:
        'Ada orang berkata: “Karena mumi sudah jadi bagian sejarah masa lalu, anak sekarang tidak perlu lagi peduli pada pesan kebaikannya.”',
      question: 'Bagaimana pendapat kita terhadap perkataan orang itu sesuai isi cerita?',
      options: [
        {
          id: 'fm-eva-a',
          text: 'Perkataan itu benar, karena anak sekolah sekarang cukup memikirkan pelajaran masa depan saja.',
          isCorrect: false,
          feedback:
            'Kurang tepat. Cerita justru berpesan agar anak muda tetap ingat jasa pendahulu sambil belajar giat.',
        },
        {
          id: 'fm-eva-b',
          text: 'Perkataan itu keliru, karena nilai jujur, hormat pada orang tua, dan rukun tetap penting dilakukan sekarang.',
          isCorrect: true,
          feedback:
            'Sikap jujur, baik hati, dan menjaga persatuan selalu penting untuk dilakukan setiap hari.',
        },
        {
          id: 'fm-eva-c',
          text: 'Perkataan itu wajar, karena tempat bersejarah desa memang hanya boleh dimasuki oleh para orang tua.',
          isCorrect: false,
          feedback:
            'Tidak sesuai cerita. Kakek Yali justru mengajak Koban datang untuk belajar sejarah.',
        },
      ],
    },
    inference: {
      id: 'fm-inf',
      skill: 'Menebak Akibat (Inferensi)',
      promptContext:
        'Di akhir cerita, Koban berjanji untuk belajar rajin, menghormati orang tua, dan menjaga budaya baik sukunya.',
      question: 'Apa yang paling mungkin terjadi jika banyak anak muda meniru tekad baik Koban?',
      options: [
        {
          id: 'fm-inf-a',
          text: 'Semua benda bersejarah di desa akan dipindahkan masuk ke dalam ruang kelas di sekolah dasar.',
          isCorrect: false,
          feedback:
            'Benda sejarah tetap dirawat di tempat khusus agar terjaga dengan sopan dan aman.',
        },
        {
          id: 'fm-inf-b',
          text: 'Anak-anak tidak perlu lagi mendengarkan nasihat kakek atau nenek karena semua kisah sudah ditulis.',
          isCorrect: false,
          feedback:
            'Justru anak yang menghargai sejarah akan semakin senang mendengarkan nasihat orang tua.',
        },
        {
          id: 'fm-inf-c',
          text: 'Budaya baik daerah tetap dikenal sekaligus tumbuh anak-anak yang rajin, jujur, dan saling menyayangi.',
          isCorrect: true,
          feedback:
            'Rajin belajar dan menghargai budaya membuat anak tumbuh cerdas sekaligus berbudi baik.',
        },
      ],
    },
    explanation: {
      id: 'fm-exp',
      skill: 'Menjelaskan Alasan (Eksplanasi)',
      promptContext:
        'Bayangkan adik kelasmu bertanya mengapa warga suku Dani merawat mumi pendahulu mereka dengan sangat hati-hati.',
      question: 'Jawaban mana yang paling jelas dan tidak membuat adik kelas salah paham?',
      options: [
        {
          id: 'fm-exp-a',
          text: 'Mumi dirawat dengan baik agar kampung selalu ramai dikunjungi banyak tamu setiap hari libur sekolah.',
          isCorrect: false,
          feedback:
            'Cerita tidak membahas tamu liburan. Mumi dirawat karena rasa sayang dan hormat warga.',
        },
        {
          id: 'fm-exp-b',
          text: 'Mumi dirawat dengan doa dan sopan santun sebagai tanda cinta serta pengingat jasa pemimpin yang baik.',
          isCorrect: true,
          feedback:
            'Jawaban ini jelas, sopan, dan sesuai dengan pesan kasih sayang serta hormat di cerita.',
        },
        {
          id: 'fm-exp-c',
          text: 'Pengasapan dilakukan bertahun-tahun karena persediaan kayu bakar di bukit desa sangat banyak sekali.',
          isCorrect: false,
          feedback:
            'Bukan karena banyak kayu bakar, tetapi karena kehati-hatian dan kesungguhan menjaga jasad.',
        },
      ],
    },
    selfRegulation: {
      prompt:
        'Bercermin pada Diri: Kadang kita merasa bingung atau takut saat melihat kebiasaan daerah lain sebelum tahu ceritanya. Setelah membaca kisah Koban, bagaimana sikapmu jika melihat tradisi yang berbeda?',
      guidingChoices: [
        'Saya mau bertanya dengan sopan dan mencari tahu artinya terlebih dahulu sebelum menilai.',
        'Saya ingin lebih sering mendengarkan cerita dan nasihat dari orang tua atau kakek-nenek saya.',
        'Saya akan rajin belajar di sekolah sambil tetap bangga pada budaya baik daerah asal saya.',
      ],
      placeholder: 'Tulis pendapatmu sendiri tentang cara menghargai orang tua dan sejarah...',
    },
  },

  'tradisi-iki-palek': {
    bookId: 'tradisi-iki-palek',
    topicTitle: 'Berpikir Kritis: Saling Menguatkan Saat Sedih',
    introNote:
      'Ayo berlatih berpikir kritis lewat cerita Koban dan Paman Yogi tentang arti kebersamaan, perumpamaan jari tangan, dan rasa peduli.',
    interpretation: {
      id: 'fi-int',
      skill: 'Memahami Arti (Interpretasi)',
      promptContext:
        'Paman Yogi berkata kepada Koban: “Dalam kebiasaan kita, tidak ada orang yang menanggung sedih sendirian.”',
      question: 'Apa arti kalimat Paman Yogi tersebut sesuai isi cerita?',
      options: [
        {
          id: 'fi-int-a',
          text: 'Keluarga dan tetangga datang menghibur dan membantu agar rasa sedih bisa ditanggung bersama.',
          isCorrect: true,
          feedback:
            'Itulah arti kebersamaan: keluarga besar dan tetangga hadir menemani dan menguatkan.',
        },
        {
          id: 'fi-int-b',
          text: 'Warga desa tidak boleh menangis atau merasa sedih ketika ada anggota keluarga yang sudah tua meninggal.',
          isCorrect: false,
          feedback:
            'Merasa sedih itu wajar, tetapi keluarga tidak dibiarkan bersedih sendirian.',
        },
        {
          id: 'fi-int-c',
          text: 'Keluarga yang sedang berduka harus pindah tinggal di rumah tetangga sampai acara malam selesai.',
          isCorrect: false,
          feedback:
            'Tidak begitu. Tetangga dan kerabatlah yang datang berkumpul di halaman rumah keluarga yang berduka.',
        },
      ],
    },
    analysis: {
      id: 'fi-ana',
      skill: 'Mencari Bukti (Analisis)',
      promptContext:
        'Paman Yogi mengangkat tangannya dan menunjuk jari-jarinya untuk menjelaskan arti keluarga kepada Koban.',
      question: 'Mengapa contoh jari tangan cocok untuk menggambarkan rasa sedih satu keluarga?',
      options: [
        {
          id: 'fi-ana-a',
          text: 'Karena semua jari tangan punya ukuran sama panjang sehingga tidak ada satu pun yang berbeda.',
          isCorrect: false,
          feedback:
            'Di cerita tertulis bahwa bentuk dan tugas setiap jari berbeda-beda, bukan sama panjang.',
        },
        {
          id: 'fi-ana-b',
          text: 'Karena jari yang berbeda tugasnya menyatu di satu tangan, sehingga sakit satu dirasakan semuanya.',
          isCorrect: true,
          feedback:
            'Satu kesatuan itulah yang membuat kehilangan satu anggota keluarga dirasakan oleh semua.',
        },
        {
          id: 'fi-ana-c',
          text: 'Karena jari tangan mudah digerakkan di bawah pohon rindang saat hati sedang merasa sedih.',
          isCorrect: false,
          feedback:
            'Itu bukan alasannya. Paman Yogi memakai jari tangan untuk menunjukkan ikatan keluarga yang menyatu.',
        },
      ],
    },
    evaluation: {
      id: 'fi-eva',
      skill: 'Menilai Pendapat (Evaluasi)',
      promptContext:
        'Ada orang dari luar kampung yang melihat tradisi Iki Palek hanya dari luar lalu mengira isinya cuma kesedihan yang suram.',
      question: 'Apakah anggapan orang luar tersebut sudah lengkap sesuai isi cerita?',
      options: [
        {
          id: 'fi-eva-a',
          text: 'Sudah lengkap, karena malam berkumpul bersama memang hanya berisi tangisan tanpa rasa syukur.',
          isCorrect: false,
          feedback:
            'Di akhir cerita, Koban justru merasa aman, bersyukur, dan bangga berada di tengah keluarga.',
        },
        {
          id: 'fi-eva-b',
          text: 'Sudah tepat, karena anak seusia Koban memang belum bisa mengerti arti tanda kasih sayang.',
          isCorrect: false,
          feedback:
            'Di cerita, Koban mengerti dengan baik penjelasan Paman Yogi tentang rasa kasih keluarga.',
        },
        {
          id: 'fi-eva-c',
          text: 'Belum lengkap, karena bagi warga setempat tradisi itu menunjukkan cinta abadi, hormat, dan tolong-menolong.',
          isCorrect: true,
          feedback:
            'Memahami perasaan warga setempat membuat kita tahu ada cinta dan rasa hormat yang besar di baliknya.',
        },
      ],
    },
    inference: {
      id: 'fi-inf',
      skill: 'Menebak Akibat (Inferensi)',
      promptContext:
        'Paman Yogi berpesan: “Cara terbaik untuk mengenang kebaikan nenek adalah dengan meneruskan kebaikannya.”',
      question: 'Perbuatan nyata apa yang paling sesuai dengan pesan Paman Yogi tersebut?',
      options: [
        {
          id: 'fi-inf-a',
          text: 'Jarang mengunjungi rumah saudara supaya keluarga tidak teringat lagi pada kenangan masa lalu.',
          isCorrect: false,
          feedback:
            'Justru keluarga perlu saling mengunjungi dan menjaga kerukunan seperti pesan Paman Yogi.',
        },
        {
          id: 'fi-inf-b',
          text: 'Hidup rukun dengan saudara, menolong tetangga yang susah, dan menyayangi keluarga setiap hari.',
          isCorrect: true,
          feedback:
            'Meneruskan kebaikan nenek berarti berbuat baik dan menjaga kerukunan setiap hari.',
        },
        {
          id: 'fi-inf-c',
          text: 'Menyalakan api unggun setiap malam di halaman rumah meskipun tidak ada acara keluarga.',
          isCorrect: false,
          feedback:
            'Api unggun hanya suasana saat berkumpul, bukan cara utama meneruskan sikap baik nenek.',
        },
      ],
    },
    explanation: {
      id: 'fi-exp',
      skill: 'Menjelaskan Alasan (Eksplanasi)',
      promptContext:
        'Di akhir cerita, hati Koban tidak lagi takut atau merasa sendirian setelah duduk di halaman Honai pada malam hari.',
      question: 'Mengapa perasaan Koban bisa berubah menjadi lebih tenang dan bersyukur?',
      options: [
        {
          id: 'fi-exp-a',
          text: 'Karena hangatnya api unggun, cerita tentang nenek, dan dukungan keluarga besar membuat hatinya tenang.',
          isCorrect: true,
          feedback:
            'Kehadiran keluarga yang saling menyayangi membuat kesedihan terasa lebih ringan dan aman.',
        },
        {
          id: 'fi-exp-b',
          text: 'Karena bintang di langit malam Lembah Baliem membuat suasana sedih langsung berubah jadi pesta.',
          isCorrect: false,
          feedback:
            'Malam itu bukan pesta, melainkan pertemuan keluarga untuk saling menguatkan hati.',
        },
        {
          id: 'fi-exp-c',
          text: 'Karena Paman Yogi melarang Koban bercerita tentang nenek supaya ia cepat ingat pelajaran sekolah.',
          isCorrect: false,
          feedback:
            'Di cerita, keluarga justru saling bercerita untuk mengenang kebaikan nenek bersama-sama.',
        },
      ],
    },
    selfRegulation: {
      prompt:
        'Bercermin pada Diri: Jika ada teman di kelas atau tetangga yang sedang sedih karena kehilangan atau mendapat musibah, apa hal kecil yang bisa kamu lakukan untuk menguatkannya?',
      guidingChoices: [
        'Saya akan duduk menemani teman saya dan mendengarkan ceritanya dengan sabar.',
        'Saya belajar untuk memahami makna baik dari adat daerah lain sebelum memberi penilaian.',
        'Saya mau mengajak teman-teman sekelas ikut membantu kawan yang sedang kesusahan.',
      ],
      placeholder: 'Tulis cara sederhana untuk menghibur dan membantu teman yang sedang sedih...',
    },
  },

  'makna-wam-natan': {
    bookId: 'makna-wam-natan',
    topicTitle: 'Berpikir Kritis: Tanggung Jawab & Ikhlas Berbagi',
    introNote:
      'Ayo berlatih berpikir kritis lewat kisah Natan, Wane, dan Kakek Yogima saat merawat Wamko hingga acara bakar batu bersama warga desa.',
    interpretation: {
      id: 'fw-int',
      skill: 'Memahami Arti (Interpretasi)',
      promptContext:
        'Kakek Yogima berkata: “Kehormatan seseorang tidak diukur dari banyaknya harta, tetapi dari keikhlasan hati untuk berbagi.”',
      question: 'Apa arti orang yang “terhormat” menurut nasihat Kakek Yogima?',
      options: [
        {
          id: 'fw-int-a',
          text: 'Orang yang paling sering datang ke acara pekan budaya sekolah agar dikenal seluruh warga.',
          isCorrect: false,
          feedback:
            'Bukan karena sering tampil, melainkan karena tulus hati mau berbagi kepada sesama.',
        },
        {
          id: 'fw-int-b',
          text: 'Orang yang rela berbagi rezeki dengan tulus dan ikut menjaga kerukunan di kampung.',
          isCorrect: true,
          feedback:
            'Orang yang dihormati adalah orang yang tulus berbagi dan suka menolong sesama.',
        },
        {
          id: 'fw-int-c',
          text: 'Orang yang tidak lagi memelihara hewan ternak di kandang rumahnya sendiri setiap hari.',
          isCorrect: false,
          feedback:
            'Merawat ternak tetap tugas yang baik. Yang dipuji Kakek adalah ketulusan hati saat berbagi.',
        },
      ],
    },
    analysis: {
      id: 'fw-ana',
      skill: 'Mencari Bukti (Analisis)',
      promptContext:
        'Natan tidak merasa sedih atau rugi ketika keluarganya menyumbangkan Wamko untuk jamuan makan bersama warga desa.',
      question: 'Alasan mana dari cerita yang membuat hati Natan ikhlas melakukan hal itu?',
      options: [
        {
          id: 'fw-ana-a',
          text: 'Natan sudah merasa capek memotong rumput setiap pagi sebelum berangkat ke sekolah bersama teman.',
          isCorrect: false,
          feedback:
            'Di cerita, Natan selalu merawat Wamko dengan rajin dan penuh rasa tanggung jawab.',
        },
        {
          id: 'fw-ana-b',
          text: 'Wane berjanji akan mengganti semua tiang bambu kandang Wamko setelah perayaan panen selesai.',
          isCorrect: false,
          feedback:
            'Tidak ada janji mengganti tiang bambu setelah panen di dalam cerita.',
        },
        {
          id: 'fw-ana-c',
          text: 'Natan paham ajaran Kakek Yogima bahwa wam adalah tanda syukur dan pengikat persaudaraan warga.',
          isCorrect: true,
          feedback:
            'Karena sudah mengerti pesan Kakek Yogima, Natan merasa senang bisa ikut berbagi untuk warga.',
        },
      ],
    },
    evaluation: {
      id: 'fw-eva',
      skill: 'Menilai Pendapat (Evaluasi)',
      promptContext:
        'Ada dua cara membantu acara bakar batu desa: (1) Hanya memberi bahan makanan lalu langsung pulang; (2) Memberi makanan sekaligus ikut mengangkat kayu bakar dan menyusun batu bersama warga.',
      question: 'Mengapa cara kedua lebih cocok dengan pesan baik dalam cerita Natan?',
      options: [
        {
          id: 'fw-eva-a',
          text: 'Karena berbagi makanan sekaligus ikut bekerja sama membuat pekerjaan berat jadi ringan dan warga makin akrab.',
          isCorrect: true,
          feedback:
            'Gotong royong bukan cuma soal barang, tetapi juga ikut turun tangan dan berkumpul bersama.',
        },
        {
          id: 'fw-eva-b',
          text: 'Karena menyusun batu kali di lapangan hanya boleh dikerjakan oleh murid kelas enam sekolah dasar.',
          isCorrect: false,
          feedback:
            'Di cerita, semua warga desa berkumpul dan bekerja sama sesuai kemampuan masing-masing.',
        },
        {
          id: 'fw-eva-c',
          text: 'Karena tanpa bantuan Wane, warga dewasa di desa tidak akan sanggup mengumpulkan kayu bakar.',
          isCorrect: false,
          feedback:
            'Bukan karena tidak sanggup, melainkan karena semangat bekerja sama dari anak hingga orang dewasa.',
        },
      ],
    },
    inference: {
      id: 'fw-inf',
      skill: 'Menebak Akibat (Inferensi)',
      promptContext:
        'Setiap hari merawat Wamko melatih Natan bangun pagi dengan teratur, memotong rumput, dan memperbaiki pagar bersama Wane.',
      question: 'Kebiasaan baik apa yang kemungkinan besar terlihat dari sikap Natan di sekolah?',
      options: [
        {
          id: 'fw-inf-a',
          text: 'Natan menjadi sering menunda PR sekolah sampai Wane datang berkunjung ke rumahnya.',
          isCorrect: false,
          feedback:
            'Sebaliknya, di cerita Natan dan Wane selalu mengerjakan tugas sekolah dulu baru merapikan kandang.',
        },
        {
          id: 'fw-inf-b',
          text: 'Natan tumbuh menjadi anak yang rajin menepati tugasnya serta mudah bekerja sama dengan teman.',
          isCorrect: true,
          feedback:
            'Kebiasaan rajin dan suka membantu di rumah terbawa saat ia tampil di pekan budaya sekolah.',
        },
        {
          id: 'fw-inf-c',
          text: 'Natan hanya mau belajar di kelas apabila pelajarannya membahas cara beternak di Lembah Baliem.',
          isCorrect: false,
          feedback:
            'Kesimpulan itu terlalu sempit. Anak yang rajin akan bersungguh-sungguh pada semua pelajarannya.',
        },
      ],
    },
    explanation: {
      id: 'fw-exp',
      skill: 'Menjelaskan Alasan (Eksplanasi)',
      promptContext:
        'Saat pekan budaya kelas enam, Natan dan Wane diminta menjelaskan mengapa acara bakar batu sangat penting bagi warga.',
      question: 'Penjelasan mana yang paling lengkap menyebutkan wujud kegiatan dan nilai kebaikannya?',
      options: [
        {
          id: 'fw-exp-a',
          text: 'Bakar batu hanya memakai kayu bakar dan batu kali sehingga tidak membutuhkan banyak biaya.',
          isCorrect: false,
          feedback:
            'Penjelasan itu belum menyebutkan rasa syukur dan kebersamaan warga dalam acara bakar batu.',
        },
        {
          id: 'fw-exp-b',
          text: 'Bakar batu dilakukan hanya sesudah semua murid kelas enam selesai mengikuti ujian akhir tahun.',
          isCorrect: false,
          feedback:
            'Kurang tepat. Acara bakar batu diadakan untuk mensyukuri hasil panen raya warga desa.',
        },
        {
          id: 'fw-exp-c',
          text: 'Bakar batu mengajak warga menyumbang dan memasak bersama agar rasa syukur panen menumbuhkan kerukunan.',
          isCorrect: true,
          feedback:
            'Penjelasan ini merangkai kerja sama memasak dengan rasa syukur dan hidup rukun antarwarga.',
        },
      ],
    },
    selfRegulation: {
      prompt:
        'Bercermin pada Diri: Natan membuktikan bahwa anak kelas enam pun bisa dipercaya menjaga tugas keluarga dan mau berbagi. Tugas kecil apa di rumah yang sering kamu tunda, padahal melatih rasa tanggung jawabmu?',
      guidingChoices: [
        'Saya ingin menyelesaikan tugas rumah dan PR sekolah lebih dulu sebelum pergi bermain.',
        'Saya sadar berbagi bekal atau membantu teman tidak membuat kita kekurangan.',
        'Saya mau menghabiskan makanan di rumah sebagai tanda rasa syukur atas rezeki orang tua.',
      ],
      placeholder: 'Tulis kebiasaan baik tentang tanggung jawab dan berbagi yang ingin kamu lakukan...',
    },
  },

  'rajutan-kasih-noken-linya': {
    bookId: 'rajutan-kasih-noken-linya',
    topicTitle: 'Berpikir Kritis: Sabar Belajar Merajut Noken',
    introNote:
      'Ayo berlatih berpikir kritis lewat kisah Linya bersama Nenek Akun saat belajar merajut noken hingga memakainya ke sekolah bersama Riko.',
    interpretation: {
      id: 'fn-int',
      skill: 'Memahami Arti (Interpretasi)',
      promptContext:
        'Nenek Akun berkata sambil tersenyum: “Merajut noken membutuhkan kesabaran, ketertiban, dan ketenangan hati.”',
      question: 'Apa pesan Nenek Akun ketika benang Linya masih sering terlepas di awal latihan?',
      options: [
        {
          id: 'fn-int-a',
          text: 'Salah saat baru belajar itu biasa; hasil yang rapi datang dari latihan yang sabar dan tidak putus asa.',
          isCorrect: true,
          feedback:
            'Nenek Akun tidak memarahi Linya, tetapi menyemangatinya agar sabar berlatih terus.',
        },
        {
          id: 'fn-int-b',
          text: 'Kalau benang pertama terlepas, berarti serat kulit kayu itu sudah rusak dan harus dibuang saja.',
          isCorrect: false,
          feedback:
            'Bukan begitu. Nenek Akun tetap membimbing tangan Linya sampai simpulnya jadi rapi dan kuat.',
        },
        {
          id: 'fn-int-c',
          text: 'Anak perempuan baru boleh membuat hiasan garis warna di noken kalau usianya sudah dewasa.',
          isCorrect: false,
          feedback:
            'Linya yang masih kelas enam SD justru berhasil memberi garis warna indah pada noken pertamanya.',
        },
      ],
    },
    analysis: {
      id: 'fn-ana',
      skill: 'Mencari Bukti (Analisis)',
      promptContext:
        'Awalnya Linya heran mengapa serat kulit kayu tipis bisa kuat membawa ubi jalar yang berat. Setelah belajar, ia tahu rahasianya.',
      question: 'Bagian proses mana yang paling jelas membuat tas noken jadi kuat membawa beban berat?',
      options: [
        {
          id: 'fn-ana-a',
          text: 'Pemberian pewarna alami dari tanaman desa pada tali noken yang disandang di dahi pemakainya.',
          isCorrect: false,
          feedback:
            'Pewarna alami membuat noken tampak indah, bukan membuatnya kuat menahan beban.',
        },
        {
          id: 'fn-ana-b',
          text: 'Serat kulit kayu dipilih dan dipilin halus, lalu dirajut menjadi simpul jaring yang saling mengunci.',
          isCorrect: true,
          feedback:
            'Memilin serat dengan rapi dan merajut simpul yang saling mengunci membuat noken kuat sekali.',
        },
        {
          id: 'fn-ana-c',
          text: 'Kebiasaan membawa hasil panen dari kebun sambil berjalan pulang bersama nenek dan keluarga.',
          isCorrect: false,
          feedback:
            'Itu cara memakai nokennya, bukan cara pembuatan yang membuat noken menjadi kuat.',
        },
      ],
    },
    evaluation: {
      id: 'fn-eva',
      skill: 'Menilai Pendapat (Evaluasi)',
      promptContext:
        'Ada anggapan yang salah berkata: “Tas noken hanya cocok dipakai orang tua ke kebun, tidak cocok dipakai anak sekolah.”',
      question: 'Bukti mana dari cerita yang paling kuat membantah anggapan salah tersebut?',
      options: [
        {
          id: 'fn-eva-a',
          text: 'Nenek Akun memilih pohon kulit kayu terbaik di halaman rumah sebelum mulai membuat benang.',
          isCorrect: false,
          feedback:
            'Fakta itu tentang cara menyiapkan bahan, belum membuktikan noken cocok untuk anak sekolah.',
        },
        {
          id: 'fn-eva-b',
          text: 'Dahulu tas noken dipakai untuk membawa hasil ladang, kayu bakar, hingga menggendong bayi dengan hangat.',
          isCorrect: false,
          feedback:
            'Kegunaan itu memang banyak, tetapi contoh anak sekolah ditunjukkan langsung oleh Riko dan Linya.',
        },
        {
          id: 'fn-eva-c',
          text: 'Riko dan Linya bangga memakai noken buatan sendiri untuk membawa buku dan menceritakannya di kelas.',
          isCorrect: true,
          feedback:
            'Riko dan Linya membuktikan langsung bahwa tas noken sangat cocok dan keren dipakai anak sekolah.',
        },
      ],
    },
    inference: {
      id: 'fn-inf',
      skill: 'Menebak Akibat (Inferensi)',
      promptContext:
        'Di kelas enam SD, Linya membawa noken buatannya dan menceritakan nilai gotong royong di balik anyaman Papua.',
      question: 'Hal baik apa yang kemungkinan besar terjadi di kelas setelah teman-teman mendengar cerita Linya?',
      options: [
        {
          id: 'fn-inf-a',
          text: 'Teman-temannya ikut tertarik belajar kerajinan daerah dan bangga memakai hasil karya budaya sendiri.',
          isCorrect: true,
          feedback:
            'Cerita dan contoh karya Linya bisa menularkan semangat bangga terhadap kerajinan daerah.',
        },
        {
          id: 'fn-inf-b',
          text: 'Semua tas sekolah lain di kampung tidak boleh lagi dibawa masuk ke dalam ruang kelas muatan lokal.',
          isCorrect: false,
          feedback:
            'Menumbuhkan rasa bangga budaya dilakukan dengan ajakan yang baik, bukan melarang tas lain.',
        },
        {
          id: 'fn-inf-c',
          text: 'Pelajaran muatan lokal tidak perlu lagi membuat karya nyata karena cukup bercerita saja di kelas.',
          isCorrect: false,
          feedback:
            'Justru cerita Linya jadi menarik karena ia membawa noken hasil rajutan tangannya sendiri.',
        },
      ],
    },
    explanation: {
      id: 'fn-exp',
      skill: 'Menjelaskan Alasan (Eksplanasi)',
      promptContext:
        'Di atas bukit, Linya yakin bahwa selama tangan anak-anak Papua terus merajut, kehangatan keluarga akan selalu terjaga.',
      question: 'Mengapa kegiatan merajut noken bisa menjaga kehangatan kasih sayang dalam keluarga?',
      options: [
        {
          id: 'fn-exp-a',
          text: 'Karena setiap pekerjaan di kebun langsung selesai lebih cepat kalau memakai tali noken berwarna cerah.',
          isCorrect: false,
          feedback:
            'Warna tali yang cerah tidak mempercepat panen dan belum menjelaskan rasa sayang keluarga.',
        },
        {
          id: 'fn-exp-b',
          text: 'Karena anak belajar merajut langsung didampingi nenek atau orang tua dengan sabar dan penuh kasih sayang.',
          isCorrect: true,
          feedback:
            'Waktu belajar bersama Nenek Akun itulah yang menumbuhkan kedekatan dan kasih sayang keluarga.',
        },
        {
          id: 'fn-exp-c',
          text: 'Karena harga bahan serat kulit kayu di pegunungan Papua selalu sama sepanjang musim panen kebun.',
          isCorrect: false,
          feedback:
            'Cerita ini tidak membahas harga jual serat kayu, melainkan kasih sayang dan warisan budaya.',
        },
      ],
    },
    selfRegulation: {
      prompt:
        'Bercermin pada Diri: Banyak anak cepat menyerah saat mencoba hal baru yang awalnya masih sulit, seperti Linya di percobaan pertama. Pelajaran atau keterampilan apa yang ingin kamu latih lagi dengan lebih sabar?',
      guidingChoices: [
        'Saya tidak akan langsung menyerah kalau percobaan pertama saya masih belum rapi.',
        'Saya ingin belajar keterampilan atau kerajinan daerah langsung dari orang tua atau kakek-nenek.',
        'Saya tahu bahwa berlatih sedikit demi sedikit dengan sabar lebih baik daripada hasil terburu-buru.',
      ],
      placeholder: 'Tulis hal baru yang ingin kamu latih dengan lebih sabar dan tekun...',
    },
  },

  'pelajaran-budaya-kula': {
    bookId: 'pelajaran-budaya-kula',
    topicTitle: 'Berpikir Kritis: Peduli & Menghormati Sesama',
    introNote:
      'Ayo berlatih berpikir kritis lewat kisah Kula, Kakek Hubi, dan Deki tentang sopan bertanya saat belum tahu dan tulus membantu teman.',
    interpretation: {
      id: 'fk-int',
      skill: 'Memahami Arti (Interpretasi)',
      promptContext:
        'Di cerita tertulis: “Bagi keluarga Deki, tindakan tetangga mengusapkan lumpur itu terasa seperti pelukan hangat yang tanda mereka tidak sendirian.”',
      question: 'Apa arti ungkapan “pelukan hangat” pada kalimat tersebut?',
      options: [
        {
          id: 'fk-int-a',
          text: 'Semua tetangga datang memeluk Deki satu per satu sambil memintanya segera berhenti menangis.',
          isCorrect: false,
          feedback:
            '“Pelukan hangat” di sini adalah perumpamaan perasaan nyaman saat tetangga ikut merasakan kesedihan.',
        },
        {
          id: 'fk-int-b',
          text: 'Lumpur yang diusapkan ke lengan dan wajah warga berguna untuk menghangatkan badan dari angin dingin.',
          isCorrect: false,
          feedback:
            'Bukan hangat suhu badan, melainkan rasa hangat di hati karena merasa ditemani dan disayangi.',
        },
        {
          id: 'fk-int-c',
          text: 'Rasa peduli warga membuat hati keluarga yang berduka terasa tenang dan kuat karena ditemani.',
          isCorrect: true,
          feedback:
            'Kehadiran dan rasa peduli warga membuat keluarga Deki merasa tidak berjuang sendirian.',
        },
      ],
    },
    analysis: {
      id: 'fk-ana',
      skill: 'Mencari Bukti (Analisis)',
      promptContext:
        'Awalnya Kula bingung melihat warga mengusapkan tanah saat berduka, tetapi rasa bingungnya berubah menjadi rasa hormat.',
      question: 'Dua hal mana dari cerita yang membuat Kula jadi mengerti dan menghormati tradisi itu?',
      options: [
        {
          id: 'fk-ana-a',
          text: 'Penjelasan Kakek Hubi tentang makna tanah dan cerita Deki bahwa keluarganya merasa dikuatkan warga.',
          isCorrect: true,
          feedback:
            'Nasihat Kakek Hubi dan cerita langsung dari sahabatnya Deki membuat Kula benar-benar paham.',
        },
        {
          id: 'fk-ana-b',
          text: 'Tugas bercerita pelajaran muatan lokal hari Jumat dan suasana jalan desa yang sepi saat pulang sekolah.',
          isCorrect: false,
          feedback:
            'Presentasi hari Jumat terjadi sesudah Kula paham, bukan penyebab awal pemahamannya berubah.',
        },
        {
          id: 'fk-ana-c',
          text: 'Berat ikatan kayu bakar yang dibawa sepulang sekolah dan jalan bukit hijau menuju rumah mereka.',
          isCorrect: false,
          feedback:
            'Membawa kayu bakar adalah bukti rasa peduli Kula setelah mengerti, bukan awal perubahan pikirannya.',
        },
      ],
    },
    evaluation: {
      id: 'fk-eva',
      skill: 'Menilai Pendapat (Evaluasi)',
      promptContext:
        'Bayangkan dua murid saat melihat temannya berduka: Murid A hanya bilang “turut berduka” sebentar lalu asyik bermain sendiri; Murid B seperti Kula, menemani temannya yang diam lalu ikut membantu keluarganya.',
      question: 'Mengapa sikap Murid B lebih menunjukkan rasa peduli (empati) yang tulus sesuai cerita?',
      options: [
        {
          id: 'fk-eva-a',
          text: 'Karena Murid B ingin mendapat cerita paling bagus untuk diceritakan di depan kelas pada hari Jumat.',
          isCorrect: false,
          feedback:
            'Tidak tepat. Kula menolong Deki dengan tulus sebagai sahabat, bukan demi mencari nilai bagus.',
        },
        {
          id: 'fk-eva-b',
          text: 'Karena rasa peduli yang tulus terlihat dari kemauan menemani dan ikut meringankan beban teman secara nyata.',
          isCorrect: true,
          feedback:
            'Rasa peduli bukan hanya ucapan di mulut, tetapi juga kesediaan menemani dan membantu.',
        },
        {
          id: 'fk-eva-c',
          text: 'Karena setiap teman yang sedih di halaman sekolah memang wajib diajak membawa kayu bakar pulang.',
          isCorrect: false,
          feedback:
            'Yang penting adalah niat tulus menolong sesuai kebutuhan teman, bukan harus membawa kayu bakar.',
        },
      ],
    },
    inference: {
      id: 'fk-inf',
      skill: 'Menebak Akibat (Inferensi)',
      promptContext:
        'Kula belajar bahwa tradisi tanah mengajarkan bahwa semua warga sama kedudukannya saat menghadapi duka.',
      question: 'Sikap apa yang akan tumbuh di kampung kalau warga selalu ingat bahwa semua orang sama kedudukannya?',
      options: [
        {
          id: 'fk-inf-a',
          text: 'Warga mau menolong tetangga yang kesulitan dengan tulus tanpa membeda-bedakan kaya atau miskin.',
          isCorrect: true,
          feedback:
            'Jika merasa sama dan setara, semua orang akan saling menolong tanpa pilih-pilih.',
        },
        {
          id: 'fk-inf-b',
          text: 'Semua warga desa akan selalu memakai lumpur di wajah setiap hari sebelum pergi bekerja ke kebun.',
          isCorrect: false,
          feedback:
            'Mengusapkan tanah dilakukan khusus pada suasana berkabung, bukan saat bekerja sehari-hari.',
        },
        {
          id: 'fk-inf-c',
          text: 'Anak kelas enam tidak perlu lagi bertanya kepada kakek atau orang tua mengenai cerita adat desa.',
          isCorrect: false,
          feedback:
            'Justru rasa ingin tahu Kula yang bertanya dengan sopan kepada Kakek Hubi patut dicontoh.',
        },
      ],
    },
    explanation: {
      id: 'fk-exp',
      skill: 'Menjelaskan Alasan (Eksplanasi)',
      promptContext:
        'Saat bercerita di depan kelas hari Jumat, teman Kula bertanya mengapa tanah yang dipilih dalam tradisi berduka, bukan hiasan lain.',
      question: 'Penjelasan mana yang paling tepat diucapkan Kula sesuai nasihat Kakek Hubi?',
      options: [
        {
          id: 'fk-exp-a',
          text: 'Tanah dipakai semata-mata karena mudah sekali diambil di pinggir jalan desa saat warga berkumpul.',
          isCorrect: false,
          feedback:
            'Alasan ini melupakan arti penting tanah dalam ajaran hidup suku Dani.',
        },
        {
          id: 'fk-exp-b',
          text: 'Tanah dipakai supaya warga yang baru datang dari jauh bisa langsung tahu rumah mana yang sedang berduka.',
          isCorrect: false,
          feedback:
            'Bukan sebagai penunjuk jalan, melainkan sebagai tanda kerendahan hati dan kasih tanpa kata.',
        },
        {
          id: 'fk-exp-c',
          text: 'Tanah mengingatkan manusia untuk hidup sederhana, rendah hati, ingat asal hidupnya, dan saling bersatu.',
          isCorrect: true,
          feedback:
            'Jawaban ini merangkum ajaran Kakek Hubi tentang kesederhanaan, alam, dan persatuan warga.',
        },
      ],
    },
    selfRegulation: {
      prompt:
        'Bercermin pada Diri: Saat melihat kebiasaan baru yang tampak aneh, Kula memilih bertanya dengan sopan, bukan mengejek. Bagaimana cara kamu melatih sikap sopan dan rasa peduli kepada teman di sekolah?',
      guidingChoices: [
        'Saya akan bertanya dengan sopan jika belum paham budaya teman, bukan langsung menertawakannya.',
        'Kalau ada teman yang tampak murung, saya mau mendekat, mendengarkan, dan menawarkan bantuan.',
        'Saya belajar untuk tetap rendah hati serta menghargai sesama dan alam di mana pun berada.',
      ],
      placeholder: 'Tulis sikap sopan dan rasa peduli yang ingin kamu lakukan kepada teman...',
    },
  },
};
