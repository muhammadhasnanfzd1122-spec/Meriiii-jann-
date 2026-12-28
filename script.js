
const PASSWORD = "2530";

const pages = document.querySelectorAll(".page");

let currentPage = 0;
let unlocked = false;

let touchStartX = 0;
let touchStartY = 0;

const controls = document.getElementById("controls");
const previousButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const progress = document.getElementById("fill");
const pageCount = document.getElementById("count");
const hint = document.getElementById("hint");


/* SHOW PAGE */

function showPage(index) {

  if (index < 0 || index >= pages.length) {
    return;
  }

  // Password ke bina story nahi khulegi
  if (index >= 2 && !unlocked) {
    return;
  }

  pages[currentPage].classList.remove("active");

  currentPage = index;

  pages[currentPage].classList.add("active");

  // Progress bar
  let percentage =
    ((currentPage + 1) / pages.length) * 100;

  progress.style.width = percentage + "%";

  // Page number
  pageCount.textContent =
    String(currentPage + 1).padStart(2, "0")
    + " / "
    + String(pages.length).padStart(2, "0");

  // Navigation buttons
  previousButton.disabled = currentPage === 0;

  nextButton.disabled =
    currentPage === pages.length - 1;

  // Password screen par navigation hide
  if (currentPage === 0 ||
      (currentPage === 1 && !unlocked)) {

    controls.style.display = "none";

  } else {

    controls.style.display = "flex";

  }

  // Swipe hint
  hint.style.opacity =
    currentPage === pages.length - 1 ? "0" : "1";

}


/* NEXT PAGE */

function nextPage() {

  // Lock page ko skip nahi kar sakte
  if (currentPage === 1 && !unlocked) {
    return;
  }

  showPage(currentPage + 1);

}


/* PREVIOUS PAGE */

function previousPage() {

  showPage(currentPage - 1);

}


/* PASSWORD CHECK */

function unlockStory() {

  const input = document.getElementById("pin");

  const error = document.getElementById("error");

  if (input.value === PASSWORD) {

    unlocked = true;

    error.textContent = "";

    showPage(2);

  } else {

    error.textContent =
      "Password galat hai jaan, phir try karo ♡";

    input.value = "";

    input.focus();

  }

}


/* ENTER KEY */

document.getElementById("pin").addEventListener(
  "keydown",
  function(event) {

    if (event.key === "Enter") {

      unlockStory();

    }

  }
);


/* RESTART STORY */

function restartStory() {

  unlocked = false;

  document.getElementById("pin").value = "";

  showPage(0);

}


/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", function(event) {

  if (event.key === "ArrowRight") {

    nextPage();

  }

  if (event.key === "ArrowLeft") {

    previousPage();

  }

});


/* MOBILE SWIPE */

document.addEventListener("touchstart", function(event) {

  touchStartX = event.changedTouches[0].screenX;

  touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


document.addEventListener("touchend", function(event) {

  let touchEndX = event.changedTouches[0].screenX;

  let touchEndY = event.changedTouches[0].screenY;

  let differenceX = touchEndX - touchStartX;

  let differenceY = touchEndY - touchStartY;

  // Sirf horizontal swipe
  if (
    Math.abs(differenceX) > 55 &&
    Math.abs(differenceX) > Math.abs(differenceY) * 1.2
  ) {

    if (differenceX < 0) {

      nextPage();

    } else {

      previousPage();

    }

  }

}, { passive: true });


/* FLOATING STARS */

const starArea = document.getElementById("stars");

function createStars() {

  for (let i = 0; i < 22; i++) {

    const star = document.createElement("span");

    star.innerHTML = "✦";

    star.style.position = "absolute";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.color = "#d99caf";

    star.style.fontSize =
      (6 + Math.random() * 9) + "px";

    star.style.opacity = 0.15 + Math.random() * 0.5;

    star.style.animation =
      "twinkle " + (2 + Math.random() * 4) + "s infinite alternate";

    starArea.appendChild(star);

  }

}


/* ANIMATION */

const animationStyle = document.createElement("style");

animationStyle.innerHTML = `
@keyframes twinkle {

  from {
    opacity: 0.15;
    transform: scale(0.8);
  }

  to {
    opacity: 0.9;
    transform: scale(1.4);
  }

}
`;

document.head.appendChild(animationStyle);

createStars();


/* INITIAL PAGE */

showPage(0);
