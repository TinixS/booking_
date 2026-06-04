import React from 'react'
import styles from './Information.module.css'
import Card from '../card/Card'


const Information = () => {
    return (
        <div className={styles.main__con}>
            <div className={styles.title}>
                IMPORTANT INFORMATION
            </div>
            <div className={styles.cards__con}>
                <Card img='./Clock2.png' alt='' text='Check-in time from 15:00 to 23:00' />
                <Card img='./bed2.png' alt='' text='Maximum number of extra beds 1' />
                <Card img='./muz.png' alt='' text='City center 45 m' />
                <Card img='./train.png' alt='' text='Train station 356 m Airport 543 m' />
                <Card img='./pet2.png' alt='' text='Pets are allowed No extra charge' />


            </div>
        </div>
    )
}

export default Information