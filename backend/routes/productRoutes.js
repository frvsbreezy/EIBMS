const express = require("express");
const router = express.Router();

const {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    adjustStock
} = require("../controllers/productController");

router.get("/", getProducts);

router.post("/", createProduct);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

router.put("/:id/adjust-stock", adjustStock);

module.exports = router;