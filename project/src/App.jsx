
import React, { useState, useEffect } from "react";

function App() {

  // Store all products
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  // Input states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  // Store ID of product being edited
  const [editId, setEditId] = useState(null);

  // Save products to Local Storage
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);


  // ADD AND UPDATE PRODUCT
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !price || !description.trim() || !image.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (Number(price) <= 0) {
      alert("Enter a valid price");
      return;
    }

    if (editId !== null) {

      // Update existing product
      const updatedProducts = products.map((item) => {
        if (item.id === editId) {
          return {
            ...item,
            name: name,
            price: price,
            description: description,
            image: image
          };
        }

        return item;
      });

      setProducts(updatedProducts);
      setEditId(null);

    } else {

      // Create new product object
      const newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        description: description,
        image: image
      };

      setProducts([...products, newProduct]);
    }

    // Clear input fields
    setName("");
    setPrice("");
    setDescription("");
    setImage("");
  }


  // DELETE PRODUCT
  function handleDelete(id) {

    const updatedProducts = products.filter((item) => {
      return item.id !== id;
    });

    setProducts(updatedProducts);

    // If deleted product was being edited, clear form
    if (editId === id) {
      handleCancel();
    }
  }


  // EDIT PRODUCT
  function handleEdit(item) {

    setName(item.name);
    setPrice(item.price);
    setDescription(item.description);
    setImage(item.image);

    setEditId(item.id);
  }


  // CANCEL EDIT
  function handleCancel() {

    setName("");
    setPrice("");
    setDescription("");
    setImage("");
    setEditId(null);
  }


  return (

    <div style={{
      maxWidth: "1100px",
      margin: "30px auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>

      <h1 style={{ textAlign: "center" }}>
        E-Commerce Seller Dashboard
      </h1>

      {/* PRODUCT FORM */}

      <h2>{editId !== null ? "Edit Product" : "Add New Product"}</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
        />

        <textarea
          placeholder="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Product Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={inputStyle}
        />

        <br />

        <button type="submit" style={addButtonStyle}>
          {editId !== null ? "Update Product" : "Add Product"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={handleCancel}
            style={cancelButtonStyle}
          >
            Cancel
          </button>
        )}

      </form>


      <hr style={{ margin: "30px 0" }} />


      {/* PRODUCT TABLE */}

      <h2>All Products ({products.length})</h2>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "center"
      }}>

        <thead>
          <tr style={{ background: "#eeeeee" }}>
            <th style={cellStyle}>Image</th>
            <th style={cellStyle}>Name</th>
            <th style={cellStyle}>Price</th>
            <th style={cellStyle}>Description</th>
            <th style={cellStyle}>Action</th>
          </tr>
        </thead>

        <tbody>

          {products.length === 0 ? (

            <tr>
              <td colSpan="5" style={cellStyle}>
                No products available. Add a product!
              </td>
            </tr>

          ) : (

            products.map((item) => (

              <tr key={item.id}>

                <td style={cellStyle}>
                  <img
                    src={item.image}
                    alt={item.name}
                    width="65"
                    height="65"
                    style={{ objectFit: "cover" }}
                  />
                </td>

                <td style={cellStyle}>{item.name}</td>

                <td style={cellStyle}>₹{item.price}</td>

                <td style={cellStyle}>{item.description}</td>

                <td style={cellStyle}>

                  <button
                    onClick={() => handleEdit(item)}
                    style={editButtonStyle}
                  >
                    E
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    style={deleteButtonStyle}
                  >
                    D
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}


// STYLES

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

const cellStyle = {
  border: "1px solid #ccc",
  padding: "12px"
};

const addButtonStyle = {
  padding: "10px 20px",
  background: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const editButtonStyle = {
  padding: "8px 14px",
  background: "orange",
  border: "none",
  margin: "3px",
  cursor: "pointer"
};

const deleteButtonStyle = {
  padding: "8px 14px",
  background: "red",
  color: "white",
  border: "none",
  margin: "3px",
  cursor: "pointer"
};

const cancelButtonStyle = {
  padding: "10px 20px",
  marginLeft: "10px",
  cursor: "pointer"
};

export default App;
