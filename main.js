const xsvg = document.getElementById("xsvg");
const hamburgersvg = document.getElementById("hamburgersvg");
const sidebar = document.getElementById("sidebar");

hamburgersvg.addEventListener("click", () => {
  sidebar.classList.toggle("hidden-sidebar");
});

xsvg.addEventListener("click", () => {
  sidebar.classList.add("hidden-sidebar");
});
