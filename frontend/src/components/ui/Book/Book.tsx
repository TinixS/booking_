import styles from './Book.module.css'



const Book = () => {
    return (
        <div className={styles.main__con}>


            <div className={styles.you__booking}>
                <div className={styles.main__title}>YOUR BOOKING</div>
                <div className={styles.book__con}>
                    <div className={styles.img__con}>
                        <img src="./photoHotel1.png" alt="" />
                    </div>
                    <div className={styles.book__right}>
                        <div className={styles.title__booking}>
                            Suite with a queen-size bed
                        </div>
                        <div className={styles.category}>
                            <div className={styles.bed__con}>
                                <div className={styles.bed}>
                                    <img src="./bed2.png" alt="" />
                                    Bed:
                                </div>
                                <span className={styles.span__bed}>queen-sized bed 1 | double bed 1</span>
                            </div>
                            <div className={styles.guest__con}>
                                <div className={styles.guest}>
                                    <img src="./profile2user.png" alt="" />
                                    Guests:
                                </div>
                                <span className={styles.span__guest}>maximum 3</span>
                            </div>
                        </div>
                        <div className={styles.option__category}>
                            <div className={styles.wifi__con}>
                                <img src="./wiFI.png" alt="" />
                                free wi-fi
                            </div>
                            <div className={styles.bath__con}>
                                <img src="./bath.png" alt="" />
                                bath
                            </div>
                            <div className={styles.pool__con}>
                                <img src="./pool.png" alt="" />
                                private pool
                            </div>
                        </div>
                        <div className={styles.free__container}>
                            <img src="./galocka2.png" alt="" />
                            FREE cancellation
                        </div>


                    </div>

                    <div className={styles.btns__con}>
                        <div className={styles.krasnay__cena}>
                            85$
                        </div>
                        <button className={styles.btn__purple}>CHOOSE</button>
                        <button className={styles.btn__purple__white}>+INFO</button>

                    </div>
                </div>

            </div>

        </div>
    )
}

export default Book