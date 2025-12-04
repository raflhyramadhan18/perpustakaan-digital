

async function handleBorrow() {
    const userIdVal = document.getElementById('userId').value;
    const isbnVal = document.getElementById('isbn').value;

    // 1. Validasi Kosong
    if (!userIdVal || !isbnVal) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Kolom Tidak Boleh Kosong, Silahkan Isi!',
            timer: 2500,
            showCloseButton: true,
            showConfirmButton: false,
            heightAuto: false   
        });
        return;
    }

    const payload = {
        user_id: userIdVal,
        book_isbn: isbnVal
    };

    try {
        const btn = document.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = "Memproses...";
        btn.disabled = true;

        const response = await fetch('http://localhost:3000/api/borrow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        btn.innerText = originalText;
        btn.disabled = false;
        
    

        // Error 409 (Conflict)
        if (response.status === 409) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: '⚠️ Mohon Maaf Buku ini sudah dipinjam!',
                timer: 3000,
                showConfirmButton: false,
                heightAuto: false 
            });
            return;
        }

        // Sukses
        if (response.ok) {
            const result = await response.json();
            
            const dateObj = new Date(result.data.due_date);
            const dateStr = dateObj.toLocaleString('id-ID', { 
                weekday: 'long', year: 'numeric', month: 'long', 
                day: 'numeric', hour: '2-digit', minute: '2-digit', 
            });
            
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                html: `Buku berhasil dipinjam.<br>Harap kembalikan pada:<br><b>${dateStr} WIB</b>`,
                timer: 4000,
                showConfirmButton: false,
                heightAuto: false 
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: '❌ Terjadi kesalahan pada server.',
                heightAuto: false
            });
        }

    } catch (error) {
        console.error("Error:", error);
        Swal.fire({
            icon: 'error',
            title: 'Koneksi Gagal',
            text: 'Gagal koneksi ke server Backend.',
            heightAuto: false
        });
        document.querySelector('button').innerText = "Pinjam Sekarang";
        document.querySelector('button').disabled = false;
    }
}