import { useEffect, useMemo, useState } from 'react';
import './style.css';

const API_URL = 'https://fakestoreapi.com/products';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Unable to load products from API');
        const data = await response.json();
        setProducts(data);
        setCategories(['All', ...Array.from(new Set(data.map((item) => item.category)))]);
        setSelectedProduct(data[0] || null);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const productList = useMemo(
    () =>
      products.filter(
        (product) =>
          (selectedCategory === 'All' || product.category === selectedCategory) &&
          (`${product.title} ${product.description}`.toLowerCase().includes(searchTerm.toLowerCase()))
      ),
    [products, searchTerm, selectedCategory]
  );

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="brand-row">
          <div className="logo-badge"> </div>
          <div>
            <h1>E Commerce Website </h1>
            <p>Browse real product data from Fake Store API.</p>
          </div>
        </div>

        <div className="controls-row">
          <label className="search-field">
            <span>Search</span>
            <input
              type="search"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label className="select-field">
            <span>Category</span>
            <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main className="main-grid">
        <section className="product-list">
          <div className="section-header">
            <h2>Products</h2>
            <p>{productList.length} items available</p>
          </div>

          {loading ? (
            <div className="status-message">Loading products...</div>
          ) : error ? (
            <div className="status-message error">{error}</div>
          ) : productList.length === 0 ? (
            <div className="status-message">No products match your search or filter.</div>
          ) : (
            <div className="product-grid">
              {productList.map((product) => (
                <article
                  key={product.id}
                  className={`product-card ${selectedProduct?.id === product.id ? 'selected' : ''}`}
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="card-image">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="card-copy">
                    <h3>{product.title}</h3>
                    <p className="price">${product.price.toFixed(2)}</p>
                    <p className="category-tag">{product.category}</p>
                    <button type="button">View details</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="details-panel">
          <div className="section-header">
            <h2>Product Details</h2>
          </div>

          {selectedProduct ? (
            <div className="detail-card">
              <div className="detail-image-wrap">
                <img src={selectedProduct.image} alt={selectedProduct.title} />
              </div>
              <div className="detail-copy">
                <h3>{selectedProduct.title}</h3>
                <p className="detail-price">${selectedProduct.price.toFixed(2)}</p>
                <p className="detail-category">
                  <strong>Category:</strong> {selectedProduct.category}
                </p>
                <p className="detail-description">{selectedProduct.description}</p>
                <p className="detail-rating">
                  <strong>Rating:</strong> {selectedProduct.rating?.rate ?? 'N/A'} / 5 ({selectedProduct.rating?.count ?? 0}{' '}
                  reviews)
                </p>
              </div>
            </div>
          ) : (
            <p className="status-message">Select a product to view full details.</p>
          )}
        </aside>
      </main>

      <footer className="footer-bar">Built with Fake Store API • Search + category filter • Image previews included</footer>
    </div>
  );
}

export default App;
