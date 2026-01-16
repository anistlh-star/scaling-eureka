import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../../../styles/pages/AdminPages/ProductComponents/SingleProductPage.css";
import API from "../../../../api";

export default function SingleProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  useEffect(() => {
    API.get(`/products/all/product/${id}`)
      .then((res) => {
        const prod = res.data.product || res.data;
        setProduct(prod);
      })
      .catch(() => console.error("Failed to load product"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading...
      </div>
    );

  if (!product) return <div className="not-found">Product not found</div>;

  const mainImage = product.images[mainImageIndex] || "https://placehold.co/600x600?text=No+Image";

  return (
    <div className="single-product">
      <div className="product-grid">
        {/* Left: Images */}
        <div className="product-images">
          <div className="image-badge">
            {product.onSale && (
              <span className="sale-badge">
                {product.discountPercentage
                  ? `-${product.discountPercentage}%`
                  : "Sale"}
              </span>
            )}
            {product.featured && <span className="featured-badge">Featured</span>}
          </div>

          <div className="main-image">
            <img
              src={mainImage}
              alt={product.name}
              onError={(e) =>
                (e.target.src = "https://placehold.co/600x600?text=No+Image")
              }
            />
          </div>

          {product.images.length > 1 && (
            <div className="thumbnails">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${product.name}-${i}`}
                  className={i === mainImageIndex ? "active" : ""}
                  onClick={() => setMainImageIndex(i)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div className="product-info">
          {/* Highlights */}
          <div className="highlights">
            <span>Brand: {product.brand || "Unknown"}</span>
            <span>Stock: {product.stock > 0 ? "In Stock" : "Out of Stock"}</span>
            <span>Reviews: {product.reviews}</span>
            <span>Rating: {"⭐".repeat(Math.round(product.rating))}</span>
          </div>

          {/* Name */}
          <h1>{product.name}</h1>

          {/* Price */}
          <div className="price">
            ${product.salePrice || product.price}
            {product.salePrice && (
              <span className="old-price">${product.price}</span>
            )}
          </div>

          {/* Actions */}
          <div className="actions">
            <button className="add-to-cart">Add to Cart</button>
            <button className="buy-now">Buy Now</button>
            <button className="wishlist">Add to Wishlist</button>
          </div>

          {/* Description */}
          <p className="description">{product.description}</p>

          {/* Specifications */}
          <table className="specs">
            <tbody>
              <tr>
                <th>Brand</th>
                <td>{product.brand || "Unknown"}</td>
              </tr>
              <tr>
                <th>Stock</th>
                <td>{product.stock}</td>
              </tr>
              <tr>
                <th>Reviews</th>
                <td>{product.reviews}</td>
              </tr>
              <tr>
                <th>Rating</th>
                <td>{product.rating}</td>
              </tr>
              <tr>
                <th>Category</th>
                <td>{product.category?.name || "Unknown"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
