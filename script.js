let cartCount = 0;
let total = 0;
const cartCountEl = document.getElementById("cart-count");
const cartPopup = document.getElementById("cart-popup");
const cartItemsEl = document.querySelector(".cart-items");
const totalEl = document.getElementById("total");

document.querySelector(".cart-icon").addEventListener("click", () => {
  cartPopup.style.display =
    cartPopup.style.display === "block" ? "none" : "block";
});

document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.parentElement;
    const name = product.dataset.name;
    const price = parseFloat(product.dataset.price);
    const img = product.dataset.img;

    cartCount++;
    cartCountEl.innerText = cartCount;

    total += price;
    totalEl.innerText = total;

    const li = document.createElement("li");
    li.innerHTML = `<img src="${img}" alt="${name}"><span>${name} - $${price}</span>`;
    cartItemsEl.appendChild(li);
  });
});

const slider = document.querySelector(".slider");
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.classList.add("active");
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
  slider.classList.remove("active");
});

slider.addEventListener("mouseup", () => {
  isDown = false;
  slider.classList.remove("active");
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
