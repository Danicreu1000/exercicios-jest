const { verificarValor } = require('../funcoes/if_else');

// descrição   +   função que será executada
test("Testar a função cartao", ()=>{
    // expectativa de retorno 15
    let resultado = verificarValor(12000)
    expect(resultado).toBe("Empréstimo negado")
} )

// descrição   +   função que será executada
test("Testar a função cartao", ()=>{
  // expectativa de retorno 15
  let resultado = verificarValor(12000)
  expect(resultado).toBe("Empréstimo negado")
} )


