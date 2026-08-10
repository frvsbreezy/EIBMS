const express = require("express");
const router = express.Router();


const {
    createSale,
    getSales,
    addSaleItem,
    completeSale
} = require("../controllers/saleController");



router.post("/", createSale);


router.get("/", getSales);


router.post("/items", addSaleItem);


router.put("/:id/complete", completeSale);



module.exports = router;