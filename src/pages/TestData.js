export const careerTests = {
    1: {
        id: 1,
        title: "Tes Minat & Bakat (RIASEC)",
        questions: [
            // Realistic (Technical/Doer)
            { id: 1, question: "Saya suka memperbaiki peralatan elektronik yang rusak.", options: [{ text: "Sangat Setuju", score: { realistic: 5 } }, { text: "Ragu-ragu", score: { realistic: 2 } }, { text: "Tidak Setuju", score: { realistic: 0 } }] },
            { id: 2, question: "Saya lebih suka bekerja di luar ruangan daripada di meja.", options: [{ text: "Sangat Setuju", score: { realistic: 5 } }, { text: "Ragu-ragu", score: { realistic: 2 } }, { text: "Tidak Setuju", score: { realistic: 0 } }] },
            { id: 3, question: "Saya senang merakit komputer atau furnitur.", options: [{ text: "Sangat Setuju", score: { realistic: 5 } }, { text: "Ragu-ragu", score: { realistic: 2 } }, { text: "Tidak Setuju", score: { realistic: 0 } }] },
            { id: 4, question: "Saya tertarik mempelajari cara kerja mesin mobil.", options: [{ text: "Sangat Setuju", score: { realistic: 5 } }, { text: "Ragu-ragu", score: { realistic: 2 } }, { text: "Tidak Setuju", score: { realistic: 0 } }] },

            // Investigative (Thinker)
            { id: 5, question: "Saya suka memecahkan teka-teki matematika.", options: [{ text: "Sangat Setuju", score: { investigative: 5 } }, { text: "Ragu-ragu", score: { investigative: 2 } }, { text: "Tidak Setuju", score: { investigative: 0 } }] },
            { id: 6, question: "Saya penasaran mengapa hal-hal terjadi (sains).", options: [{ text: "Sangat Setuju", score: { investigative: 5 } }, { text: "Ragu-ragu", score: { investigative: 2 } }, { text: "Tidak Setuju", score: { investigative: 0 } }] },
            { id: 7, question: "Saya suka membaca artikel tentang penemuan teknologi baru.", options: [{ text: "Sangat Setuju", score: { investigative: 5 } }, { text: "Ragu-ragu", score: { investigative: 2 } }, { text: "Tidak Setuju", score: { investigative: 0 } }] },
            { id: 8, question: "Saya lebih suka menganalisis data daripada menjual produk.", options: [{ text: "Sangat Setuju", score: { investigative: 5 } }, { text: "Ragu-ragu", score: { investigative: 2 } }, { text: "Tidak Setuju", score: { investigative: 0 } }] },

            // Artistic (Creator)
            { id: 9, question: "Saya suka menggambar, melukis, atau membuat sketsa.", options: [{ text: "Sangat Setuju", score: { artistic: 5 } }, { text: "Ragu-ragu", score: { artistic: 2 } }, { text: "Tidak Setuju", score: { artistic: 0 } }] },
            { id: 10, question: "Saya bisa memainkan alat musik atau bernyanyi.", options: [{ text: "Sangat Setuju", score: { artistic: 5 } }, { text: "Ragu-ragu", score: { artistic: 2 } }, { text: "Tidak Setuju", score: { artistic: 0 } }] },
            { id: 11, question: "Saya peduli dengan estetika dan desain warna.", options: [{ text: "Sangat Setuju", score: { artistic: 5 } }, { text: "Ragu-ragu", score: { artistic: 2 } }, { text: "Tidak Setuju", score: { artistic: 0 } }] },
            { id: 12, question: "Saya suka menulis cerita fiksi atau puisi.", options: [{ text: "Sangat Setuju", score: { artistic: 5 } }, { text: "Ragu-ragu", score: { artistic: 2 } }, { text: "Tidak Setuju", score: { artistic: 0 } }] },

            // Social (Helper)
            { id: 13, question: "Saya suka mengajari orang lain tentang apa yang saya tahu.", options: [{ text: "Sangat Setuju", score: { social: 5 } }, { text: "Ragu-ragu", score: { social: 2 } }, { text: "Tidak Setuju", score: { social: 0 } }] },
            { id: 14, question: "Saya mudah berempati dengan masalah orang lain.", options: [{ text: "Sangat Setuju", score: { social: 5 } }, { text: "Ragu-ragu", score: { social: 2 } }, { text: "Tidak Setuju", score: { social: 0 } }] },
            { id: 15, question: "Saya lebih suka kerja kelompok daripada kerja sendiri.", options: [{ text: "Sangat Setuju", score: { social: 5 } }, { text: "Ragu-ragu", score: { social: 2 } }, { text: "Tidak Setuju", score: { social: 0 } }] },
            { id: 16, question: "Saya sering menjadi tempat curhat teman-teman.", options: [{ text: "Sangat Setuju", score: { social: 5 } }, { text: "Ragu-ragu", score: { social: 2 } }, { text: "Tidak Setuju", score: { social: 0 } }] },

            // Enterprising (Persuader)
            { id: 17, question: "Saya suka menjadi pemimpin dalam kelompok.", options: [{ text: "Sangat Setuju", score: { enterprising: 5 } }, { text: "Ragu-ragu", score: { enterprising: 2 } }, { text: "Tidak Setuju", score: { enterprising: 0 } }] },
            { id: 18, question: "Saya berani mengambil risiko untuk keuntungan lebih.", options: [{ text: "Sangat Setuju", score: { enterprising: 5 } }, { text: "Ragu-ragu", score: { enterprising: 2 } }, { text: "Tidak Setuju", score: { enterprising: 0 } }] },
            { id: 19, question: "Saya suka bernegosiasi atau berjualan.", options: [{ text: "Sangat Setuju", score: { enterprising: 5 } }, { text: "Ragu-ragu", score: { enterprising: 2 } }, { text: "Tidak Setuju", score: { enterprising: 0 } }] },
            { id: 20, question: "Saya ambisius dan ingin sukses secara finansial.", options: [{ text: "Sangat Setuju", score: { enterprising: 5 } }, { text: "Ragu-ragu", score: { enterprising: 2 } }, { text: "Tidak Setuju", score: { enterprising: 0 } }] },

            // Conventional (Organizer)
            { id: 21, question: "Saya suka segala sesuatu teratur dan rapi.", options: [{ text: "Sangat Setuju", score: { conventional: 5 } }, { text: "Ragu-ragu", score: { conventional: 2 } }, { text: "Tidak Setuju", score: { conventional: 0 } }] },
            { id: 22, question: "Saya teliti dalam menghitung angka (seperti kasir).", options: [{ text: "Sangat Setuju", score: { conventional: 5 } }, { text: "Ragu-ragu", score: { conventional: 2 } }, { text: "Tidak Setuju", score: { conventional: 0 } }] },
            { id: 23, question: "Saya suka mengikuti prosedur yang jelas (SOP).", options: [{ text: "Sangat Setuju", score: { conventional: 5 } }, { text: "Ragu-ragu", score: { conventional: 2 } }, { text: "Tidak Setuju", score: { conventional: 0 } }] },
            { id: 24, question: "Saya pandai menyusun jadwal atau itinerary.", options: [{ text: "Sangat Setuju", score: { conventional: 5 } }, { text: "Ragu-ragu", score: { conventional: 2 } }, { text: "Tidak Setuju", score: { conventional: 0 } }] }
        ]
    },
    2: {
        id: 2,
        title: "Psikotes Logika (IQ)",
        questions: [
            { id: 1, question: "Jika A = 2, B = 4, C = 6, maka D = ?", options: [{ text: "7", score: { iq: 0 } }, { text: "8", score: { iq: 5 } }, { text: "10", score: { iq: 0 } }] },
            { id: 2, question: "Semua burung punya sayap. Penguin adalah burung. Maka?", options: [{ text: "Penguin bisa terbang", score: { iq: 0 } }, { text: "Penguin punya sayap", score: { iq: 5 } }, { text: "Penguin bukan burung", score: { iq: 0 } }] },
            { id: 3, question: "Lawan kata dari 'ADAPTASI' adalah?", options: [{ text: "Penyesuaian", score: { iq: 0 } }, { text: "Kaku", score: { iq: 5 } }, { text: "Fleksibel", score: { iq: 0 } }] },
            { id: 4, question: "Angka selanjutnya: 1, 1, 2, 3, 5, 8, ...", options: [{ text: "11", score: { iq: 0 } }, { text: "13", score: { iq: 5 } }, { text: "15", score: { iq: 0 } }] },
            { id: 5, question: "Manakah yang berbeda: Pisang, Mangga, Bayam, Apel?", options: [{ text: "Pisang", score: { iq: 0 } }, { text: "Bayam", score: { iq: 5 } }, { text: "Apel", score: { iq: 0 } }] },
            { id: 6, question: "Buku : Membaca = Pena : ...", options: [{ text: "Pensil", score: { iq: 0 } }, { text: "Menulis", score: { iq: 5 } }, { text: "Tinta", score: { iq: 0 } }] },
            { id: 7, question: "Jika kemarin lusa adalah Selasa, hari apa besok?", options: [{ text: "Kamis", score: { iq: 0 } }, { text: "Jumat", score: { iq: 5 } }, { text: "Sabtu", score: { iq: 0 } }] },
            { id: 8, question: "1/4 dari 200 adalah...", options: [{ text: "25", score: { iq: 0 } }, { text: "50", score: { iq: 5 } }, { text: "100", score: { iq: 0 } }] },
            { id: 9, question: "Kubus memiliki berapa sisi?", options: [{ text: "4", score: { iq: 0 } }, { text: "6", score: { iq: 5 } }, { text: "8", score: { iq: 0 } }] },
            { id: 10, question: "Hujan : Air = Gempa : ...", options: [{ text: "Tanah", score: { iq: 0 } }, { text: "Getaran", score: { iq: 5 } }, { text: "Bencana", score: { iq: 0 } }] },
            { id: 11, question: "Pilih pola yang salah: A-B-C, 1-2-3, Do-Re-Mi, Merah-Biru", options: [{ text: "A-B-C", score: { iq: 0 } }, { text: "Merah-Biru", score: { iq: 5 } }, { text: "Do-Re-Mi", score: { iq: 0 } }] },
            { id: 12, question: "Ayah dari kakak perempuan ibu saya adalah...", options: [{ text: "Paman", score: { iq: 0 } }, { text: "Kakek", score: { iq: 5 } }, { text: "Ayah", score: { iq: 0 } }] }
        ]
    }
};
