import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { getProducts, createProduct, updateProduct, deleteProduct } from "./api";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
  });
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch products!");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return toast.error("Please fill all required fields!");

    try {
      if (editId !== null) {
        await updateProduct(editId, form);
        toast.success("✅ Product updated successfully!");
        setEditId(null);
      } else {
        await createProduct(form);
        toast.success("🎉 Product added successfully!");
      }
      setForm({ name: "", description: "", price: "", quantity: "" });
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("❌ Operation failed!");
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: product.quantity,
    });
    setEditId(product.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (confirmed) {
      try {
        await deleteProduct(id);
        toast.success("🗑️ Product deleted!");
        fetchProducts();
      } catch (err) {
        console.error(err);
        toast.error("Delete failed!");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col items-center py-10 px-4">
      {/* Toast Container */}
      <Toaster position="top-center" toastOptions={{ duration: 2000 }} />

      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center tracking-wide">
          🛒 Product Management
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
          </div>

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none transition"
          ></textarea>

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none transition"
          />

          <button
            type="submit"
            className={`w-full py-3 rounded-lg font-semibold text-white shadow-md transition ${
              editId !== null
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {editId !== null ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>

      <div className="w-full max-w-5xl mt-10">
        {products.length === 0 ? (
          <p className="text-gray-600 text-center text-lg">No products added yet.</p>
        ) : (
          <div className="overflow-x-auto mt-6">
            <table className="w-full bg-white shadow-md rounded-2xl overflow-hidden">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Description</th>
                  <th className="p-3 text-left">Price</th>
                  <th className="p-3 text-left">Quantity</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t hover:bg-gray-100 transition">
                    <td className="p-3">{p.id}</td>
                    <td className="p-3 font-semibold">{p.name}</td>
                    <td className="p-3 text-gray-600">{p.description}</td>
                    <td className="p-3 text-green-600 font-medium">${p.price}</td>
                    <td className="p-3">{p.quantity}</td>
                    <td className="p-3 flex justify-center space-x-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm font-medium transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
