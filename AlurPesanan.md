# Detail kategori produk
Kategori memiliki atribut
- nama
- gambar
- Urutan tampil

tidak perlu ada icon

# Detail produk
Setiap produk memiliki atribut
- kategori produk
- nama produk
- deskripsi
- harga
- stok
- gambar
- tag
- status aktif

Ada produk yang memiliki varian dan ada yang tidak. Jika produk memiliki variant, maka varian memiliki atribut
- produk id
- nama varian
- deskripsi
- harga
- stok

Stok pada pada variant produk diakumulasikan menjadi stok produk. Dan stok produk tidak dapat diubah kecuali mengubah stok variant.

Produk tidak perlu memiliki atribut rating. Rating jadikan tabel database terpisah untuk melakukan penilaian pada suatu produk yang telah dipesan oleh customer. Jadi jangan dibuat manual per produk, biarkan rating terpisah dari kolom produk. 

Yang perlu dihapus dari produk
- Harga sebelum diskon
- Nama pilihan varian
- Rating
- Jumlah ulasan
- Kalori (kcal)
- Waktu penyajian (menit)

Pada produk maupun kategori, tidak perlu ada urutan tampil.

# Detail Pemesanan
ubah tabel orders menjadi th_orders dan order_items menjadi td_orders

tabel th_orders memiliki atribut
- order code, berisi kombinasi yyyymmddhhiiss
- confirm code, berisi kombinasi random angka 1 sampai 4 digit
- status, berisi waiting confirm, processing, done
- type, makan di tempat atau dibawa pulang
- customer name
- user id, nullable
- customer email
- total
- expires at
- verified at
- status bayar
- metode pembayaran

tabel td_orders memiliki atribut
- order id
- produk id
- varian jika ada
- nama produk
- harga
- qty
- note

Tambahkan navigasi dashboard dan track order di navbar, dashboard sudah ada tapi masih sama seperti order now, tolong bedakan.

# Alur Pesanan
- Memilih produk di menu /order
- Saat klik produk, muncul pop up untuk mengisi catatan, jumlah dan varian jika ada. Jika ada varian, maka catatan per varian.
- Setelah tombol ok diklik, menu yang dipilih muncul di keranjang lengkap dengan jumlah, variant yang dipilih dan catatannya.
- Untuk mengubah, cukup klik produk yang sama pada tampilan menu, atau klik pada produk yang dipilih pada keranjang untuk menampilkan kembali pop up
- Nomor meja tidak diperlukan dan nomor telpon diganti dengan email, fungsinya adalah selain nomor order muncul setelah kirim pesanan, email mengirimkan detail pesanan dengan nomor order juga ke email customer, tapi sifatnya opsional. Saya sudah setup email gmail yang mengirim di env, gunakan itu. 
- setelah klik order sekarang, halaman dipindahkan ke track order dengan muncul detail pesanan dan teks silahkan ke kasir untuk verifikasi pesanan.
- Pada POV kasir, yang muncul hanyalah nama pemesan, detail pesanan, harga dll tanpa nomor konfirmasi
- saat customer memberitahu kasih kode konfirmasi, kasir input kode tersebut di bagian kode konfirmasi, dan saat klik tombol cek, detail order muncul di halaman tapi belum masuk ke bagian "Proses" karena ada kemungkinan customer mengganti pesanan atau membatalkan produk tertentu atau bahkan membatalkan pesanan.
- saat data muncul dan memang sudah benar, maka ada tombol konfirmasi untuk memindahkan order ke "Proses".
- Data order ada bagian "Proses", "Selesai", "Riwayat", "Expired"
- Proses berisi order yang sudah dikonfirmasi, Selesai berisi order yang semua item sudah selesai diproses dan dikirim, Riwayat berisi order yang sudah melakukan pembayaran, dan expired berisi order yang sudah lewat masa konfirmasi
- Pemrosesan item order dilakukan satu per satu, bukan sekaligus semua. Jadi misal dalam 1 order ada 5 item, maka pemrosesannya dilakukan setiap item. Saat item kelima selesai, maka otomatis order pindah ke selesai.
- Nomor konfirmasi pada order yang belum melakukan pembayaran tidak bisa digunakan untuk generate order baru oleh customer lain karena masih digunakan oleh order lama, jika order lama selesai maka kode konfirmasi bisa digunakan kembali mengingat kode konfirmasi adalah angka random 1 sampai 4 digit yang ada kemungkinan bisa saja sama.
- Selama order belum dibayar, customer masih bisa menambah produk baru untuk dipesan. Jadi sediakan halaman untuk itu bagi customer untuk memudahkan penambahakan produk.
- Jika order sudah selesai dan melakukan pembayaran, tolong buat generate resit dan dikirim ke email jika ada. Jika tidak ada email maka tidak perlu dikirim.
- Tambahkan menu pesanan yang dimunculkan di tabel juga, saat ini baru per card saja.
