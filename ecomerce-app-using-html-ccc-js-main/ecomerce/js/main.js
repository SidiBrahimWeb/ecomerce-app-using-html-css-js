// العناصر الأساسية
const Cart = document.querySelector(".carte");
const nav = document.querySelector(".nav");
const count_heart = document.querySelector(".count_heart");
const itemeImageGlobale = document.querySelector(".itemeImageGlobale");
const heartContent = document.querySelector(".heartContent");
const totalPrice = document.querySelector(".totalPrice");
const content = document.querySelector(".dw");
const count_iteme = document.querySelector(".count_iteme");

// تحميل الصور المتحركة
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll(".hero-slider img");
    let currentIndex = 0;

    function changeImage() {
        images[currentIndex]?.classList.remove("active");
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex]?.classList.add("active");
    }

    if (images.length > 0) {
        images[0].classList.add("active");
        setInterval(changeImage, 3000);
    }
});

// وظائف فتح وإغلاق السلة والقائمة
function openCart() {
    Cart?.style.setProperty('right', '0', 'important');
}

function closeCart() {
    Cart?.style.setProperty('right', '-200%', 'important');
}

function OpenMenu() {
    nav?.style.setProperty('left', '0', 'important');
}

function CloseMenu() {
    nav?.style.setProperty('left', '-200%', 'important');
}

// تغيير صورة العنصر
function pohtoSource(sw) {
    if (itemeImageGlobale) itemeImageGlobale.src = sw;
}

// إدارة سلة التسوق
let productCart = JSON.parse(localStorage.getItem('dataPro')) || [];
let totalPriceFromLocalStorage = parseFloat(localStorage.getItem('priceCart')) || 0;

// تحديث سعر السلة الإجمالي
function updateTotalPrice() {
    let total = 0;
    productCart.forEach(product => {
        total += parseFloat(product.price) * (product.quantity || 1);
    });
    totalPriceFromLocalStorage = total;
    totalPrice.textContent = total.toFixed(2);
    localStorage.setItem('priceCart', total.toFixed(2));
}

// إضافة عنصر للسلة
function addToCart(productId, btn) {
    const product = data[productId];
    if (!product) return;

    // التحقق من وجود المنتج بالفعل في السلة
    const existingProductIndex = productCart.findIndex(p => p.id === product.id);
    
    if (existingProductIndex >= 0) {
        // زيادة الكمية إذا كان المنتج موجودًا
        productCart[existingProductIndex].quantity = (productCart[existingProductIndex].quantity || 1) + 1;
    } else {
        // إضافة منتج جديد
        product.quantity = 1;
        productCart.push(product);
    }

    localStorage.setItem('dataPro', JSON.stringify(productCart));
    updateTotalPrice();
    renderCartItems();
    
    if (btn) {
        btn.classList.add("active");
    }
}

// عرض عناصر السلة
function renderCartItems() {
    if (!content) return;

    content.innerHTML = "";
    let itemsHTML = "";

    productCart.forEach((product, index) => {
        itemsHTML += `
            <div class="content">
                <img src="${product.img}" alt="${product.name}">
                <div class="des">
                    <p style="font-size: 12px; color: #2196f3;">${product.name}</p>                                      
                    <i class="fa-solid fa-trash-can" onclick="removeItem(${index})"></i>
                </div>
            </div>
            <div class="plusitem">  
                <div class="pric"><span>$${product.price}</span></div>
                <div class="muinsItem">
                    <div class="mines">
                        <span onclick="decreaseQuantity(${index})" id="mines_${index}">-</span>
                    </div>
                    <div class="plus">
                        <span id="quantity_${index}">${product.quantity || 1}</span>
                    </div>
                    <div class="plus">
                        <span onclick="increaseQuantity(${index})" id="plus_${index}">+</span>
                    </div>
                </div>
            </div>`;
    });

    content.innerHTML = itemsHTML;
    updateCartCount();
    updateTotalPrice();
}

