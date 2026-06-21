const giftMemories = [
  {
    image: "images/photo1.jpeg",
    title: "My First Birthday 🎂",
    text: "Papa, meri pehli birthday ko itna special banane ke liye thank you. ❤️"
  },
  {
    image: "images/photo4.jpeg",
    title: "Our Selfie Moments 📸",
    text: "Aapke saath har selfie meri favourite memory hai. 💕"
  },
  {
    image: "images/photo6.jpeg",
    title: "Diwali Memories 🪔",
    text: "Har festival aapke saath aur bhi khoobsurat lagta hai. ✨"
  }
];

const photos = [
  { src: "images/photo1.jpeg", text: "My First Birthday 🎂" },
  { src: "images/photo2.jpeg", text: "Khatu Shyam Ji Memories 👧" },
  { src: "images/photo3.jpeg", text: "Birthday Memories 🎂" },
  { src: "images/photo4.jpeg", text: "Selfie Moments ❤️" },
  { src: "images/photo5.jpeg", text: "Special Memories ✨" },
  { src: "images/photo6.jpeg", text: "Diwali Memories 📸" },
  { src: "images/photo7.jpeg", text: "Papa Day Moments 💕" }
];

const intro = document.getElementById("intro");
const game = document.getElementById("game");
const slideshow = document.getElementById("slideshow");
const gallery = document.getElementById("gallery");
const letter = document.getElementById("letter");

const slideImage = document.getElementById("slideImage");
const caption = document.getElementById("caption");

const memoryCard = document.getElementById("memoryCard");
const memoryImage = document.getElementById("memoryImage");
const memoryTitle = document.getElementById("memoryTitle");
const memoryText = document.getElementById("memoryText");

const music = document.getElementById("music");
const startBtn = document.getElementById("startBtn");

let unlocked = 0;
let current = 0;

startBtn.addEventListener("click", () => {

  music.play().catch(err => console.log(err));

  intro.classList.add("hidden");
  game.classList.remove("hidden");

});

function unlockMemory(index) {

  const gifts = document.querySelectorAll(".gift");

  if (gifts[index].classList.contains("opened")) return;

  gifts[index].classList.add("opened");
  gifts[index].textContent = "❤️";

  memoryImage.src = giftMemories[index].image;
  memoryTitle.textContent = giftMemories[index].title;
  memoryText.textContent = giftMemories[index].text;

  memoryCard.classList.remove("hidden");

  unlocked++;

  if (unlocked === 3) {

    setTimeout(() => {

      game.classList.add("hidden");
      slideshow.classList.remove("hidden");

      showSlide();

    }, 3000);
  }
}

function showSlide() {

  slideImage.src = photos[current].src;
  caption.textContent = photos[current].text;

  current++;

  if (current < photos.length) {
    setTimeout(showSlide, 2500);
  } else {

    setTimeout(() => {

      slideshow.classList.add("hidden");
      gallery.classList.remove("hidden");
      letter.classList.remove("hidden");

      window.scrollTo({
        top: gallery.offsetTop,
        behavior: "smooth"
      });

    }, 2500);
  }
}