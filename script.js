document.querySelectorAll(".nav-item").forEach(function (anchor) {
  anchor.onclick = function (e) {
    e.preventDefault();
    var link = this.getAttribute("href");
    if (link === "" || link == null) {
      return;
    }
    document.querySelector(link).scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };
});

document.addEventListener("mousemove", function (e) {
  var light = document.querySelector(".light-glow");
  if (light) {
    light.style.left = e.clientX - 170 + "px";
    light.style.top = e.clientY - 170 + "px";
  }
});

var sections = document.querySelectorAll(".section-block");
window.addEventListener("scroll", function () {
  sections.forEach(function (sec) {
    if (sec.getBoundingClientRect().top < window.innerHeight * 0.85) {
      sec.classList.add("show");
    }
  });
});