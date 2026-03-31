import express from 'express'
const router = express.Router();


router.get("/cliente", (req, res) => {
const {tamanhodaroupa,tamanhocliente} = req.body;

if ( tamanhodaroupa != tamanhocliente){
    res.send("A peça não caberá no cliente."); 
}
else{
    res.send("A peça servirá no cliente.")
}
});

export default router;