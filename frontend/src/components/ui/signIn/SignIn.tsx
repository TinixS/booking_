import styles from './signin.module.css'
import InputField from '../../shared/inputFields/InputField'
import BtnRegSig from '../../shared/btnRegSig/BtnRegSig'
import React, { useEffect, useState } from 'react'
import Register from '../register/Register' 

interface SignInProps {
    isOpen: boolean
    onClose: () => void
}

const SignIn: React.FC<SignInProps> = ({ isOpen, onClose }) => {
    const [isDisabled, setIsDisabled] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showRegister, setShowRegister] = useState(false)

    useEffect(() => {
        if (email.trim() && password.trim()) {
            setIsDisabled(false)
        } else {
            setIsDisabled(true)
        }
    }, [email, password])

    useEffect(() => {
        if (!isOpen) {
            setEmail('')
            setPassword('')
            setShowRegister(false)
        }
    }, [isOpen])

    const handleSubmit = () => {
        console.log(email)
        console.log(password)
    }

    const handleModalClick = (e: React.MouseEvent) => {
        e.stopPropagation()
    }

    const handleRegisterClick = () => {
        setShowRegister(true)
    }

    if (!isOpen) return null

    return (
        <>
            {!showRegister ? (
                <div className={styles.main__container} onClick={onClose}>
                    <div className={styles.container} onClick={handleModalClick}>
                        <div className={styles.header}>
                            <div className={styles.text}>Sign In</div>
                            <button className={styles.close} onClick={onClose}>
                                <img src="/closeBtn.png" alt="close" />
                            </button>
                        </div>
                        <div className={styles.fields__container}>
                            <InputField
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <InputField
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div className={styles.btn__container}>
                                <BtnRegSig text="Continue" disabled={isDisabled} onClick={handleSubmit} />
                                <div className={styles.under__btn}>
                                    Do not have an account?{' '}
                                    <span onClick={handleRegisterClick} className={styles.span}>
                                        Register
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.other__sign__in}></div>
                    </div>
                </div>
            ) : (
                <Register isOpen={isOpen} onClose={onClose} />
            )}
        </>
    )
}

export default SignIn
