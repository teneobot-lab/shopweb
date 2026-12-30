# RbxKawaii

## Jalankan di Windows
1. Pasang Node.js LTS (20 atau lebih baru) dari nodejs.org.
2. Ekstrak ZIP, buka folder `rbxkawaii` di terminal.
3. `npm install`
4. `npm run dev`, lalu buka http://localhost:5173
5. Cek build: `npm run build`

## Atur toko
Edit `src/data/config.ts` (nama, nomor WhatsApp, paket, harga, badge, stok, deskripsi). Perubahan berlaku setelah deploy ulang.

## Deploy ke Vercel
1. `git init && git add . && git commit -m "RbxKawaii"`
2. Buat repo di GitHub, lalu `git remote add origin <URL> && git push -u origin HEAD`
3. Di vercel.com: Add New > Project, pilih repo. Preset Vite, build `npm run build`, output `dist`. Deploy.

## Catatan kebijakan
Ketentuan Roblox melarang jual beli Robux di luar jalur resmi. Karena itu metode bawaan hanya Gift Card resmi. Pastikan sumber kartu sah dan nominalnya sesuai paket sebelum berjualan.
