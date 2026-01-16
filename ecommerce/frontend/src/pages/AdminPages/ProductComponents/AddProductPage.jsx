// ecommerce/frontend/src/pages/AdminPages/ProductComponents/AddProductPage.jsx
import { useState } from "react";
import "../../../../styles/pages/AdminPages/ProductComponents/AddProduct.css";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    productName: "",
    manufacturerName: "",
    identificationNo: "",
    productSummary: "",
    category: "computerAccessories",
    subCategory: "laptop",
    tags: [],
    basePrice: "",
    currency: "usd",
    discountPercentage: "",
    shipping: "vendor",
    stockStatus: "in-stock",
  });

  const [newTag, setNewTag] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // → Here you would normally send data to your API
  };

  return (
    <div className="add-product-page">
      {/* Header */}
      <div className="add-product-page__header">
        <h4 className="add-product-page__title">Add a product</h4>
        <div className="add-product-page__actions">
          <button className="btn btn-link btn-discard">Discard</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Add product
          </button>
        </div>
      </div>

      <div className="add-product-page__grid">
        {/* Left column - Main content */}
        <div className="add-product-page__main-column">
          {/* Basic information */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Basic information</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__form-grid">
                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Product name:</label>
                  <input
                    type="text"
                    className="add-product-page__input"
                    name="productName"
                    value={formData.productName}
                    onChange={handleChange}
                  />
                </div>

                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Brand Name:</label>
                  <input
                    type="text"
                    className="add-product-page__input"
                    name="manufacturerName"
                    value={formData.manufacturerName}
                    onChange={handleChange}
                  />
                </div>

           
              </div>
            </div>
          </div>

          {/* Add images */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Add images</div>
            <div className="add-product-page__card-body add-product-page__dropzone">
              <p className="add-product-page__dropzone-text">
                Drag your image here or
              </p>
              <button className="add-product-page__browse-btn">Browse</button>
              <input
                type="file"
                className="add-product-page__file-input"
                multiple
                accept="image/*"
              />
            </div>
          </div>

          {/* Details */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Details</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__form-group">
                <label className="add-product-page__label">Product description:</label>
                <textarea
                  className="add-product-page__textarea"
                  rows="6"
                  placeholder="Write a detailed description..."
                ></textarea>
              </div>

              <div className="add-product-page__form-grid">
                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Import Status:</label>
                  <select
                    className="add-product-page__select"
                    name="importStatus"
                    onChange={handleChange}
                  >
                    <option value="imported">Imported</option>
                    <option value="processing">Processing</option>
                    <option value="validating">Validating</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Country of Origin:</label>
                  <select
                    className="add-product-page__select"
                    name="originCountry"
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="China">China</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                  </select>
                </div>

                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Release Date:</label>
                  <input type="date" className="add-product-page__input" />
                </div>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Specifications</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__spec-item">
                <strong>Processor:</strong> 2.3GHz quad-core Intel Core i5
              </div>
              <div className="add-product-page__spec-item">
                <strong>Memory:</strong> 8GB of 2133MHz LPDDR3 onboard memory
              </div>
              <div className="add-product-page__spec-item">
                <strong>Brand name:</strong> Apple
              </div>

              <div className="add-product-page__spec-add">
                <input
                  type="text"
                  className="add-product-page__input"
                  placeholder="Label (e.g. Processor)"
                />
                <input
                  type="text"
                  className="add-product-page__input"
                  placeholder="Property (e.g. 2.3GHz quad-core)"
                />
                <button className="btn btn-outline-secondary">Add</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Sidebar */}
        <div className="add-product-page__sidebar-column">
          {/* Type */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Type</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__form-group">
                <label className="add-product-page__label">Select category:</label>
                <select
                  className="add-product-page__select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="computerAccessories">Computer & Accessories</option>
                  <option value="electronics">Electronics</option>
                </select>
              </div>
              <div className="add-product-page__form-group">
                <label className="add-product-page__label">Select sub-category:</label>
                <select
                  className="add-product-page__select"
                  name="subCategory"
                  value={formData.subCategory}
                  onChange={handleChange}
                >
                  <option value="laptop">Laptop</option>
                  <option value="smartphone">Smartphone</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Tags</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__tag-input-group">
                <input
                  type="text"
                  className="add-product-page__input"
                  placeholder="Add a keyword..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                />
                <button className="btn btn-outline-secondary" onClick={handleAddTag}>
                  Add
                </button>
              </div>

              <div className="add-product-page__tags-list">
                {formData.tags.map((tag, index) => (
                  <span key={index} className="add-product-page__tag">
                    {tag}
                    <button
                      type="button"
                      className="add-product-page__tag-remove"
                      onClick={() => removeTag(tag)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Pricing</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__form-grid">
                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Base Price:</label>
                  <input
                    type="number"
                    className="add-product-page__input"
                    name="basePrice"
                    value={formData.basePrice}
                    onChange={handleChange}
                  />
                </div>

                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Currency:</label>
                  <select
                    className="add-product-page__select"
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                  >
                    <option value="usd">USD</option>
                    <option value="eur">EUR</option>
                  </select>
                </div>

                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Discount in percentage:</label>
                  <input
                    type="number"
                    className="add-product-page__input"
                    name="discountPercentage"
                    value={formData.discountPercentage}
                    onChange={handleChange}
                  />
                </div>

                <div className="add-product-page__form-group">
                  <label className="add-product-page__label">Final price:</label>
                  <div className="add-product-page__final-price">
                    {formData.basePrice && formData.discountPercentage
                      ? (
                          formData.basePrice *
                          (1 - formData.discountPercentage / 100)
                        ).toFixed(2)
                      : "—"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Shipping</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__radio-group">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    id="vendor"
                    value="vendor"
                    checked={formData.shipping === "vendor"}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="vendor">
                    Delivered by vendor (you)
                  </label>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    id="falcon"
                    value="falcon"
                    checked={formData.shipping === "falcon"}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="falcon">
                    Delivered by FALCON
                    <span className="add-product-page__recommended">Recommended</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Stock Status */}
          <div className="add-product-page__card">
            <div className="add-product-page__card-header">Stock status</div>
            <div className="add-product-page__card-body">
              <div className="add-product-page__radio-group">
                {["in-stock", "unavailable", "to-be-announced"].map((status) => (
                  <div className="form-check" key={status}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="stockStatus"
                      id={status}
                      value={status}
                      checked={formData.stockStatus === status}
                      onChange={handleChange}
                    />
                    <label
                      className="form-check-label text-capitalize"
                      htmlFor={status}
                    >
                      {status.replace("-", " ")}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="add-product-page__final-bar">
        <h5 className="add-product-page__final-title">You're almost done!</h5>
        <div className="add-product-page__actions">
          <button className="btn btn-link btn-discard">Discard</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Add product
          </button>
        </div>
      </div>
    </div>
  );
}