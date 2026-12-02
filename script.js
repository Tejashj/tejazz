
// ==================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ==================================================

const MY_NAME = "Your Name";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs"
];

const HOBBIES = [
    "🏏 Cricket",
    "♟️ Chess",
    "🎨 Poster Design",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://www.linkedin.com/in/yourusername";


// ==================================================
// DO NOT EDIT BELOW THIS LINE
// ==================================================


// APPLY CUSTOM COLORS

document.documentElement.style.setProperty("--accent", THEME_COLOR);
document.documentElement.style.setProperty("--background", BACKGROUND_COLOR);
document.documentElement.style.setProperty("--card", CARD_COLOR);


// PERSONAL INFORMATION

document.getElementById("name").textContent = MY_NAME;
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("bio").textContent = MY_BIO;
document.getElementById("footerName").textContent = MY_NAME;

document.getElementById("year").textContent = new Date().getFullYear();


// DISPLAY SKILLS

const skillsContainer = document.getElementById("skillsContainer");

SKILLS.forEach(function(skill) {
    const skillCard = document.createElement("div");

    skillCard.className = "skill-card";
    skillCard.textContent = skill;

    skillsContainer.appendChild(skillCard);
});


// DISPLAY PROJECTS

const projectsContainer = document.getElementById("projectsContainer");

PROJECTS.forEach(function(project, index) {
    const parts = project.split("|");

    const title = parts[0].trim();
    const description = parts.slice(1).join("|").trim();

    const projectCard = document.createElement("div");
    projectCard.className = "project-card";

    const number = document.createElement("div");
    number.className = "project-number";
    number.textContent = "PROJECT 0" + (index + 1);

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    projectCard.appendChild(number);
    projectCard.appendChild(heading);
    projectCard.appendChild(paragraph);

    projectsContainer.appendChild(projectCard);
});


// DISPLAY HOBBIES

const hobbiesContainer = document.getElementById("hobbiesContainer");

function addHobbyCard(hobby) {
    const hobbyCard = document.createElement("div");

    hobbyCard.className = "hobby-card";
    hobbyCard.textContent = hobby;

    hobbiesContainer.appendChild(hobbyCard);
}

HOBBIES.forEach(function(hobby) {
    addHobbyCard(hobby);
});


// ADD NEW HOBBIES

const hobbyInput = document.getElementById("hobbyInput");
const addHobbyBtn = document.getElementById("addHobbyBtn");
const inputMessage = document.getElementById("inputMessage");

function addNewHobby() {
    const hobby = hobbyInput.value.trim();

    if (hobby === "") {
        inputMessage.textContent = "Please enter a hobby first.";
        return;
    }

    addHobbyCard(hobby);

    hobbyInput.value = "";
    inputMessage.textContent = "Hobby added successfully! ✓";
}

addHobbyBtn.addEventListener("click", addNewHobby);

hobbyInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addNewHobby();
    }
});


// SOCIAL MEDIA LINKS

document.getElementById("githubLink").href = GITHUB_URL;
document.getElementById("linkedinLink").href = LINKEDIN_URL;


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});
