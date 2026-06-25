
document.addEventListener('DOMContentLoaded', () => {

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loader-text');
  const loaderProgressBar = document.querySelector('.loader-progress-bar');
  const companyName = 'CodeCraft';
  let charIndex = 0;

  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
    }
    loaderProgressBar.style.width = `${progress}%`;
  }, 100);

  function typeLoaderText() {
    if (charIndex <= companyName.length) {
      loaderText.textContent = companyName.slice(0, charIndex);
      charIndex++;
      setTimeout(typeLoaderText, 90);
    } else {

      const checkFullProgress = setInterval(() => {
        if (progress >= 100) {
          clearInterval(checkFullProgress);
          setTimeout(() => {
            gsap.to(loader, {
              opacity: 0,
              y: -50,
              duration: 1,
              ease: 'power4.inOut',
              onComplete: () => {
                loader.style.display = 'none';
                triggerHeroAnimations();
              }
            });
          }, 400);
        }
      }, 50);
    }
  }

  typeLoaderText();

  function triggerHeroAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.title-row', {
      y: 120,
      opacity: 0,
      duration: 1.4,
      stagger: 0.15,
      ease: 'power4.out'
    });

    gsap.from('.reveal-item', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      delay: 0.4,
      ease: 'power3.out'
    });

    initScrollAnimations();
  }

  function initScrollAnimations() {

    const sections = ['#solutions', '#why-us', '#process', '#portfolio', '#team', '#faq', '#contact'];

    sections.forEach(secId => {
      const section = document.querySelector(secId);
      if (!section) return;

      const header = section.querySelector('.grid-header-wrap') || section.querySelector('.why-sticky-left') || section.querySelector('.faq-left-block');
      if (header) {
        gsap.from(header, {
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            toggleActions: 'play none none none'
          },
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out'
        });
      }
    });

    const statCards = document.querySelectorAll('.stat-lux-card[data-counter]');
    statCards.forEach(card => {
      const targetVal = parseInt(card.getAttribute('data-counter'), 10);
      const counterElement = card.querySelector('.lux-counter');
      if (!counterElement) return;

      gsap.to(counterElement, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        innerText: targetVal,
        duration: 2.2,
        snap: { innerText: 1 },
        ease: 'power2.out'
      });
    });

    gsap.from('.bento-box', {
      scrollTrigger: {
        trigger: '.bento-grid',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });

    gsap.from('.why-list-card', {
      scrollTrigger: {
        trigger: '.why-list-right',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });

    gsap.from('.flow-step', {
      scrollTrigger: {
        trigger: '.process-interactive-flow',
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });

    gsap.from('.portfolio-lux-card', {
      scrollTrigger: {
        trigger: '.asymmetric-portfolio-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 80,
      opacity: 0,
      duration: 1.2,
      stagger: 0.25,
      ease: 'power4.out'
    });

    gsap.from('.team-lux-card', {
      scrollTrigger: {
        trigger: '.team-lux-grid',
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }

  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('nav-menu');
  const burgerMenu = document.getElementById('burger-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let activeSection = '';
    const scrollOffset = window.scrollY + 120;

    document.querySelectorAll('section').forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollOffset >= top && scrollOffset < top + height) {
        activeSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSection}`) {
        link.classList.add('active');
      }
    });
  });

  burgerMenu.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    burgerMenu.classList.toggle('active');

    const lines = burgerMenu.querySelectorAll('.burger-line');
    if (navMenu.classList.contains('open')) {
      gsap.to(lines[0], { rotate: 45, y: 7, duration: 0.2 });
      gsap.to(lines[1], { opacity: 0, duration: 0.1 });
      gsap.to(lines[2], { rotate: -45, y: -7, duration: 0.2 });
      gsap.to(navMenu, { transform: 'translateX(0)', duration: 0.4, ease: 'power3.out' });
    } else {
      gsap.to(lines[0], { rotate: 0, y: 0, duration: 0.2 });
      gsap.to(lines[1], { opacity: 1, duration: 0.1 });
      gsap.to(lines[2], { rotate: 0, y: 0, duration: 0.2 });
      gsap.to(navMenu, { transform: 'translateX(100%)', duration: 0.4, ease: 'power3.in' });
    }
  });

  const themeToggle = document.getElementById('theme-toggle');

  themeToggle.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.className = 'light';
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.className = 'dark';
      localStorage.setItem('theme', 'dark');
    }

    setTimeout(drawWorldMap, 200);
  });

  const canvas = document.getElementById('world-map');
  const mapPoints = [
    { name: "O'zbekiston", x: 450, y: 160, size: 9, glow: true },
    { name: "Qozog'iston", x: 440, y: 110, size: 6 },
    { name: "Turkiya", x: 360, y: 170, size: 7 },
    { name: "BAA", x: 400, y: 210, size: 7 },
    { name: "Germaniya", x: 290, y: 130, size: 8, glow: true },
    { name: "AQSH East", x: 120, y: 150, size: 8, glow: true },
    { name: "AQSH West", x: 50, y: 170, size: 6 }
  ];

  function drawWorldMap() {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const isDark = document.documentElement.classList.contains('dark');
    const dotGridColor = isDark ? 'rgba(247, 244, 238, 0.08)' : 'rgba(10, 10, 10, 0.04)';
    const pointColor = isDark ? '#FFFFFF' : '#111111';
    const arcColor = isDark ? 'rgba(247, 244, 238, 0.15)' : 'rgba(10, 10, 10, 0.1)';
    const hubColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)';

    ctx.clearRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = dotGridColor;
    for (let x = 0; x < rect.width; x += 15) {
      for (let y = 0; y < rect.height; y += 15) {
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const hubNode = mapPoints[0];
    ctx.strokeStyle = arcColor;
    ctx.lineWidth = 1.5;

    mapPoints.forEach(pt => {
      if (pt !== hubNode) {
        ctx.beginPath();
        ctx.moveTo(hubNode.x, hubNode.y);

        const ctrlX = (hubNode.x + pt.x) / 2;
        const ctrlY = (hubNode.y + pt.y) / 2 - 40;
        ctx.quadraticCurveTo(ctrlX, ctrlY, pt.x, pt.y);
        ctx.stroke();
      }
    });

    mapPoints.forEach(pt => {
      if (pt.glow) {
        ctx.fillStyle = hubColor;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = pointColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size / 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  setTimeout(drawWorldMap, 100);
  window.addEventListener('resize', drawWorldMap);

  const track = document.getElementById('testimonials-lux-track');
  const prevBtn = document.getElementById('prev-review');
  const nextBtn = document.getElementById('next-review');
  const progressBar = document.getElementById('slider-progress-bar');

  if (track && prevBtn && nextBtn) {
    const slides = Array.from(track.children);
    let slideIndex = 0;

    function updateSlider(index) {
      track.style.transform = `translateX(-${index * 100}%)`;
      const percentage = ((index + 1) / slides.length) * 100;
      progressBar.style.width = `${percentage}%`;
      slideIndex = index;
    }

    prevBtn.addEventListener('click', () => {
      let index = slideIndex - 1;
      if (index < 0) index = slides.length - 1;
      updateSlider(index);
    });

    nextBtn.addEventListener('click', () => {
      let index = slideIndex + 1;
      if (index >= slides.length) index = 0;
      updateSlider(index);
    });

    setInterval(() => {
      let index = slideIndex + 1;
      if (index >= slides.length) index = 0;
      updateSlider(index);
    }, 8000);
  }

  const faqTriggers = document.querySelectorAll('.faq-lux-trigger');

  faqTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-lux-item').forEach(innerItem => {
        innerItem.classList.remove('active');
        innerItem.querySelector('.faq-lux-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-lux-answer');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('input[type="text"]').value;
      alert(`Muvaffaqiyatli, ${name}! Xabaringiz CodeCraft boshqaruv tizimiga yuborildi. Biz 2 soat ichida bog'lanamiz.`);
      form.reset();
    });
  }
});
