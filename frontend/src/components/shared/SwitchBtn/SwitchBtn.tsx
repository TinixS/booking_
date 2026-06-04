import React from 'react'
import styles from './SwitchBtn.module.css'

type switchBtnProps = {
    text: string;
    img?: React.ReactNode;
    isSelected: boolean;
    onClick?: () => void; 
}

const SwitchBtn: React.FC<switchBtnProps> = ({ text, img, isSelected, onClick }) => {
    return (
        <button
            className={isSelected ? styles.btn__on : styles.btn__off}
            onClick={onClick}
            type="button"
        >
            <span>{text}</span>
            <span className={styles.icon}>{img}</span>
        </button>
    );
};

export default SwitchBtn