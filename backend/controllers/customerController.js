const db = require("../config/db");



const createCustomer = (req, res) => {

    const {
        first_name,
        last_name,
        email,
        phone,
        address
    } = req.body;


    if (!first_name || !last_name) {
        return res.status(400).json({
            message: "First name and last name are required."
        });
    }


    const sql = `
        INSERT INTO Customers
        (first_name, last_name, email, phone, address)
        VALUES (?, ?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            first_name,
            last_name,
            email || null,
            phone || null,
            address || null
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error creating customer."
                });
            }


            res.status(201).json({
                message: "Customer created successfully!",
                customer_id: result.insertId
            });

        }
    );

};






const getCustomers = (req, res) => {

    const sql = `
        SELECT *
        FROM Customers
        ORDER BY customer_id DESC
    `;


    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error loading customers."
            });
        }


        res.json(results);

    });

};








const updateCustomer = (req, res) => {

    const id = req.params.id;


    const {
        first_name,
        last_name,
        email,
        phone,
        address
    } = req.body;



    const sql = `
        UPDATE Customers
        SET
            first_name = ?,
            last_name = ?,
            email = ?,
            phone = ?,
            address = ?
        WHERE customer_id = ?
    `;



    db.query(
        sql,
        [
            first_name,
            last_name,
            email,
            phone,
            address,
            id
        ],
        (err, result) => {


            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error updating customer."
                });

            }



            res.json({
                message: "Customer updated successfully!"
            });


        }
    );

};









const deleteCustomer = (req, res) => {

    const id = req.params.id;


    const sql = `
        DELETE FROM Customers
        WHERE customer_id = ?
    `;


    db.query(
        sql,
        [id],
        (err, result) => {


            if (err) {

                if (err.code === "ER_ROW_IS_REFERENCED_2") {

                    return res.status(400).json({
                        message: "Cannot delete customer because they have existing sales records."
                    });

                }


                console.log(err);


                return res.status(500).json({
                    message: "Error deleting customer."
                });

            }



            res.json({
                message: "Customer deleted successfully!"
            });


        }
    );

};







module.exports = {

    createCustomer,
    getCustomers,
    updateCustomer,
    deleteCustomer

};