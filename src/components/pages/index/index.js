import "./index.scss";
// >===================
import vision from "@img/vision.jpg";
import experience from "@img/experience.jpg";
import precision from "@img/precision.jpg";
import detaill from "@img/detaill.jpg";
import comfort from "@img/comfort.jpg";
const defaultSlide = {
  query: "",
  image: vision,
  answer: `
    Custom websites, from concept to implementation.
  `,
};
const heroData = [
  {
    query: "Where does a project begin?",
    image: vision,
    answer: `
 <span class="hero__accent">Understanding the objective</span> comes first.
The right approach depends on
<span class="hero__accent">goals, users, and requirements</span>.
A clear direction leads to better decisions throughout the project.
  `,
  },
  {
    query: "Will users find what they need?",
    image: experience,
    answer: `
    A good interface should guide users without requiring extra effort.
    <span class="hero__accent">Clear structure</span> and
    <span class="hero__accent">intuitive navigation</span>
    help people reach their goals faster.
    <span class="hero__accent">Simplicity</span> often creates the best experience.
  `,
  },
  {
    query: "Will it be easy to use?",
    image: comfort,
    answer: `
    People remember
    <span class="hero__accent">the feeling of a product</span>
    more than how it looks.
    A successful website should feel natural, predictable and comfortable to navigate.
    <span class="hero__accent">Good usability</span>
    turns visitors into returning users.
  `,
  },
  {
    query: "What about the small details?",
    image: precision,
    answer: `
   <span class="hero__accent">Details</span>
shape the perception of quality.
Intervals, animations, states, and microinteractions
have a greater impact on the experience</span>
than most people realize.
Thoughtful refinement creates the impression of a complete interface.
Even the most complex product should be
<span class="hero__accent">understandable and intuitive</span>.
  `,
  },
  {
    query: "Will this work on every device?",
    image: detaill,
    answer: `
    Users expect the same experience whether they're visiting your site on a phone, tablet, or computer.
    <span class="hero__accent">Ease of use</span>
    and <span class="hero__accent">Navigation</span>
    should remain consistent across all devices.
    Every screen deserves the same level of attention.
`,
  },
];
const searchWord = document.querySelector(".search-box__word");
const searchMeasure = document.querySelector(".search-box__measure");
const heroImage = document.querySelector(".hero__image");
const answerText = document.querySelector(".hero__answer-text");
const counter = document.querySelector(".hero__counter");
const dots = document.querySelectorAll(".hero__dot");
answerText.innerHTML = defaultSlide.answer;
heroImage.src = defaultSlide.image;
let currentSlide = 0;
// >------------- druk --------------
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
function renderSlide(index) {
  const slide = heroData[index];
  heroImage.src = slide.image;
  answerText.innerHTML = slide.answer;
  counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(heroData.length).padStart(2, "0")}`;
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("hero__dot--active", dotIndex === index);
  });
}
function resetHero() {
  currentSlide = 0;
  searchWord.textContent = "";
  answerText.innerHTML = defaultSlide.answer;
  heroImage.src = defaultSlide.image;
  counter.textContent = `01 / ${String(heroData.length).padStart(2, "0")}`;
  dots.forEach((dot, index) => {
    dot.classList.toggle("hero__dot--active", index === 0);
  });
}
async function runHero() {
  await wait(2000);
  answerText.classList.add("hero__answer-text--hidden");
  await wait(1000);
  while (currentSlide < heroData.length) {
    console.log("slide:", currentSlide);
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

  await typeText("Show me the details.", searchWord);
  await wait(1500);
  const heroSection = document.querySelector(".hero");
  if (window.scrollY > heroSection.offsetHeight) {
    return;
  }
  const workSection = document.querySelector(".details");
  const header = document.querySelector(".header");
  smoothScrollTo(workSection.offsetTop - header.offsetHeight - 20, 3000);
  await wait(10000);
  resetHero();
}
async function changeSlide(index) {
  heroImage.classList.add("hero__image--hidden");
  await wait(800);
  heroImage.src = heroData[index].image;
  renderSlide(index);
  heroImage.classList.remove("hero__image--hidden");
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
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
// >===== form (old version) =======
// const form = document.querySelector(".contacts");
// if (form) {
//   form.addEventListener("submit", async function (e) {
//     e.preventDefault();
//     const submitButton = this.querySelector('[type="submit"]');
//     const name = this.querySelector('[name="name"]').value.trim();
//     const messenger = this.querySelector('[name="messenger"]').value.trim();
//     const contact = this.querySelector('[name="contact"]').value.trim();
//     const website = this.querySelector('[name="website"]').value.trim();
//     if (!name || !messenger || !contact) {
//       alert("Please fill in all fields");
//       return;
//     }
//     if (name.length < 2) {
//       alert("Please enter a valid name");
//       return;
//     }
//     if (contact.length < 3) {
//       alert("Please enter a valid contact");
//       return;
//     }
//     submitButton.disabled = true;
//     try {
//       const response = await fetch("/.netlify/functions/send", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name,
//           messenger,
//           contact,
//           website,
//         }),
//       });
//       const result = await response.json();
//       if (!response.ok || !result.ok) {
//         throw new Error(result.message || "Server error");
//       }
//       alert("Thank you! I'll get back to you soon.");
//       this.reset();
//       window.flsPopup?.close();
//     } catch (error) {
//       console.error(error);
//       alert("Failed to send. Please try again later.");
//     } finally {
//       submitButton.disabled = false;
//     }
//   });
// }
// ?----------------------new version------------
/// >===== form =======
const form = document.querySelector(".contacts");

if (form) {
  const contactPopup = document.querySelector('[data-fls-popup="contact"]');

  document.addEventListener("afterPopupClose", (e) => {
    if (e.detail.popup.targetOpen.element !== contactPopup) return;

    form.classList.remove("contacts--submitted");
    form.reset();
  });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitButton = this.querySelector('[type="submit"]');
    const name = this.querySelector('[name="name"]').value.trim();
    const messenger = this.querySelector('[name="messenger"]').value.trim();
    const contact = this.querySelector('[name="contact"]').value.trim();
    const website = this.querySelector('[name="website"]').value.trim();

    if (!name || !messenger || !contact) {
      alert("Please fill in all fields");
      return;
    }

    if (name.length < 2) {
      alert("Please enter a valid name");
      return;
    }

    if (contact.length < 3) {
      alert("Please enter a valid contact");
      return;
    }

    submitButton.disabled = true;

    try {
      const response = await fetch("/.netlify/functions/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          messenger,
          contact,
          website,
        }),
      });

      const result = await response.json();

console.log(response.status);
console.log(result);
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Server error");
      }

      this.reset();
      this.classList.add("contacts--submitted");

    } catch (error) {
      console.error(error);
      alert("Failed to send. Please try again later.");
    } finally {
      submitButton.disabled = false;
    }
  });
}
// ?---------------------------------
// >========= Animate/ text-druk ============
window.addEventListener("load", () => {
  const text = document.querySelector(".animate__text p");
  if (!text) return;
  const lines = ["From idea", "to interface"];
  text.innerHTML = "";
  async function typeText() {
    for (let i = 0; i < lines.length; i++) {
      const span = document.createElement("span");
      text.appendChild(span);
      for (const char of lines[i]) {
        span.textContent += char;
        await sleep(100);
      }
      if (i < lines.length - 1) {
        text.appendChild(document.createElement("br"));
        await sleep(300);
      }
    }
  }
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  setTimeout(typeText, 4000);
});
// >----------- Preloader --------
window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");
  const animate = document.querySelector(".animate");

  setTimeout(() => {
    const rect = animate.getBoundingClientRect();

    animate.style.position = "fixed";
    animate.style.left = `${rect.left}px`;
    animate.style.top = `${rect.top}px`;
    animate.style.width = `${rect.width}px`;
    animate.style.height = `${rect.height}px`;
    animate.style.margin = "0";

    requestAnimationFrame(() => {
      animate.style.left = "0px";
      animate.style.top = "0px";
      animate.style.transformOrigin = "top left";
      animate.style.transform = "scale(0.02)";
      animate.style.opacity = "0";
    });
  }, 7500);

  setTimeout(() => {
    preloader.style.opacity = "0";
  }, 8000);

  setTimeout(() => {
      document.documentElement.classList.add("preloader-loaded");
    preloader.remove();
    runHero();
  }, 8500);
});