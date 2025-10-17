// Funkcja sprawdzająca czy jesteśmy na stronie Redmine
function isRedminePage() {
  // Sprawdź czy strona ma charakterystyczne elementy Redmine
  return (
    document.querySelector('#header') !== null ||
    document.querySelector('.journal') !== null ||
    document
      .querySelector('meta[name="description"]')
      ?.content.includes('Redmine')
  );
}

// Funkcja zamieniająca obrazy na accordion
function wrapImagesInAccordion() {
  // Znajdź wszystkie divy z klasą journal
  const journals = document.querySelectorAll('div.journal');

  journals.forEach((journal, journalIndex) => {
    // Znajdź wszystkie tagi img w tym journal
    const images = journal.querySelectorAll('img');

    images.forEach((img, imgIndex) => {
      // Sprawdź czy obraz nie został już opakowany
      if (img.closest('.redmine-img-accordion')) {
        return;
      }

      // Pomiń obrazy z klasą gravatar
      if (img.classList.contains('gravatar')) {
        return;
      }

      // Utwórz unikalne ID dla każdego accordiona
      const accordionId = `redmine-img-accordion-${journalIndex}-${imgIndex}`;

      // Pobierz src i alt obrazu
      const imgSrc = img.src;
      const imgAlt = img.alt || 'Obraz';

      // Utwórz strukturę accordiona
      const accordionWrapper = document.createElement('div');
      accordionWrapper.className = 'redmine-img-accordion';

      const accordionHeader = document.createElement('div');
      accordionHeader.className = 'redmine-img-accordion-header';
      accordionHeader.innerHTML = `
        <span class="accordion-icon">▶</span>
        <span class="accordion-title">${imgAlt}</span>
        <span class="accordion-info">(kliknij aby pokazać/ukryć)</span>
      `;

      const accordionContent = document.createElement('div');
      accordionContent.className = 'redmine-img-accordion-content';
      accordionContent.style.display = 'none';

      // Sklonuj obraz i umieść w contencie
      const clonedImg = img.cloneNode(true);
      accordionContent.appendChild(clonedImg);

      // Dodaj event listener do nagłówka
      accordionHeader.addEventListener('click', () => {
        const isOpen = accordionContent.style.display !== 'none';

        if (isOpen) {
          accordionContent.style.display = 'none';
          accordionHeader.querySelector('.accordion-icon').textContent = '▶';
          accordionHeader.classList.remove('active');
        } else {
          accordionContent.style.display = 'block';
          accordionHeader.querySelector('.accordion-icon').textContent = '▼';
          accordionHeader.classList.add('active');
        }
      });

      // Złóż accordion
      accordionWrapper.appendChild(accordionHeader);
      accordionWrapper.appendChild(accordionContent);

      // Zastąp oryginalny obraz accordionem
      img.parentNode.replaceChild(accordionWrapper, img);
    });
  });
}

// Funkcja inicjalizująca
function init() {
  if (!isRedminePage()) {
    return;
  }

  // Uruchom natychmiast
  wrapImagesInAccordion();

  // Obserwuj zmiany w DOM (na wypadek dynamicznego ładowania treści)
  const observer = new MutationObserver((mutations) => {
    let shouldProcess = false;

    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          // Element node
          if (
            node.classList?.contains('journal') ||
            node.querySelector?.('.journal')
          ) {
            shouldProcess = true;
          }
        }
      });
    });

    if (shouldProcess) {
      wrapImagesInAccordion();
    }
  });

  // Obserwuj zmiany w body
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

// Uruchom po załadowaniu DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
