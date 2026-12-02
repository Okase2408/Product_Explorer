
function ProductFilters({
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    sortBy,
    setSortBy,
    categories
}) {
    return (
        <section className="product-filters">
            <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search products"
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
            >
                {categories.map((item) => (
                    <option key={item} value={item}>
                        {item === "All" ? "All Categories" : item}
                    </option>
                ))}
            </select>

            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
            >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
            </select>
        </section>
    );
}

export default ProductFilters;