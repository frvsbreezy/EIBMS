const db = require("../config/db");

const addCategory = (req, res) => {

    const { category_name, description } = req.body;

    if (!category_name) {
        return res.status(400).json({
            message: "Category name is required."
        });
    }

    const sql = `
        INSERT INTO Categories
        (category_name, description)
        VALUES (?, ?)
    `;

    db.query(sql, [category_name, description], (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error adding category."
            });
        }

        res.status(201).json({
            message: "Category added successfully!"
        });

    });

};


const getCategories = (req, res) => {

    const sql = "SELECT * FROM Categories ORDER BY category_name";

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading categories."
            });
        }

        res.json(results);

    });

};


module.exports = {
    addCategory,
    getCategories
};