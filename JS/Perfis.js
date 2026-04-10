// Captura clique em cada perfil da página inicial
const profileLinks = document.querySelectorAll('.profiles .profile');

profileLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        const nomeElemento = link.querySelector('figcaption');
        const imagemElemento = link.querySelector('img');

        if (nomeElemento && imagemElemento) {
            localStorage.setItem('perfilAtivoNome', nomeElemento.textContent.trim());
            localStorage.setItem('perfilAtivoImagem', imagemElemento.src);
        }

        // Continue normalmente para navegar para catalogo.html
    });
});
