// ================================
// MENU MOBILE
// ================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("show");
});


// Menutup menu setelah memilih halaman
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
    });
});


// ================================
// ACTIVE MENU SAAT SCROLL
// ================================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ================================
// VALIDASI FORM
// ================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const ciri = document.getElementById("ciri").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    // Validasi
    if (nama === "") {
        showMessage("Nama wajib diisi.");
        return;
    }

    if (email === "") {
        showMessage("Email wajib diisi.");
        return;
    }

    if (!validateEmail(email)) {
        showMessage("Format email tidak valid.");
        return;
    }

    if (!gender) {
        showMessage("Silakan pilih jenis kelamin.");
        return;
    }

    if (ciri === "") {
        showMessage("Ciri khas wajib diisi.");
        return;
    }

    if (pesan === "") {
        showMessage("Pesan wajib diisi.");
        return;
    }

    // Berhasil
    formMessage.textContent =
        "Pesan berhasil dikirim! Terima kasih, " + nama + ".";

    formMessage.style.color = "green";

    contactForm.reset();
});


// ================================
// CEK EMAIL
// ================================

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}


// ================================
// PESAN ERROR
// ================================

function showMessage(message) {

    formMessage.textContent = message;
    formMessage.style.color = "red";
}


// ================================
// RESET FORM
// ================================

contactForm.addEventListener("reset", function () {

    formMessage.textContent = "";

});