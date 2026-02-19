import './style.css'

document.querySelector('#app').innerHTML = `
  <nav class="fixed top-0 left-0 right-0 z-50 bg-transparent shadow-md transition-all duration-300" id="navbar">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

      <div class="text-xl font-bold transition-all duration-300 text-white" id="logo" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">Nael Doelsch</div>

      <!-- Liens desktop (cachés sur mobile) -->
      <div class="hidden md:flex gap-8 items-center" id="nav-links">
        <button data-page="../index.html"   class="text-white hover:text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">Accueil</button>
        <span class="text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">|</span>
        <button data-page="../projets.html" class="text-white hover:text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">Projets</button>
        <span class="text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">|</span>
        <button data-page="../apropos.html" class="text-white hover:text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">À propos</button>
        <span class="text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">|</span>
        <button data-page="../contact.html" class="text-white hover:text-gray-300 transition-all duration-300" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">Contact</button>
      </div>

      <!-- Bouton hamburger (visible sur mobile uniquement) -->
      <button
        id="hamburger"
        class="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 rounded focus:outline-none"
        aria-label="Ouvrir le menu"
      >
        <span id="bar1" class="block w-6 h-0.5 bg-white transition-all duration-300 origin-center"></span>
        <span id="bar2" class="block w-6 h-0.5 bg-white transition-all duration-300"></span>
        <span id="bar3" class="block w-6 h-0.5 bg-white transition-all duration-300 origin-center"></span>
      </button>
    </div>

    <!-- Menu mobile déroulant (sous la navbar) -->
    <div
      id="mobile-menu"
      class="md:hidden overflow-hidden max-h-0 transition-all duration-300 ease-in-out bg-white border-t border-gray-100"
    >
      <div class="flex flex-col px-6 py-3 gap-4">
        <button data-page="../index.html"   class="text-left py-1 hover:text-gray-400 transition-colors duration-200">Accueil</button>
        <button data-page="../projets.html" class="text-left py-1 hover:text-gray-400 transition-colors duration-200">Projets</button>
        <button data-page="../apropos.html" class="text-left py-1 hover:text-gray-400 transition-colors duration-200">À propos</button>
        <button data-page="../contact.html" class="text-left py-1 hover:text-gray-400 transition-colors duration-200">Contact</button>
      </div>
    </div>
  </nav>

  <div class="pt-20">
    <!-- Ton contenu ici -->
  </div>
`

// ─── Navigation vers les pages ────────────────────────────────────────────────
document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', (e) => {
    const page = e.target.getAttribute('data-page');
    window.location.href = page;
  });
});

// ─── Hamburger ────────────────────────────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const bar1 = document.getElementById('bar1');
const bar2 = document.getElementById('bar2');
const bar3 = document.getElementById('bar3');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;

  mobileMenu.style.maxHeight = menuOpen
    ? mobileMenu.scrollHeight + 'px'
    : '0px';

  if (menuOpen) {
    bar1.style.transform = 'translateY(8px) rotate(45deg)';
    bar2.style.opacity   = '0';
    bar3.style.transform = 'translateY(-8px) rotate(-45deg)';
  } else {
    bar1.style.transform = '';
    bar2.style.opacity   = '1';
    bar3.style.transform = '';
  }
});

mobileMenu.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.style.maxHeight = '0px';
    bar1.style.transform = '';
    bar2.style.opacity   = '1';
    bar3.style.transform = '';
  });
});

// ─── Scroll : transparent + shadow par défaut → blanc + shadow au scroll ──────
window.addEventListener('scroll', () => {
  const navbar   = document.getElementById('navbar');
  const logo     = document.getElementById('logo');
  const navLinks = document.getElementById('nav-links');
  const scrolled = window.scrollY > 50;

  // Fond : transparent → blanc. Shadow : toujours présent (déjà dans le HTML)
  navbar.classList.toggle('bg-white',       scrolled);
  navbar.classList.toggle('bg-transparent', !scrolled);

  // Logo : blanc + ombre → noir sans ombre
  logo.classList.toggle('text-white', !scrolled);
  logo.classList.toggle('text-black', scrolled);
  logo.style.textShadow = scrolled ? '' : '2px 2px 4px rgba(0,0,0,0.8)';

  // Barres hamburger : blanches → grises
  const barColor = scrolled ? 'bg-gray-800' : 'bg-white';
  const barOld   = scrolled ? 'bg-white'    : 'bg-gray-800';
  [bar1, bar2, bar3].forEach(b => {
    b.classList.add(barColor);
    b.classList.remove(barOld);
  });

  // Liens desktop : blancs + ombre → noirs sans ombre
  navLinks.querySelectorAll('button').forEach(btn => {
    btn.classList.toggle('text-white',          !scrolled);
    btn.classList.toggle('hover:text-gray-300', !scrolled);
    btn.classList.toggle('hover:text-gray-400', scrolled);
    btn.style.textShadow = scrolled ? '' : '2px 2px 4px rgba(0,0,0,0.8)';
  });
  navLinks.querySelectorAll('span').forEach(span => {
    span.classList.toggle('text-gray-300', !scrolled);
    span.classList.toggle('text-gray-400', scrolled);
    span.style.textShadow = scrolled ? '' : '2px 2px 4px rgba(0,0,0,0.8)';
  });
});