import express from 'express'
const router = express.Router();

router.get("/pedido", (req, res) => {
  const {statusPedido} = req.body;

if (statusPedido === "Concluído") {
  res.send("Pedido finalizado com sucesso.");
}
else {
    res.send("Pedido não poderá ser finalizado.")
}
});

export default router;