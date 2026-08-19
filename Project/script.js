let footerYear = document.querySelector(".footer-year");
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
/* Theme toggle */
let themebtn = document.querySelector(".theme-toggle");
let savedTheme = localStorage.getItem("theme");
if (!savedTheme) {
    savedTheme = "light";
    localStorage.setItem("theme", "light");
}
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themebtn.textContent = "🌛";
}else {
    document.body.classList.remove("dark");
    themebtn.textContent = "🌞";
}
themebtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themebtn.textContent = "🌛";
        localStorage.setItem("theme", "dark");
    } else {
        themebtn.textContent = "🌞";
        localStorage.setItem("theme", "light");
    }
});