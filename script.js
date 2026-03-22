// Sample data for initial products and videos
const initialProducts = [
    {
        id: 1,
        name: "Kanjeevaram Silk Saree",
        price: 8500,
        description: "Authentic Kanjeevaram silk saree with traditional temple border and rich zari work. Perfect for weddings and festivals. Pure mulberry silk.",
        image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=80",
        video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 2,
        name: "Banarasi Brocade Saree",
        price: 7200,
        description: "Luxurious Banarasi saree featuring intricate gold zari brocade work. Timeless elegance for special occasions.",
        image: "https://images.unsplash.com/photo-1613599201204-7e5bf0a786a3?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=80",
        video: ""
    },
    {
        id: 3,
        name: "Lehenga Choli Set",
        price: 12500,
        description: "Embroidered lehenga choli set with heavy stone work and dupatta. Perfect bridal wear with modern flair.",
        image: "https://images.unsplash.com/photo-1608251655308-d37466330617?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=80",
        video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 4,
        name: "Anarkali Suit",
        price: 4800,
        description: "Printed Anarkali suit with churidar and dupatta. Comfortable and stylish for parties and functions.",
        image: "https://images.unsplash.com/photo-1669272889846-e714bd1b8bfd?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=80",
        video: ""
    }
];

const initialVideos = [
    {
        id: 1,
        url: "https://www.youtube.com/embed/XrLwhuqYOyc",
        title: "Latest Saree Collection 2024"
    },
    {
        id: 2,
        url: "https://www.youtube.com/embed/abc123",
        title: "Wedding Lehenga Special"
    }
];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    hideLoader();
    initNavigation();
    loadData();
    setupEventListeners();
});

// Hide loading animation
function hideLoader() {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
    }, 500);
}

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Show selected page
            const pageId = link.dataset.page;
            pages.forEach(p => p.classList.remove('active'));
            document.getElementById(pageId).classList.add('active');
            
            // Close mobile menu
            document.querySelector('.nav-menu').classList.remove('active');
        });
    });

    // Mobile hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Data Management
function loadData() {
    let products = JSON.parse(localStorage.getItem('products')) || initialProducts;
    let videos = JSON.parse(localStorage.getItem('videos')) || initialVideos;
    
    // Save initial data if empty
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(products));
    }
    if (!localStorage.getItem('videos')) {
        localStorage.setItem('videos', JSON.stringify(videos));
    }
    
    renderProducts(products);
    renderVideos(videos);
    renderManageProducts(products);
    renderManageVideos(videos);
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

function saveVideos(videos) {
    localStorage.setItem('videos', JSON.stringify(videos));
}

// Render Products
function renderProducts(products) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image" style="background-image: url('${product.image}')"></div>
        <div class="card-content">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">₹${product.price.toLocaleString()}/-</div>
            <div class="btn-group">
                <button class="btn btn-details" onclick="showDetails(${product.id})">
                    <i class="fas fa-info-circle"></i> Details
                </button>
                <a href="https://wa.me/9381870850?text=Hi, I'm interested in ${encodeURIComponent(product.name)} priced at ₹${product.price}" 
                   class="btn btn-whatsapp" target="_blank">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
            </div>
        </div>
    `;
    return card;
}

// Render Videos
function renderVideos(videos) {
    const grid = document.getElementById('videos-grid');
    grid.innerHTML = '';
    
    videos.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.innerHTML = `
            <div class="video-thumbnail" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://img.youtube.com/vi/${getVideoId(video.url)}/mqdefault.jpg')"></div>
            <div class="card-content">
                <h3>${video.title || 'Fashion Video'}</h3>
                <div style="position: relative; height: 0; padding-bottom: 56.25%;">
                    <iframe src="${video.url}?rel=0" frameborder="0" allowfullscreen 
                             style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Get YouTube video ID
function getVideoId(url) {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : '';
}

// Details Modal
function showDetails(productId) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="modal-product-images">
            <img src="${product.image}" alt="${product.name}">
            ${product.video ? `<img src="https://img.youtube.com/vi/${getVideoId(product.video)}/0.jpg" alt="Video thumbnail">` : ''}
        </div>
        ${product.video ? `
            <iframe class="modal-video" src="${product.video}?rel=0" frameborder="0" allowfullscreen></iframe>
        ` : ''}
        <h2 class="modal-title">${product.name}</h2>
        <div class="modal-price">₹${product.price.toLocaleString()}/-</div>
        <p class="modal-desc">${product.description}</p>
        <a href="https://wa.me/9381870850?text=Hi, I'm interested in ${encodeURIComponent(product.name)} priced at ₹${product.price}. Please send more details." 
           class="btn btn-whatsapp" target="_blank">
            <i class="fab fa-whatsapp"></i> Get Deal on WhatsApp
        </a>
    `;
    
    document.getElementById('details-modal').style.display = 'block';
}

// Modal controls
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('details-modal').style.display = 'none';
});

window.addEventListener('click', (e) => {
    const modal = document.getElementById('details-modal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Admin Forms
function setupEventListeners() {
    // Add Product Form
    document.getElementById('add-product-form').addEventListener('submit', addProduct);
    
    // Add Video Form
    document.getElementById('add-video-form').addEventListener('submit', addVideo);
}

function addProduct(e) {
    e.preventDefault();
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('product-name').value,
        price: parseInt(document.getElementById('product-price').value),
        description: document.getElementById('product-desc').value,
        image: document.getElementById('product-image').value,
        video: document.getElementById('product-video').value || ''
    };
    
    products.push(newProduct);
    saveProducts(products);
    
    renderProducts(products);
    renderManageProducts(products);
    
    // Reset form
    e.target.reset();
    
    alert('Product added successfully!');
}

function addVideo(e) {
    e.preventDefault();
    
    const videos = JSON.parse(localStorage.getItem('videos')) || [];
    const newVideo = {
        id: Date.now(),
        url: document.getElementById('video-link').value,
        title: `Video ${videos.length + 1}`
    };
    
    videos.push(newVideo);
    saveVideos(videos);
    
    renderVideos(videos);
    renderManageVideos(videos);
    
    // Reset form
    e.target.reset();
    
    alert('Video added successfully!');
}

// Manage Products
function renderManageProducts(products) {
    const container = document.getElementById('manage-products');
    container.innerHTML = '';
    
    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'manage-item';
        item.innerHTML = `
            <span><strong>${product.name}</strong> - ₹${product.price}</span>
            <button class="delete-btn" onclick="deleteProduct(${product.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        `;
        container.appendChild(item);
    });
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id !== id);
        saveProducts(products);
        
        renderProducts(products);
        renderManageProducts(products);
    }
}

// Manage Videos
function renderManageVideos(videos) {
    const container = document.getElementById('manage-videos');
    container.innerHTML = '';
    
    videos.forEach(video => {
        const item = document.createElement('div');
        item.className = 'manage-item';
        item.innerHTML = `
            <span><strong>${video.title}</strong></span>
            <button class="delete-btn" onclick="deleteVideo(${video.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        `;
        container.appendChild(item);
    });
}

function deleteVideo(id) {
    if (confirm('Are you sure you want to delete this video?')) {
        let videos = JSON.parse(localStorage.getItem('videos')) || [];
        videos = videos.filter(v => v.id !== id);
        saveVideos(videos);
        
        renderVideos(videos);
        renderManageVideos(videos);
    }
}

