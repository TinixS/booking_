import type React from 'react';
import style from './btnRegSig.module.css'

type btnProps = {
    text: string;
    disabled: boolean;
    onClick: () => void;
}

const BtnRegSig: React.FC<btnProps> = ({ text, onClick, disabled }) => {
    return (
        <button className={disabled ? style.btn : style.btn__ready} onClick={onClick}>
            {text}
        </button>
    )
}

export default BtnRegSig