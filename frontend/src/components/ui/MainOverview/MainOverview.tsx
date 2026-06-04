import React, { useState } from 'react'
import OptionsCard from '../../shared/OptionsCard/OptionsCard'
import TouristHotel from '../TouristHotel/TouristHotel'
import styles from './MainOverview.module.css'
import ReviewsCards from '../reviewsCards/ReviewsCards'
import GuestReviews from '../GuestReviews/GuestReviews'
import Facilities from '../Facilities/Facilities'
import Information from '../Information/Information'
import Book from '../Book/Book'
import Nearby from '../Nearby/Nearby'
import FAQs from '../FAQs/FAQs'
import Footer from '../Footer/Footer'
import HotelCards from '../HotelCards/HotelCards'

type MainOverviewProps = {
    images: string[]
}

const MainOverview: React.FC<MainOverviewProps> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const prevImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        )
    }

    const nextImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        )
    }

    const selectImage = (index: number) => {
        setCurrentIndex(index)
    }

    return (
        <div className={styles.main__container}>



            <div className={styles.container}>

                <div className={styles.header__container__mobile}>
                    <div className={styles.ale__male}>
                        <div className={styles.hotel}>
                            <TouristHotel />
                        </div>
                        <div className={styles.pustoy}>
                            <div className={styles.reviews__con}>
                                <div className={styles.reyting__con}>
                                    <div className={styles.reyting}>
                                        <img src='./reyting.png' alt="" />
                                    </div>
                                </div>
                                <div className={styles.reviews}>
                                    reviews<br />345
                                </div>
                            </div>
                            <div className={styles.check__box}>
                                <img src='./checkbox.png' alt="" />
                            </div>
                        </div>
                    </div>




                    <div className={styles.container__options}>
                        <OptionsCard img='./airplane2.png' option='Kiyv' img2='/tritocki.png' />
                        <OptionsCard img='./calendar2.png' option='Apr 9-11' img2='/tritocki.png' />
                        <OptionsCard img='./fotoLudi.png' option='2 ad. 1 ch' img2='/tritocki.png' />
                    </div>



                </div>


                <div className={styles.header__container}>
                    <div className={styles.container__options}>
                        <OptionsCard img='./airplane2.png' option='Kiyv' img2='/tritocki.png' />
                        <OptionsCard img='./calendar2.png' option='Apr 9-11' img2='/tritocki.png' />
                        <OptionsCard img='./fotoLudi.png' option='2 ad. 1 ch' img2='/tritocki.png' />
                    </div>
                    <div className={styles.hotel}>
                        <TouristHotel />
                    </div>
                    <div className={styles.pustoy}>
                        <div className={styles.reviews__con}>
                            <div className={styles.reyting__con}>
                                <div className={styles.reyting}>
                                    <img src='./reyting.png' alt="" />
                                </div>
                            </div>
                            <div className={styles.reviews}>
                                reviews<br />345
                            </div>
                        </div>
                        <div className={styles.check__box}>
                            <img src='./checkbox.png' alt="" />
                        </div>
                    </div>
                </div>

                <div className={styles.mobile__viewes}>
                    <div className={styles.viewes}>
                        <div className={styles.photo__container}>
                            <div className={styles.main__photo}>
                                <div className={styles.left__arrow} onClick={prevImage}>
                                    <img src="/leftArrow.png" alt="left" />
                                </div>
                                <div className={styles.slider__image}>
                                    <img className={styles.img__aaa} src={images[currentIndex]} alt={`slide-${currentIndex}`} />
                                </div>
                                <div className={styles.right__arrow} onClick={nextImage}>
                                    <img src="/rightArrow.png" alt="right" />
                                </div>
                            </div>


                            <div className={styles.thumbnail__container}>
                                {images.slice(0, 3).map((src, idx) => (
                                    <div
                                        key={idx}
                                        className={styles.thumbnail}
                                        onClick={() => selectImage(idx)}
                                    >
                                        <img className={styles.mini__img} src={src} alt={`thumb-${idx}`} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.description__container}>
                            <div className={styles.ale__ale__ale}>
                                <div className={styles.tipo__con}>
                                    <div className={styles.price__place__con}>
                                        <div className={styles.price}>
                                            <span className={styles.span__price}>$</span> per night
                                        </div>
                                        <div className={styles.place}>
                                            <img src="./location.png" alt="" />
                                            place
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.book__button__con}>
                                    <button className={styles.book__button}>BOOK</button>
                                </div>
                            </div>




                            <div className={styles.description__text}>
                                Located in the heart of Kiev, our hotel offers a prime location for exploring the city's rich history and culture. With luxurious accommodations and top-notch amenities, we provide a comfortable and relaxing stay for all our guests. Whether you're traveling for business or leisure, our attentive staff is always on hand to assist with any needs you may have.
                            </div>

                            <div className={styles.category}>
                                <div className={styles.category__items}>
                                    <img src="./crown.png" alt="" />
                                    asd
                                </div>
                                <div className={styles.category__items}>
                                    <img src="./rank.png" alt="" />
                                    qwe
                                </div>
                                <div className={styles.category__items}>
                                    <img src="./coffee.png" alt="" />
                                    zxc
                                </div>
                            </div>

                            <div className={styles.views__human}>
                                <ReviewsCards img='/human3.png' alt='hu
man.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />                        </div>
                        </div>
                    </div>
                </div>

                <div className={styles.desktop__viewes}>
                    <div className={styles.viewes}>
                        <div className={styles.photo__container}>
                            <div className={styles.main__photo}>
                                <div className={styles.left__arrow} onClick={prevImage}>
                                    <img src="/leftArrow.png" alt="left" />
                                </div>
                                <div className={styles.slider__image}>
                                    <img className={styles.img__aaa} src={images[currentIndex]} alt={`slide-${currentIndex}`} />
                                </div>
                                <div className={styles.right__arrow} onClick={nextImage}>
                                    <img src="/rightArrow.png" alt="right" />
                                </div>
                            </div>


                            <div className={styles.thumbnail__container}>
                                {images.slice(0, 3).map((src, idx) => (
                                    <div
                                        key={idx}
                                        className={styles.thumbnail}
                                        onClick={() => selectImage(idx)}
                                    >
                                        <img className={styles.mini__img} src={src} alt={`thumb-${idx}`} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.description__container}>
                            <div className={styles.tipo__con}>
                                <div className={styles.price__place__con}>
                                    <div className={styles.price}>
                                        <span className={styles.span__price}>$</span> per night
                                    </div>
                                    <div className={styles.place}>
                                        <img src="./location.png" alt="" />
                                        place
                                    </div>
                                </div>
                                <div className={styles.book__button__con}>
                                    <button className={styles.book__button}>BOOK</button>
                                </div>
                            </div>

                            <div className={styles.description__text}>
                                Located in the heart of Kiev, our hotel offers a prime location for exploring the city's rich history and culture. With luxurious accommodations and top-notch amenities, we provide a comfortable and relaxing stay for all our guests. Whether you're traveling for business or leisure, our attentive staff is always on hand to assist with any needs you may have.
                            </div>

                            <div className={styles.category}>
                                <div className={styles.category__items}>
                                    <img src="./crown.png" alt="" />
                                    asd
                                </div>
                                <div className={styles.category__items}>
                                    <img src="./rank.png" alt="" />
                                    qwe
                                </div>
                                <div className={styles.category__items}>
                                    <img src="./coffee.png" alt="" />
                                    zxc
                                </div>
                            </div>

                            <div className={styles.views__human}>
                                <ReviewsCards img='/human3.png' alt='hu
man.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />                        </div>
                        </div>
                    </div>
                </div>


                <div className={styles.reyting__users}>
                    <GuestReviews rating={['5', '7.2', '3', '10', '6']} />
                </div>

                <div className={styles.facilities__con}>
                    <div className={styles.title}>FACILITIES</div>
                    <Facilities />
                </div>


                <div className={styles.info}>
                    <Information />
                </div>

                <div className={styles.book__container}>
                    <div className={styles.book__text}>
                        BOOK
                    </div>
                    <Book />
                    {/* <Book />
                    <Book />
                    <Book /> */}
                </div>

                <div className={styles.nearby__con}>
                    <div className={styles.ale__text}>
                        WHAT'S NEARBY
                    </div>
                    <Nearby />
                </div>

                <div className={styles.map__con}>
                    <img src="./googlemaps.png" alt="" />
                </div>

                <div className={styles.comments__con}>
                    <div className={styles.comments__text}>
                        COMMENTS
                    </div>
                    <div className={styles.comments}>
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />

                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />
                        <ReviewsCards img='/human3.png' alt='human.png' name='Jhon Pork3' hotelName='Hotel' date='10 days ago' text='Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eun. Ac netus tincidunt arcu er sed' />

                    </div>
                </div>

                <div className={styles.palka}></div>

                <div className={styles.faqs__con}>
                    <FAQs />
                </div>

                <div className={styles.hotel__cards__container}>

                    <div className={styles.hotel__text}>
                        HOTELS NEARBY
                    </div>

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
                    </div>
                    
                </div>


                <div className={styles.footer}>
                    <Footer />
                </div>

            </div>
        </div>
    )
}

export default MainOverview
