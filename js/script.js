// Aguarda a página carregar completamente
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. COLOQUE O NÚMERO DA INFORTEL AQUI (Código do país + DDD + Número, tudo junto)
    // Exemplo: 55 (Brasil) + 11 (DDD) + 999999999 (Número)
    const telefoneInfortel = "5551991886628"; 

    // 2. Mensagem automática que vai aparecer no WhatsApp do cliente
    const mensagem = "Olá! Visitei o site da Infortel e gostaria de mais informações.";

    // Seleciona o botão pelo ID
    const botaoWhats = document.getElementById("btn-whatsapp");

    // Monta o link oficial da API do WhatsApp
    const urlWhats = `https://wa.me{telefoneInfortel}?text=${encodeURIComponent(mensagem)}`;

    // Aplica o link ao botão
    botaoWhats.href = urlWhats;
});
