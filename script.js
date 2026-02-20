const style = document.createElement("style");
style.innerHTML = `
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.9s ease, transform 0.9s ease;
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
}
.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.hover-lift:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 30px rgba(0,0,0,0.2);
}
.image-float {
  transition: transform 0.6s ease;
}
.image-float:hover {
  transform: scale(1.06);
}
`;
document.head.appendChild(style);

const revealElements = document.querySelectorAll(
  "section, .course_card, .feature_row, .feature_center, .review-card, .about_text, .about_us_image"
);
revealElements.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => observer.observe(el));

document.querySelectorAll("button").forEach(btn => {
  btn.classList.add("hover-lift");
});

document.querySelectorAll("img").forEach(img => {
  img.classList.add("image-float");
});

const reviewContainer = document.querySelector(".review_page_sliding_cards_reviews");
if (reviewContainer) {
  let scrollAmount = 0;
  setInterval(() => {
    scrollAmount += 320;
    if (scrollAmount >= reviewContainer.scrollWidth) scrollAmount = 0;
    reviewContainer.scrollTo({
      left: scrollAmount,
      behavior: "smooth"
    });
  }, 3000);
}
window.addEventListener("mousemove", e => {
  const x = (window.innerWidth / 2 - e.clientX) / 50;
  const y = (window.innerHeight / 2 - e.clientY) / 50;

  document.querySelectorAll(".hero_image, .about_img_3").forEach(el => {
    el.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
  });
});

const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.background = "linear-gradient(90deg,#7c7cff,#00e0ff)";
progressBar.style.width = "0%";
progressBar.style.zIndex = "9999";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + "%";
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(anchor.getAttribute("href"))?.scrollIntoView({
      behavior: "smooth"
    });
  });
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".links");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) current = section.className;
  });

  navLinks.forEach(link => {
    link.style.opacity = link.textContent.toLowerCase().includes(current)
      ? "1"
      : "0.6";
  });
});

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", e => {
    const ripple = document.createElement("span");
    ripple.style.position = "absolute";
    ripple.style.width = ripple.style.height = "100px";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255,255,255,0.4)";
    ripple.style.left = e.offsetX - 50 + "px";
    ripple.style.top = e.offsetY - 50 + "px";
    ripple.style.pointerEvents = "none";
    ripple.style.animation = "ripple 0.6s ease-out";
    btn.style.position = "relative";
    btn.style.overflow = "hidden";
    btn.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement("style");
rippleStyle.innerHTML = `
@keyframes ripple {
  from { transform: scale(0); opacity: 0.7; }
  to { transform: scale(3); opacity: 0; }
}`;
document.head.appendChild(rippleStyle);

document.querySelectorAll("img").forEach(img => {
  img.loading = "lazy";
});

const counters = document.querySelectorAll(".info_item strong");
counters.forEach(counter => {
  const target = parseInt(counter.textContent);
  if (!isNaN(target)) {
    let count = 0;
    const increment = target / 50;
    const interval = setInterval(() => {
      count += increment;
      counter.textContent = Math.ceil(count);
      if (count >= target) {
        counter.textContent = target;
        clearInterval(interval);
      }
    }, 40);
  }
});
