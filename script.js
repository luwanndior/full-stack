// Authentication state
const auth = {
  isLoggedIn: false,
  username: "",
  email: "",
  role: ""
};

const authLinks = document.getElementById("auth-links");
const userDropdown = document.getElementById("user-dropdown");
const usernameEl = document.getElementById("username");
const profileNameEl = document.getElementById("profileName");
const profileSection = document.getElementById("profile");
const adminDropdownItems = document.querySelectorAll(".role-admin");
const logoutBtn = document.getElementById("logoutBtn");




function showSection(sectionId) {
  document.querySelectorAll("main section").forEach(section => {
    section.style.display = section.id === sectionId ? "block" : "none";
  });


  if(sectionId === "profile" && auth.isLoggedIn){
    profileSection.innerHTML = `
      <h2>Profile</h2>
      <p><strong>Username:</strong> ${auth.username}</p>
      <p><strong>Email:</strong> ${auth.email}</p>
      <p><strong>Role:</strong> ${auth.role}</p>
    `;
  }
}


function updateUI() {
  if (!auth.isLoggedIn) {
    authLinks.style.display = "flex";
    userDropdown.style.display = "none";
    showSection("home");
  } else {
    authLinks.style.display = "none";
    userDropdown.style.display = "flex";

    usernameEl.textContent = auth.username;

    adminDropdownItems.forEach(item => {
      item.style.display = auth.role === "admin" ? "block" : "none";
    });

    showSection("home");
  }
}


logoutBtn.addEventListener("click", () => {
  auth.isLoggedIn = false;
  auth.username = "";
  auth.email = "";
  auth.role = "";
  updateUI();
});


document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Registered successfully! Please verify your email.");
  showSection("home");
});


document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

 
  if (email === "admin@example.com" && password === "admin123") {
    auth.isLoggedIn = true;
    auth.username = "Admin"; 
    auth.email = "admin@example.com";
    auth.role = "admin";
    updateUI();
  
  
   } else if(email && password) {
  
    auth.isLoggedIn = true;
    auth.username = email.split("@")[0];
    auth.email = email;
    auth.role = "user";
    updateUI();
  } else {
    alert("Invalid email or password.");
  }
});

// Initial setup
updateUI();
showSection("home");


