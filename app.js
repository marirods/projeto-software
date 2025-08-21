/*******************************************************************************************************************
 * Objetivo : API referente ao projeto de controle de jogos
 * Data: 13/02/2025
 * Autor: Marcel
 * Versão: 1.0
 * Observação: 
 ************** Para configurar e instalar a API, precisamos das seguintes bibliotecas:
*                             express          npm install express --save
*                             cors             npm install cors --save
*                              body-parser      npm install body-parser --save 
*                              
************* Para configurar e Instalar o acesso ao Banco de Dados precisamos:
*                    prisma           npm install prisma --save (conexão com o BD)
*                    prisma/client    npm install @prisma/client --save (Executa scripts no BD)

* ***************************** Após a instalação do prisma e do prisma client, devemos:
                                    npx prisma init (Inicializar o prisma no projeto)
Para realizar o sincronismo do prisma com o BD, devemos executar o seguinte comando:
npx prisma migrate dev
*****************************************************************************************************************/

//Import das bibliotecas para criar a API
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const controllerCliente = require('./controller/Cliente/controllerCliente.js')

//Estabelecendo o formato de dados que deverá chegar no body da requisição (POST ou PUT)
const bodyParserJSON = bodyParser.json()

//Cria o objeto app para criar a API
const app = express()

//Comfigurações do cors
app.use((request, response, next) =>{
    response.header('Acess-Control-Allow-Origin', '*')
    response.header('Acess-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')


    app.use(cors())
    next()
})


//jogo

//Endpoint para inserir um jogo no BD
app.post('/v1/cliente/clientes', cors(), bodyParserJSON, async function(request, response){

    //Recebe o content type para validar o tipo de dados da requisição
   let contentType = request.headers['content-type']

    //Recebe o conteúdo do body da requisição
    let dadosBody = request.body

    //Encaminhando os dados do body da requisição para a controller inserir no BD
    let resultCliente = await controllerCliente.inserirCliente(dadosBody, contentType)

    response.status(resultCliente.status_code)
    response.json(resultCliente)
})




//Endpoint para retornar uma lista de jogos
app.get('/v1/cliente/clientes',  cors(), async function(request, response){
    //Chama a função para listar os jogos
    let resultCliente = await controllerCliente.listarCliente()

    response.status(resultCliente.status_code)
    response.json(resultCliente)
})



app.get('/v1/cliente/clientes/:id', cors(), async function(request, response){
    let id = request.params.id
    let resultCliente = await controllerCliente.buscarCliente(id)

    response.status(resultCliente.status_code)
    response.json(resultCliente)
})

app.delete('/v1/cliente/clientes/delete/:id', cors(), async function(request, response){
    let id = request.params.id
    let resultCliente = await controllerCliente.excluirCliente(id)

    response.status(resultCliente.status_code)
    response.json(resultCliente)
})

app.put('/v1/cliente/clientes/:id', cors(), bodyParserJSON, async function(request, response){

    //Recebe o content-type da requisição
    let contentType = request.headers['content-type']

    //Recebe o ID do jogo
    let id = request.params.id

    //Recebe os dados do jogo encaminhando no body da requisição
    let dadosBody = request.body

    let resultCliente = await controllerCliente.atualizarCliente (dadosBody, id, contentType)

    response.status(resultCliente.status_code)
    response.json(resultCliente)
})




app.listen(3030, function(){
    console.log('API aguardando requisições ...')
})