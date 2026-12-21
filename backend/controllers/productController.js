const Product = require("../models/Product");
const Category = require("../models/Category");

const createProduct = async (req, res, next) => {
    try {
        const {
            name,
            slug,
            brand,
            description,
            category,
            sku,
            price,
            stock,
            images,
            specifications,
            status
        } = req.body;

        const categoryExists = await Category.findOne({
            _id: category,
            isActive: true
        });

        if (!categoryExists) {
            const error = new Error("Category not found or inactive");
            error.statusCode = 400;
            throw error;
        }

        const product = await Product.create({
            name,
            slug,
            brand,
            description,
            category,
            sku,
            price,
            stock,
            images,
            specifications,
            status
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
};

const getProducts = async (req, res, next) => {
    try {
        const { search, category } = req.query;

        const filter = {
            status: "active"
        };

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { brand: { $regex: search, $options: "i" } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        const products = await Product.find(filter)
            .populate("category", "name slug");

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        next(error);
    }
};


module.exports = { createProduct, getProducts };