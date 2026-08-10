const db = require("../config/db");

const createPurchase = (req, res) => {

    const {
        supplier_id,
        purchase_date,
        total_amount,
        status
    } = req.body;

    if (!supplier_id || !purchase_date) {
        return res.status(400).json({
            message: "Supplier and purchase date are required."
        });
    }

    const sql = `
        INSERT INTO Purchases
        (supplier_id, purchase_date, total_amount, status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            supplier_id,
            purchase_date,
            total_amount || 0,
            status || "Pending"
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error creating purchase."
                });
            }

            res.status(201).json({
                message: "Purchase created successfully!",
                purchase_id: result.insertId
            });

        }
    );

};


const getPurchases = (req, res) => {

    const sql = `
        SELECT 
            Purchases.*,
            Suppliers.supplier_name
        FROM Purchases
        JOIN Suppliers
        ON Purchases.supplier_id = Suppliers.supplier_id
        ORDER BY purchase_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading purchases."
            });
        }

        res.json(results);

    });

};


const addPurchaseItem = (req, res) => {

    const {
        purchase_id,
        product_id,
        quantity,
        unit_cost
    } = req.body;

    if (!purchase_id || !product_id || !quantity || !unit_cost) {
        return res.status(400).json({
            message: "All purchase item fields are required."
        });
    }

    const sql = `
        INSERT INTO purchase_items
        (purchase_id, product_id, quantity, unit_cost)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            purchase_id,
            product_id,
            quantity,
            unit_cost
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error adding purchase item."
                });
            }

            res.status(201).json({
                message: "Purchase item added successfully!"
            });

        }
    );

};


const getPurchaseItems = (req, res) => {

    const { purchase_id } = req.params;

    const sql = `
        SELECT 
            purchase_items.*,
            Products.product_name
        FROM purchase_items
        JOIN Products
        ON purchase_items.product_id = Products.product_id
        WHERE purchase_items.purchase_id = ?
    `;

    db.query(
        sql,
        [purchase_id],
        (err, results) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error loading purchase items."
                });
            }

            res.json(results);

        }
    );

};


const receivePurchase = (req, res) => {

    const { purchase_id } = req.body;

    if (!purchase_id) {
        return res.status(400).json({
            message: "Purchase ID is required."
        });
    }

    const getItems = `
        SELECT product_id, quantity
        FROM purchase_items
        WHERE purchase_id = ?
    `;

    db.query(
        getItems,
        [purchase_id],
        (err, items) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error finding purchase items."
                });
            }

            if (items.length === 0) {
                return res.status(400).json({
                    message: "No items found for this purchase."
                });
            }

            let completed = 0;

            items.forEach((item) => {

                const updateProduct = `
                    UPDATE Products
                    SET quantity = quantity + ?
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
                                "Purchase",
                                item.quantity,
                                "Purchase received"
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

                                    const updatePurchase = `
                                        UPDATE Purchases
                                        SET status = 'Received'
                                        WHERE purchase_id = ?
                                    `;

                                    db.query(
                                        updatePurchase,
                                        [purchase_id],
                                        (err) => {

                                            if (err) {
                                                console.log(err);

                                                return res.status(500).json({
                                                    message: "Error updating purchase status."
                                                });
                                            }

                                            res.json({
                                                message: "Purchase received and inventory updated!"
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
    createPurchase,
    getPurchases,
    addPurchaseItem,
    getPurchaseItems,
    receivePurchase
};