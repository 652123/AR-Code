document.addEventListener('DOMContentLoaded', () => {

  // Memaksa scroll ke atas saat refresh & membersihkan link (menghilangkan #contact)
  if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  if (window.location.hash) {
    window.history.replaceState(null, null, window.location.pathname);
  }

  // Preloader Logic
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.classList.add('loaded');
    }, 300); // 300ms aesthetic buffer so it doesn't snap if cached exactly 0ms
  });

  // Navbar blur on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-lg', 'border-b', 'border-slate-800/80', 'bg-slate-950/80');
      navbar.classList.remove('bg-slate-950/70', 'border-transparent');
    } else {
      navbar.classList.remove('shadow-lg', 'bg-slate-950/80');
      navbar.classList.add('bg-slate-950/70', 'border-transparent');
    }
  });

  // IntersectionObserver for Reveal Animations
  const reveals = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(
    entries,
    observer
  ) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });

  // Mobile Menu Logic
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  let isMenuOpen = false;

  if (mobileMenuBtn && mobileMenu) {
    function toggleMenu() {
      isMenuOpen = !isMenuOpen;
      const spans = mobileMenuBtn.querySelectorAll('span');
      
      if (isMenuOpen) {
        // Open Card
        mobileMenu.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
        mobileMenu.classList.add('opacity-100', 'scale-100', 'pointer-events-auto');
        
        // Morph to X
        if(spans.length === 3) {
          spans[0].classList.replace('-translate-y-1.5', 'translate-y-0');
          spans[0].classList.add('rotate-45');
          spans[1].classList.replace('opacity-100', 'opacity-0');
          spans[2].classList.replace('translate-y-1.5', 'translate-y-0');
          spans[2].classList.add('-rotate-45');
        }
      } else {
        // Close Card
        mobileMenu.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
        mobileMenu.classList.remove('opacity-100', 'scale-100', 'pointer-events-auto');
        
        // Morph to Hamburger
        if(spans.length === 3) {
          spans[0].classList.remove('rotate-45');
          spans[0].classList.replace('translate-y-0', '-translate-y-1.5');
          spans[1].classList.replace('opacity-0', 'opacity-100');
          spans[2].classList.remove('-rotate-45');
          spans[2].classList.replace('translate-y-0', 'translate-y-1.5');
        }
      }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);


    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if(isMenuOpen) toggleMenu();
      });
    });
  }

  // Certificate Image Modal Logic
  const imageModal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  const closeModal = document.getElementById('close-modal');
  const certPointers = document.querySelectorAll('.cert-preview-btn');

  if (imageModal && modalImage && closeModal) {
    certPointers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = e.target.closest('.relative');
        const img = card.querySelector('img');
        if (img) {
          modalImage.src = img.src;
          
          imageModal.classList.remove('hidden');
          imageModal.classList.add('flex');
          setTimeout(() => {
            imageModal.classList.remove('opacity-0');
            imageModal.classList.add('opacity-100');
          }, 10);
          document.body.classList.add('overflow-hidden');
        }
      });
    });

    const hideModal = () => {
      imageModal.classList.remove('opacity-100');
      imageModal.classList.add('opacity-0');
      setTimeout(() => {
        imageModal.classList.add('hidden');
        imageModal.classList.remove('flex');
        modalImage.src = '';
      }, 300);
      document.body.classList.remove('overflow-hidden');
    }

    closeModal.addEventListener('click', hideModal);

    imageModal.addEventListener('click', (e) => {
      if(e.target === imageModal) {
        hideModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && !imageModal.classList.contains('hidden')) {
        hideModal();
      }
    });
  }

  // Glowing Mouse Spotlight on Glass Cards
  const glassCards = document.querySelectorAll('.glass-card');
  document.body.addEventListener('mousemove', (e) => {
    for (const card of glassCards) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }
  });

  // 3D Parallax Parallax Effect on Hero Image
  const heroImageWrap = document.querySelector('#home .group');
  if (heroImageWrap) {
    document.addEventListener('mousemove', (e) => {
      if (window.innerWidth > 768) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 35;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 35;
        heroImageWrap.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
      }
    });
    
    // Reset transform on leave safely
    heroImageWrap.addEventListener('mouseleave', () => {
      heroImageWrap.style.transition = `transform 0.5s ease`;
      heroImageWrap.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
    });
    
    heroImageWrap.addEventListener('mouseenter', () => {
      heroImageWrap.style.transition = `none`;
    });
  }

});
