// === 30 PRODUK (10 per kategori) ===
const products = [
    // === ELEKTRONIK ===
    { id: 1, title: "AC Low Watt", price: 215000, category: "elektronik", image: "img/elektronik/ac.elektronik.jpg", desc: "Sharp Low Watt ½" },
    { id: 2, title: "Printer Canon Pixma E410", price: 546000, category: "elektronik", image: "img/elektronik/alatPrint.elektronik.jpg", desc: "Canon Pixma E410 adalah printer all-in-one yang dapat mencetak, memindai, dan menyalin dengan kualitas tinggi." },
    { id: 3, title: "Philip Dispenser Air", price: 2049000, category: "elektronik", image: "img/elektronik/dispenser.webp", desc: "dispenser berdiri (standing), galon bawah, dengan filter Micro X-Clean Anti-BPA. " },
    { id: 4, title: "Jam Digital Alaram", price: 119000, category: "elektronik", image: "img/elektronik/jam.elektronik.jpg", desc: "Jam digital serbaguna dengan tampilan LED terang, dilengkapi fitur alarm, kalender, dan pengukur suhu ruangan. Desain minimalis cocok untuk kamar tidur, meja kerja, maupun ruang tamu." },
    { id: 5, title: "Kipas Angin Berdiri Maspion", price: 440000, category: "elektronik", image: "img/elektronik/kipasberdiri.elektronik.jpg", desc: "Kipas angin berdiri dengan baling-baling besar yang menghasilkan hembusan angin kuat dan merata. Tinggi dapat diatur, cocok untuk ruangan sedang hingga besar." },
    { id: 6, title: "Kulkas Aqua Dua Pintu", price: 7361550, category: "elektronik", image: "img/elektronik/kulkas2pintu.elektronik.png", desc: "Kulkas dua pintu dengan freezer besar, sistem pendingin cepat, dan hemat energi. Ideal untuk kebutuhan keluarga." },
    { id: 7, title: "Lampu Tidur Bulan Bintang", price: 50000, category: "elektronik", image: "img/elektronik/lampuproyektor.elektronik.png", desc: "Lampu tidur berbentuk bulan dan bintang, memberikan cahaya lembut dan hangat. Cocok untuk kamar anak atau dekorasi ruangan." },
    { id: 8, title: "Mesin Cuci LG Top Loding Smart Inverter", price: 7499000, category: "elektronik", image: "img/elektronik/mesincuci.elektronik.webp", desc: "Mesin cuci top loading dengan teknologi Smart Inverter yang mencuci lebih bersih, senyap, dan hemat listrik." },
    { id: 9, title: "Speker Multimedia Bluetooth GMC 886P", price: 1386000, category: "elektronik", image: "img/elektronik/sound.elektronik.webp", desc: "Speaker multimedia dengan koneksi Bluetooth, mendukung USB, AUX, dan FM Radio. Suara bass kuat cocok untuk musik & film." },
    { id: 10, title: "LG LED Digital TV 32Inch", price: 1988000, category: "elektronik", image: "img/elektronik/tv.elektronik.png", desc: "TV LED ukuran 32 inci dengan gambar jernih, hemat daya, dan fitur multimedia lengkap. Cocok untuk ruang tamu maupun kamar." },

    // === FASHION ===
    { id: 11, title: "Celana Baggy pants", price: 127000, category: "fashion", image: "img/fashion/begypria.jpg", desc: "Celana oversized dengan potongan longgar, nyaman untuk outfit santai maupun streetwear." },
    { id: 12, title: "Kemeja Polo", price: 250000, category: "fashion", image: "img/fashion/bjupolo.png", desc: "Kemeja polo berkerah dengan bahan katun halus, cocok untuk casual hingga semi-formal." },
    { id: 13, title: "Cushion YSL", price: 1500000, category: "fashion", image: "img/fashion/chusion.webp", desc: "Cushion premium dengan coverage natural, memberikan hasil glowing dan tahan lama." },
    { id: 14, title: "Cutbray", price: 245000, category: "fashion", image: "img/fashion/cutbray.png", desc: "Jeans model melebar di bagian bawah, memberi kesan kaki lebih jenjang dan stylish." },
    { id: 15, title: "Lipstick Dior", price: 750.000, category: "fashion", image: "img/fashion/dior.jpg", desc: "Lipstik high-end dengan warna intens dan tekstur creamy yang melembapkan bibir." },
    { id: 16, title: "Jaket Adidas", price: 869000, category: "fashion", image: "img/fashion/jaket.png", desc: "Jaket sporty ringan dan breathable, cocok untuk olahraga maupun gaya casual." },
    { id: 17, title: "Parfum Dior", price: 2899000, category: "fashion", image: "img/fashion/parfum.jpg", desc: "Parfum mewah dengan aroma elegan, tahan lama, dan karakteristik khas Dior." },
    { id: 18, title: "Sandal Crocs", price: 1000000, category: "fashion", image: "img/fashion/sandalcros.jpg", desc: "Sandal empuk dan ringan, nyaman dipakai sehari-hari baik indoor maupun outdoor." },
    { id: 19, title: "Sepatu Puma", price: 1199000, category: "fashion", image: "img/fashion/sepatupuma.webp", desc: "Sneaker stylish dengan cushioning nyaman untuk aktivitas harian." },
    { id: 20, title: "Jam SmartWatcha X8", price: 710000, category: "fashion", image: "img/fashion/smartwatch.avif", desc: "Smartwatch multifungsi dengan fitur kesehatan, notifikasi, dan layar full touchscreen." },

    // === RUMAH TANGGA ===
    { id: 21, title: "Blender", price: 245000, category: "rumah", image: "img/rumahtangga/blender.jpg", desc: "Alat untuk menghaluskan bahan makanan atau minuman seperti buah, bumbu, dan es" },
    { id: 22, title: "Kompor Rinnay", price: 347000, category: "rumah", image: "img/rumahtangga/kompor.jpg", desc: "Kompor gas untuk memasak berbagai kebutuhan dapur sehari-hari" },
    { id: 23, title: "Rice Cooker Miyako 1.8L", price: 399000, category: "rumah", image: "img/rumahtangga/mejikom.jpg", desc: "Penanak nasi elektrik berkapasitas 1.8 liter untuk memasak dan menghangatkan nasi" },
    { id: 24, title: "Mixser", price: 368000, category: "rumah", image: "img/rumahtangga/mixer.jpg", desc: "Alat untuk mengaduk dan mencampur adonan kue atau roti" },
    { id: 25, title: "Microwave", price: 1999000, category: "rumah", image: "img/rumahtangga/oven.webp", desc: "Peralatan dapur untuk memanaskan dan memasak makanan secara cepat dengan gelombang mikro" },
    { id: 26, title: "Panci Presto", price: 310000, category: "rumah", image: "img/rumahtangga/pancipresto.webp", desc: "Panci tekanan untuk memasak lebih cepat, cocok untuk daging, kacang, dan makanan keras lainnya" },
    { id: 27, title: "Alat Pel", price: 60000, category: "rumah", image: "img/rumahtangga/pel.webp", desc: "Peralatan pembersih lantai untuk mengepel rumah" },
    { id: 28, title: "Pemanggang Roti", price: 575.000, category: "rumah", image: "img/rumahtangga/pemangang.jpeg", desc: "Alat untuk memanggang roti hingga kering dan renyah" },
    { id: 29, title: "Setrika", price: 300000, category: "rumah", image: "img/rumahtangga/stelika.jpg", desc: "Alat untuk merapikan pakaian dengan cara menghilangkan kusut pada kain" },
    { id: 30, title: "Vakum", price: 1.500000, category: "rumah", image: "img/rumahtangga/vacum.webp", desc: "Alat elektronik untuk membersihkan debu dan kotoran dari lantai atau karpet" },
];

