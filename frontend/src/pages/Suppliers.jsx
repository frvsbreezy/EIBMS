import { useEffect, useState } from "react";
import API from "../api";


function Suppliers() {


    const [suppliers, setSuppliers] = useState([]);

    const [editing, setEditing] = useState(false);



    const [supplier, setSupplier] = useState({

        supplier_name: "",
        contact_name: "",
        email: "",
        phone: "",
        address: "",
        status: "Active"

    });






    useEffect(() => {

        getSuppliers();

    }, []);






    const getSuppliers = () => {


        API.get("/suppliers")

        .then((response) => {

            setSuppliers(response.data);

        })

        .catch((error) => {

            console.log(error);

        });


    };







    const handleChange = (e) => {


        setSupplier({

            ...supplier,

            [e.target.name]: e.target.value

        });


    };







    const addSupplier = () => {


        API.post("/suppliers", supplier)

        .then(() => {


            alert("Supplier added successfully");


            getSuppliers();


            clearForm();


        })

        .catch((error) => {

            console.log(error);

        });


    };








    const updateSupplier = () => {


        API.put(`/suppliers/${supplier.supplier_id}`, supplier)

        .then(() => {


            alert("Supplier updated successfully");


            getSuppliers();


            clearForm();


        })

        .catch((error) => {

            console.log(error);

        });


    };








    const deleteSupplier = (id) => {


        if(window.confirm("Are you sure you want to delete this supplier?")) {


            API.delete(`/suppliers/${id}`)

            .then((response) => {


                alert(response.data.message);


                getSuppliers();


            })

            .catch((error) => {


                console.log(error);


            });


        }


    };








    const editSupplier = (item) => {


        setSupplier(item);

        setEditing(true);


    };








    const clearForm = () => {


        setSupplier({

            supplier_name: "",
            contact_name: "",
            email: "",
            phone: "",
            address: "",
            status: "Active"

        });


        setEditing(false);


    };









    return (

        <div>


            <h2 className="mb-4">
                Suppliers
            </h2>







            <div className="card p-3 mb-4">


                <h4>
                    {editing ? "Edit Supplier" : "Add Supplier"}
                </h4>






                <input

                    className="form-control mb-2"

                    name="supplier_name"

                    placeholder="Supplier Name"

                    value={supplier.supplier_name}

                    onChange={handleChange}

                />






                <input

                    className="form-control mb-2"

                    name="contact_name"

                    placeholder="Contact Name"

                    value={supplier.contact_name}

                    onChange={handleChange}

                />






                <input

                    className="form-control mb-2"

                    name="email"

                    placeholder="Email"

                    value={supplier.email}

                    onChange={handleChange}

                />






                <input

                    className="form-control mb-2"

                    name="phone"

                    placeholder="Phone"

                    value={supplier.phone}

                    onChange={handleChange}

                />






                <input

                    className="form-control mb-2"

                    name="address"

                    placeholder="Address"

                    value={supplier.address}

                    onChange={handleChange}

                />






                <select

                    className="form-control mb-2"

                    name="status"

                    value={supplier.status}

                    onChange={handleChange}

                >

                    <option value="Active">
                        Active
                    </option>


                    <option value="Inactive">
                        Inactive
                    </option>


                </select>








                {

                    editing ?

                    <button

                        className="btn btn-success"

                        onClick={updateSupplier}

                    >

                        Update Supplier

                    </button>


                    :


                    <button

                        className="btn btn-primary"

                        onClick={addSupplier}

                    >

                        Add Supplier

                    </button>


                }





            </div>









            <table className="table table-bordered table-striped">


                <thead className="table-dark">


                    <tr>

                        <th>ID</th>

                        <th>Supplier Name</th>

                        <th>Contact</th>

                        <th>Email</th>

                        <th>Phone</th>

                        <th>Address</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>


                </thead>








                <tbody>


                {


                    suppliers.map((item) => (


                        <tr key={item.supplier_id}>


                            <td>
                                {item.supplier_id}
                            </td>


                            <td>
                                {item.supplier_name}
                            </td>


                            <td>
                                {item.contact_name}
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
                                {item.status}
                            </td>




                            <td>


                                <button

                                    className="btn btn-warning btn-sm me-2"

                                    onClick={() => editSupplier(item)}

                                >

                                    Edit

                                </button>





                                <button

                                    className="btn btn-danger btn-sm"

                                    onClick={() => deleteSupplier(item.supplier_id)}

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


export default Suppliers;