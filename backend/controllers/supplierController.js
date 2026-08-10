const db = require("../config/db");



const addSupplier = (req, res) => {

    const {
        supplier_name,
        contact_name,
        email,
        phone,
        address,
        status
    } = req.body;



    if (!supplier_name) {

        return res.status(400).json({
            message: "Supplier name is required."
        });

    }




    const sql = `
        INSERT INTO Suppliers
        (supplier_name, contact_name, email, phone, address, status)
        VALUES (?, ?, ?, ?, ?, ?)
    `;



    db.query(
        sql,
        [
            supplier_name,
            contact_name,
            email || null,
            phone || null,
            address || null,
            status || "Active"
        ],
        (err, result) => {


            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error adding supplier."
                });

            }



            res.status(201).json({
                message: "Supplier added successfully!",
                supplier_id: result.insertId
            });


        }
    );


};








const getSuppliers = (req, res) => {


    const sql = `
        SELECT *
        FROM Suppliers
        ORDER BY supplier_name
    `;



    db.query(sql, (err, results) => {


        if (err) {

            console.log(err);

            return res.status(500).json({
                message: "Error loading suppliers."
            });

        }



        res.json(results);


    });


};









const updateSupplier = (req, res) => {


    const id = req.params.id;


    const {
        supplier_name,
        contact_name,
        email,
        phone,
        address,
        status
    } = req.body;



    const sql = `
        UPDATE Suppliers
        SET
            supplier_name = ?,
            contact_name = ?,
            email = ?,
            phone = ?,
            address = ?,
            status = ?
        WHERE supplier_id = ?
    `;




    db.query(
        sql,
        [
            supplier_name,
            contact_name,
            email,
            phone,
            address,
            status,
            id
        ],
        (err, result) => {


            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error updating supplier."
                });

            }



            res.json({
                message: "Supplier updated successfully!"
            });


        }
    );


};









const deleteSupplier = (req, res) => {


    const id = req.params.id;



    const sql = `
        DELETE FROM Suppliers
        WHERE supplier_id = ?
    `;



    db.query(
        sql,
        [id],
        (err, result) => {



            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error deleting supplier."
                });

            }



            res.json({
                message: "Supplier deleted successfully!"
            });


        }
    );


};







module.exports = {

    addSupplier,
    getSuppliers,
    updateSupplier,
    deleteSupplier

};