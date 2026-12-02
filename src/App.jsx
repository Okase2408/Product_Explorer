

import { useState } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";
import ProductFilters from "./components/ProductFilters";

function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");

    const categories = [
        "All",
        ...new Set(products.map((product) => product.category))
    ];

 let filteredProducts = [...products].filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sortBy === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    return (
        <div className="app">
            <header className="site-header">
                <div className="brand">
                    <span className="brand-icon">K</span>
                    <span>Kases</span>
                </div>

                <p>Discover products you'll love.</p>
            </header>

            <main className="main-content">
                <section className="welcome-section">
                    <div>
                        <p className="eyebrow">YOUR EVERYDAY FINDS</p>
                        <h1>Explore Products</h1>
                        <p className="welcome-description">
                            Find something useful, discover something new,
                            and browse our collection.
                        </p>
                    </div>

                    <div className="product-count">
                        <strong>{filteredProducts.length}</strong>
                        <span>
                            {filteredProducts.length === 1
                                ? " product found"
                                : " products found"}
                        </span>
                    </div>
                </section>

                <ProductFilters
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    category={category}
                    setCategory={setCategory}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    categories={categories}
                />

                {filteredProducts.length > 0 ? (
                    <section className="product-grid">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </section>
                ) : (
                    <section className="no-products">
                        <div className="empty-symbol">⌕</div>
                        <h2>No products found</h2>
                        <p>
                            Try a different search term or category.
                        </p>
                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setCategory("All");
                                setSortBy("featured");
                            }}
                        >
                            Clear Filters
                        </button>
                    </section>
                )}
            </main>

            <footer className="site-footer">
                <p>Kases · Built with React</p>
            </footer>
        </div>
    );
}

export default App;