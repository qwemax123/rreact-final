import { useState } from 'react';

import popular1 from '../assets/home/popular-1.jpg';
import popular2 from '../assets/home/popular-2.jpg';
import popular3 from '../assets/home/popular-3.jpg';
import popular4 from '../assets/home/popular-4.jpg';

import drink1 from '../assets/services/1.jpg';
import drink2 from '../assets/services/2.jpg';
import drink3 from '../assets/services/3.jpg';

import fri1 from '../assets/services/4.jpg';
import fri2 from '../assets/services/5.jpg';
import fri3 from '../assets/services/6.jpg';

import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

import "./Services.css";

function Services() {
    const [search, setSearch] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const products = [
        {
            id: 1,
            name: "Фирменный",
            img: popular1,
            category: "burger",
            price: "750 р.",
            nutrition: {
                calories: 624,
                proteins: "36,3 г",
                fats: "42,0 г",
                carbs: "30,0 г"
            }
        },
        {
            id: 2,
            name: "Чизбургер",
            img: popular2,
            category: "burger",
            price: "750 р.",
            nutrition: {
                calories: 580,
                proteins: "32,0 г",
                fats: "38,0 г",
                carbs: "29,0 г"
            }
        },
        {
            id: 3,
            name: "Вкусный",
            img: popular3,
            category: "burger",
            price: "750 р.",
            nutrition: {
                calories: 610,
                proteins: "34,0 г",
                fats: "40,0 г",
                carbs: "31,0 г"
            }
        },
        {
            id: 4,
            name: "Луковый",
            img: popular4,
            category: "burger",
            price: "750 р.",
            nutrition: {
                calories: 590,
                proteins: "33,0 г",
                fats: "39,0 г",
                carbs: "28,0 г"
            }
        },

        {
            id: 5,
            name: "Айс",
            img: drink1,
            category: "drink",
            price: "750 р.",
            nutrition: {
                calories: 180,
                proteins: "3,0 г",
                fats: "5,0 г",
                carbs: "30,0 г"
            }
        },
        {
            id: 6,
            name: "Орео",
            img: drink2,
            category: "drink",
            price: "750 р.",
            nutrition: {
                calories: 320,
                proteins: "6,0 г",
                fats: "12,0 г",
                carbs: "48,0 г"
            }
        },
        {
            id: 7,
            name: "Шоколадный",
            img: drink3,
            category: "drink",
            price: "750 р.",
            nutrition: {
                calories: 290,
                proteins: "5,0 г",
                fats: "10,0 г",
                carbs: "44,0 г"
            }
        },

        {
            id: 8,
            name: "Фри",
            img: fri1,
            category: "fri",
            price: "750 р.",
            nutrition: {
                calories: 312,
                proteins: "3,4 г",
                fats: "15,0 г",
                carbs: "41,0 г"
            }
        },
        {
            id: 9,
            name: "С беконом",
            img: fri2,
            category: "fri",
            price: "750 р.",
            nutrition: {
                calories: 420,
                proteins: "18,0 г",
                fats: "25,0 г",
                carbs: "32,0 г"
            }
        },
        {
            id: 10,
            name: "Стрипсы",
            img: fri3,
            category: "fri",
            price: "750 р.",
            nutrition: {
                calories: 350,
                proteins: "24,0 г",
                fats: "18,0 г",
                carbs: "22,0 г"
            }
        }
    ];

    // Поиск товаров по названию
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    // Отображение товаров определённой категории
    const renderProducts = (category) => {
        const categoryProducts = filteredProducts.filter(
            product => product.category === category
        );

        if (categoryProducts.length === 0) return null;

        return categoryProducts.map(product => (
            <ProductCard
                key={product.id}
                product={product}
                onClick={setSelectedProduct}
            />
        ));
    };

    return (
        <div className="services">
            <section className="catalog__container container">
                <h1>Меню</h1>

                {/* Поиск */}
                <div className="search">
                    <input
                        type="text"
                        placeholder="Поиск блюда..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Навигация по категориям */}
                <nav className="catalog_nav">
                    <a href="#burger" className="catalog_link">
                        Бургеры
                    </a>

                    <a href="#drink" className="catalog_link">
                        Напитки
                    </a>

                    <a href="#fri" className="catalog_link">
                        Фри и Стрипсы
                    </a>
                </nav>

                {/* Бургеры */}
                <div id="burger" className="burger">
                    <h2>Бургеры</h2>

                    <div className="burger-list list">
                        {renderProducts("burger")}
                    </div>
                </div>

                {/* Напитки */}
                <div id="drink" className="drink">
                    <h2>Напитки</h2>

                    <div className="drink-list list">
                        {renderProducts("drink")}
                    </div>
                </div>

                {/* Фри и Стрипсы */}
                <div id="fri" className="fri">
                    <h2>Фри и Стрипсы</h2>

                    <div className="fri-list list">
                        {renderProducts("fri")}
                    </div>
                </div>

                {/* Если ничего не найдено */}
                {filteredProducts.length === 0 && (
                    <p className="not-found">
                        Ничего не найдено
                    </p>
                )}

                {/* Подробная информация о товаре */}
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />

            </section>
        </div>
    );
}

export default Services;
