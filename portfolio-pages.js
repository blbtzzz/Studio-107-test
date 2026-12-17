const portfolioPages = {
  'real-estate': {
    number: '01', title: 'Real estate<br>& architecture', short: 'Architecture',
    deck: 'Spaces, scale and atmosphere—photographed with a clear sense of place.',
    intro: 'From finished destinations to active construction, the frame is built around proportion, light and the character of each environment. Explore the complete photography and film archive, including long-term construction timelapse.',
    hero: 'assets/20180801-marassi-beauty-shoot-42-copy-1.jpg',
    compare: ['assets/screenshot-2023-05-22-at-15.50.25-2.png', 'assets/screenshot-2023-05-22-at-15.51.00.png'],
    next: ['corporate-industrial.html', 'Corporate & industrial']
  },
  'corporate-industrial': {
    number: '02', title: 'Corporate<br>& industrial', short: 'Corporate',
    deck: 'Precision, people and process—made visual.',
    intro: 'Corporate and industrial photography and film that brings scale, craft and the human detail of work into the same story.',
    hero: 'assets/20221103-shell-oil-factory-123-1.jpg',
    next: ['events.html', 'Events']
  },
  events: {
    number: '03', title: 'Events', short: 'Events',
    deck: 'Energy, atmosphere and the moments between the moments.',
    intro: 'Live coverage that moves with the room—from large-scale performances to sporting moments and the details that make an occasion distinct.',
    hero: 'assets/20220419-tatweer-suhoor-event-201.jpg',
    next: ['jewellery-fashion.html', 'Jewellery & fashion']
  },
  'jewellery-fashion': {
    number: '04', title: 'Jewellery<br>& fashion', short: 'Fashion',
    deck: 'Texture, form and detail—with every highlight exactly where it belongs.',
    intro: 'Carefully controlled imagery for jewellery and fashion, balancing material detail with mood and a strong visual point of view.',
    hero: 'assets/20211123-vartan-16.jpg',
    next: ['food.html', 'Food']
  },
  food: {
    number: '05', title: 'Food', short: 'Food',
    deck: 'Colour, texture and appetite—composed for the eye first.',
    intro: 'Food photography and film built around real ingredients, deliberate styling and light that makes every plate feel immediate.',
    hero: 'assets/20190218-al-mofadal-haba-haba-48.jpg',
    next: ['documentary.html', 'Documentary']
  },
  documentary: {
    number: '06', title: 'Documentary', short: 'Documentary',
    deck: 'Real places. Real work. Stories allowed to unfold.',
    intro: 'Observational photography and film that stays close to the subject and lets the details carry the narrative.',
    hero: 'assets/20220523-marassi-cu-dredger-24.jpg',
    next: ['advertising.html', 'Advertising']
  },
  advertising: {
    number: '07', title: 'Advertising', short: 'Advertising',
    deck: 'Campaign imagery designed to land in a single frame.',
    intro: 'From product-led compositions to full campaign worlds, we build visual ideas that are clear, memorable and unmistakably on brief.',
    hero: 'assets/br6a99922-1.jpg',
    next: ['real-estate.html', 'Real estate & architecture']
  }
};

const pageKey = document.body.dataset.category;
const page = portfolioPages[pageKey];
const media = window.STUDIO_MEDIA?.[pageKey];

const disciplineLinks = [
  ['real-estate', 'real-estate.html', '01', 'Real estate & architecture'],
  ['corporate-industrial', 'corporate-industrial.html', '02', 'Corporate & industrial'],
  ['events', 'events.html', '03', 'Events'],
  ['jewellery-fashion', 'jewellery-fashion.html', '04', 'Jewellery & fashion'],
  ['food', 'food.html', '05', 'Food'],
  ['documentary', 'documentary.html', '06', 'Documentary'],
  ['advertising', 'advertising.html', '07', 'Advertising']
];

