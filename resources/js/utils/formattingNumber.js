export const formatCurrency = (value) => {
    // Jika tidak ada value, kembalikan string kosong
    if (!value) return '';
    
    // Bersihkan value dari non-digit (jika ada) dan ubah ke string
    const stringValue = String(value).replace(/[^\d]/g, '');
    
    // Jika string kosong setelah dibersihkan, kembalikan string kosong
    if (stringValue === '') return '';
    
    // Format menggunakan standard Indonesian locale (memakai titik sebagai pemisah)
    return new Intl.NumberFormat('id-ID').format(Number(stringValue));
};

export const parseCurrency = (value) => {
    if (!value) return '';
    // Cukup hapus semua karakter yang bukan angka
    return String(value).replace(/[^\d]/g, '');
};

export const formatRupiah = (value) => {
    const amount = parseFloat(value ?? 0);
    const formatted = new Intl.NumberFormat('id-ID', {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0, // tidak tampilkan desimal
        maximumFractionDigits: 0, // tidak tampilkan desimal
    }).format(amount);

    return formatted;
}