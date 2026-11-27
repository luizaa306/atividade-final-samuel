const http = require('http');

let alunos = [
    {
        id: 1,
        nome: 'Ana',
        curso: 'Desenvolvimento de Sistemas'
    }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');


    if (req.method === 'GET' && req.url === '/alunos') {
        res.writeHead(200);

        return res.end(JSON.stringify({
            mensagem: 'Lista de alunos',
            alunos: alunos
        }));
    }


    if (req.method === 'POST' && req.url === '/alunos') {
        let corpo = '';

        req.on('data', (parte) => {
            corpo += parte;
        });

        req.on('end', () => {
            try {
                const dados = JSON.parse(corpo);

                if (
                    typeof dados.nome !== 'string' ||
                    !dados.nome.trim() ||
                    typeof dados.curso !== 'string' ||
                    !dados.curso.trim()
                ) {
                    res.writeHead(400);

                    return res.end(JSON.stringify({
                        erro: 'Informe um nome e um curso válidos.'
                    }));
                }

                const novoAluno = {
                    id: alunos.length
                        ? alunos[alunos.length - 1].id + 1
                        : 1,
                    nome: dados.nome.trim(),
                    curso: dados.curso.trim()
                };

                alunos.push(novoAluno);

                res.writeHead(201);

                res.end(JSON.stringify({
                    mensagem: 'Aluno cadastrado com sucesso!',
                    aluno: novoAluno
                }));
            } catch (erro) {
                res.writeHead(400);

                res.end(JSON.stringify({
                    erro: 'JSON inválido.'
                }));
            }
        });

        return;
    }


    res.writeHead(404);

    res.end(JSON.stringify({
        erro: 'Rota não encontrada.'
    }));
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});