import { PGQuestion } from '../types/assessment';

export const questionsPart1: PGQuestion[] = [
  {
    nomor: 1,
    bab: 'SPLDV',
    indikator: 'Mengidentifikasi bentuk Persamaan Linear Dua Variabel (PLDV).',
    bentukSoal: 'pg',
    stimulusTeks:
      'Tim robotika SMP sedang memodelkan kapasitas baterai modul $p$ dan modul $q$ (dalam jam operasi) ke dalam empat kandidat persamaan berikut:\n(i) $3p - \\frac{2}{5}q = 12$\n(ii) $p(q + 2) = 18$\n(iii) $\\frac{4}{p} + 5q = 9$\n(iv) $2p - 7 = 3(q - p)$',
    pertanyaan:
      'Setelah disederhanakan ke bentuk aljabar baku, persamaan yang merupakan Persamaan Linear Dua Variabel (PLDV) adalah ....',
    pilihan: {
      A: '(i) dan (ii)',
      B: '(i) dan (iii)',
      C: '(i) dan (iv)',
      D: '(ii) dan (iv)',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Persamaan Linear Dua Variabel (PLDV) adalah persamaan aljabar yang memuat tepat dua variabel berbeda dengan pangkat tertinggi setiap variabel adalah $1$, dan tidak memuat hasil kali antarvariabel maupun variabel sebagai penyebut.',
      landasanTeoretis:
        'Suatu persamaan disebut PLDV jika dan hanya jika dapat dinyatakan dalam bentuk baku $ax + by = c$ dengan $a, b, c \\in \\mathbb{R}$, $a \\neq 0$, dan $b \\neq 0$.',
      diketahui: [
        'Persamaan (i): $3p - \\frac{2}{5}q = 12$',
        'Persamaan (ii): $p(q + 2) = 18$',
        'Persamaan (iii): $\\frac{4}{p} + 5q = 9$',
        'Persamaan (iv): $2p - 7 = 3(q - p)$',
      ],
      ditanyakan: 'Manakah persamaan yang termasuk bentuk PLDV setelah disederhanakan?',
      rumusUtama: '$$ap + bq = c \\quad (a \\neq 0,\\; b \\neq 0)$$',
      penyelesaianSistematis: [
        'Periksa persamaan (i): $3p - \\frac{2}{5}q = 12$. Kedua variabel $p$ dan $q$ berpangkat $1$, tidak saling dikalikan, dan koefisiennya bilangan real bukan nol. Jadi (i) adalah PLDV.',
        'Periksa persamaan (ii): $p(q + 2) = 18 \\iff pq + 2p = 18$. Muncul suku perkalian $pq$ yang berderajat $2$, sehingga bukan persamaan linear.',
        'Periksa persamaan (iii): $\\frac{4}{p} + 5q = 9 \\iff 4p^{-1} + 5q = 9$. Variabel $p$ berada di penyebut (berpangkat $-1$), bukan berpangkat $1$. Jadi (iii) bukan PLDV.',
        'Periksa persamaan (iv): jabarkan ruas kanan sehingga $2p - 7 = 3q - 3p$. Kelompokkan suku sejenis.',
      ],
      substitusiPerhitungan: [
        '$2p - 7 = 3q - 3p$',
        '$2p + 3p - 3q = 7$',
        '$5p - 3q = 7$',
        'Bentuk $5p - 3q = 7$ memenuhi bentuk baku $ap + bq = c$ dengan $a = 5$, $b = -3$, dan $c = 7$. Jadi (iv) merupakan PLDV.',
      ],
      kesimpulan: 'Persamaan yang merupakan PLDV adalah (i) dan (iv) (Pilihan C).',
      quickReminder:
        'Bentuk PLDV selalu dapat ditulis menjadi $ax + by = c$ tanpa suku $xy$, tanpa $x^2$ atau $y^2$, dan tanpa variabel di penyebut.',
      kesalahanUmum: [
        'Menganggap $2p - 7 = 3(q - p)$ bukan PLDV karena variabel $p$ muncul dua kali sebelum disederhanakan.',
        'Mengira $\\frac{4}{p} + 5q = 9$ linear hanya karena tidak ada tanda pangkat tertulis.',
      ],
      narasiPembahasan:
        'Halo, bersama Mr Jo. Mari kita cek satu per satu keempat kandidat persamaan. Ingat syarat utama PLDV: ada dua variabel, masing-masing berpangkat satu, tidak dikalikan satu sama lain, dan tidak menjadi penyebut pecahan. Pada persamaan pertama, tiga p dikurangi dua per lima q sama dengan dua belas, sudah tepat berbentuk linear dua variabel. Pada persamaan kedua, p dikali kurung q tambah dua menghasilkan suku p kali q yang berderajat dua, jadi bukan linear. Pada persamaan ketiga, empat per p berarti p berada di penyebut dengan pangkat negatif satu, jadi bukan linear. Pada persamaan keempat, setelah ruas kanan dijabarkan menjadi tiga q dikurangi tiga p, lalu suku p digabung ke kiri, diperoleh lima p dikurangi tiga q sama dengan tujuh. Ini jelas memenuhi bentuk baku PLDV. Maka jawaban yang benar adalah C, yaitu satu dan empat.',
    },
  },
  {
    nomor: 2,
    bab: 'SPLDV',
    indikator: 'Menentukan metode penyelesaian SPLDV dan mengidentifikasi metode yang bukan termasuk metode standar.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Dalam proyek analisis harga tiket pameran sains, empat murid mengusulkan strategi berbeda untuk menyelesaikan sistem persamaan linear dua variabel:\n• Raka: menggambar grafik kedua garis pada bidang Kartesius lalu menentukan koordinat titik potongnya.\n• Sinta: menyatakan satu variabel dalam variabel lain dari persamaan pertama, lalu menggantikannya ke persamaan kedua.\n• Dimas: menyamakan besar koefisien salah satu variabel dengan mengalikan konstanta tertentu, lalu menjumlahkan atau mengurangkan kedua persamaan.\n• Tania: mengkuadratkan kedua persamaan lalu memfaktorkan koefisien variabelnya secara langsung.',
    pertanyaan:
      'Usulan strategi yang BUKAN termasuk metode standar penyelesaian SPLDV beserta alasan matematis yang tepat adalah ....',
    pilihan: {
      A: 'Raka, karena metode grafik hanya berlaku untuk bilangan bulat positif.',
      B: 'Sinta, karena mengganti variabel mengubah sistem linear menjadi persamaan kuadrat.',
      C: 'Dimas, karena persamaan linear tidak boleh dikalikan konstanta sebelum dikurangkan.',
      D: 'Tania, karena SPLDV berderajat satu tidak diselesaikan dengan faktorisasi kuadrat.',
    },
    kunciJawaban: 'D',
    pembahasan: {
      konsepDasar:
        'Sistem Persamaan Linear Dua Variabel (SPLDV) memiliki empat metode penyelesaian standar: metode grafik, substitusi, eliminasi, dan metode gabungan (eliminasi-substitusi).',
      landasanTeoretis:
        'Operasi dasar pada SPLDV mempertahankan kesetaraan linear (derajat satu). Mengkuadratkan persamaan justru menaikkan derajat persamaan menjadi dua dan dapat memunculkan akar asing.',
      diketahui: [
        'Strategi Raka: Metode Grafik.',
        'Strategi Sinta: Metode Substitusi.',
        'Strategi Dimas: Metode Eliminasi.',
        'Strategi Tania: Mengkuadratkan dan memfaktorkan.',
      ],
      ditanyakan: 'Metode yang bukan metode standar penyelesaian SPLDV beserta alasan yang benar.',
      rumusUtama: '$$\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}$$',
      penyelesaianSistematis: [
        'Identifikasi strategi Raka: menentukan titik potong dua grafik garis merupakan Metode Grafik yang sah untuk semua bilangan real.',
        'Identifikasi strategi Sinta: menyatakan $x$ dalam $y$ lalu mensubstitusikannya ke persamaan lain merupakan Metode Substitusi yang tetap menjaga derajat satu.',
        'Identifikasi strategi Dimas: mengalikan persamaan dengan bilangan bukan nol untuk menyamakan koefisien lalu mengurangkan merupakan inti Metode Eliminasi.',
        'Identifikasi strategi Tania: faktorisasi kuadrat adalah metode untuk persamaan kuadrat satu variabel ($ax^2+bx+c=0$), bukan untuk sistem persamaan linear dua variabel.',
      ],
      substitusiPerhitungan: [
        'Metode grafik Raka $\\rightarrow$ valid.',
        'Metode substitusi Sinta $\\rightarrow$ valid.',
        'Metode eliminasi Dimas $\\rightarrow$ valid.',
        'Faktorisasi kuadrat Tania $\\rightarrow$ bukan metode SPLDV.',
      ],
      kesimpulan:
        'Strategi yang bukan termasuk metode penyelesaian SPLDV adalah usulan Tania (Pilihan D).',
      quickReminder:
        'Empat metode standar SPLDV: Grafik, Substitusi, Eliminasi, dan Gabungan (Eliminasi + Substitusi).',
      kesalahanUmum: [
        'Mengira metode grafik hanya bisa digunakan jika koordinat titik potongnya bilangan bulat.',
        'Mengira faktorisasi aljabar dapat langsung mencari dua variabel sekaligus pada sistem linear.',
      ],
      narasiPembahasan:
        'Mari kita analisis usulan keempat murid bersama Mr Jo. Raka mengusulkan menggambar dua garis dan mencari titik potongnya, ini adalah metode grafik yang sah. Sinta mengganti satu variabel ke persamaan lain, ini metode substitusi. Dimas menyamakan koefisien lalu mengurangkan, ini metode eliminasi. Sementara itu, Tania mengusulkan mengkuadratkan persamaan dan memakai faktorisasi kuadrat. Itu keliru, karena SPLDV berderajat satu dan tidak diselesaikan dengan pemfaktoran kuadrat. Jadi jawaban yang tepat adalah D.',
    },
  },
  {
    nomor: 3,
    bab: 'SPLDV',
    indikator: 'Menentukan titik potong dua garis lurus pada bidang koordinat.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Dua jalur lintasan robot pembersih pada lantai gudang dimodelkan sebagai garis lurus $g_1$ dan $g_2$ pada bidang Kartesius. Garis $g_1$ memotong sumbu-$Y$ di $(0, 5)$ dan memotong sumbu-$X$ di $(10, 0)$. Sementara itu, garis $g_2$ melalui titik $(0, -5)$ dan $(2, -1)$.',
    diagram: {
      kind: 'cartesian-lines',
      title: 'Grafik Lintasan Garis g₁ dan g₂',
      xMin: -2,
      xMax: 11,
      yMin: -6,
      yMax: 7,
      lines: [
        { label: 'g₁', p1: [0, 5], p2: [10, 0], color: '#0F766E' },
        { label: 'g₂', p1: [0, -5], p2: [5, 5], color: '#0284C7' },
      ],
      points: [
        { label: 'A', x: 0, y: 5, showCoords: true, dx: 8, dy: -6 },
        { label: 'B', x: 10, y: 0, showCoords: true, dx: -10, dy: -12 },
        { label: 'C', x: 0, y: -5, showCoords: true, dx: 8, dy: 4 },
        { label: 'D', x: 2, y: -1, showCoords: true, dx: 8, dy: 4 },
        { label: 'P', x: 4, y: 3, color: '#DC2626', showCoords: false, dx: 6, dy: -10 },
      ],
    },
    pertanyaan: 'Koordinat titik potong $P$ tempat kedua lintasan bertemu adalah ....',
    pilihan: {
      A: '$(3, 4)$',
      B: '$(4, 3)$',
      C: '$(4, -3)$',
      D: '$(2, 4)$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Titik potong dua garis lurus pada bidang koordinat adalah pasangan koordinat $(x, y)$ yang memenuhi kedua persamaan garis secara bersamaan (penyelesaian SPLDV).',
      landasanTeoretis:
        'Persamaan garis melalui $(0, b)$ dan $(a, 0)$ dapat disusun dengan $bx + ay = ab$, sedangkan garis melalui $(x_1, y_1)$ dan $(x_2, y_2)$ mempunyai gradien $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
      diketahui: [
        'Garis $g_1$ melalui $A(0, 5)$ dan $B(10, 0)$.',
        'Garis $g_2$ melalui $C(0, -5)$ dan $D(2, -1)$.',
      ],
      ditanyakan: 'Koordinat titik potong $P(x, y)$ antara garis $g_1$ dan $g_2$.',
      rumusUtama: '$$y - y_1 = m(x - x_1) \\quad \\text{dan} \\quad m = \\frac{y_2 - y_1}{x_2 - x_1}$$',
      penyelesaianSistematis: [
        'Susun persamaan garis $g_1$ melalui $(0, 5)$ dan $(10, 0)$: gunakan rumus $5x + 10y = 50$, lalu sederhanakan dengan membagi $5$ menjadi $x + 2y = 10$.',
        'Hitung gradien garis $g_2$ yang melalui $(0, -5)$ dan $(2, -1)$: $m = \\frac{-1 - (-5)}{2 - 0} = \\frac{4}{2} = 2$.',
        'Karena $g_2$ memotong sumbu-$Y$ di $(0, -5)$, persamaannya adalah $y = 2x - 5$.',
        'Substitusikan $y = 2x - 5$ ke persamaan $g_1$ untuk menentukan nilai $x$, lalu tentukan nilai $y$.',
      ],
      substitusiPerhitungan: [
        '$x + 2(2x - 5) = 10$',
        '$x + 4x - 10 = 10$',
        '$5x = 20 \\implies x = 4$',
        'Substitusi $x = 4$ ke $y = 2x - 5$: $y = 2(4) - 5 = 8 - 5 = 3$',
        'Periksa ke $g_1$: $4 + 2(3) = 10$ (benar).',
      ],
      kesimpulan: 'Koordinat titik potong kedua garis adalah $P(4, 3)$ (Pilihan B).',
      quickReminder:
        'Untuk mencari titik potong dua garis dari grafik, tentukan dahulu persamaan masing-masing garis dari dua titik yang diketahui, kemudian selesaikan SPLDV-nya.',
      kesalahanUmum: [
        'Tertukar menuliskan absis dan ordinat menjadi $(3, 4)$.',
        'Salah menentukan gradien garis $g_2$ karena keliru menghitung $-1 - (-5)$.',
      ],
      narasiPembahasan:
        'Perhatikan grafik dua lintasan pada soal. Pertama, kita cari persamaan garis g satu yang melalui titik A nol koma lima dan B sepuluh koma nol. Dengan menyederhanakan lima x tambah sepuluh y sama dengan lima puluh, kita peroleh x tambah dua y sama dengan sepuluh. Kedua, untuk garis g dua melalui nol koma negatif lima dan dua koma negatif satu, gradiennya adalah negatif satu dikurangi negatif lima dibagi dua dikurangi nol, hasilnya dua. Jadi persamaan garis g dua adalah y sama dengan dua x dikurangi lima. Sekarang kita substitusikan y tersebut ke persamaan pertama: x tambah dua kali kurung dua x dikurangi lima sama dengan sepuluh. Hasilnya lima x sama dengan dua puluh, sehingga x sama dengan empat. Masukkan x sama dengan empat ke y sama dengan dua x dikurangi lima, diperoleh y sama dengan tiga. Jadi titik potong P adalah empat koma tiga, pilihan B.',
    },
  },
  {
    nomor: 4,
    bab: 'SPLDV',
    indikator: 'Menyelesaikan SPLDV untuk memperoleh pasangan nilai (x, y).',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah katup pengatur tekanan air dikalibrasi menggunakan dua variabel kontrol $x$ dan $y$ yang memenuhi sistem persamaan berikut:\n$$3(x + 1) - 2(y - 2) = 18$$\n$$2(2x - y) + 3y = 11$$',
    pertanyaan: 'Pasangan nilai $(x, y)$ yang memenuhi kalibrasi katup tersebut adalah ....',
    pilihan: {
      A: '$(3, -1)$',
      B: '$(3, 1)$',
      C: '$(-3, -1)$',
      D: '$(2, 3)$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Persamaan linear yang masih memuat tanda kurung harus dijabarkan dengan sifat distributif terlebih dahulu agar berbentuk sistem baku $ax + by = c$.',
      landasanTeoretis:
        'Sifat distributif perkalian terhadap penjumlahan/pengurangan: $k(u - v) = ku - kv$. Hati-hati terhadap tanda negatif di depan tanda kurung.',
      diketahui: [
        'Persamaan (1): $3(x + 1) - 2(y - 2) = 18$',
        'Persamaan (2): $2(2x - y) + 3y = 11$',
      ],
      ditanyakan: 'Pasangan nilai $(x, y)$ penyelesaian sistem.',
      rumusUtama: '$$\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}$$',
      penyelesaianSistematis: [
        'Sederhanakan Persamaan (1): $3x + 3 - 2y + 4 = 18 \\implies 3x - 2y = 11$.',
        'Sederhanakan Persamaan (2): $4x - 2y + 3y = 11 \\implies 4x + y = 11$.',
        'Nyatakan $y = 11 - 4x$ dari Persamaan (2).',
        'Substitusikan $y = 11 - 4x$ ke Persamaan (1) untuk memperoleh $x$, lalu hitung $y$.',
      ],
      substitusiPerhitungan: [
        '$3x - 2(11 - 4x) = 11$',
        '$3x - 22 + 8x = 11$',
        '$11x = 33 \\implies x = 3$',
        'Substitusi $x = 3$ ke $y = 11 - 4x$: $y = 11 - 4(3) = 11 - 12 = -1$',
        'Uji ke Persamaan (1): $3(3 + 1) - 2(-1 - 2) = 12 + 6 = 18$ (benar).',
      ],
      kesimpulan: 'Pasangan nilai yang memenuhi sistem adalah $(3, -1)$ (Pilihan A).',
      quickReminder:
        'Saat menjabarkan $-2(y - 2)$, hasilnya adalah $-2y + 4$ karena negatif dikali negatif menjadi positif.',
      kesalahanUmum: [
        'Menuliskan $-2(y - 2)$ sebagai $-2y - 4$ sehingga konstanta salah.',
        'Lupa mengubah tanda $-2(-4x)$ menjadi $+8x$ saat substitusi.',
      ],
      narasiPembahasan:
        'Langkah pertama dalam menyelesaikan SPLDV yang masih memiliki tanda kurung adalah menjabarkannya terlebih dahulu. Pada persamaan pertama, tiga kali x tambah satu dikurangi dua kali y kurang dua sama dengan delapan belas, menjadi tiga x tambah tiga dikurangi dua y tambah empat sama dengan delapan belas, sehingga diperoleh tiga x dikurangi dua y sama dengan sebelas. Pada persamaan kedua, dua kali dua x kurang y ditambah tiga y sama dengan sebelas, disederhanakan menjadi empat x tambah y sama dengan sebelas, atau y sama dengan sebelas dikurangi empat x. Substitusikan ke persamaan pertama: tiga x dikurangi dua kali kurung sebelas kurang empat x sama dengan sebelas. Diperoleh sebelas x sama dengan tiga puluh tiga, jadi x sama dengan tiga. Maka y sama dengan sebelas dikurangi dua belas yaitu negatif satu. Pasangan penyelesaiannya adalah tiga koma negatif satu, pilihan A.',
    },
  },
  {
    nomor: 5,
    bab: 'SPLDV',
    indikator: 'Menghitung nilai bentuk aljabar berdasarkan penyelesaian SPLDV.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Diketahui pasangan bilangan $(x, y)$ merupakan penyelesaian dari sistem persamaan:\n$$5x - 3y = 26$$\n$$2x + 7y = -6$$',
    pertanyaan: 'Nilai dari bentuk aljabar $2x^2 - 3xy - y^2$ adalah ....',
    pilihan: {
      A: '$16$',
      B: '$44$',
      C: '$52$',
      D: '$60$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Setelah menentukan nilai $x$ dan $y$ dari SPLDV menggunakan eliminasi atau substitusi, nilai kedua variabel tersebut disubstitusikan ke ekspresi aljabar yang ditanyakan dengan memperhatikan aturan urutan operasi dan tanda.',
      landasanTeoretis:
        'Pada evaluasi aljabar $2x^2 - 3xy - y^2$, perpangkatan dikerjakan lebih dahulu sebelum perkalian, dan tanda kurang di depan $y^2$ berarti dikurangi hasil kuadrat $y$.',
      diketahui: [
        'Persamaan (1): $5x - 3y = 26$',
        'Persamaan (2): $2x + 7y = -6$',
      ],
      ditanyakan: 'Nilai dari $2x^2 - 3xy - y^2$.',
      rumusUtama: '$$\\text{Eliminasi } x: \\; 2(5x - 3y) - 5(2x + 7y) = 2(26) - 5(-6)$$',
      penyelesaianSistematis: [
        'Eliminasi $x$: kalikan Persamaan (1) dengan $2$ menjadi $10x - 6y = 52$, dan kalikan Persamaan (2) dengan $5$ menjadi $10x + 35y = -30$.',
        'Kurangkan kedua persamaan: $(10x - 6y) - (10x + 35y) = 52 - (-30) \\implies -41y = 82 \\implies y = -2$.',
        'Substitusikan $y = -2$ ke Persamaan (1): $5x - 3(-2) = 26 \\implies 5x + 6 = 26 \\implies 5x = 20 \\implies x = 4$.',
        'Hitung nilai $2x^2 - 3xy - y^2$ dengan $x = 4$ dan $y = -2$.',
      ],
      substitusiPerhitungan: [
        '$2x^2 - 3xy - y^2 = 2(4)^2 - 3(4)(-2) - (-2)^2$',
        '$= 2(16) - (-24) - 4$',
        '$= 32 + 24 - 4$',
        '$= 52$',
      ],
      kesimpulan: 'Nilai bentuk aljabar $2x^2 - 3xy - y^2$ adalah $52$ (Pilihan C).',
      quickReminder:
        'Bedakan antara $(-2)^2 = +4$ dan $-(-2)^2 = -4$. Kerjakan pangkat terlebih dahulu sebelum mengalikan dengan tanda minus di depannya.',
      kesalahanUmum: [
        'Menganggap $-(-2)^2$ sama dengan $+4$ sehingga memperoleh $32 + 24 + 4 = 60$.',
        'Keliru menghitung $-3(4)(-2)$ menjadi $-24$.',
      ],
      narasiPembahasan:
        'Pertama kita eliminasi variabel x. Kalikan persamaan pertama dengan dua menjadi sepuluh x dikurangi enam y sama dengan lima puluh dua. Kalikan persamaan kedua dengan lima menjadi sepuluh x ditambah tiga puluh lima y sama dengan negatif tiga puluh. Kurangkan keduanya, sehingga diperoleh negatif empat puluh satu y sama dengan delapan puluh dua, maka y sama dengan negatif dua. Substitusikan y sama dengan negatif dua ke lima x dikurangi tiga y sama dengan dua puluh enam, diperoleh lima x tambah enam sama dengan dua puluh enam, jadi x sama dengan empat. Terakhir, hitung dua x kuadrat dikurangi tiga x y dikurangi y kuadrat: dua kali enam belas yaitu tiga puluh dua, dikurangi tiga kali empat kali negatif dua yaitu tambah dua puluh empat, dikurangi kuadrat dari negatif dua yaitu dikurangi empat. Hasilnya tiga puluh dua tambah dua puluh empat kurang empat sama dengan lima puluh dua, pilihan C.',
    },
  },
  {
    nomor: 6,
    bab: 'SPLDV',
    indikator: 'Menyelesaikan soal cerita SPLDV berbasis transaksi jual-beli.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Dua sanggar lukis membeli perlengkapan seni di toko yang sama dengan harga satuan tetap:\n• Sanggar A membeli $4$ kanvas dan $6$ kuas seharga $\\text{Rp}232.000$.\n• Sanggar B membeli $3$ kanvas dan $5$ kuas seharga $\\text{Rp}181.000$.\nToko tersebut memberikan potongan harga $10\\%$ dari total tagihan khusus untuk pembelian yang total normalnya melebihi $\\text{Rp}300.000$.',
    diagram: {
      kind: 'transaction-cards',
      title: 'Rincian Transaksi Perlengkapan Lukis',
      cards: [
        {
          heading: 'Sanggar A',
          items: [
            { label: 'Kanvas', qty: 4 },
            { label: 'Kuas', qty: 6 },
          ],
          totalLabel: 'Rp232.000',
        },
        {
          heading: 'Sanggar B',
          items: [
            { label: 'Kanvas', qty: 3 },
            { label: 'Kuas', qty: 5 },
          ],
          totalLabel: 'Rp181.000',
        },
        {
          heading: 'Sanggar C (Diskon 10% jika > Rp300rb)',
          items: [
            { label: 'Kanvas', qty: 6 },
            { label: 'Kuas', qty: 8 },
          ],
          totalLabel: 'Rp?',
        },
      ],
    },
    pertanyaan:
      'Jika Sanggar C membeli $6$ kanvas dan $8$ kuas di toko tersebut, jumlah uang yang harus dibayar Sanggar C adalah ....',
    pilihan: {
      A: '$\\text{Rp}290.600$',
      B: '$\\text{Rp}311.800$',
      C: '$\\text{Rp}334.000$',
      D: '$\\text{Rp}300.600$',
    },
    kunciJawaban: 'D',
    pembahasan: {
      konsepDasar:
        'Masalah transaksi jual-beli dua jenis barang dimodelkan sebagai SPLDV untuk menemukan harga satuan masing-masing barang, kemudian diterapkan pada kombinasi pembelian baru beserta aturan diskon.',
      landasanTeoretis:
        'Jika harga awal $T > \\text{Rp}300.000$ mendapat diskon $10\\%$, maka harga bayar akhir adalah $T - 10\\%T = 90\\%T = 0{,}9 \\times T$.',
      diketahui: [
        'Misalkan harga $1$ kanvas $= k$ dan harga $1$ kuas $= u$.',
        'Sanggar A: $4k + 6u = 232.000$',
        'Sanggar B: $3k + 5u = 181.000$',
        'Diskon $10\\%$ berlaku jika total belanja normal $> \\text{Rp}300.000$.',
      ],
      ditanyakan: 'Jumlah pembayaran Sanggar C untuk $6$ kanvas dan $8$ kuas.',
      rumusUtama: '$$\\text{Bayar} = 0{,}9 \\times (6k + 8u) \\quad \\text{jika } (6k + 8u) > 300.000$$',
      penyelesaianSistematis: [
        'Eliminasi $k$: kalikan persamaan Sanggar A dengan $3$ menjadi $12k + 18u = 696.000$, dan persamaan Sanggar B dengan $4$ menjadi $12k + 20u = 724.000$.',
        'Kurangkan kedua persamaan: $2u = 28.000 \\implies u = 14.000$.',
        'Substitusikan $u = 14.000$ ke $3k + 5u = 181.000$ untuk memperoleh $k$.',
        'Hitung harga normal $6k + 8u$, periksa syarat diskon $> 300.000$, lalu kurangi diskon $10\\%$.',
      ],
      substitusiPerhitungan: [
        '$3k + 5(14.000) = 181.000 \\implies 3k + 70.000 = 181.000 \\implies 3k = 111.000 \\implies k = 37.000$',
        'Harga normal Sanggar C: $6(37.000) + 8(14.000) = 222.000 + 112.000 = 334.000$',
        'Karena $\\text{Rp}334.000 > \\text{Rp}300.000$, berlaku diskon $10\\% = 33.400$',
        'Total bayar $= 334.000 - 33.400 = \\text{Rp}300.600$',
      ],
      kesimpulan: 'Jumlah uang yang harus dibayar Sanggar C adalah $\\text{Rp}300.600$ (Pilihan D).',
      quickReminder:
        'Setelah menemukan harga satuan barang pada soal cerita, selalu baca kembali syarat tambahan seperti diskon, pajak, atau kembalian.',
      kesalahanUmum: [
        'Langsung memilih $\\text{Rp}334.000$ dan lupa menghitung potongan harga $10\\%$.',
        'Salah mengurangkan $696.000$ dari $724.000$ saat mengeliminasi variabel.',
      ],
      narasiPembahasan:
        'Mari kita selesaikan soal transaksi jual beli ini bersama Mr Jo. Misalkan harga satu kanvas adalah k dan harga satu kuas adalah u. Persamaan Sanggar A adalah empat k tambah enam u sama dengan dua ratus tiga puluh dua ribu, dan Sanggar B adalah tiga k tambah lima u sama dengan seratus delapan puluh satu ribu. Kita eliminasi k dengan mengalikan persamaan A kali tiga dan B kali empat, diperoleh dua belas k tambah delapan belas u sama dengan enam ratus sembilan puluh enam ribu, serta dua belas k tambah dua puluh u sama dengan tujuh ratus dua puluh empat ribu. Selisihnya memberi dua u sama dengan dua puluh delapan ribu, sehingga harga satu kuas adalah empat belas ribu rupiah. Substitusi ke persamaan B menghasilkan harga satu kanvas tiga puluh tujuh ribu rupiah. Untuk enam kanvas dan delapan kuas, total normalnya adalah dua ratus dua puluh dua ribu ditambah seratus dua belas ribu, sama dengan tiga ratus tiga puluh empat ribu rupiah. Karena melebihi tiga ratus ribu rupiah, Sanggar C mendapat diskon sepuluh persen sebesar tiga puluh tiga ribu empat ratus rupiah. Jadi yang harus dibayar adalah tiga ratus ribu enam ratus rupiah, pilihan D.',
    },
  },
  {
    nomor: 7,
    bab: 'SPLDV',
    indikator: 'Menyelesaikan soal cerita SPLDV tentang bilangan dua angka.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah loker digital memakai kode bilangan asli dua angka. Jumlah antara tiga kali angka puluhan dan dua kali angka satuan kode tersebut adalah $29$. Apabila posisi kedua angkanya dipertukarkan, terbentuk bilangan baru yang nilainya $18$ lebih besar daripada bilangan kode semula.',
    pertanyaan: 'Bilangan kode loker semula yang dimaksud adalah ....',
    pilihan: {
      A: '$46$',
      B: '$57$',
      C: '$68$',
      D: '$75$',
    },
    kunciJawaban: 'B',
    pembahasan: {
      konsepDasar:
        'Bilangan dua angka dengan digit puluhan $a$ dan digit satuan $b$ memiliki nilai tempat sebesar $10a + b$, bukan $a + b$ atau $ab$. Jika digitnya dipertukarkan, nilainya menjadi $10b + a$.',
      landasanTeoretis:
        'Untuk digit $a, b \\in \\{1, 2, \\dots, 9\\}$, selisih antara bilangan setelah ditukar dan bilangan semula adalah $(10b + a) - (10a + b) = 9(b - a)$.',
      diketahui: [
        'Misalkan angka puluhan $= a$ dan angka satuan $= b$, sehingga nilai bilangan semula $= 10a + b$.',
        'Syarat 1: $3a + 2b = 29$.',
        'Syarat 2: $(10b + a) - (10a + b) = 18$.',
      ],
      ditanyakan: 'Nilai bilangan semula $10a + b$.',
      rumusUtama: '$$\\overline{ab} = 10a + b, \\qquad \\overline{ba} = 10b + a$$',
      penyelesaianSistematis: [
        'Sederhanakan Syarat 2: $(10b + a) - (10a + b) = 18 \\implies 9b - 9a = 18 \\implies b - a = 2 \\implies b = a + 2$.',
        'Substitusikan $b = a + 2$ ke Syarat 1 ($3a + 2b = 29$).',
        'Tentukan nilai digit $a$, lalu hitung digit $b$.',
        'Susun bilangan dua angka $10a + b$ dan pastikan $10b + a$ lebih besar $18$ dari $10a + b$.',
      ],
      substitusiPerhitungan: [
        '$3a + 2(a + 2) = 29$',
        '$3a + 2a + 4 = 29 \\implies 5a = 25 \\implies a = 5$',
        '$b = 5 + 2 = 7$',
        'Bilangan semula $= 10(5) + 7 = 57$',
        'Uji penukaran digit: $75 - 57 = 18$ (sesuai).',
      ],
      kesimpulan: 'Bilangan kode loker semula adalah $57$ (Pilihan B).',
      quickReminder:
        'Nilai bilangan dua digit $\\overline{ab}$ selalu ditulis $10a + b$, sedangkan selisih saat digit ditukar selalu kelipatan $9$.',
      kesalahanUmum: [
        'Menukar posisi puluhan dan satuan menjadi $75$, padahal $75$ akan mengecil $18$ jika digitnya ditukar menjadi $57$.',
        'Menuliskan nilai bilangan dua digit sebagai $a + b$ bukan $10a + b$.',
      ],
      narasiPembahasan:
        'Pada soal bilangan dua angka, ingat konsep nilai tempat. Jika angka puluhan adalah a dan angka satuan adalah b, maka nilai bilangannya adalah sepuluh a tambah b. Syarat pertama menyatakan tiga a tambah dua b sama dengan dua puluh sembilan. Syarat kedua, jika digit ditukar menjadi sepuluh b tambah a, nilainya delapan belas lebih besar dari bilangan semula. Maka sembilan b dikurangi sembilan a sama dengan delapan belas, atau b dikurangi a sama dengan dua, sehingga b sama dengan a tambah dua. Substitusi ke persamaan pertama: tiga a tambah dua kali kurung a tambah dua sama dengan dua puluh sembilan. Diperoleh lima a sama dengan dua puluh lima, maka a sama dengan lima dan b sama dengan tujuh. Jadi bilangan semula adalah lima puluh tujuh, pilihan B.',
    },
  },
  {
    nomor: 8,
    bab: 'SPLDV',
    indikator: 'Menghitung selisih kuadrat berdasarkan jumlah dan selisih dua bilangan.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Sebuah bingkai aluminium berbentuk persegi panjang memiliki panjang $p\\text{ cm}$ dan lebar $q\\text{ cm}$ ($p > q$). Keliling bingkai tersebut adalah $52\\text{ cm}$, sedangkan selisih antara panjang dan lebarnya adalah $8\\text{ cm}$. Dari ukuran tersebut, akan dibuat dua pelat persegi masing-masing bersisi $p\\text{ cm}$ dan $q\\text{ cm}$.',
    pertanyaan: 'Selisih luas kedua pelat persegi tersebut ($p^2 - q^2$) adalah ....',
    pilihan: {
      A: '$64\\text{ cm}^2$',
      B: '$104\\text{ cm}^2$',
      C: '$208\\text{ cm}^2$',
      D: '$416\\text{ cm}^2$',
    },
    kunciJawaban: 'C',
    pembahasan: {
      konsepDasar:
        'Selisih dua bilangan kuadrat dapat dihitung secara efisien menggunakan identitas aljabar pemfaktoran $p^2 - q^2 = (p + q)(p - q)$ setelah memperoleh nilai $p + q$ dan $p - q$ dari SPLDV.',
      landasanTeoretis:
        'Keliling persegi panjang $K = 2(p + q)$ memberikan jumlah kedua ukuran, dan identitas selisih kuadrat menghubungkan SPLDV dengan luas bangun datar.',
      diketahui: [
        'Keliling persegi panjang: $2p + 2q = 52\\text{ cm}$.',
        'Selisih panjang dan lebar: $p - q = 8\\text{ cm}$.',
      ],
      ditanyakan: 'Selisih luas kedua persegi, yaitu $p^2 - q^2$.',
      rumusUtama: '$$p^2 - q^2 = (p + q)(p - q)$$',
      penyelesaianSistematis: [
        'Cari nilai $p + q$ dari persamaan keliling: $2(p + q) = 52 \\implies p + q = 26$.',
        'Gunakan informasi $p - q = 8$.',
        'Kalikan $(p + q)$ dan $(p - q)$ menggunakan identitas selisih kuadrat.',
        'Dapat juga diverifikasi dengan mencari nilai $p = 17$ dan $q = 9$ lalu menghitung $17^2 - 9^2$.',
      ],
      substitusiPerhitungan: [
        '$p + q = \\frac{52}{2} = 26$',
        '$p - q = 8$',
        '$p^2 - q^2 = (p + q)(p - q) = 26 \\times 8 = 208\\text{ cm}^2$',
        'Verifikasi langsung: $p = \\frac{26 + 8}{2} = 17$, $q = 26 - 17 = 9 \\implies 17^2 - 9^2 = 289 - 81 = 208\\text{ cm}^2$.',
      ],
      kesimpulan: 'Selisih luas kedua pelat persegi adalah $208\\text{ cm}^2$ (Pilihan C).',
      quickReminder:
        'Selalu ingat identitas aljabar $p^2 - q^2 = (p + q)(p - q)$, bukan $(p - q)^2$.',
      kesalahanUmum: [
        'Mengira $p^2 - q^2 = (p - q)^2 = 8^2 = 64$.',
        'Lupa membagi keliling $52$ dengan $2$, sehingga langsung mengalikan $52 \\times 8 = 416$.',
      ],
      narasiPembahasan:
        'Mari kita hubungkan SPLDV dengan identitas selisih kuadrat. Diketahui keliling persegi panjang dua kali kurung p tambah q sama dengan lima puluh dua, sehingga p tambah q sama dengan dua puluh enam. Diketahui pula selisih panjang dan lebar, p kurang q sama dengan delapan. Untuk mencari selisih luas dua persegi yaitu p kuadrat dikurangi q kuadrat, kita gunakan rumus pemfaktoran p kuadrat kurang q kuadrat sama dengan p tambah q dikali p kurang q. Tinggal kalikan dua puluh enam dengan delapan, hasilnya dua ratus delapan sentimeter persegi. Jadi jawabannya C.',
    },
  },
  {
    nomor: 9,
    bab: 'SPLDV',
    indikator: 'Menentukan persamaan garis berdasarkan grafik dan titik potong.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Pada bidang koordinat berikut, garis $k$ memotong sumbu-$Y$ di $(0, 4)$ dan sumbu-$X$ di $(6, 0)$. Garis $m$ melalui titik $(0, -2)$ dan berpotongan dengan garis $k$ di titik $T$ yang berabsis $x = 3$.',
    diagram: {
      kind: 'cartesian-lines',
      title: 'Grafik Garis k dan Garis m Berpotongan di T',
      xMin: -2,
      xMax: 8,
      yMin: -4,
      yMax: 6,
      lines: [
        { label: 'k', p1: [0, 4], p2: [6, 0], color: '#0F766E' },
        { label: 'm', p1: [0, -2], p2: [4.5, 4], color: '#0284C7' },
      ],
      points: [
        { label: 'A', x: 0, y: 4, showCoords: true, dx: 8, dy: -6 },
        { label: 'B', x: 6, y: 0, showCoords: true, dx: -6, dy: -12 },
        { label: 'C', x: 0, y: -2, showCoords: true, dx: 8, dy: 6 },
        { label: 'T', x: 3, y: 2, color: '#DC2626', showCoords: false, dx: 8, dy: -8 },
      ],
      guides: [{ x1: 3, y1: 0, x2: 3, y2: 2, label: 'x = 3' }],
    },
    pertanyaan: 'Persamaan garis $m$ tersebut adalah ....',
    pilihan: {
      A: '$4x - 3y = 6$',
      B: '$4x + 3y = 6$',
      C: '$3x - 4y = 8$',
      D: '$4x - 3y = -6$',
    },
    kunciJawaban: 'A',
    pembahasan: {
      konsepDasar:
        'Untuk menentukan persamaan suatu garis yang memotong garis lain di suatu titik dengan absis diketahui, langkah pertama adalah mencari ordinat titik potong tersebut menggunakan persamaan garis pertama.',
      landasanTeoretis:
        'Titik potong $T(x_T, y_T)$ berada pada kedua garis, sehingga memenuhi persamaan garis $k$ maupun garis $m$.',
      diketahui: [
        'Garis $k$ melalui $(0, 4)$ dan $(6, 0)$.',
        'Garis $m$ melalui $(0, -2)$ dan titik potong $T(3, y_T)$ pada garis $k$.',
      ],
      ditanyakan: 'Persamaan garis $m$.',
      rumusUtama: '$$\\frac{y - y_1}{y_2 - y_1} = \\frac{x - x_1}{x_2 - x_1}$$',
      penyelesaianSistematis: [
        'Tentukan persamaan garis $k$ dari titik potong sumbu $(0, 4)$ dan $(6, 0)$: $4x + 6y = 24 \\iff 2x + 3y = 12$.',
        'Substitusikan $x = 3$ ke persamaan garis $k$ untuk memperoleh koordinat lengkap titik potong $T$.',
        'Hitung gradien garis $m$ yang melalui $(0, -2)$ dan $T(3, 2)$.',
        'Susun persamaan garis $m$ dan ubah ke bentuk baku $ax + by = c$.',
      ],
      substitusiPerhitungan: [
        'Pada garis $k$: $2(3) + 3y = 12 \\implies 6 + 3y = 12 \\implies 3y = 6 \\implies y = 2$, jadi $T(3, 2)$.',
        'Gradien garis $m$: $m_g = \\frac{2 - (-2)}{3 - 0} = \\frac{4}{3}$.',
        'Persamaan garis $m$ dengan titik potong sumbu-$Y$ di $(0, -2)$: $y = \\frac{4}{3}x - 2$.',
        'Kalikan kedua ruas dengan $3$: $3y = 4x - 6 \\iff 4x - 3y = 6$.',
      ],
      kesimpulan: 'Persamaan garis $m$ adalah $4x - 3y = 6$ (Pilihan A).',
      quickReminder:
        'Jika suatu titik terletak pada perpotongan dua garis dan baru diketahui nilai $x$-nya, masukkan $x$ ke garis yang persamaannya sudah dapat ditentukan.',
      kesalahanUmum: [
        'Tertukar menentukan gradien menjadi $\\frac{\\Delta x}{\\Delta y} = \\frac{3}{4}$.',
        'Salah memindahkan konstanta $-6$ saat mengubah $3y = 4x - 6$ ke bentuk $4x - 3y = 6$.',
      ],
      narasiPembahasan:
        'Lihat grafik garis k dan garis m. Kita belum mengetahui persamaan garis m secara langsung karena baru ada satu titik koordinat penuh pada m, yaitu nol koma negatif dua. Namun, titik potong T pada garis k memiliki absis x sama dengan tiga. Jadi kita cari dulu persamaan garis k yang memotong sumbu y di nol koma empat dan sumbu x di enam koma nol: empat x tambah enam y sama dengan dua puluh empat, disederhanakan menjadi dua x tambah tiga y sama dengan dua belas. Masukkan x sama dengan tiga ke persamaan garis k, diperoleh enam tambah tiga y sama dengan dua belas, sehingga y sama dengan dua. Maka koordinat titik potong T adalah tiga koma dua. Sekarang garis m melalui nol koma negatif dua dan tiga koma dua. Gradiennya adalah dua dikurangi negatif dua dibagi tiga dikurangi nol, yaitu empat per tiga. Persamaan garis m adalah y sama dengan empat per tiga x dikurangi dua. Kalikan tiga pada kedua ruas dan rapikan menjadi empat x dikurangi tiga y sama dengan enam, pilihan A.',
    },
  },
  {
    nomor: 10,
    bab: 'SPLDV',
    indikator: 'Menyelesaikan SPLDV berbentuk pecahan.',
    bentukSoal: 'pg',
    stimulusTeks:
      'Diketahui sistem persamaan linear dua variabel berbentuk pecahan sebagai berikut:\n$$\\frac{x + 2}{3} + \\frac{y - 1}{2} = 4$$\n$$\\frac{x - 1}{2} - \\frac{y + 1}{4} = 2$$',
    pertanyaan: 'Pasangan $(x, y)$ yang merupakan penyelesaian dari sistem persamaan tersebut adalah ....',
    pilihan: {
      A: '$(4, 5)$',
      B: '$(10, 1)$',
      C: '$(1, 7)$',
      D: '$(7, 3)$',
    },
    kunciJawaban: 'D',
    pembahasan: {
      konsepDasar:
        'SPLDV berbentuk pecahan diselesaikan dengan mengalikan masing-masing persamaan menggunakan Kelipatan Persekutuan Terkecil (KPK) dari seluruh penyebut pada persamaan tersebut agar koefisien menjadi bilangan bulat.',
      landasanTeoretis:
        'Mengalikan kedua ruas persamaan dengan bilangan bulat bukan nol ($\\text{KPK penyebut}$) menghasilkan persamaan setara tanpa mengubah himpunan penyelesaiannya.',
      diketahui: [
        'Persamaan (1): $\\frac{x + 2}{3} + \\frac{y - 1}{2} = 4$',
        'Persamaan (2): $\\frac{x - 1}{2} - \\frac{y + 1}{4} = 2$',
      ],
      ditanyakan: 'Pasangan $(x, y)$ penyelesaian sistem.',
      rumusUtama: '$$\\text{KPK}(3, 2) = 6, \\qquad \\text{KPK}(2, 4) = 4$$',
      penyelesaianSistematis: [
        'Kalikan Persamaan (1) dengan $6$: $2(x + 2) + 3(y - 1) = 24 \\implies 2x + 4 + 3y - 3 = 24 \\implies 2x + 3y = 23$.',
        'Kalikan Persamaan (2) dengan $4$: $2(x - 1) - (y + 1) = 8 \\implies 2x - 2 - y - 1 = 8 \\implies 2x - y = 11$.',
        'Eliminasi $x$ dengan mengurangkan kedua persamaan bulat tersebut.',
        'Substitusikan nilai $y$ yang diperoleh ke $2x - y = 11$ untuk mencari $x$.',
      ],
      substitusiPerhitungan: [
        '$(2x + 3y) - (2x - y) = 23 - 11$',
        '$4y = 12 \\implies y = 3$',
        'Substitusi $y = 3$ ke $2x - y = 11$: $2x - 3 = 11 \\implies 2x = 14 \\implies x = 7$',
        'Verifikasi ke Persamaan (1): $\\frac{7+2}{3} + \\frac{3-1}{2} = 3 + 1 = 4$ (benar).',
        'Verifikasi ke Persamaan (2): $\\frac{7-1}{2} - \\frac{3+1}{4} = 3 - 1 = 2$ (benar).',
      ],
      kesimpulan: 'Penyelesaian sistem persamaan pecahan tersebut adalah $(7, 3)$ (Pilihan D).',
      quickReminder:
        'Saat mengalikan persamaan pecahan dengan KPK penyebut, jangan lupa mengalikan bilangan bulat di ruas kanan juga, dan berhati-hatilah terhadap tanda minus di depan pecahan seperti $-\\frac{y+1}{4}$.',
      kesalahanUmum: [
        'Lupa mengalikan konstanta $4$ dan $2$ di ruas kanan dengan KPK masing-masing.',
        'Menulis $-(y + 1)$ sebagai $-y + 1$, bukan $-y - 1$.',
        'Hanya menguji pilihan jawaban ke persamaan pertama saja, padahal $(4, 5)$, $(10, 1)$, dan $(1, 7)$ juga memenuhi persamaan pertama.',
      ],
      narasiPembahasan:
        'Untuk menyelesaikan SPLDV berbentuk pecahan, hilangkan penyebut dengan mengalikan KPK penyebutnya. Pada persamaan pertama, KPK dari tiga dan dua adalah enam. Kalikan semua suku dengan enam sehingga menjadi dua kali x tambah dua ditambah tiga kali y kurang satu sama dengan dua puluh empat, menghasilkan dua x tambah tiga y sama dengan dua puluh tiga. Pada persamaan kedua, KPK dari dua dan empat adalah empat. Kalikan semua suku dengan empat menjadi dua kali x kurang satu dikurangi y tambah satu sama dengan delapan, hati-hati tanda kurang berlaku untuk seluruh pembilang, sehingga diperoleh dua x kurang y sama dengan sebelas. Kurangkan kedua persamaan untuk mengeliminasi x: empat y sama dengan dua belas, didapat y sama dengan tiga. Substitusi ke dua x kurang tiga sama dengan sebelas memberi x sama dengan tujuh. Jadi pasangannya adalah tujuh koma tiga, pilihan D.',
    },
  },
];
