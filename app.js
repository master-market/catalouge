// Product Catalog Application
class ProductCatalogApp {
    constructor() {
        this.productData = null;
        this.inquiryList = [];
        this.currentView = 'category';
        this.currentCategory = null;
        this.searchResults = [];
        this.currentProduct = null;
        
        this.init();
    }
    
    init() {
        // Load product data immediately
        this.loadProductData();
        
        // Setup event listeners after a brief delay to ensure DOM is ready
        setTimeout(() => {
            this.setupEventListeners();
            this.loadInquiryList();
            this.showCategoryView();
            console.log('Product Catalog initialized successfully');
        }, 500);
    }
    
    loadProductData() {
        // Enhanced product data with image types
        this.productData = {
            "company_info": {
                "name": "Master Market Limited",
                "phone": "44 7404 663604", 
                "email": "Marketmasters001@gmail.com"
            },
            "categories": {
                "Food Containers": {
                    "description": "Premium clear and black containers for professional food service",
                    "products": [
                        {
                            "name": "Chef Royale 500ml Container with Lid",
                            "sku": "22176",
                            "price": "£27.00",
                            "case_size": "250 pack", 
                            "color": "Clear",
                            "features": ["Secure lid", "Microwave safe", "Professional presentation"],
                            "pallet_count": 40,
                            "image_type": "clear_container"
                        },
                        {
                            "name": "Chef Royale 650ml Container with Lid",
                            "sku": "22177", 
                            "price": "£28.00",
                            "case_size": "250 pack",
                            "color": "Clear",
                            "features": ["Secure lid", "Microwave safe", "Professional presentation"],
                            "pallet_count": 40,
                            "image_type": "clear_container"
                        },
                        {
                            "name": "Chef Royale 750ml Container with Lid",
                            "sku": "22178",
                            "price": "£30.00",
                            "case_size": "250 pack",
                            "color": "Clear", 
                            "features": ["Secure lid", "Microwave safe", "Professional presentation"],
                            "pallet_count": 40,
                            "image_type": "clear_container"
                        },
                        {
                            "name": "Chef Royale 1000ml Container with Lid", 
                            "sku": "22179",
                            "price": "£32.00",
                            "case_size": "250 pack",
                            "color": "Clear",
                            "features": ["Secure lid", "Microwave safe", "Professional presentation"],
                            "pallet_count": 40,
                            "image_type": "clear_container"
                        },
                        {
                            "name": "RO24 Circle Black Container with Lid",
                            "sku": "21739",
                            "price": "£20.00",
                            "case_size": "150 pack",
                            "color": "Black",
                            "features": ["Premium black finish", "Leak-proof design", "Professional appearance"],
                            "pallet_count": 40,
                            "image_type": "black_container"
                        },
                        {
                            "name": "RE28 Rect Black Container with Lid",
                            "sku": "21740", 
                            "price": "£25.00",
                            "case_size": "150 pack",
                            "color": "Black",
                            "features": ["Premium black finish", "Rectangular shape", "Secure fitting lid"],
                            "pallet_count": 40,
                            "image_type": "black_container"
                        },
                        {
                            "name": "RE58 Rect Black Container with Lid",
                            "sku": "21743",
                            "price": "£50.00",
                            "case_size": "150 pack",
                            "color": "Black",
                            "features": ["Large capacity", "Premium finish", "Commercial grade"],
                            "pallet_count": 40,
                            "image_type": "black_container"
                        }
                    ]
                },
                "Bagasse Eco-Friendly": {
                    "description": "100% biodegradable and compostable packaging made from sugarcane fiber",
                    "products": [
                        {
                            "name": "7\" Plate Bagasse",
                            "sku": "22490",
                            "price": "£17.00", 
                            "case_size": "500 pcs",
                            "color": "Natural White",
                            "features": ["100% compostable", "Microwave safe", "Grease resistant"],
                            "pallet_count": 69,
                            "image_type": "bagasse_plate"
                        },
                        {
                            "name": "9\" Plate Bagasse",
                            "sku": "22491",
                            "price": "£25.00",
                            "case_size": "500 pcs",
                            "color": "Natural White", 
                            "features": ["100% compostable", "Microwave safe", "Grease resistant"],
                            "pallet_count": 56,
                            "image_type": "bagasse_plate"
                        },
                        {
                            "name": "10\" Plate Bagasse",
                            "sku": "22492", 
                            "price": "£32.00",
                            "case_size": "500 pcs",
                            "color": "Natural White",
                            "features": ["100% compostable", "Microwave safe", "Large dinner size"],
                            "pallet_count": 44,
                            "image_type": "bagasse_plate"
                        },
                        {
                            "name": "350ml Bowl Bagasse", 
                            "sku": "22488",
                            "price": "£38.00",
                            "case_size": "1000 pcs",
                            "color": "Natural White",
                            "features": ["12 oz capacity", "Perfect for soups", "Leak resistant"],
                            "pallet_count": 42,
                            "image_type": "bagasse_plate"
                        },
                        {
                            "name": "500ml Bowl Bagasse",
                            "sku": "22489",
                            "price": "£32.00",
                            "case_size": "750 pcs", 
                            "color": "Natural White",
                            "features": ["17 oz capacity", "Deep bowl design", "Eco-friendly"],
                            "pallet_count": null,
                            "image_type": "bagasse_plate"
                        },
                        {
                            "name": "800ml Clamshell Bagasse",
                            "sku": "22483",
                            "price": "£21.00",
                            "case_size": "250 pcs",
                            "color": "Natural White",
                            "features": ["Hinged lid design", "Takeaway ready", "Compostable"],
                            "pallet_count": 60,
                            "image_type": "bagasse_plate"
                        },
                        {
                            "name": "1000ml Clamshell Bagasse", 
                            "sku": "22484",
                            "price": "£22.00",
                            "case_size": "250 pcs",
                            "color": "Natural White",
                            "features": ["Large capacity", "Secure closure", "Eco-friendly"],
                            "pallet_count": 54,
                            "image_type": "bagasse_plate"
                        }
                    ]
                },
                "Industrial Towels": {
                    "description": "High-quality centrefeed towel rolls for commercial hygiene needs",
                    "products": [
                        {
                            "name": "Hygiene Eco Centrefeed Towel Roll Blue 43m",
                            "sku": "AFH-4009",
                            "price": "£5.50",
                            "case_size": "6 rolls",
                            "color": "Blue",
                            "features": ["2-ply quality", "43m length", "Cost effective"],
                            "pallet_count": 91,
                            "image_type": "blue_towel_roll"
                        },
                        {
                            "name": "Beta Eco Centrefeed Towel Roll Blue 50m",
                            "sku": "23134",
                            "price": "£6.00", 
                            "case_size": "6 rolls",
                            "color": "Blue",
                            "features": ["2-ply quality", "50m length", "Enhanced absorbency"],
                            "pallet_count": 91,
                            "image_type": "blue_towel_roll"
                        },
                        {
                            "name": "Hygiene Premium Centrefeed Towel Roll Blue 120m",
                            "sku": "AFH-4002", 
                            "price": "£10.00",
                            "case_size": "6 rolls",
                            "color": "Blue",
                            "features": ["Premium 2-ply", "120m length", "Maximum value"],
                            "pallet_count": 84,
                            "image_type": "blue_towel_roll"
                        },
                        {
                            "name": "Hygiene Eco Centrefeed Towel Roll White 40m",
                            "sku": "AFH-4031",
                            "price": "£5.50",
                            "case_size": "6 rolls",
                            "color": "White", 
                            "features": ["2-ply quality", "40m length", "Versatile use"],
                            "pallet_count": 91,
                            "image_type": "blue_towel_roll"
                        }
                    ]
                },
                "Sauce Cups": {
                    "description": "Convenient portion control containers with secure hinge lids",
                    "products": [
                        {
                            "name": "Delipots 1oz Hinge Plastic Sauce Pots",
                            "sku": "21309",
                            "price": "£40.00",
                            "case_size": "1000 pcs",
                            "color": "Clear",
                            "features": ["1oz capacity", "Hinge lid design", "Portion control"],
                            "pallet_count": null,
                            "image_type": "sauce_cup"
                        },
                        {
                            "name": "Delipots 2oz Hinge Plastic Sauce Pots", 
                            "sku": "21776",
                            "price": "£18.00",
                            "case_size": "1000 pcs",
                            "color": "Clear",
                            "features": ["2oz capacity", "Secure closure", "Cost effective"],
                            "pallet_count": null,
                            "image_type": "sauce_cup"
                        },
                        {
                            "name": "Delipots 4oz Hinge Plastic Sauce Pots",
                            "sku": "21311",
                            "price": "£28.00",
                            "case_size": "1000 pcs", 
                            "color": "Clear",
                            "features": ["4oz capacity", "Large size", "Multi-purpose use"],
                            "pallet_count": null,
                            "image_type": "sauce_cup"
                        }
                    ]
                },
                "Paper Bags": {
                    "description": "Eco-friendly kraft paper bags for takeaway and retail use",
                    "products": [
                        {
                            "name": "SOS Medium Internal Craft Brown Handle Bags",
                            "sku": "12285",
                            "price": "£22.00", 
                            "case_size": "Various",
                            "color": "Brown",
                            "features": ["Handle design", "Medium size", "Sturdy construction"],
                            "pallet_count": null,
                            "image_type": "paper_bag"
                        },
                        {
                            "name": "SOS Large Brown Paper Bag 28x17x29cm",
                            "sku": "22339",
                            "price": "£22.00",
                            "case_size": "250 pcs",
                            "color": "Brown",
                            "features": ["Large capacity", "70gr weight", "Professional quality"], 
                            "pallet_count": 64,
                            "image_type": "paper_bag"
                        },
                        {
                            "name": "SOS XL Brown Paper Bag 32x22x26cm",
                            "sku": "22338",
                            "price": "£22.00",
                            "case_size": "150 pcs",
                            "color": "Brown",
                            "features": ["Extra large", "Heavy duty", "Bulk orders"],
                            "pallet_count": null,
                            "image_type": "paper_bag"
                        }
                    ]
                },
                "Foil Trays": {
                    "description": "Premium aluminum foil trays perfect for hot food service and catering",
                    "products": [
                        {
                            "name": "No 2 Premium Foil Tray",
                            "sku": "12188", 
                            "price": "£35.00",
                            "case_size": "1000 pcs",
                            "color": "Silver",
                            "features": ["Heat resistant", "Oven safe", "Disposable convenience"],
                            "pallet_count": null,
                            "image_type": "foil_tray"
                        },
                        {
                            "name": "No 6a Premium Foil Tray",
                            "sku": "12190",
                            "price": "£30.00", 
                            "case_size": "500 pcs",
                            "color": "Silver",
                            "features": ["Medium size", "Versatile use", "Professional grade"],
                            "pallet_count": null,
                            "image_type": "foil_tray"
                        },
                        {
                            "name": "No9 9x9 Deep Square Premium Foil Tray",
                            "sku": "22860",
                            "price": "£32.00",
                            "case_size": "200 pcs",
                            "color": "Silver",
                            "features": ["Deep dish design", "Square shape", "Large capacity"], 
                            "pallet_count": null,
                            "image_type": "foil_tray"
                        },
                        {
                            "name": "No9 9x9 Shallow Square Premium Foil Tray",
                            "sku": "22979",
                            "price": "£30.00",
                            "case_size": "200 pcs",
                            "color": "Silver",
                            "features": ["Shallow design", "Perfect for appetizers", "Professional presentation"],
                            "pallet_count": null,
                            "image_type": "foil_tray"
                        }
                    ]
                }
            }
        };
    }
    
    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Category cards - delegate event handling
        document.addEventListener('click', (e) => {
            // Category card clicks
            const categoryCard = e.target.closest('.category-card');
            if (categoryCard) {
                e.preventDefault();
                const category = categoryCard.getAttribute('data-category');
                console.log('Category clicked:', category);
                this.showProductView(category);
                return;
            }
            
            // Product card clicks
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                e.preventDefault();
                const sku = productCard.getAttribute('data-product-sku');
                console.log('Product clicked, SKU:', sku);
                this.handleProductClick(sku);
                return;
            }
            
            // Product image zoom clicks
            if (e.target.classList.contains('product-image-large')) {
                e.preventDefault();
                this.showImageZoom(e.target);
                return;
            }
            
            // Image zoom overlay clicks
            if (e.target.classList.contains('image-zoom-overlay')) {
                e.preventDefault();
                this.hideImageZoom();
                return;
            }
            
            // Back to categories button
            if (e.target.id === 'backToCategories' || e.target.closest('#backToCategories')) {
                e.preventDefault();
                console.log('Back to categories clicked');
                this.showCategoryView();
                return;
            }
            
            // Back from search button
            if (e.target.id === 'backFromSearch' || e.target.closest('#backFromSearch')) {
                e.preventDefault();
                this.showCategoryView();
                return;
            }
            
            // Search button
            if (e.target.id === 'searchBtn' || e.target.closest('#searchBtn')) {
                e.preventDefault();
                console.log('Search button clicked');
                this.performSearch();
                return;
            }
            
            // Inquiry button
            if (e.target.id === 'inquiryBtn' || e.target.closest('#inquiryBtn')) {
                e.preventDefault();
                console.log('Inquiry button clicked');
                this.showInquiryModal();
                return;
            }
            
            // Modal close buttons
            if (e.target.id === 'closeModal') {
                e.preventDefault();
                this.hideModal('productModal');
                return;
            }
            
            if (e.target.id === 'closeInquiryModal') {
                e.preventDefault();
                this.hideModal('inquiryModal');
                return;
            }
            
            if (e.target.id === 'closeContactModal') {
                e.preventDefault();
                this.hideModal('contactModal');
                return;
            }
            
            // Add to inquiry button
            if (e.target.id === 'addToInquiry') {
                e.preventDefault();
                this.addToInquiry();
                return;
            }
            
            // Request quote button
            if (e.target.id === 'requestQuote') {
                e.preventDefault();
                this.showContactModal();
                return;
            }
            
            // Clear inquiry button
            if (e.target.id === 'clearInquiry') {
                e.preventDefault();
                this.clearInquiryList();
                return;
            }
            
            // Submit inquiry button
            if (e.target.id === 'submitInquiry') {
                e.preventDefault();
                this.submitInquiry();
                return;
            }
            
            // Floating contact button
            if (e.target.id === 'floatingContact' || e.target.closest('#floatingContact')) {
                e.preventDefault();
                this.showContactModal();
                return;
            }
            
            // Inquiry remove buttons
            if (e.target.classList.contains('inquiry-remove')) {
                e.preventDefault();
                const index = parseInt(e.target.getAttribute('data-index'));
                this.removeFromInquiry(index);
                return;
            }
            
            // Modal overlay clicks
            if (e.target.classList.contains('modal-overlay')) {
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.hideModal(modal.id);
                }
                return;
            }
        });
        
        // Search input enter key
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch();
                }
            });
        }
        
        // Form submission
        const quoteForm = document.getElementById('quoteForm');
        if (quoteForm) {
            quoteForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitQuoteForm();
            });
        }
        
        // Escape key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const activeModal = document.querySelector('.modal:not(.hidden)');
                if (activeModal) {
                    this.hideModal(activeModal.id);
                }
                
                const imageZoom = document.querySelector('.image-zoom-overlay:not(.hidden)');
                if (imageZoom) {
                    this.hideImageZoom();
                }
            }
        });
        
        console.log('Event listeners setup completed');
    }
    
    handleProductClick(sku) {
        console.log('Looking for product with SKU:', sku);
        
        // Find the product by SKU
        let foundProduct = null;
        let productCategory = null;
        
        Object.entries(this.productData.categories).forEach(([categoryName, categoryData]) => {
            const product = categoryData.products.find(p => p.sku === sku);
            if (product) {
                foundProduct = {...product, category: categoryName};
                productCategory = categoryName;
            }
        });
        
        if (foundProduct) {
            console.log('Found product:', foundProduct.name);
            this.showProductModal(foundProduct);
        } else {
            console.error('Product not found for SKU:', sku);
        }
    }
    
    showCategoryView() {
        this.currentView = 'category';
        
        const categoryView = document.getElementById('categoryView');
        const productView = document.getElementById('productView');
        const searchView = document.getElementById('searchView');
        
        if (categoryView) categoryView.classList.add('active');
        if (productView) productView.classList.remove('active');
        if (searchView) searchView.classList.remove('active');
        
        // Clear search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = '';
        
        console.log('Category view activated');
    }
    
    showProductView(categoryName) {
        console.log('Showing product view for:', categoryName);
        
        if (!this.productData || !this.productData.categories[categoryName]) {
            console.error('Category not found:', categoryName);
            return;
        }
        
        this.currentView = 'product';
        this.currentCategory = categoryName;
        
        const categoryView = document.getElementById('categoryView');
        const productView = document.getElementById('productView');
        const searchView = document.getElementById('searchView');
        
        if (categoryView) categoryView.classList.remove('active');
        if (productView) productView.classList.add('active');
        if (searchView) searchView.classList.remove('active');
        
        // Update header
        const categoryTitle = document.getElementById('categoryTitle');
        const categoryDescription = document.getElementById('categoryDescription');
        
        if (categoryTitle) categoryTitle.textContent = categoryName;
        if (categoryDescription) {
            categoryDescription.textContent = this.productData.categories[categoryName].description;
        }
        
        // Render products
        const products = this.productData.categories[categoryName].products;
        console.log('Rendering products:', products.length);
        this.renderProducts(products, 'productGrid');
    }
    
    showSearchView(query, results) {
        this.currentView = 'search';
        this.searchResults = results;
        
        const categoryView = document.getElementById('categoryView');
        const productView = document.getElementById('productView');
        const searchView = document.getElementById('searchView');
        
        if (categoryView) categoryView.classList.remove('active');
        if (productView) productView.classList.remove('active');
        if (searchView) searchView.classList.add('active');
        
        // Update header
        const searchTitle = document.getElementById('searchTitle');
        const searchDescription = document.getElementById('searchDescription');
        
        if (searchTitle) searchTitle.textContent = `Search Results for "${query}"`;
        if (searchDescription) {
            searchDescription.textContent = `Found ${results.length} product(s) matching your search`;
        }
        
        // Render results
        this.renderProducts(results, 'searchResults');
    }
    
    performSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;
        
        const query = searchInput.value.trim().toLowerCase();
        if (!query) return;
        
        console.log('Performing search for:', query);
        
        const results = [];
        
        // Search through all categories and products
        Object.entries(this.productData.categories).forEach(([categoryName, categoryData]) => {
            categoryData.products.forEach(product => {
                const searchableText = [
                    product.name,
                    product.sku,
                    categoryName,
                    ...product.features
                ].join(' ').toLowerCase();
                
                if (searchableText.includes(query)) {
                    results.push({...product, category: categoryName});
                }
            });
        });
        
        console.log('Search results:', results.length);
        this.showSearchView(query, results);
    }
    
    renderProducts(products, containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        console.log('Rendering products to container:', containerId, 'Count:', products.length);
        
        if (products.length === 0) {
            container.innerHTML = '<div class="loading">No products found</div>';
            return;
        }
        
        container.innerHTML = products.map(product => {
            const isEco = product.category === 'Bagasse Eco-Friendly' || 
                         (this.currentCategory === 'Bagasse Eco-Friendly');
            
            const imageClass = this.getProductImageClass(product);
            
            return `
                <div class="product-card ${isEco ? 'eco' : ''}" data-product-sku="${product.sku}">
                    <div class="product-image ${imageClass}">
                        ${isEco ? '<div class="eco-badge">ECO</div>' : ''}
                    </div>
                    <div class="product-content">
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-sku">SKU: ${product.sku}</div>
                        <div class="product-price">${product.price}</div>
                        <div class="product-case">${product.case_size}</div>
                        <div class="product-features">
                            ${product.features.slice(0, 2).map(feature => 
                                `<span class="feature-tag">${feature}</span>`
                            ).join('')}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        console.log('Products rendered successfully');
    }
    
    getProductImageClass(product) {
        // Use the image_type from product data if available
        if (product.image_type) {
            switch (product.image_type) {
                case 'clear_container': return 'clear-container';
                case 'black_container': return 'black-container';
                case 'bagasse_plate': return 'bagasse';
                case 'blue_towel_roll': return 'towels';
                case 'sauce_cup': return 'sauce';
                case 'paper_bag': return 'paper';
                case 'foil_tray': return 'foil';
            }
        }
        
        // Fallback logic based on product name
        const name = product.name.toLowerCase();
        if (name.includes('bagasse')) return 'bagasse';
        if (name.includes('towel')) return 'towels';
        if (name.includes('foil')) return 'foil';
        if (name.includes('sauce') || name.includes('pot')) return 'sauce';
        if (name.includes('bag')) return 'paper';
        if (product.color === 'Black') return 'black-container';
        return 'clear-container';
    }
    
    showProductModal(product) {
        console.log('Showing product modal for:', product.name);
        
        const modal = document.getElementById('productModal');
        if (!modal) {
            console.error('Product modal not found');
            return;
        }
        
        // Update modal content
        this.setElementText('modalProductName', product.name);
        this.setElementText('modalProductSku', product.sku);
        this.setElementText('modalProductColor', product.color);
        this.setElementText('modalProductPrice', product.price);
        this.setElementText('modalProductCase', `per ${product.case_size}`);
        
        // Update features
        const featuresList = document.getElementById('modalProductFeatures');
        if (featuresList) {
            featuresList.innerHTML = product.features.map(feature => 
                `<li>${feature}</li>`
            ).join('');
        }
        
        // Update pallet info
        const palletInfo = document.getElementById('modalPalletInfo');
        if (palletInfo) {
            if (product.pallet_count) {
                palletInfo.style.display = 'block';
                this.setElementText('modalPalletCount', product.pallet_count);
            } else {
                palletInfo.style.display = 'none';
            }
        }
        
        // Update product image
        const imageElement = document.getElementById('modalProductImage');
        if (imageElement) {
            const imageClass = this.getProductImageClass(product);
            imageElement.className = `product-image-large ${imageClass}`;
            imageElement.innerHTML = ''; // Clear any icon content for real images
        }
        
        // Store current product for actions
        this.currentProduct = product;
        
        this.showModal('productModal');
    }
    
    showImageZoom(imageElement) {
        // Create zoom overlay if it doesn't exist
        let zoomOverlay = document.getElementById('imageZoomOverlay');
        if (!zoomOverlay) {
            zoomOverlay = document.createElement('div');
            zoomOverlay.id = 'imageZoomOverlay';
            zoomOverlay.className = 'image-zoom-overlay hidden';
            document.body.appendChild(zoomOverlay);
        }
        
        // Get the background image URL
        const computedStyle = window.getComputedStyle(imageElement);
        const backgroundImage = computedStyle.backgroundImage;
        
        if (backgroundImage && backgroundImage !== 'none') {
            const imageUrl = backgroundImage.slice(5, -2); // Remove 'url("' and '")'
            
            zoomOverlay.innerHTML = `<img class="zoomed-image" src="${imageUrl}" alt="Product Image">`;
            zoomOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }
    
    hideImageZoom() {
        const zoomOverlay = document.getElementById('imageZoomOverlay');
        if (zoomOverlay) {
            zoomOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }
    
    setElementText(id, text) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }
    
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            console.log('Modal shown:', modalId);
        } else {
            console.error('Modal not found:', modalId);
        }
    }
    
    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            console.log('Modal hidden:', modalId);
        }
    }
    
    addToInquiry() {
        const product = this.currentProduct;
        if (!product) {
            console.error('No current product to add to inquiry');
            return;
        }
        
        // Check if already in inquiry list
        const exists = this.inquiryList.find(item => item.sku === product.sku);
        if (exists) {
            alert('Product already in inquiry list');
            return;
        }
        
        // Add to inquiry list
        this.inquiryList.push({
            name: product.name,
            sku: product.sku,
            price: product.price,
            case_size: product.case_size
        });
        
        // Update UI
        this.updateInquiryCounter();
        
        // Show success message
        this.showSuccessMessage('Product added to inquiry list!');
        
        // Hide modal
        this.hideModal('productModal');
        
        console.log('Product added to inquiry:', product.name, 'Total items:', this.inquiryList.length);
    }
    
    showInquiryModal() {
        console.log('Showing inquiry modal, items:', this.inquiryList.length);
        this.renderInquiryList();
        this.showModal('inquiryModal');
    }
    
    renderInquiryList() {
        const container = document.getElementById('inquiryList');
        if (!container) return;
        
        if (this.inquiryList.length === 0) {
            container.innerHTML = '<p class="empty-state">No products in your inquiry list yet.</p>';
            return;
        }
        
        container.innerHTML = this.inquiryList.map((item, index) => `
            <div class="inquiry-item">
                <div class="inquiry-product">
                    <div class="inquiry-name">${item.name}</div>
                    <div class="inquiry-price">${item.price} per ${item.case_size}</div>
                </div>
                <button class="inquiry-remove" data-index="${index}">
                    ×
                </button>
            </div>
        `).join('');
    }
    
    removeFromInquiry(index) {
        this.inquiryList.splice(index, 1);
        this.updateInquiryCounter();
        this.renderInquiryList();
        console.log('Removed item from inquiry, remaining:', this.inquiryList.length);
    }
    
    clearInquiryList() {
        if (this.inquiryList.length === 0) return;
        
        if (confirm('Are you sure you want to clear the inquiry list?')) {
            this.inquiryList = [];
            this.updateInquiryCounter();
            this.renderInquiryList();
        }
    }
    
    submitInquiry() {
        if (this.inquiryList.length === 0) {
            alert('No products in inquiry list');
            return;
        }
        
        // Hide inquiry modal and show contact modal
        this.hideModal('inquiryModal');
        this.showContactModal();
    }
    
    showContactModal() {
        console.log('Showing contact modal');
        this.showModal('contactModal');
    }
    
    submitQuoteForm() {
        // Simulate form submission
        this.showSuccessMessage('Quote request submitted successfully! We will contact you within 24 hours.');
        
        // Clear form
        const form = document.getElementById('quoteForm');
        if (form) form.reset();
        
        // Hide modal
        this.hideModal('contactModal');
        
        // Clear inquiry list after successful quote request
        this.inquiryList = [];
        this.updateInquiryCounter();
    }
    
    updateInquiryCounter() {
        const counter = document.getElementById('inquiryCount');
        if (counter) {
            counter.textContent = this.inquiryList.length;
        }
    }
    
    loadInquiryList() {
        this.inquiryList = [];
        this.updateInquiryCounter();
    }
    
    showSuccessMessage(message) {
        // Create success message element
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        
        // Add to top of main content
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.insertBefore(successDiv, mainContent.firstChild);
            
            // Remove after 3 seconds
            setTimeout(() => {
                if (successDiv.parentNode) {
                    successDiv.remove();
                }
            }, 3000);
        }
    }
}

// Initialize application when DOM is loaded
window.app = null;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing product catalog...');
    window.app = new ProductCatalogApp();
});