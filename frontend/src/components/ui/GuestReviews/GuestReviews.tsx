import React from 'react'
import styles from './GuestReviews.module.css'

type GuestReviewsProps = {
    rating: string[] // 5 элементов
}

const GuestReviews: React.FC<GuestReviewsProps> = ({ rating }) => {
    const ratingLabels = [
        'FACILITIES',
        'STAFF',
        'CLEANLINESS',
        'COMFORT',
        'LOCATION'
    ]

    return (
        <div className={styles.con}>
            <div className={styles.text}>
                GUEST REVIEWS
            </div>
            <div className={styles.wrapper}>
                {rating.map((r, i) => {
                    const value = parseFloat(r)
                    const angle = Math.min(value / 10, 1) * 360

                    return (
                        <div key={i} className={styles.circleWrapper}>
                            <div
                                className={styles.circle}
                                style={{
                                    background: `conic-gradient(#581ADB ${angle}deg, #ddd ${angle}deg 360deg)`
                                }}
                            >
                                <div className={styles.innerCircle}></div>
                                <div className={styles.value}>{value.toFixed(1)}</div>
                            </div>
                            <div className={styles.label}>{ratingLabels[i]}</div>
                        </div>
                    )
                })}
            </div>
        </div>




    )
}

export default GuestReviews
