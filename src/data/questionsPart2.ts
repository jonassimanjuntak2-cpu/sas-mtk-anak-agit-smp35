import { PGQuestion } from '../types/assessment';

export const questionsPart2: PGQuestion[] = [
  {
    nomor: 11,
    bab: 'Bangun Ruang',
    indikator: 'Menentukan sisi yang berhadapan pada jaring-jaring kubus.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah perusahaan kemasan merancang kotak berbentuk kubus dari jaring-jaring bertipe tangga dengan enam persegi kongruen berlabel $K, L, M, N, O,$ dan $P$ seperti pada gambar.',
    diagram: {
      kind: 'cube-net',
      title: 'Jaring-Jaring Kubus 2-2-2',
      cells: [
        { col: 0, row: 0, label: 'K' },
        { col: 1, row: 0, label: 'L' },
        { col: 1, row: 1, label: 'M' },
        { col: 2, row: 1, label: 'N' },
        { col: 2, row: 2, label: 'O' },
        { col: 3, row: 2, label: 'P' },
      ],
    },
    pertanyaan:
      'Apabila persegi $M$ dijadikan sebagai alas kubus, maka sisi yang menjadi tutup atas kubus dan sisi yang berhadapan dengan $L$ berturut-turut adalah ....',
    pilihan: {
      A: '$P$ dan $O$',
      B: '$O$ dan $P$',
      C: '$P$ dan $N$',
      D: '$N$ dan $O$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Dua sisi kubus dikatakan berhadapan apabila setelah jaring-jaring dilipat $90^\\circ$ di setiap rusuk hubungnya, kedua sisi terletak sejajar dan tidak memiliki rusuk sekutu.',
      landasanTeoretis:
        'Pada jaring-jaring tipe tangga (2-2-2), pelipatan dilakukan bertahap dari alas ke dinding tegak, kemudian sisi di samping dinding tegak ikut berputar mengikuti orientasi dinding tersebut.',
      diketahui: [
        'Jaring-jaring kubus terdiri dari $K(0,0), L(1,0), M(1,1), N(2,1), O(2,2), P(3,2)$.',
        'Persegi $M$ ditetapkan sebagai alas kubus (sisi bawah).',
      ],
      ditanyakan: 'Sisi tutup atas (berhadapan dengan $M$) dan sisi yang berhadapan dengan $L$.',
      rumusUtama: '$$\\text{Pasangan sisi berhadapan: } (\\text{Alas} \\leftrightarrow \\text{Tutup}),\\; (\\text{Depan} \\leftrightarrow \\text{Belakang}),\\; (\\text{Kiri} \\leftrightarrow \\text{Kanan})$$',
      penyelesaianSistematis: [
        'Tetapkan $M$ sebagai Alas (bawah).',
        'Lipat $L$ (di atas $M$ pada gambar) naik $90^\\circ$ menjadi sisi Belakang. Karena $K$ menempel di kiri $L$, saat $L$ tegak, $K$ terlipat $90^\\circ$ ke depan menjadi sisi Kiri.',
        'Lipat $N$ (di kanan $M$) naik $90^\\circ$ menjadi sisi Kanan. Karena berseberangan dengan sisi Kiri, maka $N$ berhadapan dengan $K$.',
        'Sisi $O$ menempel di bawah $N$. Saat $N$ berdiri di Kanan, sisi $O$ terlipat mengelilingi sisi depan menjadi sisi Depan. Karena berseberangan dengan sisi Belakang, maka $O$ berhadapan dengan $L$.',
        'Sisi $P$ menempel di kanan $O$. Saat $O$ tegak di Depan, $P$ terlipat masuk $90^\\circ$ ke bagian atas menjadi Tutup (berhadapan dengan $M$).',
      ],
      substitusiPerhitungan: [
        'Alas $= M \\iff$ Tutup $= P$',
        'Belakang $= L \\iff$ Depan $= O$',
        'Kiri $= K \\iff$ Kanan $= N$',
        'Urutan jawaban: Tutup $= P$ dan lawan $L = O$.',
      ],
      kesimpulan: 'Sisi tutup atas adalah $P$ dan sisi yang berhadapan dengan $L$ adalah $O$ (Pilihan A).',
      quickReminder:
        'Pada jaring-jaring tangga 2-2-2, tiga pasangan berhadapan selalu berselang dengan pola $K \\leftrightarrow N$, $L \\leftrightarrow O$, dan $M \\leftrightarrow P$.',
      kesalahanUmum: [
        'Menjawab $O$ dan $P$ karena tertukar urutan pertanyaan antara tutup dan lawan $L$.',
        'Mengira $N$ menjadi tutup hanya karena tidak selaras dengan $L$.',
      ],
      narasiPembahasan:
        'Mari kita bayangkan melipat jaring-jaring kubus tipe tangga ini langkah demi langkah. Tetapkan M sebagai alas di bawah. Persegi L di sebelah atas M kita lipat naik menjadi dinding belakang, sementara K yang menempel di sebelah kiri L ikut terlipat ke arah depan sehingga menjadi dinding kiri. Selanjutnya persegi N di kanan M dilipat naik menjadi dinding kanan, berhadapan dengan K. Persegi O yang menempel di sisi bawah N akan terlipat menjadi dinding depan, sehingga O berhadapan langsung dengan L. Terakhir, persegi P di sebelah kanan O akan terlipat menutupi bagian atas kubus menjadi tutup, berhadapan dengan alas M. Jadi tutup kubus adalah P dan lawan dari L adalah O, pilihan A.',
    },
  },
  {
    nomor: 12,
    bab: 'Bangun Ruang',
    indikator: 'Menganalisis bentuk dan sifat irisan atau bidang diagonal kubus.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah balok kayu berbentuk kubus $ABCD.EFGH$ memiliki panjang rusuk $12\\text{ cm}$. Pengrajin memotong kubus tersebut tepat sepanjang bidang diagonal $ABGH$ seperti tampak pada ilustrasi.',
    diagram: {
      kind: 'cube-diagonal',
      title: 'Kubus ABCD.EFGH dengan Bidang Diagonal ABGH',
      edgeLabel: '12 cm',
      highlightPlane: ['A', 'B', 'G', 'H'],
    },
    pertanyaan: 'Bentuk dan luas bidang diagonal $ABGH$ yang terbentuk adalah ....',
    pilihan: {
      A: 'Berbentuk persegi dengan luas $144\\text{ cm}^2$',
      B: 'Berbentuk persegi panjang dengan luas $144\\sqrt{2}\\text{ cm}^2$',
      C: 'Berbentuk belah ketupat dengan keliling $48\\sqrt{2}\\text{ cm}$',
      D: 'Berbentuk jajargenjang dengan luas $288\\text{ cm}^2$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Bidang diagonal kubus adalah bidang yang melalui dua rusuk yang saling berhadapan dan sejajar tetapi tidak terletak pada satu sisi kubus. Bidang ini selalu berbentuk persegi panjang.',
      landasanTeoretis:
        'Pada kubus bersisi $s$, panjang rusuk adalah $s$, sedangkan panjang diagonal sisi adalah $s\\sqrt{2}$. Karena $AB$ tegak lurus bidang $BCGF$, maka $AB \\perp BG$, sehingga keempat sudut $ABGH$ siku-siku.',
      diketahui: [
        'Kubus $ABCD.EFGH$ dengan panjang rusuk $s = 12\\text{ cm}$.',
        'Bidang diagonal yang diamati adalah $ABGH$.',
      ],
      ditanyakan: 'Bentuk bangun datar $ABGH$ serta luasnya.',
      rumusUtama: '$$d_{\\text{sisi}} = s\\sqrt{2}, \\qquad L_{\\text{bidang diagonal}} = s \\times s\\sqrt{2} = s^2\\sqrt{2}$$',
      penyelesaianSistematis: [
        'Tentukan panjang sisi $ABGH$: $AB = GH = s = 12\\text{ cm}$ (rusuk kubus).',
        'Tentukan panjang sisi miring pada bidang samping: $BG = AH = \\sqrt{BC^2 + CG^2} = \\sqrt{12^2 + 12^2} = 12\\sqrt{2}\\text{ cm}$.',
        'Periksa sudut: rusuk $AB$ tegak lurus terhadap bidang $BCGF$, sehingga $AB \\perp BG$ ($\\angle ABG = 90^\\circ$). Karena $AB \\neq BG$ dan keempat sudutnya $90^\\circ$, maka $ABGH$ berbentuk persegi panjang.',
        'Hitung luas persegi panjang $ABGH = AB \\times BG$.',
      ],
      substitusiPerhitungan: [
        '$BG = \\sqrt{12^2 + 12^2} = \\sqrt{288} = 12\\sqrt{2}\\text{ cm}$',
        '$L_{ABGH} = AB \\times BG = 12 \\times 12\\sqrt{2} = 144\\sqrt{2}\\text{ cm}^2$',
      ],
      kesimpulan:
        'Bidang diagonal $ABGH$ berbentuk persegi panjang dengan luas $144\\sqrt{2}\\text{ cm}^2$ (Pilihan B).',
      quickReminder:
        'Setiap bidang diagonal kubus berukuran $s \\times s\\sqrt{2}$, jadi pasti berupa persegi panjang (bukan persegi) dengan luas $s^2\\sqrt{2}$.',
      kesalahanUmum: [
        'Mengira irisan bidang diagonal kubus berbentuk persegi karena semua sisi kubus berupa persegi.',
        'Menganggap $BG$ memiliki panjang sama dengan rusuk $12\\text{ cm}$, atau keliru menuliskannya menjadi $24\\text{ cm}$.',
      ],
      narasiPembahasan:
        'Perhatikan gambar kubus ABCD EFGH dengan bidang diagonal ABGH. Pertama, kita tentukan panjang tiap sisi bidang ABGH. Panjang AB dan GH adalah rusuk kubus yaitu dua belas sentimeter. Sementara sisi BG dan AH merupakan diagonal sisi kubus, yang panjangnya dua belas akar dua sentimeter menurut teorema Pythagoras. Karena rusuk AB tegak lurus terhadap sisi samping BCGF, maka sudut antara AB dan BG adalah sembilan puluh derajat. Panjang dan lebarnya tidak sama tetapi keempat sudutnya siku-siku, sehingga ABGH berbentuk persegi panjang. Luasnya adalah dua belas dikali dua belas akar dua sama dengan seratus empat puluh empat akar dua sentimeter persegi. Jawabannya adalah B.',
    },
  },
  {
    nomor: 13,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung banyak sisi, titik sudut, dan rusuk prisma segi-n.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Seorang arsitek merancang kolom penyangga aula berbentuk prisma tegak segi-$n$ beraturan. Berdasarkan gambar kerja struktur rangka baja, prisma tersebut memiliki tepat $27$ buah rusuk.',
    pertanyaan:
      'Banyak sisi ($S$) dan banyak titik sudut ($T$) pada prisma tersebut berturut-turut adalah ....',
    pilihan: {
      A: '$9$ dan $18$',
      B: '$11$ dan $18$',
      C: '$11$ dan $20$',
      D: '$10$ dan $18$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Pada prisma segi-$n$, terdapat alas dan tutup berbentuk segi-$n$ serta $n$ buah sisi tegak berbentuk persegi panjang.',
      landasanTeoretis:
        'Hubungan unsur-unsur prisma segi-$n$: banyak rusuk $R = 3n$ ($n$ rusuk alas, $n$ rusuk tutup, $n$ rusuk tegak), banyak sisi $S = n + 2$, dan banyak titik sudut $T = 2n$.',
      diketahui: ['Banyak rusuk prisma segi-$n$ adalah $R = 27$.'],
      ditanyakan: 'Banyak sisi ($S$) dan banyak titik sudut ($T$) berturut-turut.',
      rumusUtama: '$$R = 3n, \\qquad S = n + 2, \\qquad T = 2n$$',
      penyelesaianSistematis: [
        'Tentukan jenis segi-$n$ alas prisma dari jumlah rusuk: $3n = 27 \\implies n = 9$ (prisma segi-9).',
        'Hitung banyak sisi: $S = n + 2 = 9 + 2 = 11$ (terdiri dari $1$ alas, $1$ tutup, dan $9$ sisi tegak).',
        'Hitung banyak titik sudut: $T = 2n = 2 \\times 9 = 18$ ($9$ titik sudut pada alas dan $9$ titik sudut pada tutup).',
        'Verifikasi menggunakan rumus Euler: $T - R + S = 18 - 27 + 11 = 2$ (terbukti).',
      ],
      substitusiPerhitungan: [
        '$3n = 27 \\implies n = \\frac{27}{3} = 9$',
        '$S = 9 + 2 = 11$',
        '$T = 2 \\times 9 = 18$',
      ],
      kesimpulan:
        'Banyak sisi adalah $11$ dan banyak titik sudut adalah $18$ (Pilihan B).',
      quickReminder:
        'Prisma segi-$n$: Rusuk $= 3n$, Sisi $= n + 2$, Titik Sudut $= 2n$. Jangan tertukar dengan Limas segi-$n$: Rusuk $= 2n$, Sisi $= n + 1$, Titik Sudut $= n + 1$.',
      kesalahanUmum: [
        'Menjawab $S = 9$ karena hanya menghitung sisi tegak dan melupakan sisi alas serta tutup.',
        'Menjawab $S = 10$ karena menggunakan rumus sisi limas ($n + 1$).',
      ],
      narasiPembahasan:
        'Untuk prisma segi-n, jumlah rusuknya selalu tiga kali n, yaitu n rusuk alas, n rusuk tutup, dan n rusuk tegak. Karena diketahui ada dua puluh tujuh rusuk, maka tiga n sama dengan dua puluh tujuh, sehingga n sama dengan sembilan. Jadi bangun tersebut adalah prisma segi sembilan. Banyak sisinya adalah n tambah dua, yaitu sembilan tambah dua sama dengan sebelas sisi. Banyak titik sudutnya adalah dua n, yaitu dua kali sembilan sama dengan delapan belas titik sudut. Maka jawabannya adalah sebelas dan delapan belas, pilihan B.',
    },
  },
  {
    nomor: 14,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung volume gabungan balok dan limas.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah tugu peringatan berbentuk bangun ruang gabungan yang tersusun atas sebuah balok di bagian bawah dan limas segi empat di bagian atasnya yang berimpit tepat pada tutup balok. Ukuran alas tugu adalah $16\\text{ cm} \\times 12\\text{ cm}$, tinggi bagian balok $10\\text{ cm}$, dan tinggi keseluruhan tugu dari dasar hingga puncak limas adalah $25\\text{ cm}$.',
    diagram: {
      kind: 'composite-cuboid-pyramid',
      title: 'Bangun Gabungan Balok dan Limas',
      lengthLabel: '16 cm',
      widthLabel: '12 cm',
      cuboidHeightLabel: '10 cm',
      totalHeightLabel: '25 cm',
    },
    pertanyaan: 'Volume total tugu gabungan tersebut adalah ....',
    pilihan: {
      A: '$2.400\\text{ cm}^3$',
      B: '$3.520\\text{ cm}^3$',
      C: '$2.880\\text{ cm}^3$',
      D: '$4.800\\text{ cm}^3$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Volume bangun ruang gabungan diperoleh dengan menjumlahkan volume tiap komponen penyusunnya, yaitu volume balok ditambah volume limas.',
      landasanTeoretis:
        'Tinggi limas dihitung dari selisih antara tinggi total bangun gabungan dan tinggi balok di bawahnya: $t_{\\text{limas}} = t_{\\text{total}} - t_{\\text{balok}}$.',
      diketahui: [
        'Panjang alas $p = 16\\text{ cm}$ dan lebar alas $l = 12\\text{ cm}$.',
        'Tinggi balok $t_{\\text{balok}} = 10\\text{ cm}$.',
        'Tinggi total bangun $t_{\\text{total}} = 25\\text{ cm}$.',
      ],
      ditanyakan: 'Volume total gabungan ($V_{\\text{total}}$).',
      rumusUtama: '$$V_{\\text{total}} = (p \\times l \\times t_{\\text{balok}}) + \\left(\\frac{1}{3} \\times p \\times l \\times t_{\\text{limas}}\\right)$$',
      penyelesaianSistematis: [
        'Hitung luas alas balok (sekaligus luas alas limas): $L_{\\text{alas}} = 16 \\times 12 = 192\\text{ cm}^2$.',
        'Hitung tinggi limas: $t_{\\text{limas}} = 25 - 10 = 15\\text{ cm}$.',
        'Hitung volume balok: $V_{\\text{balok}} = 192 \\times 10$.',
        'Hitung volume limas: $V_{\\text{limas}} = \\frac{1}{3} \\times 192 \\times 15$.',
        'Jumlahkan kedua volume tersebut.',
      ],
      substitusiPerhitungan: [
        '$V_{\\text{balok}} = 16 \\times 12 \\times 10 = 1.920\\text{ cm}^3$',
        '$t_{\\text{limas}} = 25 - 10 = 15\\text{ cm}$',
        '$V_{\\text{limas}} = \\frac{1}{3} \\times 192 \\times 15 = 192 \\times 5 = 960\\text{ cm}^3$',
        '$V_{\\text{total}} = 1.920 + 960 = 2.880\\text{ cm}^3$',
      ],
      kesimpulan: 'Volume total tugu gabungan adalah $2.880\\text{ cm}^3$ (Pilihan C).',
      quickReminder:
        'Pastikan tinggi limas dikurangi tinggi balok terlebih dahulu sebelum dimasukkan ke rumus $\\frac{1}{3} \\times L_{\\text{alas}} \\times t_{\\text{limas}}$.',
      kesalahanUmum: [
        'Memasukkan tinggi total $25\\text{ cm}$ sebagai tinggi limas sehingga mendapat $3.520\\text{ cm}^3$.',
        'Lupa mengalikan faktor $\\frac{1}{3}$ pada volume limas sehingga mendapat $4.800\\text{ cm}^3$.',
      ],
      narasiPembahasan:
        'Pada bangun gabungan balok dan limas, langkah pertama adalah menemukan tinggi limasnya. Karena tinggi seluruh tugu dua puluh lima sentimeter dan tinggi balok sepuluh sentimeter, maka tinggi limasnya saja adalah dua puluh lima kurang sepuluh, yaitu lima belas sentimeter. Luas alas balok dan limas sama, yaitu enam belas kali dua belas sama dengan seratus sembilan puluh dua sentimeter persegi. Volume balok adalah seratus sembilan puluh dua dikali sepuluh sama dengan seribu sembilan ratus dua puluh sentimeter kubik. Volume limas adalah sepertiga dikali seratus sembilan puluh dua dikali lima belas sama dengan sembilan ratus enam puluh sentimeter kubik. Jumlahkan keduanya: seribu sembilan ratus dua puluh tambah sembilan ratus enam puluh sama dengan dua ribu delapan ratus delapan puluh sentimeter kubik, pilihan C.',
    },
  },
  {
    nomor: 15,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung kapasitas atau banyak kubus kecil yang dapat dimasukkan ke dalam balok.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah kotak pengiriman berbentuk balok memiliki ukuran ruang dalam $45\\text{ cm} \\times 32\\text{ cm} \\times 25\\text{ cm}$. Ke dalam kotak tersebut akan disusun blok kayu pejal berbentuk kubus berukuran rusuk $6\\text{ cm}$ secara rapi sejajar sisi kotak tanpa dipotong maupun dimiringkan.',
    diagram: {
      kind: 'packing-cuboid',
      title: 'Kapasitas Penyusunan Kubus dalam Balok',
      boxDimensions: '45 cm × 32 cm × 25 cm',
      cubeEdge: '6 cm',
    },
    pertanyaan: 'Banyak kubus kayu maksimum yang dapat dimasukkan ke dalam kotak adalah ....',
    pilihan: {
      A: '$140\\text{ buah}$',
      B: '$150\\text{ buah}$',
      C: '$166\\text{ buah}$',
      D: '$167\\text{ buah}$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Kapasitas benda padat berbentuk kubus di dalam balok tidak selalu sama dengan hasil bagi volume total, karena kubus pejal tidak dapat dipotong untuk mengisi celah sisa di sepanjang rusuk balok.',
      landasanTeoretis:
        'Banyak kubus maksimum ditentukan oleh hasil kali pembulatan ke bawah (fungsi lantai) pada masing-masing dimensi panjang, lebar, dan tinggi: $N = \\lfloor p/s \\rfloor \\times \\lfloor l/s \\rfloor \\times \\lfloor t/s \\rfloor$.',
      diketahui: [
        'Ukuran dalam balok: $p = 45\\text{ cm}$, $l = 32\\text{ cm}$, $t = 25\\text{ cm}$.',
        'Panjang rusuk kubus kecil: $s = 6\\text{ cm}$.',
      ],
      ditanyakan: 'Banyak kubus pejal maksimum yang muat di dalam balok.',
      rumusUtama: '$$N = \\left\\lfloor \\frac{p}{s} \\right\\rfloor \\times \\left\\lfloor \\frac{l}{s} \\right\\rfloor \\times \\left\\lfloor \\frac{t}{s} \\right\\rfloor$$',
      penyelesaianSistematis: [
        'Hitung banyak kubus yang muat sepanjang panjang ($45\\text{ cm}$): $\\lfloor 45 / 6 \\rfloor = 7$ kubus (tersisa celah $3\\text{ cm}$).',
        'Hitung banyak kubus sepanjang lebar ($32\\text{ cm}$): $\\lfloor 32 / 6 \\rfloor = 5$ kubus (tersisa celah $2\\text{ cm}$).',
        'Hitung banyak kubus sepanjang tinggi ($25\\text{ cm}$): $\\lfloor 25 / 6 \\rfloor = 4$ kubus (tersisa celah $1\\text{ cm}$).',
        'Kalikan ketiga hasil pembulatan ke bawah tersebut.',
      ],
      substitusiPerhitungan: [
        '$n_p = \\lfloor 45 \\div 6 \\rfloor = 7$',
        '$n_l = \\lfloor 32 \\div 6 \\rfloor = 5$',
        '$n_t = \\lfloor 25 \\div 6 \\rfloor = 4$',
        '$N = 7 \\times 5 \\times 4 = 140\\text{ buah kubus}$',
      ],
      kesimpulan: 'Banyak kubus kayu maksimum yang dapat dimasukkan adalah $140$ buah (Pilihan A).',
      quickReminder:
        'Untuk soal memasukkan kubus pejal ke dalam balok, JANGAN membagi volume balok dengan volume kubus jika rusuk balok bukan kelipatan rusuk kubus.',
      kesalahanUmum: [
        'Membagi langsung volume balok dengan volume kubus: $\\frac{45 \\times 32 \\times 25}{216} = \\frac{36.000}{216} \\approx 166{,}67$, lalu menjawab $166$ atau $167$.',
      ],
      narasiPembahasan:
        'Hati-hati dengan jebakan klasik pada soal kapasitas wadah ini. Karena kubus kayu bersifat padat dan tidak boleh dipotong, kita tidak boleh langsung membagi volume balok dengan volume satu kubus. Kita harus menghitung muatan pada tiap arah rusuk lalu membulatkannya ke bawah. Sepanjang panjang empat puluh lima sentimeter dibagi enam hanya muat tujuh kubus karena tujuh kali enam empat puluh dua dan sisa tiga sentimeter tidak cukup untuk kubus kedelapan. Sepanjang lebar tiga puluh dua dibagi enam muat lima kubus. Sepanjang tinggi dua puluh lima dibagi enam muat empat kubus. Jadi jumlah maksimumnya adalah tujuh kali lima kali empat sama dengan seratus empat puluh kubus, pilihan A.',
    },
  },
  {
    nomor: 16,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung volume prisma atau bangun ruang gabungan sisi datar.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah blok beton pracetak berbentuk prisma segilima simetris (gabungan balok di bawah dan prisma segitiga di atas) memiliki penampang depan berupa segilima dengan lebar alas $10\\text{ cm}$, tinggi dinding tegak $8\\text{ cm}$, tinggi puncak atap dari dasar $12\\text{ cm}$, serta panjang blok ke belakang $15\\text{ cm}$.',
    diagram: {
      kind: 'pentagonal-prism',
      title: 'Prisma Gabungan Sisi Datar',
      widthLabel: '10 cm',
      wallHeightLabel: '8 cm',
      totalHeightLabel: '12 cm',
      depthLabel: '15 cm',
    },
    pertanyaan: 'Volume blok beton pracetak tersebut adalah ....',
    pilihan: {
      A: '$1.200\\text{ cm}^3$',
      B: '$1.500\\text{ cm}^3$',
      C: '$1.650\\text{ cm}^3$',
      D: '$1.800\\text{ cm}^3$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Bangun ruang berbentuk rumah (gabungan balok dan prisma segitiga) sebenarnya merupakan satu prisma tegak yang alasnya berbentuk penampang segilima.',
      landasanTeoretis:
        'Volume prisma tegak sama dengan hasil kali luas alas penampang dengan tinggi/panjang prisma ($V = L_{\\text{alas}} \\times t_{\\text{prisma}}$).',
      diketahui: [
        'Lebar penampang $l = 10\\text{ cm}$.',
        'Tinggi bagian persegi panjang $h_1 = 8\\text{ cm}$.',
        'Tinggi total puncak penampang $h_{\\text{total}} = 12\\text{ cm}$.',
        'Panjang blok (tinggi prisma) $p = 15\\text{ cm}$.',
      ],
      ditanyakan: 'Volume blok beton ($V$).',
      rumusUtama: '$$V = \\left(L_{\\text{persegi panjang}} + L_{\\text{segitiga}}\\right) \\times p$$',
      penyelesaianSistematis: [
        'Hitung tinggi bagian segitiga atap: $h_{\\Delta} = 12 - 8 = 4\\text{ cm}$.',
        'Hitung luas bagian persegi panjang penampang: $10 \\times 8 = 80\\text{ cm}^2$.',
        'Hitung luas bagian segitiga penampang: $\\frac{1}{2} \\times 10 \\times 4 = 20\\text{ cm}^2$.',
        'Jumlahkan keduanya untuk memperoleh luas penampang alas prisma, lalu kalikan dengan panjang blok $15\\text{ cm}$.',
      ],
      substitusiPerhitungan: [
        '$L_{\\text{alas}} = (10 \\times 8) + \\left(\\frac{1}{2} \\times 10 \\times (12 - 8)\\right) = 80 + 20 = 100\\text{ cm}^2$',
        '$V = 100 \\times 15 = 1.500\\text{ cm}^3$',
      ],
      kesimpulan: 'Volume blok beton pracetak tersebut adalah $1.500\\text{ cm}^3$ (Pilihan B).',
      quickReminder:
        'Memandang bangun gabungan seperti rumah sebagai satu prisma berpenampang segilima membuat perhitungan jauh lebih cepat dan minim kesalahan.',
      kesalahanUmum: [
        'Lupa faktor $\\frac{1}{2}$ pada luas segitiga sehingga memperoleh $(80 + 40) \\times 15 = 1.800\\text{ cm}^3$.',
        'Hanya menghitung bagian balok bawah ($1.200\\text{ cm}^3$).',
      ],
      narasiPembahasan:
        'Blok beton ini adalah prisma tegak dengan penampang depan berupa gabungan persegi panjang dan segitiga. Pertama, hitung luas persegi panjang: sepuluh kali delapan sama dengan delapan puluh sentimeter persegi. Kedua, tinggi segitiganya adalah dua belas dikurangi delapan yaitu empat sentimeter, sehingga luas segitiganya setengah kali sepuluh kali empat sama dengan dua puluh sentimeter persegi. Jadi luas seluruh penampang alasnya adalah delapan puluh tambah dua puluh sama dengan seratus sentimeter persegi. Kalikan luas alas dengan panjang blok lima belas sentimeter, diperoleh seribu lima ratus sentimeter kubik, pilihan B.',
    },
  },
  {
    nomor: 17,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung volume bagian bangun ruang, misalnya limas di dalam kubus.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Di dalam sebuah kotak akrilik berbentuk kubus $ABCD.EFGH$ berusuk $9\\text{ cm}$, diletakkan sebuah limas pejal $P.ABCD$ yang alasnya berimpit dengan alas kubus $ABCD$ dan titik puncaknya $P$ tepat berada di perpotongan diagonal sisi tutup $EFGH$.',
    diagram: {
      kind: 'inscribed-pyramid-cube',
      title: 'Limas P.ABCD di dalam Kubus ABCD.EFGH',
      edgeLabel: '9 cm',
    },
    pertanyaan: 'Volume ruang di dalam kubus yang berada DI LUAR limas $P.ABCD$ adalah ....',
    pilihan: {
      A: '$243\\text{ cm}^3$',
      B: '$364{,}5\\text{ cm}^3$',
      C: '$486\\text{ cm}^3$',
      D: '$540\\text{ cm}^3$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Sebuah limas yang alas dan tingginya sama dengan alas dan tinggi suatu kubus memiliki volume tepat $\\frac{1}{3}$ dari volume kubus tersebut.',
      landasanTeoretis:
        'Karena alas limas $ABCD$ sama dengan alas kubus dan puncak $P$ berada pada bidang tutup $EFGH$, maka tinggi limas sama dengan panjang rusuk kubus ($t = s$). Ruang di luar limas bernilai $1 - \\frac{1}{3} = \\frac{2}{3}$ volume kubus.',
      diketahui: [
        'Panjang rusuk kubus $s = 9\\text{ cm}$.',
        'Alas limas $= ABCD$ ($L_{\\text{alas}} = 9^2\\text{ cm}^2$) dan tinggi limas $t = 9\\text{ cm}$.',
      ],
      ditanyakan: 'Volume bagian kubus di luar limas $P.ABCD$.',
      rumusUtama: '$$V_{\\text{luar}} = V_{\\text{kubus}} - V_{\\text{limas}} = s^3 - \\frac{1}{3}s^3 = \\frac{2}{3}s^3$$',
      penyelesaianSistematis: [
        'Hitung volume kubus: $V_{\\text{kubus}} = 9^3 = 729\\text{ cm}^3$.',
        'Hitung volume limas di dalam kubus: $V_{\\text{limas}} = \\frac{1}{3} \\times 9^2 \\times 9 = 243\\text{ cm}^3$.',
        'Kurangkan volume limas dari volume kubus untuk memperoleh ruang tersisa di luar limas.',
      ],
      substitusiPerhitungan: [
        '$V_{\\text{kubus}} = 9 \\times 9 \\times 9 = 729\\text{ cm}^3$',
        '$V_{\\text{limas}} = \\frac{1}{3} \\times 81 \\times 9 = 243\\text{ cm}^3$',
        '$V_{\\text{luar}} = 729 - 243 = 486\\text{ cm}^3$',
      ],
      kesimpulan: 'Volume ruang kubus di luar limas adalah $486\\text{ cm}^3$ (Pilihan C).',
      quickReminder:
        'Jika alas dan tinggi limas sama dengan kubus, maka $V_{\\text{limas}} = \\frac{1}{3} V_{\\text{kubus}}$ dan volume sisanya $= \\frac{2}{3} V_{\\text{kubus}}$.',
      kesalahanUmum: [
        'Langsung menjawab $243\\text{ cm}^3$ yang merupakan volume limas, bukan ruang di luar limas.',
        'Menggunakan faktor $\\frac{1}{2}$ sehingga mendapat $364{,}5\\text{ cm}^3$.',
      ],
      narasiPembahasan:
        'Perhatikan baik-baik yang ditanyakan adalah volume di luar limas. Karena alas limas sama dengan alas kubus dan puncaknya menyentuh bidang tutup kubus, maka tinggi limas sama dengan rusuk kubus yaitu sembilan sentimeter. Volume kubus adalah sembilan pangkat tiga sama dengan tujuh ratus dua puluh sembilan sentimeter kubik. Volume limas adalah sepertiga dari volume kubus, yaitu dua ratus empat puluh tiga sentimeter kubik. Jadi volume bagian kubus di luar limas adalah tujuh ratus dua puluh sembilan dikurangi dua ratus empat puluh tiga sama dengan empat ratus delapan puluh enam sentimeter kubik, pilihan C.',
    },
  },
  {
    nomor: 18,
    bab: 'Bangun Ruang',
    indikator: 'Menentukan banyak sisi, rusuk, dan titik sudut kerucut.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Seorang murid mengidentifikasi unsur-unsur geometri pada sebuah kap lampu berbentuk kerucut pejal tertutup: banyak sisi dinyatakan dengan $S$, banyak rusuk lengkung dinyatakan dengan $R$, dan banyak titik sudut (titik puncak) dinyatakan dengan $T$.',
    pertanyaan:
      'Nilai $S, R, T$ berturut-turut serta hasil perhitungan $3S + 2R - T$ untuk kerucut tertutup adalah ....',
    pilihan: {
      A: '$S = 2,\\; R = 1,\\; T = 1$ dan hasilnya $7$',
      B: '$S = 2,\\; R = 0,\\; T = 1$ dan hasilnya $5$',
      C: '$S = 3,\\; R = 1,\\; T = 1$ dan hasilnya $10$',
      D: '$S = 2,\\; R = 2,\\; T = 1$ dan hasilnya $9$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Kerucut tertutup merupakan bangun ruang sisi lengkung yang terdiri dari satu bidang alas datar berbentuk lingkaran dan satu bidang selimut melengkung yang mengerucut ke satu titik puncak.',
      landasanTeoretis:
        'Rusuk pada bangun ruang sisi lengkung adalah garis pertemuan antara dua sisi. Pada kerucut, lingkaran alas bertemu dengan selimut membentuk tepat $1$ rusuk lengkung.',
      diketahui: ['Bangun ruang: kerucut pejal tertutup.'],
      ditanyakan: 'Nilai $S, R, T$ dan hasil $3S + 2R - T$.',
      rumusUtama: '$$S = 2, \\quad R = 1, \\quad T = 1$$',
      penyelesaianSistematis: [
        'Hitung banyak sisi ($S$): $1$ sisi alas berbentuk lingkaran $+$ $1$ sisi selimut lengkung $= 2$ sisi.',
        'Hitung banyak rusuk ($R$): pertemuan antara alas lingkaran dan selimut membentuk $1$ rusuk lengkung.',
        'Hitung banyak titik sudut/puncak ($T$): kerucut memiliki $1$ titik puncak.',
        'Substitusikan $S = 2, R = 1, T = 1$ ke bentuk aljabar $3S + 2R - T$.',
      ],
      substitusiPerhitungan: [
        '$3S + 2R - T = 3(2) + 2(1) - 1$',
        '$= 6 + 2 - 1 = 7$',
      ],
      kesimpulan: 'Nilai $S = 2, R = 1, T = 1$ dan hasil $3S + 2R - T = 7$ (Pilihan A).',
      quickReminder:
        'Perbandingan cepat bangun ruang sisi lengkung tertutup: Tabung ($S=3, R=2, T=0$), Kerucut ($S=2, R=1, T=1$), Bola ($S=1, R=0, T=0$).',
      kesalahanUmum: [
        'Menganggap kerucut tidak memiliki rusuk ($R = 0$) karena rusuknya melengkung, bukan garis lurus.',
        'Tertukar jumlah rusuk kerucut dengan tabung ($R = 2$).',
      ],
      narasiPembahasan:
        'Mari kita identifikasi unsur kerucut tertutup. Kerucut memiliki dua sisi, yaitu satu alas lingkaran dan satu selimut lengkung, jadi S sama dengan dua. Pertemuan alas dan selimut membentuk satu rusuk lengkung berbentuk lingkaran, jadi R sama dengan satu. Kerucut juga memiliki satu titik puncak di atas, jadi T sama dengan satu. Selanjutnya kita hitung tiga S tambah dua R kurang T, yaitu tiga kali dua ditambah dua kali satu dikurangi satu, hasilnya enam tambah dua kurang satu sama dengan tujuh. Pilihan yang tepat adalah A.',
    },
  },
  {
    nomor: 19,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung luas selimut kerucut untuk beberapa benda.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah bengkel keselamatan jalan memproduksi $15$ buah kerucut pengaman jalan (tanpa alas) yang identik. Setiap kerucut memiliki diameter alas $14\\text{ cm}$ dan tinggi tegak $24\\text{ cm}$. Seluruh permukaan selimut kerucut akan dilapisi stiker reflektif ($\\pi = \\frac{22}{7}$).',
    diagram: {
      kind: 'cone-measure',
      title: 'Ukuran Satu Kerucut Pengaman',
      diameterLabel: 'd = 14 cm',
      heightLabel: 't = 24 cm',
    },
    pertanyaan: 'Luas minimum stiker reflektif yang dibutuhkan untuk melapisi seluruh $15$ kerucut adalah ....',
    pilihan: {
      A: '$550\\text{ cm}^2$',
      B: '$7.920\\text{ cm}^2$',
      C: '$8.250\\text{ cm}^2$',
      D: '$16.500\\text{ cm}^2$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Luas selimut kerucut bergantung pada jari-jari alas $r$ dan garis pelukis $s$ (bukan tinggi tegak $t$). Jika yang diketahui diameter dan tinggi tegak, cari dahulu $r$ dan $s$.',
      landasanTeoretis:
        'Jari-jari $r = \\frac{d}{2}$, sedangkan garis pelukis kerucut memenuhi teorema Pythagoras $s = \\sqrt{r^2 + t^2}$.',
      diketahui: [
        'Banyak kerucut $= 15$ buah (tanpa alas).',
        'Diameter $d = 14\\text{ cm} \\implies r = 7\\text{ cm}$.',
        'Tinggi tegak $t = 24\\text{ cm}$ dan $\\pi = \\frac{22}{7}$.',
      ],
      ditanyakan: 'Total luas selimut untuk $15$ buah kerucut.',
      rumusUtama: '$$s = \\sqrt{r^2 + t^2}, \\qquad L_{\\text{selimut}} = \\pi r s$$',
      penyelesaianSistematis: [
        'Tentukan jari-jari alas: $r = \\frac{14}{2} = 7\\text{ cm}$.',
        'Hitung panjang garis pelukis $s$ menggunakan tripel Pythagoras $(7, 24, 25)$.',
        'Hitung luas selimut untuk $1$ kerucut: $L_1 = \\pi r s$.',
        'Kalikan luas $1$ selimut dengan $15$ buah kerucut.',
      ],
      substitusiPerhitungan: [
        '$s = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\text{ cm}$',
        '$L_1 = \\frac{22}{7} \\times 7 \\times 25 = 550\\text{ cm}^2$',
        '$L_{\\text{total}} = 15 \\times 550 = 8.250\\text{ cm}^2$',
      ],
      kesimpulan: 'Luas minimum stiker reflektif yang dibutuhkan adalah $8.250\\text{ cm}^2$ (Pilihan C).',
      quickReminder:
        'Selalu bedakan tinggi tegak ($t$) dan garis pelukis ($s$). Rumus luas selimut kerucut menggunakan $s = \\sqrt{r^2 + t^2}$.',
      kesalahanUmum: [
        'Menggunakan $t = 24$ langsung ke rumus $\\pi r t$ sehingga mendapat $7.920\\text{ cm}^2$.',
        'Lupa mengalikan hasil satu kerucut ($550\\text{ cm}^2$) dengan $15$ buah benda.',
        'Memasukkan diameter $14$ sebagai jari-jari $r$, sehingga mendapat hasil dua kali lipat ($16.500\\text{ cm}^2$).',
      ],
      narasiPembahasan:
        'Pertama kita ubah diameter empat belas sentimeter menjadi jari-jari r sama dengan tujuh sentimeter. Karena rumus luas selimut kerucut adalah pi kali r kali s, kita harus mencari garis pelukis s terlebih dahulu memakai teorema Pythagoras. Akar dari tujuh kuadrat tambah dua puluh empat kuadrat adalah akar dari enam ratus dua puluh lima, yaitu dua puluh lima sentimeter. Luas selimut satu kerucut adalah dua puluh dua per tujuh kali tujuh kali dua puluh lima, sama dengan lima ratus lima puluh sentimeter persegi. Karena diproduksi lima belas buah, kalikan lima belas dengan lima ratus lima puluh, hasilnya delapan ribu dua ratus lima puluh sentimeter persegi, pilihan C.',
    },
  },
  {
    nomor: 20,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung volume bola yang tepat menyinggung sisi tabung.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah bola logam pejal dimasukkan ke dalam wadah tabung sehingga bola tersebut tepat menyinggung dinding samping, alas, dan tutup tabung. Diketahui volume ruang wadah tabung tersebut adalah $540\\text{ cm}^3$.',
    diagram: {
      kind: 'sphere-in-cylinder',
      title: 'Bola Menyinggung Alas, Tutup, dan Selimut Tabung',
      noteLabel: 'V tabung = 540 cm³',
    },
    pertanyaan: 'Volume bola logam tersebut adalah ....',
    pilihan: {
      A: '$180\\text{ cm}^3$',
      B: '$270\\text{ cm}^3$',
      C: '$360\\text{ cm}^3$',
      D: '$405\\text{ cm}^3$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Jika sebuah bola tepat menyinggung sisi tegak, alas, dan tutup tabung, maka jari-jari bola sama dengan jari-jari tabung ($r$), dan tinggi tabung sama dengan diameter bola ($t = 2r$).',
      landasanTeoretis:
        'Substitusi $t = 2r$ ke dalam rumus volume tabung menghasilkan hubungan perbandingan Archimedes: $V_{\\text{bola}} : V_{\\text{tabung}} = 2 : 3$.',
      diketahui: [
        'Bola menyinggung seluruh sisi dalam tabung ($r_{\\text{bola}} = r_{\\text{tabung}} = r$ dan $t_{\\text{tabung}} = 2r$).',
        'Volume tabung $= 540\\text{ cm}^3$.',
      ],
      ditanyakan: 'Volume bola ($V_{\\text{bola}}$).',
      rumusUtama: '$$V_{\\text{tabung}} = \\pi r^2 (2r) = 2\\pi r^3, \\qquad V_{\\text{bola}} = \\frac{4}{3}\\pi r^3 = \\frac{2}{3} V_{\\text{tabung}}$$',
      penyelesaianSistematis: [
        'Nyatakan volume tabung dalam $r$: $V_{\\text{tabung}} = \\pi r^2 \\cdot 2r = 2\\pi r^3 = 540$.',
        'Tentukan nilai $\\pi r^3 = \\frac{540}{2} = 270\\text{ cm}^3$.',
        'Substitusikan nilai $\\pi r^3 = 270$ ke rumus volume bola $V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$.',
      ],
      substitusiPerhitungan: [
        '$2\\pi r^3 = 540 \\implies \\pi r^3 = 270$',
        '$V_{\\text{bola}} = \\frac{4}{3} \\times 270 = 4 \\times 90 = 360\\text{ cm}^3$',
      ],
      kesimpulan: 'Volume bola logam tersebut adalah $360\\text{ cm}^3$ (Pilihan C).',
      quickReminder:
        'Saat bola menyinggung tepat di dalam tabung ($t = 2r$), ingat rasio emas bangun ruang: $V_{\\text{kerucut}} : V_{\\text{bola}} : V_{\\text{tabung}} = 1 : 2 : 3$.',
      kesalahanUmum: [
        'Mengira $V_{\\text{bola}} = \\frac{1}{3} V_{\\text{tabung}}$ seperti kerucut sehingga menjawab $180\\text{ cm}^3$.',
        'Mengira $V_{\\text{bola}} = \\frac{1}{2} V_{\\text{tabung}}$ sehingga menjawab $270\\text{ cm}^3$.',
      ],
      narasiPembahasan:
        'Ini adalah sifat klasik yang ditemukan Archimedes. Karena bola menyinggung sisi samping, alas, dan tutup tabung, maka jari-jari bola dan tabung sama sebesar r, dan tinggi tabung sama dengan diameter bola yaitu dua r. Akibatnya volume tabung menjadi pi r kuadrat kali dua r sama dengan dua pi r pangkat tiga. Karena volume tabung lima ratus empat puluh, maka nilai pi r pangkat tiga adalah separuhnya yaitu dua ratus tujuh puluh. Sekarang masukkan ke rumus volume bola: empat per tiga kali pi r pangkat tiga, yaitu empat per tiga kali dua ratus tujuh puluh, hasilnya tiga ratus enam puluh sentimeter kubik. Pilihan C.',
    },
  },
  {
    nomor: 21,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung volume gabungan tabung dan dua belahan bola.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah tangki kapsul penyimpanan gas bertekanan terdiri atas bagian tengah berbentuk tabung dan dua ujung berbentuk setengah bola (belahan bola) yang kongruen. Diameter tangki adalah $42\\text{ cm}$, sedangkan panjang keseluruhan tangki dari ujung kiri hingga ujung kanan adalah $72\\text{ cm}$ ($\\pi = \\frac{22}{7}$).',
    diagram: {
      kind: 'capsule-tank',
      title: 'Tangki Kapsul (Tabung + Dua Belahan Bola)',
      diameterLabel: 'd = 42 cm',
      totalLengthLabel: '72 cm',
    },
    pertanyaan: 'Volume bagian dalam tangki kapsul tersebut adalah ....',
    pilihan: {
      A: '$60.984\\text{ cm}^3$',
      B: '$80.388\\text{ cm}^3$',
      C: '$109.494\\text{ cm}^3$',
      D: '$138.600\\text{ cm}^3$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Gabungan dua belahan bola yang berjari-jari sama membentuk satu bola utuh. Panjang bagian tabung diperoleh dengan mengurangkan kedua jari-jari ujung belahan bola dari panjang total kapsul.',
      landasanTeoretis:
        'Pada tangki kapsul berjari-jari $r$ dan panjang total $L$, panjang bagian tabung adalah $t = L - 2r = L - d$.',
      diketahui: [
        'Diameter $d = 42\\text{ cm} \\implies r = 21\\text{ cm}$.',
        'Panjang total tangki $L = 72\\text{ cm}$.',
        'Nilai $\\pi = \\frac{22}{7}$.',
      ],
      ditanyakan: 'Volume total tangki kapsul ($V_{\\text{total}}$).',
      rumusUtama: '$$V_{\\text{total}} = \\pi r^2 t + \\frac{4}{3}\\pi r^3$$',
      penyelesaianSistematis: [
        'Hitung jari-jari tangki: $r = \\frac{42}{2} = 21\\text{ cm}$.',
        'Hitung panjang (tinggi) bagian tabung: $t = 72 - 2(21) = 72 - 42 = 30\\text{ cm}$.',
        'Hitung volume bagian tabung: $V_{\\text{tabung}} = \\pi r^2 t$.',
        'Hitung volume gabungan dua belahan bola ($= 1$ bola penuh): $V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$.',
        'Jumlahkan kedua volume tersebut.',
      ],
      substitusiPerhitungan: [
        '$V_{\\text{tabung}} = \\frac{22}{7} \\times 21 \\times 21 \\times 30 = 66 \\times 630 = 41.580\\text{ cm}^3$',
        '$V_{\\text{bola}} = \\frac{4}{3} \\times \\frac{22}{7} \\times 21 \\times 21 \\times 21 = 88 \\times 441 = 38.808\\text{ cm}^3$',
        '$V_{\\text{total}} = 41.580 + 38.808 = 80.388\\text{ cm}^3$',
      ],
      kesimpulan: 'Volume tangki kapsul tersebut adalah $80.388\\text{ cm}^3$ (Pilihan B).',
      quickReminder:
        'Dua belahan bola yang identik sama dengan $1$ bola penuh, dan jangan lupa mengurangi panjang total kapsul dengan $2r$ (diameter) untuk mendapat tinggi tabung.',
      kesalahanUmum: [
        'Hanya mengurangi panjang total dengan satu jari-jari ($72 - 21 = 51$) sehingga memperoleh $109.494\\text{ cm}^3$.',
        'Langsung memakai $72$ sebagai tinggi tabung sehingga memperoleh $138.600\\text{ cm}^3$.',
      ],
      narasiPembahasan:
        'Perhatikan bentuk tangki kapsul ini. Diameter empat puluh dua sentimeter berarti jari-jarinya dua puluh satu sentimeter. Kedua ujung belahan bola masing-masing memakan panjang sepanjang jari-jarinya yaitu dua puluh satu sentimeter, sehingga panjang bagian tabung di tengah adalah tujuh puluh dua dikurangi dua kali dua puluh satu, tersisa tiga puluh sentimeter. Gabungan dua belahan bola identik membentuk satu bola penuh. Sekarang kita hitung volumenya: volume tabung adalah dua puluh dua per tujuh kali dua puluh satu kali dua puluh satu kali tiga puluh sama dengan empat puluh satu ribu lima ratus delapan puluh sentimeter kubik. Volume bola adalah empat per tiga kali dua puluh dua per tujuh kali dua puluh satu pangkat tiga sama dengan tiga puluh delapan ribu delapan ratus delapan sentimeter kubik. Jumlahkan keduanya sehingga diperoleh delapan puluh ribu tiga ratus delapan puluh delapan sentimeter kubik, pilihan B.',
    },
  },
];
