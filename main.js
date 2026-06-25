// Klik tombol Detail -> tampilkan modal produk
document.querySelectorAll('.btnDetail').forEach(item => {
    item.addEventListener('click', (e) => {
        let parent = e.target.parentNode.parentNode;

        let gambar = parent.querySelector('.card-img-top').src;
        let harga = parent.querySelector('.harga').innerHTML;
        let nama = parent.querySelector('.card-text').innerHTML;
        let deskripsi = parent.querySelector('.deskripsi') ? parent.querySelector('.deskripsi').innerHTML : '<i>tidak ada info yg tersedia</i>';

        let tombolModal = document.querySelector('.btnModal');
        tombolModal.click();

        document.querySelector('.modalTitle').innerHTML = nama;
        let image = document.createElement('img');
        image.src = gambar;
        image.classList.add('w-60');
        document.querySelector('.modalImage').innerHTML = '';
        document.querySelector('.modalImage').appendChild(image);
        document.querySelector('.modalDeskripsi').innerHTML = deskripsi;
        document.querySelector('.modalHarga').innerHTML = harga;

        const nohp = '6281256441498';
        let pesan = `https://api.whatsapp.com/send?phone=${nohp}&text=Apa ini masih Ada? ${gambar}`;

        document.querySelector('.btnBeli').href = pesan;
    });
});

// Form cari barang
function cariBarang() {
    let keyword = document.querySelector('#searchInput').value.toLowerCase().trim();
    let daftarCard = document.querySelectorAll('#daftarProduk > .col');
    let adaHasil = false;

    daftarCard.forEach(col => {
        let nama = col.querySelector('.card-text').innerHTML.toLowerCase();
        let cocok = nama.includes(keyword);
        col.classList.toggle('d-none', !cocok);
        if (cocok) adaHasil = true;
    });

    document.querySelector('#noResult').classList.toggle('d-none', adaHasil);
}

document.querySelector('#formCari').addEventListener('submit', (e) => {
    e.preventDefault();
    cariBarang();
});

// form filter harga
function getHargaNumber(text) {
    return parseInt(text.replace(/[^0-9]/g, ''), 10);
}

function terapkanFilter() {
    let keyword = document.querySelector('#searchInput').value.toLowerCase().trim();
    let rangeValue = document.querySelector('#filterHarga').value;
    let daftarCard = document.querySelectorAll('#daftarProduk > .col');
    let adaHasil = false;

    let minHarga = 0;
    let maxHarga = Infinity;
    if (rangeValue) {
        let [min, max] = rangeValue.split('-').map(Number);
        minHarga = min;
        maxHarga = max;
    }

    daftarCard.forEach(col => {
        let nama = col.querySelector('.card-text').innerHTML.toLowerCase();
        let harga = getHargaNumber(col.querySelector('.harga').innerHTML);

        let cocokNama = nama.includes(keyword);
        let cocokHarga = harga >= minHarga && harga <= maxHarga;
        let cocok = cocokNama && cocokHarga;

        col.classList.toggle('d-none', !cocok);
        if (cocok) adaHasil = true;
    });

    document.querySelector('#noResult').classList.toggle('d-none', adaHasil);
}

document.querySelector('#formCari').addEventListener('submit', (e) => {
    e.preventDefault();
    terapkanFilter();
});

document.querySelector('#searchInput').addEventListener('keyup', terapkanFilter);
document.querySelector('#filterHarga').addEventListener('change', terapkanFilter);

document.querySelector('#searchInput').addEventListener('keyup', cariBarang);