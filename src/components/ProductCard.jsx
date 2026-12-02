
function ProductCard({ product }) {
    return (
        <article className="product-card">
           <div className="product-image-container">
    <img
        src={product.image}
        alt={product.name}
        className="product-image"
        loading="lazy"
        onError={(e) => {
            e.currentTarget.src =
                "https://placehold.co/600x400?text=Image+Unavailable";
        }}
    />

    <span className="product-category">
        {product.category}
    </span>
</div>

            <div className="product-info">
                <div className="product-rating">
                    <span>★</span> {product.rating}
                </div>

                <h3>{product.name}</h3>

                <p className="product-description">
                    {product.description}
                </p>

                <div className="product-bottom">
                    <span className="product-price">
                        {new Intl.NumberFormat("en-NG", {
                            style: "currency",
                            currency: "NGN",
                            maximumFractionDigits: 0
                        }).format(product.price)}
                    </span>

                    <button
                        className="view-button"
                        onClick={() =>
                            alert(
                                `${product.name}\n\n${product.description}\n\nPrice: ${new Intl.NumberFormat("en-NG", {
                                    style: "currency",
                                    currency: "NGN",
                                    maximumFractionDigits: 0
                                }).format(product.price)}`
                            )
                        }
                    >
                        View Details
                    </button>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;