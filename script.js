// Script para alternar entre dark e light mode
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Função para atualizar o ícone do botão
function updateButtonIcon() {
    toggleButton.textContent = body.classList.contains('light-mode') ? '🌙' : '☀️';
}

// Carregar tema salvo no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
}
updateButtonIcon();

// Event listener para o botão
toggleButton.addEventListener('click', () => {   
    body.classList.toggle('light-mode');
    const currentTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    updateButtonIcon();
});

function setPerfilAtivo(nome, imagem) {
    if (!nome || !imagem) return;
    localStorage.setItem('perfilAtivoNome', nome);
    localStorage.setItem('perfilAtivoImagem', imagem);
}

// Configura seleção do perfil na página inicial
document.addEventListener('DOMContentLoaded', () => {
    const perfis = document.querySelectorAll('.perfil');
    perfis.forEach(link => {
        link.addEventListener('click', () => {
            const nomeEl = link.querySelector('figcaption');
            const imgEl = link.querySelector('img');
            const nome = nomeEl?.textContent.trim();
            const imagem = imgEl?.src;
            if (nome && imagem) {
                setPerfilAtivo(nome, imagem);
            }
        });
    });
});

// GERENCIAR PERFIS - mostra lista de perfis disponíveis
const manageProfilesBtn = document.getElementById('manage-profiles-btn');
const manageProfilesPanel = document.getElementById('manage-profiles-panel');
const closeManageBtn = document.getElementById('close-manage');
const perfisGerenciados = document.getElementById('perfis-gerenciados');
const perfilVazio = document.getElementById('perfil-vazio');

function atualizarListaPerfis() {
    const perfilCaptionElements = document.querySelectorAll('.profile figcaption');
    const nomes = Array.from(perfilCaptionElements).map(el => el.textContent.trim()).filter(Boolean);

    if (!perfisGerenciados || !perfilVazio) return;

    perfisGerenciados.innerHTML = '';
    if (nomes.length === 0) {
        perfilVazio.style.display = 'block';
        return;
    }

    perfilVazio.style.display = 'none';
    nomes.forEach((nome, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${nome}`;
        perfisGerenciados.appendChild(li);
    });
}

if (manageProfilesBtn && manageProfilesPanel && closeManageBtn && perfisGerenciados && perfilVazio) {
    manageProfilesBtn.addEventListener('click', () => {
        manageProfilesPanel.classList.toggle('show');
        manageProfilesPanel.setAttribute('aria-hidden', manageProfilesPanel.classList.contains('show') ? 'false' : 'true');
        atualizarListaPerfis();
    });

    closeManageBtn.addEventListener('click', () => {
        manageProfilesPanel.classList.remove('show');
        manageProfilesPanel.setAttribute('aria-hidden', 'true');
    });
}