import { useState } from 'react'
import InputFieldBook from '../../shared/InputFieldBook/InputFieldBook'
import styles from './BookPanel.module.css'
import DateInput from '../../shared/DateInput/DateInput';

type BookPanelProps = {
    nextStep: number
    setNextStep: (step: number) => void
    onOverflow: () => void
}

const BookPanel: React.FC<BookPanelProps> = ({ nextStep, setNextStep, onOverflow }) => {

    const [open, setOpen] = useState(false)
    const [selectedOption, setSelectedOption] = useState('')

    const handleSelect = (option: string) => {
        setSelectedOption(option)
        setOpen(false)
    }

    const handleNextStep = () => {
        const newStep = nextStep + 1
        setNextStep(newStep)
        if (newStep > 3) {
            onOverflow()
        }
    }


    return (
        <div className={styles.main__container}>
            <div className={styles.container}>

                {nextStep == 1 &&
                    <div className={styles.first__step__con}>
                        <div className={styles.first__step}>
                            <div className={styles.header__container}>
                                <div className={styles.counter__con}>
                                    1/3
                                </div>

                                <div className={styles.title}>
                                    Booking
                                </div>
                            </div>
                            <div className={styles.main__inp}>
                                <div className={styles.first}>
                                    <InputFieldBook placeholder='Name' value='' />
                                </div>
                                <div className={styles.second}>
                                    <InputFieldBook placeholder='Surname' value='' />
                                </div>

                                <div className={styles.third}>
                                    <InputFieldBook placeholder='Email' value='' />
                                </div>


                                <div className={styles.text}>To this address, we will send a <br /> confirmation and a guide to the city!</div>
                                <div className={styles.ale}>
                                    <InputFieldBook placeholder='Сonfirm  email' value='' />
                                </div>

                                <div className={styles.last__con}>
                                    <InputFieldBook placeholder='choose a password for your booking ' value='' />
                                    It’s optional, but it’s safer!
                                </div>
                            </div>

                        </div>

                        <div className={styles.input__rad}>
                            <div className={styles.first__input}>
                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="guide"
                                        value="city"
                                        className={styles.radioInput}
                                    />
                                    <span className={styles.customRadio}></span>
                                    <span className={styles.first__input__text}>I want to get a city guide!</span>
                                </label>
                            </div>

                            <div className={styles.second__input}>
                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="guide"
                                        value="city"
                                        className={styles.radioInput}
                                    />
                                    <span className={styles.customRadio}></span>
                                    <span className={styles.second__input__text}>I want to get a city guide! <br /> <span className={styles.purple__info}>(until 00.00.2023)</span></span>
                                </label>
                            </div>

                        </div>


                    </div>
                }






                {nextStep == 2 &&
                    <div className={styles.first__step__con}>
                        <div className={styles.first__step}>
                            <div className={styles.header__container}>
                                <div className={styles.counter__con}>
                                    2/3
                                </div>

                                <div className={styles.title}>
                                    Booking
                                </div>
                            </div>
                            <div className={styles.main__inp}>
                                <div className={styles.first}>
                                    <div className={styles.selectContainer} onClick={() => setOpen(prev => !prev)}>
                                        <div className={styles.selectedValue}>
                                            {selectedOption || 'Country'}
                                            <span className={`${styles.arrow} ${open ? styles.up : ''}`}>▼</span>
                                        </div>

                                        {open && (
                                            <div className={styles.dropdown}>
                                                <div onClick={() => handleSelect('Option 1')} className={styles.option}>Option 1</div>
                                                <div onClick={() => handleSelect('Option 2')} className={styles.option}>Option 2</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className={styles.second__step2}>
                                    <InputFieldBook placeholder='phone number' value='' />
                                    In order for the administration to be <br /> able to contact you
                                </div>
                            </div>

                        </div>

                        <div className={styles.input__rad}>
                            <div className={styles.first__input}>
                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="guide"
                                        value="city"
                                        className={styles.radioInput}
                                    />
                                    <span className={styles.customRadio}></span>
                                    <span className={styles.first__input__text}>Call me to confirm  booking!</span>
                                </label>
                            </div>

                            <div className={styles.second__input}>
                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="guide"
                                        value="city"
                                        className={styles.radioInput}
                                    />
                                    <span className={styles.customRadio}></span>
                                    <span className={styles.second__input__text}>Send me an email to confirm  booking! </span>
                                </label>
                            </div>

                        </div>


                    </div>
                }






                {nextStep == 3 &&
                    <div className={styles.first__step__con}>
                        <div className={styles.first__step}>
                            <div className={styles.header__container}>
                                <div className={styles.counter__con}>
                                    3/3
                                </div>

                                <div className={styles.title}>
                                    Booking
                                </div>
                            </div>
                            <div className={styles.main__inp}>
                                <div className={styles.first}>
                                    <div className={styles.section__up}>
                                        <div className={styles.selectContainer} onClick={() => setOpen(prev => !prev)}>
                                            <div className={styles.selectedValue}>
                                                {selectedOption || 'Type of your debit card'}
                                                <span className={`${styles.arrow} ${open ? styles.up : ''}`}>▼</span>
                                            </div>

                                            {open && (
                                                <div className={styles.dropdown}>
                                                    <div onClick={() => handleSelect('Option 1')} className={styles.option}>Option 1</div>
                                                    <div onClick={() => handleSelect('Option 2')} className={styles.option}>Option 2</div>
                                                </div>
                                            )}
                                        </div>
                                        <div className={styles.section__up__text}>
                                            No card?
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.second__step2}>
                                    <InputFieldBook placeholder='Сredit or debit card number' value='' />
                                    Required to confirm your booking
                                </div>
                                <div className={styles.input__mask}>
                                    <DateInput />
                                </div>
                            </div>

                        </div>

                        <div className={styles.input__rad}>
                            <div className={styles.first__input2}>
                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="guide"
                                        value="city"
                                        className={styles.radioInput}
                                    />
                                    <span className={styles.customRadio}></span>
                                    <span className={styles.first__input__text2}>I agree to the <span className={styles.purple__info}>general booking</span> conditions and <span className={styles.purple__info}>privacy policy</span></span>
                                </label>
                            </div>


                        </div>


                    </div>
                }



                <div className={styles.btn__purple__con}>
                    <button onClick={handleNextStep} className={styles.btn__purple}>
                        Continue
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BookPanel