

function ProductCard({ product, onClick }) {
    return (
        <article
            className="crd"
            onClick={() => onClick(product)}
        >
            <img
                src={product.img}
                alt={product.name}
            />

            <h3>{product.name}</h3>
            <span>{product.price}</span>

            <p>Подробнее →</p>
        </article>
    );
}

export default ProductCard;
