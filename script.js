document.getElementById('formCadastro').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que a página recarregue
    
    const nome = document.getElementById('nome').value;
    
    if(nome !== "") {
        alert("Obrigado, " + nome + "! Seus dados foram enviados com sucesso.");
        this.reset(); // Limpa o formulário
    } else {
        alert("Por favor, preencha todos os campos obrigatórios.");
    }
});