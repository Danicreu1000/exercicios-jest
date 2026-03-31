import express from 'express'
const router = express.Router();

// Ternáriores.send
router.get('/ifElse4/:idade', (req, res) => {
const {idade}=req.params;idade >= 18 ? res.send("Maior de idade") : res.send ("Menor de idade");
});

export default router;