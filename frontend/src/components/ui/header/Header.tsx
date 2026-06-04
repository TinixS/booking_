import React, { useState } from 'react'
import styles from './header.module.css'
import SignIn from '../signIn/SignIn'
import Register from '../register/Register'

const Header = () => {
    const [isSignInOpen, setIsSignInOpen] = useState(false)
    const [isRegisterOpen, setIsRegisterOpen] = useState(false)

    const openSignIn = () => {
        setIsSignInOpen(true)
        setIsRegisterOpen(false)
    }
    const closeSignIn = () => setIsSignInOpen(false)

    const openRegister = () => {
        setIsRegisterOpen(true)
        setIsSignInOpen(false)
    }

    const closeRegister = () => setIsRegisterOpen(false)

    return (
        <div className='main__container'>
            <div className={styles.container}>

                <div className={styles.left__container}>
                    <div className={styles.logo__text}>
                        Hotel for <span className={styles.span}>you.</span>
                    </div>
                </div>

                <div className={styles.right__container}>
                    <div className={styles.right__lan__reg}>
                        <div className={styles.langauge__logo}>
                            <img src="/Ellipse 7.png" alt="" />
                        </div>

                        <button className={styles.left__btn} onClick={openRegister}>
                            Register
                        </button>
                    </div>



                    <div className={styles.right__user}>
                        <div className={styles.langauge__logo__a}>
                            <img src="/Ellipse 7.png" alt="" />
                        </div>
                        <button className={styles.right__btn} onClick={openSignIn}>
                            <span className={styles.no__adap__span}>Sign in</span>
                            <span className={styles.adap__span}>Account</span>
                            <span className={styles.circle}>
                                <img src="/Vector.png" alt="" />
                            </span>
                        </button>
                    </div>



                </div>
            </div>

            <Register isOpen={isRegisterOpen} onClose={closeRegister} />
            <SignIn isOpen={isSignInOpen} onClose={closeSignIn} />
        </div>
    )
}

export default Header
