
import "./Home.css";
import heroImg from '../assets/home/hero.jpg'
import popular1 from '../assets/home/popular-1.jpg'
import popular2 from '../assets/home/popular-2.jpg'
import popular3 from '../assets/home/popular-3.jpg'
import popular4 from '../assets/home/popular-4.jpg'
import interier from '../assets/home/int1.jpg'


function Home() {
    return (
        <>
            <div className="home">
                <div className="home__container container">
                    <section className="hero">
                        <div className="hero-text">
                            <h1 className="hero-title">Бургеры, ради которых хочется вернуться</h1>
                            <p className="hero-desc">Искусство в каждой детали</p>
                            <a href="/services" className="hero-btn">Смотреть меню</a>
                        </div>
                        <img src={heroImg} alt="" />
                    </section>
                </div>
            </div>

            <section id="services" className="popular">
                <div className="popular__container container">
                    <div className="header-popular">
                        <h2>Популярные позиции</h2>
                        <div className="linebar">
                            <span className="line"></span>
                            <a href="/services">Смотреть все</a>
                        </div>
                    </div>

                    <div className="popular-cards">
                        <article className="card">
                            <img src={popular1} alt="" />
                            <h3>Фирменный</h3>
                            <span>750 р.</span>
                        </article>

                        <article className="card">
                            <img src={popular2} alt="" />
                            <h3>Чизбургер</h3>
                            <span>750 р.</span>
                        </article>

                        <article className="card">
                            <img src={popular3} alt="" />
                            <h3>Вкусный</h3>
                            <span>750 р.</span>
                        </article>

                        <article className="card">
                            <img src={popular4} alt="" />
                            <h3>Луковый</h3>
                            <span>750 р.</span>
                        </article>
                    </div>
                </div>
            </section>

            <section id="about" className="about">
                <div className="about__container container">
                    <div className="header-popular">
                        <h2>О нас</h2>
                        <div className="linebar">
                            <span className="line"></span>
                            <a href="/about">Подробнее</a>
                        </div>
                    </div>

                    <h3>
                        Мы пришли к ясному формату Reze — еда, которую удобно встроить
                        в повседневный ритм, и меню, построенное вокруг понятных позиций,
                        которые нравятся нам самим.
                    </h3>

                    <div className="about-content">
                        <img src={interier} alt="" />
                        <img src={interier} alt="" />
                        <img src={interier} alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home;