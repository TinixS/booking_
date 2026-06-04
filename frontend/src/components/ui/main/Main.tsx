import { useState } from 'react'
import Card from '../card/Card'
import Panel from '../Panel/Panel'
import ReviewsCards from '../reviewsCards/ReviewsCards'
import styles from './main.module.css'
import Register from '../register/Register'
import HotelCards from '../HotelCards/HotelCards'



const Main = () => {

    const [showRegister, setShowRegister] = useState(false);

    return (
        <div className={styles.main__container}>

            <div className={styles.header__main__container}>
            </div>

            <div className={styles.container}>
                <div className={styles.choice__panel}>
                    <Panel />
                </div>

                <div className={styles.cards__container}>
                    <Card img='/briefcase.png' alt='briefcase.png' text='Easy booking' />
                    <div className='card__two'>
                        <Card img='/bag.png' alt='bag.png' text='Secure payment' />
                    </div>
                    <Card img='/receipt2.png' alt='receipt2.png' text='Relevant information' />
                </div>

                <div className={styles.desktop}>
                    <div className={styles.hotel__cards__container}>
                        <div className={styles.hotel__container}>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.mobile}>
                    <div className={styles.hotel__cards__container}>
                        <div className={styles.hotel__container}>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                            <div className={styles.hotel__cards}>
                                <HotelCards images={['./sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg', './sinegal.jpg']} name='Синигал' price='много' place='3 метра от ишака' />
                            </div>
                        </div>
                    </div>
                </div>



                <div className={styles.reviews__desktop}>
                    <div className={styles.reviews__container}>
                        <div className={styles.reviews__logo__text}>
                            REVIEWS
                        </div>
                        <div className={styles.reviews__cards__container}>
                            <ReviewsCards img='/human1.png' alt='human.png' name='Jhon Pork' hotelName='Hotel' date='12 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                            <ReviewsCards img='/human2.png' alt='human.png' name='Jhon Pork2' hotelName='Hotel' date='19 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                            <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        </div>
                    </div>
                </div>

                <div className={styles.reviews__mobile}>
                    <div className={styles.reviews__container}>
                        <div className={styles.reviews__logo__text}>REVIEWS</div>
                        <div className={styles.reviews__cards__container}>
                            <div className={styles.reviews__card}>
                                <ReviewsCards
                                    img="/human1.png"
                                    alt="human.png"
                                    name="Jhon Pork"
                                    hotelName="Hotel"
                                    date="12 days ago"
                                    text="Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed"
                                />
                            </div>
                            <div className={styles.reviews__card}>
                                <ReviewsCards
                                    img="/human2.png"
                                    alt="human.png"
                                    name="Jhon Pork2"
                                    hotelName="Hotel"
                                    date="19 days ago"
                                    text="Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed"
                                />
                            </div>
                            <div className={styles.reviews__card}>
                                <ReviewsCards
                                    img="/human3.png"
                                    alt="human.png"
                                    name="Jhon Pork3"
                                    hotelName="Hotel"
                                    date="10 days ago"
                                    text="Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed"
                                />
                            </div>
                        </div>
                    </div>
                </div>


                <div className={styles.second__cards__container__mob}>
                    <div className={styles.second__cards__container}>
                        <div className={styles.second__cards__logo__text}>
                            SAFE WITH US
                        </div>
                        <div className={styles.second__cards}>
                            <Card img='/buildings.png' alt='buildings.png' text='We choose hotels that meet our standards' />
                            <Card img='/convertcard.png' alt='convertcard.png' text='Secure payment without hidden fees' />
                            <Card img='/tag.png' alt='tag.png' text='Сurrent prices and best deals' />
                            <Card img='/clock.png' alt='clock.png' text='Easy booking which will not take you long' />
                            <Card img='/directinbox.png' alt='directinbox.png' text="We'll promptly email  booking confirmation." />

                        </div>
                    </div>
                </div>




                <div className={styles.regular__container}>
                    <div className={styles.regular__title}>
                        BE OUR REGULAR
                    </div>
                    <div className={styles.main__regular}>
                        <div className={styles.regular__img__container}>
                            <img src='/photo.png' alt='photo'></img>
                        </div>
                        <div className={styles.text__container}>
                            <div className={styles.text__regular}>
                                We believe that every customer deserves the best, and we're committed to providing top-class services to all of our clients. When you book with us, you can enjoy not only great deals on your travel arrangements, but also exclusive discounts and special offers. We value your loyalty and want to show our appreciation by giving back.
                            </div>
                            <div className={styles.text__regular__second}>
                                So start your search today and discover the amazing rewards waiting for you on our website!
                            </div>
                        </div>

                    </div>
                </div>

                <div className={styles.last__container}>
                    <div className={styles.flag}>
                        <img src="/leftflag.png" alt="" />
                    </div>

                    <div className={styles.under__btn}>
                        <button
                            className={styles.purple__btn}
                            onClick={() => setShowRegister(true)}
                        >
                            Register an account
                        </button>
                    </div>

                    <div className={styles.flag}>
                        <img src="/rightflag.png" alt="" />
                    </div>
                </div>

                <Register
                    isOpen={showRegister}
                    onClose={() => setShowRegister(false)}
                />
            </div>

        </div>
    )
}

export default Main