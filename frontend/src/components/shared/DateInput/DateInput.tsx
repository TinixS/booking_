import { IMask, IMaskInput } from 'react-imask';
import styles from './DateInput.module.css';

const DateInput = () => {
    return (
        <IMaskInput
            className={styles.input}
            placeholder="Month | Date"
            mask={[
                {
                    mask: 'MM | dd.MM.yyyy',
                    blocks: {
                        MM: {
                            mask: IMask.MaskedRange,
                            from: 1,
                            to: 12,
                            maxLength: 2,
                        },
                        dd: {
                            mask: IMask.MaskedRange,
                            from: 1,
                            to: 31,
                            maxLength: 2,
                        },
                        yyyy: {
                            mask: IMask.MaskedRange,
                            from: 2000,
                            to: 2050,
                        },
                    },
                },
            ]}
            lazy={false}
            autofix={true}
            overwrite={true}
        />
    );
};

export default DateInput;
