const Product = require('../models/products');

// function pra dar um POSTzera
const createProduct = async (req, res) => {
    try {

const {
    nome,
    categoria,
    quantidade,
    valor_unitario
} = req.body;
        if (!nome) {
            return res.status(400).json({
                success: false,
                message: 'O nome é obrigatório'
            });
        }

        const product = await Product.create({
            nome,
            categoria,
            quantidade,
            valor_unitario
        });

        return res.status(201).json({
            success: true,
            data: product,
            message: 'Produto criado com sucesso'
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// function do GET
const getProducts = async (req, res) => {

    try {

        const products = await Product.findAll();

        return res.status(200).json({
            success: true,
            data: products
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// READ
const getProductById = async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produto não encontrado'
            });
        }

        return res.status(200).json({
            success: true,
            data: product   
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// UPDATE
const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produto não encontrado'
            });
        }

        const { nome, categoria, quantidade, valor_unitario } = req.body;

        await product.update({
            nome,
            categoria,
            quantidade,
            valor_unitario
        });

        return res.status(200).json({
            success: true,
            data: product,
            message: 'Produto atualizado com sucesso'
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// DELETE
const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produto não encontrado'
            });
        }

        await product.destroy();

        return res.status(200).json({
            success: true,
            message: 'Produto deletado com sucesso'
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};