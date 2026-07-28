const db = require("../config/db");


const addProduct = (req, res) => {

    const {
        category_id,
        product_name,
        sku,
        description,
        quantity,
        reorder_level,
        unit_price
    } = req.body;


    if (!category_id || !product_name || !sku || !unit_price) {
        return res.status(400).json({
            message: "Please fill in required fields."
        });
    }


    const sql = `
        INSERT INTO Products
        (category_id, product_name, sku, description, quantity, reorder_level, unit_price)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            category_id,
            product_name,
            sku,
            description,
            quantity,
            reorder_level,
            unit_price
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error adding product."
                });
            }


            res.status(201).json({
                message: "Product added successfully!"
            });

        }
    );

};



const getProducts = (req, res) => {

    const sql = `
        SELECT 
            Products.*,
            Categories.category_name
        FROM Products
        JOIN Categories
        ON Products.category_id = Categories.category_id
    `;


    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading products."
            });
        }


        res.json(results);

    });

};



module.exports = {
    addProduct,
    getProducts
};