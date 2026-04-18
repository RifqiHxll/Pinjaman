<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistem Perpustakaan Modern</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-50 font-sans">

    <nav class="bg-indigo-600 p-4 text-white shadow-lg">
        <div class="container mx-auto flex justify-between items-center">
            <h1 class="text-2xl font-bold flex items-center">
                <i class="fas fa-book-reader mr-3"></i> LibrayFlow
            </h1>
            <span class="text-sm opacity-80">Manajemen Peminjaman Buku v1.0</span>
        </div>
    </nav>

    <div class="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="lg:col-span-1">
            <div class="bg-white rounded-xl shadow-md p-6 border-t-4 border-indigo-500">
                <h2 class="text-xl font-semibold mb-4 text-gray-700">Input Peminjaman</h2>
                <form id="loanForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-600">Nama Peminjam</label>
                        <input type="text" id="borrower" required class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" placeholder="Contoh: Rifqi Alhabib">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-600">Judul Buku</label>
                        <input type="text" id="bookTitle" required class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" placeholder="Contoh: Harry Potter">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-600">Tanggal Pinjam</label>
                        <input type="date" id="loanDate" required class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
                    </div>
                    <button type="submit" class="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition duration-300 font-semibold">
                        Simpan Data
                    </button>
                </form>
            </div>
        </div>

        <div class="lg:col-span-2">
            <div class="bg-white rounded-xl shadow-md overflow-hidden border-t-4 border-emerald-500">
                <div class="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 class="text-xl font-semibold text-gray-700">Daftar Peminjaman Aktif</h2>
                    <span id="count" class="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full">0 Data</span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead class="bg-gray-50 text-gray-600 uppercase text-sm">
                            <tr>
                                <th class="px-6 py-4">Peminjam</th>
                                <th class="px-6 py-4">Buku</th>
                                <th class="px-6 py-4">Tanggal</th>
                                <th class="px-6 py-4">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="loanTable" class="divide-y divide-gray-100">
                            </tbody>
                    </table>
                </div>
                <div id="emptyState" class="p-8 text-center text-gray-400">
                    <i class="fas fa-folder-open text-4xl mb-2"></i>
                    <p>Belum ada data peminjaman.</p>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
