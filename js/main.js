/**
 * main.js - Nygo Job Platform
 * Xử lý tương tác trang chủ.
 * Header/auth được xử lý bởi header.js — không duplicate ở đây.
 */

document.addEventListener("DOMContentLoaded", function () {

  var btnTimViec = document.querySelector(".btn-primary-gradient");
  if (btnTimViec) {
    btnTimViec.addEventListener("click", function (e) {
      e.preventDefault();
      if (!NygoAuth.isLoggedIn()) { NygoAuth.redirectToLogin(); return; }
      window.location.href = "vieclam.html";
    });
  }

  var btnSearch = document.querySelector(".btn-search");
if (btnSearch) {
  btnSearch.addEventListener("click", function () {
    if (!NygoAuth.isLoggedIn()) { NygoAuth.redirectToLogin(); return; }
    window.location.href = "vieclam.html";
  });
}




});