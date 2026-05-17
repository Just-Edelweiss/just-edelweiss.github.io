// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.08 });
reveals.forEach(el => observer.observe(el));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Active sidebar link on scroll
const sections = document.querySelectorAll('section[id], .section[id]');
const sidebarLinks = document.querySelectorAll('.sidebar-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sidebarLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.sidebar-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));


// ─── PDF VIEWER ───
const overlay   = document.getElementById('pdfOverlay');
const pdfFrame  = document.getElementById('pdfFrame');
const pdfTitle  = document.getElementById('pdfTitle');
const pdfDl     = document.getElementById('pdfDownload');
const pdfNewTab = document.getElementById('pdfOpenNew');
const pdfClose  = document.getElementById('pdfClose');

function openPDF(path, title) {
  pdfTitle.textContent = title;
  pdfFrame.src = path;
  pdfDl.href = path;
  pdfDl.download = path.split('/').pop();
  pdfNewTab.href = path;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePDF() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  // slight delay so animation completes before clearing iframe
  setTimeout(() => { pdfFrame.src = ''; }, 300);
}

// Delegate click on all .open-pdf elements
document.addEventListener('click', e => {
  const btn = e.target.closest('.open-pdf');
  if (btn) {
    e.preventDefault();
    openPDF(btn.dataset.pdf, btn.dataset.title);
  }
});

pdfClose.addEventListener('click', closePDF);

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closePDF();
});

// Close on overlay backdrop click (outside toolbar/body)
overlay.addEventListener('click', e => {
  if (e.target === overlay) closePDF();
});

const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});