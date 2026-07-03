// -------------------------------------------------------------
// swiper
// -------------------------------------------------------------
if (typeof Swiper !== "undefined" && document.querySelector(".mv-swiper")) {
  new Swiper(".mv-swiper", {
    loop: true,
    allowTouchMove: false,
    slidesPerView: 1,
    pagination: {
      el: ".mv-swiper .swiper-pagination",
      clickable: true,
    },
    autoplay: {
      delay: 1500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
  });
}


// -------------------------------------------------------------
// アコーディオン
// -------------------------------------------------------------
$(".js-accordion").on("click", function(e) {
  e.preventDefault();
  const $item = $(this).closest(".other__accordion-item");
  $item.toggleClass("is-expanded");
});

$(".js-accordion-close").on("click", function(e) {
  e.preventDefault();
  $(this).closest(".other__accordion-item").removeClass("is-expanded");
});


// -------------------------------------------------------------
// Swiper（アコーディオン内お客様の声スライダー）
// -------------------------------------------------------------
if (typeof Swiper !== "undefined") {
  document.querySelectorAll(".other__voice-swiper").forEach((el) => {
    const parent = el.closest(".other__voice-inner");

    new Swiper(el, {
      slidesPerView: 1,
      slidesPerGroup: 1,
      spaceBetween: 24,
      observer: true,
      observeParents: true,

      breakpoints: {
        768: {
          slidesPerView: 2,
          slidesPerGroup: 2,
        },
      },
      navigation: {
        nextEl: parent?.querySelector(".other__voice-next"),
        prevEl: parent?.querySelector(".other__voice-prev"),
      },
    });
  });
}


// -------------------------------------------------------------
// トップへ戻るボタン
// -------------------------------------------------------------
const toTop = document.querySelector("#js-to-top");
window.addEventListener("scroll", function () {
  if (100 < window.scrollY) {
    toTop.classList.add("is-show");
  } else {
    toTop.classList.remove("is-show");
  }
});


// -------------------------------------------------------------
// モーダル
// -------------------------------------------------------------
const modalOpen = document.querySelectorAll(".js-modal-open");
const modalClose = document.querySelectorAll(".js-modal-close");
const modal = document.querySelector("#js-store-modal");

// 開く
modalOpen.forEach((btn) => {
  btn.addEventListener('click', () => {
    modal.classList.add('is-open');
    document.body.classList.add('is-fixed');
  });
});

// 閉じる
modalClose.forEach((btn) => {
  btn.addEventListener('click', () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('is-fixed');
  });
});

// 背景クリックで閉じる
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove("is-open");
    document.body.classList.remove('is-fixed');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    modal.classList.remove('is-open');
    document.body.classList.remove('is-fixed');
  }
});


// -------------------------------------------------------------
// フェードインアニメーション
// -------------------------------------------------------------
const options = {
  rootMargin:'-20% 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-in-view");
      fadeObserver.unobserve(entry.target);
    }
  });
}, options);

const fadeElements = document.querySelectorAll(".fade-in-up, .fade-in");
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});


