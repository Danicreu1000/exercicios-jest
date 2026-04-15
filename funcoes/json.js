function contagem(i) {
  if (isNaN(i) || i <= 0) {
    return "Informe um número inteiro maior que 0.";
  }

  let resultado = "Contagem regressiva:\n";

  do {
    resultado += `${i}... `;
    i--;
  } while (i > 0);

  resultado += "FIM!";

  return resultado;
}

function soma(n) {
  if (isNaN(n) || n <= 0) {
    return "Informe um número inteiro maior que 0.";
  }

  let somaTotal = 0;

  for (let i = 1; i <= n; i++) {
    somaTotal += i;
  }

  return `A soma dos primeiros ${n} números é: ${somaTotal}`;
}

// Exportando as funções
export { contagem, soma };