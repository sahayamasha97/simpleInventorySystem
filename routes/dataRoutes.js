const express = require("express");
const router = express.Router();

const {getProducts, getProduct, createProduct,updateProduct, deleteProduct} = require("../controllers/dataControllers");

router.get("/all", getProducts);
router.get("/:id", getProduct);
router.post("/add", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

 
             

module.exports= router;