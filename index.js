import express from 'express'
const app = express()
app.use(express.json());

process.setMaxListeners(20);

//Router: if Else
import ifElseRouter from "./if_else/ex1.js";
import ifElseRouter2 from "./if_else/ex2.js";
import ifElseRouter3 from "./if_else/ex3.js";
import ifElseRouter4 from "./if_else/ex4.js";

app.use("/", ifElseRouter);
app.use("/", ifElseRouter2);
app.use("/", ifElseRouter3);
app.use("/", ifElseRouter4);

//Router: Json
import JsonRouter from "./json/ex1.js"

app.use("/", JsonRouter);

//Router: Laço
import idoWhileRouter from "./laco/doWhile.js";
import forRouter from "./laco/for.js";
import forEachRouter from "./laco/forEach.js";
import mapRouter from "./laco/map.js";
import whileRouter from "./laco/while.js";

app.use("/", idoWhileRouter);
app.use("/", forRouter);
app.use("/", forEachRouter);
app.use("/", mapRouter);
app.use("/", whileRouter);

//Router: Operadores Aritmeticos
import aritmeticosRouter from "./op_aritmeticos/exercicios.js";

app.use("/", aritmeticosRouter)

//Router: Operadores Logicos
import andRouter from "./operadores_logicos/and.js";
import notRouter from "./operadores_logicos/not.js";
import orRouter from "./operadores_logicos/or.js";

app.use("/", andRouter);
app.use("/", notRouter);
app.use("/", orRouter);

//Router: Operadores Racionais
import racionaisRouter from "./operadores_racionais/ex1.js"

app.use("/", racionaisRouter) 
/////

import racionaisRouter2 from "./operadores_racionais/ex2.js"

app.use("/", racionaisRouter2) 
////

import racionaisRouter3 from "./operadores_racionais/ex3.js"

app.use("/", racionaisRouter3) 
////

import racionaisRouter4 from "./operadores_racionais/ex4.js"

app.use("/", racionaisRouter4) 

///

import racionaisRouter5 from "./operadores_racionais/ex5.js"

app.use("/", racionaisRouter5) 
///

import racionaisRouter6 from "./operadores_racionais/ex6.js"

app.use("/", racionaisRouter6) 

//Router: Switch
import swtichRouter from "./switch/ex.js";

app.use("/", swtichRouter);

//Router: Variaveis
import varRouter from "./Variaveis/ex1.js";
import varRouter2 from "./Variaveis/ex2.js";
import varRouter3 from "./Variaveis/ex3.js";

app.use("/", varRouter);
app.use("/", varRouter2);
app.use("/", varRouter3);

//Router: Vetor
import vetorRouter from "./Vetor/ex1.js"
import vetorRouter2 from "./Vetor/ex2.js"

app.use("/", vetorRouter);
app.use("/", vetorRouter2);



app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})