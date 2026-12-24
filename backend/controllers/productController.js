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
        const { search, category, sort, minPrice, maxPrice } = req.query;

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


        if (minPrice !== undefined || maxPrice !== undefined) {
            const min = minPrice !== undefined ? Number(minPrice) : 0;
            const max = maxPrice !== undefined ? Number(maxPrice) : Infinity;

            if (
                !Number.isFinite(min) ||
                min < 0 ||
                (maxPrice !== undefined && (!Number.isFinite(max) || max < 0)) ||
                min > max
            ) {
                const error = new Error("Invalid price range");
                error.statusCode = 400;
                throw error;
            }

            filter.price = {};

            if (minPrice !== undefined) {
                filter.price.$gte = min * 100;
            }

            if (maxPrice !== undefined) {
                filter.price.$lte = max * 100;
            }
        }

        let sortOption = {};

        if (sort === "price-low") {
            sortOption.price = 1;
        } else if (sort === "price-high") {
            sortOption.price = -1;
        } else if (sort === "newest") {
            sortOption.createdAt = -1;
        }

        const products = await Product.find(filter)
            .populate("category", "name slug")
            .sort(sortOption);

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