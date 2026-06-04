import React from 'react'
import styles from  './InputSerch.module.css'


type inputProps = {
    name: string;
}

const InputSerch:React.FC<inputProps> = () => {
    return (
        <div>
            <input
            className={styles.input}
            type="text"
            />
        </div>
    )
}

export default InputSerch