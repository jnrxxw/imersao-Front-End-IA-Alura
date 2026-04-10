import { getYouTubeId, getRandomMatchScore, getRandomDuration, getRandomAgeBadge } from '../utils.js';

// Função que cria o card visual de cada filme/série
// Recebe um item com imagem, progresso e link do YouTube
export function createCard(item) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    if (item.progress) {
        // Se existir progresso, aplica classe para mostrar barra abaixo
        card.classList.add('has-progress');
    }

    // Cria imagem do filme
    const img = document.createElement('img');
    img.src = item.img;
    img.alt = `Movie cover`;

    // Cria iframe para preview do vídeo que só será carregado ao hover
    const iframe = document.createElement('iframe');
    iframe.frameBorder = "0";
    iframe.allow = "autoplay; encrypted-media";

    // Pega o ID do YouTube para montar a URL embutida
    const videoId = getYouTubeId(item.youtube);

    card.appendChild(iframe);
    card.appendChild(img);

    // Badge de idade inclusa no rodapé do card
    const ageBadge = getRandomAgeBadge();

    // Se houver progresso de visualização, cria barra visual com largura proporcional
    if (item.progress) {
        const pbContainer = document.createElement('div');
        pbContainer.className = 'progress-bar-container';
        const pbValue = document.createElement('div');
        pbValue.className = 'progress-value';
        pbValue.style.width = `${item.progress}%`;
        pbContainer.appendChild(pbValue);
        card.appendChild(pbContainer);
    }

    card.addEventListener('mouseenter', () => {
        const rect = card.getBoundingClientRect();
        const windowWidth = window.innerWidth;
        
        // Ajusta origem da animação para evitar cortar na borda da tela
        if (rect.left < 100) {
            card.classList.add('origin-left');
        } else if (rect.right > windowWidth - 100) {
            card.classList.add('origin-right');
        }

        // Inicia o preview em autoplay mudo imediatamente
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}`;
        iframe.classList.add('playing');
        img.classList.add('playing-video');
    });

    // Ao sair do hover, para o vídeo e retorna visual ao normal
    card.addEventListener('mouseleave', () => {
        iframe.classList.remove('playing');
        img.classList.remove('playing-video');
        iframe.src = "";
        card.classList.remove('origin-left');
        card.classList.remove('origin-right');
    });

    return card;
}
