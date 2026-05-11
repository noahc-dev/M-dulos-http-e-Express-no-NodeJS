// // Documentação Oficial Node.js (http) - link anexado
// // Para que serve o método http.createServer()?
// Ele é utilizado para criar uma nova instância da classe http.Server
// // O que o objeto res (response) faz em uma requisição?
// Ele é o canal utilizado pelo servidor para enviar dados de volta ao cliente (navegador ou app).
// // Documentação Express.js - link anexado
// // O que é o Express e por que ele é chamado de "Framework"?
// O Express é uma infraestrutura (framework) de aplicações web minimalista e flexível para Node.js.
// // O que é uma "Rota" (Route) no Express?
// Uma rota é a definição de como a aplicação responde a uma solicitação do cliente para um determinado ponto de extremidade (endpoint), que consiste em uma URI (ou caminho) e um método HTTP específico

// Aqui eu chamo o módulo de internet do Node para o meu código
const http = require('http'); 

// Crio o servidor e dou as ferramentas 'req' (quem pede) e 'res' (quem responde)
const server = http.createServer((req, res) => {
    
    // Aviso que a conexão deu certo enviando o código 200
    res.statusCode = 200; 

    // Falo para o navegador que o que vem por aí é apenas um texto comum
    res.setHeader('Content-Type', 'text/plain'); 

    // Entrego a mensagem e fecho o envelope da resposta
    res.end('Bem-vindo ao servidor nativo! Missão 1 concluída.'); 
});

// Ligo o motor na porta 3000 para começar a receber visitas
server.listen(3000);