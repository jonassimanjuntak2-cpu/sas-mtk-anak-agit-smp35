import { MatchingQuestion } from '../types/assessment';

export const questionsPart4: MatchingQuestion[] = [
  {
    nomor: 31,
    bab: 'SPLDV',
    indikator: 'Menghitung nilai ekspresi linear dari penyelesaian SPLDV.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Diketahui pasangan $(x, y)$ merupakan penyelesaian tunggal dari sistem persamaan:\n$$3x + 2y = 19$$\n$$2x - y = 8$$\nPasangkan setiap ekspresi linear pada kolom kiri dengan nilai hasil perhitungan yang tepat pada kolom kanan.',
    pertanyaan: 'Pasangkan setiap ekspresi linear (1–4) dengan nilainya yang sesuai (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Nilai dari $x + y$' },
      { id: 'p2', label: '2', teks: 'Nilai dari $2x - 3y$' },
      { id: 'p3', label: '3', teks: 'Nilai dari $4x + 5y$' },
      { id: 'p4', label: '4', teks: 'Nilai dari $3y - x$' },
    ],
    options: [
      { id: 'A', teks: '$1$' },
      { id: 'B', teks: '$4$' },
      { id: 'C', teks: '$7$' },
      { id: 'D', teks: '$13$' },
      { id: 'E', teks: '$27$' },
      { id: 'F', teks: '$30$' },
    ],
    kunciJawaban: {
      p1: 'C',
      p2: 'B',
      p3: 'F',
      p4: 'A',
    },
    pembahasan: {
      konsepDasar:
        'Penyelesaian SPLDV menghasilkan satu pasangan terurut $(x, y)$ yang berlaku untuk seluruh ekspresi aljabar turunannya.',
      landasanTeoretis:
        'Metode substitusi atau eliminasi digunakan untuk menemukan nilai $x$ dan $y$, kemudian masing-masing ekspresi dihitung secara terpisah.',
      diketahui: ['Persamaan (1): $3x + 2y = 19$', 'Persamaan (2): $2x - y = 8$'],
      ditanyakan: 'Nilai dari (1) $x + y$, (2) $2x - 3y$, (3) $4x + 5y$, dan (4) $3y - x$.',
      rumusUtama: '$$y = 2x - 8 \\implies 3x + 2(2x - 8) = 19$$',
      penyelesaianSistematis: [
        'Dari Persamaan (2), nyatakan $y = 2x - 8$.',
        'Substitusikan ke Persamaan (1): $3x + 2(2x - 8) = 19 \\implies 7x - 16 = 19 \\implies 7x = 35 \\implies x = 5$.',
        'Hitung $y = 2(5) - 8 = 2$.',
        'Substitusikan $(x, y) = (5, 2)$ ke keempat ekspresi linear.',
      ],
      substitusiPerhitungan: [
        '(1) $x + y = 5 + 2 = 7$ (Pasangan C)',
        '(2) $2x - 3y = 2(5) - 3(2) = 10 - 6 = 4$ (Pasangan B)',
        '(3) $4x + 5y = 4(5) + 5(2) = 20 + 10 = 30$ (Pasangan F)',
        '(4) $3y - x = 3(2) - 5 = 6 - 5 = 1$ (Pasangan A)',
      ],
      kesimpulan: 'Pasangan yang benar adalah $1 \\rightarrow \\text{C}$, $2 \\rightarrow \\text{B}$, $3 \\rightarrow \\text{F}$, dan $4 \\rightarrow \\text{A}$.',
      quickReminder:
        'Setelah mendapat $(x, y)$, selalu uji ke kedua persamaan awal sebelum menghitung ekspresi turunan agar tidak terjadi kesalahan berantai.',
      kesalahanUmum: [
        'Tertukar memasukkan $x$ dan $y$ pada ekspresi tidak simetris seperti $3y - x$.',
      ],
      narasiPembahasan:
        'Dari persamaan kedua, dua x kurang y sama dengan delapan memberi y sama dengan dua x kurang delapan. Masukkan ke persamaan pertama tiga x tambah dua y sama dengan sembilan belas, diperoleh tujuh x sama dengan tiga puluh lima, maka x sama dengan lima dan y sama dengan dua. Sekarang kita cocokkan keempat ekspresi: satu, x tambah y sama dengan lima tambah dua yaitu tujuh, cocok dengan C. Dua, dua x kurang tiga y sama dengan sepuluh kurang enam yaitu empat, cocok dengan B. Tiga, empat x tambah lima y sama dengan dua puluh tambah sepuluh yaitu tiga puluh, cocok dengan F. Empat, tiga y kurang x sama dengan enam kurang lima yaitu satu, cocok dengan A.',
    },
  },
  {
    nomor: 32,
    bab: 'SPLDV',
    indikator: 'Menyelesaikan soal cerita SPLDV tentang harga barang dan kombinasi pembelian baru.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Sebuah koperasi sekolah menjual paket buku tulis ($b$) dan spidol papan tulis ($s$) dengan harga satuan tetap:\n• Paket I: $3$ buku tulis dan $2$ spidol seharga $\\text{Rp}41.000$.\n• Paket II: $2$ buku tulis dan $5$ spidol seharga $\\text{Rp}53.000$.',
    pertanyaan: 'Pasangkan setiap pertanyaan transaksi berikut (1–4) dengan nilai rupiah yang tepat (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Harga $1$ buku tulis' },
      { id: 'p2', label: '2', teks: 'Harga $1$ spidol' },
      { id: 'p3', label: '3', teks: 'Total harga $4$ buku tulis dan $3$ spidol' },
      { id: 'p4', label: '4', teks: 'Uang kembalian dari $\\text{Rp}100.000$ untuk membeli $5$ buku tulis dan $4$ spidol' },
    ],
    options: [
      { id: 'A', teks: '$\\text{Rp}7.000$' },
      { id: 'B', teks: '$\\text{Rp}9.000$' },
      { id: 'C', teks: '$\\text{Rp}27.000$' },
      { id: 'D', teks: '$\\text{Rp}55.000$' },
      { id: 'E', teks: '$\\text{Rp}57.000$' },
      { id: 'F', teks: '$\\text{Rp}73.000$' },
    ],
    kunciJawaban: {
      p1: 'B',
      p2: 'A',
      p3: 'E',
      p4: 'C',
    },
    pembahasan: {
      konsepDasar:
        'Pemodelan harga dua jenis barang ke dalam SPLDV menghasilkan harga satuan masing-masing barang yang selanjutnya digunakan untuk menghitung kombinasi pembelian dan uang kembalian.',
      landasanTeoretis:
        'Eliminasi salah satu variabel dilakukan dengan menyamakan koefisiennya menggunakan KPK koefisien.',
      diketahui: [
        'Persamaan (1): $3b + 2s = 41.000$',
        'Persamaan (2): $2b + 5s = 53.000$',
      ],
      ditanyakan: 'Harga $1$ buku, harga $1$ spidol, harga $4b + 3s$, dan kembalian dari $\\text{Rp}100.000$ untuk $5b + 4s$.',
      rumusUtama: '$$\\text{Kembalian} = \\text{Uang Bayar} - (5b + 4s)$$',
      penyelesaianSistematis: [
        'Samakan koefisien $b$: kalikan (1) dengan $2$ menjadi $6b + 4s = 82.000$, dan kalikan (2) dengan $3$ menjadi $6b + 15s = 159.000$.',
        'Kurangkan: $11s = 77.000 \\implies s = 7.000$.',
        'Substitusikan $s = 7.000$ ke (1): $3b + 14.000 = 41.000 \\implies 3b = 27.000 \\implies b = 9.000$.',
        'Hitung kombinasi pembelian $4b + 3s$ dan kembalian untuk $5b + 4s$.',
      ],
      substitusiPerhitungan: [
        '(1) Harga $1$ buku tulis $= \\text{Rp}9.000$ (Pasangan B)',
        '(2) Harga $1$ spidol $= \\text{Rp}7.000$ (Pasangan A)',
        '(3) $4(9.000) + 3(7.000) = 36.000 + 21.000 = \\text{Rp}57.000$ (Pasangan E)',
        '(4) Total belanja $5(9.000) + 4(7.000) = 45.000 + 28.000 = \\text{Rp}73.000$, sehingga kembalian $= 100.000 - 73.000 = \\text{Rp}27.000$ (Pasangan C)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{B}$, $2 \\rightarrow \\text{A}$, $3 \\rightarrow \\text{E}$, dan $4 \\rightarrow \\text{C}$.',
      quickReminder:
        'Pada butir (4), pengecoh $\\text{Rp}73.000$ adalah total belanjanya, bukan uang kembaliannya!',
      kesalahanUmum: [
        'Memilih $\\text{Rp}73.000$ pada butir 4 karena lupa mengurangkan total belanja dari $\\text{Rp}100.000$.',
      ],
      narasiPembahasan:
        'Kita samakan koefisien buku tulis b dengan mengalikan paket satu dengan dua menjadi enam b tambah empat s sama dengan delapan puluh dua ribu, dan paket dua dikali tiga menjadi enam b tambah lima belas s sama dengan seratus lima puluh sembilan ribu. Selisihnya memberi sebelas s sama dengan tujuh puluh tujuh ribu, sehingga harga satu spidol tujuh ribu rupiah, pasangan A. Harga satu buku tulis sembilan ribu rupiah, pasangan B. Empat buku tulis dan tiga spidol bernilai tiga puluh enam ribu tambah dua puluh satu ribu sama dengan lima puluh tujuh ribu rupiah, pasangan E. Untuk lima buku dan empat spidol totalnya tujuh puluh tiga ribu rupiah, sehingga kembalian dari seratus ribu rupiah adalah dua puluh tujuh ribu rupiah, pasangan C.',
    },
  },
  {
    nomor: 33,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung luas permukaan limas segi empat beraturan.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Sebuah mahkota pilar berbentuk limas segi empat beraturan $T.ABCD$ memiliki alas persegi bersisi $12\\text{ cm}$ dan tinggi tegak limas $8\\text{ cm}$.',
    diagram: {
      kind: 'square-pyramid',
      title: 'Limas Segi Empat Beraturan T.ABCD',
      baseSideLabel: 's = 12 cm',
      heightLabel: 't = 8 cm',
    },
    pertanyaan: 'Pasangkan setiap besaran pada limas (1–4) dengan hasil perhitungan yang benar (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Tinggi segitiga pada sisi tegak limas ($t_{\\Delta}$)' },
      { id: 'p2', label: '2', teks: 'Luas alas persegi $ABCD$' },
      { id: 'p3', label: '3', teks: 'Jumlah luas keempat sisi tegak' },
      { id: 'p4', label: '4', teks: 'Luas permukaan total limas' },
    ],
    options: [
      { id: 'A', teks: '$10\\text{ cm}$' },
      { id: 'B', teks: '$144\\text{ cm}^2$' },
      { id: 'C', teks: '$192\\text{ cm}^2$' },
      { id: 'D', teks: '$240\\text{ cm}^2$' },
      { id: 'E', teks: '$336\\text{ cm}^2$' },
      { id: 'F', teks: '$384\\text{ cm}^2$' },
    ],
    kunciJawaban: {
      p1: 'A',
      p2: 'B',
      p3: 'D',
      p4: 'F',
    },
    pembahasan: {
      konsepDasar:
        'Luas permukaan limas segi empat beraturan adalah jumlah luas alas persegi ditambah empat kali luas segitiga sama kaki sisi tegaknya.',
      landasanTeoretis:
        'Tinggi segitiga sisi tegak ($t_{\\Delta}$) dicari melalui segitiga siku-siku yang dibentuk oleh tinggi limas ($t$) dan setengah panjang sisi alas ($\\frac{1}{2}s$).',
      diketahui: ['Panjang sisi alas persegi $s = 12\\text{ cm}$.', 'Tinggi limas $t = 8\\text{ cm}$.'],
      ditanyakan: 'Nilai $t_{\\Delta}$, $L_{\\text{alas}}$, $L_{\\text{4 sisi tegak}}$, dan $L_{\\text{permukaan}}$.',
      rumusUtama: '$$t_{\\Delta} = \\sqrt{\\left(\\frac{s}{2}\\right)^2 + t^2}, \\qquad L_{\\text{permukaan}} = s^2 + 4 \\times \\left(\\frac{1}{2} \\cdot s \\cdot t_{\\Delta}\\right)$$',
      penyelesaianSistematis: [
        'Hitung setengah panjang sisi alas: $\\frac{12}{2} = 6\\text{ cm}$.',
        'Hitung tinggi segitiga sisi tegak $t_{\\Delta}$ dengan Pythagoras.',
        'Hitung luas alas persegi $s^2$.',
        'Hitung jumlah luas $4$ segitiga sisi tegak dan jumlahkan dengan luas alas.',
      ],
      substitusiPerhitungan: [
        '(1) $t_{\\Delta} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$ (Pasangan A)',
        '(2) $L_{\\text{alas}} = 12 \\times 12 = 144\\text{ cm}^2$ (Pasangan B)',
        '(3) $L_{\\text{sisi tegak}} = 4 \\times \\left(\\frac{1}{2} \\times 12 \\times 10\\right) = 4 \\times 60 = 240\\text{ cm}^2$ (Pasangan D)',
        '(4) $L_{\\text{permukaan}} = 144 + 240 = 384\\text{ cm}^2$ (Pasangan F)',
      ],
      kesimpulan: 'Pasangan yang benar adalah $1 \\rightarrow \\text{A}$, $2 \\rightarrow \\text{B}$, $3 \\rightarrow \\text{D}$, dan $4 \\rightarrow \\text{F}$.',
      quickReminder:
        'Jangan langsung memasukkan tinggi limas $t = 8\\text{ cm}$ ke rumus luas segitiga sisi tegak; cari dulu tinggi miring $t_{\\Delta}$ menggunakan $\\frac{1}{2}s$.',
      kesalahanUmum: [
        'Memakai $t = 8\\text{ cm}$ sebagai tinggi segitiga tegak sehingga mendapat $192\\text{ cm}^2$ dan total $336\\text{ cm}^2$.',
      ],
      narasiPembahasan:
        'Pertama kita cari tinggi segitiga sisi tegak memakai setengah panjang sisi alas yaitu enam sentimeter dan tinggi limas delapan sentimeter. Akar enam kuadrat tambah delapan kuadrat adalah sepuluh sentimeter, cocok dengan A. Luas alas persegi dua belas kali dua belas adalah seratus empat puluh empat sentimeter persegi, cocok dengan B. Luas empat sisi tegaknya adalah empat kali setengah kali dua belas kali sepuluh sama dengan dua ratus empat puluh sentimeter persegi, cocok dengan D. Jadi luas permukaan totalnya seratus empat puluh empat tambah dua ratus empat puluh sama dengan tiga ratus delapan puluh empat sentimeter persegi, cocok dengan F.',
    },
  },
  {
    nomor: 34,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung volume prisma tegak beralas trapesium.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Sebuah saluran irigasi pracetak berbentuk prisma tegak dengan alas trapesium sama kaki. Sisi-sisi sejajar trapesium berukuran $10\\text{ cm}$ dan $18\\text{ cm}$, panjang masing-masing kaki miringnya $5\\text{ cm}$, serta tinggi prisma adalah $12\\text{ cm}$.',
    diagram: {
      kind: 'trapezoid-prism',
      title: 'Prisma Tegak Beralas Trapesium Sama Kaki',
      topBaseLabel: '10 cm',
      bottomBaseLabel: '18 cm',
      legLabel: '5 cm',
      prismHeightLabel: '12 cm',
    },
    pertanyaan: 'Pasangkan setiap besaran prisma trapesium (1–4) dengan nilainya (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Tinggi trapesium sama kaki pada alas' },
      { id: 'p2', label: '2', teks: 'Luas alas trapesium' },
      { id: 'p3', label: '3', teks: 'Luas seluruh sisi tegak (selimut) prisma' },
      { id: 'p4', label: '4', teks: 'Volume prisma tegak tersebut' },
    ],
    options: [
      { id: 'A', teks: '$3\\text{ cm}$' },
      { id: 'B', teks: '$42\\text{ cm}^2$' },
      { id: 'C', teks: '$70\\text{ cm}^2$' },
      { id: 'D', teks: '$456\\text{ cm}^2$' },
      { id: 'E', teks: '$504\\text{ cm}^3$' },
      { id: 'F', teks: '$840\\text{ cm}^3$' },
    ],
    kunciJawaban: {
      p1: 'A',
      p2: 'B',
      p3: 'D',
      p4: 'E',
    },
    pembahasan: {
      konsepDasar:
        'Pada trapesium sama kaki dengan sisi sejajar $a, b$ ($b > a$) dan sisi miring $m$, tinggi trapesium ditemukan dengan membentuk segitiga siku-siku pada kedua ujung alas yang memiliki alas $\\frac{b - a}{2}$.',
      landasanTeoretis:
        'Luas seluruh sisi tegak prisma sama dengan keliling alas dikali tinggi prisma, sedangkan volume prisma sama dengan luas alas dikali tinggi prisma.',
      diketahui: [
        'Sisi sejajar alas: $a = 10\\text{ cm}$, $b = 18\\text{ cm}$.',
        'Sisi kaki miring: $m = 5\\text{ cm}$.',
        'Tinggi prisma: $t_p = 12\\text{ cm}$.',
      ],
      ditanyakan: 'Tinggi trapesium, luas alas, luas selimut prisma, dan volume prisma.',
      rumusUtama: '$$L_{\\text{trap}} = \\frac{a + b}{2} \\times t_{\\text{trap}}, \\qquad V = L_{\\text{alas}} \\times t_p$$',
      penyelesaianSistematis: [
        'Hitung proyeksi mendatar kaki miring: $\\frac{18 - 10}{2} = 4\\text{ cm}$.',
        'Hitung tinggi trapesium dengan Pythagoras: $t_{\\text{trap}} = \\sqrt{5^2 - 4^2} = 3\\text{ cm}$.',
        'Hitung luas alas trapesium dan keliling alas trapesium ($10 + 18 + 5 + 5 = 38\\text{ cm}$).',
        'Hitung luas sisi tegak ($K_{\\text{alas}} \\times t_p$) dan volume prisma ($L_{\\text{alas}} \\times t_p$).',
      ],
      substitusiPerhitungan: [
        '(1) $t_{\\text{trap}} = \\sqrt{5^2 - 4^2} = \\sqrt{25 - 16} = 3\\text{ cm}$ (Pasangan A)',
        '(2) $L_{\\text{alas}} = \\frac{10 + 18}{2} \\times 3 = 14 \\times 3 = 42\\text{ cm}^2$ (Pasangan B)',
        '(3) $L_{\\text{tegak}} = (10 + 18 + 5 + 5) \\times 12 = 38 \\times 12 = 456\\text{ cm}^2$ (Pasangan D)',
        '(4) $V = 42 \\times 12 = 504\\text{ cm}^3$ (Pasangan E)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{A}$, $2 \\rightarrow \\text{B}$, $3 \\rightarrow \\text{D}$, dan $4 \\rightarrow \\text{E}$.',
      quickReminder:
        'Panjang sisi miring trapesium ($5\\text{ cm}$) bukan tinggi trapesium! Gunakan setengah selisih sisi sejajar untuk mencari tinggi tegak lurusnya.',
      kesalahanUmum: [
        'Menggunakan sisi miring $5\\text{ cm}$ sebagai tinggi trapesium sehingga memperoleh luas $70\\text{ cm}^2$ dan volume $840\\text{ cm}^3$.',
      ],
      narasiPembahasan:
        'Selisih sisi sejajar trapesium adalah delapan belas dikurangi sepuluh yaitu delapan sentimeter, sehingga tiap bagian di kiri dan kanan berukuran empat sentimeter. Dengan sisi miring lima sentimeter, tinggi trapesiumnya adalah akar lima kuadrat kurang empat kuadrat yaitu tiga sentimeter, cocok dengan A. Luas alas trapesiumnya setengah kali jumlah sepuluh tambah delapan belas dikali tiga, hasilnya empat puluh dua sentimeter persegi, cocok dengan B. Keliling alas trapesium adalah sepuluh tambah delapan belas tambah lima tambah lima sama dengan tiga puluh delapan sentimeter, dikalikan tinggi prisma dua belas menghasilkan luas selimut empat ratus lima puluh enam sentimeter persegi, cocok dengan D. Terakhir, volume prisma adalah empat puluh dua kali dua belas sama dengan lima ratus empat sentimeter kubik, cocok dengan E.',
    },
  },
  {
    nomor: 35,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung luas selimut kerucut berdasarkan diameter dan garis pelukis.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Sebuah topi kerucut pesta berbahan karton tebal dirancang dengan diameter alas $d = 28\\text{ cm}$ dan panjang garis pelukis $s = 50\\text{ cm}$ ($\\pi = \\frac{22}{7}$).',
    diagram: {
      kind: 'cone-measure',
      title: 'Kerucut dengan Diameter d = 28 cm dan Garis Pelukis s = 50 cm',
      diameterLabel: 'd = 28 cm',
      slantLabel: 's = 50 cm',
    },
    pertanyaan: 'Pasangkan setiap besaran kerucut (1–4) dengan nilai yang tepat (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Panjang jari-jari alas kerucut ($r$)' },
      { id: 'p2', label: '2', teks: 'Tinggi tegak kerucut ($t$)' },
      { id: 'p3', label: '3', teks: 'Luas selimut kerucut' },
      { id: 'p4', label: '4', teks: 'Luas permukaan kerucut jika alasnya ditutup' },
    ],
    options: [
      { id: 'A', teks: '$14\\text{ cm}$' },
      { id: 'B', teks: '$48\\text{ cm}$' },
      { id: 'C', teks: '$2.112\\text{ cm}^2$' },
      { id: 'D', teks: '$2.200\\text{ cm}^2$' },
      { id: 'E', teks: '$2.816\\text{ cm}^2$' },
      { id: 'F', teks: '$4.400\\text{ cm}^2$' },
    ],
    kunciJawaban: {
      p1: 'A',
      p2: 'B',
      p3: 'D',
      p4: 'E',
    },
    pembahasan: {
      konsepDasar:
        'Pada kerucut, hubungan antara jari-jari ($r$), tinggi tegak ($t$), dan garis pelukis ($s$) mengikuti teorema Pythagoras $s^2 = r^2 + t^2$. Luas selimut adalah $\\pi r s$.',
      landasanTeoretis:
        'Jika alas kerucut ditutup, luas permukaan totalnya menjadi penjumlahan luas alas lingkaran $\\pi r^2$ dan luas selimut $\\pi r s$.',
      diketahui: ['Diameter $d = 28\\text{ cm}$.', 'Garis pelukis $s = 50\\text{ cm}$.', '$\\pi = \\frac{22}{7}$.'],
      ditanyakan: 'Nilai $r$, $t$, $L_{\\text{selimut}}$, dan $L_{\\text{permukaan tertutup}}$.',
      rumusUtama: '$$t = \\sqrt{s^2 - r^2}, \\qquad L_{\\text{selimut}} = \\pi r s, \\qquad L_{\\text{permukaan}} = \\pi r(r + s)$$',
      penyelesaianSistematis: [
        'Hitung jari-jari $r = \\frac{28}{2} = 14\\text{ cm}$.',
        'Hitung tinggi kerucut $t = \\sqrt{50^2 - 14^2} = 48\\text{ cm}$.',
        'Hitung luas selimut $\\pi r s$.',
        'Hitung luas alas $\\pi r^2 = \\frac{22}{7} \\times 14 \\times 14 = 616\\text{ cm}^2$, lalu jumlahkan dengan luas selimut.',
      ],
      substitusiPerhitungan: [
        '(1) $r = \\frac{28}{2} = 14\\text{ cm}$ (Pasangan A)',
        '(2) $t = \\sqrt{50^2 - 14^2} = \\sqrt{2500 - 196} = \\sqrt{2304} = 48\\text{ cm}$ (Pasangan B)',
        '(3) $L_{\\text{selimut}} = \\frac{22}{7} \\times 14 \\times 50 = 44 \\times 50 = 2.200\\text{ cm}^2$ (Pasangan D)',
        '(4) $L_{\\text{permukaan}} = \\frac{22}{7} \\times 14 \\times (14 + 50) = 44 \\times 64 = 2.816\\text{ cm}^2$ (Pasangan E)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{A}$, $2 \\rightarrow \\text{B}$, $3 \\rightarrow \\text{D}$, dan $4 \\rightarrow \\text{E}$.',
      quickReminder:
        'Tripel Pythagoras $(7, 24, 25)$ jika dikali dua menghasilkan $(14, 48, 50)$ yang sangat mempercepat perhitungan!',
      kesalahanUmum: [
        'Menggunakan diameter $28$ sebagai $r$ sehingga mendapat $4.400\\text{ cm}^2$.',
        'Memakai $t = 48$ ke dalam rumus $\\pi r t$ sehingga mendapat $2.112\\text{ cm}^2$.',
      ],
      narasiPembahasan:
        'Diameter dua puluh delapan sentimeter menghasilkan jari-jari empat belas sentimeter, cocok dengan A. Dengan garis pelukis lima puluh, tinggi kerucut adalah akar lima puluh kuadrat kurang empat belas kuadrat yaitu empat puluh delapan sentimeter, cocok dengan B. Luas selimutnya dua puluh dua per tujuh kali empat belas kali lima puluh sama dengan dua ribu dua ratus sentimeter persegi, cocok dengan D. Jika alasnya ditutup, tambahkan luas alas enam ratus enam belas sehingga luas permukaannya menjadi dua ribu delapan ratus enam belas sentimeter persegi, cocok dengan E.',
    },
  },
  {
    nomor: 36,
    bab: 'Bangun Ruang',
    indikator: 'Menghitung luas permukaan tabung tertutup dalam bentuk koefisien π.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Sebuah kaleng silinder tertutup (beralas dan bertutup rapat) terbuat dari pelat aluminium dengan diameter alas $d = 12\\text{ cm}$ dan tinggi tabung $t = 15\\text{ cm}$. Nyatakan seluruh hasil ukuran dalam bentuk koefisien $\\pi$.',
    diagram: {
      kind: 'cylinder-closed',
      title: 'Tabung Tertutup (d = 12 cm, t = 15 cm)',
      diameterLabel: 'd = 12 cm',
      heightLabel: 't = 15 cm',
    },
    pertanyaan: 'Pasangkan setiap besaran tabung (1–4) dengan nilai dalam koefisien $\\pi$ (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Luas salah satu tutup lingkaran' },
      { id: 'p2', label: '2', teks: 'Luas selimut tabung' },
      { id: 'p3', label: '3', teks: 'Luas permukaan tabung tertutup' },
      { id: 'p4', label: '4', teks: 'Volume tabung' },
    ],
    options: [
      { id: 'A', teks: '$36\\pi\\text{ cm}^2$' },
      { id: 'B', teks: '$180\\pi\\text{ cm}^2$' },
      { id: 'C', teks: '$216\\pi\\text{ cm}^2$' },
      { id: 'D', teks: '$252\\pi\\text{ cm}^2$' },
      { id: 'E', teks: '$360\\pi\\text{ cm}^2$' },
      { id: 'F', teks: '$540\\pi\\text{ cm}^3$' },
    ],
    kunciJawaban: {
      p1: 'A',
      p2: 'B',
      p3: 'D',
      p4: 'F',
    },
    pembahasan: {
      konsepDasar:
        'Tabung tertutup memiliki $2$ buah sisi lingkaran (alas dan tutup) serta $1$ sisi selimut yang jika dibuka membentuk persegi panjang berukuran $2\\pi r \\times t$.',
      landasanTeoretis:
        'Dalam penyajian koefisien $\\pi$, simbol $\\pi$ tidak diganti angka $3{,}14$ atau $\\frac{22}{7}$, melainkan dipertahankan sebagai konstanta eksak.',
      diketahui: ['Diameter $d = 12\\text{ cm} \\implies r = 6\\text{ cm}$.', 'Tinggi tabung $t = 15\\text{ cm}$.'],
      ditanyakan: 'Luas satu lingkaran, luas selimut, luas permukaan tertutup, dan volume dalam $\\pi$.',
      rumusUtama: '$$L_{\\text{selimut}} = 2\\pi r t, \\qquad L_{\\text{permukaan}} = 2\\pi r(r + t), \\qquad V = \\pi r^2 t$$',
      penyelesaianSistematis: [
        'Tentukan jari-jari $r = \\frac{12}{2} = 6\\text{ cm}$.',
        'Hitung luas satu lingkaran: $\\pi r^2 = 36\\pi\\text{ cm}^2$.',
        'Hitung luas selimut: $2\\pi (6)(15) = 180\\pi\\text{ cm}^2$.',
        'Hitung luas permukaan tertutup: $2(36\\pi) + 180\\pi = 252\\pi\\text{ cm}^2$.',
        'Hitung volume: $\\pi (6)^2 (15) = 540\\pi\\text{ cm}^3$.',
      ],
      substitusiPerhitungan: [
        '(1) $L_{\\text{lingkaran}} = \\pi \\cdot 6^2 = 36\\pi\\text{ cm}^2$ (Pasangan A)',
        '(2) $L_{\\text{selimut}} = 2\\pi \\cdot 6 \\cdot 15 = 180\\pi\\text{ cm}^2$ (Pasangan B)',
        '(3) $L_{\\text{permukaan}} = 2\\pi \\cdot 6(6 + 15) = 12\\pi \\cdot 21 = 252\\pi\\text{ cm}^2$ (Pasangan D)',
        '(4) $V = \\pi \\cdot 36 \\cdot 15 = 540\\pi\\text{ cm}^3$ (Pasangan F)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{A}$, $2 \\rightarrow \\text{B}$, $3 \\rightarrow \\text{D}$, dan $4 \\rightarrow \\text{F}$.',
      quickReminder:
        'Tabung tertutup memiliki DUA lingkaran (alas dan tutup), sehingga luas permukaannya adalah $2\\pi r^2 + 2\\pi r t$, bukan $\\pi r^2 + 2\\pi r t$.',
      kesalahanUmum: [
        'Hanya menambahkan satu luas lingkaran ($36\\pi + 180\\pi = 216\\pi\\text{ cm}^2$) pada tabung tertutup.',
        'Memakai $d = 12$ sebagai jari-jari pada selimut sehingga mendapat $360\\pi$.',
      ],
      narasiPembahasan:
        'Diameter dua belas sentimeter berarti jari-jarinya enam sentimeter. Luas satu tutup lingkaran adalah pi kali enam kuadrat yaitu tiga puluh enam pi, cocok dengan A. Luas selimutnya dua pi kali enam kali lima belas yaitu seratus delapan puluh pi, cocok dengan B. Untuk luas permukaan tabung tertutup, jumlahkan dua lingkaran dan satu selimut: tujuh puluh dua pi ditambah seratus delapan puluh pi sama dengan dua ratus lima puluh dua pi, cocok dengan D. Sedangkan volumenya adalah tiga puluh enam pi kali lima belas sama dengan lima ratus empat puluh pi sentimeter kubik, cocok dengan F.',
    },
  },
  {
    nomor: 37,
    bab: 'Transformasi Geometri',
    indikator: 'Menyelesaikan komposisi refleksi terhadap garis x = h dilanjutkan translasi.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Setiap titik pada bidang koordinat mula-mula dicerminkan terhadap garis vertikal $x = 2$, kemudian dilanjutkan dengan translasi $T = \\begin{pmatrix} -3 \\\\ 5 \\end{pmatrix}$.',
    pertanyaan: 'Pasangkan setiap titik asal (1–4) dengan bayangan akhirnya (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Titik $A(4, -2)$' },
      { id: 'p2', label: '2', teks: 'Titik $B(-3, 1)$' },
      { id: 'p3', label: '3', teks: 'Titik $C(0, -5)$' },
      { id: 'p4', label: '4', teks: 'Titik $D(6, 3)$' },
    ],
    options: [
      { id: 'A', teks: '$(-5, 8)$' },
      { id: 'B', teks: '$(-3, 3)$' },
      { id: 'C', teks: '$(-1, 6)$' },
      { id: 'D', teks: '$(1, 0)$' },
      { id: 'E', teks: '$(3, 3)$' },
      { id: 'F', teks: '$(4, 6)$' },
    ],
    kunciJawaban: {
      p1: 'B',
      p2: 'F',
      p3: 'D',
      p4: 'A',
    },
    pembahasan: {
      konsepDasar:
        'Komposisi transformasi dikerjakan berurutan dari transformasi pertama (refleksi terhadap $x = 2$) menghasilkan bayangan antara $(x\', y\')$, lalu dilanjutkan transformasi kedua (translasi $T$).',
      landasanTeoretis:
        'Aturan gabungan: $(x, y) \\xrightarrow{x = 2} (2(2) - x,\\; y) = (4 - x,\\; y) \\xrightarrow{T(-3, 5)} (4 - x - 3,\\; y + 5) = (1 - x,\\; y + 5)$.',
      diketahui: ['Refleksi terhadap $x = 2$.', 'Translasi $T = \\begin{pmatrix} -3 \\\\ 5 \\end{pmatrix}$.'],
      ditanyakan: 'Koordinat bayangan akhir dari $A, B, C,$ dan $D$.',
      rumusUtama: '$$(x, y) \\rightarrow (1 - x,\\; y + 5)$$',
      penyelesaianSistematis: [
        'Turunkan rumus pemetaan komposisi: $x\'\' = (2 \\cdot 2 - x) + (-3) = 1 - x$, dan $y\'\' = y + 5$.',
        'Terapkan rumus tersebut pada masing-masing titik $A, B, C, D$.',
      ],
      substitusiPerhitungan: [
        '(1) $A(4, -2) \\rightarrow (1 - 4,\\; -2 + 5) = (-3, 3)$ (Pasangan B)',
        '(2) $B(-3, 1) \\rightarrow (1 - (-3),\\; 1 + 5) = (4, 6)$ (Pasangan F)',
        '(3) $C(0, -5) \\rightarrow (1 - 0,\\; -5 + 5) = (1, 0)$ (Pasangan D)',
        '(4) $D(6, 3) \\rightarrow (1 - 6,\\; 3 + 5) = (-5, 8)$ (Pasangan A)',
      ],
      kesimpulan: 'Pasangan yang benar adalah $1 \\rightarrow \\text{B}$, $2 \\rightarrow \\text{F}$, $3 \\rightarrow \\text{D}$, dan $4 \\rightarrow \\text{A}$.',
      quickReminder:
        'Menyusun rumus komposisi $(x\'\', y\'\')$ di awal sangat mempercepat perhitungan ketika harus menguji banyak titik sekaligus.',
      kesalahanUmum: [
        'Mengerjakan translasi lebih dulu baru refleksi, yang hasilnya berbeda: $(2(2)-(x-3),\\; y+5) = (7-x,\\; y+5)$.',
      ],
      narasiPembahasan:
        'Mari kita susun rumus komposisinya terlebih dahulu. Refleksi terhadap garis x sama dengan dua mengubah x koma y menjadi empat kurang x koma y. Dilanjutkan translasi negatif tiga dan lima, menghasilkan empat kurang x kurang tiga koma y tambah lima, atau disederhanakan menjadi satu kurang x koma y tambah lima. Untuk A empat koma negatif dua menjadi negatif tiga koma tiga, cocok dengan B. Untuk B negatif tiga koma satu menjadi empat koma enam, cocok dengan F. Untuk C nol koma negatif lima menjadi satu koma nol, cocok dengan D. Untuk D enam koma tiga menjadi negatif lima koma delapan, cocok dengan A.',
    },
  },
  {
    nomor: 38,
    bab: 'Transformasi Geometri',
    indikator: 'Menyelesaikan komposisi rotasi 90° berlawanan arah jarum jam kemudian refleksi terhadap y = -x.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Setiap titik pada bidang koordinat dirotasikan sejauh $90^\\circ$ berlawanan arah jarum jam dengan pusat $O(0,0)$, kemudian hasilnya dicerminkan terhadap garis $y = -x$.',
    pertanyaan: 'Pasangkan setiap titik awal (1–4) dengan koordinat bayangan akhirnya (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Titik $P(3, 5)$' },
      { id: 'p2', label: '2', teks: 'Titik $Q(-4, 2)$' },
      { id: 'p3', label: '3', teks: 'Titik $R(6, -1)$' },
      { id: 'p4', label: '4', teks: 'Titik $S(-2, -7)$' },
    ],
    options: [
      { id: 'A', teks: '$(-6, -1)$' },
      { id: 'B', teks: '$(-3, 5)$' },
      { id: 'C', teks: '$(2, -7)$' },
      { id: 'D', teks: '$(3, -5)$' },
      { id: 'E', teks: '$(4, 2)$' },
      { id: 'F', teks: '$(5, -3)$' },
    ],
    kunciJawaban: {
      p1: 'B',
      p2: 'E',
      p3: 'A',
      p4: 'C',
    },
    pembahasan: {
      konsepDasar:
        'Rotasi $+90^\\circ$ (berlawanan arah jarum jam) terhadap $O(0,0)$ memetakan $(x, y) \\rightarrow (-y, x)$. Refleksi terhadap garis $y = -x$ memetakan $(u, v) \\rightarrow (-v, -u)$.',
      landasanTeoretis:
        'Komposisi berurutan kedua transformasi tersebut menghasilkan pemetaan tunggal: $(x, y) \\rightarrow (-y, x) \\rightarrow (-x, y)$, yang ternyata setara dengan pencerminan terhadap sumbu-$Y$!',
      diketahui: [
        'Transformasi 1: Rotasi $[O(0,0), +90^\\circ]$.',
        'Transformasi 2: Refleksi terhadap garis $y = -x$.',
      ],
      ditanyakan: 'Bayangan akhir titik $P, Q, R,$ dan $S$.',
      rumusUtama: '$$(x, y) \\xrightarrow{R_{+90^\\circ}} (-y, x) \\xrightarrow{M_{y=-x}} (-x, y)$$',
      penyelesaianSistematis: [
        'Lakukan rotasi $+90^\\circ$ terhadap $O$: $(x, y) \\rightarrow (u, v) = (-y, x)$.',
        'Lanjutkan dengan refleksi terhadap $y = -x$: $(u, v) \\rightarrow (-v, -u) = (-x, -(-y)) = (-x, y)$.',
        'Hitung bayangan masing-masing titik $P, Q, R, S$.',
      ],
      substitusiPerhitungan: [
        '(1) $P(3, 5) \\rightarrow (-5, 3) \\rightarrow (-3, 5)$ (Pasangan B)',
        '(2) $Q(-4, 2) \\rightarrow (-2, -4) \\rightarrow (4, 2)$ (Pasangan E)',
        '(3) $R(6, -1) \\rightarrow (1, 6) \\rightarrow (-6, -1)$ (Pasangan A)',
        '(4) $S(-2, -7) \\rightarrow (7, -2) \\rightarrow (2, -7)$ (Pasangan C)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{B}$, $2 \\rightarrow \\text{E}$, $3 \\rightarrow \\text{A}$, dan $4 \\rightarrow \\text{C}$.',
      quickReminder:
        'Pada refleksi $y = -x$, posisi koordinat ditukar sekaligus kedua tandanya dibalik: $(u, v) \\rightarrow (-v, -u)$.',
      kesalahanUmum: [
        'Menggunakan rotasi searah jarum jam $(y, -x)$ alih-alih $(-y, x)$.',
        'Lupa menukar kembali komponen saat mencerminkan terhadap $y = -x$.',
      ],
      narasiPembahasan:
        'Rotasi sembilan puluh derajat berlawanan arah jarum jam memetakan x koma y menjadi negatif y koma x. Kemudian pencerminan terhadap y sama dengan negatif x membalik posisi dan tanda menjadi negatif x koma y. Jadi gabungan kedua transformasi ini ternyata menyederhanakan setiap titik menjadi negatif x koma y. Mari kita cek: P tiga koma lima menjadi negatif tiga koma lima, cocok dengan B. Q negatif empat koma dua menjadi empat koma dua, cocok dengan E. R enam koma negatif satu menjadi negatif enam koma negatif satu, cocok dengan A. S negatif dua koma negatif tujuh menjadi dua koma negatif tujuh, cocok dengan C.',
    },
  },
  {
    nomor: 39,
    bab: 'Transformasi Geometri',
    indikator: 'Menyelesaikan komposisi pencerminan terhadap sumbu-X dilanjutkan sumbu-Y.',
    bentukSoal: 'matching',
    stimulusTeks:
      'Suatu objek desain pada bidang Kartesius dicerminkan terhadap sumbu-$X$, lalu hasilnya dicerminkan lagi terhadap sumbu-$Y$.',
    pertanyaan: 'Pasangkan setiap butir pertanyaan berikut (1–4) dengan jawaban yang tepat (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Bayangan akhir titik $K(5, -4)$' },
      { id: 'p2', label: '2', teks: 'Bayangan akhir titik $L(-7, 3)$' },
      { id: 'p3', label: '3', teks: 'Bayangan akhir titik $M(-2, -6)$' },
      { id: 'p4', label: '4', teks: 'Transformasi tunggal yang ekuivalen dengan komposisi tersebut' },
    ],
    options: [
      { id: 'A', teks: '$(-5, -4)$' },
      { id: 'B', teks: '$(-5, 4)$' },
      { id: 'C', teks: '$(2, 6)$' },
      { id: 'D', teks: '$(7, -3)$' },
      { id: 'E', teks: 'Refleksi terhadap garis $y = x$' },
      { id: 'F', teks: 'Rotasi $180^\\circ$ berpusat di $O(0,0)$' },
    ],
    kunciJawaban: {
      p1: 'B',
      p2: 'D',
      p3: 'C',
      p4: 'F',
    },
    pembahasan: {
      konsepDasar:
        'Pencerminan terhadap sumbu-$X$ mengubah tanda ordinat $(x, y) \\rightarrow (x, -y)$, sedangkan pencerminan terhadap sumbu-$Y$ mengubah tanda absis $(x, y) \\rightarrow (-x, y)$.',
      landasanTeoretis:
        'Karena kedua sumbu cermin berpotongan tegak lurus di $O(0,0)$ membentuk sudut $90^\\circ$, komposisi pencerminan keduanya setara dengan rotasi sejauh $2 \\times 90^\\circ = 180^\\circ$ berpusat di titik potong $O(0,0)$, yaitu $(x, y) \\rightarrow (-x, -y)$.',
      diketahui: ['Transformasi 1: Refleksi sumbu-$X$.', 'Transformasi 2: Refleksi sumbu-$Y$.'],
      ditanyakan: 'Bayangan $K, L, M$ dan transformasi tunggal yang ekuivalen.',
      rumusUtama: '$$(x, y) \\xrightarrow{M_x} (x, -y) \\xrightarrow{M_y} (-x, -y)$$',
      penyelesaianSistematis: [
        'Terapkan aturan komposisi $(x, y) \\rightarrow (-x, -y)$ pada titik $K, L, M$.',
        'Bandingkan aturan $(-x, -y)$ dengan daftar transformasi dasar: hasil $(-x, -y)$ merupakan definisi rotasi $180^\\circ$ pusat $O(0,0)$.',
      ],
      substitusiPerhitungan: [
        '(1) $K(5, -4) \\rightarrow (5, 4) \\rightarrow (-5, 4)$ (Pasangan B)',
        '(2) $L(-7, 3) \\rightarrow (-7, -3) \\rightarrow (7, -3)$ (Pasangan D)',
        '(3) $M(-2, -6) \\rightarrow (-2, 6) \\rightarrow (2, 6)$ (Pasangan C)',
        '(4) $(x, y) \\rightarrow (-x, -y)$ ekuivalen dengan Rotasi $180^\\circ$ berpusat di $O(0,0)$ (Pasangan F)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{B}$, $2 \\rightarrow \\text{D}$, $3 \\rightarrow \\text{C}$, dan $4 \\rightarrow \\text{F}$.',
      quickReminder:
        'Komposisi dua refleksi terhadap dua garis tegak lurus selalu menghasilkan rotasi $180^\\circ$ terhadap titik potong kedua garis.',
      kesalahanUmum: [
        'Hanya melakukan satu kali pencerminan (misalnya sumbu-$Y$ saja sehingga $K(5, -4)$ menjadi $(-5, -4)$).',
      ],
      narasiPembahasan:
        'Pencerminan terhadap sumbu X mengubah tanda y, lalu pencerminan terhadap sumbu Y mengubah tanda x. Jadi secara keseluruhan kedua tanda x dan y dibalik menjadi negatif x koma negatif y. Ini persis sama dengan rotasi seratus delapan puluh derajat dengan pusat O nol koma nol. Maka titik K lima koma negatif empat menjadi negatif lima koma empat, cocok dengan B. Titik L negatif tujuh koma tiga menjadi tujuh koma negatif tiga, cocok dengan D. Titik M negatif dua koma negatif enam menjadi dua koma enam, cocok dengan C. Dan transformasi tunggal yang setara adalah rotasi seratus delapan puluh derajat pusat O, cocok dengan F.',
    },
  },
  {
    nomor: 40,
    bab: 'Transformasi Geometri',
    indikator: 'Menentukan koordinat asal dari bayangan dilatasi berpusat P(a,b).',
    bentukSoal: 'matching',
    stimulusTeks:
      'Suatu objek mengalami dilatasi dengan pusat $P(3, -2)$ dan faktor skala $k = 2$, sehingga menghasilkan bayangan titik sudut berturut-turut $A\'(7, 4)$, $B\'(-1, 6)$, $C\'(9, -6)$, dan $D\'(-5, -2)$.',
    pertanyaan: 'Pasangkan setiap titik bayangan (1–4) dengan koordinat titik asal semula (A–F).',
    prompts: [
      { id: 'p1', label: '1', teks: 'Koordinat asal $A$ dari bayangan $A\'(7, 4)$' },
      { id: 'p2', label: '2', teks: 'Koordinat asal $B$ dari bayangan $B\'(-1, 6)$' },
      { id: 'p3', label: '3', teks: 'Koordinat asal $C$ dari bayangan $C\'(9, -6)$' },
      { id: 'p4', label: '4', teks: 'Koordinat asal $D$ dari bayangan $D\'(-5, -2)$' },
    ],
    options: [
      { id: 'A', teks: '$(-1, -2)$' },
      { id: 'B', teks: '$(1, 2)$' },
      { id: 'C', teks: '$(3, -2)$' },
      { id: 'D', teks: '$(5, 1)$' },
      { id: 'E', teks: '$(6, -4)$' },
      { id: 'F', teks: '$(11, 10)$' },
    ],
    kunciJawaban: {
      p1: 'D',
      p2: 'B',
      p3: 'E',
      p4: 'A',
    },
    pembahasan: {
      konsepDasar:
        'Mencari koordinat asal $(x, y)$ dari bayangan $(x\', y\')$ hasil dilatasi $[P(a, b), k]$ dilakukan dengan membalik persamaan dilatasi menjadi $x = a + \\frac{x\' - a}{k}$ dan $y = b + \\frac{y\' - b}{k}$.',
      landasanTeoretis:
        'Karena $x\' - a = k(x - a)$, jarak antara bayangan dan pusat $P$ tepat $k$ kali jarak antara titik asal dan pusat $P$.',
      diketahui: ['Pusat dilatasi $P(3, -2)$ ($a = 3, b = -2$).', 'Faktor skala $k = 2$.'],
      ditanyakan: 'Koordinat asal $A, B, C,$ dan $D$.',
      rumusUtama: '$$x = 3 + \\frac{x\' - 3}{2}, \\qquad y = -2 + \\frac{y\' - (-2)}{2} = -2 + \\frac{y\' + 2}{2}$$',
      penyelesaianSistematis: [
        'Selesaikan rumus kebalikan dilatasi untuk $(x, y)$ dari $(x\', y\')$.',
        'Untuk $A\'(7, 4)$: $x = 3 + \\frac{7 - 3}{2}$ dan $y = -2 + \\frac{4 + 2}{2}$.',
        'Ulangi langkah yang sama untuk $B\'(-1, 6)$, $C\'(9, -6)$, dan $D\'(-5, -2)$, lalu uji dengan dilatasi maju $k = 2$.',
      ],
      substitusiPerhitungan: [
        '(1) $A\'(7, 4) \\rightarrow x = 3 + \\frac{4}{2} = 5,\\; y = -2 + \\frac{6}{2} = 1 \\implies A(5, 1)$ (Pasangan D)',
        '(2) $B\'(-1, 6) \\rightarrow x = 3 + \\frac{-4}{2} = 1,\\; y = -2 + \\frac{8}{2} = 2 \\implies B(1, 2)$ (Pasangan B)',
        '(3) $C\'(9, -6) \\rightarrow x = 3 + \\frac{6}{2} = 6,\\; y = -2 + \\frac{-4}{2} = -4 \\implies C(6, -4)$ (Pasangan E)',
        '(4) $D\'(-5, -2) \\rightarrow x = 3 + \\frac{-8}{2} = -1,\\; y = -2 + \\frac{0}{2} = -2 \\implies D(-1, -2)$ (Pasangan A)',
      ],
      kesimpulan: 'Pasangan yang tepat adalah $1 \\rightarrow \\text{D}$, $2 \\rightarrow \\text{B}$, $3 \\rightarrow \\text{E}$, dan $4 \\rightarrow \\text{A}$.',
      quickReminder:
        'Cara cepat mengecek jawaban: pastikan titik asal berada tepat di tengah-tengah antara pusat $P$ dan titik bayangan ketika $k = 2$.',
      kesalahanUmum: [
        'Salah arah dengan mendilatasikan maju titik $(7, 4)$ dengan $k = 2$ sehingga mendapat $(11, 10)$.',
        'Lupa bahwa $y\' - (-2)$ menjadi $y\' + 2$.',
      ],
      narasiPembahasan:
        'Karena faktor skala k sama dengan dua, artinya titik asal tepat berada di tengah antara pusat P tiga koma negatif dua dan titik bayangannya. Jadi untuk mencari titik asal, kita cukup mencari titik tengah antara P dan bayangan, yaitu tiga tambah x aksen dibagi dua, dan negatif dua tambah y aksen dibagi dua. Untuk A aksen tujuh koma empat: tiga tambah tujuh bagi dua adalah lima, dan negatif dua tambah empat bagi dua adalah satu, sehingga A lima koma satu, cocok dengan D. Untuk B aksen negatif satu koma enam: tiga kurang satu bagi dua adalah satu, dan negatif dua tambah enam bagi dua adalah dua, sehingga B satu koma dua, cocok dengan B. Untuk C aksen sembilan koma negatif enam: tiga tambah sembilan bagi dua adalah enam, dan negatif dua kurang enam bagi dua adalah negatif empat, sehingga C enam koma negatif empat, cocok dengan E. Untuk D aksen negatif lima koma negatif dua: tiga kurang lima bagi dua adalah negatif satu, dan negatif dua kurang dua bagi dua adalah negatif dua, sehingga D negatif satu koma negatif dua, cocok dengan A.',
    },
  },
];
