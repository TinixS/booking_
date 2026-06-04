
import { useState } from 'react';
import styles from './Footer.module.css'


const footerSections = [
    {
        title: 'Places',
        items: ['Countries', 'Regions', 'Cities', 'Districts', 'Airports', 'Hotels', 'Places of interest']
    },
    {
        title: 'Destinations',
        items: ['Homes', 'Apartments', 'Resorts', 'Villas', 'Hostels', 'B&Bs', 'Guest houses']
    },
    {
        title: 'Homes',
        items: ['Unique places to stay', 'All destinations', 'All flight destinations', 'All car hire locations', 'Discover', 'Reviews', 'Awards']
    },
    {
        title: 'Transport',
        items: ['Car hire', 'Flight finder', 'Restaurant reservations', 'For Travel Agents']
    },
    {
        title: 'Сommon questions and information',
        items: [
            'Coronavirus (COVID-19)', 'FAQs About', 'Booking.com Customer', 'Service help Partner',
            'help Careers', 'Sustainability Press', 'centre Safety resource', 'centre Investor relations',
            'Terms & Conditions', 'Partner dispute How we', 'work Privacy & Cookie',
            'Statement MSA', 'Statement Corporate', 'contact We Price Match'
        ]
    }
];


const Footer = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleSection = (index: number) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className={styles.main__container}>
            <div className={styles.container__mobile}>
                {footerSections.map((section, index) => (
                    <div key={index}>
                        <div className={styles.open__pan} onClick={() => toggleSection(index)}>
                            <span className={styles.mobile__span}>{section.title}</span>
                            <img
                                className={`${styles.img__mobile} ${openIndex === index ? styles.rotated : ''}`}
                                src="./strelkaaaniz.png"
                                alt="toggle"
                            />
                        </div>
                        {openIndex === index && (
                            <ul className={styles.mobile__list}>
                                {section.items.map((item, idx) => (
                                    <li key={idx} className={styles.mobile__item}>{item}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
                <div className={styles.last__con__mobile}>
                    <div>
                        Support
                    </div>
                    <div>
                        Privacy policy
                    </div>

                </div>
            </div>


            <div className={styles.container}>
                <nav className={styles.nav}>
                    <ul className={styles.list}>
                        <li>Countries</li>
                        <li>Regions</li>
                        <li>Cities</li>
                        <li>Districts</li>
                        <li>Airports</li>
                        <li>Hotels</li>
                        <li>Places of interest</li>
                    </ul>
                </nav>

                <nav className={styles.nav}>
                    <ul>
                        <li>Homes</li>
                        <li>Apartments</li>
                        <li>Resorts</li>
                        <li>Villas</li>
                        <li>Hostels</li>
                        <li>B&Bs</li>
                        <li>Guest houses</li>
                    </ul>
                </nav>

                <nav className={styles.nav}>
                    <ul>
                        <li>Unique places to stay</li>
                        <li>All destinations</li>
                        <li>All flight destinations </li>
                        <li>All car hire locations</li>
                        <li>Discover</li>
                        <li>Reviews</li>
                        <li>Awards</li>
                    </ul>
                </nav>

                <nav className={styles.nav}>
                    <ul>
                        <li>Car hire</li>
                        <li>Flight finder</li>
                        <li>Restaurant reservations</li>
                        <li>For Travel Agents</li>
                    </ul>
                </nav>

                <nav className={styles.nav}>
                    <ul>
                        <li>Coronavirus (COVID-19)</li>
                        <li>FAQs About</li>
                        <li>Booking.com Customer</li>
                        <li>Service help Partner</li>
                        <li>help Careers</li>
                        <li>Sustainability Press</li>
                        <li>centre Safety resource</li>
                        <li>centre Investor relations</li>
                        <li>Terms & Conditions</li>
                        <li>Partner dispute How we</li>
                        <li>work Privacy & Cookie</li>
                        <li>Statement MSA</li>
                        <li>Statement Corporate</li>
                        <li>contact We Price Match</li>
                    </ul>
                </nav>

            </div>
        </div>
    )
}

export default Footer