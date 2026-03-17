/////////////////////////////////// Header Shop NoW /////////////////////////////

document
  .getElementById("shop-now-link")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const shopCollection = document.getElementById("shop-collection");
    shopCollection.scrollIntoView({ behavior: "smooth" });
  });

/////////////////////////////////// Cross Button  ///////////////////////////////
const cross = document.getElementById("cross");
cross.addEventListener("click", function () {
  document.getElementById("header").style.display = "none";
});

/////////////////////////////////// Home Buttons  ///////////////////////////////
document
  .getElementById("home-now-link")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const homeSection = document.getElementById("home-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });

document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("shop-now-link-2")
    .addEventListener("click", function (event) {
      event.preventDefault();
      const shopSection = document.getElementById("shop-section");
      shopSection.scrollIntoView({ behavior: "smooth" });
    });
});
document
  .getElementById("product-now-link")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const homeSection = document.getElementById("product-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });
document
  .getElementById("contact-now-link")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const homeSection = document.getElementById("contact-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });
/////////////////////////////////// Home Buttons for small screen  ///////////////////////////////
document
  .getElementById("home-now-link-3")
  .addEventListener("click", function (event) {
    event.preventDefault();
    console.log("bsjhbk");

    const homeSection = document.getElementById("home-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });

document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("shop-now-link-3")
    .addEventListener("click", function (event) {
      event.preventDefault();
      const shopSection = document.getElementById("shop-section");
      shopSection.scrollIntoView({ behavior: "smooth" });
    });
});
document
  .getElementById("product-now-link-3")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const homeSection = document.getElementById("product-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });
document
  .getElementById("contact-now-link-3")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const homeSection = document.getElementById("contact-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });
/////////////////////////// Search Button /////////////////////////////////
document.addEventListener("DOMContentLoaded", function () {
  const searchIcon = document.getElementById("icon-search");
  const searchBoxWrapper = document.getElementById("search-box-wrapper");
  const backgroundBlur = document.getElementById("background-blur");
  const searchBoxForm = document.getElementById("search-box-form");
  const searchBoxInput = document.getElementById("search-box-input");


  searchIcon.addEventListener("click", function () {
    searchBoxWrapper.classList.remove("hidden-box");
    backgroundBlur.classList.remove("hidden-box");
  });

  backgroundBlur.addEventListener("click", function () {
    searchBoxWrapper.classList.add("hidden-box");
    backgroundBlur.classList.add("hidden-box");
  });
  searchBoxInput.value = "";
  searchBoxForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const searchQuery = document.getElementById("search-box-input").value;
    console.log("Search query:", searchQuery);
    searchBoxWrapper.classList.add("hidden-box");
    backgroundBlur.classList.add("hidden-box");
  });
});
/////////////////////////// Profile Button /////////////////////////////////
const accountIcon = document.getElementById("account-icon");
const blurOverlay = document.getElementById("blur-overlay-2");
const formWrapper = document.getElementById("form-wrapper-2");
const loginForm = document.getElementById("login-form-2");
const registerForm = document.getElementById("register-form");
const registerLink = document.getElementById("register-link");
const loginLink = document.getElementById("login-link");
const registerButton = document.getElementById("register-button");


accountIcon.addEventListener("click", function () {
  blurOverlay.classList.remove("hidden-3");
  formWrapper.classList.remove("hidden-3");

  loginForm.classList.remove("hidden-3");
  registerForm.classList.add("hidden-3");
  
  document.getElementById("login-username").value = "";
  document.getElementById("login-password").value = "";
});

blurOverlay.addEventListener("click", function () {
  blurOverlay.classList.add("hidden-3");
  formWrapper.classList.add("hidden-3");
});

registerLink.addEventListener("click", function (event) {
  event.preventDefault(); 
  loginForm.classList.add("hidden-3");
  registerForm.classList.remove("hidden-3");

  document.getElementById("register-username").value = "";
  document.getElementById("register-email").value = "";
});

loginLink.addEventListener("click", function (event) {
  event.preventDefault();
  registerForm.classList.add("hidden-3");
  loginForm.classList.remove("hidden-3");

  document.getElementById("login-username").value = "";
  document.getElementById("login-password").value = "";
});


loginForm.addEventListener("submit", function (event) {
  event.preventDefault();


  document.getElementById("login-username").value = "";
  document.getElementById("login-password").value = "";
  
  blurOverlay.classList.add("hidden-3");
  formWrapper.classList.add("hidden-3");
});

registerButton.addEventListener("click", function (event) {

  document.getElementById("register-username").value = "";
  document.getElementById("register-email").value = "";

  document.getElementById("register-form").classList.add("hidden-3");
  document.getElementById("blur-overlay-2").classList.add("hidden-3");

  
  blurOverlay.classList.add("hidden-3");
  formWrapper.classList.add("hidden-3");
});
/////////////////////////// Add to Cart Button /////////////////////////////////
// Total items in the cart
let cartItemCount = 0;

// Popup variables
let popupItemCount = 0; // Tracks the count in the popup

const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");
const cartPopup = document.getElementById("cart-popup--5");
const overlay = document.getElementById("overlay--5");
const decreaseButton = document.getElementById("decrease-item-button--5");
const confirmButton = document.getElementById("confirm-button--5");
const currentItemCount = document.getElementById("current-item-count--5");

// Function to show messages
function showMessage(message) {
  const messageBox = document.createElement("div");
  messageBox.textContent = message;
  messageBox.style.position = "fixed";
  messageBox.style.top = "20px";
  messageBox.style.right = "20px";
  messageBox.style.backgroundColor = "#4caf50";
  messageBox.style.color = "white";
  messageBox.style.padding = "10px 20px";
  messageBox.style.borderRadius = "5px";
  messageBox.style.boxShadow = "0 4px 6px rgba(0,0,0,0.2)";
  messageBox.style.zIndex = "1000";

  document.body.appendChild(messageBox);

  setTimeout(() => {
    document.body.removeChild(messageBox);
  }, 1000);
}

// Function to update cart count display (red container)
function updateCartCountDisplay() {
  cartCount.textContent = cartItemCount;
}

// Add to cart functionality
addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartItemCount++; // Increase total cart count
    updateCartCountDisplay();
    showMessage("Item successfully added to cart!");
  });
});

