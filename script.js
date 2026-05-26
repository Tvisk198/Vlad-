document.addEventListener('DOMContentLoaded', () => {

    // --- ACCENT THEME PICKER (Dynamic CSS Variables) ---
    const colorOpts = document.querySelectorAll('.color-opt');
    const savedAccent = localStorage.getItem('lipstik_accent') || '#ff003c';

    const applyAccent = (color) => {
        document.documentElement.style.setProperty('--accent-color', color);
        let hoverColor = '#b3002a';
        if (color === '#00ff2a') hoverColor = '#00b31d';
        if (color === '#ffffff') hoverColor = '#cccccc';
        if (color === '#990000') hoverColor = '#5e0000';
        document.documentElement.style.setProperty('--accent-hover', hoverColor);

        colorOpts.forEach(opt => {
            if (opt.getAttribute('data-color') === color) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });
        localStorage.setItem('lipstik_accent', color);
    };

    applyAccent(savedAccent);

    colorOpts.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const color = e.target.getAttribute('data-color');
            applyAccent(color);
        });
    });

    // --- NAVBAR STICKY ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = window.innerWidth <= 768 ? '10px 20px' : '10px 40px';
            navbar.style.background = 'rgba(2, 2, 2, 0.9)';
        } else {
            navbar.style.padding = window.innerWidth <= 768 ? '15px 20px' : '20px 40px';
            navbar.style.background = 'rgba(2, 2, 2, 0.7)';
        }
    });

    // --- BURGER MENU ---
    const burgerBtn = document.getElementById('burger-open');
    const burgerMenu = document.getElementById('burger-menu');
    const burgerClose = document.getElementById('burger-close');
    const burgerAuth = document.getElementById('burger-auth');
    const burgerCart = document.getElementById('burger-cart');

    burgerBtn.addEventListener('click', () => burgerMenu.classList.add('active'));
    burgerClose.addEventListener('click', () => burgerMenu.classList.remove('active'));
    document.querySelectorAll('.b-link').forEach(link => {
        link.addEventListener('click', () => burgerMenu.classList.remove('active'));
    });

    // --- LOOKBOOK CAROUSEL ---
    const slides = document.querySelectorAll('.lookbook-slide');
    const prevBtn = document.getElementById('lookbook-prev');
    const nextBtn = document.getElementById('lookbook-next');
    let currentSlide = 0;

    const showSlide = (n) => {
        slides.forEach(slide => slide.classList.remove('active'));
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    };

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }

    // --- NEXT DROP COUNTDOWN ---
    const countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 5); 

    const updateCountdown = () => {
        const now = new Date().getTime();
        const difference = countdownDate - now;

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = d < 10 ? '0' + d : d;
        document.getElementById('hours').innerText = h < 10 ? '0' + h : h;
        document.getElementById('minutes').innerText = m < 10 ? '0' + m : m;
        document.getElementById('seconds').innerText = s < 10 ? '0' + s : s;
    };
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- DROPS REGISTRATION (PERSISTS TO LOCALSTORAGE) ---
    const signupBtn = document.getElementById('drop-signup-btn');
    if (!localStorage.getItem('lipstik_drop_emails_v6')) {
        localStorage.setItem('lipstik_drop_emails_v6', JSON.stringify([]));
    }

    signupBtn.addEventListener('click', () => {
        const emailInput = document.getElementById('drop-signup-email');
        const email = emailInput.value.trim();
        if(email.includes('@')) {
            let dropEmails = JSON.parse(localStorage.getItem('lipstik_drop_emails_v6'));
            if (!dropEmails.includes(email)) {
                dropEmails.push(email);
                localStorage.setItem('lipstik_drop_emails_v6', JSON.stringify(dropEmails));
            }
            alert('EMAIL REGISTERED. YOU WILL RECEIVE EARLY ACCESS INVITATION.');
            emailInput.value = '';
            renderAdminData(); 
        } else {
            alert('PLEASE ENTER A VALID EMAIL.');
        }
    });

    // --- INITIAL PRODUCTS DATA ---
    const defaultProducts = [
        { id: 'p1', name: "LIPSTIK 'DEMON' HOODIE", price: 3500, category: 'tops', imgFront: 'https://i.pinimg.com/736x/05/41/4b/05414b73c182d20679329c1a9edf2fd2.jpg', imgBack: 'https://i.pinimg.com/736x/4e/ff/7f/4eff7f1bc563d8c478587ba56efef8c3.jpg' },
        { id: 'p2', name: "9MICE RIPPED DENIM", price: 4200, category: 'outerwear', imgFront: 'https://i.pinimg.com/736x/cb/e6/d5/cbe6d52bf48a385187443ceb68b3120b.jpg', imgBack: 'https://i.pinimg.com/736x/3d/d5/0e/3dd50e3478e912425cbdd0ec51f592c6.jpg' },
        { id: 'p3', name: "OPIUM VAMP TRENCH", price: 6000, category: 'outerwear', imgFront: 'https://i.pinimg.com/736x/71/13/68/7113687cb9db0078caf17a5244e23dfe.jpg', imgBack: 'https://i.pinimg.com/736x/02/b4/77/02b477a9c696c4287ecd899341e7daff.jpg' },
        { id: 'p4', name: "DESTROYED GOTH KNIT", price: 2800, category: 'tops', imgFront: 'https://i.pinimg.com/736x/fd/51/1f/fd511f6b1fc83d6d251cdf2374319431.jpg', imgBack: 'https://i.pinimg.com/736x/c0/6b/97/c06b97fb011b836bad613fe3efb952fe.jpg' },
        { id: 'p5', name: "KAI PLUSH FUR COAT", price: 7500, category: 'outerwear', imgFront: 'https://i.pinimg.com/736x/e8/1f/bc/e81fbc74d5a1b2ae49f04056af169476.jpg', imgBack: 'https://i.pinimg.com/736x/fc/56/3f/fc563f567bbf75e50121e6aa52a99eaf.jpg' },
        { id: 'p6', name: "VIPERR TRUCKER CAP", price: 1500, category: 'accessories', imgFront: 'https://i.pinimg.com/736x/d2/39/82/d239826c5abd4ff239a270655fba9f76.jpg', imgBack: 'https://i.pinimg.com/736x/80/e1/33/80e133d3f329e2e1f3fba9e3bb7a92e7.jpg' }
    ];

    let products = [];
    try {
        products = JSON.parse(localStorage.getItem('lipstik_products_v7'));
    } catch(e) {
        products = null;
    }
    if (!products || !Array.isArray(products) || products.length === 0) {
        products = defaultProducts;
        localStorage.setItem('lipstik_products_v7', JSON.stringify(defaultProducts));
    }

    let users = [];
    try {
        users = JSON.parse(localStorage.getItem('lipstik_users_v7'));
    } catch(e) {
        users = null;
    }
    if (!users || !Array.isArray(users) || users.length === 0) {
        users = [{username: 'admin', password: 'Admin'}];
        localStorage.setItem('lipstik_users_v7', JSON.stringify(users));
    }

    let currentUser = localStorage.getItem('lipstik_currentUser_v7');

    let orders = [];
    try {
        orders = JSON.parse(localStorage.getItem('lipstik_orders_v6'));
    } catch(e) {
        orders = [];
    }
    if (!orders || !Array.isArray(orders)) {
        orders = [];
        localStorage.setItem('lipstik_orders_v6', JSON.stringify(orders));
    }

    let cart = [];
    try {
        cart = JSON.parse(localStorage.getItem('lipstik_cart_v6'));
    } catch(e) {
        cart = [];
    }
    if (!cart || !Array.isArray(cart)) {
        cart = [];
        localStorage.setItem('lipstik_cart_v6', JSON.stringify(cart));
    }

    // --- MULTICURRENCY ENGINE ---
    const currSelect = document.getElementById('curr-select');
    let currentCurrency = localStorage.getItem('lipstik_currency') || 'UAH';

    const formatPrice = (priceInUAH, currency = currentCurrency) => {
        if (currency === 'USD') {
            return Math.ceil(priceInUAH / 40) + ' USD';
        }
        if (currency === 'EUR') {
            return Math.ceil(priceInUAH / 43) + ' EUR';
        }
        return priceInUAH + ' UAH';
    };

    const applyCurrency = (currency) => {
        currentCurrency = currency;
        localStorage.setItem('lipstik_currency', currency);
        
        if (currSelect) {
            currSelect.value = currency;
        }

        renderCatalog();
        renderCart();
    };

    if (currSelect) {
        currSelect.addEventListener('change', (e) => {
            applyCurrency(e.target.value);
        });
    }

    // --- RENDER CATALOG & FILTERING ---
    const productGrid = document.getElementById('product-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentCategory = 'all';

    const renderCatalog = () => {
        productGrid.innerHTML = '';
        const filteredProducts = products.filter(p => currentCategory === 'all' || p.category === currentCategory);

        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #555;">NO ITEMS FOUND IN THIS CATEGORY.</p>';
            return;
        }

        filteredProducts.forEach(p => {
            const card = document.createElement('div');
            card.classList.add('product-card');
            card.setAttribute('data-id', p.id);
            card.setAttribute('data-name', p.name);
            card.setAttribute('data-price', p.price);
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${p.imgFront}" alt="Front" class="img-front">
                    <img src="${p.imgBack}" alt="Back" class="img-back">
                </div>
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <p class="price">${formatPrice(p.price)}</p>
                    <button class="add-to-cart">ADD TO CART</button>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Setup Add to Cart Listeners
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.product-card');
                addToCart({
                    id: card.getAttribute('data-id'),
                    name: card.getAttribute('data-name'),
                    price: parseInt(card.getAttribute('data-price')),
                    imgSrc: card.querySelector('.img-front').src
                });
                
                // Visual feedback
                const origTxt = btn.textContent;
                btn.textContent = 'ADDED!';
                btn.style.background = '#00ff2a';
                btn.style.color = '#000';
                setTimeout(() => {
                    btn.textContent = origTxt;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 1000);
            });
        });

        observeElements();
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            renderCatalog();
        });
    });

    // --- CAMERA-FLASH INTERSECTION OBSERVER ---
    const observeElements = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    entry.target.classList.add('camera-flash');
                    setTimeout(() => {
                        entry.target.classList.remove('camera-flash');
                    }, 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });
        
        document.querySelectorAll('.product-card, .section-header h2, .countdown-container h3').forEach(el => {
            observer.observe(el);
        });
    };

    // --- CART LOGIC ---
    const cartTrigger = document.getElementById('cart-open');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPriceElement = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    const saveCart = () => localStorage.setItem('lipstik_cart_v6', JSON.stringify(cart));

    const openCart = () => {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCart = () => {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    cartTrigger.addEventListener('click', openCart);
    burgerCart.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    const renderCart = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color:#666; text-align:center; margin-top:20px; font-weight: 600;">YOUR CART IS EMPTY</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price;
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <img src="${item.imgSrc}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>${formatPrice(item.price)}</p>
                        <button class="remove-item" data-index="${index}">REMOVE</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        cartCount.textContent = cart.length;
        totalPriceElement.textContent = formatPrice(total).replace(' UAH', '').replace(' USD', '').replace(' EUR', '');

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                cart.splice(index, 1);
                saveCart();
                renderCart();
            });
        });
    };

    const addToCart = (item) => {
        cart.push(item);
        saveCart();
        renderCart();
        openCart();
    };

    // --- SECURE GATEWAY METHOD & OSM DARK MAP ---
    const gatewayModal = document.getElementById('gateway-modal');
    const closeGateway = document.getElementById('close-gateway');
    const gatewayConnecting = document.getElementById('gateway-connecting');
    const gatewayFormWrap = document.getElementById('gateway-form-wrap');
    const cancelPaymentBtn = document.getElementById('cancel-payment-btn');
    const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
    const paymentAmountDisplay = document.getElementById('payment-amount-display');

    let leafletMap = null;
    let mapMarker = null;

    const initGatewayMap = () => {
        if (leafletMap) {
            setTimeout(() => {
                leafletMap.invalidateSize();
            }, 100);
            return;
        }

        // Initialize leaflet map centered on Kyiv
        leafletMap = L.map('map-container').setView([50.4501, 30.5234], 11);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(leafletMap);

        // Map Click Action
        leafletMap.on('click', (e) => {
            const { lat, lng } = e.latlng;
            const coordStr = `LAT: ${lat.toFixed(5)}, LNG: ${lng.toFixed(5)} // SECURED VECTOR`;
            document.getElementById('delivery-address').value = coordStr;

            if (mapMarker) {
                mapMarker.setLatLng(e.latlng);
            } else {
                mapMarker = L.marker(e.latlng).addTo(leafletMap);
            }
        });
    };

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('YOUR CART IS EMPTY!');
            return;
        }
        if (!currentUser) {
            alert('PLEASE LOG IN FIRST!');
            closeCart();
            document.getElementById('auth-modal').classList.add('active');
            return;
        }
        
        // Close Cart sidebar
        closeCart();

        // Calculate order sum in active currency
        const totalUAH = cart.reduce((sum, item) => sum + item.price, 0);
        paymentAmountDisplay.textContent = formatPrice(totalUAH);

        // Show gateway connection flow
        gatewayModal.classList.add('active');
        gatewayConnecting.style.display = 'flex';
        gatewayFormWrap.style.display = 'none';

        // Reset progress bar animation state
        const progressBar = document.querySelector('.connecting-bar');
        progressBar.style.animation = 'none';
        progressBar.offsetHeight; // Trigger reflow
        progressBar.style.animation = 'progress-load 1.5s linear forwards';

        setTimeout(() => {
            gatewayConnecting.style.display = 'none';
            gatewayFormWrap.style.display = 'block';
            initGatewayMap();
        }, 1500);
    });

    const closeGatewayModal = () => {
        gatewayModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeGateway.addEventListener('click', closeGatewayModal);
    cancelPaymentBtn.addEventListener('click', closeGatewayModal);

    // Format Card Fields
    document.getElementById('card-num').addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        let formatted = '';
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += ' ';
            formatted += val[i];
        }
        e.target.value = formatted;
    });

    document.getElementById('card-expiry').addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 2) {
            e.target.value = val.substring(0, 2) + '/' + val.substring(2, 4);
        } else {
            e.target.value = val;
        }
    });

    document.getElementById('card-cvv').addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
    });

    // Confirm Payment Submit Action
    confirmPaymentBtn.addEventListener('click', () => {
        const cardNum = document.getElementById('card-num').value.trim();
        const cardExpiry = document.getElementById('card-expiry').value.trim();
        const cardCvv = document.getElementById('card-cvv').value.trim();
        const deliveryAddress = document.getElementById('delivery-address').value.trim();

        if (cardNum.length < 19 || cardExpiry.length < 5 || cardCvv.length < 3 || deliveryAddress === '') {
            alert('ALL SECURE CHECKOUT FIELDS MUST BE COMPLETED VALIDLY.');
            return;
        }

        confirmPaymentBtn.textContent = 'TRANSACTION RUNNING...';
        confirmPaymentBtn.disabled = true;

        setTimeout(() => {
            // Aggregate cart items
            const counts = {};
            cart.forEach(item => {
                counts[item.name] = (counts[item.name] || 0) + 1;
            });
            const aggregatedItemsStr = Object.entries(counts)
                .map(([name, count]) => `${count}x ${name}`)
                .join(', ');

            const totalUAH = cart.reduce((sum, item) => sum + item.price, 0);

            // Record transaction order details
            const order = {
                user: currentUser,
                items: aggregatedItemsStr,
                total: formatPrice(totalUAH),
                address: deliveryAddress,
                date: new Date().toLocaleString()
            };

            orders.push(order);
            localStorage.setItem('lipstik_orders_v6', JSON.stringify(orders));

            alert('PAYMENT AUTHORIZED SUCCESSFULLY. WELCOME TO THE OPIUM COGNITIVE STATE.');
            
            // Reset input values
            document.getElementById('card-num').value = '';
            document.getElementById('card-expiry').value = '';
            document.getElementById('card-cvv').value = '';
            document.getElementById('delivery-address').value = '';
            if (mapMarker && leafletMap) {
                leafletMap.removeLayer(mapMarker);
                mapMarker = null;
            }

            cart = [];
            saveCart();
            renderCart();
            
            confirmPaymentBtn.textContent = 'CONFIRM PAYMENT';
            confirmPaymentBtn.disabled = false;
            
            closeGatewayModal();
            renderAdminData();
        }, 1500);
    });

    // --- AUTHENTICATION ---
    const authTrigger = document.getElementById('auth-open');
    const authModal = document.getElementById('auth-modal');
    const closeAuth = document.getElementById('close-auth');
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    const userInfoBlock = document.getElementById('user-info');
    const currentUserName = document.getElementById('current-user-name');
    const logoutBtn = document.getElementById('logout-btn');
    const adminPanelBtn = document.getElementById('admin-panel-btn');

    const updateAuthUI = () => {
        if (currentUser) {
            authTrigger.textContent = currentUser.toUpperCase();
            loginForm.classList.remove('active');
            regForm.classList.remove('active');
            document.querySelector('.auth-tabs').style.display = 'none';
            userInfoBlock.style.display = 'flex';
            currentUserName.textContent = 'WELCOME, ' + currentUser.toUpperCase();
            
            if (currentUser && currentUser.toLowerCase() === 'admin') {
                adminPanelBtn.style.display = 'block';
            } else {
                adminPanelBtn.style.display = 'none';
            }
        } else {
            authTrigger.textContent = 'ACCOUNT';
            document.querySelector('.auth-tabs').style.display = 'flex';
            userInfoBlock.style.display = 'none';
            authTabs[0].click();
        }
    };

    authTrigger.addEventListener('click', () => authModal.classList.add('active'));
    burgerAuth.addEventListener('click', () => authModal.classList.add('active'));
    closeAuth.addEventListener('click', () => authModal.classList.remove('active'));

    authTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            authTabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            const target = e.target.getAttribute('data-target');
            if(target === 'login'){
                loginForm.classList.add('active');
                regForm.classList.remove('active');
            } else {
                regForm.classList.add('active');
                loginForm.classList.remove('active');
            }
        });
    });

    regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('reg-username').value.trim();
        const password = document.getElementById('reg-password').value.trim();
        
        if(users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
            alert('USERNAME ALREADY TAKEN');
            return;
        }
        users.push({username, password});
        localStorage.setItem('lipstik_users_v7', JSON.stringify(users));
        alert('ACCOUNT CREATED. YOU CAN NOW LOGIN.');
        authTabs[0].click(); 
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value.trim();
        
        const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
        if(user) {
            currentUser = user.username;
            localStorage.setItem('lipstik_currentUser_v7', user.username);
            updateAuthUI();
            document.getElementById('login-username').value = '';
            document.getElementById('login-password').value = '';
            authModal.classList.remove('active');
        } else {
            alert('INVALID CREDENTIALS');
        }
    });

    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('lipstik_currentUser_v7');
        updateAuthUI();
        adminModal.classList.remove('active');
        authModal.classList.remove('active');
    });

    // --- ADMIN DASHBOARD ---
    const adminModal = document.getElementById('admin-modal');
    const closeAdmin = document.getElementById('close-admin');
    const addProductForm = document.getElementById('add-product-form');
    const usersTableBody = document.querySelector('#users-table tbody');
    const ordersTableBody = document.querySelector('#orders-table tbody');
    const subscribersTableBody = document.querySelector('#subscribers-table tbody');

    adminPanelBtn.addEventListener('click', () => {
        authModal.classList.remove('active');
        adminModal.classList.add('active');
        renderAdminData();
    });

    closeAdmin.addEventListener('click', () => {
        adminModal.classList.remove('active');
    });

    const renderAdminData = () => {
        usersTableBody.innerHTML = '';
        users.forEach(u => {
            usersTableBody.innerHTML += `<tr><td>${u.username}</td></tr>`;
        });
        
        ordersTableBody.innerHTML = '';
        orders.forEach(o => {
            ordersTableBody.innerHTML += `<tr><td>${o.user}</td><td>${o.items}</td><td>${o.total}</td><td>${o.address || 'N/A'}</td></tr>`;
        });

        subscribersTableBody.innerHTML = '';
        const subscribers = JSON.parse(localStorage.getItem('lipstik_drop_emails_v6')) || [];
        subscribers.forEach(email => {
            subscribersTableBody.innerHTML += `<tr><td>${email}</td></tr>`;
        });
    };

    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('prod-name').value;
        const price = parseInt(document.getElementById('prod-price').value);
        const category = document.getElementById('prod-category').value.toLowerCase().trim();
        const img1 = document.getElementById('prod-img1').value;
        const img2 = document.getElementById('prod-img2').value;

        const newProd = {
            id: 'p' + Date.now(),
            name, price, category, imgFront: img1, imgBack: img2
        };

        products.push(newProd);
        localStorage.setItem('lipstik_products_v7', JSON.stringify(products));
        alert('PRODUCT ADDED SUCCESSFULLY!');
        addProductForm.reset();
        renderCatalog();
        renderAdminData();
    });

    // --- UNDERGROUND CHAT SYSTEM ---
    const chatBox = document.getElementById('chat-box');
    const chatInput = document.getElementById('chat-msg-input');
    const chatSendBtn = document.getElementById('chat-send-btn');

    const defaultMessages = [
        { user: 'KAI_FAN_99', text: 'Opium aesthetic is absolutely crazy on this store!', time: '10:04 PM' },
        { user: 'MICE_HELL', text: 'Does anyone know when the next drop happens?', time: '10:15 PM' },
        { user: 'VIPERR_CLAN', text: 'Check out the countdown guys, 5 days left!', time: '10:17 PM' },
        { user: 'goth_angel', text: 'Already bought the Demon Hoodie, waiting for delivery.', time: '10:20 PM' }
    ];

    if (!localStorage.getItem('lipstik_chat_v6')) {
        localStorage.setItem('lipstik_chat_v6', JSON.stringify(defaultMessages));
    }

    const renderChat = () => {
        chatBox.innerHTML = '';
        const messages = JSON.parse(localStorage.getItem('lipstik_chat_v6'));
        messages.forEach(msg => {
            const msgEl = document.createElement('div');
            msgEl.classList.add('chat-msg');
            
            if (msg.user.toLowerCase() === 'admin') {
                msgEl.classList.add('admin-msg');
                msgEl.innerHTML = `
                    <span class="chat-msg-user">[LIPSTIK ADM]</span>
                    <span class="chat-msg-text">${msg.text}</span>
                    <span class="chat-msg-time">${msg.time}</span>
                `;
            } else {
                msgEl.innerHTML = `
                    <span class="chat-msg-user">${msg.user}</span>
                    <span class="chat-msg-text">${msg.text}</span>
                    <span class="chat-msg-time">${msg.time}</span>
                `;
            }
            chatBox.appendChild(msgEl);
        });
        chatBox.scrollTop = chatBox.scrollHeight; 
    };

    const sendChatMessage = () => {
        const text = chatInput.value.trim();
        if(text === '') return;

        const user = currentUser ? currentUser : 'ANONYMOUS';
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const messages = JSON.parse(localStorage.getItem('lipstik_chat_v6'));
        messages.push({ user, text, time });
        localStorage.setItem('lipstik_chat_v6', JSON.stringify(messages));
        
        chatInput.value = '';
        renderChat();
    };

    chatSendBtn.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') sendChatMessage();
    });

    // Chatbot auto simulation every 45 seconds
    const botNicknames = ['KAI_SHADOW', 'OPIUM_LORD', 'DEMON_BOY', 'VAMP_GIRL_9', 'NIMICE_FAN', 'VIPERR_SOLDIER', 'DARK_VOID_666'];
    const botMessages = [
        "drop is coming...",
        "someone sell me the demon hoodie plz",
        "kai style is insane",
        "opium era has begun",
        "9mice is cooking",
        "is the trench coat oversized?",
        "lipstik to the moon",
        "need the vamp choker",
        "is the drop limited?"
    ];

    const simulateBotMessage = () => {
        const messages = JSON.parse(localStorage.getItem('lipstik_chat_v6')) || [];
        const randomNick = botNicknames[Math.floor(Math.random() * botNicknames.length)];
        const randomMsg = botMessages[Math.floor(Math.random() * botMessages.length)];
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messages.push({ user: randomNick, text: randomMsg, time });
        localStorage.setItem('lipstik_chat_v6', JSON.stringify(messages));
        renderChat();
    };

    setInterval(simulateBotMessage, 45000);

    // --- EASTER EGG TERMINAL ---
    const terminalTrigger = document.getElementById('terminal-toggle-btn');
    const terminalSidebar = document.getElementById('terminal-sidebar');
    const terminalClose = document.getElementById('terminal-close');
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');

    terminalTrigger.addEventListener('click', () => {
        terminalSidebar.classList.add('open');
        terminalInput.focus();
    });

    terminalClose.addEventListener('click', () => {
        terminalSidebar.classList.remove('open');
    });

    const addTerminalLine = (text, isCommand = false) => {
        const line = document.createElement('div');
        if (isCommand) {
            line.innerHTML = `<span style="color:var(--accent-color); font-weight:bold;">&gt;_</span> ${text}`;
        } else {
            line.textContent = text;
        }
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    terminalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const cmd = terminalInput.value.trim().toLowerCase();
            if (cmd === '') return;
            
            addTerminalLine(terminalInput.value, true);
            terminalInput.value = '';

            if (cmd === 'help') {
                addTerminalLine("AVAILABLE COMMANDS:");
                addTerminalLine("  viperr - EXECUTE VIPERR PROTOCOL (BLOOD RED PROTOCOL)");
                addTerminalLine("  clear  - CLEAR TERMINAL LOGS");
                addTerminalLine("  drop   - ACCESS DECRYPTED DROP DATABASE STATUS");
            } else if (cmd === 'clear') {
                terminalOutput.innerHTML = '';
            } else if (cmd === 'drop') {
                addTerminalLine("[ ACCESSING LIPSTIK VAULT... ]");
                addTerminalLine("[ DB STATUS: ENCRYPTED // LOCK LEVEL: OPIUM ]");
                addTerminalLine("[ DECRYPT CODE REQUIRED. EXPECT CORRUPTION. ]");
            } else if (cmd === 'viperr') {
                addTerminalLine("[ INITIATING VIPERR PROTOCOL... ]");
                addTerminalLine("[ WARNING: SYSTEM SHAKE AND VOLTAGE GLITCH DETECTED ]");
                
                // Trigger visual glitch
                document.body.classList.add('glitch-active');
                document.querySelectorAll('h1, h2').forEach(el => el.classList.add('glitch-text-active'));

                setTimeout(() => {
                    document.body.classList.remove('glitch-active');
                    document.querySelectorAll('h1, h2').forEach(el => el.classList.remove('glitch-text-active'));
                    
                    // Switch to custom theme
                    applyAccent('#990000');
                    addTerminalLine("[ PROTOCOL COMPLETED. ACCENT SYSTEM CHANGED TO BLOOD RED. ]");
                }, 1200);
            } else {
                addTerminalLine(`SYSTEM LOG: ERROR - COMMAND '${cmd}' NOT FOUND. TYPE 'help'.`);
            }
        }
    });

    // Console ASCII Art Logo
    const logoAscii = `
 _      _____ _____   _____ _____ _____ _   __
| |    |_   _|  __ \\ /  ___|_   _|_   _| | / /
| |      | | | |  \\/ \\ \`--.  | |   | | | |/ / 
| |      | | | | __   \`--. \\ | |   | | |    \\ 
| |____ _| |_| |_\\ \\ /\\__/ / | |  _| |_| |\\  \\
\\_____/ \\___/ \\____/ \\____/  \\_/  \\___/\\_| \\_/
`;
    console.log("%c" + logoAscii + "\n[ OPIUM SYNDICATE // TERMINAL ACCESS ONLINE ]\n", "color: #ff003c; font-weight: bold; font-family: monospace; text-shadow: 0 0 5px rgba(255,0,60,0.5);");

    // Smooth anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            if(targetId) {
                const targetElement = document.getElementById(targetId);
                if(targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Bootstrap app
    applyCurrency(currentCurrency);
    updateAuthUI();
    renderChat();
    observeElements();

});
