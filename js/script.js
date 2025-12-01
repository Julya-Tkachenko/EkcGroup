// BURGER
const burger = document.querySelector(".burger");
const headerMenu = document.querySelector(".header-menu");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    headerMenu.classList.toggle("active");
    document.body.classList.toggle("lock"); 
});

// MOBILE SUBMENU 

const submenuItems = document.querySelectorAll(".has-submenu");

submenuItems.forEach(item => {
    item.addEventListener("click", (e) => {
        e.preventDefault();

        if (window.innerWidth > 1380) return;

        item.classList.toggle("open");
    });
});

//ACCORDION 

const accordPart = document.querySelectorAll(".right-part");
const accordTitle = document.querySelectorAll(".right-title");

function closeItems() {
    accordPart.forEach((accPart) => {
        accPart.classList.remove("open");
    });
}

accordTitle.forEach((accTitle) => {
    accTitle.addEventListener("click", function() {
        const accordParent = this.parentNode;

        if (accordParent.classList.contains("open")) {
            accordParent.classList.remove("open");
        } else {
            closeItems();
            accordParent.classList.add("open");
        }
    });
});


//Slider

$(document).ready(function(){
    $('.slider-wrapper').slick({
        arrows: true,       
        dots: true,           
        infinite: true,     
        slidesToShow: 3,       
        prevArrow: '<button class="slick-prev custom-arrow"></button>',
        nextArrow: '<button class="slick-next custom-arrow"></button>',
        slidesToScroll: 1,     
        autoplay: false,       
        autoplaySpeed: 3000,  
        responsive: [
            {
                breakpoint: 964,
                settings: {
                    slidesToShow:2
                }
            }
        ]
    });
});

//Modal

const btnOpenModal = document.querySelector(".search-btn");
const modalWindow = document.querySelector(".section-modal");
const btnCloseModal = document.querySelector(".close-modal");

btnOpenModal.addEventListener("click", function(){
    modalWindow.classList.toggle("modal-hidden");
});

btnCloseModal.addEventListener("click", function() {
    modalWindow.classList.toggle("modal-hidden");
});

document.addEventListener("keydown", function(event) {
    if (event.key == "Escape" && !modalWindow.classList.contains("modal-hidden")) {
        modalWindow.classList.toggle("modal-hidden");
    }
});
