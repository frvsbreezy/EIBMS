const db = require("../config/db");

const createSale = (req, res) => {

    const {
        customer_id,
        sale_date,
        total_amount,
        discount,
        status
    } = req.body;

    const sql = `
        INSERT INTO Sales
        (customer_id, sale_date, total_amount, discount, status)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            customer_id,
            sale_date,
            total_amount || 0,
            discount || 0,
            status || "Pending"
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error creating sale."
                });
            }

            res.status(201).json({
                message: "Sale created successfully!",
                sale_id: result.insertId
            });

        }
    );

};


const getSales = (req, res) => {

    const sql = `
        SELECT
            Sales.*,
            CONCAT(Customers.first_name, ' ', Customers.last_name) AS customer_name
        FROM Sales
        JOIN Customers
        ON Sales.customer_id = Customers.customer_id
        ORDER BY sale_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                message: "Error loading sales."
            });

        }

        res.json(results);

    });

};


const addSaleItem = (req, res) => {

    const {
        sale_id,
        product_id,
        quantity,
        unit_price
    } = req.body;

    if (!sale_id || !product_id || !quantity || !unit_price) {

        return res.status(400).json({
            message: "All sale item fields are required."
        });

    }

    const sql = `
        INSERT INTO sale_items
        (sale_id, product_id, quantity, unit_price)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            sale_id,
            product_id,
            quantity,
            unit_price
        ],
        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error adding sale item."
                });

            }

            res.status(201).json({
                message: "Sale item added successfully!"
            });

        }
    );

};


const completeSale = (req, res) => {

    const sale_id = req.params.id;

    const getItems = `
        SELECT product_id, quantity
        FROM sale_items
        WHERE sale_id = ?
    `;

    db.query(
        getItems,
        [sale_id],
        (err, items) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error finding sale items."
                });

            }

            if (items.length === 0) {

                return res.status(400).json({
                    message: "No items found for this sale."
                });

            }

            let completed = 0;

            items.forEach((item) => {

                const updateProduct = `
                    UPDATE Products
                    SET quantity = quantity - ?
                    WHERE product_id = ?
                `;

                db.query(
                    updateProduct,
                    [
                        item.quantity,
                        item.product_id
                    ],
                    (err) => {

                        if (err) {

                            console.log(err);

                            completed++;

                            if (completed === items.length) {

                                return res.status(500).json({
                                    message: "Error updating inventory."
                                });

                            }

                            return;
                        }

                        const movementSql = `
                            INSERT INTO inventory_movements
                            (product_id, movement_type, quantity, reason)
                            VALUES (?, ?, ?, ?)
                        `;

                        db.query(
                            movementSql,
                            [
                                item.product_id,
                                "Sale",
                                -item.quantity,
                                "Sale completed"
                            ],
                            (movementErr) => {

                                if (movementErr) {

                                    console.log(movementErr);

                                    completed++;

                                    if (completed === items.length) {

                                        return res.status(500).json({
                                            message: "Inventory updated but movement was not recorded."
                                        });

                                    }

                                    return;
                                }

                                completed++;

                                if (completed === items.length) {

                                    const updateSale = `
                                        UPDATE Sales
                                        SET status = 'Completed'
                                        WHERE sale_id = ?
                                    `;

                                    db.query(
                                        updateSale,
                                        [sale_id],
                                        (err) => {

                                            if (err) {

                                                console.log(err);

                                                return res.status(500).json({
                                                    message: "Error updating sale."
                                                });

                                            }

                                            res.json({
                                                message: "Sale completed and inventory updated!"
                                            });

                                        }
                                    );

                                }

                            }
                        );

                    }
                );

            });

        }
    );

};


module.exports = {
    createSale,
    getSales,
    addSaleItem,
    completeSale
};