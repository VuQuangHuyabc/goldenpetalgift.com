// Cart Management System
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartCount();
    }

    loadCart() {
        const savedCart = localStorage.getItem('goldenPetalCart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('goldenPetalCart', JSON.stringify(this.cart));
    }

    addToCart(productId, productName, price, image, quantity = 1, variant = null) {
        // Check if item already exists in cart
        const existingItemIndex = this.cart.findIndex(item => 
            item.id === productId && (!variant || item.variant === variant)
        );

        if (existingItemIndex !== -1) {
            // Update quantity if item exists
            this.cart[existingItemIndex].quantity += quantity;
        } else {
            // Add new item to cart
            this.cart.push({
                id: productId,
                name: productName,
                price: price,
                image: image,
                quantity: quantity,
                variant: variant
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification('Product added to cart!');
    }

    removeFromCart(index) {
        this.cart.splice(index, 1);
        this.saveCart();
        this.updateCartCount();
    }

    updateQuantity(index, quantity) {
        if (quantity >= 1 && quantity <= 10) {
            this.cart[index].quantity = quantity;
            this.saveCart();
            this.updateCartCount();
        }
    }

    getCart() {
        return this.cart;
    }

    getCartCount() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    updateCartCount() {
        const cartCount = this.getCartCount();
        const cartBadges = document.querySelectorAll('#cartCount');
        cartBadges.forEach(badge => {
            badge.textContent = cartCount;
            badge.style.display = cartCount > 0 ? 'flex' : 'none';
        });
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartCount();
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #27ae60;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 9999;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize Cart Manager
const cartManager = new CartManager();

// Global functions for cart operations
function addToCart(productId, productName, price, image, quantity = 1, variant = null) {
    cartManager.addToCart(productId, productName, price, image, quantity, variant);
}

function getCart() {
    return cartManager.getCart();
}

function updateCartCount() {
    cartManager.updateCartCount();
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Newsletter subscription
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForms = document.querySelectorAll('form');
    newsletterForms.forEach(form => {
        if (form.querySelector('input[type="email"]') && form.querySelector('button[type="submit"]')) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('input[type="email"]').value;
                if (email) {
                    alert('Thank you for subscribing to our newsletter!');
                    this.reset();
                }
            });
        }
    });
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Image lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });
});

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone);
}

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Product image gallery functionality
function initImageGallery() {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // Update main image
                mainImage.src = this.src;
                
                // Update active thumbnail
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
}

// Initialize image gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initImageGallery();
});

// Product variant selection
function selectVariant(variant, element) {
    const variantOptions = document.querySelectorAll('.variant-option');
    variantOptions.forEach(option => {
        option.classList.remove('selected');
    });
    element.classList.add('selected');
}

// Quantity selector functionality
function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        let quantity = parseInt(quantityInput.value);
        if (quantity < 10) {
            quantityInput.value = quantity + 1;
        }
    }
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        let quantity = parseInt(quantityInput.value);
        if (quantity > 1) {
            quantityInput.value = quantity - 1;
        }
    }
}

// Search functionality
function searchProducts(query) {
    // This would implement actual search functionality
    console.log('Searching for:', query);
}

// Filter functionality
function filterProducts(filters) {
    // This would implement actual filtering functionality
    console.log('Applying filters:', filters);
}

// Sort functionality
function sortProducts(sortBy) {
    // This would implement actual sorting functionality
    console.log('Sorting by:', sortBy);
}

// Export for use in other scripts
window.cartManager = cartManager;
window.addToCart = addToCart;
window.getCart = getCart;
window.updateCartCount = updateCartCount;
window.selectVariant = selectVariant;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
