// API Base URL
const API_URL = '/networds/api/';

// Data istilah TKJ
let termsData = [];
let bookmarks = JSON.parse(localStorage.getItem('tkjBookmarks')) || [];

// Fungsi untuk memuat data dari API
async function loadTermsData() {
    try {
        // Panggil API get-terms.php
        const response = await fetch(`${API_URL}get-terms.php`);
        const result = await response.json();
        
        if(result.status === 'success' && result.data) {
            // Konversi dari format API ke format yang digunakan aplikasi
            termsData = result.data.map(item => ({
                id: parseInt(item.id),
                term: item.term,
                fullName: '',
                category: item.category,
                description: item.definition,
                explanation: item.definition,
                examples: item.example ? [item.example] : [],
                relatedTerms: []
            }));
        } else {
            // Fallback ke data lokal jika API gagal
            console.log('API gagal, menggunakan data lokal');
            termsData = getFallbackData();
        }
        
        initializeApp();
    } catch (error) {
        console.error('Error loading terms data from API:', error);
        // Fallback data jika API tidak tersedia
        termsData = getFallbackData();
        initializeApp();
    }
}

// Data fallback jika API tidak tersedia
function getFallbackData() {
    return [
        {
            "id": 1,
            "term": "LAN",
            "fullName": "Local Area Network",
            "category": "jaringan",
            "description": "Jaringan komputer yang mencakup wilayah geografis yang terbatas, seperti dalam satu gedung atau kampus.",
            "explanation": "LAN menghubungkan komputer dan perangkat lain dalam area terbatas, memungkinkan berbagi sumber daya seperti printer dan koneksi internet.",
            "examples": [
                "Jaringan komputer di sekolah atau kantor",
                "Jaringan Wi-Fi di rumah"
            ],
            "relatedTerms": ["WAN", "MAN", "Ethernet"]
        },
        {
            "id": 2,
            "term": "Router",
            "fullName": "",
            "category": "jaringan",
            "description": "Perangkat jaringan yang digunakan untuk meneruskan paket data antara jaringan komputer.",
            "explanation": "Router berfungsi sebagai penghubung antara dua atau lebih jaringan untuk meneruskan data dari satu jaringan ke jaringan lainnya. Router menggunakan tabel routing untuk menentukan jalur terbaik untuk pengiriman data.",
            "examples": [
                "Router Wi-Fi rumah untuk membagikan koneksi internet",
                "Router di ISP untuk mengarahkan lalu lintas internet"
            ],
            "relatedTerms": ["Switch", "Gateway", "IP Address"]
        },
        {
            "id": 3,
            "term": "IP Address",
            "fullName": "Internet Protocol Address",
            "category": "jaringan",
            "description": "Alamat numerik yang diberikan kepada setiap perangkat yang terhubung ke jaringan komputer.",
            "explanation": "IP Address berfungsi sebagai identifikasi untuk setiap perangkat dalam jaringan. Terdapat dua versi IP Address yang umum digunakan: IPv4 (contoh: 192.168.1.1) dan IPv6 (contoh: 2001:0db8:85a3:0000:0000:8a2e:0370:7334).",
            "examples": [
                "192.168.1.1 - Alamat IP default banyak router rumah",
                "8.8.8.8 - DNS server publik Google"
            ],
            "relatedTerms": ["DNS", "Subnet Mask", "Gateway"]
        },
        {
            "id": 4,
            "term": "Firewall",
            "fullName": "",
            "category": "keamanan",
            "description": "Sistem keamanan jaringan yang memantau dan mengontrol lalu lintas jaringan masuk dan keluar.",
            "explanation": "Firewall bertindak sebagai penghalang antara jaringan internal yang terpercaya dan jaringan eksternal yang tidak terpercaya (seperti internet). Firewall dapat berupa perangkat keras, perangkat lunak, atau kombinasi keduanya.",
            "examples": [
                "Windows Firewall pada sistem operasi Windows",
                "Firewall perangkat keras di jaringan perusahaan"
            ],
            "relatedTerms": ["Antivirus", "IDS", "IPS"]
        },
        {
            "id": 5,
            "term": "SSD",
            "fullName": "Solid State Drive",
            "category": "hardware",
            "description": "Media penyimpanan data yang menggunakan memori flash untuk menyimpan data, berbeda dengan hard disk drive (HDD) yang menggunakan piringan magnetik.",
            "explanation": "SSD tidak memiliki bagian yang bergerak, sehingga lebih tahan terhadap guncangan, lebih cepat, dan lebih hemat daya dibandingkan HDD. SSD menggunakan memori flash NAND untuk menyimpan data secara persisten.",
            "examples": [
                "SSD SATA untuk upgrade laptop",
                "NVMe SSD untuk performa tinggi"
            ],
            "relatedTerms": ["HDD", "NVMe", "Flash Memory"]
        }
    ];
}

