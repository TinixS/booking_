import { useState } from 'react';
import styles from './TravelInformation.module.css';

const TravelInformation = () => {
    const [selectedItems, setSelectedItems] = useState<string[]>([]);

    const toggleSelection = (label: string) => {
        setSelectedItems(prev =>
            prev.includes(label) ? prev.filter(item => item !== label) : [...prev, label]
        );
    };

    const renderListItem = (label: string) => (
        <li key={label} className={styles.li} onClick={() => toggleSelection(label)}>
            <span className={`${styles.radio} ${selectedItems.includes(label) ? styles.checked : ''}`}></span>
            {label}
        </li>
    );

    return (
        <div className={styles.main__con__con}>
            <div className={styles.title__con}>Travel information</div>
            <div className={styles.ale_ale}>
                <div className={styles.main__con}></div>

                <div className={styles.mobile}>
                    <div className={styles.down__container}>
                        <div className={styles.first__down__container}>
                            With this information at hand, we can tailor the best deals specifically for you and provide highlighted details in the hotel descriptions to ensure you have all the important information.
                        </div>
                        <div className={styles.second__down__container}>
                            Select the services that you prioritize
                        </div>
                    </div>
                </div>
                <div className={styles.con__container}>
                    <div className={styles.column}>
                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./muzhik.png" alt="" />
                                </div>
                                <div className={styles.text}>General</div>
                            </div>
                            <ul className={styles.ul}>
                                {[
                                    'Shuttle service', 'Additional charge', 'Grocery deliveries',
                                    'Minimarket on site', 'Designated smoking area', 'Air conditioning',
                                    'Mosquito net', 'Wake-up service', 'Heating',
                                    'Interconnected room(s) available', 'Lift', 'Family rooms',
                                    'Barber/beauty shop', 'Additional charge', 'Non-smoking rooms',
                                    'Wake up service/Alarm clock', 'Shuttle service', 'Room service'
                                ].map(renderListItem)}
                            </ul>
                        </nav>

                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./Accessibility.png" alt="" />
                                </div>
                                <div className={styles.text}>Accessibility</div>
                            </div>
                            <ul className={styles.ul}>
                                {[
                                    'Upper floors accessible by stairs only',
                                    'Upper floors accessible by elevator'
                                ].map(renderListItem)}
                            </ul>
                        </nav>

                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./langauge.png" alt="" />
                                </div>
                                <div className={styles.text}>Languages spoken</div>
                            </div>
                            <ul className={styles.ul}>
                                {['English', 'Russian', 'Ukrainian'].map(renderListItem)}
                            </ul>
                        </nav>
                    </div>

                    <div className={styles.column}>
                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./parking.png" alt="" />
                                </div>
                                <div className={styles.text}>Parking</div>
                            </div>
                            <ul className={styles.ul}>
                                {['Shuttle service'].map(renderListItem)}
                            </ul>
                        </nav>

                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./zvonok.png" alt="" />
                                </div>
                                <div className={styles.text}>Reception services</div>
                            </div>
                            <ul className={styles.ul}>
                                {[
                                    'Fire extinguishers', 'CCTV outside property',
                                    'CCTV in common areas', 'Smoke alarms', 'Security alarm',
                                    'Key card access', '24-hour security', 'Safety deposit box'
                                ].map(renderListItem)}
                            </ul>
                        </nav>

                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./whatermaschine.png" alt="" />
                                </div>
                                <div className={styles.text}>Cleaning services</div>
                            </div>
                            <ul className={styles.ul}>
                                {['Daily housekeeping', 'Laundry', 'Additional charge'].map(renderListItem)}
                            </ul>
                        </nav>

                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./dvaCheloveka.png" alt="" />
                                </div>
                                <div className={styles.text}>Entertainment and family services</div>
                            </div>
                            <ul className={styles.ul}>
                                {['Kids\' outdoor play equipment'].map(renderListItem)}
                            </ul>
                        </nav>

                        <nav className={styles.nav__general}>
                            <div className={styles.title}>
                                <div className={styles.img__con}>
                                    <img src="./shild.png" alt="" />
                                </div>
                                <div className={styles.text}>Safety & security</div>
                            </div>
                            <ul className={styles.ul}>
                                {[
                                    'Invoice provided', 'Private check-in/check-out',
                                    'Concierge service', 'Luggage storage',
                                    'Express check-in/check-out', '24-hour front desk'
                                ].map(renderListItem)}
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className={styles.desktop}>
                    <div className={styles.down__container}>
                        <div className={styles.first__down__container}>
                            With this information at hand, we can tailor the best deals specifically for you and provide highlighted details in the hotel descriptions to ensure you have all the important information.
                        </div>
                        <div className={styles.second__down__container}>
                            Select the services that you prioritize
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default TravelInformation;
