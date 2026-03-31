import express from 'express'
const router = express.Router();


router.get("/var2/:v1/:v2", (req, res) => {
const v1 = Number(req.params.v1);
const v2 = Number(req.params.v2)
const resultado2 = v1 * v2
res.send("o resultado é: " + resultado2)
});

export default router;