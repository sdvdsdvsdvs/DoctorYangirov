document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const project = (window.PROJECTS || []).find(p => p.id === id);

  const root = document.getElementById('projectRoot');

  if (!project) {
    root.innerHTML = `
      <div class="project__not-found">
        <h1>Project not found</h1>
        <p>This project doesn't exist or the link is broken.</p>
        <a href="index.html" class="project__back-link">← Вернуться на главную</a>
      </div>`;
    return;
  }

  document.title = `${project.title} — Алсу`;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCaption(caption) {
    return caption ? `<figcaption class="caption">${esc(caption)}</figcaption>` : '';
  }

  function renderHero(hero) {
    if (!hero) return '';
    if (hero.type === 'image') {
      return `<figure class="project-hero"><img src="${esc(hero.src)}" alt="${esc(project.title)}"></figure>`;
    }
    if (hero.type === 'video') {
      return `<figure class="project-hero">
        <video controls playsinline ${hero.poster ? `poster="${esc(hero.poster)}"` : ''}>
          <source src="${esc(hero.src)}" type="video/mp4">
        </video>
      </figure>`;
    }
    if (hero.type === 'embed') {
      return `<figure class="project-hero">
        <div class="embed-wrap">
          <iframe src="${esc(hero.src)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
        </div>
      </figure>`;
    }
    return '';
  }

  function renderBlock(block, i) {
    switch (block.type) {
      case 'heading':
        return `<h2 class="block-heading" id="section-${i}">${esc(block.text)}</h2>`;

      case 'subheading':
        return `<h3 class="block-subheading" id="section-${i}">${esc(block.text)}</h3>`;

      case 'text':
        return `<div class="block-text">${block.html || ''}</div>`;

      case 'image':
        return `<figure class="block-image">
          <img src="${esc(block.src)}" alt="${esc(block.caption || '')}" data-lightbox>
          ${renderCaption(block.caption)}
        </figure>`;

      case 'image-row': {
        const cols = block.columns || block.images.length || 2;
        const items = block.images.map(img => `
          <figure class="block-image">
            <img src="${esc(img.src)}" alt="${esc(img.caption || '')}" data-lightbox>
            ${renderCaption(img.caption)}
          </figure>`).join('');
        return `<div class="block-image-row" style="--cols:${cols}">${items}</div>`;
      }

      case 'carousel': {
        const slides = block.images.map((img, i) => `
          <div class="carousel__slide" data-index="${i}">
            <img src="${esc(img.src)}" alt="${esc(img.caption || '')}" data-lightbox>
            ${renderCaption(img.caption)}
          </div>`).join('');
        return `<div class="carousel" data-carousel>
          <div class="carousel__viewport">
            <div class="carousel__track">${slides}</div>
          </div>
          <button class="carousel__btn carousel__btn--prev" data-prev aria-label="Previous slide">‹</button>
          <button class="carousel__btn carousel__btn--next" data-next aria-label="Next slide">›</button>
          <div class="carousel__dots"></div>
        </div>`;
      }

      case 'video':
        return `<figure class="block-video">
          <video controls playsinline ${block.poster ? `poster="${esc(block.poster)}"` : ''}>
            <source src="${esc(block.src)}" type="video/mp4">
          </video>
          ${renderCaption(block.caption)}
        </figure>`;

      case 'video-row': {
        const items = block.videos.map(v => `
          <figure class="block-video">
            <video controls playsinline ${v.poster ? `poster="${esc(v.poster)}"` : ''}>
              <source src="${esc(v.src)}" type="video/mp4">
            </video>
            ${renderCaption(v.caption)}
          </figure>`).join('');
        return `<div class="block-video-row">${items}</div>`;
      }

      case 'gallery': {
        const groupId = 'g-' + Math.random().toString(36).slice(2, 9);
        const items = block.images.map(img => `
          <figure class="gallery__item">
            <img src="${esc(img.src)}" alt="${esc(img.caption || '')}" loading="lazy"
                 data-lightbox data-gallery="${groupId}">
          </figure>`).join('');
        return `<div class="gallery">${items}</div>`;
      }

      case 'embed':
        return `<figure class="block-video">
          <div class="embed-wrap">
            <iframe src="${esc(block.src)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
          </div>
          ${renderCaption(block.caption)}
        </figure>`;

      case 'divider':
        return `<hr class="block-divider">`;

      case 'quote':
        return `<blockquote class="block-quote">
          <p>${esc(block.text)}</p>
          ${block.author ? `<cite>— ${esc(block.author)}</cite>` : ''}
        </blockquote>`;

      default:
        return '';
    }
  }

  const blocks = project.blocks || [];
  const tocEntries = blocks
    .map((block, i) => ({ block, i }))
    .filter(({ block }) => block.type === 'heading' || block.type === 'subheading');
  const hasToc = blocks.filter(b => b.type === 'heading').length > 2;

  function renderToc() {
    let seenHeading = false;
    const items = tocEntries.map(({ block, i }) => {
      if (block.type === 'heading') seenHeading = true;
      const isSub = block.type === 'subheading' && seenHeading;
      return `<li class="project-toc__item${isSub ? ' project-toc__item--sub' : ''}">
          <a class="project-toc__link" href="#section-${i}" data-target="section-${i}">${esc(block.text)}</a>
        </li>`;
    }).join('');
    return `<nav class="project-toc" aria-label="Содержание">
        <p class="project-toc__title">Содержание</p>
        <ol class="project-toc__list">${items}</ol>
      </nav>`;
  }

  const meta = [
    project.year ? `<span>${esc(project.year)}</span>` : '',
    project.tools ? `<span>${esc(project.tools)}</span>` : ''
  ].filter(Boolean).join('<span class="project-meta__sep">·</span>');

  root.innerHTML = `
    <div class="project__container">
      <header class="project__header">
        <span class="project__category">${esc(project.category)}</span>
        <h1 class="project__title">${esc(project.title)}</h1>
        ${meta ? `<div class="project-meta">${meta}</div>` : ''}
      </header>

      ${renderHero(project.hero)}
    </div>

    <div class="project__layout${hasToc ? ' project__layout--toc' : ''}">
      ${hasToc ? renderToc() : ''}
      <div class="project__body">
        ${blocks.map(renderBlock).join('')}
      </div>
    </div>

    <div class="project__container">
      <div class="project__footer-nav">
        <a href="index.html" class="project__back-link">← Back to all projects</a>
      </div>
    </div>
  `;

  // ---------- Оглавление ----------
  if (hasToc) {
    const toc = root.querySelector('.project-toc');
    const links = Array.from(toc.querySelectorAll('.project-toc__link'));
    const targets = links.map(link => document.getElementById(link.dataset.target));
    const items = links.map(link => link.parentElement);
    const parentOf = items.map((item, i) => {
      if (!item.classList.contains('project-toc__item--sub')) return -1;
      for (let j = i - 1; j >= 0; j--) {
        if (!items[j].classList.contains('project-toc__item--sub')) return j;
      }
      return -1;
    });
    const siteHeader = document.querySelector('.project-header');
    let activeIndex = -2;
    let ticking = false;

    function keepLinkVisible(link) {
      if (toc.scrollHeight <= toc.clientHeight) return;
      const linkTop = link.offsetTop - toc.offsetTop;
      const linkBottom = linkTop + link.offsetHeight;
      if (linkTop < toc.scrollTop || linkBottom > toc.scrollTop + toc.clientHeight) {
        toc.scrollTo({ top: linkTop - toc.clientHeight / 2, behavior: 'smooth' });
      }
    }

    function updateActive() {
      ticking = false;
      const readLine = (siteHeader ? siteHeader.offsetHeight : 0) + window.innerHeight * 0.25;
      let current = -1;
      targets.forEach((target, i) => {
        if (target.getBoundingClientRect().top <= readLine) current = i;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const lastTop = targets[targets.length - 1].getBoundingClientRect().top;
      if (atBottom && lastTop < window.innerHeight) current = targets.length - 1;

      if (current === activeIndex) return;
      activeIndex = current;

      links.forEach((link, i) => {
        const isActive = i === current;
        link.classList.toggle('project-toc__link--active', isActive);
        link.classList.toggle('project-toc__link--parent', current >= 0 && parentOf[current] === i);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      if (current >= 0) keepLinkVisible(links[current]);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActive);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', requestUpdate);
    updateActive();
  }

  // ---------- Карусели ----------
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel__track');
    const slides = carousel.querySelectorAll('.carousel__slide');
    const prev = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    const dotsWrap = carousel.querySelector('.carousel__dots');
    let index = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel__dot' + (i === 0 ? ' carousel__dot--active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const dots = dotsWrap.querySelectorAll('.carousel__dot');

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle('carousel__dot--active', di === index));
    }

    prev.addEventListener('click', () => goTo(index - 1));
    next.addEventListener('click', () => goTo(index + 1));

    let startX = 0;
    let isDragging = false;
    const viewport = carousel.querySelector('.carousel__viewport');

    viewport.addEventListener('pointerdown', e => {
      startX = e.clientX;
      isDragging = true;
      viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener('pointerup', e => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) {
        goTo(index + (dx < 0 ? 1 : -1));
      }
    });

    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') goTo(index - 1);
      if (e.key === 'ArrowRight') goTo(index + 1);
    });
  });

  // ---------- Лайтбокс с навигацией по галерее ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');

  const allLightboxImgs = Array.from(document.querySelectorAll('img[data-lightbox]'));

  let currentIndex = 0;
  let currentList = [];

  // Создаём кнопки навигации и счётчик (один раз)
  const lbPrev = document.createElement('button');
  lbPrev.className = 'lightbox__nav lightbox__nav--prev';
  lbPrev.setAttribute('aria-label', 'Previous image');
  lbPrev.innerHTML = '‹';
  lightbox.appendChild(lbPrev);

  const lbNext = document.createElement('button');
  lbNext.className = 'lightbox__nav lightbox__nav--next';
  lbNext.setAttribute('aria-label', 'Next image');
  lbNext.innerHTML = '›';
  lightbox.appendChild(lbNext);

  const lbCounter = document.createElement('div');
  lbCounter.className = 'lightbox__counter';
  lightbox.appendChild(lbCounter);

  function showImage(index) {
    if (!currentList.length) return;
    currentIndex = (index + currentList.length) % currentList.length;
    const img = currentList[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';

    if (currentList.length > 1) {
      lbPrev.style.display = '';
      lbNext.style.display = '';
      lbCounter.style.display = '';
      lbCounter.textContent = `${currentIndex + 1} / ${currentList.length}`;
    } else {
      lbPrev.style.display = 'none';
      lbNext.style.display = 'none';
      lbCounter.style.display = 'none';
    }
  }

  function openLightbox(img) {
    const group = img.getAttribute('data-gallery');
    if (group) {
      currentList = allLightboxImgs.filter(i => i.getAttribute('data-gallery') === group);
      currentIndex = currentList.indexOf(img);
    } else {
      currentList = [img];
      currentIndex = 0;
    }
    showImage(currentIndex);
    lightbox.classList.add('lightbox--visible');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('lightbox--visible');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
    currentList = [];
    currentIndex = 0;
  }

  allLightboxImgs.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img));
  });

  lbPrev.addEventListener('click', () => showImage(currentIndex - 1));
  lbNext.addEventListener('click', () => showImage(currentIndex + 1));

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('lightbox--visible')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });

  // Свайп по лайтбоксу
  let lbStartX = 0;
  let lbDragging = false;
  lightbox.addEventListener('pointerdown', e => {
    if (e.target.closest('.lightbox__nav, .lightbox__close')) return;
    lbStartX = e.clientX;
    lbDragging = true;
  });
  lightbox.addEventListener('pointerup', e => {
    if (!lbDragging) return;
    lbDragging = false;
    const dx = e.clientX - lbStartX;
    if (Math.abs(dx) > 50 && currentList.length > 1) {
      showImage(currentIndex + (dx < 0 ? 1 : -1));
    }
  });
});