// Format Rupiah
const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

// Format Tanggal
const formatDate = () => new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' });

// Keranjang
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const detailModal = document.getElementById('detailModal');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const closeDetailBtn = document.getElementById('closeDetail');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const printReceiptBtn = document.getElementById('printReceipt');

// Render Produk
const renderProducts = (filter = 'all') => {
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    productGrid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.title}" class="product-img">
            <div class="product-body">
                <div class="product-category">${p.category}</div>
                <h3 class="product-title">${p.title}</h3>
                <div class="product-price">${formatRupiah(p.price)}</div>
                <button class="btn-add-cart" onclick="addToCart(${p.id})">Tambah</button>
                <button class="btn-add-cart btn-outline" onclick="showDetail(${p.id})">Detail</button>
            </div>
        </div>
    `).join('');
};

// Keranjang Functions
const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
};

const updateCartUI = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;
    renderCartItems();
};

const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    showToast(`${product.title} ditambahkan!`);
};

const updateQuantity = (id, change) => {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) removeFromCart(id);
        else saveCart();
    }
};

const removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    saveCart();
};

const renderCartItems = () => {
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="text-center text-muted">Keranjang kosong</p>';
        cartTotalEl.textContent = 'Rp 0';
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div style="flex-grow:1">
                <h6>${item.title}</h6>
                <small>${formatRupiah(item.price)} × ${item.qty}</small>
            </div>
            <div style="display:flex; align-items:center; gap:5px;">
                <div class="qty-control" onclick="updateQuantity(${item.id}, -1)">-</div>
                <input type="text" class="qty-input" value="${item.qty}" readonly>
                <div class="qty-control" onclick="updateQuantity(${item.id}, 1)">+</div>
                <button style="background:#dc3545;color:white;border:none;padding:5px 8px;border-radius:6px;margin-left:5px;" onclick="removeFromCart(${item.id})">×</button>
            </div>
        </div>
    `).join('');
    cartTotalEl.textContent = formatRupiah(total);
};

