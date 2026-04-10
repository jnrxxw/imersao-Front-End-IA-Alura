// Eu pego o botão que troca o tema. Se a página não tiver esse botão, ele fica vazio.
// (No catálogo de filmes pode não ter botão, e isso tudo continua funcionando.)
const button = document.getElementById('theme-toggle');

// Função para atualizar o texto do botão e as cores dele.
function updateButtonText() {
    // Se o botão não existe, para aqui e não dá erro.
    if (!button) return;

    // Se o corpo da página estiver em modo claro, mostra ícone de sol.
    if (document.body.classList.contains('light-mode')) {
        button.innerHTML = '<span class="theme-icon" aria-hidden="true">☀️</span>';
        button.setAttribute('aria-label', 'Ativar tema escuro');
    } else {
        // Caso contrário, mostra ícone de lua.
        button.innerHTML = '<span class="theme-icon" aria-hidden="true">🌙</span>';
        button.setAttribute('aria-label', 'Ativar tema claro');
    }
}

// Função que aplica o tema salvo no navegador (para lembrar a escolha da pessoa).
function applyStoredTheme() {
    const theme = localStorage.getItem('theme'); // Pega 'light' ou 'dark' da caixinha.

    if (theme === 'light') {
        // Se era claro, coloca a classe que deixa claro.
        document.body.classList.add('light-mode');
    } else {
        // Se era escuro ou não tinha escolhido ainda, tira a classe.
        document.body.classList.remove('light-mode');
    }

    // Atualiza o texto do botão para combinar com o tema.
    updateButtonText();
}

// Se temos botão, escutamos cliques para alternar tema e salvar escolha.
if (button) {
    button.addEventListener('click', () => {
        document.body.classList.toggle('light-mode'); // Troca a classe do body.

        if (document.body.classList.contains('light-mode')) {
            // Salva na caixinha que o tema é claro.
            localStorage.setItem('theme', 'light');
        } else {
            // Salva na caixinha que o tema é escuro.
            localStorage.setItem('theme', 'dark');
        }

        // Como o tema mudou, atualiza o texto do botão.
        updateButtonText();
    });
}

// Quando a página abre, aplica o tema que estava salvo.
applyStoredTheme();