/*******************************************************************************************************************
 * Objetivo : Controller responsável pela regra do negócio do CRUD do jogo
 * Data: 13/02/2025
 * Autor: Marcel
 * Versão: 1.0
 * ******************************************************/
//Import do arquivo  de configuração para mensagens e status code
const MESSAGE = require('../../modulo/config.js')

//Import do DAO para realizar o CRUD no BD
const clienteDAO = require('../../model/DAO/cliente.js')


 //Função para inserir um novo jogo
 const inserirCliente = async function(clientes, contentType){
    try {
        if(contentType == 'application/json'){
        if(
            clientes.nome                    == undefined || clientes.nome == ''                  || clientes.nome            == null   || clientes.nome.length                       > 100 ||
            clientes.email                   == undefined || clientes.email == ''                 || clientes.email           == null   || clientes.email.length                      > 20  ||
            clientes.telefone                == undefined || clientes.telefone == ''              || clientes.telefone        == null   || clientes.telefone.length                   > 10      
           


    ){
        return MESSAGE.ERROR_REQUIRED_FIELDS //400
    }else{
        //Encaminha os dados do novo jogo para ser inserido no BD
        let resultCliente = await clienteDAO.insertCliente (clientes)

        if(resultCliente)
            return MESSAGE.SUCCESS_CREATED_ITEM //201
        else
        return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500
    }

}else{
    return MESSAGE.ERROR_CONTENT_TYPE //415
}
 } catch (error) {
        return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER //500
 }

}

 //Função para atualizar um jogo
 const atualizarCliente = async function(clientes, id, contentType){
     try {
        if(contentType == 'application/json'){
            if(
                clientes.nome                    == undefined || clientes.nome == ''                  || clientes.nome            == null   || clientes.nome.length                       > 100 ||
                clientes.email                   == undefined || clientes.email == ''                 || clientes.email           == null   || clientes.email.length                      > 20  ||
                clientes.telefone                == undefined || clientes.telefone == ''              || clientes.telefone        == null   || clientes.telefone.length                   > 10  
    
               
    
        ){
            return MESSAGE.ERROR_REQUIRED_FIELDS //400
            }else{
                //Validar se o ID existe no BD
                let resultCliente = await buscarCliente(parseInt(id))

                if(resultCliente.status_code == 200){
                    //Update
                    //Adiciona um atributo id no JSON para encaminhar id da requisição
                    clientes.id = parseInt(id)
                    let result = await clienteDAO.updateCliente(clientes)
                    
                    if(result){
                        return MESSAGE.SUCESS_UPDATED_ITEM //200
                    }else{
                        return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500
                    }


                }else if(resultCliente.status_code == 404){
                    return MESSAGE.ERROR_NOT_FOUND //404
                }else{
                    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER //500
                }
            }
        }else{
            return MESSAGE.ERROR_CONTENT_TYPE //415
        }

     } catch (error) {
        return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER //500

     }
}

//Função para excluir um jogo
const excluirCliente = async function(id){
    try {

        if (id == undefined || id == '' || isNaN(id)) {
            return MESSAGE.ERROR_REQUIRED_FIELDS;
        }
        if(id){
            let verificar = await clienteDAO.selectByIdCliente(id);
            let resultCliente = await clienteDAO.deleteCliente(id);

            if (verificar != false || typeof(verificar) == 'object') {
                if(verificar.length > 0){
                    if(resultCliente){
                        return MESSAGE.SUCCESS_DELETE_ID
                    }else{
                        return MESSAGE.ERROR_NOT_DELETE
                    }
                }else{
                    return MESSAGE.ERROR_NOT_FOUND
                }
                
            } else {
                return MESSAGE.ERROR_INTERNAL_SERVER_MODEL
            }
        }else{
            return MESSAGE.ERROR_INTERNAL_SERVER_MODEL
        }

        
    } catch (error) {

        return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

//Função para retornar todos os jogos
const listarCliente = async function(){
    try {

        let dadosClientes = {}

     //Chama a função para retornar os dados do jogo
     let resultCliente = await clienteDAO.selectAllCliente()

     if(resultCliente != false || typeof(resultCliente) == 'object'){
     if(resultCliente.length > 0){

        dadosClientes.status = true
        dadosClientes.status_code = 200
        dadosClientes.items = resultCliente
        
        

        return dadosClientes //200
     }else{
        return MESSAGE.ERROR_NOT_FOUND //404
     }

    }else{
        return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500
    }
} catch (error) {
    console.log(error);
    
        return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER
    }

}

//Função para buscar um jogo
const buscarCliente = async function(id) {
    try {
        let dadosClientes = {} // <-- Move para fora do if

        if (id == undefined || id == '' || id == null || isNaN(id) || id <= 0) {
            return MESSAGE.ERROR_REQUIRED_FIELDS;
        }

        console.log(parseInt(id));
        

        let resultCliente = await clienteDAO.selectByIdCliente(parseInt(id));
        
        
        if (resultCliente != false && typeof(resultCliente) == 'object') {
            if (resultCliente.length > 0) {
                dadosClientes.status = true;
                dadosClientes.status_code = 200;
                   dadosClientes.items = resultCliente


                return dadosClientes;
            } else {
                return MESSAGE.ERROR_NOT_FOUND; // 404
            }
        } else {
            return MESSAGE.ERROR_INTERNAL_SERVER_MODEL; // 500
        }
    } catch (error) {
        console.log(error);
        return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER; // 500
    }
}

module.exports = {
    inserirCliente,
    atualizarCliente,
    excluirCliente,
    listarCliente,
    buscarCliente
}