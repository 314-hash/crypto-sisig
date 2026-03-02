// Initialize Lucide Icons
lucide.createIcons();

// Configuration
const frameCount = 300;
const canvas = document.getElementById('hero-canvas');
const context = canvas.getContext('2d');
const currentFrame = (index) => `ezgif-frame-${index.toString().padStart(3, '0')}.png`;

// Images Array
const images = [];
const airbnb = {
  frame: 0
};

// Preloading Strategy
let framesLoaded = 0;
const preloadLimit = 60; // Load first 60 frames before showing

function preloadImages() {
  return new Promise((resolve) => {
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
      img.onload = () => {
        framesLoaded++;
        if (framesLoaded === preloadLimit) {
          console.log('Initial frames loaded');
          resolve();
        }
      };
    }
  });
}

// Canvas Setup
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
}

function render() {
  const img = images[Math.floor(airbnb.frame)];
  if (img && img.complete) {
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * scale, img.height * scale);
  }
}

window.addEventListener('resize', resizeCanvas);

// GSAP Animations
async function init() {
  await preloadImages();
  resizeCanvas();

  // 1. Scroll-tied Frame Animation
  gsap.to(airbnb, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
      scrub: 0.5,
      start: "top top",
      end: "bottom bottom",
    },
    onUpdate: render
  });

  // 2. UI Overlay Timelines
  const mainTl = gsap.timeline({
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });

  // SECTION 1: HERO (0-60)
  mainTl.to("#hero-section .logo-text", { opacity: 0, scale: 0.8, y: -50, duration: 20 }, 0);
  mainTl.to("#hero-section .tagline", { opacity: 1, y: 0, duration: 10 }, 5);
  mainTl.to("#hero-section .btn-group", { opacity: 1, duration: 10 }, 15);
  mainTl.to("#hero-section", { opacity: 0, display: "none", duration: 5 }, 55);

  // SECTION 2: PRODUCT (61-110)
  mainTl.set("#product-section", { display: "flex" }, 60);
  mainTl.to("#card-solo", { opacity: 1, x: 0, duration: 10 }, 65);
  mainTl.to("#card-duo", { opacity: 1, x: 0, duration: 10 }, 75);
  mainTl.to("#card-bulk", { opacity: 1, x: 0, duration: 10 }, 85);
  mainTl.to("#product-section", { opacity: 0, display: "none", duration: 5 }, 105);

  // SECTION 3: ENERGY (111-160)
  mainTl.set("#energy-section", { display: "flex" }, 110);
  mainTl.from("#energy-section .neon-title", { scale: 1.5, opacity: 0, duration: 15 }, 115);
  mainTl.to({ val: 25 }, {
    val: 200,
    duration: 30,
    onUpdate: function() {
      document.getElementById('pax-counter').textContent = Math.floor(this.targets()[0].val);
    }
  }, 120);
  mainTl.to("#energy-section", { opacity: 0, display: "none", duration: 5 }, 155);

  // SECTION 4: SOCIAL (161-210)
  mainTl.set("#social-section", { display: "flex" }, 160);
  mainTl.from("#social-section .testimonial", { y: 100, opacity: 0, duration: 20 }, 165);
  mainTl.to("#social-section", { opacity: 0, display: "none", duration: 5 }, 205);

  // SECTION 5: BRAND STORY (211-250)
  mainTl.set("#brand-section", { display: "flex" }, 210);
  mainTl.from("#brand-section h2", { x: -100, opacity: 0, duration: 15 }, 215);
  mainTl.to("#brand-section", { opacity: 0, display: "none", duration: 5 }, 245);

  // SECTION 6: FINAL CTA (251-300)
  mainTl.set("#final-section", { display: "flex" }, 250);
  mainTl.from("#final-section .mega-title", { scale: 0.5, opacity: 0, shadow: "0 0 100px #39ff14", duration: 20 }, 255);
  mainTl.from("#final-section .location-tag", { y: 20, opacity: 0, duration: 10 }, 275);
}

// Start
init();
