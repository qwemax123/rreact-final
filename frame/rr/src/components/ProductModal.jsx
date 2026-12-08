import "./ProductModal.css";

function ProductModal({ product, onClose }) {
    if (!product) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                >
                    х
                </button>

                <img
                    src={product.img}
                    alt={product.name}
                    className="modal-img"
                />

                <h2>{product.name}</h2>
                <p className="modal-price">{product.price}</p>

                <h3>Пищевая ценность на порцию</h3>

                <div className="nutrition">
                    <div>
                        <strong>{product.nutrition.calories}</strong>
                        <span>ККАЛ</span>
                    </div>

                    <div>
                        <strong>{product.nutrition.proteins}</strong>
                        <span>БЕЛКИ</span>
                    </div>

                    <div>
                        <strong>{product.nutrition.fats}</strong>
                        <span>ЖИРЫ</span>
                    </div>

                    <div>
                        <strong>{product.nutrition.carbs}</strong>
                        <span>УГЛЕВОДЫ</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductModal;
