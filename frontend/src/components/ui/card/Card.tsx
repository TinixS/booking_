import React from 'react'
import styles from './card.module.css'

type cardProps = {
    img: string;
    text: string
    alt: string
}

const Card: React.FC<cardProps> = ({ img, text, alt }) => {
    return (
        <div className={styles.container}>
            <div className={styles.img__container}>
                <img src={img} alt={alt}/>
            </div>
            <div className={styles.text__container}>
                {text}
            </div>
        </div>
    )
}

export default Card