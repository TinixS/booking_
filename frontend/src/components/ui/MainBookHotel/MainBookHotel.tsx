import { useState } from 'react'
import OptionsCard from '../../shared/OptionsCard/OptionsCard'
import BookHotelCard from '../BookHotelCard/BookHotelCard'
import BookPanel from '../BookPanel/BookPanel'
import styles from './MainBookHotel.module.css'
import TouristHotel from '../TouristHotel/TouristHotel'

const MainBookHotel = () => {
    const [nextStep, setNextStep] = useState(1)
    const [isDone, setIsDone] = useState(false)

    const handleOverflow = () => {
        setIsDone(true)
    }

    if (isDone) {
        return (
            <div className={styles.done__container}>
                <div className={styles.header}>
                    Hotel for <span className={styles.span__header__text}>you.</span>
                </div>
                <div className={styles.done__con}>
                    <div className={styles.header__done}>
                        Hotel for <span className={styles.span__header__text}>you.</span>
                    </div>
                    <div className={styles.title__done}>
                        Thank you YourName!
                    </div>
                    <div className={styles.syb__title}>
                        <img src="./galochka3.png" alt="" /> <span className={styles.span__puirple__done}>Your booking has been successfully confirmed!</span>
                    </div>

                    <div className={styles.done__text__con}>
                        <div className={styles.done__text__c}>
                            <img src="./galochka.png" alt="" />
                            <span className={styles.done__text}><span className={styles.done__black}>Tourists Hotel</span> is waiting for you <span className={styles.done__black}>9 April</span></span>
                        </div>
                        <div className={styles.done__text__c}>
                            <img src="./galochka.png" alt="" />
                            <span className={styles.done__text}>The payment for the booking is made upon arrival at the hotel.</span>
                        </div>
                        <div className={styles.done__text__c}>
                            <img src="./galochka.png" alt="" />
                            <span className={styles.done__text}>You can cancel your booking free of charge until 0 date 00:00 time</span>
                        </div>
                        <div className={styles.done__text__c}>
                            <img src="./galochka.png" alt="" />
                            <span className={styles.done__text}>Get in touch with the manager for <span className={styles.span__header__text}></span>canceling the booking or for clas <span className={styles.span__header__text}>any queries</span></span>
                        </div>
                    </div>

                    <div className={styles.btn__done__con}>
                        <button className={styles.btn__done}>Save PDF confirmation <img src="./documentdownload.png" alt="" /></button>
                    </div>
                </div>
                <div className={styles.nadpis}>
                    <TouristHotel />
                </div>

            </div>
        )
    } else {
        return (
            <div className={styles.main__container}>
                <div className={styles.header}>
                    Hotel for <span className={styles.span__header__text}>you.</span>
                </div>

                <div className={styles.container}>
                    <div className={styles.desktop}>
                        <div className={styles.left__Side}>
                            <div className={styles.cards__con}>
                                <OptionsCard img='./airplane2.png' option='Kiyv' img2='/tritocki.png' />
                                <OptionsCard img='./calendar2.png' option='Apr 9-11' img2='/tritocki.png' />
                                <OptionsCard img='./fotoLudi.png' option='2 ad. 1 ch' img2='/tritocki.png' />
                            </div>
                        </div>
                    </div>


                    <div className={styles.ale}>
                        <div className={styles.right__side}>
                            <div className={styles.book__hotel__card}>
                                <BookHotelCard />
                            </div>
                        </div>

                        <div className={styles.mobile__adap__left}>
                            <div className={styles.left__Side}>
                                <div className={styles.cards__con}>
                                    <OptionsCard img='./airplane2.png' option='Kiyv' img2='/tritocki.png' />
                                    <OptionsCard img='./calendar2.png' option='Apr 9-11' img2='/tritocki.png' />
                                    <OptionsCard img='./fotoLudi.png' option='2 ad. 1 ch' img2='/tritocki.png' />
                                </div>
                            </div>
                        </div>

                        <div className={styles.book__con}>
                            <BookPanel
                                nextStep={nextStep}
                                setNextStep={setNextStep}
                                onOverflow={handleOverflow}
                            />
                        </div>
                    </div>
                </div>
            </div>
        )
    }


}

export default MainBookHotel