// زيادة كمية المنتج
function increaseQuantity(index) {
    if (index >= 0 && index < productCart.length) {
        productCart[index].quantity = (productCart[index].quantity || 1) + 1;
        localStorage.setItem('dataPro', JSON.stringify(productCart));
        renderCartItems();
    }
}

// تقليل كمية المنتج
function decreaseQuantity(index) {
    if (index >= 0 && index < productCart.length) {
        if (productCart[index].quantity > 1) {
            productCart[index].quantity -= 1;
            localStorage.setItem('dataPro', JSON.stringify(productCart));
            renderCartItems();
        } else {
            removeItem(index);
        }
    }
}

// إزالة عنصر من السلة
function removeItem(index) {
    if (index >= 0 && index < productCart.length) {
        productCart.splice(index, 1);
        localStorage.setItem('dataPro', JSON.stringify(productCart));
        
        // تحديث حالة أزرار الإضافة
        const addToCartButtons = document.querySelectorAll(".fa-cart-plus");
        addToCartButtons.forEach(btn => btn.classList.remove("active"));
        
        productCart.forEach(product => {
            const btn = document.querySelector(`[data-product-id="${product.id}"]`);
            if (btn) btn.classList.add("active");
        });

        renderCartItems();
    }
}

// تحديث عدد العناصر في السلة
function updateCartCount() {
    if (count_iteme) {
        const totalItems = productCart.reduce((total, product) => total + (product.quantity || 1), 0);
        count_iteme.textContent = totalItems;
    }
}

// إدارة قائمة المفضلة
let heart = JSON.parse(localStorage.getItem('dataHeart')) || [];

// إضافة/إزالة من المفضلة
function toggleHeart(heartId, btn) {
    const existingIndex = heart.findIndex(item => item.id === data[heartId].id);
    
    if (existingIndex >= 0) {
        heart.splice(existingIndex, 1);
        if (btn) btn.classList.remove("active");
    } else {
        heart.push(data[heartId]);
        if (btn) btn.classList.add("active");
    }
    
    localStorage.setItem('dataHeart', JSON.stringify(heart));
    updateHeartCount();
    renderHeartItems();
}

// عرض عناصر المفضلة
function renderHeartItems() {
    if (!heartContent) return;

    let itemsHTML = "";
    
    heart.forEach(item => {
        itemsHTML += `
        <div class="cart_swipere_slide swiper-slide">
            <div class="icon">
                <i class="fa-solid fa-share"></i>
            </div>
            ${item.old_price ? `<span class="pr">%${Math.round((1 - item.price / item.old_price) * 100)}</span>` : ''}
            
            <div class="img_prd">
                <img src="${item.img}" alt="${item.name}">
            </div>
            <h3 class="name_prd">
                <a href="descrption.html">${item.name}</a>
            </h3>
            <div class="start">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
            <div class="price">
                <span>$${item.price}</span>
                ${item.old_price ? `<span style="color: rgba(0, 0, 0, 0.562);text-decoration:line-through;">$${item.old_price}</span>` : ''}
            </div>
        </div>`;
    });

    heartContent.innerHTML = itemsHTML;
}

// تحديث عدد العناصر في المفضلة
function updateHeartCount() {
    if (count_heart) count_heart.textContent = heart.length;
}

// التهيئة الأولية
function initialize() {
    renderCartItems();
    renderHeartItems();
    updateHeartCount();
    
    // تحديث حالة أزرار الإضافة والمفضلة
    productCart.forEach(product => {
        const btn = document.querySelector(`[data-product-id="${product.id}"]`);
        if (btn) btn.classList.add("active");
    });
    
    heart.forEach(item => {
        const btn = document.querySelector(`[data-heart-id="${item.id}"]`);
        if (btn) btn.classList.add("active");
    });
}

// تشغيل التهيئة عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", initialize);