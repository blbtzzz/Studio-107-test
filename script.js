const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const finishLoading = () => {
  document.querySelector('.loader')?.classList.add('done');
};

window.addEventListener('load', () => setTimeout(finishLoading, reducedMotion ? 0 : 900));
setTimeout(finishLoading, 2600);

const revealObserver = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

document.querySelectorAll('.client-track').forEach(track => {
  const group = track.querySelector('.client-group');
  if (!group) return;
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.querySelectorAll('[role="img"]').forEach(item => item.removeAttribute('role'));
  track.appendChild(duplicate);
  requestAnimationFrame(() => requestAnimationFrame(() => track.classList.add('is-ready')));
});

const splitText = document.querySelector('.split-text');
if (splitText) {
  splitText.innerHTML = splitText.textContent.trim().split(/\s+/).map(word => `<span class="word">${word}</span>`).join(' ');
}

const updateScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ratio = max > 0 ? scrollY / max : 0;
  const progress = document.querySelector('.progress i');
  if (progress) progress.style.transform = `scaleX(${ratio})`;
  document.querySelector('.site-header')?.classList.toggle('compact', scrollY > 80);

  if (!reducedMotion) {
    document.querySelectorAll('[data-parallax]').forEach(element => {
      const rect = element.parentElement.getBoundingClientRect();
      const speed = Number(element.dataset.parallax || 0.08);
      const distance = (rect.top + rect.height / 2 - innerHeight / 2) * speed;
      element.style.transform = `translate3d(0, ${distance}px, 0) scale(1.08)`;
    });
  }

  if (splitText) {
    const rect = splitText.getBoundingClientRect();
    const progressThrough = Math.min(1, Math.max(0, (innerHeight * .82 - rect.top) / (rect.height + innerHeight * .35)));
    const words = splitText.querySelectorAll('.word');
    const activeCount = Math.ceil(progressThrough * words.length);
    words.forEach((word, index) => word.classList.toggle('active', index < activeCount));
  }
};

let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => { updateScroll(); ticking = false; });
    ticking = true;
  }
}, { passive: true });
updateScroll();

const menuButton = document.querySelector('.menu-toggle');
menuButton?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.site-nav a').forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const preview = document.querySelector('.service-preview');
const previewImage = preview?.querySelector('img');
document.querySelectorAll('.service-list li').forEach(item => {
  item.addEventListener('mouseenter', () => {
    if (!preview || !previewImage || previewImage.src.endsWith(item.dataset.image)) return;
    preview.classList.add('changing');
    const next = new Image();
    next.src = item.dataset.image;
    next.onload = () => {
      setTimeout(() => {
        previewImage.src = next.src;
        preview.classList.remove('changing');
      }, 150);
    };
  });
});

if (!reducedMotion && matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.magnetic').forEach(element => {
    element.addEventListener('mousemove', event => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * .025;
      const y = (event.clientY - rect.top - rect.height / 2) * .025;
      const bubble = element.querySelector('.project-view');
      if (bubble) bubble.style.margin = `${y}px 0 0 ${x}px`;
    });
    element.addEventListener('mouseleave', () => {
      const bubble = element.querySelector('.project-view');
      if (bubble) bubble.style.margin = '';
    });
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
