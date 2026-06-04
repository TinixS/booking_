import React from 'react';
import styles from './reviewsCards.module.css';

type CardProps = {
    img: string;
    alt: string;
    name: string;
    hotelName: string;
    date: string;
    text: string;
};

const ReviewsCards: React.FC<CardProps> = ({ img, alt, name, hotelName, date, text }) => {
    return (
        <div className={styles.container}>
            <div className={styles.header__card}>
                <div className={styles.header__container}>
                    <div className={styles.img__container}>
                        <img src={img} alt={alt} />
                    </div>
                    <div className={styles.name__container}>
                        <div className={styles.name}>{name}</div>
                        <div className={styles.hotel__name}>{hotelName}</div>
                    </div>
                </div>
                <div className={styles.date}>{date}</div>
            </div>
            <div className={styles.text__card}>{text}</div>
        </div>
    );
};

export default ReviewsCards;
