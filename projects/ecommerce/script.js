// Products Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "Premium sound quality with noise cancellation. 30-hour battery life.",
        price: 79.99,
        icon: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Track your fitness, heart rate, and sleep. Water resistant.",
        price: 199.99,
        icon: "⌚"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        description: "Durable, water-resistant backpack with USB charging port.",
        price: 49.99,
        icon: "🎒"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        description: "Ergonomic design with adjustable DPI. Silent clicks.",
        price: 29.99,
        icon: "🖱️"
    },
    {
        id: 5,
        name: "USB-C Hub",
        description: "7-in-1 adapter with HDMI, USB 3.0, and SD card reader.",
        price: 39.99,
        icon: "🔌"
    },
    {
        id: 6,
        name: "Desk Lamp",
        description: "LED desk lamp with adjustable brightness and color temperature.",
        price: 34.99,
        icon: "💡"
    }
];

// Cart array
let cart = [];

// Load products when page loads
function loadProducts() {
    var grid = document.getElementById('productsGrid');
    
    if (!grid) {
        console.error('Products grid not found');
        return;
    }
    
    var html = '';
    
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        html += '<div class="product-card">';
        html += '<div class="product-image">' + product.icon + '</div>';
        html += '<div class="product-info">';
        html += '<h3 class="product-name">' + product.name + '</h3>';
        html += '<p class="product-description">' + product.description + '</p>';
        html += '<div class="product-price-row">';
        html += '<span class="product-price">$' + product.price.toFixed(2) + '</span>';
        html += '<button class="add-to-cart" onclick="addToCart(' + product.id + ')">';
        html += '<i class="fas fa-cart-plus"></i> Add';
        html += '</button>';
        html += '</div>';
        html += '</div>';
        html += '</div>';
    }
    
    grid.innerHTML = html;
}

// Add to cart
function addToCart(productId) {
    var product = null;
    
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    
    if (!product) {
        return;
    }
    
    var existingItem = null;
    
    for (var j = 0; j < cart.length; j++) {
        if (cart[j].id === productId) {
            existingItem = cart[j];
            break;
        }
    }
    
    if (existingItem) {
        existingItem.quantity = existingItem.quantity + 1;
    } else {
        cart.push({ 
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon,
            quantity: 1 
        });
    }
    
    updateCart();
    showNotification(product.name + ' added to cart!');
}

// Remove from cart
function removeFromCart(productId) {
    var newCart = [];
    
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    
    cart = newCart;
    updateCart();
}

// Update cart display
function updateCart() {
    var cartCount = document.getElementById('cartCount');
    var cartItems = document.getElementById('cartItems');
    var cartFooter = document.getElementById('cartFooter');
    var cartTotal = document.getElementById('cartTotal');
    
    if (!cartCount || !cartItems || !cartFooter || !cartTotal) {
        return;
    }
    
    var totalItems = 0;
    
    for (var i = 0; i < cart.length; i++) {
        totalItems = totalItems + cart[i].quantity;
    }
    
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartFooter.style.display = 'none';
    } else {
        var html = '';
        
        for (var j = 0; j < cart.length; j++) {
            var item = cart[j];
            html += '<div class="cart-item">';
            html += '<div class="cart-item-info">';
            html += '<h4>' + item.name + '</h4>';
            html += '<p>$' + item.price.toFixed(2) + ' × ' + item.quantity + '</p>';
            html += '</div>';
            html += '<button class="remove-btn" onclick="removeFromCart(' + item.id + ')">';
            html += '<i class="fas fa-trash"></i>';
            html += '</button>';
            html += '</div>';
        }
        
        cartItems.innerHTML = html;
        
        var total = 0;
        
        for (var k = 0; k < cart.length; k++) {
            total = total + (cart[k].price * cart[k].quantity);
        }
        
        cartTotal.textContent = '$' + total.toFixed(2);
        cartFooter.style.display = 'block';
    }
}

// Toggle cart sidebar
function toggleCart() {
    var overlay = document.getElementById('cartOverlay');
    var sidebar = document.getElementById('cartSidebar');
    
    if (overlay && sidebar) {
        if (overlay.classList.contains('active')) {
            overlay.classList.remove('active');
            sidebar.classList.remove('active');
        } else {
            overlay.classList.add('active');
            sidebar.classList.add('active');
        }
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        return;
    }
    
    var total = 0;
    
    for (var i = 0; i < cart.length; i++) {
        total = total + (cart[i].price * cart[i].quantity);
    }
    
    alert('Order placed successfully!\n\nTotal: $' + total.toFixed(2) + '\n\nThank you for shopping with ShopHub!');
    
    cart = [];
    updateCart();
    toggleCart();
}

// Show notification
function showNotification(message) {
    var notification = document.getElementById('notification');
    
    if (!notification) {
        return;
    }
    
    notification.textContent = message;
    notification.className = 'notification show';
    
    setTimeout(function() {
        notification.className = 'notification';
    }, 2000);
}

// Initialize when page loads
window.onload = function() {
    loadProducts();
    console.log('E-commerce app loaded successfully!');
};