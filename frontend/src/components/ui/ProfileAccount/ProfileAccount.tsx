import { useState } from 'react';
import InputFieldBook from '../../shared/InputFieldBook/InputFieldBook';
import styles from './ProfileAccount.module.css';
import DateInput from '../../shared/DateInput/DateInput';
import OptionsCard from '../../shared/OptionsCard/OptionsCard';

const ProfileAccount = () => {
    const [selectedOption, setSelectedOption] = useState('');
    const [open, setOpen] = useState(false);

    const handleSelect = (option: string) => {
        setSelectedOption(option);
        setOpen(false);
    };

    return (
        <div className={styles.main__con}>
            <div className={styles.container}>
                <div className={styles.title}>Your Account</div>

                <div className={styles.up__container}>
                    <div className={styles.prof}>
                        <img src="./Profileaccount.png" alt="" />

                        <div className={styles.prof__sec}>
                            <div className={styles.you__name}>Your Name</div>
                            <div className={styles.change__photo}>
                                <button className={styles.btn__change__photo}>
                                    Change the photo <img src="./camera.png" alt="" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className={styles.up__container__text}>
                        <div className={styles.up__text}>
                            Your name will be the only visible information to other users.
                        </div>
                        <div className={styles.down__text}>
                            All other details will remain private and will be utilized to
                            suggest the best offers for you and simplify the booking process.
                        </div>
                    </div>
                </div>

                <div className={styles.main__con__sec}>
                    <div className={styles.ads}>
                        <div className={styles.second}>
                            <InputFieldBook placeholder="Your phone number" />
                            <span className={styles.span__second}>*Has to be confirmed</span>


                            <div className={styles.selectContainer} onClick={() => setOpen((prev) => !prev)}>
                                <div className={styles.selectedValue}>
                                    {selectedOption || 'Preferred currency'}
                                    <span className={`${styles.arrow} ${open ? styles.up : ''}`}>▼</span>
                                </div>

                                {open && (
                                    <div className={styles.dropdown}>
                                        <div onClick={() => handleSelect('Russia')} className={styles.option}>
                                            Russia
                                        </div>
                                        <div onClick={() => handleSelect('Germany')} className={styles.option}>
                                            Germany
                                        </div>
                                        <div onClick={() => handleSelect('Japan')} className={styles.option}>
                                            Japan
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>




                        <div className={styles.ale}>
                            <InputFieldBook placeholder="Your email" />
                            <span className={styles.span__second}>*Has to be confirmed</span>


                            <div className={styles.selectContainer} onClick={() => setOpen((prev) => !prev)}>
                                <div className={styles.selectedValue}>
                                    {selectedOption || 'Ampthill'}
                                    <span className={`${styles.arrow} ${open ? styles.up : ''}`}>▼</span>
                                </div>

                                {open && (
                                    <div className={styles.dropdown}>
                                        <div onClick={() => handleSelect('Russia')} className={styles.option}>
                                            Russia
                                        </div>
                                        <div onClick={() => handleSelect('Germany')} className={styles.option}>
                                            Germany
                                        </div>
                                        <div onClick={() => handleSelect('Japan')} className={styles.option}>
                                            Japan
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className={styles.ela}>
                            <DateInput></DateInput>
                            <span className={styles.span__second}>Enter your birth</span>


                            <div className={styles.selectContainer} onClick={() => setOpen((prev) => !prev)}>
                                <div className={styles.selectedValue}>
                                    {selectedOption || 'Preferred currency'}
                                    <span className={`${styles.arrow} ${open ? styles.up : ''}`}>▼</span>
                                </div>

                                {open && (
                                    <div className={styles.dropdown}>
                                        <div onClick={() => handleSelect('Russia')} className={styles.option}>
                                            Russia
                                        </div>
                                        <div onClick={() => handleSelect('Germany')} className={styles.option}>
                                            Germany
                                        </div>
                                        <div onClick={() => handleSelect('Japan')} className={styles.option}>
                                            Japan
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>



                <div className={styles.ale__ale}>
                    <div className={styles.you__booking}>
                        <div className={styles.main__title}>YOUR BOOKING</div>
                        <div className={styles.book__con}>
                            <div className={styles.img__con}>
                                <img src="./photoHotel1.png" alt="" />
                            </div>
                            <div className={styles.book__right}>
                                <div className={styles.ale__right}>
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

                            </div>


                        </div>

                    </div>



                    <div className={styles.last__con}>

                        <div className={styles.cards__right__con}>
                            <OptionsCard img='./airplane2.png' option='Kiyv' img2='/tritocki.png' />
                            <OptionsCard img='./calendar2.png' option='Apr 9-11' img2='/tritocki.png' />
                            <OptionsCard img='./fotoLudi.png' option='2 ad. 1 ch' img2='/tritocki.png' />
                        </div>

                        <div className={styles.btn__con__last}>
                            <button
                                className={styles.btn__last}
                            >
                                Hotel page
                            </button>
                            <button
                                className={styles.btn__last}
                            >
                                Booking info
                            </button>
                        </div>
                        <div className={styles.last__con__text}>
                            <span className={styles.purple__text}>Want to cancel?</span> <span className={styles.gray__text}>Time left:  4 days 16 hours</span>
                        </div>

                    </div>
                </div>

                <div className={styles.reviews__con}>
                    <div className={styles.text__title__reviews}>
                        YOUR REVIEWS
                    </div>
                    <div className={styles.reviews}>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProfileAccount;
