const CategoriaService = require('../services/categoria.service')

const serviceCategoria = new CategoriaService()

function getCategoria(req,res){
    try{
        const categorias = serviceCategoria.get(req, res)
        res.end(JSON.stringify(categorias))
    } catch (error){
        res.statusCode = 500
        res.JSON({message: error.message})
    }
}

function postCategoria(req, res){
    try {
        const body = req.body
        const resultado = serviceCategoria.post(body)
        res.statusCode = 201
        res.end(JSON.stringify(body))  
    } catch (error) {
        res.statusCode = 500
        res.JSON({message: error.message})
    }
}

module.exports = {
    getCategoria,
    postCategoria
}