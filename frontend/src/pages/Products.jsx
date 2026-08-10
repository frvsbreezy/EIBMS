import { useEffect, useState } from "react";
import API from "../api";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(false);

  const [product, setProduct] = useState({
    category_id: "",
    product_name: "",
    sku: "",
    description: "",
    quantity: 0,
    reorder_level: 10,
    unit_price: 0
  });

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  const getProducts = () => {
    API.get("/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getCategories = () => {
    API.get("/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const addProduct = () => {
    API.post("/products", product)
      .then(() => {
        alert("Product added successfully");
        getProducts();
        clearForm();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const updateProduct = () => {
    API.put(`/products/${product.product_id}`, product)
      .then(() => {
        alert("Product updated successfully");
        getProducts();
        clearForm();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      API.delete(`/products/${id}`)
        .then(() => {
          alert("Product deleted successfully");
          getProducts();
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const editProduct = (item) => {
    setProduct(item);
    setEditing(true);
  };

  const adjustStock = (item) => {
    const adjustment = window.prompt(
      `Current stock: ${item.quantity}\n\nEnter adjustment amount.\nUse a positive number to add stock or a negative number to remove stock.`
    );

    if (adjustment === null) {
      return;
    }

    if (adjustment === "" || isNaN(adjustment)) {
      alert("Please enter a valid number.");
      return;
    }

    API.put(`/products/${item.product_id}/adjust-stock`, {
      adjustment: Number(adjustment)
    })
      .then(() => {
        alert("Stock adjusted successfully");
        getProducts();
      })
      .catch((error) => {
        console.log(error);
        alert(
          error.response?.data?.message ||
          "Error adjusting stock"
        );
      });
  };

  const clearForm = () => {
    setProduct({
      category_id: "",
      product_name: "",
      sku: "",
      description: "",
      quantity: 0,
      reorder_level: 10,
      unit_price: 0
    });

    setEditing(false);
  };

  return (
    <div>

      <h2 className="mb-4">
        Products
      </h2>

      <div className="card p-3 mb-4">

        <h4>
          {editing ? "Edit Product" : "Add Product"}
        </h4>

        <select
          className="form-control mb-2"
          name="category_id"
          value={product.category_id}
          onChange={handleChange}
        >
          <option value="">
            Select Category
          </option>

          {categories.map((category) => (
            <option
              key={category.category_id}
              value={category.category_id}
            >
              {category.category_name}
            </option>
          ))}
        </select>

        <input
          className="form-control mb-2"
          name="product_name"
          placeholder="Product Name"
          value={product.product_name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="sku"
          placeholder="SKU"
          value={product.sku}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="reorder_level"
          placeholder="Reorder Level"
          value={product.reorder_level}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="unit_price"
          placeholder="Price"
          value={product.unit_price}
          onChange={handleChange}
        />

        {editing ? (
          <button
            className="btn btn-success"
            onClick={updateProduct}
          >
            Update Product
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={addProduct}
          >
            Add Product
          </button>
        )}

      </div>

      <table className="table table-bordered table-striped">

        <thead className="table-dark">

          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Name</th>
            <th>SKU</th>
            <th>Quantity</th>
            <th>Reorder Level</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {products.map((item) => (

            <tr key={item.product_id}>

              <td>
                {item.product_id}
              </td>

              <td>
                {item.category_name}
              </td>

              <td>
                {item.product_name}
              </td>

              <td>
                {item.sku}
              </td>

              <td>
                {item.quantity}
              </td>

              <td>
                {item.reorder_level}
              </td>

              <td>
                ${item.unit_price}
              </td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editProduct(item)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => adjustStock(item)}
                >
                  Adjust Stock
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteProduct(item.product_id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Products;