// Show popup and blur background
document.querySelector(".cart-icon").addEventListener("click", function () {
  overlay.classList.remove("hidden-popup--5");
  cartPopup.classList.remove("hidden-popup--5");

  // Initialize popup count with total cart count
  popupItemCount = cartItemCount;
  currentItemCount.textContent = popupItemCount;
});

// Hide popup and remove blur
function closePopup() {
  overlay.classList.add("hidden-popup--5");
  cartPopup.classList.add("hidden-popup--5");
}

// Decrease item count in popup
decreaseButton.addEventListener("click", function () {
  if (popupItemCount > 0) {
    popupItemCount--; // Update popup count
    currentItemCount.textContent = popupItemCount; // Reflect updated count in popup
  } else {
    alert("No items to remove!");
  }
});

// Confirm changes and update the cart icon count
confirmButton.addEventListener("click", function () {
  if (popupItemCount <= cartItemCount) {
    cartItemCount = popupItemCount; // Sync popup count to total cart count
    updateCartCountDisplay(); // Update red container count
    closePopup(); // Close popup
  } else {
    alert("Invalid action: Cart count cannot exceed total items.");
  }
});

// Close popup when clicking on the overlay
overlay.addEventListener("click", closePopup);


/////////////////////////// Shopping Button /////////////////////////////////

document
  .getElementById("shopping-now-link")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const homeSection = document.getElementById("shopping-section");
    homeSection.scrollIntoView({ behavior: "smooth" });
  });

/////////////////////////// Hamburger /////////////////////////////////

const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

function toggleMenu() {
  hamburger.classList.toggle("active");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

///////////////////////////TIMER /////////////////////////////////
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 2); // Add 2 days
targetDate.setHours(targetDate.getHours() + 12); // Add 12 hours
targetDate.setMinutes(targetDate.getMinutes() + 42); // Add 42 minutes
targetDate.setSeconds(targetDate.getSeconds() + 60); // Add 60 seconds

// Function to calculate and update the countdown
function updateTimer() {
  const now = new Date();
  const difference = targetDate - now;

  if (difference <= 0) {
    clearInterval(timerInterval); // Stop the timer when the countdown is over
    document.querySelector(".timer").innerHTML = "<h2>Time's up!</h2>";
    return;
  }

  // Calculate remaining time
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  // Update the HTML
  document.getElementById("days").textContent = days.toString().padStart(2, "0");
  document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}

// Start the timer and update every second
const timerInterval = setInterval(updateTimer, 1000);
updateTimer(); 

////////////////////////////////////////// Latest articles ///////////////////////////////

const blurOverlayy = document.getElementById("blur-overlay-5");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const closeModal = document.getElementById("close-modal");

const airJordanLink = document.querySelector(".card:nth-child(1) a");
const timelessGreenLink = document.querySelector(".card:nth-child(2) a");
const ryderCupLink = document.querySelector(".card:nth-child(3) a");

function openModal(message) {
  blurOverlayy.classList.remove("hidden-modal");
  modal.classList.remove("hidden-modal");
  modalText.textContent = message;
}

function closeModalHandler() {
  blurOverlayy.classList.add("hidden-modal");
  modal.classList.add("hidden-modal");
}

airJordanLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal("Air Jordan: The iconic footwear for every occasion.");
});

timelessGreenLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal("Timeless Green: A fresh perspective on golfing style.");
});

ryderCupLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal("2024 Ryder Cup: The most anticipated golf event of the year.");
});

closeModal.addEventListener("click", closeModalHandler);
blurOverlayy.addEventListener("click", closeModalHandler);
