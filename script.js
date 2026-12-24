
// ====================================
// BABY EKANSHA NAMING CEREMONY
// ====================================

// CHANGE THE REVEAL DATE HERE
// Countdown ends at midnight IST on 26 Dec 2026.

const revealDate = new Date(
  "2026-12-26T00:00:00+05:30"
).getTime();

const babyName = "Ekansha";


// ====================================
// FLOATING HEARTS AND FLOWERS
// ====================================

const floatingContainer =
  document.getElementById("floatingContainer");

function createFloating() {

  const item = document.createElement("div");

  item.className = "floating";

  const symbols = [
    "💕", "💗", "💖", "🌸", "✨",
    "🌷", "🦋", "💜", "🎀"
  ];

  item.innerText =
    symbols[Math.floor(Math.random() * symbols.length)];

  item.style.left = Math.random() * 100 + "%";

  item.style.fontSize =
    (15 + Math.random() * 25) + "px";

  item.style.animationDuration =
    (5 + Math.random() * 5) + "s";

  floatingContainer.appendChild(item);

  setTimeout(() => item.remove(), 10000);
}

setInterval(createFloating, 600);


// ====================================
// GUESS MY NAME POPUP
// ====================================

const guessButton =
  document.getElementById("guessButton");

const popup = document.getElementById("popup");

const closePopup =
  document.getElementById("closePopup");

guessButton.addEventListener("click", () => {

  if (Date.now() >= revealDate) {
    revealBabyName();
    return;
  }

  popup.classList.add("active");

});

closePopup.addEventListener("click", () => {
  popup.classList.remove("active");
});

popup.addEventListener("click", (event) => {
  if (event.target === popup) {
    popup.classList.remove("active");
  }
});


// ====================================
// COUNTDOWN
// ====================================

let countdownInterval;

function updateCountdown() {

  const now = Date.now();
  const distance = revealDate - now;

  if (distance <= 0) {

    clearInterval(countdownInterval);

    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";

    revealBabyName();

    return;
  }

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (distance / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (distance / 1000) % 60
  );

  document.getElementById("days").innerText =
    String(days).padStart(2, "0");

  document.getElementById("hours").innerText =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").innerText =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").innerText =
    String(seconds).padStart(2, "0");
}

countdownInterval = setInterval(updateCountdown, 1000);

updateCountdown();


// ====================================
// GRAND NAME REVEAL
// ====================================

let nameRevealed = false;

function revealBabyName() {

  if (nameRevealed) return;

  nameRevealed = true;

  document.getElementById("hiddenName").style.display =
    "none";

  document.getElementById("revealedName").hidden =
    false;

  // Insert the name only when the reveal happens
  const name = document.createElement("div");

  name.className = "name-animation";
  name.innerText = babyName;

  document.querySelector(".revealed-content")
    .insertBefore(
      name,
      document.querySelector(".name-message")
    );

  document.getElementById("waitingMessage").innerText =
    "The secret is finally revealed! 💖";

  document.getElementById("guessButton").innerText =
    "Our Princess " + babyName + " 💗";

  popup.classList.remove("active");

  // Close suspense and bring guests to the reveal
  document.getElementById("nameReveal")
    .scrollIntoView({ behavior: "smooth" });

  // Grand celebration effects
  for (let i = 0; i < 60; i++) {
    setTimeout(createFloating, i * 100);
  }

}


// ====================================
// BACKGROUND MUSIC
// ====================================

const music =
  document.getElementById("backgroundMusic");

const musicButton =
  document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {

  if (music.paused) {

    try {

      await music.play();

      musicButton.innerText = "♫ Pause Music";

    } catch (error) {

      alert(
        "Please add baby-music.mp3 to the main project folder."
      );

    }

  } else {

    music.pause();

    musicButton.innerText = "♫ Play Music";

  }

});


// ====================================
// BABY MEMORIES SLIDESHOW
// ====================================

const slides = [

  {
    image: './images/papa24.jpeg',
    caption: "Our Little Angel 💗"
  },

  {
    image: './images/papa19.jpeg',
    caption: "Our Sweet Little Smile 🌸"
  },

  {
    image: './images/papa31.jpeg',
    caption: "Precious Memories 💕"
  },
  {
    image: './images/papa3.jpeg',
    caption: "Precious Memories 💕"
  },
  {
    image: './images/papa4.jpeg',
    caption: "Precious Memories 💕"
  },
  {
    image: './images/papa34.jpeg',
    caption: "Precious Memories 💕"
  },

  {
    image: './images/papa5.jpeg',
    caption: "Precious Memories 💕"
  },

  {
    image: './images/papa10.jpeg',
    caption: "Precious Memories 💕"
  },
{
    image: './images/papa20.jpeg',
    caption: "Precious Memories 💕"
  },
  {
    image: './images/papa27.jpeg',
    caption: "Precious Memories 💕"
  },

  {
    image: './images/papa48.jpg',
    caption: "Our Happy Family 👨‍👩‍👧"
  },
   {
    image: './images/papa37.jpeg',
    caption: "baby 🤲🏻"
  },
    {
    image: './images/papa39.jpeg',
    caption: "Our Cute Baby 💖"
  },
    {
    image: './images/papa46.jpeg',
    caption: "Cherishing Every Moment 🌷"
  },

  {
    image: './images/papa2.jpeg',
    caption: "Our Cute Princess 💖"
  },
    {
    image: './images/papa30.jpeg',
    caption: "baby's happy moments 🌸"
  },
    {
    image: './images/papa35.jpeg',
    caption: "Our Little Star ✨"
  },

];

let currentSlide = 0;

function showSlide() {

  const image =
    document.getElementById("slideImage");

  image.src = slides[currentSlide].image;

  document.getElementById("slideCaption").innerText =
    slides[currentSlide].caption;

}

document.getElementById("nextSlide")
  .addEventListener("click", () => {

    currentSlide =
      (currentSlide + 1) % slides.length;

    showSlide();

  });

document.getElementById("prevSlide")
  .addEventListener("click", () => {

    currentSlide =
      (currentSlide - 1 + slides.length) %
      slides.length;

    showSlide();

  });

// Automatic slideshow
setInterval(() => {

  currentSlide =
    (currentSlide + 1) % slides.length;

  showSlide();

}, 4000);


