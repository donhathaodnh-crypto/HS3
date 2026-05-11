document.addEventListener("DOMContentLoaded", () => {

  // ===== MENU =====
  const menuBtn = document.querySelector(".menu-btn");
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  if (menuBtn && sidebar && sidebarOverlay) {
    menuBtn.onclick = () => {
      sidebar.classList.add("open");
      sidebarOverlay.classList.add("show");
    };

    sidebarOverlay.onclick = () => {
      sidebar.classList.remove("open");
      sidebarOverlay.classList.remove("show");
    };
  }

  // ===== USER DROPDOWN =====
  const userBox = document.getElementById("userBox");

  if (userBox) {
    userBox.addEventListener("click", function (e) {
      e.stopPropagation();
      userBox.classList.toggle("active");
    });

    document.addEventListener("click", () => {
      userBox.classList.remove("active");
    });
  }

  // ===== FAB MENU =====
  const fabBtn = document.getElementById("fabBtn");
  const fabContainer = document.querySelector(".fab-container");
  const fabOverlay = document.getElementById("fabOverlay");

  if (fabBtn && fabContainer && fabOverlay) {
    fabBtn.onclick = () => {
      fabContainer.classList.toggle("open");
      fabOverlay.classList.toggle("show");
      fabBtn.innerText = fabContainer.classList.contains("open") ? "✕" : "☰";
    };

    fabOverlay.onclick = () => {
      fabContainer.classList.remove("open");
      fabOverlay.classList.remove("show");
      fabBtn.innerText = "☰";
    };
  }

});




//giỏ hàng
document.addEventListener("DOMContentLoaded", () => {

  const btn = document.querySelector(".add-cart-btn");

  if (btn) {
btn.onclick = () => {

  const id = btn.dataset.id;
  const name = btn.dataset.name;
  const price = parseInt(btn.dataset.price.replace(/\D/g, ""));
  const img = btn.dataset.img;

  if (!id || !name || !price || !img) {
    alert("Lỗi: thiếu dữ liệu sản phẩm!");
    return;
  }

  // ===== ANIMATION =====
  const cartIcon = document.querySelector(".cart-btn");
  const rectBtn = btn.getBoundingClientRect();
  const rectCart = cartIcon.getBoundingClientRect();

  const flyImg = document.createElement("img");
  flyImg.src = img;
  flyImg.className = "fly-img";

  flyImg.style.top = rectBtn.top + "px";
  flyImg.style.left = rectBtn.left + "px";

  document.body.appendChild(flyImg);

  setTimeout(() => {
    flyImg.style.top = rectCart.top + "px";
    flyImg.style.left = rectCart.left + "px";
    flyImg.style.width = "20px";
    flyImg.style.height = "20px";
    flyImg.style.opacity = "0.5";
  }, 10);

  setTimeout(() => {
    flyImg.remove();
  }, 800);

  // ===== ADD CART =====
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id == id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id,
      name,
      price,
      img,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
};
  }

  // ===== UPDATE SỐ LƯỢNG =====
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cart.forEach(item => total += item.qty);

    const countEl = document.querySelector(".cart-count");
    if (countEl) countEl.innerText = total;
  }

  // chạy khi load trang
  updateCartCount();

});



document.querySelectorAll(".menu-item > span").forEach(item => {
  item.addEventListener("click", function(e){
    e.stopPropagation();

    const parent = this.parentElement;

    document.querySelectorAll(".menu-item").forEach(i => {
      if(i !== parent) i.classList.remove("active");
    });

    parent.classList.toggle("active");
  });
});
const slider = document.getElementById("catSlider");
const btnPrev = document.querySelector(".cat-arrow.prev");
const btnNext = document.querySelector(".cat-arrow.next");

const scrollAmount = 200; // mỗi lần bấm đi 200px

btnNext.onclick = () => {
  slider.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
};

btnPrev.onclick = () => {
  slider.scrollBy({
    left: -scrollAmount,
    behavior: "smooth"
  });
};
document.addEventListener("DOMContentLoaded", () => {

  const slider = document.querySelector(".home-category-inner");
  const btnPrev = document.querySelector(".cat-arrow.prev");
  const btnNext = document.querySelector(".cat-arrow.next");

  if (!slider || !btnPrev || !btnNext) return;

  const scrollAmount = 200;

  // ===== CLICK SCROLL =====
  btnNext.addEventListener("click", () => {
    slider.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  });

  btnPrev.addEventListener("click", () => {
    slider.scrollBy({
      left: -scrollAmount,
      behavior: "smooth"
    });
  });

  // ===== FADE IN / OUT =====
  function checkArrows() {

    // nút trái
    if (slider.scrollLeft <= 0) {
      btnPrev.classList.add("hide");
    } else {
      btnPrev.classList.remove("hide");
    }

    // nút phải
    if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5) {
      btnNext.classList.add("hide");
    } else {
      btnNext.classList.remove("hide");
    }
  }

  // ===== EVENTS =====
  slider.addEventListener("scroll", checkArrows);
  window.addEventListener("load", checkArrows);

  // chạy ngay lần đầu
  checkArrows();

});

