// Extrai o ID do vídeo do YouTube a partir de uma URL
// Se não tiver URL, retorna um ID padrão fixo
export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    // Caso URL seja do tipo https://youtu.be/ID, usa o último segmento
    return url.split('/').pop();
}

// Retorna uma nota aleatória entre 80 e 99 (simula "match" de recomendação)
export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

// Retorna duração simulada para cada card
// Se já assistido (hasProgress=true), mostra '10 temporadas'; caso contrário, tempo em horas e minutos
export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

// Gera badge de idade aleatória (A16 ou 16)
export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
