const express = require("express");   
const app = express();               
app.use(express.json());             

let produtos = [
  { id: 1, nome: "caderno", preco: 20.00 },
  { id: 2, nome: "lapis", preco: 1.00 },
  { id: 3, nome: "borracha", preco: 2.00 }
];
let proximoId = 4;  
 
app.get("/produtos", (req, res) => {

  produtos.sort((a, b) => a.preco - b.preco);
  res.status(200).json(produtos);   
});
 
app.get("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);  
  let posicao = -1;                 
  for (let i = 0; i < produtos.length; i++) {   
    if (produtos[i].id === id) {     
      posicao = i;                 
      break;                        
    }
  }
  if (posicao !== -1) {             
    res.status(200).json(produtos[posicao]);  
  } else {                        
    res.status(404).json({ mensagem: "Produto não encontrado" }); 
  }
});

app.post("/produtos", (req, res) => {
  let novoProduto = {            
    id: proximoId,             
    nome: req.body.nome,   
    preco: req.body.preco,
  };
  proximoId++;                 
  produtos.push(novoProduto);       
  res.status(201).json(novoProduto);   
});

app.put("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);   
  let posicao = -1;                
  for (let i = 0; i < produtos.length; i++) {   
    if (produtos    [i].id === id) {     
      posicao = i;                 
      break;                        
    }
  }
  if (posicao !== -1) {                          
    produtos[posicao].nome = req.body.nome;    
    produtos[posicao].preco = req.body.preco;    
    res.status(200).json(produtos[posicao]);      
  } else {                         
    res.status(404).json({ mensagem: "Produto não encontrado" });   
  }
});

app.delete("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);  
  let posicao = -1;                
  for (let i = 0; i < produtos.length; i++) {  
    if (produtos[i].id === id) {    
      posicao = i;                 
      break;                        
    }
  }
  if (posicao !== -1) {                
    produtos.splice(posicao, 1);          
    res.status(200).json({ mensagem: "Produto removido" });   
  } else {                         
    res.status(404).json({ mensagem: "Produto não encontrado" }); 
  }
});

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");  
});
