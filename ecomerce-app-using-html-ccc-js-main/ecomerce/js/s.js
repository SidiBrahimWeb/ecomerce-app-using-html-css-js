// let shoppingCart = document.querySelector(".shopping-cart");
// let itemCount = document.querySelector(".item-count");

// function openCart() {
//     shoppingCart.style.right = 0;
// }

// function closeCart() {
//     shoppingCart.style.right = '-400px';
// }

// function incrementItemCount() {
//     itemCount.innerHTML = parseInt(itemCount.innerHTML) + 1;
// }
// let Cart =document.querySelector(".carte")
// let nav =document.querySelector('.nav')
// let count_heart= document.querySelector(".count_heart")
// let itemeImageGlobale =document.querySelector(".itemeImageGlobale")
// const plusPrice= document.querySelector("#mines plus")
// const priceCart=document.querySelector("#priceCart")
// const pricemines=document.querySelector("#mines")
// const priceIeme=document.querySelector("#prix")
// const content = document.querySelector(".dw");
// const count_iteme = document.querySelector(".count_iteme");
// const pricbtn=document.querySelector(".pricbtn")
// function openCart(){
//     Cart.style.right=0
// }
// function closeCart(){
//     Cart.style.right='-400%'
// }
// function OpenMenu(){
//     nav.style.left=0
// }
// function CloseMenu(){
//     nav.style.left ="-200%"
// }
// function CountHeart(){
//     count_heart.innerHTML = parseInt(count_heart.innerHTML) + 1;
    
// }
// function pohtoSource(sw){
//     itemeImageGlobale.src=sw

// }
// let productCart=[]
// function Count(productId) {
//     pricbtn.innerHTML = parseInt(pricbtn.innerHTML) +parseInt(`${data[productId].price}`); // تأكد من تعريف pricbtn
//     productCart.push(data[productId])
//     getItemeCart(productId)
// }
// function getItemeCart(index){
    
//     count_iteme.innerHTML = parseInt(count_iteme.innerHTML) + 1;

//     content.innerHTML += `
//         <div class="content">
//             <img src="${productCart[index].img}" alt="${index.name}">
//             <div class="des">
//                 <p style="font-size: 12px; color: #2196f3;">
//                     ${productCart[index].name}
//                 </p>                                      
//                 <i class="fa-solid fa-trash-can" onclick="rmoveIteme(${productCart[index].id})"></i>
//             </div>
//         </div>
//         <div class="plusitem">  
//             <div class="pric">
//                 <span>${productCart[index].price}</span>
//             </div>
//             <div class="muinsItem">
//                 <div class="mines">
//                     <span onclick="curtMinesse(${productCart[index].id})" id="mines">-</span>
//                 </div>
//                 <div class="plus">
//                     <span id="priceCart_${productCart[index].id}">1</span>
//                 </div>
//                 <div class="plus">
//                     <span onclick="curtPlus(${productCart[index].id})" id="plus">+</span>
//                 </div>
//             </div>
//         </div>`;

// }
// function curtPlus(productId) {
//     const priceCart = document.getElementById(`priceCart_${productId}`);
//     if (priceCart) {
//         priceCart.innerHTML = parseInt(priceCart.innerHTML) + 1;
//         pricbtn.innerHTML = parseInt(pricbtn.innerHTML) + parseInt(`${data[productId].price}`); // تأكد من تعريف pricbtn
//     }
// }

// function curtMinesse(productId) {
//     const priceCart = document.getElementById(`priceCart_${productId}`);
//     if (priceCart && parseInt(priceCart.innerHTML) > 1) {
//         priceCart.innerHTML = parseInt(priceCart.innerHTML) - 1;
//         pricbtn.innerHTML = parseInt(pricbtn.innerHTML) - parseInt(`${data[productId].price}`); // تأكد من تعريف pricbtn
//     }
//     // console.log("mi")
// }

// function CartP() {
//     count_iteme.innerHTML = parseInt(count_iteme.innerHTML) - 1;
// }

// function rmoveIteme(productId) {
//     const contentItems = document.querySelectorAll('.dw');
//     console.log(productId)
//     productCart.slice(productId,1)

//     // data.slice(1,productId)
//     // console.log(productId)
//     // console.log(data)
   
//     // contentItems.forEach(item => {
//     //     if (item.querySelector('img').src.includes(productId)) {
//     //         item.remove();
//     //         Count(productId)
//     //     }
//     // });

// }



// let Cart = document.querySelector(".carte");
// let nav = document.querySelector(".nav");
// let count_heart = document.querySelector(".count_heart");
// let itemImageGlobal = document.querySelector(".itemImageGlobal");
// let heartContent = document.querySelector(".heartContent");
// const totalPrice = document.querySelector(".totalPrice");
// const content = document.querySelector(".dw");
// const count_iteme = document.querySelector(".count_iteme");


// // فتح وإغلاق السلة والقائمة
// function openCart() {
//   if (Cart) Cart.style.right = "0";
// }

// function closeCart() {
//   if (Cart) Cart.style.right = "-200%";
// }

// function openMenu() {
//   if (nav) nav.style.left = "0";
// }

// function closeMenu() {
//   if (nav) nav.style.left = "-200%";
// }

// // إدارة العناصر في السلة
// let productCart = localStorage.dataPro ? JSON.parse(localStorage.dataPro) : [];

// function addToCart(productId, btn) {
//   if (totalPrice) {
//     totalPrice.innerHTML = parseInt(totalPrice.innerHTML || 0) + parseInt(data[productId].price);
//   }
//   productCart.push(data[productId]);
//   localStorage.setItem("dataPro", JSON.stringify(productCart));
//   btn.classList.add("active");
//   renderCartItems();
// }

// function renderCartItems() {
//   if (!content) return;
//   content.innerHTML = productCart.map((product, index) => `
//     <div class="content">
//       <img src="${product.img}" alt="${product.name}">
//       <div class="des">
//         <p style="font-size: 12px; color: #2196f3;">${product.name}</p>
//         <i class="fa-solid fa-trash-can" onclick="rmoveItem(${index})"></i>
//       </div>
//     </div>
//   `).join("");
//   updateCartCount();
// }

// function updateCartCount() {
//   if (count_iteme) count_iteme.innerHTML = productCart.length;
// }

// // القلوب
// let heart = localStorage.dataHeart ? JSON.parse(localStorage.dataHeart) : [];
// function renderHeartItems() {
//   if (!heartContent) return;
//   heartContent.innerHTML = heart.map((item) => `
//     <div class="cart_swipere_slide swiper-slide">
//       <div class="icon"><i class="fa-solid fa-share"></i></div>
//       <div class="img_prd">
//         <img src="${item.img}" alt="${item.name}">
//         <img class="secondImage" src="${item.img_hover}">
//       </div>
//       <h3 class="name_prd"><a href="descrption.html">${item.name}</a></h3>
//       <div class="price">
//         <span>$${item.price}</span>
//         <span style="color: rgba(0, 0, 0, 0.562);text-decoration:line-through;">$${item.old_price}</span>
//       </div>
//     </div>
//   `).join("");
// }