// Inisialisasi aplikasi
function initializeApp() {
    // Cek halaman saat ini
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'index.html' || currentPage === '' || currentPage === 'networds/') {
        initializeHomePage();
    } else if (currentPage === 'detail.html') {
        initializeDetailPage();
    }
}

// Inisialisasi halaman utama
function initializeHomePage() {
    displayAlphabetNavigation();
    displayTerms(termsData);
    
    // Event listeners
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const categoryFilter = document.getElementById('categoryFilter');
    const bookmarkBtn = document.getElementById('bookmarkBtn');
    
    if(searchInput) searchInput.addEventListener('input', handleSearch);
    if(searchBtn) searchBtn.addEventListener('click', handleSearch);
    if(categoryFilter) categoryFilter.addEventListener('change', handleFilter);
    if(bookmarkBtn) bookmarkBtn.addEventListener('click', showBookmarks);
    
    // Tampilkan semua istilah secara default
    displayTerms(termsData);
}

// Inisialisasi halaman detail
function initializeDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const termId = urlParams.get('id');
    
    if (termId) {
        displayTermDetail(termId);
    } else {
        const termDetail = document.getElementById('termDetail');
        if(termDetail) termDetail.innerHTML = '<p>Istilah tidak ditemukan.</p>';
    }
    
    // Event listeners
    const backBtn = document.getElementById('backBtn');
    const bookmarkToggle = document.getElementById('bookmarkToggle');
    
    if(backBtn) backBtn.addEventListener('click', () => {
        window.history.back();
    });
    
    if(bookmarkToggle) bookmarkToggle.addEventListener('click', toggleBookmark);
}

// Tampilkan navigasi alfabet
function displayAlphabetNavigation() {
    const alphabetList = document.getElementById('alphabetList');
    if(!alphabetList) return;
    
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    
    letters.forEach(letter => {
        const letterLink = document.createElement('a');
        letterLink.href = '#';
        letterLink.className = 'letter-link';
        letterLink.textContent = letter;
        letterLink.addEventListener('click', (e) => {
            e.preventDefault();
            filterByLetter(letter);
        });
        alphabetList.appendChild(letterLink);
    });
}

// Filter istilah berdasarkan huruf
function filterByLetter(letter) {
    const filteredTerms = termsData.filter(term => 
        term.term.toUpperCase().startsWith(letter)
    );
    
    const sectionTitle = document.getElementById('sectionTitle');
    if(sectionTitle) sectionTitle.textContent = `Istilah dengan Huruf "${letter}"`;
    displayTerms(filteredTerms);
    
    // Update status aktif pada navigasi alfabet
    document.querySelectorAll('.letter-link').forEach(link => {
        link.classList.remove('active');
        if (link.textContent === letter) {
            link.classList.add('active');
        }
    });
}

// Tampilkan daftar istilah
function displayTerms(terms) {
    const termsContainer = document.getElementById('termsContainer');
    
    if (!termsContainer) return;
    
    if (terms.length === 0) {
        termsContainer.innerHTML = '<p>Tidak ada istilah yang ditemukan.</p>';
        return;
    }
    
    termsContainer.innerHTML = '';
    
    terms.forEach(term => {
        const termItem = document.createElement('div');
        termItem.className = 'term-item';
        
        const isBookmarked = bookmarks.includes(term.id);
        const bookmarkIcon = isBookmarked ? '★ ' : '';
        
        termItem.innerHTML = `
            <h3>${bookmarkIcon}<a href="detail.html?id=${term.id}">${term.term}</a>${term.fullName ? ` (${term.fullName})` : ''}</h3>
            <p>${term.description}</p>
            <span class="term-category">${getCategoryName(term.category)}</span>
        `;
        
        termsContainer.appendChild(termItem);
    });
}

