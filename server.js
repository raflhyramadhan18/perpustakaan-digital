const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Supaya frontend boleh akses
app.use(express.json()); // Supaya bisa baca data JSON


const borrowingsDB = []; 
const borrowedBooks = ['12345']; 

//fungsi controller
app.post('/api/borrow', (req, res) => {
    // 1. Menerima data user_id dan book_isbn
    const { user_id, book_isbn } = req.body;

    console.log(`Menerima request pinjam buku ISBN: ${book_isbn} oleh User: ${user_id}`);

    // LOGIKA PENGECEKAN
    // Cek apakah buku ini ada di daftar "sedang dipinjam"
    if (borrowedBooks.includes(book_isbn)) {
        // Jika sudah dipinjam, kirim status 409 (Conflict)
        return res.status(409).json({
            message: "Gagal: Buku ini sedang dipinjam user lain."
        });
    }

    //  LOGIKA BAHASA: Menghitung Tanggal Jatuh Tempo (14 Hari)
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 14); // Tambah 14 hari

    //  FRAMEWORK ORM (Simulasi Simpan Data)
    const newLoan = {
        id: borrowingsDB.length + 1,
        user_id,
        book_isbn,
        borrow_date: today,
        due_date: dueDate,
        status: 'borrowed'
    };
    borrowingsDB.push(newLoan);
    borrowedBooks.push(book_isbn); // Tandai buku ini jadi terpudate dipinjam

    // Kirim respon sukses
    return res.status(201).json({
        message: "Peminjaman berhasil dicatat!",
        data: newLoan
    });
});

// Jalankan Server di Port 3000
app.listen(3000, () => {
    console.log('Server Backend berjalan di http://localhost:3000');
});