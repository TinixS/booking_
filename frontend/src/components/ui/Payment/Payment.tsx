import { useState } from 'react';
import styles from './Payment.module.css'
import InputFieldBook from '../../shared/InputFieldBook/InputFieldBook';
import DateInput from '../../shared/DateInput/DateInput';


const Payment = () => {


    const [selectedOption, setSelectedOption] = useState('');
    const [open, setOpen] = useState(false);

    const handleSelect = (option: string) => {
        setSelectedOption(option);
        setOpen(false);
    };




    return (
        <div className={styles.main__container}>
            <div className={styles.header__text__purple}>
                Payment method
            </div>

            <div className={styles.container}>
                <div className={styles.up__con}>
                    <div className={styles.first}>
                        <div className={styles.selectContainer} onClick={() => setOpen((prev) => !prev)}>
                            <div className={styles.selectedValue}>
                                {selectedOption || 'Type of your debit card'}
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
                        <div className={styles.no__cards}>
                            <span>No card?</span>
                        </div>
                    </div>
                    <div className={styles.credit__debit}>
                        <InputFieldBook placeholder="Сredit or debit card number" />
                    </div>
                    <div className={styles.date}>
                        <DateInput />
                    </div>
                </div>
                <div className={styles.text__gray__con}>
                    <div className={styles.a}>
                        This information will be kept private and confidential.
                    </div>
                    <div className={styles.b}>
                        Once your booking is confirmed, the payment details will be automatically filled in for your convenience.
                    </div>
                </div>
            </div>

            <div className={styles.payment__con}>
                <div className={styles.title__payment}>
                    SAVED PAYMENT METHODS
                </div>
                <div className={styles.div__payment}>

                </div>
            </div>

            <div className={styles.privacy__polic__con}>
                <div className={styles.privacy__text}>
                    Rest assured that the payment information you enter on our site is meticulously protected to ensure your utmost security. We prioritize the safety of your transactions, employing robust encryption protocols and industry-standard security measures. With our steadfast commitment to providing a completely safe payment process, you can confidently book with us knowing that your financial information is in trusted hands
                </div>
                <div className={styles.privacy__text__under}>
                    See privacy policy
                </div>
            </div>
        </div>
    )
}

export default Payment