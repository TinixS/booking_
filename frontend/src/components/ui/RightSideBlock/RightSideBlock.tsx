import styles from './RightSideBlock.module.css'

type informationProps = {
    img: string;
    hotelName: string;
    quantityOfStars: string
    category: string[];
    text: string;
    assessments?: string;
    assessmentsText: string;
    price: string;
    place: string;
}


const RightSideBlock: React.FC<informationProps> = ({ img, place, hotelName, quantityOfStars, category, text, assessments, assessmentsText, price }) => {
    return (
        <div className={styles.main__container}>
            <div className={styles.container}>
                <div className={styles.img__con}>
                    <img src={img} />
                </div>


                <div className={styles.osnova}>

                    <div className={styles.container__crut}>
                        <div className={styles.title__con}>
                            <div className={styles.title}>
                                {hotelName}
                            </div>
                            <div className={styles.stars}>
                                {quantityOfStars}
                            </div>
                        </div>

                        <div className={styles.category__container}>
                            {category.map((cat, index) => (
                                <span key={index} className={styles.category__item}>
                                    {cat}
                                </span>
                            ))}
                        </div>

                        <div className={styles.popular__place}>
                            {place}
                        </div>

                        <div className={styles.text}>
                            {text}
                        </div>

                        <div className={styles.mobile__price__btn__con}>
                            <div className={styles.price__mobile}>
                                <div className={styles.price__mobile__text}>
                                    prices from
                                </div>
                                {price}$
                            </div>
                            <div className={styles.btn__mobile}>
                                <button className={styles.btn__my}>CHOOSE</button>
                            </div>
                        </div>
                    </div>

                    <div className={styles.right__container}>
                        <div className={styles.second__container}>
                            <div className={styles.assessments}>
                                <img src="./RAYTING.png" alt="" />
                            </div>

                            <div className={styles.assessments__text}>
                                {assessmentsText}
                            </div>
                        </div>

                        <div className={styles.price__con}>
                            <div className={styles.text__price}>
                                prices from
                            </div>
                            <div className={styles.price}>
                                {price}$
                            </div>
                            <div className={styles.btn}>
                                <button className={styles.btn__my}>CHOOSE</button>
                            </div>
                        </div>

                    </div>





                </div>
            </div>
        </div>
    )
}

export default RightSideBlock