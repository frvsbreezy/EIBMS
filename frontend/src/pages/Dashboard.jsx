import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {

    const [data, setData] = useState(null);

    useEffect(() => {

        API.get("/reports/dashboard")
            .then((response) => {

                setData(response.data);

            })
            .catch((err) => {

                console.log(err);

            });

    }, []);

    if (!data) {

        return <h2>Loading Dashboard...</h2>;

    }

    return (

        <div>

            <h2 className="mb-4">
                Dashboard
            </h2>

            <div className="row">

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Products</h5>
                            <h2>{data.totalProducts}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Customers</h5>
                            <h2>{data.totalCustomers}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Suppliers</h5>
                            <h2>{data.totalSuppliers}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Sales</h5>
                            <h2>{data.totalSales}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Purchases</h5>
                            <h2>{data.totalPurchases}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Low Stock</h5>
                            <h2>{data.lowStockProducts}</h2>
                        </div>
                    </div>
                </div>

            </div>

        </div>

    );

}

export default Dashboard;