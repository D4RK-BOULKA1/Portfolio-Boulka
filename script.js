// =======================
// MENU RESPONSIVE
// =======================

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
    navbar.classList.toggle("active");

    if (menuIcon.classList.contains("fa-bars")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
    } else {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }
};

// =======================
// MENU ACTIF AU SCROLL
// =======================

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document.querySelector("header nav a[href*='" + id + "']").classList.add("active");

        }

    });

    navbar.classList.remove("active");
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");

};

// =======================
// FORMULAIRE WHATSAPP
// =======================

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let texte =
`Bonjour Boulka,

Nom : ${nom}

Prénom : ${prenom}

Email : ${email}

Message :

${message}`;

    let url = "https://wa.me/22384322866?text=" + encodeURIComponent(texte);

    window.open(url, "_blank");

});
