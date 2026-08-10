import { useEffect, useState } from "react";
import API from "../api";


function Sales() {


    const [sales, setSales] = useState([]);

    const [customers, setCustomers] = useState([]);

    const [products, setProducts] = useState([]);



    const [sale, setSale] = useState({

        customer_id: "",
        sale_date: "",
        total_amount: "",
        discount: "",
        status: "Pending"

    });



    const [item, setItem] = useState({

        sale_id: "",
        product_id: "",
        quantity: "",
        unit_price: ""

    });







    useEffect(() => {

        loadSales();

        loadCustomers();

        loadProducts();

    }, []);








    const loadSales = () => {


        API.get("/sales")

        .then((res) => {

            setSales(res.data);

        })

        .catch((err) => {

            console.log(err);

        });


    };








    const loadCustomers = () => {


        API.get("/customers")

        .then((res) => {

            setCustomers(res.data);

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








    const handleSaleChange = (e) => {


        setSale({

            ...sale,

            [e.target.name]: e.target.value

        });


    };








    const handleItemChange = (e) => {


        setItem({

            ...item,

            [e.target.name]: e.target.value

        });


    };









    const createSale = () => {


        API.post("/sales", sale)

        .then((res) => {


            alert("Sale created successfully!");


            loadSales();



            setSale({

                customer_id: "",
                sale_date: "",
                total_amount: "",
                discount: "",
                status: "Pending"

            });


        })

        .catch((err) => {

            console.log(err);

        });


    };









    const addSaleItem = () => {


        API.post("/sales/items", item)

        .then((res) => {


            alert("Sale item added successfully!");



            setItem({

                sale_id: "",
                product_id: "",
                quantity: "",
                unit_price: ""

            });


        })

        .catch((err) => {

            console.log(err);

        });


    };









    const completeSale = (sale_id) => {


        API.put(`/sales/${sale_id}/complete`)

        .then((res) => {


            alert(res.data.message);


            loadSales();


            loadProducts();


        })

        .catch((err) => {


            if(err.response){

                alert(err.response.data.message);

            }


            console.log(err);


        });


    };









    return (

        <div>


            <h2 className="mb-4">
                Sales
            </h2>







            <div className="card p-3 mb-4">


                <h4>
                    Create Sale
                </h4>





                <select

                    className="form-control mb-2"

                    name="customer_id"

                    value={sale.customer_id}

                    onChange={handleSaleChange}

                >


                    <option value="">
                        Select Customer
                    </option>




                    {
                        customers.map((customer) => (

                            <option

                                key={customer.customer_id}

                                value={customer.customer_id}

                            >

                                {customer.first_name} {customer.last_name}

                            </option>

                        ))
                    }



                </select>







                <input

                    type="date"

                    className="form-control mb-2"

                    name="sale_date"

                    value={sale.sale_date}

                    onChange={handleSaleChange}

                />







                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Total Amount"

                    name="total_amount"

                    value={sale.total_amount}

                    onChange={handleSaleChange}

                />







                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Discount"

                    name="discount"

                    value={sale.discount}

                    onChange={handleSaleChange}

                />







                <button

                    className="btn btn-primary"

                    onClick={createSale}

                >

                    Create Sale

                </button>



            </div>









            <div className="card p-3 mb-4">


                <h4>
                    Add Sale Item
                </h4>






                <input

                    className="form-control mb-2"

                    placeholder="Sale ID"

                    name="sale_id"

                    value={item.sale_id}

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

                    placeholder="Unit Price"

                    name="unit_price"

                    value={item.unit_price}

                    onChange={handleItemChange}

                />







                <button

                    className="btn btn-success"

                    onClick={addSaleItem}

                >

                    Add Item

                </button>



            </div>









            <table className="table table-bordered table-striped">


                <thead className="table-dark">


                    <tr>

                        <th>ID</th>

                        <th>Customer</th>

                        <th>Date</th>

                        <th>Total</th>

                        <th>Status</th>

                        <th>Action</th>


                    </tr>


                </thead>







                <tbody>


                {

                    sales.map((sale) => (


                        <tr key={sale.sale_id}>


                            <td>
                                {sale.sale_id}
                            </td>



                            <td>
                                {sale.customer_name}
                            </td>



                            <td>
                                {sale.sale_date}
                            </td>



                            <td>
                                ${sale.total_amount}
                            </td>



                            <td>
                                {sale.status}
                            </td>



                            <td>


                                {

                                    sale.status !== "Completed" ?


                                    <button

                                        className="btn btn-success btn-sm"

                                        onClick={() => completeSale(sale.sale_id)}

                                    >

                                        Complete

                                    </button>


                                    :


                                    <span className="text-success">

                                        Completed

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


export default Sales;