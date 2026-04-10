import { createCard } from './Card.js';

// Cria um carrossel de filmes/séries para uma categoria
// category = { title: 'Séries', items: [...] }
export function createCarousel(category) {
    const section = document.createElement('div');
    section.className = 'slider-section';

    // Cabeçalho com título e indicadores (barras pequenas)
    const header = document.createElement('div');
    header.className = 'slider-header';

    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title;

    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    header.appendChild(title);
    header.appendChild(indicators);
    section.appendChild(header);

    // Linha que contém os cards de filmes
    const row = document.createElement('div');
    row.className = 'movie-row';

    category.items.forEach(item => {
        const card = createCard(item);
        row.appendChild(card);
    });

    section.appendChild(row);
    return section;
}
