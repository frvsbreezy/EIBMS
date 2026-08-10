const express = require("express");
const router = express.Router();


const {
    createPurchase,
    getPurchases,
    addPurchaseItem,
    getPurchaseItems,
    receivePurchase
} = require("../controllers/purchaseController");



router.post("/", createPurchase);


router.get("/", getPurchases);


router.post("/purchase-items", addPurchaseItem);


router.get("/purchase-items/:purchase_id", getPurchaseItems);


router.post("/receive-purchase", receivePurchase);



module.exports = router;