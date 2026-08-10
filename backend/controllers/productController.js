const db = require("../config/db");

const getProducts = (req, res) => {

    const sql = `
        SELECT 
            products.*,
            categories.category_name

        FROM products

        LEFT JOIN categories

        ON products.category_id = categories.category_id
    `;

    db.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                message: "Error getting products"
            });

        }

        res.json(results);

    });
};


const createProduct = (req, res) => {

    const {
        category_id,
        product_name,
        sku,
        description,
        quantity,
        reorder_level,
        unit_price
    } = req.body;

    const sql = `
        INSERT INTO products
        (
            category_id,
            product_name,
            sku,
            description,
            quantity,
            reorder_level,
            unit_price
        )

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
                    message: "Error creating product"
                });

            }

            res.json({
                message: "Product added successfully",
                product_id: result.insertId
            });

        }
    );

};


const updateProduct = (req, res) => {

    const id = req.params.id;

    const {
        product_name,
        sku,
        description,
        quantity,
        reorder_level,
        unit_price
    } = req.body;

    const sql = `
        UPDATE products

        SET
        product_name = ?,
        sku = ?,
        description = ?,
        quantity = ?,
        reorder_level = ?,
        unit_price = ?

        WHERE product_id = ?
    `;

    db.query(
        sql,
        [
            product_name,
            sku,
            description,
            quantity,
            reorder_level,
            unit_price,
            id
        ],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error updating product"
                });

            }

            res.json({
                message: "Product updated successfully"
            });

        }
    );

};


const deleteProduct = (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM products
        WHERE product_id = ?
    `;

    db.query(
        sql,
        [id],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error deleting product"
                });

            }

            res.json({
                message: "Product deleted successfully"
            });

        }
    );

};


const adjustStock = (req, res) => {

    const id = req.params.id;
    const { adjustment } = req.body;

    if (adjustment === undefined || adjustment === "") {

        return res.status(400).json({
            message: "Adjustment quantity is required"
        });

    }

    const updateSql = `
        UPDATE products
        SET quantity = quantity + ?
        WHERE product_id = ?
    `;

    db.query(
        updateSql,
        [adjustment, id],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error adjusting stock"
                });

            }

            if (result.affectedRows === 0) {

                return res.status(404).json({
                    message: "Product not found"
                });

            }

            const movementSql = `
                INSERT INTO inventory_movements
                (product_id, movement_type, quantity, reason)
                VALUES (?, ?, ?, ?)
            `;

            db.query(
                movementSql,
                [
                    id,
                    "Adjustment",
                    adjustment,
                    "Manual stock adjustment"
                ],

                (movementErr) => {

                    if (movementErr) {

                        console.log(movementErr);

                        return res.status(500).json({
                            message: "Stock updated but movement was not recorded"
                        });

                    }

                    res.json({
                        message: "Stock adjusted successfully"
                    });

                }
            );

        }
    );

};


module.exports = {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    adjustStock
};