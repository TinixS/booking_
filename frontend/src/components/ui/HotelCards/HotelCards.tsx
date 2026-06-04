import React from 'react'
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import styles from './HotelCards.module.css';


type HotelCardsProps = {
    images: string[];
    price: string;
    place: string;
    name: string;
};


const HotelCards: React.FC<HotelCardsProps> = ({ images, price, place, name }) => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };

    return (
        <div className={styles.main__container}>
            <div className={styles.img__container}>
                <Slider {...settings}>
                    {images.map((src, idx) => (
                        <div key={idx}>
                            <img src={src} alt={`slide-${idx}`} style={{}} />
                        </div>
                    ))}
                </Slider>
            </div>
            <div className={styles.card__content}>
                <div className={styles.title}>
                    {name}
                </div>
                <div className={styles.stars}>
                    <img src='/star.png' alt="" />
                    <img src='/star.png' alt="" />
                    <img src='/star.png' alt="" />
                    <img src='/star.png' alt="" />
                    <img src='/star.png' alt="" />

                </div>
                <div className={styles.place}>
                    {place}
                </div>
                <div className={styles.price}>
                    {price}
                </div>
            </div>
        </div>

    );
};

export default HotelCards