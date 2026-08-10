import { useEffect, useState } from "react";
import API from "../api";


function Purchases() {


    const [purchases, setPurchases] = useState([]);

    const [suppliers, setSuppliers] = useState([]);

    const [products, setProducts] = useState([]);



    const [purchase, setPurchase] = useState({

        supplier_id: "",
        purchase_date: "",
        total_amount: "",
        status: "Pending"

    });




    const [item, setItem] = useState({

        purchase_id: "",
        product_id: "",
        quantity: "",
        unit_cost: ""

    });






    useEffect(() => {

        loadPurchases();

        loadSuppliers();

        loadProducts();

    }, []);







    const loadPurchases = () => {


        API.get("/purchases")

        .then((res) => {

            setPurchases(res.data);

        })

        .catch((err) => {

            console.log(err);

        });


    };








    const loadSuppliers = () => {


        API.get("/suppliers")

        .then((res) => {

            setSuppliers(res.data);

        })

        .catch((err) => {

            console.log(err);

        });


    };








    const loadProducts = () => {


        API.get("/products")

        .then((res) => {

            setProducts(res.data);

        })

        .catch((err) => {

            console.log(err);

        });


    };








    const handlePurchaseChange = (e) => {


        setPurchase({

            ...purchase,

            [e.target.name]: e.target.value

        });


    };








    const handleItemChange = (e) => {


        setItem({

            ...item,

            [e.target.name]: e.target.value

        });


    };








    const createPurchase = () => {


        API.post("/purchases", purchase)

        .then((res) => {


            alert("Purchase created successfully!");


            loadPurchases();



            setPurchase({

                supplier_id: "",
                purchase_date: "",
                total_amount: "",
                status: "Pending"

            });


        })

        .catch((err) => {

            console.log(err);

        });


    };









    const addPurchaseItem = () => {


        API.post("/purchases/purchase-items", item)

        .then(() => {


            alert("Purchase item added successfully!");



            setItem({

                purchase_id: "",
                product_id: "",
                quantity: "",
                unit_cost: ""

            });


        })

        .catch((err) => {

            console.log(err);

        });


    };









    const receivePurchase = (purchase_id) => {


        API.post("/purchases/receive-purchase", {

            purchase_id

        })

        .then((res) => {


            alert(res.data.message);


            loadPurchases();


        })

        .catch((err) => {


            if(err.response) {

                alert(err.response.data.message);

            }

            else {

                console.log(err);

            }


        });


    };









    return (

        <div>


            <h2 className="mb-4">
                Purchases
            </h2>






            <div className="card p-3 mb-4">


                <h4>
                    Create Purchase
                </h4>




                <select

                    className="form-control mb-2"

                    name="supplier_id"

                    value={purchase.supplier_id}

                    onChange={handlePurchaseChange}

                >


                    <option value="">
                        Select Supplier
                    </option>



                    {
                        suppliers.map((supplier) => (

                            <option

                                key={supplier.supplier_id}

                                value={supplier.supplier_id}

                            >

                                {supplier.supplier_name}

                            </option>

                        ))
                    }


                </select>






                <input

                    type="date"

                    className="form-control mb-2"

                    name="purchase_date"

                    value={purchase.purchase_date}

                    onChange={handlePurchaseChange}

                />






                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Total Amount"

                    name="total_amount"

                    value={purchase.total_amount}

                    onChange={handlePurchaseChange}

                />






                <button

                    className="btn btn-primary"

                    onClick={createPurchase}

                >

                    Create Purchase

                </button>



            </div>









            <div className="card p-3 mb-4">


                <h4>
                    Add Purchase Item
                </h4>





                <input

                    className="form-control mb-2"

                    placeholder="Purchase ID"

                    name="purchase_id"

                    value={item.purchase_id}

                    onChange={handleItemChange}

                />






                <select

                    className="form-control mb-2"

                    name="product_id"

                    value={item.product_id}

                    onChange={handleItemChange}

                >


                    <option value="">
                        Select Product
                    </option>



                    {
                        products.map((product) => (

                            <option

                                key={product.product_id}

                                value={product.product_id}

                            >

                                {product.product_name}

                            </option>

                        ))
                    }


                </select>






                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Quantity"

                    name="quantity"

                    value={item.quantity}

                    onChange={handleItemChange}

                />






                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Unit Cost"

                    name="unit_cost"

                    value={item.unit_cost}

                    onChange={handleItemChange}

                />






                <button

                    className="btn btn-success"

                    onClick={addPurchaseItem}

                >

                    Add Item

                </button>



            </div>









            <table className="table table-bordered table-striped">


                <thead className="table-dark">


                    <tr>

                        <th>ID</th>

                        <th>Supplier</th>

                        <th>Date</th>

                        <th>Total</th>

                        <th>Status</th>

                        <th>Action</th>


                    </tr>


                </thead>






                <tbody>


                {


                    purchases.map((item) => (


                        <tr key={item.purchase_id}>


                            <td>
                                {item.purchase_id}
                            </td>


                            <td>
                                {item.supplier_name}
                            </td>


                            <td>
                                {item.purchase_date}
                            </td>


                            <td>
                                ${item.total_amount}
                            </td>


                            <td>
                                {item.status}
                            </td>


                            <td>


                                {

                                    item.status === "Pending" ?


                                    <button

                                        className="btn btn-success btn-sm"

                                        onClick={() => receivePurchase(item.purchase_id)}

                                    >

                                        Receive

                                    </button>


                                    :


                                    <span className="text-success">

                                        Received

                                    </span>

                                }


                            </td>


                        </tr>


                    ))

                }


                </tbody>



            </table>



        </div>

    );


}


export default Purchases;