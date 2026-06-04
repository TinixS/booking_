import styles from './inputFields.module.css'
import React from 'react'

type InputProps = {
  placeholder: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  showCounter?: boolean
}

const InputField: React.FC<InputProps> = ({ placeholder, value, onChange, showCounter }) => {
  const max = 50

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length <= max) {
      onChange(e)
    }
  }

  const isLimitReached = value.length === max

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrapper}>
        <input
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
        />
        {showCounter && (
          <div className={`${styles.counterInside} ${isLimitReached ? styles.limitReached : ''}`}>
            {value.length}/{max}
          </div>
        )}
      </div>
    </div>
  )
}

export default InputField