const projectName = url => {
  const file = decodeURIComponent(url.split('/').pop().split('?')[0]).replace(/\.[^.]+$/, '');
  const words = file
    .replace(/^\d{8}-/, '')
    .replace(/-(?:copy-?)?\d+$/i, '')
    .replace(/-\d+[a-z]?$/i, '')
    .replace(/\b(?:img|dsc|br6a|cu-d|cu|hr)\b/gi, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return (words || 'Studio 107 archive').replace(/\b\w/g, letter => letter.toUpperCase());
};

const renderCollection = collection => {
  const cards = collection.images.map((src, index) => {
    const title = projectName(src);
    return `
      <figure class="archive-item ${index >= 18 ? 'is-extra' : ''} reveal" data-archive-item>
        <button type="button" class="archive-open" data-gallery-src="${src}" data-gallery-alt="${title}" aria-label="Open ${title}">
          <img src="${src}" alt="${title} photography by Studio 107" loading="lazy" decoding="async" />
          <span class="archive-view">View</span>
        </button>
        <figcaption><span>${String(index + 1).padStart(2, '0')}</span><strong>${title}</strong></figcaption>
      </figure>`;
  }).join('');

  return `
    <section class="media-collection section-pad" id="${collection.id}">
      <div class="collection-head reveal">
        <div class="section-kicker"><span>${collection.eyebrow}</span> Complete archive</div>
        <div class="collection-title"><h2>${collection.title}</h2><b>${String(collection.images.length).padStart(2, '0')} images</b></div>
        <p>${collection.description}</p>
      </div>
      <div class="archive-grid">${cards}</div>
      ${collection.images.length > 18 ? `<button class="archive-more" type="button" data-load-more><span>Explore more work</span><b>18 / ${collection.images.length}</b></button>` : ''}
    </section>`;
};

const renderFilmGroup = group => `
  <section class="case-films section-pad">
    <div class="film-heading reveal">
      <div class="section-kicker"><span>${group.eyebrow}</span> Film archive</div>
      <div><h2>${group.title}</h2><b>${String(group.videos.length).padStart(2, '0')} films</b></div>
    </div>
    <div class="film-grid ${group.videos.length === 1 ? 'film-grid-single' : ''}">
      ${group.videos.map((video, index) => `
        <article class="film-card reveal">
          <div class="film-frame"><iframe src="${video}" title="${group.title} film ${index + 1}" allow="autoplay; fullscreen; picture-in-picture" loading="lazy"></iframe></div>
          <p><span>${String(index + 1).padStart(2, '0')}</span> Studio 107 film</p>
        </article>`).join('')}
    </div>
  </section>`;

const renderTimelapse = () => {
  if (!media?.timelapse) return '';
  return `
    <section class="timelapse-feature" id="timelapse">
      <div class="timelapse-intro section-pad">
        <div class="section-kicker reveal"><span>Speciality</span> Long-term visual record</div>
        <div class="timelapse-title reveal"><h2>Time,<br>compressed.</h2><b>Timelapse</b></div>
        <p class="reveal">A fixed point of view becomes a record of ambition. Our long-term timelapse films reveal construction pace, masterplan evolution and the transformation of landscape and place.</p>
      </div>
      <div class="timelapse-compare section-pad">
        <div class="compare-copy reveal"><span>Drag to reveal</span><h3>From first ground<br>to finished place.</h3><p>Move the handle to travel through the development.</p></div>
        <div class="before-after reveal" data-before-after style="--split: 50%">
          <img class="before-image" src="${page.compare[0]}" alt="Construction site before development" loading="lazy" />
          <img class="after-image" src="${page.compare[1]}" alt="The same destination after development" loading="lazy" />
          <div class="compare-label compare-label-before">Before</div>
          <div class="compare-label compare-label-after">After</div>
          <div class="compare-handle" aria-hidden="true"><i></i><span>‹ ›</span></div>
          <input type="range" min="0" max="100" value="50" aria-label="Reveal before and after development" />
        </div>
      </div>
      <div class="timelapse-films section-pad">
        <div class="film-heading reveal">
          <div class="section-kicker"><span>Selected timelapse</span> Construction films</div>
          <div><h2>Watch progress unfold</h2><b>04 films</b></div>
        </div>
        <div class="film-grid">
          ${media.timelapse.videos.map((video, index) => `
            <article class="film-card reveal">
              <div class="film-frame"><iframe src="${video}" title="Studio 107 timelapse film ${index + 1}" allow="autoplay; fullscreen; picture-in-picture" loading="lazy"></iframe></div>
              <p><span>${String(index + 1).padStart(2, '0')}</span> Timelapse study</p>
            </article>`).join('')}
        </div>
      </div>
    </section>`;
};

if (!page || !media) {
  location.replace('index.html');
} else {
  document.title = `${page.short} — Studio 107`;
  const disciplineNav = disciplineLinks.map(item => `
    <a href="${item[1]}" ${item[0] === pageKey ? 'class="active" aria-current="page"' : ''}>
      <span>${item[2]}</span><strong>${item[3]}</strong><b><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19L19 5M5 5H19V19"/></svg></b>    
    </a>`).join('');

  let mediaSections = '';
  if (pageKey === 'real-estate') {
    mediaSections = [
      renderCollection(media.collections[0]),
      renderFilmGroup(media.films[0]),
      renderTimelapse(),
      renderCollection(media.collections[1]),
      renderFilmGroup(media.films[1])
    ].join('');
  } else {
    mediaSections = media.collections.map(renderCollection).join('') + media.films.map(renderFilmGroup).join('');
  }

  document.querySelector('#page-root').innerHTML = `
    <div class="loader" aria-hidden="true"><div class="loader-wordmark">Studio<span>107</span></div><div class="loader-line"><i></i></div></div>
    <div class="progress" aria-hidden="true"><i></i></div>
    <aside class="social-rail" aria-label="Studio 107 social media">
      <span class="social-rail-label">Follow</span>
      <a href="https://www.instagram.com/studio107.sa/" target="_blank" rel="noreferrer" aria-label="Studio 107 on Instagram" data-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r=".8" class="fill"/></svg></a>
      <a href="https://vimeo.com/studio107" target="_blank" rel="noreferrer" aria-label="Studio 107 on Vimeo" data-label="Vimeo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.7 8.2c2.8-3.1 6.6-5.8 8.2-1.9.8 2 .7 5.6 1.5 7.5.8 1.8 1.5.2 2.7-1.5 1.2-1.7 1.3-3-1-2.4 1.9-6.1 8.9-4.9 5.4 1-4.1 7.7-10.5 10.7-10.5 3.1 0 3.9 4.8 3.5 7.5-.5 3.2-3.7 9.8-8.1 9.8-5.1 0-5.9-8.4-7.4-12.3-.5-1.3-.9-1.6-2.1-.8z"/></svg></a>
      <a href="https://www.facebook.com/studio107co/" target="_blank" rel="noreferrer" aria-label="Studio 107 on Facebook" data-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8V13h2.8v8z"/></svg></a>
    </aside>
    <header class="site-header">
      <a class="wordmark" href="index.html" aria-label="Studio 107 home">Studio<span>107</span></a>
      <a class="page-back" href="index.html#services" aria-label="Back to all services"><b>←</b><span>All services</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span>Menu</span><i></i><i></i></button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation"><a href="index.html#services">Portfolio</a><a href="index.html#about">About</a><a href="index.html#contact">Contact</a></nav>
    </header>
    <main>
      <section class="case-hero">
        <div class="case-hero-media" data-parallax="0.08"><img src="${page.hero}" alt="${page.short} photography by Studio 107" fetchpriority="high" /></div>
        <div class="case-hero-shade"></div>
        <div class="case-hero-inner section-pad">
          <div class="case-hero-meta"><span>${page.number} / 07</span><span>Photography & film</span></div>
          <h1>${page.title}</h1>
          <a href="#portfolio" class="case-scroll">View complete portfolio <b>↓</b></a>
        </div>
      </section>
      <section class="case-intro section-pad" id="portfolio">
        <div class="section-kicker reveal"><span>${page.number}</span> ${page.short}</div>
        <h2 class="reveal">${page.deck}</h2>
        <p class="reveal">${page.intro}</p>
      </section>
      <nav class="discipline-nav section-pad reveal" aria-label="Browse service pages">
        <div class="discipline-nav-title"><span>Explore</span><strong>All services</strong></div>
        <div class="discipline-nav-links">${disciplineNav}</div>
      </nav>
      ${mediaSections}
      <a class="case-next" href="${page.next[0]}"><span>Next discipline</span><strong>${page.next[1]}</strong><b>↗</b></a>
    </main>
    <footer class="site-footer">
      <div class="footer-wordmark">Studio<span>107</span></div>
      <div class="footer-links"><a href="https://www.instagram.com/studio107.sa/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://vimeo.com/studio107" target="_blank" rel="noreferrer">Vimeo ↗</a><a href="index.html#contact">Start a project ↗</a></div>
      <p>© <span id="year">2026</span> Studio 107. All rights reserved.</p>
    </footer>
    <div class="portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Portfolio image viewer" aria-hidden="true">
      <button class="lightbox-close" type="button" aria-label="Close image">Close ×</button>
      <button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous image">←</button>
      <figure><img src="" alt="" /><figcaption></figcaption></figure>
      <button class="lightbox-arrow lightbox-next" type="button" aria-label="Next image">→</button>
    </div>`;

  document.querySelectorAll('[data-load-more]').forEach(button => {
    button.addEventListener('click', () => {
      const section = button.closest('.media-collection');
      const hidden = [...section.querySelectorAll('.archive-item.is-extra')];
      hidden.slice(0, 18).forEach(item => item.classList.remove('is-extra'));
      const remaining = Math.max(0, hidden.length - 18);
      const visible = section.querySelectorAll('.archive-item:not(.is-extra)').length;
      button.querySelector('b').textContent = `${visible} / ${visible + remaining}`;
      if (!remaining) button.remove();
    });
  });

  document.querySelectorAll('[data-before-after]').forEach(compare => {
    compare.querySelector('input').addEventListener('input', event => {
      compare.style.setProperty('--split', `${event.target.value}%`);
    });
  });

  const lightbox = document.querySelector('.portfolio-lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('figcaption');
  const galleryItems = [...document.querySelectorAll('[data-gallery-src]')];
  let activeImage = 0;
  const showImage = index => {
    activeImage = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeImage];
    lightboxImage.src = item.dataset.gallerySrc;
    lightboxImage.alt = item.dataset.galleryAlt;
    lightboxCaption.textContent = `${String(activeImage + 1).padStart(2, '0')} / ${galleryItems.length} — ${item.dataset.galleryAlt}`;
  };
  const openLightbox = index => {
    showImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    lightbox.querySelector('.lightbox-close').focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    lightboxImage.src = '';
  };
  galleryItems.forEach((item, index) => item.addEventListener('click', () => openLightbox(index)));
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(activeImage - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(activeImage + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(activeImage - 1);
    if (event.key === 'ArrowRight') showImage(activeImage + 1);
  });
}
