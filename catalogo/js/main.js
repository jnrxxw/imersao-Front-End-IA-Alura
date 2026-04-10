// Importa os dados de categorias (filmes/séries) e o componente de carrossel
import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

// Aguarda o carregamento completo do HTML antes de manipular DOM
document.addEventListener('DOMContentLoaded', () => {
    // Recupera o perfil ativo do localStorage (nome e imagem)
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se houver perfil ativo salvo, atualiza o texto e imagem na barra de navegação
    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Encontra o container principal onde os carrosséis serão injetados
    const container = document.getElementById('main-content');
    
    if (container) {
        // Para cada categoria, cria um carrossel e adiciona ao DOM
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
