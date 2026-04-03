const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let itens = [];
let id = 1;

app.post('/itens', (req, res) => {
    const novoItem = {
        id: id++,
        nome: req.body.nome
    };
    itens.push(novoItem);
    res.status(201).json(novoItem);
});

app.get('/itens', (req, res) => {
    res.json(itens);
});

app.put('/itens/:id', (req, res) => {
    const item = itens.find(i => i.id == req.params.id);

    if (!item) {
        return res.status(404).json({ mensagem: "Item não encontrado" });
    }

    item.nome = req.body.nome;
    res.json(item);
});

app.delete('/itens/:id', (req, res) => {
    itens = itens.filter(i => i.id != req.params.id);
    res.json({ mensagem: "Item removido" });
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

const path = require('path');

app.use(express.static(path.join(__dirname, '../front')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../front/index.html'));
});