// Tampilkan detail istilah
function displayTermDetail(termId) {
    const term = termsData.find(t => t.id == termId);
    const termDetail = document.getElementById('termDetail');
    const bookmarkToggle = document.getElementById('bookmarkToggle');
    
    if (!term) {
        if(termDetail) termDetail.innerHTML = '<p>Istilah tidak ditemukan.</p>';
        return;
    }
    
    const isBookmarked = bookmarks.includes(term.id);
    if(bookmarkToggle) bookmarkToggle.textContent = isBookmarked ? 'Hapus dari Bookmark' : 'Tambah ke Bookmark';
    
    let examplesHTML = '';
    if (term.examples && term.examples.length > 0) {
        examplesHTML = `
            <h3>Contoh Penerapan</h3>
            <ul>
                ${term.examples.map(example => `<li>${example}</li>`).join('')}
            </ul>
        `;
    }
    
    let relatedTermsHTML = '';
    if (term.relatedTerms && term.relatedTerms.length > 0) {
        relatedTermsHTML = `
            <h3>Istilah Terkait</h3>
            <p>${term.relatedTerms.join(', ')}</p>
        `;
    }
    
    if(termDetail) {
        termDetail.innerHTML = `
            <div class="term-header">
                <div class="term-title">
                    <h2>${term.term}${term.fullName ? ` (${term.fullName})` : ''}</h2>
                    <span class="term-category-badge">${getCategoryName(term.category)}</span>
                </div>
            </div>
            <div class="term-content">
                <h3>Deskripsi</h3>
                <p>${term.description}</p>
                
                <h3>Penjelasan Lengkap</h3>
                <p>${term.explanation}</p>
                
                ${examplesHTML}
                ${relatedTermsHTML}
            </div>
        `;
    }
}

// Handle pencarian dengan API
async function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    try {
        // Panggil API dengan parameter search dan category
        let url = `${API_URL}get-terms.php?`;
        if(searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;
        if(category !== 'all') url += `category=${category}`;
        
        const response = await fetch(url);
        const result = await response.json();
        
        if(result.status === 'success' && result.data) {
            const filteredTerms = result.data.map(item => ({
                id: parseInt(item.id),
                term: item.term,
                fullName: '',
                category: item.category,
                description: item.definition,
                explanation: item.definition,
                examples: item.example ? [item.example] : [],
                relatedTerms: []
            }));
            
            displayTerms(filteredTerms);
        }
        
        // Update judul section
        const sectionTitle = document.getElementById('sectionTitle');
        if(searchTerm || category !== 'all') {
            let title = 'Hasil Pencarian';
            if(searchTerm) title += ` untuk "${searchTerm}"`;
            if(category !== 'all') title += ` dalam kategori ${getCategoryName(category)}`;
            if(sectionTitle) sectionTitle.textContent = title;
        } else {
            if(sectionTitle) sectionTitle.textContent = 'Daftar Istilah TKJ';
        }
    } catch (error) {
        console.error('Error searching:', error);
        // Fallback ke filter lokal
        let filteredTerms = termsData;
        
        if(searchTerm) {
            filteredTerms = filteredTerms.filter(term => 
                term.term.toLowerCase().includes(searchTerm) || 
                (term.fullName && term.fullName.toLowerCase().includes(searchTerm)) ||
                term.description.toLowerCase().includes(searchTerm) ||
                term.explanation.toLowerCase().includes(searchTerm)
            );
        }
        
        if(category !== 'all') {
            filteredTerms = filteredTerms.filter(term => term.category === category);
        }
        
        displayTerms(filteredTerms);
    }
}

// Handle filter kategori
function handleFilter() {
    handleSearch();
}

// Tampilkan bookmark
function showBookmarks() {
    if (bookmarks.length === 0) {
        alert('Anda belum menambahkan bookmark.');
        return;
    }
    
    const bookmarkedTerms = termsData.filter(term => bookmarks.includes(term.id));
    const sectionTitle = document.getElementById('sectionTitle');
    if(sectionTitle) sectionTitle.textContent = 'Bookmark Istilah Favorit';
    displayTerms(bookmarkedTerms);
}

// Toggle bookmark
function toggleBookmark() {
    const urlParams = new URLSearchParams(window.location.search);
    const termId = parseInt(urlParams.get('id'));
    
    if (bookmarks.includes(termId)) {
        // Hapus dari bookmark
        bookmarks = bookmarks.filter(id => id !== termId);
        const bookmarkToggle = document.getElementById('bookmarkToggle');
        if(bookmarkToggle) bookmarkToggle.textContent = 'Tambah ke Bookmark';
    } else {
        // Tambah ke bookmark
        bookmarks.push(termId);
        const bookmarkToggle = document.getElementById('bookmarkToggle');
        if(bookmarkToggle) bookmarkToggle.textContent = 'Hapus dari Bookmark';
    }
    
    // Simpan ke localStorage
    localStorage.setItem('tkjBookmarks', JSON.stringify(bookmarks));
}

// Dapatkan nama kategori yang lebih user-friendly
function getCategoryName(category) {
    const categoryNames = {
        'jaringan': 'Jaringan',
        'hardware': 'Hardware',
        'software': 'Software',
        'keamanan': 'Keamanan'
    };
    
    return categoryNames[category] || category;
}

// Muat data ketika halaman dimuat
document.addEventListener('DOMContentLoaded', loadTermsData);