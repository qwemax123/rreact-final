import menu from '../assets/about/menu.jpg'
import inter from '../assets/home/int1.jpg'

import './About.css'

function About() {
    return (
        <>
            <div className="about">
                <section className="about">
                    <div className="about__container container">
                        <h1>О нас</h1>
                        <p>
                            Для нас было важно, презентовать продукт за счёт качества,
                            вкуса и внимания к деталям, а не сложности.
                        </p>

                        <div className="menu">
                            <div className="menu-text">
                                <h2 className='title'>Меню</h2>
                                <p className='discription'>
                                    Основу меню Reze. составляют бургеры, приготовленные по проверенной технологии: мясной фарш повара сплющивают на раскалённой плите,
                                    добиваясь тонкой, хрустящей корочки по краям и сочности внутри.
                                    Для бургеров используем мраморную говядину без усилителей вкуса и искусственных добавок, а булочки выпекаем ежедневно.
                                </p>
                            </div>

                            <img src={menu} alt="" />
                        </div>

                        <div className="inter">
                            <div className="inter-text">
                                <h2 className='title'>Интерьер</h2>
                                <p className='discription'>
                                    Основу меню Reze. составляют бургеры, приготовленные по проверенной технологии: мясной фарш повара сплющивают на раскалённой плите,
                                    добиваясь тонкой, хрустящей корочки по краям и сочности внутри.
                                    Для бургеров используем мраморную говядину без усилителей вкуса и искусственных добавок, а булочки выпекаем ежедневно.
                                </p>
                            </div>

                            <img src={inter} alt="" />
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

export default About;