// let Cart = document.querySelector(".carte");
// let nav = document.querySelector(".nav");
// let count_heart = document.querySelector(".count_heart");
// let itemeImageGlobale = document.querySelector(".itemeImageGlobale");
// const pricbtn = document.querySelector(".pricbtn");
// const content = document.querySelector(".dw");
// const count_iteme = document.querySelector(".count_iteme");

// // وظائف فتح وإغلاق السلة والقائمة
// function openCart() {
//     if (Cart) Cart.style.right = "0";
// }

// function closeCart() {
//     if (Cart) Cart.style.right = "-400%";
// }

// function OpenMenu() {
//     if (nav) nav.style.left = "0";
// }

// function CloseMenu() {
//     if (nav) nav.style.left = "-200%";
// }

// // زيادة عدد القلوب
// function CountHeart() {
//     if (count_heart) {
//         let currentCount = parseInt(count_heart.innerHTML) || 0;
//         currentCount++;
//         count_heart.innerHTML = currentCount;
//         localStorage.setItem('dataHeart', JSON.stringify(currentCount));
//     }
// }

// // تغيير صورة العنصر
// function pohtoSource(sw) {
//     if (itemeImageGlobale) itemeImageGlobale.src = sw;
// }

// // التحقق من العناصر المخزنة محليًا
// let productCart = [];
// if (localStorage.dataPro) {
//     productCart = JSON.parse(localStorage.dataPro);
//     renderCartItems();
// }

// // إضافة منتج للسلة
// function Count(productId, data) {
//     if (data && data[productId]) {
//         const product = data[productId];
//         pricbtn.innerHTML = (parseInt(pricbtn.innerHTML) || 0) + parseInt(product.price);
//         productCart.push(product);
//         renderCartItems();
//     }
// }

// // عرض العناصر في السلة
// function renderCartItems() {
//     if (content) {
//         content.innerHTML = "";
//         productCart.forEach((product, index) => {
//             content.innerHTML += `
//                 <div class="content">
//                     <img src="${product.img}" alt="${product.name}">
//                     <div class="des">
//                         <p style="font-size: 12px; color: #2196f3;">${product.name}</p>                                      
//                         <i class="fa-solid fa-trash-can" onclick="rmoveIteme(${index})"></i>
//                     </div>
//                 </div>
//                 <div class="plusitem">  
//                     <div class="pric"><span>${product.price}</span></div>
//                     <div class="muinsItem">
//                         <div class="mines">
//                             <span onclick="curtMinesse(${index})" id="mines_${index}">-</span>
//                         </div>
//                         <div class="plus">
//                             <span id="priceCart_${index}">1</span>
//                         </div>
//                         <div class="plus">
//                             <span onclick="curtPlus(${index})" id="plus_${index}">+</span>
//                         </div>
//                     </div>
//                 </div>`;
//         });
//         localStorage.setItem('dataPro', JSON.stringify(productCart));
//         updateCartCount();
//     }
// }

// // زيادة الكمية
// function curtPlus(index) {
//     const priceCart = document.getElementById(`priceCart_${index}`);
//     if (priceCart) {
//         priceCart.innerHTML = parseInt(priceCart.innerHTML) + 1;
//         pricbtn.innerHTML = (parseInt(pricbtn.innerHTML) || 0) + parseInt(productCart[index].price);
//     }
// }

// // تقليل الكمية
// function curtMinesse(index) {
//     const priceCart = document.getElementById(`priceCart_${index}`);
//     if (priceCart && parseInt(priceCart.innerHTML) > 1) {
//         priceCart.innerHTML = parseInt(priceCart.innerHTML) - 1;
//         pricbtn.innerHTML = (parseInt(pricbtn.innerHTML) || 0) - parseInt(productCart[index].price);
//     }
// }

// // حذف العنصر من السلة
// function rmoveIteme(index) {
//     productCart.splice(index, 1);
//     localStorage.setItem('dataPro', JSON.stringify(productCart));
//     renderCartItems();
// }

// // تحديث عدد العناصر
// function updateCartCount() {
//     if (count_iteme) count_iteme.innerHTML = productCart.length;
// }
// *********************************************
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
//    let CountHeart=  count_heart.innerHTML = parseInt(count_heart.innerHTML) + 1;
//    localStorage.setItem('dataHeart',JSON.stringify(CountHeart))
    
// }
// function pohtoSource(sw){
//     itemeImageGlobale.src=sw

// }
// let productCart;
// if(localStorage.dataPro!=null){
//     productCart= JSON.parse(localStorage.dataPro)
//     getItemeCart()

// }else{
//     productCart=[]
// }

// function Count(productId) {
//     pricbtn.innerHTML = parseInt(pricbtn.innerHTML) +parseInt(`${data[productId].price}`); // تأكد من تعريف pricbtn
//     productCart.push(data[productId])
//     getItemeCart(productId)
// }
// function getItemeCart(index){
//     console.log(index)
//     count_iteme.innerHTML = parseInt(count_iteme.innerHTML) + 1;
//     t =''
//     for(let i= 0;i<productCart.length;i++){
//         t += `
//         <div class="content">
//             <img src="${productCart[i].img}" alt="${productCart[i].name}">
//             <div class="des">
//                 <p style="font-size: 12px; color: #2196f3;">
//                     ${productCart[i].name}
//                 </p>                                      
//                 <i class="fa-solid fa-trash-can"onclick="rmoveIteme(${productCart[i].id})"></i>
//             </div>
//         </div>
//         <div class="plusitem">  
//             <div class="pric">
//                 <span>${productCart[i].price}</span>
//             </div>
//             <div class="muinsItem">
//                 <div class="mines">
//                     <span onclick="curtMinesse(${productCart[i].id})" id="mines">-</span>
//                 </div>
//                 <div class="plus">
//                     <span id="priceCart_${productCart[i].id}">1</span>
//                 </div>
//                 <div class="plus">
//                     <span onclick="curtPlus(${productCart[i].id})" id="plus">+</span>
//                 </div>
//             </div>
//         </div>`;
       
//         console.log(productCart[i].id)
 
//     }
//     content.innerHTML =t
//     CartP()
//     localStorage.setItem('dataPro',JSON.stringify(productCart))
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
// }



// function rmoveIteme(productId) {
//     console.log(productId.id)
//     productCart.splice(productId.id,1);
//     localStorage.setItem('dataPro',JSON.stringify(productCart))
//     getItemeCart(productId)
// }

// function CartP() {
//     count_iteme.innerHTML = productCart.length;
    
// }
// // localStorage.clear()
// // getItemeCart(productId)
// اختيار العناصر




