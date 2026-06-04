import type React from 'react'
import styles from './InputFieldBook.module.css'

type InputProps = {
    placeholder: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const InputFieldBook: React.FC<InputProps> = ({ placeholder, value, onChange}) => {

    const max = 50

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.length <= max) {
            onChange(e)
        }
    }


    return (
        <div className={styles.wrapper}>
            <div className={styles.inputWrapper}>
                <input
                    className={styles.input}
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                />
            </div>
        </div>
    )
}

export default InputFieldBook