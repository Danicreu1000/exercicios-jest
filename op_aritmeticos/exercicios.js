import express from "express";
const router = express.Router();

// Exercício 1: Soma via params

router.get("/soma/:a/:b", (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  if (isNaN(a) || isNaN(b)) return res.send("Informe dois números válidos.");

  const soma = a + b;
  res.send(`A soma de ${a} e ${b} é: ${soma}`);
});

// Exercício 2: Subtração e Multiplicação via params

router.get("/operacoes/:x/:y/:z", (req, res) => {
  const x = Number(req.params.x);
  const y = Number(req.params.y);
  const z = Number(req.params.z);
  if ([x, y, z].some(isNaN)) return res.send("Informe três números válidos.");

  const diferenca = x - y;
  const produto = y * z;
  res.send(
    `A diferença entre ${x} e ${y} é: ${diferenca}. O produto de ${y} e ${z} é: ${produto}`
  );
});

// Exercício 3: Divisão e resto via params

router.get("/divisao/:dividendo/:divisor", (req, res) => {
  const dividendo = Number(req.params.dividendo);
  const divisor = Number(req.params.divisor);
  if (isNaN(dividendo) || isNaN(divisor) || divisor === 0)
    return res.send("Informe números válidos (divisor != 0).");

  const divisaoInteira = Math.floor(dividendo / divisor);
  const resto = dividendo % divisor;

  res.send(
    `A divisão inteira de ${dividendo} por ${divisor} é: ${divisaoInteira}. O resto é: ${resto}`
  );
});

// Exercício 4: Potência via params

router.get("/potencia/:base/:expoente", (req, res) => {
  const base = Number(req.params.base);
  const expoente = Number(req.params.expoente);
  if (isNaN(base) || isNaN(expoente)) return res.send("Informe números válidos.");

  const potencia = base ** expoente;
  res.send(`${base} elevado a ${expoente} é: ${potencia}`);
});

// Exercício 5: Expressão via query

router.get("/expressao", (req, res) => {
  const a = Number(req.query.a) || 10;
  const b = Number(req.query.b) || 5;
  const c = Number(req.query.c) || 2;
  const d = Number(req.query.d) || 4;

  const resultado = (a + b) * c - d / 4;
  res.send(`O resultado da expressão é: ${resultado}`);
});

// Exercício 6: Média via query

router.get("/media", (req, res) => {
  const num1 = Number(req.query.num1) || 10;
  const num2 = Number(req.query.num2) || 15;
  const num3 = Number(req.query.num3) || 20;

  const media = (num1 + num2 + num3) / 3;
  res.send(`A média é: ${media}`);
});

// Exercício 7: Conversão de temperatura via query

router.get("/temperatura", (req, res) => {
  const celsius = Number(req.query.celsius) || 25;
  const fahrenheit = (celsius * 9) / 5 + 32;

  res.send(`${celsius}°C é igual a ${fahrenheit}°F`);
});

export default router;
