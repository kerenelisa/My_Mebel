const products = [
    {
        id: 1,
        name: "Meja Makan Oak Klasik",
        price: "Rp 4.500.000",
        image: "https://images.unsplash.com/photo-1530018607912-eff2df114fbe?auto=format&fit=crop&q=80&w=800",
        description: "Meja makan kayu oak solid dengan finishing natural yang elegan."
    },
    {
        id: 2,
        name: "Sofa Velvet Chocolate",
        price: "Rp 7.200.000",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
        description: "Sofa nyaman dengan kain velvet premium berwarna cokelat tua."
    },
    {
        id: 3,
        name: "Tempat Tidur Minimalis",
        price: "Rp 5.800.000",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800",
        description: "Rangka tempat tidur kayu minimalis yang kokoh dan modern."
    },
    {
        id: 4,
        name: "Kursi Kerja Ergonomis",
        price: "Rp 2.100.000",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800",
        description: "Kursi kerja dengan desain ergonomis untuk produktivitas maksimal."
    }
];

let purchaseHistory = [
    { id: 101, date: "15 April 2024", item: "Meja Makan Oak Klasik", status: "Selesai", price: "Rp 4.500.000" },
    { id: 102, date: "20 April 2024", item: "Kursi Kerja Ergonomis", status: "Dalam Pengiriman", price: "Rp 2.100.000" }
];

let currentProductToBuy = null;

// Navigation Logic
function navigateTo(viewId, sectionId = null) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.style.display = 'none';
    });

    // Show target view
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.style.display = 'block';
        window.scrollTo(0, 0);
    }

    // Scroll to section if specified
    if (sectionId) {
        setTimeout(() => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    }

    // Update header background
    const header = document.getElementById('main-header');
    if (viewId !== 'home') {
        header.classList.add('scrolled');
    } else {
        checkScroll();
    }
}

// Render Products
function renderProducts() {
    const productList = document.getElementById('product-list');
    const recommendations = document.getElementById('recommendations');
    
    const html = products.map(product => `
        <div class="product-card" data-reveal>
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <p style="font-size: 0.9rem; margin: 1rem 0; opacity: 0.7;">${product.description}</p>
                <button class="btn btn-primary" style="width: 100%;" onclick="buyProduct(${product.id})">Beli Sekarang</button>
            </div>
        </div>
    `).join('');

    if (productList) productList.innerHTML = html;
    if (recommendations) recommendations.innerHTML = html;
}

// Purchase Logic
function buyProduct(productId) {
    currentProductToBuy = products.find(p => p.id === productId);
    const checkoutItem = document.getElementById('checkout-item');
    
    checkoutItem.innerHTML = `
        <img src="${currentProductToBuy.image}" alt="${currentProductToBuy.name}" style="width: 150px; height: 150px; object-fit: cover; border-radius: 10px;">
        <div>
            <h3>${currentProductToBuy.name}</h3>
            <p class="product-price">${currentProductToBuy.price}</p>
            <p>${currentProductToBuy.description}</p>
        </div>
    `;
    
    navigateTo('pembelian');
}

function completePurchase() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    
    purchaseHistory.unshift({
        id: Math.floor(Math.random() * 1000) + 200,
        date: dateStr,
        item: currentProductToBuy.name,
        status: "Diproses",
        price: currentProductToBuy.price
    });
    
    renderHistory();
    alert('Terima kasih! Pembelian Anda sedang diproses.');
    navigateTo('riwayat');
}

function renderHistory() {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;

    historyList.innerHTML = purchaseHistory.map(item => `
        <div class="card" style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                <h4>${item.item}</h4>
                <p style="font-size: 0.9rem; opacity: 0.6;">Dipesan pada: ${item.date}</p>
                <p style="font-size: 0.8rem; margin-top: 0.5rem; color: ${item.status === 'Selesai' ? 'green' : 'orange'}; font-weight: 600;">${item.status}</p>
            </div>
            <div style="text-align: right;">
                <p class="product-price">${item.price}</p>
                <p style="font-size: 0.8rem; opacity: 0.5;">ID Pesanan: #MEB-${item.id}</p>
            </div>
        </div>
    `).join('');
}

// Scroll Effects
function checkScroll() {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        const currentView = Array.from(document.querySelectorAll('.view')).find(v => v.style.display !== 'none');
        if (currentView && currentView.id === 'view-home') {
            header.classList.remove('scrolled');
        }
    }

    // Reveal animations
    const reveals = document.querySelectorAll('[data-reveal]');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderHistory();
    window.addEventListener('scroll', checkScroll);
    checkScroll();
});
