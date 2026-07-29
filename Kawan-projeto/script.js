document.addEventListener('DOMContentLoaded', () => {
    // Seleção dos elementos do DOM
    const form = document.getElementById('recado-form');
    const feedback = document.getElementById('form-feedback');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    // ===== Alternador de Tema Claro / Escuro =====

    // Verifica se o usuário já tinha escolhido um tema antes (localStorage)
    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        // Alterna a classe "dark-mode" no body
        document.body.classList.toggle('dark-mode');

        const modoEscuroAtivo = document.body.classList.contains('dark-mode');

        // Troca o ícone da lua pelo sol e vice-versa
        themeIcon.classList.toggle('fa-moon', !modoEscuroAtivo);
        themeIcon.classList.toggle('fa-sun', modoEscuroAtivo);

        // Salva a preferência do usuário
        localStorage.setItem('tema', modoEscuroAtivo ? 'dark' : 'light');
    });

    // ===== Manipulador do formulário de recados (envio real para o Formspree) =====
    form.addEventListener('submit', async (event) => {
        // Evita o recarregamento padrão da página
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const submitBtn = form.querySelector('.submit-btn');

        // Desabilita o botão enquanto envia, para evitar cliques duplicados
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            // Envia os dados do formulário para o Formspree via fetch
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Sucesso: exibe mensagem personalizada
                feedback.style.color = '#00b894';
                feedback.textContent = `Obrigado pelo recado, ${nome}! Sua mensagem foi recebida com sucesso.`;
                form.reset();
            } else {
                // O Formspree respondeu, mas com erro (ex: campo inválido)
                feedback.style.color = '#d63031';
                feedback.textContent = 'Ops! Não foi possível enviar sua mensagem. Tente novamente.';
            }
        } catch (error) {
            // Erro de rede/conexão
            feedback.style.color = '#d63031';
            feedback.textContent = 'Erro de conexão. Verifique sua internet e tente novamente.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Recado';

            // Oculta a mensagem após 5 segundos
            setTimeout(() => {
                feedback.textContent = '';
            }, 5000);
        }
    });
});
