// Função para verificar o valor do cartão
function verificarValor(valor_cartao) {
    if (valor_cartao <= 15000) {
        return "Empréstimo negado";
    } else {
        return "Empréstimo autorizado";
    }
}

// Função para verificar alistamento
function alistamento(genero, idade) {
    if (genero === "feminino") {
        return "Você não precisa se alistar.";
    } else if (genero === "masculino") {
        if (idade >= 18 && idade <= 45) {
            return "Você precisa se alistar no exército.";
        } else if (idade < 18) {
            return "Você ainda não precisa se alistar.";
        } else {
            return "Você não se enquadra na idade de alistamento obrigatório.";
        }
    } else {
        return "Gênero inválido.";
    }
}

// Função para verificar se a pessoa precisa votar
function votacao(idade) {
    if (idade >= 18) {
        return "Você precisa votar!";
    } else {
        return "Você ainda não precisa votar!";
    }
}

// Função para verificar se a pessoa é maior de idade
function age(idade) {
    return idade >= 18 ? "Maior de idade" : "Menor de idade";
}

// Exportando as funções
export { verificarValor, alistamento, votacao, age };
