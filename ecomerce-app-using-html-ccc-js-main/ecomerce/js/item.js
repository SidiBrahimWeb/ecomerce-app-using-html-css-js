const produc = document.querySelector("#discountProduct");
const oii = document.querySelector("#discountProductAndNotDiscountOne");
const ll = document.querySelector("#discountProductAndNotDiscountTwo");
var data = [];
fetch("/ecomerce/js/produt.json")
  .then((response) => response.json())
  .then((prod) => {
    data.push(...prod); // استخدم spread operator لدمج العناصر مباشرة في المصفوفة
    // console.log(data)
    // console.log(prod)

    for (let i = 0; i < prod.length; i++) {
      if (prod[i].old_price && prod[i].Headset) {
        let oldPrice = Math.floor(
          ((prod[i].old_price - prod[i].price) / prod[i].old_price) * 100
        );
        produc.innerHTML += `
                <div class="cart_swipere_slide swiper-slide">
                    <div class="icon">
                        <i onclick="addToCart(${prod[i].id},this)" class="fa-solid fa-cart-plus"></i>
                        <i onclick="CountHeart(${prod[i].id})" class="fa-solid fa-heart"></i>
                        <i class="fa-solid fa-share"></i>
                    </div>
                    <span class="oldPrice">%${oldPrice}</span>
                    <div class="img_prd">
                        <img src="${prod[i].img}">
                                         
                    </div>
                    <h3 class="name_prd">
                        <a href="descrption.html">${prod[i].name}</a>
                    </h3>
                    <div class="start">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <div style="display: flex; justify-content: space-between;" class="price">
                        <span>$${prod[i].price}</span>
                        <span style="color: rgba(0, 0, 0, 0.562); text-decoration: line-through;">$${prod[i].old_price}</span>
                    </div>
                </div>`;
      }
    }

    // استخدام حلقة واحدة للتكرار عبر العناصر
    for (let x = 0; x < prod.length; x++) {
      let oldPrice = prod[x].old_price
        ? Math.floor(
            ((prod[x].old_price - prod[x].price) / prod[x].old_price) * 100
          )
        : null;
      const isDiscounted = oldPrice !== null;

      let htmlContent = `
            <div class="cart_swipere_slide swiper-slide">
                <div class="icon">
                    <i onclick="addToCart(${
                      prod[x].id
                    },this)" class="fa-solid fa-cart-plus"></i>
                    <i onclick="CountHeart(${
                      prod[x].id
                    })" class="fa-solid fa-heart"></i>
                    <i class="fa-solid fa-share"></i>
                </div>
                ${
                  isDiscounted
                    ? `<span class="oldPrice">%${oldPrice}</span>`
                    : ""
                }
                <div class="img_prd">
                    <img src="${prod[x].img}">
                
                </div>
                <h3 class="name_prd">
                    <a href="descrption.html">${prod[x].name}</a>
                </h3>
                <div class="start">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
                <div class="price">
                    <span>$${prod[x].price}</span>
                    ${
                      isDiscounted
                        ? `<span style="color: rgba(0, 0, 0, 0.562); text-decoration: line-through;">$${prod[x].old_price}</span>`
                        : ""
                    }
                </div>
            </div>`;

      if (prod[x].Mobil) {
        oii.innerHTML += htmlContent;
      } else {
        ll.innerHTML += htmlContent;
      }
      //  if(prod[x].pc)
    }
   
  });
