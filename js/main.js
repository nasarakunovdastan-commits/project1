const menuButton = document.querySelector("#menu-button");

const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("active");
});

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
  });
});

const popularToursSwiper = document.querySelector(".popular-tours-swiper");

if (popularToursSwiper && typeof Swiper !== "undefined") {
  const toursSwiper = new Swiper(".popular-tours-swiper", {
    slidesPerView: 3,

    spaceBetween: 24,

    loop: true,

    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
    },

    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 16,
      },

      600: {
        slidesPerView: 2,
        spaceBetween: 20,
      },

      900: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
    },
  });
}
