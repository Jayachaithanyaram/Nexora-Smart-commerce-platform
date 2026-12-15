const Category = require("../models/Category");

const createCategory = async (req, res, next) => {
    try {
        const { name, slug, description } = req.body;

        const category = await Category.create({
            name,
            slug,
            description
        });

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
        });
    } catch (error) {
        next(error);
    }
};

const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find({ isActive: true })
            .sort({ name: 1 });

        res.status(200).json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { createCategory, getCategories };