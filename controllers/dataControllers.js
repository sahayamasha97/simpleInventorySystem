const allProducts = require("../models/data");

//get all Products

const getProducts = (req, res) => {                         // http://localhost:8081/all

    res.status(200).json(allProducts);

}



//get Products by id                              

const getProduct = (req, res) => {                           // http://localhost:8081/1

    const id = parseInt(req.params.id);

    const product = allProducts.find(item => item.productId === id);

    if (product) {

        res.status(200).json(product);
    }

    else {
        res.status(404).json({ message: "product not found" });
    }

}

// Create New Product

const createProduct= (req, res)=>{

    const {productName, description, Stock }= req.body;

    if(! productName || ! description ){
       return res.status(400).json({ message: "All feilds are required"});
    }

    const newProduct={

        productId: allProducts.length ? allProducts[allProducts.length-1].productId +1 : 1 ,
        productName,
        description,
        Stock
    };

    allProducts.push(newProduct);
    res.status(201).json(newProduct);

}

// Update Products

const updateProduct =(req, res)=>{

const id= parseInt(req.params.id);
const {productName, description, Stock} = req.body;

const item = allProducts.find(data=> data.productId === id);

if(item){

    item.productName = productName ?? item.productName;
    item.description = description ?? item.description;
    item.Stock= Stock ?? item.Stock;
     res.status(200).json(item);
}

else{
     res.status(404).json({message: 'Task not found'});
}

}

//delete Product

const deleteProduct =(req, res)=>{

    const id = parseInt(req.params.id);

    const requestItem = allProducts.findIndex(data =>data.productId === id);

    if(requestItem !== -1){

        const deletedProduct = allProducts.splice(requestItem, 1);
        res.status(200).json(deleteProduct[0]);
    }

    else{
        res.status(404).json({message:"Product not found"});
    }

}






module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };