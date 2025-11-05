import React, { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/ProductForm.css";

/**
 * Form thêm/sửa sản phẩm
 * Có props:
 * - product: sản phẩm đang sửa (null = thêm mới)
 * - onSaved: callback khi lưu thành công
 * - onCancel: callback hủy bỏ
 */
export default function ProductForm({ product, onSaved, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) setForm(product);
  }, [product]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = product
        ? await api.put(`/products/${product.id}`, form)
        : await api.post("/products", form);
      onSaved(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi lưu sản phẩm");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="product-form">
      <form className="form-inline" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Tên sản phẩm"
          value={form.name}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Mô tả sản phẩm"
          value={form.description}
          onChange={handleChange}
          rows={3}
        />
        <input
          name="price"
          placeholder="Giá (VND)"
          value={form.price}
          onChange={handleChange}
          type="number"
          min="0"
        />
        <input
          name="imageUrl"
          placeholder="Link hình ảnh"
          value={form.imageUrl}
          onChange={handleChange}
        />
        <div className="btn-row">
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? "Đang lưu..." : product ? "Cập nhật" : "Thêm mới"}
          </button>
          <button type="button" className="btn" onClick={onCancel}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
