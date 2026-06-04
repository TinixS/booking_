import React from 'react'
import styles from './Security.module.css'

import InputFieldBook from '../../shared/InputFieldBook/InputFieldBook'


const Security = () => {
    return (
        <div className={styles.main__con}>
            <div className={styles.title__main}>Security</div>
            <div className={styles.container}>
                <div className={styles.input__container}>
                    <div className={styles.input__con}>
                        <div className={styles.first}>
                            <InputFieldBook placeholder='debra.holt@example.com' value='' />
                            <span className={styles.span}>
                                Is it still your email address?
                            </span>
                            <span className={styles.span__purple}>
                                Change
                            </span>
                        </div>
                        <div className={styles.second}>
                            <InputFieldBook placeholder='(219) 555-0114' value='' />
                            <span className={styles.span}>
                                Is it still your email address?
                            </span>
                            <span className={styles.span__purple}>
                                Change
                            </span>
                        </div>
                        <div className={styles.third}>
                            <InputFieldBook placeholder='••••••••••••••••••••' value='' />
                            <span className={styles.span}>
                                Is it still your email address?
                            </span>
                            <span className={styles.span__purple}>
                                Restore password
                            </span>
                        </div>
                    </div>
                </div>
                <div className={styles.textss}>
                    <div className={styles.first__text}>
                        When booking hotel rooms online, it is essential to pay attention to the privacy policy of the website. The privacy policy outlines how your personal information is collected, used, and protected by the booking platform. By reading the privacy policy, you can ensure that your data is handled responsibly and in line with your expectation
                    </div>
                    <div className={styles.second__text}>
                        The privacy policy provides valuable insights into what information is being collected during the booking process. It may include details such as your name, contact information, payment details, and preferences. Understanding how this information is utilized by the website is crucial in maintaining your privacy and security.
                    </div>
                    <div className={styles.third__text}>
                        Additionally, the privacy policy often specifies how your data is shared with third parties, if at all. It informs you about any partnerships or service providers involved in the booking process and how they handle your information. This transparency allows you to make informed decisions about sharing your personal data.
                        By familiarizing yourself with the privacy policy, you can gain peace of mind knowing that your personal information is being handled responsibly. It helps you stay informed about your rights and empowers you to make informed choices when booking hotel rooms online. Remember, your privacy matters, and taking a few moments to read the privacy policy can go a long way in ensuring a safe and secure booking experience
                    </div>
                </div>
                <div className={styles.last__con}>
                    See privacy policy
                </div>
            </div>
        </div>
    )
}

export default Security