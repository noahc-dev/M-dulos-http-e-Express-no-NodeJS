// Trago o framework Express para facilitar minha vida
const express = require('express'); 

// Ativo o Express para começar a criar as rotas
const app = express(); 

// Quando alguém digitar apenas a barra (/), executo esta função
app.get('/', (req, res) => {
    // Envio a resposta de boas-vindas (o Express já cuida do status 200 por mim)
    res.send('Bem-vindo à evolução com Express!'); 
});

// Crio um caminho especial chamado /perfil para mandar dados em JSON
app.get('/perfil', (req, res) => {
    // Envio um objeto com meus dados pessoais
    res.json({ nome: "Noah", turma: "Dev" }); 
});

// Se o usuário tentar qualquer caminho que eu não criei acima (*)
app.use((req, res) => {
    // Forço o erro 404 e aviso que ele se perdeu
    res.status(404).send('Ops! Caminho não encontrado.'); 
});

// Deixo o servidor ligado e ouvindo na porta 3000
app.listen(3000);