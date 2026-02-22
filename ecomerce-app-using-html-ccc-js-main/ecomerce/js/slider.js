// var swiper = new Swiper("#Home_slide", {
//     pagination: {
//         el: ".swiper-pagination",
//         dynamicBullests: true,
//         clickable:true
//       },
//       autoplay:{
//           delay:2500,
//       },
//       loop:true

//         });


var swiper = new Swiper("#slide_sale", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBallests:true,
        clickable:true,    
    },slidesPerView:4,
    loop: true,
    breakpoints:{
        1100:{
            slidesPerView:5
        },
        650:{
            slidesPerView:3
        },
        500:{
            slidesPerView:2
            
              
        },    
         400:{
            slidesPerView:2
            
              
        },
        0:{
            slidesPerView:2

        }
    },

    spaceBetween:20,
    autoplay:{
        delay:300000,   
       },
       navigation:{
        nextEl:'.swiper-button-next',
        prevEl:'.swiper-button-prev',

       }
});
var swiper = new Swiper("#seconseSlide", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBallests:true,
        clickable:true,    
    },slidesPerView:3,
    loop: true,

    breakpoints:{
        1100:{
            slidesPerView:5
        },
        650:{
            slidesPerView:3
        },
        500:{
            slidesPerView:2
            
              
        },    
         400:{
            slidesPerView:2
            
              
        },
        0:{
            slidesPerView:2

        }
    },

    spaceBetween:10,
    autoplay:{
        delay:30000,  
       },
       navigation:{
        nextEl:'.swiper-button-next',
        prevEl:'.swiper-button-prev',

       }
});
var swiper = new Swiper("#threeSlide", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBallests:true,
        clickable:true,    
    },slidesPerView:3,
    loop: true,

    breakpoints:{
        1100:{
            slidesPerView:5
        },
        650:{
            slidesPerView:3
        },
        500:{
            slidesPerView:2
            
              
        },    
         400:{
            slidesPerView:2
            
              
        },
        0:{
            slidesPerView:2

        }
      
   
    },

    spaceBetween:10,
    autoplay:{
        delay:500000,  
       },
       navigation:{
        nextEl:'.swiper-button-next',
        prevEl:'.swiper-button-prev',

       }
});

console.log(2223)