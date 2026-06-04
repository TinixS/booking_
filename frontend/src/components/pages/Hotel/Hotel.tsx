import React from 'react'
import Header from '../../ui/header/Header'
import MainSerch from '../../ui/MainSerch/MainSerch'
import Footer from '../../ui/Footer/Footer'
import styles from './Hotel.module.css'

const Hotel = () => {
    return (
        <div>
            <Header />
            <MainSerch />
            <div className={styles.footer}>
                <Footer />
            </div>

        </div>
    )
}

export default Hotel