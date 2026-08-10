const db = require("../config/db");


const getDashboard = (req, res) => {

    const queries = {

        products: `
            SELECT COUNT(*) AS totalProducts
            FROM products
        `,

        customers: `
            SELECT COUNT(*) AS totalCustomers
            FROM customers
        `,

        suppliers: `
            SELECT COUNT(*) AS totalSuppliers
            FROM suppliers
        `,

        sales: `
            SELECT COUNT(*) AS totalSales
            FROM sales
        `,

        purchases: `
            SELECT COUNT(*) AS totalPurchases
            FROM purchases
        `,

        lowStock: `
            SELECT COUNT(*) AS lowStockProducts
            FROM products
            WHERE quantity <= reorder_level
        `

    };


    db.query(queries.products, (err, products) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Error loading dashboard."
            });
        }


        db.query(queries.customers, (err, customers) => {

            db.query(queries.suppliers, (err, suppliers) => {

                db.query(queries.sales, (err, sales) => {

                    db.query(queries.purchases, (err, purchases) => {

                        db.query(queries.lowStock, (err, lowStock) => {


                            res.json({

                                totalProducts:
                                    products[0].totalProducts,

                                totalCustomers:
                                    customers[0].totalCustomers,

                                totalSuppliers:
                                    suppliers[0].totalSuppliers,

                                totalSales:
                                    sales[0].totalSales,

                                totalPurchases:
                                    purchases[0].totalPurchases,

                                lowStockProducts:
                                    lowStock[0].lowStockProducts

                            });


                        });

                    });

                });

            });

        });

    });

};



const getSalesReport = (req, res) => {

    const sql = `
        SELECT
            COUNT(*) AS totalSales,
            COALESCE(SUM(total_amount), 0) AS totalRevenue
        FROM sales
        WHERE status = 'Completed'
    `;


    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading sales report."
            });
        }


        res.json(result[0]);

    });

};



const getInventoryReport = (req, res) => {

    const sql = `
        SELECT
            COUNT(*) AS totalProducts,

            COALESCE(
                SUM(quantity * unit_price),
                0
            ) AS inventoryValue,

            SUM(
                CASE
                    WHEN quantity <= reorder_level
                    THEN 1
                    ELSE 0
                END
            ) AS lowStockProducts

        FROM products
    `;


    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading inventory report."
            });
        }


        res.json(result[0]);

    });

};



const getTopProducts = (req, res) => {

    const sql = `
        SELECT
            products.product_name,
            SUM(sale_items.quantity) AS quantity_sold

        FROM sale_items

        JOIN products
        ON sale_items.product_id = products.product_id

        GROUP BY products.product_id

        ORDER BY quantity_sold DESC

        LIMIT 5
    `;


    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading top products."
            });
        }


        res.json(results);

    });

};



module.exports = {
    getDashboard,
    getSalesReport,
    getInventoryReport,
    getTopProducts
};