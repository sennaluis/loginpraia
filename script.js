// Aguarda o carregamento total do DOM (Document Object Model)
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona o formulário e o botão de cadastro
    const signupForm = document.querySelector('.signup-form');
    const signupButton = document.querySelector('.signup-button');
    
    // Adiciona um ouvinte de evento para quando o formulário for enviado
    signupForm.addEventListener('submit', function(event) {
        // Impede o envio padrão do formulário (que recarregaria a página)
        event.preventDefault();
        
        // Obtém os valores dos campos
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const termsCheckbox = document.getElementById('terms');
        
        // Validação básica
        let errors = [];
        
        if (!emailInput.value || !validateEmail(emailInput.value)) {
            errors.push("Por favor, insira um e-mail válido.");
            emailInput.style.borderColor = "#ff4d4f"; // Vermelho de erro
        } else {
            emailInput.style.borderColor = "rgba(255, 255, 255, 0.3)"; // Restaura a borda
        }
        
        if (!passwordInput.value || passwordInput.value.length < 6) {
            errors.push("A senha deve ter pelo menos 6 caracteres.");
            passwordInput.style.borderColor = "#ff4d4f";
        } else {
            passwordInput.style.borderColor = "rgba(255, 255, 255, 0.3)";
        }
        
        if (!termsCheckbox.checked) {
            errors.push("Você deve concordar com os termos.");
        }
        
        // Se houver erros, exibe-os em um alerta (para simplicidade)
        if (errors.length > 0) {
            alert(errors.join("\n"));
        } else {
            // Se não houver erros, você "enviaria" os dados para o servidor aqui.
            alert("Cadastro bem-sucedido! (Exemplo)");
            // Você pode limpar o formulário se quiser
            // signupForm.reset(); 
        }
    });
    
    // Função auxiliar para validar e-mail usando uma expressão regular simples
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});