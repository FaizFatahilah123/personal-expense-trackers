// 1. Ambil elemen dari DOM
const form = document.getElementById('expenseForm');
const inputName = document.getElementById('expenseName');
const inputAmount = document.getElementById('expenseAmount');
const errorMsg = document.getElementById('errorMsg');
const expenseList = document.getElementById('expenseList');

// 2. Baca data dari localStorage saat browser di-refresh
// Menggunakan JSON.parse untuk mengubah string kembali menjadi struktur Array of Objects
// Jika localStorage kosong, inisialisasi dengan array kosong []
let expensesArray = JSON.parse(localStorage.getItem('expensesData')) || [];

// 3. Fungsi untuk merender Array of Objects ke layar secara dinamis
function renderExpenses() {
    // Bersihkan daftar saat ini agar tidak duplikat saat di-looping
    expenseList.innerHTML = '';

    // Looping array of objects
    expensesArray.forEach(function(expense) {
        // Buat elemen <li>
        const li = document.createElement('li');
        li.classList.add('expense-item');

        // Format angka ke format Rupiah standar
        const formattedAmount = new Intl.NumberFormat('id-ID', { 
            style: 'currency', 
            currency: 'IDR' 
        }).format(expense.amount);

        // Isi elemen <li> dengan data objek
        li.innerHTML = `
            <span>${expense.name}</span>
            <span>${formattedAmount}</span>
        `;

        // Masukkan elemen ke dalam list
        expenseList.appendChild(li);
    });
}

// 4. Tangani saat tombol submit ditekan
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah browser reload

    const nameValue = inputName.value.trim();
    const amountValue = inputAmount.value.trim();

    // 5. Validasi Kondisional (if/else)
    if (nameValue === '' || amountValue === '') {
        // Jika ada yang kosong, munculkan pesan error
        errorMsg.style.display = 'block';
    } else {
        // Jika validasi lolos, hilangkan pesan error
        errorMsg.style.display = 'none';

        // 6. Simpan data baru ke dalam Array of Objects
        const newExpense = {
            name: nameValue,
            amount: Number(amountValue)
        };
        expensesArray.push(newExpense);

        // 7. Simpan array yang sudah di-update ke localStorage (Gunakan JSON.stringify)
        localStorage.setItem('expensesData', JSON.stringify(expensesArray));

        // Panggil fungsi render agar data baru langsung muncul di layar
        renderExpenses();

        // Kosongkan form input setelah data tersimpan
        inputName.value = '';
        inputAmount.value = '';
    }
});

// Panggil fungsi render pertama kali saat file script dibaca
// untuk menampilkan data yang sebelumnya tersimpan di localStorage
renderExpenses();