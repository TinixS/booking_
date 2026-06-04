import type React from 'react';
import styles from './OptionsCard.module.css'

type OptionsCardProps = {
    img: string;
    option: string;
    img2: string;
}

const OptionsCard: React.FC<OptionsCardProps> = ({ img, option, img2 }) => {
    return (
        <div className={styles.main__container}>
            <div className={styles.container}>
                <div className={styles.img__con}>
                    <img src={img} alt="" />
                </div>
                <div className={styles.option}>
                    {option}
                </div>
                <div className={styles.img__con2}>
                    <img src={img2} alt="" />
                </div>
            </div>
        </div>
    )
}

export default OptionsCard