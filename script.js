// Loop typewriter effect for #animated-name
function loopTypewriter() {
  const name = document.getElementById('animated-name');
  if (!name) return;
  name.style.animation = 'none';
  void name.offsetWidth;
  name.style.animation = 'typing 3s steps(20, end) forwards, blinkCaret 0.7s step-end infinite';
  setTimeout(loopTypewriter, 4000); // 3s typing + 0.5s pause
}
document.addEventListener('DOMContentLoaded', loopTypewriter);
// Animate only the name (not intro), loop with 2s pause
function animateNameLoop() {
  const letters = document.querySelectorAll('#animated-name .letter');
  letters.forEach(el => el.classList.remove('animated'));
  letters.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('animated');
    }, i * 80);
  });
  setTimeout(animateNameLoop, letters.length * 80 + 2000);
}
document.addEventListener('DOMContentLoaded', animateNameLoop);

// Hover effect cho social icons
const icons = document.querySelectorAll('.socials a');
icons.forEach(icon => {
  icon.addEventListener('mouseenter', () => icon.classList.add('hover'));
  icon.addEventListener('mouseleave', () => icon.classList.remove('hover'));
});

// Scroll animation effect for cards (once)
const cards = document.querySelectorAll('.card');
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => cardObserver.observe(card));


// One-time reveal for sections and heading underline
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  const onceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show-animate', 'revealed');
        // animate underline inside the section headings
        const underlineEls = entry.target.querySelectorAll('.heading-underline');
        underlineEls.forEach(el => el.style.transform = 'translateX(-50%) scaleX(1)');
        onceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(sec => onceObserver.observe(sec));


  // Highlight nav link based on scroll position
  const navLinks = document.querySelectorAll('nav .nav-link');
  const sectionIds = ['about', 'services', 'project', 'contact'];
  function setActiveNav() {
    let activeSection = '';
    const scrollY = window.scrollY + 120;
    if (document.getElementById('contact') && scrollY >= document.getElementById('contact').offsetTop) {
      activeSection = 'contact';
    } else if (document.querySelector('.section') && scrollY >= document.querySelector('.section').offsetTop) {
      activeSection = 'project';
    } else if (document.getElementById('services') && scrollY >= document.getElementById('services').offsetTop) {
      activeSection = 'services';
    } else if (document.getElementById('about') && scrollY >= document.getElementById('about').offsetTop) {
      activeSection = 'about';
    }
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === activeSection);
    });
    
  }
  window.addEventListener('scroll', setActiveNav);
  setActiveNav();

  // Only animate name letters, no typewriter effect for intro
});
// scroll-animation.js
document.addEventListener("DOMContentLoaded", () => {
  const scrollElements = document.querySelectorAll(".scroll-left, .scroll-right");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // chỉ chạy 1 lần
      }
    });
  }, { threshold: 0.2 });

  scrollElements.forEach(el => observer.observe(el));
});

