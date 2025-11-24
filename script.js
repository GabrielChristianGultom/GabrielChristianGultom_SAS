// Data simulasi untuk pertandingan dan skor
const dataPertandingan = [
    { tim1: "Manchester United", tim2: "Liverpool", waktu: "19:00 WIB", stadion: "Old Trafford" },
    { tim1: "Real Madrid", tim2: "Barcelona", waktu: "02:45 WIB", stadion: "Santiago Bernabéu" },
    { tim1: "Juventus", tim2: "Inter Milan", waktu: "22:00 WIB", stadion: "Allianz Stadium" }
];

const skorSaatIni = {
    tim1: "Chelsea",
    tim2: "Arsenal",
    skor1: 2,
    skor2: 1,
    menit: 75
};

// Fungsi untuk menampilkan skor langsung
function tampilkanSkorLangsung() {
    const skorDisplay = document.getElementById('skor-display');
    
    // Format tampilan skor
    const skorHTML = `
        <div class="skor-live">
            <p>${skorSaatIni.tim1} ${skorSaatIni.skor1} - ${skorSaatIni.skor2} ${skorSaatIni.tim2}</p>
            <p class="match-time">Menit ${skorSaatIni.menit}'</p>
        </div>
    `;
    
    skorDisplay.innerHTML = skorHTML;
}

// Fungsi untuk menampilkan daftar pertandingan
function tampilkanDaftarPertandingan() {
    const daftarUL = document.getElementById('daftar-pertandingan');
    daftarUL.innerHTML = ''; // Kosongkan daftar sebelum diisi

    dataPertandingan.forEach(pertandingan => {
        const listItem = document.createElement('li');
        
        // Buat struktur HTML untuk setiap pertandingan
        listItem.innerHTML = `
            <div class="match-info">
                <strong>${pertandingan.tim1} vs ${pertandingan.tim2}</strong>
                <p>Stadion: ${pertandingan.stadion}</p>
            </div>
            <span class="match-time">${pertandingan.waktu}</span>
        `;
        
        daftarUL.appendChild(listItem);
    });
}

// Panggil fungsi saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    tampilkanSkorLangsung();
    tampilkanDaftarPertandingan();
});

// Anda bisa menambahkan fitur interaktif lain di sini, 
// seperti tombol untuk "Refresh Skor" atau navigasi halus.

console.log("Website Info Bola siap!");