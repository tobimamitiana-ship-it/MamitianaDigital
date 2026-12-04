
// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");

  menuToggle.textContent =
    navMenu.classList.contains("open") ? "✕" : "☰";
});

// FERMER LE MENU APRES UN CLIC

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// ANIMATIONS AU DEFILEMENT

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// MESSAGE DE BIENVENUE

console.log("Mamitiana Digital PRO est opérationnel !");

// FORMULAIRE DE CONTACT

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!nom || !email || !message) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  alert("Formulaire validé ! La prochaine étape sera la connexion à un service d'envoi.");

  contactForm.reset();
});
