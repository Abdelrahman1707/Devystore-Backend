const Product = require('../models/products.model');

exports.getAllProducts = async (req, res) => {
    const products = await Product.find();
    res.status(200).json({message:'products full list',data: products});
}

exports.addProduct = async (req, res) => {
    try {
        const { name, desc, price, stock, slug } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: 'Product image is required' });
        }

        const imgURL = req.file.filename;
        const product = await Product.create({ name, desc, price, stock, slug, imgURL });
        res.status(201).json({ message: 'Product created', data: product });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'A product with this slug already exists' });
        }
        res.status(500).json({ message: error.message });
    }
};

exports.getProductBySlug = async(req,res)=>{
    const {slug} = req.params;
    const product = await Product.findOne({slug});
    if(!product){
       return res.status(404).json({message:`can't find 
        product with
         slug: ${slug}`})
    }
    res.status(200).json({message:`get product by
         slug:${slug}`,data:product});
}

exports.getPaginatedProducts = (req,res)=>{
    res.status(200).json(res.paginatedResult)
}

exports.getRelatedProducts = async(req,res)=>{
    const slug = req.params.slug;
    const products = await Product.find({slug:{$ne : slug}})
    res.status(200).json({message:`related products for: ${slug}`,data:products});
}

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };
        
        if (req.file) {
            updateData.imgURL = req.file.filename;
        }

        const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product updated', data: product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};