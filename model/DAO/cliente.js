/*******************************************************************************************************************
 * Objetivo : Model responsável pelo CRUD de dados referente a jogos no Banco de Dados
 * Data: 13/02/2025
 * Autor: Marcel
 * Versão: 1.0
 * ********************************/

 //Import da biblioteca do prisma client para executar scripts no BD
 const { PrismaClient } = require('@prisma/client')


 //Instancia da classe do prisma client, para gerar um objeto
 const prisma = new PrismaClient()


 //Função para inserir no Banco de Dados um novo jogo
 const insertCliente = async function(clientes){
    try {

     let sql = `insert into cliente(
                                        nome,
                                        email,
                                        telefone
                                    ) values (
                                        '${clientes.nome}',
                                        '${clientes.email}',
                                        '${clientes.telefone}'   
                                    )`

    //Executa o script SQL no BD e AGUARDA o retorno do BD (insert, update, delete -execute)
    let result = await prisma.$executeRawUnsafe(sql)

    if (result)
        return true
    else
        return false
 }  catch (error) {
    console.log(error)
    return false
}

 }

//Função para atualizar no Banco de Dados um jogo existente 
 const updateCliente = async function(clientes){
    try {
        let sql = `update cliente set    nome                 = '${clientes.nome}',
                                         email                = '${clientes.email}',
                                         telefone             = '${clientes.telefone}',                           
                                    where id = ${clientes.idCliente}`

        let result = await prisma.$executeRawUnsafe(sql)
        
        if(result)
            return true
        else
        return false


    } catch (error) {
        return false
    }

}

//Função para excluir no Banco de Dados um jogo existente
const deleteCliente = async function(idCliente){
    try {
        let sql = `DELETE FROM cliente WHERE id = ${idCliente}`
        let result = await prisma.$executeRawUnsafe(sql)

        return result ? true : false
    } catch (error) {
        return false
    }
}

//Função para retornar do Banco de Dados uma lista de jogos
const selectAllCliente= async function(){
try {
    //Script SQL para retornar os dados do BD
    let sql = 'select * from cliente order by id desc'

    //Executa o script SQL e aguarda o retorno dos dados (select - query)
    let result = await prisma.$queryRawUnsafe(sql)

    if(result)
        return result
    else
    return false

} catch (error) {
    return false
}

}

//Função para buscar no Banco de Dados um jogo pelo ID
const selectByIdCliente = async function(id){
try {
    let sql = `SELECT * FROM cliente WHERE id = ${id}`
    console.log(sql);
    
    let result = await prisma.$queryRawUnsafe(sql)

    if(result.length > 0)
        return result
    else
    return false

} catch (error) {
    return false
}

}


module.exports = {
    insertCliente,
    updateCliente,
    deleteCliente,
    selectAllCliente,
    selectByIdCliente
}
