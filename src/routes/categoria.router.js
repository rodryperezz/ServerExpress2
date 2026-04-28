//Rutas de Categoria
const { getCategoria, postCategoria} = require('../controllers/categoria.controller.js')
const express = require('express')
const productos = require('../data/productos')
const productosRouter = require('./producto.router.js')

const categoriaRouter = express.Router()

categoriaRouter.post('/', postCategoria)
categoriaRouter.get('/', getCategoria)

module.exports = categoriaRouter