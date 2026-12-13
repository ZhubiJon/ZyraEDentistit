const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const nav = header ? header.querySelector("nav") : null;
const loggedInUser = sessionStorage.getItem("loggedInUser");
const loginPath = window.location.pathname.toLowerCase().includes("/sherbimetdetaje/")
    ? "../hyr.html"
    : "hyr.html";
const logOut = () => {
    sessionStorage.removeItem("loggedInUser");
    window.location.href = loginPath;
};

if (header && navToggle) {
    navToggle.addEventListener("click", () => {
        const isOpen = header.classList.toggle("menu-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

if (nav) {
    const userPanel = document.createElement("div");
    userPanel.className = "nav-user";

    const logoutButton = document.createElement("button");
    logoutButton.className = "nav-logout";
    logoutButton.type = "button";
    logoutButton.textContent = "Dil nga llogaria";
    logoutButton.addEventListener("click", logOut);

    if (loggedInUser) {
        const userLabel = document.createElement("span");
        userLabel.className = "nav-user-label";
        userLabel.textContent = "Kyçur si";

        const userEmail = document.createElement("strong");
        userEmail.className = "nav-user-email";
        userEmail.textContent = loggedInUser;

        const userRow = document.createElement("div");
        userRow.className = "nav-user-row";
        userRow.append(userEmail);
        userPanel.append(userLabel, userRow);
    }

    userPanel.append(logoutButton);
    nav.appendChild(userPanel);
}

const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector(".password-toggle");

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", () => {
        const isVisible = passwordInput.type === "text";
        passwordInput.type = isVisible ? "password" : "text";
        passwordToggle.textContent = isVisible ? "Shfaq" : "Fsheh";
        passwordToggle.setAttribute("aria-pressed", String(!isVisible));
    });
}

const loginForm = document.querySelector("#login-form");

if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = loginForm.querySelector("#email");
        if (email) {
            sessionStorage.setItem("loggedInUser", email.value.trim());
        }
        window.location.href = "index.html";
    });
}