import React, { useEffect, useState } from 'react'
import styles from './register.module.css'
import InputField from '../../shared/inputFields/InputField'
import BtnRegSig from '../../shared/btnRegSig/BtnRegSig'

interface SignInProps {
    isOpen: boolean
    onClose: () => void
}

const Register: React.FC<SignInProps> = ({ isOpen, onClose }) => {
    const [isDisabled, setIsDisabled] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [repeatPasword, setRepeatPassword] = useState('')

    useEffect(() => {
        if (email.trim() && password.trim() && repeatPasword.trim()) {
            setIsDisabled(false)
        } else {
            setIsDisabled(true)
        }
    }, [email, password, repeatPasword])

    useEffect(() => {
        if (!isOpen) {
            setEmail('')
            setPassword('')
        }
    }, [isOpen])

    const handleSubmit = () => {
        console.log(email)
        console.log(password)
    }

    if (!isOpen) return null

    const handleModalClick = (e: React.MouseEvent) => {
        e.stopPropagation()
    }

    return (
        <div className={styles.main__container} onClick={onClose}>
            <div className={styles.container} onClick={handleModalClick}>
                <div className={styles.header}>
                    <div className={styles.text}>Register</div>
                    <button className={styles.close} onClick={onClose}>
                        <img src="/closeBtn.png" alt="close" />
                    </button>
                </div>
                <div className={styles.fields__container}>
                    <div className={styles.email__container}>
                        <InputField
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <div className={styles.text__under__email}>
                            We will send you an email to confirm your
                            email address
                        </div>
                    </div>


                    <InputField
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        showCounter={true}
                    />

                    <div className='repeat__password__container'>
                        <InputField
                            placeholder="Repeat password"
                            value={repeatPasword}
                            onChange={(e) => setRepeatPassword(e.target.value)}
                            showCounter={true}
                        />
                        <div className={styles.repeat__password__text}>
                            *Get acquainted with our <span className={styles.text__my}>Privacy policy</span>
                        </div>
                    </div>


                    <div className={styles.btn__container}>
                        <BtnRegSig text="Continue" disabled={isDisabled} onClick={handleSubmit} />
                    </div>
                </div>
                <div className={styles.other__sign__in}></div>
            </div>
        </div>
    )
}


export default Register