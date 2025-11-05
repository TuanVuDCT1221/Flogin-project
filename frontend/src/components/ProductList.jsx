import React, { useState, useEffect } from "react";
import api from "../services/api";
import ProductForm from "./ProductForm";
import "../styles/ProductList.css";
import { FaShoppingCart, FaEdit, FaTrashAlt } from "react-icons/fa";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Lấy danh sách sản phẩm từ API
    const fetchProducts = async () => {
        try {
            const res = await api.get("/products");
            console.log("📦 Dữ liệu từ API:", res.data);
            setProducts(res.data);
        } catch (e) {
            console.error("❌ Lỗi tải danh sách sản phẩm:", e);
            setError("Không thể tải danh sách sản phẩm!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Xoá sản phẩm
    const handleDelete = async (id) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter((p) => p.id !== id));
        } catch (e) {
            alert("Lỗi khi xoá sản phẩm!");
        }
    };

    // Chỉnh sửa
    const handleEdit = (product) => {
        setEditProduct(product);
        setShowForm(true);
    };

    // Thêm mới
    const handleAdd = () => {
        setEditProduct(null);
        setShowForm(true);
    };

    // Khi form lưu thành công
    const handleSaved = (savedProduct) => {
        if (editProduct) {
            setProducts(
                products.map((p) => (p.id === savedProduct.id ? savedProduct : p))
            );
        } else {
            setProducts([savedProduct, ...products]);
        }
        setShowForm(false);
    };

    if (loading) return <p>⏳ Đang tải dữ liệu...</p>;

    return (
        <div className="product-list">
            {/* ==== HEADER ==== */}
            <div className="product-header">
                <h2>🛍️ Danh sách sản phẩm</h2>
                <button className="add-btn" onClick={handleAdd}>
                    ➕ Thêm sản phẩm
                </button>
            </div>

            {/* THÔNG BÁO LỖI */}
            {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

            {/* FORM THÊM / SỬA */}
            {showForm && (
                <ProductForm
                    product={editProduct}
                    onClose={() => setShowForm(false)}
                    onSaved={handleSaved}
                />
            )}

            {/* ==== GRID ==== */}
            <div className="product-grid">
                {products.map((p) => (
                    <div className="product-card" key={p.id}>
                        <img
                            src={`http://localhost:8080/uploads/${p.imageUrl}`}
                            alt={p.name}
                            className="product-image"
                        />
                        <div className="product-details">
                            <h3>{p.name}</h3>
                            <p>{p.description}</p>
                            <p style={{ color: "#e53935", fontWeight: 600 }}>
                                💰 {p.price.toLocaleString()}₫
                            </p>

                            <div className="product-actions">
                                <button className="btn btn-edit" onClick={() => handleEdit(p)}>
                                    <FaEdit /> Sửa
                                </button>
                                <button
                                    className="btn btn-delete"
                                    onClick={() => handleDelete(p.id)}
                                >
                                    <FaTrashAlt /> Xoá
                                </button>
                            </div>

                            <button className="add-btn" style={{ width: "100%", marginTop: "0.8rem" }}>
                                <FaShoppingCart style={{ marginRight: "6px" }} />
                                Thêm vào giỏ
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
