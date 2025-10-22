const themeToggleBtn = document.getElementById("theme-toggle");
const themeToggleDarkIcon = document.getElementById("theme-toggle-dark-icon");
const themeToggleLightIcon = document.getElementById("theme-toggle-light-icon");

// Initialize icons based on current theme
if (
  localStorage.getItem("color-theme") === "dark" ||
  (!("color-theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  document.documentElement.classList.add("dark");
  themeToggleLightIcon.classList.remove("hidden"); // Show sun
  themeToggleDarkIcon.classList.add("hidden");
} else {
  document.documentElement.classList.remove("dark");
  themeToggleDarkIcon.classList.remove("hidden"); // Show moon
  themeToggleLightIcon.classList.add("hidden");
}

// Toggle button click event
themeToggleBtn.addEventListener("click", () => {
  // Toggle icons
  themeToggleDarkIcon.classList.toggle("hidden");
  themeToggleLightIcon.classList.toggle("hidden");

  // Toggle theme and save preference
  if (document.documentElement.classList.contains("dark")) {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("color-theme", "light"); // save to localStorage
  } else {
    document.documentElement.classList.add("dark");
    localStorage.setItem("color-theme", "dark"); // save to localStorage
  }
});

// 2 udemy
// const themeToggleBtn = document.getElementById("theme-toggle");
// const themeToggleDarkIcon = document.getElementById("theme-toggle-dark-icon");
// const themeToggleLightIcon = document.getElementById("theme-toggle-light-icon");

// if (
//   localStorage.getItem("color-theme") === "dark" ||
//   (!("color-theme" in localStorage) &&
//     window.matchMedia("(prefers-color-scheme: dark)").matches)
// ) {
//   //  Show the light icon
//   themeToggleLightIcon.classList.remove("hidden");
// } else {
//   themeToggleDarkIcon.classList.remove("hidden");
// }

// // Listen for toggle button click
// themeToggleBtn.addEventListener("click", toggleMode);

// function toggleMode() {
//   // Toggle icon
//   themeToggleDarkIcon.classList.remove("hidden");
//   themeToggleLightIcon.classList.remove("hidden");

//   // If is set in localstorage
//   if (localStorage.getItem("color-theme")) {
//     // If light, make dark and save in localstorage
//     if (localStorage.getItem("color-theme") === "light") {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("color-theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("color-theme", "light");
//     }
//   } else {
//     // if not in localstorage
//     if (document.documentElement.classList.contains("dark")) {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("color-theme", "light");
//     } else {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("color-theme", "dark");
//     }
//   }
// }
