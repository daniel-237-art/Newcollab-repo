// -------- DARK / LIGHT MODE TOGGLE -------- //

// Récupérer le bouton et le body
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Charger le thème sauvegardé (localStorage)
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    body.classList.add(savedTheme);
    updateIcon(savedTheme);
}

// Fonction pour changer le thème au clic
toggleBtn.addEventListener("click", () => {

    // Bascule la classe "light"
    body.classList.toggle("light");

    // Définir le thème actuel
    let theme = "dark"; // par défaut sombre
    if (body.classList.contains("light")) {
        theme = "light"; // si la classe light est active
    }

    // Mettre à jour l'icône
    updateIcon(theme);

    // Sauvegarder dans localStorage
    localStorage.setItem("theme", theme);
});

// Fonction pour changer l'icône du bouton
function updateIcon(theme) {
    if (theme === "light") {
        toggleBtn.textContent = "☀️"; // Soleil pour light mode
    } else {
        toggleBtn.textContent = "🌙"; // Lune pour dark mode
    }
}
