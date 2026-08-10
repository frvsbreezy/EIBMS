import { useEffect, useState } from "react";
import API from "../api";


function Reports() {


    const [sales, setSales] = useState(null);

    const [inventory, setInventory] = useState(null);

    const [topProducts, setTopProducts] = useState([]);





    useEffect(() => {

        loadReports();

    }, []);





    const loadReports = () => {


        API.get("/reports/sales")
            .then((res) => {

                setSales(res.data);

            })
            .catch((err) => {

                console.log(err);

            });




        API.get("/reports/inventory")
            .then((res) => {

                setInventory(res.data);

            })
            .catch((err) => {

                console.log(err);

            });




        API.get("/reports/top-products")
            .then((res) => {

                setTopProducts(res.data);

            })
            .catch((err) => {

                console.log(err);

            });


    };






    if (!sales || !inventory) {

        return <h2>Loading Reports...</h2>;

    }






    return (

        <div>


            <h2 className="mb-4">
                Reports
            </h2>





            <div className="row">


                <div className="col-md-4 mb-3">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>
                                Completed Sales
                            </h5>

                            <h2>
                                {sales.totalSales}
                            </h2>

                        </div>

                    </div>

                </div>






                <div className="col-md-4 mb-3">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>
                                Total Revenue
                            </h5>

                            <h2>
                                ${sales.totalRevenue}
                            </h2>

                        </div>

                    </div>

                </div>







                <div className="col-md-4 mb-3">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>
                                Inventory Value
                            </h5>

                            <h2>
                                ${inventory.inventoryValue}
                            </h2>

                        </div>

                    </div>

                </div>



            </div>








            <div className="card mt-4">

                <div className="card-body">


                    <h4>
                        Inventory Report
                    </h4>


                    <p>
                        Total Products: {inventory.totalProducts}
                    </p>


                    <p>
                        Low Stock Products: {inventory.lowStockProducts}
                    </p>


                </div>


            </div>









            <div className="card mt-4">


                <div className="card-body">


                    <h4>
                        Top Products
                    </h4>


                    <table className="table table-bordered">


                        <thead className="table-dark">

                            <tr>

                                <th>
                                    Product
                                </th>

                                <th>
                                    Quantity Sold
                                </th>

                            </tr>


                        </thead>



                        <tbody>


                            {
                                topProducts.map((product, index) => (

                                    <tr key={index}>

                                        <td>
                                            {product.product_name}
                                        </td>

                                        <td>
                                            {product.quantity_sold}
                                        </td>

                                    </tr>

                                ))
                            }


                        </tbody>



                    </table>


                </div>


            </div>





        </div>

    );


}


export default Reports;