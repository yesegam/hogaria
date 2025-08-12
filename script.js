document.addEventListener('DOMContentLoaded', function() {
    // Variables
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');
    const header = document.querySelector('.header');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productsGrid = document.querySelector('.products-grid');
    
    // Datos de productos (simulados)
    const products = [
        // Lencería (15 productos)
        { id: 1, name: 'Colcha doble Faz', category: 'lenceria', price: 80000, image: 'assets/images/colcha doble faz.png' },
        { id: 2, name: 'Edredón de plumas', category: 'lenceria', price: 129.99, image: 'https://via.placeholder.com/300x200?text=Edredón' },
        { id: 3, name: 'Funda nórdica algodón', category: 'lenceria', price: 59.99, image: 'https://via.placeholder.com/300x200?text=Funda+Nórdica' },
        { id: 4, name: 'Juego de toallas baño', category: 'lenceria', price: 49.99, image: 'https://via.placeholder.com/300x200?text=Toallas' },
        { id: 5, name: 'Almohadas memory foam', category: 'lenceria', price: 39.99, image: 'https://via.placeholder.com/300x200?text=Almohadas' },
        { id: 6, name: 'Cubrecolchón protector', category: 'lenceria', price: 45.99, image: 'https://via.placeholder.com/300x200?text=Cubrecolchón' },
        { id: 7, name: 'Cortinas blackout', category: 'lenceria', price: 69.99, image: 'https://via.placeholder.com/300x200?text=Cortinas' },
        { id: 8, name: 'Mantas térmicas', category: 'lenceria', price: 55.99, image: 'https://via.placeholder.com/300x200?text=Mantas' },
        { id: 9, name: 'Juego de cojines decorativos', category: 'lenceria', price: 35.99, image: 'https://via.placeholder.com/300x200?text=Cojines' },
        { id: 10, name: 'Fundas para almohadas', category: 'lenceria', price: 19.99, image: 'https://via.placeholder.com/300x200?text=Fundas+Almohadas' },
        { id: 11, name: 'Toallas de playa', category: 'lenceria', price: 29.99, image: 'https://via.placeholder.com/300x200?text=Toallas+Playa' },
        { id: 12, name: 'Sábanas ajustables', category: 'lenceria', price: 42.99, image: 'https://via.placeholder.com/300x200?text=Sábanas+Ajustables' },
        { id: 13, name: 'Colcha decorativa', category: 'lenceria', price: 75.99, image: 'https://via.placeholder.com/300x200?text=Colcha' },
        { id: 14, name: 'Juego de baño infantil', category: 'lenceria', price: 34.99, image: 'https://via.placeholder.com/300x200?text=Baño+Infantil' },
        { id: 15, name: 'Alfombra de baño', category: 'lenceria', price: 24.99, image: 'https://via.placeholder.com/300x200?text=Alfombra+Baño' },
        
        // Electrodomésticos (15 productos)
        { id: 16, name: 'Refrigeradora Side by Side', category: 'electrodomesticos', price: 1299.99, image: 'https://via.placeholder.com/300x200?text=Refrigeradora' },
        { id: 17, name: 'Lavadora carga frontal', category: 'electrodomesticos', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Lavadora' },
        { id: 18, name: 'Secadora de ropa', category: 'electrodomesticos', price: 799.99, image: 'https://via.placeholder.com/300x200?text=Secadora' },
        { id: 19, name: 'Horno microondas', category: 'electrodomesticos', price: 199.99, image: 'https://via.placeholder.com/300x200?text=Microondas' },
        { id: 20, name: 'Cocina eléctrica', category: 'electrodomesticos', price: 599.99, image: 'https://via.placeholder.com/300x200?text=Cocina+Eléctrica' },
        { id: 21, name: 'Lavavajillas', category: 'electrodomesticos', price: 699.99, image: 'https://via.placeholder.com/300x200?text=Lavavajillas' },
        { id: 22, name: 'Purificador de aire', category: 'electrodomesticos', price: 249.99, image: 'https://via.placeholder.com/300x200?text=Purificador' },
        { id: 23, name: 'Aspiradora robot', category: 'electrodomesticos', price: 349.99, image: 'https://via.placeholder.com/300x200?text=Aspiradora+Robot' },
        { id: 24, name: 'Plancha de vapor', category: 'electrodomesticos', price: 89.99, image: 'https://via.placeholder.com/300x200?text=Plancha' },
        { id: 25, name: 'Ventilador de torre', category: 'electrodomesticos', price: 129.99, image: 'https://via.placeholder.com/300x200?text=Ventilador' },
        { id: 26, name: 'Aire acondicionado', category: 'electrodomesticos', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Aire+Acondicionado' },
        { id: 27, name: 'Extractor de jugos', category: 'electrodomesticos', price: 149.99, image: 'https://via.placeholder.com/300x200?text=Extractor' },
        { id: 28, name: 'Batidora profesional', category: 'electrodomesticos', price: 179.99, image: 'https://via.placeholder.com/300x200?text=Batidora' },
        { id: 29, name: 'Freidora de aire', category: 'electrodomesticos', price: 129.99, image: 'https://via.placeholder.com/300x200?text=Freidora+Aire' },
        { id: 30, name: 'Cafetera express', category: 'electrodomesticos', price: 199.99, image: 'https://via.placeholder.com/300x200?text=Cafetera' },
        
        // Electromenores (15 productos)
        { id: 31, name: 'Tostadora 2 ranuras', category: 'electromenores', price: 39.99, image: 'https://via.placeholder.com/300x200?text=Tostadora' },
        { id: 32, name: 'Olla arrocera', category: 'electromenores', price: 49.99, image: 'https://via.placeholder.com/300x200?text=Olla+Arrocera' },
        { id: 33, name: 'Sandwichera', category: 'electromenores', price: 29.99, image: 'https://via.placeholder.com/300x200?text=Sandwichera' },
        { id: 34, name: 'Licuadora personal', category: 'electromenores', price: 34.99, image: 'https://via.placeholder.com/300x200?text=Licuadora' },
        { id: 35, name: 'Hervidor eléctrico', category: 'electromenores', price: 24.99, image: 'https://via.placeholder.com/300x200?text=Hervidor' },
        { id: 36, name: 'Exprimidor de cítricos', category: 'electromenores', price: 19.99, image: 'https://via.placeholder.com/300x200?text=Exprimidor' },
        { id: 37, name: 'Waflera', category: 'electromenores', price: 39.99, image: 'https://via.placeholder.com/300x200?text=Waflera' },
        { id: 38, name: 'Plancha de pelo', category: 'electromenores', price: 45.99, image: 'https://via.placeholder.com/300x200?text=Plancha+Pelo' },
        { id: 39, name: 'Secador de pelo', category: 'electromenores', price: 59.99, image: 'https://via.placeholder.com/300x200?text=Secador' },
        { id: 40, name: 'Máquina de afeitar', category: 'electromenores', price: 49.99, image: 'https://via.placeholder.com/300x200?text=Máquina+Afeitar' },
        { id: 41, name: 'Depiladora eléctrica', category: 'electromenores', price: 69.99, image: 'https://via.placeholder.com/300x200?text=Depiladora' },
        { id: 42, name: 'Reloj despertador', category: 'electromenores', price: 19.99, image: 'https://via.placeholder.com/300x200?text=Despertador' },
        { id: 43, name: 'Ventilador de mesa', category: 'electromenores', price: 39.99, image: 'https://via.placeholder.com/300x200?text=Ventilador+Mesa' },
        { id: 44, name: 'Calefactor portátil', category: 'electromenores', price: 79.99, image: 'https://via.placeholder.com/300x200?text=Calefactor' },
        { id: 45, name: 'Humidificador', category: 'electromenores', price: 59.99, image: 'https://via.placeholder.com/300x200?text=Humidificador' },
        
        // Colchones (10 productos)
        { id: 46, name: 'Colchón memory foam', category: 'colchones', price: 499.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Foam' },
        { id: 47, name: 'Colchón ortopédico', category: 'colchones', price: 599.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Ortopédico' },
        { id: 48, name: 'Colchón pillow top', category: 'colchones', price: 699.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Pillow' },
        { id: 49, name: 'Colchón látex', category: 'colchones', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Látex' },
        { id: 50, name: 'Colchón infantil', category: 'colchones', price: 199.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Infantil' },
        { id: 51, name: 'Colchón matrimonial', category: 'colchones', price: 799.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Matrimonial' },
        { id: 52, name: 'Colchón viscoelástico', category: 'colchones', price: 649.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Viscoelástico' },
        { id: 53, name: 'Colchón resortes', category: 'colchones', price: 549.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Resortes' },
        { id: 54, name: 'Colchón híbrido', category: 'colchones', price: 749.99, image: 'https://via.placeholder.com/300x200?text=Colchón+Híbrido' },
        // Camas (15 productos)
        { id: 56, name: 'Cama matrimonial moderna', category: 'camas', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Cama+Matrimonial' },
        { id: 57, name: 'Cama individual juvenil', category: 'camas', price: 499.99, image: 'https://via.placeholder.com/300x200?text=Cama+Individual' },
        { id: 58, name: 'Cama queen size', category: 'camas', price: 1099.99, image: 'https://via.placeholder.com/300x200?text=Cama+Queen' },
        { id: 59, name: 'Cama king size', category: 'camas', price: 1299.99, image: 'https://via.placeholder.com/300x200?text=Cama+King' },
        { id: 60, name: 'Cama nido', category: 'camas', price: 699.99, image: 'https://via.placeholder.com/300x200?text=Cama+Nido' },
        { id: 61, name: 'Cama con almacenamiento', category: 'camas', price: 799.99, image: 'https://via.placeholder.com/300x200?text=Cama+Almacenamiento' },
        { id: 62, name: 'Cama flotante', category: 'camas', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Cama+Flotante' },
        { id: 63, name: 'Cama infantil temática', category: 'camas', price: 399.99, image: 'https://via.placeholder.com/300x200?text=Cama+Infantil' },
        { id: 64, name: 'Cama litera', category: 'camas', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Cama+Litera' },
        { id: 65, name: 'Cama plegable', category: 'camas', price: 349.99, image: 'https://via.placeholder.com/300x200?text=Cara+Plegable' },
        { id: 66, name: 'Cama dos niveles', category: 'camas', price: 1199.99, image: 'https://via.placeholder.com/300x200?text=Cama+Dos+Niveles' },
        { id: 67, name: 'Cama tipo panel', category: 'camas', price: 999.99, image: 'https://via.placeholder.com/300x200?text=Cama+Panel' },
        { id: 68, name: 'Cama con cabecera', category: 'camas', price: 749.99, image: 'https://via.placeholder.com/300x200?text=Cama+Cabecera' },
        { id: 69, name: 'Cama minimalista', category: 'camas', price: 599.99, image: 'https://via.placeholder.com/300x200?text=Cama+Minimalista' },
        { id: 70, name: 'Cama estilo nórdico', category: 'camas', price: 899.99, image: 'https://via.placeholder.com/300x200?text=Cama+Nórdica' }
    ];

    // Menú hamburguesa
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Cambiar header al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

  function formatCOP(value) {
    return new Intl.NumberFormat('es-CO', { 
        style: 'currency', 
        currency: 'COP', 
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}



    // Mostrar productos
    function displayProducts(filter = 'all') {
        productsGrid.innerHTML = '';
        
        let filteredProducts = products;
        if (filter !== 'all') {
            filteredProducts = products.filter(product => product.category === filter);
        }
        
        filteredProducts.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.style.animationDelay = `${index * 0.1}s`;
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${formatCOP(product.price)}</p>
                    <a href="#" class="btn-product">Ver detalles</a>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
    }

    // Obtener nombre de categoría para mostrar
    function getCategoryName(category) {
        const categories = {
            'lenceria': 'Lencería',
            'electrodomesticos': 'Electrodomésticos',
            'electromenores': 'Electromenores',
            'colchones': 'Colchones',
            'camas': 'Camas'
        };
        return categories[category] || category;
    }

    // Filtrado de productos
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterBtns.forEach(btn => btn.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            // Filtrar productos
            const category = this.getAttribute('data-category');
            displayProducts(category);
        });
    });

    // Smooth scrolling para enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animaciones al hacer scroll
    const animateElements = document.querySelectorAll('.animate-pop, .social-card');
    
    function checkAnimation() {
        animateElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) scale(1)';
            }
        });
    }
    
    // Mostrar todos los productos al cargar
    displayProducts();
    
    // Verificar animaciones al cargar y al hacer scroll
    window.addEventListener('load', checkAnimation);
    window.addEventListener('scroll', checkAnimation);
    
    // Efecto hover para tarjetas de redes sociales
    const socialCards = document.querySelectorAll('.social-card');
    socialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
});