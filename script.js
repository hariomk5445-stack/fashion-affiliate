/* ========================================
   FASHION FINDS - JAVASCRIPT
   ======================================== */


/* ---------- PRODUCT DATA ---------- */
/*
   Yahan se tum future mein products add/edit kar sakte ho.

   image:
   Abhi sample image URLs use kiye gaye hain.
   Baad mein apni/authorized product images laga sakte ho.

   link:
   Yahan apna Amazon ya Flipkart affiliate link paste karo.
*/

const products = [

    {
        id: 1,
        name: "Oversized Black T-Shirt",
        price: "₹499",
        originalPrice: "₹999",
        category: "T-Shirts",
        rating: "⭐ 4.3",
        platform: "Amazon",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
        link: "https://www.amazon.in/"
    },

    {
        id: 2,
        name: "Casual White Shirt",
        price: "₹699",
        originalPrice: "₹1,299",
        category: "Shirts",
        rating: "⭐ 4.4",
        platform: "Flipkart",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
        link: "https://www.flipkart.com/"
    },

    {
        id: 3,
        name: "Baggy Blue Jeans",
        price: "₹899",
        originalPrice: "₹1,799",
        category: "Jeans",
        rating: "⭐ 4.2",
        platform: "Amazon",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
        link: "https://www.amazon.in/"
    },

    {
        id: 4,
        name: "Oversized Grey Hoodie",
        price: "₹799",
        originalPrice: "₹1,499",
        category: "Hoodies",
        rating: "⭐ 4.5",
        platform: "Flipkart",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
        link: "https://www.flipkart.com/"
    },

    {
        id: 5,
        name: "Classic Sneakers",
        price: "₹1,299",
        originalPrice: "₹2,499",
        category: "Shoes",
        rating: "⭐ 4.4",
        platform: "Amazon",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        link: "https://www.amazon.in/"
    },

    {
        id: 6,
        name: "Minimal Black T-Shirt",
        price: "₹399",
        originalPrice: "₹799",
        category: "T-Shirts",
        rating: "⭐ 4.1",
        platform: "Flipkart",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80",
        link: "https://www.flipkart.com/"
    },

    {
        id: 7,
        name: "Denim Casual Shirt",
        price: "₹749",
        originalPrice: "₹1,399",
        category: "Shirts",
        rating: "⭐ 4.3",
        platform: "Amazon",
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=600&q=80",
        link: "https://www.amazon.in/"
    },

    {
        id: 8,
        name: "Relaxed Fit Jeans",
        price: "₹999",
        originalPrice: "₹1,999",
        category: "Jeans",
        rating: "⭐ 4.4",
        platform: "Flipkart",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
        link: "https://www.flipkart.com/"
    }

];


/* ---------- DISPLAY PRODUCTS ---------- */

function displayProducts(productList) {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) {
        return;
    }

    productGrid.innerHTML = "";


    /* If no products found */

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                <h3>No products found</h3>
                <p>Try another search or category.</p>
            </div>
        `;

        return;
    }


    /* Create product cards */

    productList.forEach(product => {

        const productCard = document.createElement("div");

        productCard.className = "product-card";


        productCard.innerHTML = `

            <div class="product-image-container">

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>


            <div class="product-info">

                <div class="product-category">
                    ${product.category}
                </div>

                <div class="product-name">
                    ${product.name}
                </div>

                <div class="product-price">

                    ${product.price}

                    <span class="product-old-price">
                        ${product.originalPrice}
                    </span>

                </div>

                <div class="product-rating">
                    ${product.rating}
                </div>

                <a
                    class="shop-button"
                    href="${product.link}"
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                >
                    Shop on ${product.platform} →
                </a>

            </div>

        `;


        productGrid.appendChild(productCard);

    });

}


/* ---------- CATEGORY FILTER ---------- */

function filterCategory(category) {

    if (category === "All") {

        displayProducts(products);

        return;
    }


    const filteredProducts = products.filter(product => {

        return product.category === category;

    });


    displayProducts(filteredProducts);

}


/* ---------- SEARCH ---------- */

function searchProducts() {

    const searchInput = document.getElementById("searchInput");

    if (!searchInput) {
        return;
    }


    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();


    if (searchTerm === "") {

        displayProducts(products);

        return;
    }


    const filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.platform.toLowerCase().includes(searchTerm)
        );

    });


    displayProducts(filteredProducts);

}


/* ---------- OPEN SEARCH ---------- */

function openSearch() {

    const searchContainer =
        document.getElementById("searchContainer");

    const searchInput =
        document.getElementById("searchInput");


    if (!searchContainer) {
        return;
    }


    searchContainer.classList.toggle("active");


    if (searchContainer.classList.contains("active")) {

        searchInput.focus();

    }

}


/* ---------- PAGE LOAD ---------- */

document.addEventListener("DOMContentLoaded", function () {

    displayProducts(products);

});
