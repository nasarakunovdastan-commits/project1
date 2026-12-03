// Находим кнопку мобильного меню
const menuButton = document.querySelector("#menu-button");

// Находим навигацию
const navigation = document.querySelector("#navigation");

// Открываем и закрываем меню
menuButton.addEventListener("click", () => {
  navigation.classList.toggle("active");
});

// Закрываем меню после нажатия на ссылку
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
  });
});
/* POPULAR TOURS AUTO SLIDER */

const toursTrack = document.querySelector("#popular-tours-track");
const tourCards = document.querySelectorAll(".tour-preview-card");
const tourPrev = document.querySelector("#tour-prev");
const tourNext = document.querySelector("#tour-next");

if (toursTrack && tourCards.length > 0 && tourPrev && tourNext) {
  let currentTour = 0;
  let sliderTimer;

  function getVisibleCards() {
    if (window.innerWidth <= 600) {
      return 1;
    }

    if (window.innerWidth <= 900) {
      return 2;
    }

    return 3;
  }

  function updateTourSlider() {
    const card = tourCards[0];
    const gap = parseFloat(getComputedStyle(toursTrack).gap) || 0;

    const step = card.getBoundingClientRect().width + gap;
    const maxIndex = Math.max(0, tourCards.length - getVisibleCards());

    if (currentTour > maxIndex) {
      currentTour = 0;
    }

    toursTrack.style.transform = `translateX(-${currentTour * step}px)`;
  }

  function nextTour() {
    const maxIndex = Math.max(0, tourCards.length - getVisibleCards());

    currentTour = currentTour >= maxIndex ? 0 : currentTour + 1;
    updateTourSlider();
  }

  function prevTour() {
    const maxIndex = Math.max(0, tourCards.length - getVisibleCards());

    currentTour = currentTour <= 0 ? maxIndex : currentTour - 1;
    updateTourSlider();
  }

  function startTourSlider() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(nextTour, 4000);
  }

  tourNext.addEventListener("click", () => {
    nextTour();
    startTourSlider();
  });

  tourPrev.addEventListener("click", () => {
    prevTour();
    startTourSlider();
  });

  window.addEventListener("resize", updateTourSlider);

  updateTourSlider();
  startTourSlider();
}
