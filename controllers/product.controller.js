const Product = require('../models/product.model');

//read
const getProducts = async(req,res)=>{
    try{
        const product = await Product.find({});//this shows data in that DB
        res.status(200).json(product);
    }catch(error){
        res.status(500).json({message: error.message});
    }
}

const getProduct = async (req,res) => {
    try{
        const { id } = req.params;
        const product = await Product.findById(id);  //this shows data in that DB
        res.status(200).json(product);
    }catch(error){
        res.status(500).json({message: error.message});
    }
}

//create
const createProduct = async(req,res)=>{
    try{
        const product = await Product.create(req.body);// this creates that data in DB
        res.status(200).json(product);
    }catch(error){
        res.status(500).json({message: error.message});
    }
}

//update
const updateProduct = async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id , req.body);

        if(!product){
            return res.status(404).json({message : "Product not found"});
        }

        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    }catch(error){
        res.status(500).json({message: error.message});
    }
}

//delete
const deleteProduct = async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);

        if(!product){
            return res.status(404).json({message : "Product not found"});
        }

        res.status(200).json({message : "Product deleted successfully"});

    }catch(error){
        res.status(500).json({message: error.message});
    }
}

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}