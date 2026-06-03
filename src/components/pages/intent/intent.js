import "./intent.scss";
// >===================
const heroData = [
  {
    query: "I need a website.",
    image: "vision.jpg",
    answer:
      "Every project starts with understanding the objective behind it. The right solution depends on goals, users and requirements. A clear direction leads to better decisions throughout development.",
  },
  {
    query: "Will users find what they need?",
    image: "experience.jpg",
    answer:
      "A good interface should guide users without requiring extra effort. Clear structure and intuitive navigation help people reach their goals faster. Simplicity often creates the best experience.",
  },
  {
    query: "Will it work on every device?",
    image: "precision.jpg",
    answer:
      "Users expect the same quality whether they visit from a phone, tablet or desktop. Responsive layouts and consistent behavior are essential parts of development. Reliability builds trust from the very first interaction.",
  },
  {
    query: "What about the small details?",
    image: "detail.jpg",
    answer:
      "Details shape how quality is perceived. Spacing, animations, states and micro-interactions influence the experience more than most people realize. Thoughtful refinement makes an interface feel complete.",
  },
  {
    query: "Will it be easy to use?",
    image: "comfort.jpg",
    answer:
      "People remember how a product feels more than how it looks. A successful website should feel natural, predictable and comfortable to navigate. Good usability turns visitors into returning users.",
  },
];
const searchWord = document.querySelector(".search-box__word");
const searchMeasure = document.querySelector(".search-box__measure");
const heroImage = document.querySelector(".hero__image");
const answerText = document.querySelector(".hero__answer-text");
const counter = document.querySelector(".hero__counter");
const dots = document.querySelectorAll(".hero__dot");
let currentSlide = 0;
// >------------- druck --------------
function typeText(text, element, speed = 180) {
  return new Promise((resolve) => {
    element.textContent = "";
    let index = 0;
    const timer = setInterval(() => {
      element.textContent += text[index];
      index++;
      if (index >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}
// await typeText(heroData[0].query, searchWord);
function eraseText(element, speed = 60) {
  return new Promise((resolve) => {
    let text = element.textContent;
    const timer = setInterval(() => {
      text = text.slice(0, -1);
      element.textContent = text;
      if (!text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}
// ?-------------------
function renderSlide(index) {
  const slide = heroData[index];
  answerText.textContent = slide.answer;
  counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(heroData.length).padStart(2, "0")}`;
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("hero__dot--active", dotIndex === index);
  });
}
async function runHero() {
  await wait(5000);
  answerText.classList.add("hero__answer-text--hidden");
  await wait(1000);
  while (currentSlide < heroData.length) {
    const slide = heroData[currentSlide];
    answerText.classList.add("hero__answer-text--hidden");
    await typeText(slide.query, searchWord);
    await wait(500);
    renderSlide(currentSlide);
    await wait(500);
    answerText.classList.remove("hero__answer-text--hidden");
    await wait(7000);
    await eraseText(searchWord);
    await wait(1000);
    currentSlide++;
  }
  await typeText("Show me your work.", searchWord);
  await wait(1500);
  const workSection = document.querySelector(".work");
  const header = document.querySelector(".header");
  smoothScrollTo(workSection.offsetTop - header.offsetHeight - 40, 3000);
}
function smoothScrollTo(targetY, duration = 2500) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();
  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, startY + distance * ease);
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  requestAnimationFrame(animate);
}

runHero();
// ?----------------
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
// test();
// typeText();
// renderSlide();
// runHeroSequence();
