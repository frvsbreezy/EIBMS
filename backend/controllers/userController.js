const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const registerUser = async (req, res) => {
    const { first_name, last_name, email, password, role } = req.body;

    if (!first_name || !last_name || !email || !password || !role) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO Users
            (first_name, last_name, email, password_hash, role)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [first_name, last_name, email, hashedPassword, role],
            (err, result) => {

                if (err) {
                    console.log(err);

                    return res.status(500).json({
                        message: "Error creating user."
                    });
                }

                res.status(201).json({
                    message: "User registered successfully!"
                });
            }
        );

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error."
        });
    }
};

const loginUser = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please enter email and password."
        });
    }

    const sql = "SELECT * FROM Users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Database error."
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const user = results[0];

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Incorrect password."
            });
        }

        const token = jwt.sign(
            {
                id: user.user_id,
                role: user.role
            },
            "EIBMS_SECRET_KEY",
            {
                expiresIn: "1h"
            }
        );

        res.json({
            message: "Login successful!",
            token: token,
            role: user.role
        });

    });
};

const resetPassword = async (req, res) => {

    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
        return res.status(400).json({
            message: "Email and new password are required."
        });
    }

    try {

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        const sql = `
            UPDATE Users
            SET password_hash = ?
            WHERE email = ?
        `;

        db.query(
            sql,
            [hashedPassword, email],
            (err, result) => {

                if (err) {
                    console.log(err);

                    return res.status(500).json({
                        message: "Error resetting password."
                    });
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({
                        message: "User not found."
                    });
                }

                res.json({
                    message: "Password reset successfully!"
                });

            }
        );

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error."
        });

    }
};

module.exports = {
    registerUser,
    loginUser,
    resetPassword
};