const express = require("express");
const router = express.Router();


const {
    getDashboard,
    getSalesReport,
    getInventoryReport,
    getTopProducts
} = require("../controllers/reportController");



router.get("/dashboard", getDashboard);


router.get("/sales", getSalesReport);


router.get("/inventory", getInventoryReport);


router.get("/top-products", getTopProducts);



module.exports = router;