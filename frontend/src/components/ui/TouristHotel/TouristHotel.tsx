import React from 'react'
import styles from './TouristHotel.module.css'


const TouristHotel = () => {
    return (
        <div className={styles.main__container}>
            <div className={styles.container}>
                <div className={styles.stars__con}>
                    <img src="./star.png" alt="" />
                    <img src="./star.png" alt="" />
                    <img src="./star.png" alt="" />
                    <img src="./star.png" alt="" />
                    <img src="./star.png" alt="" />
                </div>
                <div className={styles.title}>
                    Tourist Hotel
                </div>
                <div className={styles.phone}>
                    (380) 555-0103
                </div>
            </div>
        </div>
    )
}

export default TouristHotel