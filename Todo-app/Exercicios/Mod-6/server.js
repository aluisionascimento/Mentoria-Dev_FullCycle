const express = require('express');

const app = express();
app.use(express.json());

//Rota 1
const frutas = ["Banana", "Maça", "Uva"]
app.get('/frutas', (req, res)=>{
    res.json(frutas)
});

// Rota 2
const boasVindas = 'Bem-vindo a minha API REST'
app.get('/boasVindas', (req,res) => {
    res.send(boasVindas);
});

//Rota 3
const perfil = {nome:"Aluisio", papel:"Desenvolvedor do 10K"}
app.get('/perfil',(req,res)=>{
    resposta.json(perfil);
})

//Rota 4
app.get('/perfil/:nome',(req, res) =>{
    const nome= req.params.nome
    res.send(`Olá, ${nome}`)
})

// Rota 5
const projetos = [
    {id: 1, nome:"Estudar Francês"},
    {id: 2, nome: "Estudar Mandarim"},
    {id: 3, nome:"Estudar JavaScript" }
];

app.get('/projetos/:id', (req,res) => {

    idProcurado = Number(req.params.id)

    const projetoEncontrado = projetos.find(projeto => projeto.id === idProcurado);

    res.send(projetoEncontrado.nome)
})


// Rota 6
const projetosPost = []
app.post('/projetos', (req, res) =>{
    // 1. Pegue o nome que veio em req.body
    const nome = req.body.nome

    // 2. Crie o novo objeto de projeto
    const novoProjeto = {
        id: projetosPost.length + 1,
        nomeProjeto: nome
    }

    // 3. Adicione no array de projetos (.push)
    projetos.push(novoProjeto)

    // 4. Devolva a resposta com status 201 e o objeto criado
    res.status(201).json(novoProjeto)
})


// Rota 7
const tarefas = [];

app.post('/tarefas', (req, res) => {
    const nome = req.body.nome

    const novaTarefa = {
        idTarefa: tarefas.length + 1,
        nomeTarefa: nome
    }

    tarefas.push(novaTarefa)

    res.status(201).json(novaTarefa)
})

app.get('/tarefas', (req, res) =>{
    res.send(tarefas)
})

app.get('/tarefas/:id', (req, res) =>{

    tarefaBuscadaId = Number(req.params.id)

    const tarefaBuscada = tarefas.find(tarefa => tarefa.idTarefa === tarefaBuscadaId)

    res.send(tarefaBuscada)
})

app.delete('/tarefas/:id', (req, res) => {

    tarefaBuscadaId = Number(req.params.id)

    const tarefaBuscada = tarefas.find(tarefa => tarefa.idTarefa === tarefaBuscadaId)

    const index = tarefas.indexOf(tarefaBuscada)

    if (tarefaBuscada) {
        tarefas.splice(index, 1)
        return res.status(200).json(tarefaBuscada)
    }
    res.status(404).end()

})

app.put('/tarefas/:id', (req, res) => {

    const tarefaBuscadaId = Number(req.params.id)

    const tarefaBuscada = tarefas.find(tarefa => tarefa.idTarefa === tarefaBuscadaId)

    if (tarefaBuscada) {
        tarefaBuscada.nomeTarefa = req.body.nome
        return res.status(200).json(tarefaBuscada)
    }
    res.status(404).end()

})

// ------------------------------------------------------------------------------

app.listen(3000, () =>{
    console.log("Servidor ligado ouvindo na porta 3000")
});