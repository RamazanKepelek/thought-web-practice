/* “HTML’deki .menu-toggle elementini bul ve menuToggle isimli değişkende tut.” */

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("ul");

menuToggle.addEventListener("click", function () {menu.classList.toggle("active")} );