// Checkout WhatsApp
const checkout = () => {
    if (cart.length === 0) return alert('Keranjang kosong!');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let msg = `*PESANAN BLUESTORE*%0A%0A`;
    msg += cart.map(i => `• *${i.title}*%0A  Jumlah: ${i.qty}%0A  Harga: ${formatRupiah(i.price)}%0A  Subtotal: ${formatRupiah(i.price * i.qty)}`).join('%0A%0A');
    msg += `%0A%0A*TOTAL: ${formatRupiah(total)}*%0A%0ATerima kasih!`;
    window.open(`https://wa.me/6282132526295?text=${msg}`, '_blank');
};

// === CETAK STRUK (menggunakan #printArea) ===
const printReceipt = () => {
    if (!cart || cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }

    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const date  = new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' });

    const printContent = `
        <div class="print-header">
            <h2>BLUESTORE</h2>
            <p>Jl. Sudirman No. 123, Jakarta<br>Telp: 0812-3456-7890</p>
            <p>${date}</p>
        </div>
        ${cart.map(i => `
            <div class="print-item">
                <div>${i.title}<br>&nbsp;&nbsp;${i.qty} x ${formatRupiah(i.price)}</div>
                <div>${formatRupiah(i.price * i.qty)}</div>
            </div>
        `).join('')}
        <div class="print-total">
            <div style="display:flex; justify-content:space-between;">
                <span>TOTAL</span>
                <span>${formatRupiah(total)}</span>
            </div>
        </div>
        <div class="print-footer">
            <p>Terima Kasih Telah Berbelanja!</p>
            <p>Barang yang dibeli tidak dapat ditukar/dikembalikan.</p>
        </div>
    `;

    // Isi & tampilkan
    printArea.innerHTML = printContent;
    printArea.style.display = 'block';

    // Cetak
    window.print();

    // Sembunyikan lagi
    setTimeout(() => printArea.style.display = 'none', 200);
};

// === PASANG EVENT (hanya jika tombol ada) ===
if (printReceiptBtn) {
    printReceiptBtn.addEventListener('click', printReceipt);
}

// Detail Produk
const showDetail = (id) => {
    const p = products.find(x => x.id === id);
    document.getElementById('detailImg').src = p.image;
    document.getElementById('detailTitle').textContent = p.title;
    document.getElementById('detailCategory').textContent = p.category.toUpperCase();
    document.getElementById('detailDesc').textContent = p.desc;
    document.getElementById('detailPrice').textContent = formatRupiah(p.price);
    document.getElementById('addFromDetail').onclick = () => {
        addToCart(id);
        detailModal.classList.remove('active');
    };
    detailModal.classList.add('active');
};

// Toast
const showToast = (msg) => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${msg} <span class="close-toast" onclick="this.parentElement.remove()">×</span>`;
    document.getElementById('toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
};

// Event Listeners
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
    });
});

openCartBtn.addEventListener('click', () => cartModal.classList.add('active'));
closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
closeDetailBtn.addEventListener('click', () => detailModal.classList.remove('active'));
clearCartBtn.addEventListener('click', () => confirm('Kosongkan keranjang?') && (cart = [], saveCart()));
checkoutBtn.addEventListener('click', checkout);
printReceiptBtn.addEventListener('click', printReceipt);

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('active');
    if (e.target === detailModal) detailModal.classList.remove('active');
});

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});