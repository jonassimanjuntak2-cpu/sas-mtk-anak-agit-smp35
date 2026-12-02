import { PGQuestion } from '../types/assessment';

export const questionsPart3: PGQuestion[] = [
  {
    nomor: 22,
    bab: 'Transformasi Geometri',
    indikator: 'Mengidentifikasi transformasi pembesaran atau pengecilan skala (dilatasi).',
    bentukSoal: 'pg',
    stimulusTeks:
      'Seorang desainer grafis mengubah ukuran logo berbentuk segitiga siku-siku $ABC$ dengan panjang sisi $(3, 4, 5)$ satuan menjadi segitiga $A\'B\'C\'$ dengan panjang sisi $(4{,}5;\\; 6;\\; 7{,}5)$ satuan tanpa mengubah orientasi maupun besar sudutnya, seperti tampak pada bidang koordinat berikut.',
    diagram: {
      kind: 'cartesian-transform',
      title: 'Transformasi Logo ΔABC ke ΔA′B′C′',
      xMin: -1,
      xMax: 10,
      yMin: -1,
      yMax: 8,
      polygons: [
        {
          label: 'ΔABC',
          color: '#0F766E',
          vertices: [
            { name: 'A', x: 2, y: 1 },
            { name: 'B', x: 5, y: 1 },
            { name: 'C', x: 2, y: 5 },
          ],
        },
        {
          label: 'ΔA′B′C′',
          color: '#0284C7',
          dashed: true,
          vertices: [
            { name: 'A′', x: 3, y: 1.5 },
            { name: 'B′', x: 7.5, y: 1.5 },
            { name: 'C′', x: 3, y: 7.5 },
          ],
        },
      ],
      points: [{ label: 'O', x: 0, y: 0, showCoords: true }],
    },
    pertanyaan:
      'Jenis transformasi yang terjadi serta perbandingan luas $\\triangle A\'B\'C\'$ terhadap luas $\\triangle ABC$ adalah ....',
    pilihan: {
      A: 'Translasi, dengan luas $\\triangle A\'B\'C\'$ menjadi $1{,}5$ kali luas $\\triangle ABC$',
      B: 'Dilatasi faktor skala $k = 1{,}5$, dengan luas $\\triangle A\'B\'C\'$ menjadi $1{,}5$ kali luas $\\triangle ABC$',
      C: 'Dilatasi faktor skala $k = 1{,}5$, dengan luas $\\triangle A\'B\'C\'$ menjadi $2{,}25$ kali luas $\\triangle ABC$',
      D: 'Refleksi diperbesar, dengan luas $\\triangle A\'B\'C\'$ menjadi $3$ kali luas $\\triangle ABC$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Dilatasi adalah transformasi geometri yang mengubah ukuran (memperbesar atau memperkecil) suatu bangun dengan faktor skala $k$ terhadap pusat tertentu, namun tetap mempertahankan bentuk dan besar sudutnya (kesebangunan).',
      landasanTeoretis:
        'Jika setiap panjang sisi bangun didilatasikan dengan faktor skala $k$, maka luas bayangan berubah sebesar kuadrat faktor skalanya, yaitu $L\' = k^2 \\times L$.',
      diketahui: [
        'Panjang sisi $\\triangle ABC$: $3, 4, 5$ satuan.',
        'Panjang sisi $\\triangle A\'B\'C\'$: $4{,}5;\\; 6;\\; 7{,}5$ satuan.',
        'Orientasi dan besar sudut segitiga tetap sama.',
      ],
      ditanyakan: 'Jenis transformasi dan perbandingan luas bayangan terhadap luas semula.',
      rumusUtama: '$$k = \\frac{\\text{sisi bayangan}}{\\text{sisi awal}}, \\qquad \\frac{L_{\\text{bayangan}}}{L_{\\text{awal}}} = k^2$$',
      penyelesaianSistematis: [
        'Bandingkan panjang sisi bersesuaian: $\\frac{4{,}5}{3} = 1{,}5$, $\\frac{6}{4} = 1{,}5$, dan $\\frac{7{,}5}{5} = 1{,}5$.',
        'Karena terjadi perubahan ukuran secara proporsional tanpa pembalikan orientasi, transformasi tersebut adalah dilatasi dengan $k = 1{,}5$.',
        'Hitung luas masing-masing segitiga siku-siku untuk memverifikasi perbandingan luasnya.',
      ],
      substitusiPerhitungan: [
        '$L_{\\triangle ABC} = \\frac{1}{2} \\times 3 \\times 4 = 6\\text{ satuan luas}$',
        '$L_{\\triangle A\'B\'C\'} = \\frac{1}{2} \\times 4{,}5 \\times 6 = 13{,}5\\text{ satuan luas}$',
        'Perbandingan luas $= \\frac{13{,}5}{6} = 2{,}25 = (1{,}5)^2$',
      ],
      kesimpulan:
        'Transformasi tersebut adalah dilatasi dengan faktor skala $k = 1{,}5$ dan luas bayangannya menjadi $2{,}25$ kali luas semula (Pilihan C).',
      quickReminder:
        'Panjang sisi dikali $k$, sedangkan luas bangun dikali $k^2$. Jangan menyamakan rasio luas dengan rasio panjang sisi!',
      kesalahanUmum: [
        'Mengira jika sisi diperbesar $1{,}5$ kali, maka luasnya juga menjadi $1{,}5$ kali (Pilihan B).',
      ],
      narasiPembahasan:
        'Dari perbandingan sisi awal tiga, empat, lima menjadi empat koma lima, enam, tujuh koma lima, terlihat setiap sisi diperbesar satu koma lima kali lipat tanpa mengubah bentuk dan sudut. Maka transformasi ini adalah dilatasi dengan faktor skala k sama dengan satu koma lima. Sekarang cek luasnya: luas segitiga awal adalah setengah kali tiga kali empat sama dengan enam. Luas bayangannya adalah setengah kali empat koma lima kali enam sama dengan tiga belas koma lima. Perbandingannya tiga belas koma lima dibagi enam sama dengan dua koma dua lima, yang persis sama dengan kuadrat dari satu koma lima. Jadi jawabannya C.',
    },
  },
  {
    nomor: 23,
    bab: 'Transformasi Geometri',
    indikator: 'Mengidentifikasi penerapan rotasi dalam kehidupan sehari-hari.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Perhatikan empat peristiwa pergerakan benda dalam kehidupan sehari-hari berikut:\n(1) Gerak kursi bianglala mengelilingi poros tiang tengahnya.\n(2) Gerak lift barang naik lurus dari lantai $1$ menuju lantai $4$.\n(3) Pergerakan ujung jarum panjang jam dinding dari pukul $12.00$ tepat ke pukul $12.15$.\n(4) Bayangan menara pada permukaan air danau yang tenang.',
    pertanyaan:
      'Peristiwa yang merupakan penerapan ROTASI beserta sudut putar yang sesuai untuk peristiwa (3) adalah ....',
    pilihan: {
      A: '(1) dan (2), dengan sudut putar $90^\\circ$ berlawanan arah jarum jam',
      B: '(1) dan (3), dengan sudut putar $90^\\circ$ searah jarum jam',
      C: '(2) dan (4), dengan sudut putar $180^\\circ$ searah jarum jam',
      D: '(3) dan (4), dengan sudut putar $90^\\circ$ berlawanan arah jarum jam',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Rotasi (perputaran) adalah transformasi yang memindahkan setiap titik dengan cara memutarnya terhadap suatu titik pusat tetap sejauh sudut tertentu searah atau berlawanan arah jarum jam.',
      landasanTeoretis:
        'Satu putaran penuh lingkaran bernilai $360^\\circ$. Jarum menit pada jam berputar searah jarum jam sebesar $360^\\circ$ dalam $60$ menit ($6^\\circ$ per menit).',
      diketahui: [
        'Peristiwa (1): bianglala berputar mengelilingi poros.',
        'Peristiwa (2): lift bergerak lurus vertikal.',
        'Peristiwa (3): jarum menit bergerak dari $12.00$ ke $12.15$ ($15$ menit).',
        'Peristiwa (4): bayangan menara di permukaan air.',
      ],
      ditanyakan: 'Pasangan peristiwa rotasi dan sudut putar peristiwa (3).',
      rumusUtama: '$$\\theta = \\frac{\\Delta t}{60\\text{ menit}} \\times 360^\\circ$$',
      penyelesaianSistematis: [
        'Analisis (1): kursi bianglala berputar mengelilingi poros pusat $\\rightarrow$ Rotasi.',
        'Analisis (2): lift bergerak sejajar sepanjang garis lurus tanpa berputar $\\rightarrow$ Translasi.',
        'Analisis (3): jarum menit berputar terhadap pusat jam dari angka $12$ ke angka $3$ ($15$ menit) $\\rightarrow$ Rotasi.',
        'Analisis (4): bayangan di permukaan air membalik orientasi terhadap garis permukaan $\\rightarrow$ Refleksi.',
        'Hitung sudut putar jarum menit selama $15$ menit: $\\frac{15}{60} \\times 360^\\circ = 90^\\circ$ searah jarum jam.',
      ],
      substitusiPerhitungan: [
        '$\\theta = \\frac{15}{60} \\times 360^\\circ = \\frac{1}{4} \\times 360^\\circ = 90^\\circ\\text{ searah jarum jam}$',
      ],
      kesimpulan:
        'Penerapan rotasi adalah peristiwa (1) dan (3), dengan sudut putar $90^\\circ$ searah jarum jam (Pilihan B).',
      quickReminder:
        'Dalam konvensi koordinat, putaran searah jarum jam bernilai negatif ($-90^\\circ$), sedangkan berlawanan arah jarum jam bernilai positif ($+90^\\circ$).',
      kesalahanUmum: [
        'Menyebut arah jarum jam sebagai berlawanan arah jarum jam.',
        'Menganggap gerakan lift merupakan rotasi.',
      ],
      narasiPembahasan:
        'Mari kita pilah keempat kejadian tersebut. Nomor satu, bianglala berputar mengelilingi poros pusat, ini jelas rotasi. Nomor dua, lift naik lurus vertikal adalah pergeseran atau translasi. Nomor tiga, jarum menit jam bergerak dari pukul dua belas ke dua belas lima belas adalah rotasi, menempuh seperempat lingkaran yaitu sembilan puluh derajat searah jarum jam. Nomor empat, bayangan di permukaan air adalah pencerminan atau refleksi. Jadi yang termasuk rotasi adalah satu dan tiga dengan sudut sembilan puluh derajat searah jarum jam, pilihan B.',
    },
  },
  {
    nomor: 24,
    bab: 'Transformasi Geometri',
    indikator: 'Mengidentifikasi gambar yang bukan merupakan pencerminan (refleksi).',
    bentukSoal: 'pg',
    stimulusTeks:
      'Perhatikan empat pasangan bangun datar sebelum dan sesudah transformasi terhadap garis putus-putus pada panel gambar I, II, III, dan IV berikut.',
    diagram: {
      kind: 'reflection-audit',
      title: 'Audit Empat Pasangan Bangun Terhadap Garis Putus-Putus',
    },
    pertanyaan:
      'Pasangan gambar yang BUKAN merupakan hasil pencerminan (refleksi) beserta alasan geometris yang benar adalah ....',
    pilihan: {
      A: 'Gambar I, karena bentuk bayangan menjadi sama besar',
      B: 'Gambar II, karena garis cermin berada pada posisi mendatar',
      C: 'Gambar III, karena orientasi bangun tidak terbalik melainkan bergeser sejajar (translasi)',
      D: 'Gambar IV, karena garis cermin miring memotong bidang koordinat',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Sifat mutlak pencerminan (refleksi) adalah: (1) jarak titik asal ke cermin sama dengan jarak bayangan ke cermin, (2) ruas garis penghubung titik dan bayangannya tegak lurus garis cermin, dan (3) orientasi bangun berbalik (berlawanan arah/kiralitas).',
      landasanTeoretis:
        'Jika suatu bangun berpindah menyeberangi garis tanpa membalikkan sisi kiri-kanannya (orientasinya tetap sama), maka transformasi tersebut adalah translasi, bukan refleksi.',
      diketahui: [
        'Gambar I: bangun L berbalik arah simetris terhadap garis cermin vertikal.',
        'Gambar II: segitiga siku-siku berbalik arah simetris terhadap garis cermin horizontal.',
        'Gambar III: bangun L memiliki orientasi kaki menghadap kanan yang sama persis di kiri dan kanan garis.',
        'Gambar IV: segitiga berbalik simetris terhadap garis cermin miring.',
      ],
      ditanyakan: 'Gambar yang bukan pencerminan dan alasannya.',
      rumusUtama: '$$d(P, \\text{cermin}) = d(P\', \\text{cermin}) \\quad \\text{dan} \\quad PP\' \\perp \\text{cermin}$$',
      penyelesaianSistematis: [
        'Periksa Gambar I: kaki huruf L menghadap ke kanan di kiri garis dan menghadap ke kiri di kanan garis (saling berhadapan) dengan jarak simetris $\\rightarrow$ Refleksi valid.',
        'Periksa Gambar II: alas di bawah cermin menjadi di atas secara simetris dan tegak lurus garis mendatar $\\rightarrow$ Refleksi valid.',
        'Periksa Gambar III: pada sisi kiri dan sisi kanan garis, kaki bangun L sama-sama menghadap ke kanan; jarak titik ujung ke garis juga tidak simetris $\\rightarrow$ Bukan refleksi (melainkan translasi).',
        'Periksa Gambar IV: setiap titik dan bayangannya tegak lurus serta berjarak sama terhadap garis cermin miring $\\rightarrow$ Refleksi valid.',
      ],
      substitusiPerhitungan: [
        'Pada Gambar III, orientasi bangun tidak terbalik (tidak terjadi efek cermin).',
      ],
      kesimpulan: 'Gambar yang bukan merupakan pencerminan adalah Gambar III (Pilihan C).',
      quickReminder:
        'Ciri paling cepat memeriksa refleksi: bayangan di cermin selalu menghadap berlawanan (tangan kanan menjadi tangan kiri), bukan mengarah ke sisi yang sama.',
      kesalahanUmum: [
        'Mengira refleksi hanya boleh dilakukan terhadap garis vertikal atau horizontal, padahal garis miring seperti $y = x$ juga merupakan sumbu simetri cermin yang sah.',
      ],
      narasiPembahasan:
        'Mari kita periksa empat panel gambar dengan syarat pencerminan. Pada gambar satu, kaki huruf L saling berhadapan terhadap garis vertikal, jadi ini pencerminan yang benar. Pada gambar dua, segitiga terbalik simetris terhadap garis mendatar, juga pencerminan yang benar. Pada gambar empat, segitiga dicerminkan simetris terhadap garis miring, tetap merupakan pencerminan yang sah. Namun pada gambar tiga, perhatikan bentuk huruf L di sebelah kiri dan kanan garis: kaki horizontalnya sama-sama menghadap ke arah kanan, tidak berbalik arah. Ini adalah pergeseran atau translasi, bukan pencerminan. Jadi jawabannya C.',
    },
  },
  {
    nomor: 25,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan koordinat bayangan hasil translasi.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah wahana pengintai berada pada koordinat $A(-3, 5)$. Wahana tersebut digeser pertama kali oleh vektor translasi $T_1 = \\begin{pmatrix} 7 \\\\ -4 \\end{pmatrix}$ menuju $A\'$, kemudian digeser lagi oleh translasi $T_2 = \\begin{pmatrix} -2 \\\\ 6 \\end{pmatrix}$ menuju posisi akhir $A\'\'$.',
    pertanyaan: 'Koordinat posisi akhir wahana $A\'\'$ adalah ....',
    pilihan: {
      A: '$(2, 7)$',
      B: '$(-2, -7)$',
      C: '$(6, 3)$',
      D: '$(7, 2)$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Translasi memindahkan titik $(x, y)$ sejauh komponen mendatar $a$ dan komponen vertikal $b$. Dua translasi berurutan bersifat aditif sehingga ekuivalen dengan satu translasi tunggal $T = T_1 + T_2$.',
      landasanTeoretis:
        'Bayangan titik $P(x, y)$ oleh $T_1 = \\binom{a_1}{b_1}$ dilanjutkan $T_2 = \\binom{a_2}{b_2}$ adalah $P\'\'(x + a_1 + a_2,\\; y + b_1 + b_2)$.',
      diketahui: [
        'Titik asal $A(-3, 5)$.',
        'Translasi pertama $T_1 = \\begin{pmatrix} 7 \\\\ -4 \\end{pmatrix}$.',
        'Translasi kedua $T_2 = \\begin{pmatrix} -2 \\\\ 6 \\end{pmatrix}$.',
      ],
      ditanyakan: 'Koordinat bayangan akhir $A\'\'$.',
      rumusUtama: '$$(x, y) \\xrightarrow{T_1 + T_2} (x + a_1 + a_2,\\; y + b_1 + b_2)$$',
      penyelesaianSistematis: [
        'Hitung bayangan pertama $A\'$ dengan menambahkan komponen $T_1$ ke titik $A(-3, 5)$.',
        'Hitung bayangan kedua $A\'\'$ dengan menambahkan komponen $T_2$ ke titik $A\'$.',
        'Atau jumlahkan terlebih dahulu $T_1 + T_2 = \\binom{7 + (-2)}{-4 + 6} = \\binom{5}{2}$, lalu tambahkan ke $(-3, 5)$.',
      ],
      substitusiPerhitungan: [
        '$A\' = (-3 + 7,\\; 5 + (-4)) = (4, 1)$',
        '$A\'\' = (4 + (-2),\\; 1 + 6) = (2, 7)$',
      ],
      kesimpulan: 'Koordinat posisi akhir wahana adalah $A\'\'(2, 7)$ (Pilihan A).',
      quickReminder:
        'Pada translasi berurutan, cukup jumlahkan seluruh pergeseran mendatar pada $x$ dan seluruh pergeseran vertikal pada $y$.',
      kesalahanUmum: [
        'Mengurangkan komponen $T_2$ alih-alih menjumlahkannya sehingga memperoleh $(6, 3)$ atau $(-2, -7)$.',
        'Tertukar menuliskan $(x, y)$ menjadi $(7, 2)$.',
      ],
      narasiPembahasan:
        'Untuk menentukan posisi akhir hasil dua translasi berurutan, kita tinggal menjumlahkan pergeseran tiap sumbu. Dari titik A negatif tiga koma lima, translasi pertama tujuh dan negatif empat memindahkan titik ke negatif tiga tambah tujuh yaitu empat, dan lima kurangi empat yaitu satu, menjadi A aksen empat koma satu. Selanjutnya translasi kedua negatif dua dan enam memindahkan empat tambah negatif dua menjadi dua, serta satu tambah enam menjadi tujuh. Maka koordinat akhir A dobel aksen adalah dua koma tujuh, pilihan A.',
    },
  },
  {
    nomor: 26,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan posisi akhir setelah dua perpindahan berdasarkan arah mata angin.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Dalam pemetaan lapangan menggunakan bidang Kartesius (arah Timur $= +x$, Barat $= -x$, Utara $= +y$, Selatan $= -y$), seorang surveyor berangkat dari pos awal $P(-4, -3)$. Pada tahap pertama, ia berjalan $9$ satuan ke Timur dan $2$ satuan ke Selatan menuju pos $Q$. Pada tahap kedua, dari $Q$ ia berjalan $3$ satuan ke Barat dan $10$ satuan ke Utara menuju pos $R$.',
    diagram: {
      kind: 'cartesian-transform',
      title: 'Peta Pergerakan Surveyor dari Pos P ke Q lalu R',
      xMin: -6,
      xMax: 7,
      yMin: -7,
      yMax: 7,
      compassMode: true,
      points: [
        { label: 'P', x: -4, y: -3, showCoords: true, color: '#0F766E' },
        { label: 'Q', x: 5, y: -5, showCoords: false, color: '#0284C7' },
        { label: 'R', x: 2, y: 5, showCoords: false, color: '#DC2626' },
      ],
      vectors: [
        { from: [-4, -3], to: [5, -5], label: 'Tahap 1', color: '#0284C7' },
        { from: [5, -5], to: [2, 5], label: 'Tahap 2', color: '#0F766E' },
      ],
    },
    pertanyaan:
      'Koordinat pos akhir $R$ dan jarak lurus terdekat dari pos awal $P$ ke pos akhir $R$ berturut-turut adalah ....',
    pilihan: {
      A: '$R(2, 5)$ dan $10$ satuan',
      B: '$R(2, 5)$ dan $14$ satuan',
      C: '$R(8, 5)$ dan $10$ satuan',
      D: '$R(2, -1)$ dan $10$ satuan',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Perpindahan berdasarkan arah mata angin pada bidang koordinat merupakan aplikasi translasi dengan konvensi Timur ($+x$), Barat ($-x$), Utara ($+y$), dan Selatan ($-y$). Jarak lurus antar dua titik dihitung dengan rumus jarak Pythagoras.',
      landasanTeoretis:
        'Jarak antara titik $P(x_1, y_1)$ dan $R(x_2, y_2)$ adalah $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.',
      diketahui: [
        'Pos awal $P(-4, -3)$.',
        'Perpindahan 1 (Timur $9$, Selatan $2$): $T_1 = \\binom{+9}{-2}$.',
        'Perpindahan 2 (Barat $3$, Utara $10$): $T_2 = \\binom{-3}{+10}$.',
      ],
      ditanyakan: 'Koordinat $R$ dan jarak lurus $PR$.',
      rumusUtama: '$$PR = \\sqrt{(x_R - x_P)^2 + (y_R - y_P)^2}$$',
      penyelesaianSistematis: [
        'Hitung posisi pos $Q$: $Q = (-4 + 9,\\; -3 - 2) = (5, -5)$.',
        'Hitung posisi akhir pos $R$: $R = (5 - 3,\\; -5 + 10) = (2, 5)$.',
        'Hitung selisih mendatar $\\Delta x = 2 - (-4) = 6$ dan selisih vertikal $\\Delta y = 5 - (-3) = 8$.',
        'Gunakan teorema Pythagoras untuk memperoleh panjang lintasan lurus $PR$.',
      ],
      substitusiPerhitungan: [
        '$Q = (-4 + 9,\\; -3 - 2) = (5, -5)$',
        '$R = (5 - 3,\\; -5 + 10) = (2, 5)$',
        '$PR = \\sqrt{(2 - (-4))^2 + (5 - (-3))^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ satuan}$',
      ],
      kesimpulan: 'Koordinat pos akhir adalah $R(2, 5)$ dengan jarak lurus $PR = 10$ satuan (Pilihan A).',
      quickReminder:
        'Timur dan Utara bernilai positif ($+$), sedangkan Barat dan Selatan bernilai negatif ($-$). Jarak lurus memakai Pythagoras, bukan menjumlahkan $|\\Delta x| + |\\Delta y|$.',
      kesalahanUmum: [
        'Menjumlahkan $6 + 8 = 14$ satuan sebagai jarak lurus (Pilihan B).',
        'Mengira arah Barat bernilai positif sehingga menghitung $5 + 3 = 8$ untuk $x_R$.',
      ],
      narasiPembahasan:
        'Ingat konvensi arah mata angin pada bidang koordinat: Timur positif x, Barat negatif x, Utara positif y, dan Selatan negatif y. Dari pos awal P negatif empat koma negatif tiga, bergerak sembilan satuan ke Timur dan dua satuan ke Selatan menghasilkan pos Q di lima koma negatif lima. Kemudian bergerak tiga satuan ke Barat dan sepuluh satuan ke Utara menghasilkan pos R di lima kurang tiga yaitu dua, dan negatif lima tambah sepuluh yaitu lima. Jadi koordinat R adalah dua koma lima. Untuk mencari jarak lurus PR, hitung selisih x yaitu dua dikurangi negatif empat sama dengan enam, dan selisih y yaitu lima dikurangi negatif tiga sama dengan delapan. Dengan Pythagoras, akar enam kuadrat tambah delapan kuadrat sama dengan akar seratus, yaitu sepuluh satuan. Pilihan yang benar adalah A.',
    },
  },
  {
    nomor: 27,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan bayangan titik terhadap garis y = x.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Pada sistem desain berbasis koordinat Kartesius, pencerminan terhadap sumbu simetri miring $y = x$ memetakan setiap titik pada kuadran secara simetris. Diketahui titik $P(2a - 1,\\; b + 3)$ dicerminkan terhadap garis $y = x$ menghasilkan bayangan $P\'(7, -5)$.',
    diagram: {
      kind: 'cartesian-transform',
      title: 'Ilustrasi Garis Cermin y = x pada Bidang Kartesius',
      xMin: -6,
      xMax: 8,
      yMin: -6,
      yMax: 8,
      mirrorLines: [{ label: 'y = x', p1: [-6, -6], p2: [8, 8] }],
      points: [{ label: 'P′', x: 7, y: -5, showCoords: true, color: '#0284C7' }],
    },
    pertanyaan: 'Nilai dari $a + b$ adalah ....',
    pilihan: {
      A: '$-7$',
      B: '$-4$',
      C: '$0$',
      D: '$2$',
    },
    kunciJawaban: 'D',
    pembahasan: {
      konsepDasar:
        'Pencerminan titik $(x, y)$ terhadap garis $y = x$ menukar posisi absis dan ordinat tanpa mengubah tandanya, yaitu $(x, y) \\rightarrow (y, x)$.',
      landasanTeoretis:
        'Jika $P(x, y) \\xrightarrow{M_{y=x}} P\'(x\', y\')$, maka $x\' = y$ dan $y\' = x$.',
      diketahui: [
        'Titik asal $P(2a - 1,\\; b + 3)$.',
        'Dicerminkan terhadap garis $y = x$.',
        'Koordinat bayangan $P\'(7, -5)$.',
      ],
      ditanyakan: 'Nilai $a + b$.',
      rumusUtama: '$$(x, y) \\xrightarrow{y = x} (y, x)$$',
      penyelesaianSistematis: [
        'Terapkan rumus refleksi terhadap garis $y = x$ pada $P(2a - 1,\\; b + 3)$ sehingga bayangannya adalah $(b + 3,\\; 2a - 1)$.',
        'Samakan koordinat bayangan tersebut dengan $P\'(7, -5)$ komponen demi komponen.',
        'Selesaikan persamaan linear untuk $b$ dan $a$, lalu jumlahkan $a + b$.',
      ],
      substitusiPerhitungan: [
        '$b + 3 = 7 \\implies b = 7 - 3 = 4$',
        '$2a - 1 = -5 \\implies 2a = -4 \\implies a = -2$',
        '$a + b = -2 + 4 = 2$',
      ],
      kesimpulan: 'Nilai $a + b$ adalah $2$ (Pilihan D).',
      quickReminder:
        'Bedakan dua refleksi diagonal utama: terhadap $y = x$ menghasilkan $(y, x)$, sedangkan terhadap $y = -x$ menghasilkan $(-y, -x)$.',
      kesalahanUmum: [
        'Mengira refleksi terhadap $y = x$ membalik tanda menjadi $(-y, -x)$ sehingga memperoleh $a + b = -7$.',
        'Lupa menukar posisi $x$ dan $y$ saat menyamakan dengan $(7, -5)$ sehingga memperoleh $-4$.',
      ],
      narasiPembahasan:
        'Ingat sifat pencerminan terhadap garis y sama dengan x: pasangan koordinat x koma y berubah menjadi y koma x, yaitu bertukar tempat tanpa mengubah tanda. Jadi titik P dua a kurang satu koma b tambah tiga setelah dicerminkan menjadi b tambah tiga koma dua a kurang satu. Kita samakan dengan bayangan P aksen tujuh koma negatif lima. Dari posisi x, b tambah tiga sama dengan tujuh, maka b sama dengan empat. Dari posisi y, dua a kurang satu sama dengan negatif lima, maka dua a sama dengan negatif empat, sehingga a sama dengan negatif dua. Maka nilai a tambah b adalah negatif dua tambah empat sama dengan dua, pilihan D.',
    },
  },
  {
    nomor: 28,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan bayangan titik terhadap garis vertikal x = h.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah sumbu cermin vertikal dipasang pada garis $x = 3$ di bidang koordinat Kartesius. Dua titik penanda masing-masing berada di posisi $B(-4, 5)$ dan $C(1, -2)$.',
    diagram: {
      kind: 'cartesian-transform',
      title: 'Refleksi Titik B dan C Terhadap Garis x = 3',
      xMin: -6,
      xMax: 11,
      yMin: -4,
      yMax: 7,
      mirrorLines: [{ label: 'x = 3', p1: [3, -4], p2: [3, 7] }],
      points: [
        { label: 'B', x: -4, y: 5, showCoords: true, color: '#0F766E' },
        { label: 'C', x: 1, y: -2, showCoords: true, color: '#0284C7' },
      ],
    },
    pertanyaan:
      'Koordinat bayangan $B\'$ dan $C\'$ hasil pencerminan terhadap garis $x = 3$ berturut-turut adalah ....',
    pilihan: {
      A: '$B\'(10, 5)$ dan $C\'(5, -2)$',
      B: '$B\'(2, 5)$ dan $C\'(5, -2)$',
      C: '$B\'(-4, 1)$ dan $C\'(1, 8)$',
      D: '$B\'(10, -5)$ dan $C\'(5, 2)$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Pencerminan terhadap garis vertikal $x = h$ mempertahankan nilai ordinat $y$, sedangkan nilai absis $x$ berubah simetris terhadap garis $x = h$.',
      landasanTeoretis:
        'Karena $x = h$ berada tepat di tengah antara $x$ dan $x\'$, berlaku $\\frac{x + x\'}{2} = h \\implies x\' = 2h - x$.',
      diketahui: [
        'Garis cermin $x = 3$ (sehingga $h = 3$).',
        'Titik asal $B(-4, 5)$ dan $C(1, -2)$.',
      ],
      ditanyakan: 'Koordinat bayangan $B\'$ dan $C\'$.',
      rumusUtama: '$$(x, y) \\xrightarrow{x = h} (2h - x,\\; y)$$',
      penyelesaianSistematis: [
        'Hitung bayangan $B(-4, 5)$ terhadap $x = 3$: $x_{B\'} = 2(3) - (-4)$ dan $y_{B\'} = 5$.',
        'Hitung bayangan $C(1, -2)$ terhadap $x = 3$: $x_{C\'} = 2(3) - 1$ dan $y_{C\'} = -2$.',
        'Periksa jarak titik ke garis $x = 3$: $B(-4)$ berjarak $7$ satuan di kiri $x=3$, sehingga $B\'$ harus $7$ satuan di kanan $x=3$ ($3+7=10$).',
      ],
      substitusiPerhitungan: [
        '$B\' = (2(3) - (-4),\\; 5) = (6 + 4,\\; 5) = (10, 5)$',
        '$C\' = (2(3) - 1,\\; -2) = (6 - 1,\\; -2) = (5, -2)$',
      ],
      kesimpulan: 'Koordinat bayangan adalah $B\'(10, 5)$ dan $C\'(5, -2)$ (Pilihan A).',
      quickReminder:
        'Cermin vertikal $x = h$ mengubah $x$ menjadi $2h - x$ dan membiarkan $y$ tetap.',
      kesalahanUmum: [
        'Menghitung $2(3) + (-4) = 2$ (salah tanda saat mengurangi bilangan negatif).',
        'Tertukar menerapkan rumus cermin horizontal $y = 3$ sehingga mengubah $y$ menjadi $6 - y$.',
      ],
      narasiPembahasan:
        'Untuk pencerminan terhadap garis vertikal x sama dengan h, koordinat y tidak berubah, sedangkan x berubah menjadi dua h dikurangi x. Di sini h sama dengan tiga, sehingga dua h sama dengan enam. Untuk titik B negatif empat koma lima, x bayangannya adalah enam dikurangi negatif empat sama dengan sepuluh, dan y tetap lima, jadi B aksen sepuluh koma lima. Untuk titik C satu koma negatif dua, x bayangannya adalah enam dikurangi satu sama dengan lima, dan y tetap negatif dua, jadi C aksen lima koma negatif dua. Maka jawabannya adalah A.',
    },
  },
  {
    nomor: 29,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan hasil refleksi bangun terhadap garis x = k.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah bangun segitiga $PQR$ memiliki titik sudut $P(-1, 1)$, $Q(2, 1)$, dan $R(0, 4)$ pada bidang koordinat. Segitiga tersebut dicerminkan terhadap garis $x = 3$ menjadi $\\triangle P\'Q\'R\'$.',
    diagram: {
      kind: 'cartesian-transform',
      title: 'Segitiga PQR dan Garis Cermin x = 3',
      xMin: -2,
      xMax: 9,
      yMin: -1,
      yMax: 6,
      mirrorLines: [{ label: 'x = 3', p1: [3, -1], p2: [3, 6] }],
      polygons: [
        {
          label: 'ΔPQR',
          color: '#0F766E',
          vertices: [
            { name: 'P', x: -1, y: 1 },
            { name: 'Q', x: 2, y: 1 },
            { name: 'R', x: 0, y: 4 },
          ],
        },
      ],
    },
    pertanyaan: 'Koordinat titik-titik sudut bayangan $\\triangle P\'Q\'R\'$ yang tepat adalah ....',
    pilihan: {
      A: '$P\'(-7, 1),\\; Q\'(-4, 1),\\; R\'(-6, 4)$',
      B: '$P\'(7, 1),\\; Q\'(4, 1),\\; R\'(6, 4)$',
      C: '$P\'(5, 1),\\; Q\'(8, 1),\\; R\'(6, 4)$',
      D: '$P\'(-1, 5),\\; Q\'(2, 5),\\; R\'(0, 2)$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Mencerminkan suatu bangun datar terhadap garis $x = k$ dilakukan dengan mencerminkan setiap titik sudut bangun tersebut terhadap garis $x = k$, lalu menghubungkan titik-titik bayangannya.',
      landasanTeoretis:
        'Setiap titik $(x, y)$ yang dicerminkan terhadap garis $x = k$ dipetakan menjadi $(2k - x,\\; y)$.',
      diketahui: [
        'Titik sudut $\\triangle PQR$: $P(-1, 1)$, $Q(2, 1)$, dan $R(0, 4)$.',
        'Garis cermin $x = 3$ ($k = 3$).',
      ],
      ditanyakan: 'Koordinat bayangan $P\', Q\', R\'$.',
      rumusUtama: '$$(x, y) \\xrightarrow{x = 3} (2(3) - x,\\; y) = (6 - x,\\; y)$$',
      penyelesaianSistematis: [
        'Cerminkan $P(-1, 1)$ dengan aturan $(6 - x, y)$.',
        'Cerminkan $Q(2, 1)$ dengan aturan $(6 - x, y)$.',
        'Cerminkan $R(0, 4)$ dengan aturan $(6 - x, y)$.',
      ],
      substitusiPerhitungan: [
        '$P(-1, 1) \\rightarrow P\'(6 - (-1),\\; 1) = P\'(7, 1)$',
        '$Q(2, 1) \\rightarrow Q\'(6 - 2,\\; 1) = Q\'(4, 1)$',
        '$R(0, 4) \\rightarrow R\'(6 - 0,\\; 4) = R\'(6, 4)$',
      ],
      kesimpulan:
        'Koordinat bayangan segitiga adalah $P\'(7, 1),\\; Q\'(4, 1),\\; R\'(6, 4)$ (Pilihan B).',
      quickReminder:
        'Titik di sebelah kiri garis $x = 3$ harus berpindah ke sebelah kanan garis $x = 3$ (berarti $x\' > 3$).',
      kesalahanUmum: [
        'Menambahkan $6 + x$ sehingga mendapat $P\'(5, 1)$ dan $Q\'(8, 1)$.',
        'Mengubah tanda menjadi negatif pada sumbu-$X$ sehingga semua titik kembali berada di kiri cermin.',
      ],
      narasiPembahasan:
        'Karena segitiga PQR dicerminkan terhadap garis x sama dengan tiga, setiap titik x koma y dipetakan menjadi dua kali tiga dikurangi x, yaitu enam dikurangi x, koma y. Untuk titik P negatif satu koma satu: enam dikurangi negatif satu adalah tujuh, sehingga P aksen tujuh koma satu. Untuk titik Q dua koma satu: enam dikurangi dua adalah empat, sehingga Q aksen empat koma satu. Untuk titik R nol koma empat: enam dikurangi nol adalah enam, sehingga R aksen enam koma empat. Jadi jawaban yang benar adalah B.',
    },
  },
  {
    nomor: 30,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan koordinat bayangan hasil dilatasi dengan pusat P(a,b) dan faktor skala k.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah titik komponen $M(5, 3)$ pada papan sirkuit didilatasikan dengan pusat $P(2, -1)$ dan faktor skala $k = -2$, menghasilkan titik bayangan $M\'$.',
    diagram: {
      kind: 'cartesian-transform',
      title: 'Posisi Pusat Dilatasi P(2, -1) dan Titik M(5, 3)',
      xMin: -6,
      xMax: 9,
      yMin: -10,
      yMax: 6,
      points: [
        { label: 'P', x: 2, y: -1, showCoords: true, color: '#DC2626' },
        { label: 'M', x: 5, y: 3, showCoords: true, color: '#0F766E' },
      ],
      vectors: [{ from: [2, -1], to: [5, 3], label: 'PM', color: '#0F766E' }],
    },
    pertanyaan: 'Koordinat bayangan titik $M\'$ adalah ....',
    pilihan: {
      A: '$(-10, -6)$',
      B: '$(8, 7)$',
      C: '$(-4, -9)$',
      D: '$(-8, -7)$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Dilatasi terhadap pusat $P(a, b)$ dengan faktor skala $k$ memperbesar atau memperkecil vektor posisi dari pusat $P$ ke titik asal $M$ sebesar $k$ kali. Jika $k$ bernilai negatif, arah bayangan berlawanan dari pusat $P$.',
      landasanTeoretis:
        'Rumus dilatasi pusat $P(a, b)$ dengan faktor skala $k$: $x\' = a + k(x - a)$ dan $y\' = b + k(y - b)$.',
      diketahui: [
        'Titik asal $M(5, 3)$ ($x = 5, y = 3$).',
        'Pusat dilatasi $P(2, -1)$ ($a = 2, b = -1$).',
        'Faktor skala $k = -2$.',
      ],
      ditanyakan: 'Koordinat bayangan $M\'(x\', y\')$.',
      rumusUtama: '$$\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix} = \\begin{pmatrix} a \\\\ b \\end{pmatrix} + k \\begin{pmatrix} x - a \\\\ y - b \\end{pmatrix}$$',
      penyelesaianSistematis: [
        'Hitung selisih jarak dari pusat $P$ ke titik $M$: $\\Delta x = 5 - 2 = 3$ dan $\\Delta y = 3 - (-1) = 4$.',
        'Kalikan vektor selisih dengan faktor skala $k = -2$: $k \\cdot \\Delta x = -6$ dan $k \\cdot \\Delta y = -8$.',
        'Tambahkan kembali koordinat pusat $P(2, -1)$ untuk memperoleh $M\'$.',
      ],
      substitusiPerhitungan: [
        '$x\' = 2 + (-2)(5 - 2) = 2 + (-2)(3) = 2 - 6 = -4$',
        '$y\' = -1 + (-2)(3 - (-1)) = -1 + (-2)(4) = -1 - 8 = -9$',
        'Jadi $M\' = (-4, -9)$.',
      ],
      kesimpulan: 'Koordinat bayangan titik $M\'$ adalah $(-4, -9)$ (Pilihan C).',
      quickReminder:
        'Jika pusat dilatasi bukan $(0, 0)$, kurangkan dulu titik dengan pusat $(a, b)$, kalikan dengan $k$, lalu tambahkan kembali $(a, b)$.',
      kesalahanUmum: [
        'Mengalikan langsung $(5, 3)$ dengan $-2$ seolah-olah berpusat di $(0, 0)$ sehingga mendapat $(-10, -6)$.',
        'Mengabaikan tanda negatif pada $k = -2$ sehingga mendapat $(8, 7)$.',
      ],
      narasiPembahasan:
        'Karena pusat dilatasinya bukan titik asal nol koma nol, melainkan titik P dua koma negatif satu, kita harus mengukur jarak M terhadap P terlebih dahulu. Selisih x adalah lima dikurangi dua sama dengan tiga, dan selisih y adalah tiga dikurangi negatif satu sama dengan empat. Kalikan selisih ini dengan faktor skala k sama dengan negatif dua, diperoleh negatif enam dan negatif delapan. Terakhir, tambahkan kembali koordinat pusat P: dua ditambah negatif enam menjadi negatif empat, dan negatif satu ditambah negatif delapan menjadi negatif sembilan. Jadi bayangan M aksen adalah negatif empat koma negatif sembilan, pilihan C.',
    },
  },
];
