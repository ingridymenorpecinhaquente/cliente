// npm init
// npm i express
// baixar RapidAPI Client nas extensões do VSCode
// Endereço da API: http://localhost:3000/rota
const express = require("express")
const app = express()
const port = 3000
app.use(express.json())
const fs = require('fs')

app.post("/cliente",(req,res)=> {
    const cliente = req.body
    //abrir o arquivo
    try {
        const bd = JSON.parse (fs.readFileSync ("bd.json","utf8"))
      //adcionar o cliente
      bd.push(cliente)
      //salvar arquivo
      fs.writeFileSync ("bd.json", JSON.stringify(bd),"utf8")
       //resposta
       res.status(201).json({respota: "Cliente Cadastrado!"})
} catch(erro){
    res.status(500).json({erro: erro.message})
    }
  
})
app.get("/ola", (req, res)=>{
    res.send("Olá mundo!")
})

app.listen(port, ()=>{
    console.log("API executando na porta "+ port)
})