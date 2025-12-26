import { Product } from "../models/productModel.js";

export const createProduct = async(req,res)=>{
    try {
        const {name, price, description, category, stock}= req.body;
        const product = await Product.create({
            name, 
            price,
            description,
            category,
            stock,
            productImage:req.file?.path
        })
        res.status(201).json({message:'Product created successfully'})
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}

// get all product 
export const getProduct =async(req,res)=>{
    try {
       const products = await Product.find();
       res.status(200).json(products)
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
}

//get single product

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) 
        return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// update product

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    const { name, price, description, category, stock } = req.body;

    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.description = description ?? product.description;
    product.category = category ?? product.category;
    product.stock = stock ?? product.stock;
    product.productImage = req.file?.path ?? product.productImage;

    await product.save();

    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//delete product (Admin-only)

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    await product.remove();

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};