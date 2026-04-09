document.addEventListener("DOMContentLoaded", function() {
    const productList = document.getElementById('product-list');
    const filterButtons = document.querySelectorAll('#filter-container button');
    let allProducts = [];

    // Fetch products
    fetch('assets/data/products.json')
        .then(response => response.json())
        .then(data => {
            allProducts = data;
            renderProducts(allProducts);
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            productList.innerHTML = '<div class="col-12 text-center text-danger">Không thể tải dữ liệu sản phẩm.</div>';
        });

    // Render products function
    function renderProducts(products) {
        productList.innerHTML = '';
        if(products.length === 0) {
            productList.innerHTML = '<div class="col-12 text-center text-muted">Không tìm thấy sản phẩm phù hợp.</div>';
            return;
        }

        products.forEach(product => {
            // Determine badge class
            let badgeClass = '';
            if(product.grade === 'A') badgeClass = 'badge-a';
            else if(product.grade === 'B') badgeClass = 'badge-b';
            else if(product.grade === 'C') badgeClass = 'badge-c';

            const cardHtml = `
                <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                    <div class="card rw-card h-100">
                        <a href="product-detail.html?id=${product.id}" class="text-decoration-none text-dark flex-grow-1 d-flex flex-column">
                            <div class="position-relative">
                                <img src="${product.image}" class="card-img-top rw-card-img-top" alt="${product.name}">
                                <span class="badge ${badgeClass} position-absolute top-0 end-0 m-2 px-3 py-2 fs-6">
                                    Hạng ${product.grade}
                                </span>
                            </div>
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title fw-bold m-0" style="font-family: 'Playfair Display', serif;">${product.name}</h5>
                                <p class="text-muted small mt-1 mb-3">${product.condition}</p>
                                <div class="mt-auto d-flex justify-content-between align-items-center">
                                    <span class="fs-5 fw-bold" style="color: var(--rw-orange);">${product.sp} SP</span>
                                    <button class="btn btn-sm btn-primary-custom" onclick="event.preventDefault(); window.location.href='product-detail.html?id=${product.id}';">Xem chi tiết</button>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            `;
            productList.insertAdjacentHTML('beforeend', cardHtml);
        });
    }

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            
            if(filterValue === 'all') {
                renderProducts(allProducts);
            } else {
                const filteredProducts = allProducts.filter(p => p.grade === filterValue);
                renderProducts(filteredProducts);
            }
        });
    });
});
