var tanya = true;
while (tanya) {
    // 1. Menangkap pilihan player
    var p = prompt('Pilih: gajah, semut, atau orang');

    // 2. Menangkap pilihan komputer menggunakan bilangan random
    var comp = Math.random();

    if (comp < 0.34) {
        comp = 'gajah';
    } else if (comp >= 0.34 && comp < 0.67) {
        comp = 'orang';
    } else {
        comp = 'semut';
    }

    // 3. Menentukan rules
    var hasil = '';
    if (p == comp) {
        hasil = 'SERI!';
    } else if (p == 'gajah') {
        // Menggunakan operator ternari agar lebih ringkas
        hasil = (comp == 'orang') ? 'MENANG!' : 'KALAH!';
    } else if (p == 'orang') {
        hasil = (comp == 'gajah') ? 'KALAH!' : 'MENANG!';
    } else if (p == 'semut') {
        hasil = (comp == 'orang') ? 'KALAH!' : 'MENANG!';
    } else {
        hasil = 'memasukkan pilihan yang salah!';
    }

    // 4. Menampilkan hasil
    alert('Kamu memilih: ' + p + ' dan Komputer memilih: ' + comp + '\nMaka hasilnya: Kamu ' + hasil);

    // 5. Tanya user apakah ingin main lagi
    tanya = confirm('Main lagi?');
}

alert('Terima kasih sudah bermain!');