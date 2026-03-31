import express from "express";
const router = express.Router();

let produtos = [
  {
    nome: "Geladeira",
    marca: "Consul",
    modelo: "CRD37EB",
    preco: 1000.00,
    cor: "Branca",
    capacidadeLitros: 440,
    energia: "A++"
  },
  {
    nome: "Televisão",
    marca: "Philips",
    modelo: "43PFG6909/78",
    preco: 1400.00,
    cor: "Preta",
    tamanhoPolegadas: 43,
    tipoTela: "LED"
  },
  {
    nome: "Notebook",
    marca: "Samsung",
    modelo: "Galaxy Book2",
    preco: 3400.00,
    cor: "Cinza",
    memoriaRAM: "8GB",
    armazenamento: "512GB SSD"
  },
  {
    nome: "Micro-ondas",
    marca: "Electrolux",
    modelo: "MEF28",
    preco: 450.00,
    cor: "Branco",
    potencia: "1000W",
    capacidadeLitros: 30
  },
  {
    nome: "Air Fryer",
    marca: "Mondial",
    modelo: "Af-30-i",
    preco: 350.00,
    cor: "Preto",
    potencia: "1500W",
    capacidadeLitros: 3.5
  }
];

// Rota para mostrar todos os produtos
router.get("/json1", (req, res) => {
  res.json(produtos);
});

export default router;