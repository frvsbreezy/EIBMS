import { useEffect, useState } from "react";
import API from "../api";


function Customers() {


    const [customers, setCustomers] = useState([]);

    const [editing, setEditing] = useState(false);



    const [customer, setCustomer] = useState({

        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        address: ""

    });




    useEffect(() => {

        getCustomers();

    }, []);





    const getCustomers = () => {


        API.get("/customers")

        .then((response) => {

            setCustomers(response.data);

        })

        .catch((error) => {

            console.log(error);

        });


    };







    const handleChange = (e) => {


        setCustomer({

            ...customer,

            [e.target.name]: e.target.value

        });


    };







    const addCustomer = () => {


        API.post("/customers", customer)

        .then(() => {


            alert("Customer added successfully");


            getCustomers();


            clearForm();


        })

        .catch((error) => {

            console.log(error);

        });


    };








    const updateCustomer = () => {


        API.put(`/customers/${customer.customer_id}`, customer)

        .then(() => {


            alert("Customer updated successfully");


            getCustomers();


            clearForm();


        })

        .catch((error) => {

            console.log(error);

        });


    };








    const deleteCustomer = (id) => {


        if(window.confirm("Are you sure you want to delete this customer?")) {


            API.delete(`/customers/${id}`)

            .then((response) => {


                alert(response.data.message);


                getCustomers();


            })

            .catch((error) => {


                if(error.response) {

                    alert(error.response.data.message);

                }

                else {

                    console.log(error);

                }


            });


        }


    };








    const editCustomer = (item) => {


        setCustomer(item);

        setEditing(true);


    };








    const clearForm = () => {


        setCustomer({

            first_name: "",
            last_name: "",
            email: "",
            phone: "",
            address: ""

        });


        setEditing(false);


    };








    return (

        <div>


            <h2 className="mb-4">
                Customers
            </h2>






            <div className="card p-3 mb-4">


                <h4>
                    {editing ? "Edit Customer" : "Add Customer"}
                </h4>





                <input

                    className="form-control mb-2"

                    name="first_name"

                    placeholder="First Name"

                    value={customer.first_name}

                    onChange={handleChange}

                />





                <input

                    className="form-control mb-2"

                    name="last_name"

                    placeholder="Last Name"

                    value={customer.last_name}

                    onChange={handleChange}

                />





                <input

                    className="form-control mb-2"

                    name="email"

                    placeholder="Email"

                    value={customer.email}

                    onChange={handleChange}

                />





                <input

                    className="form-control mb-2"

                    name="phone"

                    placeholder="Phone"

                    value={customer.phone}

                    onChange={handleChange}

                />





                <input

                    className="form-control mb-2"

                    name="address"

                    placeholder="Address"

                    value={customer.address}

                    onChange={handleChange}

                />







                {

                    editing ?

                    <button

                        className="btn btn-success"

                        onClick={updateCustomer}

                    >

                        Update Customer

                    </button>


                    :


                    <button

                        className="btn btn-primary"

                        onClick={addCustomer}

                    >

                        Add Customer

                    </button>


                }



            </div>









            <table className="table table-bordered table-striped">


                <thead className="table-dark">


                    <tr>

                        <th>ID</th>

                        <th>First Name</th>

                        <th>Last Name</th>

                        <th>Email</th>

                        <th>Phone</th>

                        <th>Address</th>

                        <th>Actions</th>


                    </tr>


                </thead>






                <tbody>


                {


                    customers.map((item) => (


                        <tr key={item.customer_id}>


                            <td>
                                {item.customer_id}
                            </td>


                            <td>
                                {item.first_name}
                            </td>


                            <td>
                                {item.last_name}
                            </td>


                            <td>
                                {item.email}
                            </td>


                            <td>
                                {item.phone}
                            </td>


                            <td>
                                {item.address}
                            </td>





                            <td>


                                <button

                                    className="btn btn-warning btn-sm me-2"

                                    onClick={() => editCustomer(item)}

                                >

                                    Edit

                                </button>





                                <button

                                    className="btn btn-danger btn-sm"

                                    onClick={() => deleteCustomer(item.customer_id)}

                                >

                                    Delete

                                </button>



                            </td>


                        </tr>


                    ))

                }


                </tbody>



            </table>



        </div>


    );


}


export default Customers;
