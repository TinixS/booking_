import React from 'react'
import styles from './Topic.module.css'


type topicProps = {
    img: string;
    text: string
    title: string
}



const Topic: React.FC<topicProps> = ({ img, text, title }) => {
    return (
        <div className={styles.main__con}>

            <div className={styles.container}>
                <div className={styles.img}>
                    <img src={img} alt="" />
                </div>
                <div className={styles.title}>
                    {title}
                </div>
                <div className={styles.text}>
                    {text}
                </div>
            </div>
        </div>
    )
}

export default Topic