import express from 'express'
const router = express.Router();

router.get("/brinquedo", (req, res) => {
const {altura}= req.body;

if (altura >= 1.40){
    res.send("Você pode ir ao brinquedo!");
}else {
    res.send("Você não pode ir ao brinquedo")
}    
});

export default router;