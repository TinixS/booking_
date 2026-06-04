import React, { useState } from 'react';
import styles from './LeftSideBlock.module.css';

const LeftSideBlock = () => {
    const [maxPrice, setMaxPrice] = useState(230);
    const min = 76;
    const max = 10000;

    const [selectedRatings, setSelectedRatings] = useState(null);
    const [selectedPopular, setSelectedPopular] = useState(null);
    const [selectedStars, setSelectedStars] = useState(null);
    const [selectedNear, setSelectedNear] = useState(null);
    const [selectedFacilities, setSelectedFacilities] = useState(null);
    const [selectedHotelType, setSelectedHotelType] = useState(null);
    const [selectedChain, setSelectedChain] = useState(null);

    const handleToggle = (selected, setSelected, value) => {
        setSelected(prev => (prev === value ? null : value));
    };

    const renderRadioList = (items, selected, setSelected, groupName, renderContent) => (
        <form className={styles.rating__list}>
            {items.map((item, i) => (
                <label className={styles.label} key={i}>
                    <input
                        type="radio"
                        name={groupName}
                        checked={selected === item.value}
                        onClick={() => handleToggle(selected, setSelected, item.value)}
                        readOnly
                    />
                    <span className={styles.input__text}>
                        {renderContent ? renderContent(item) : item.label}
                    </span>
                </label>
            ))}
        </form>
    );

    return (
        <div className={styles.wrapper}>

          
            <div className={styles.price__container}>
                <div className={styles.price__title}>Price</div>
                <div className={styles.counter}>
                    <div className={styles.price}>
                        <div className={styles.price__min}>{min}$ night</div>
                        <div className={styles.price__max}>{maxPrice}$ night</div>
                    </div>
                    <input
                        type="range"
                        min={min}
                        max={max}
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(+e.target.value)}
                        className={styles.slider}
                    />
                </div>
            </div>

            <div className={styles.poloskaa}></div>

          
            <div className={styles.input__container}>
                <input type="text" className={styles.input} placeholder="Attractions near..." />
                <img src="./lupa2.png" alt="" />
            </div>

            <div className={styles.poloskaa}></div>

          
            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Rating</div>
                {renderRadioList(
                    [
                        { label: '9+', value: '9' },
                        { label: '8+', value: '8' },
                        { label: '7+', value: '7' },
                        { label: '6+', value: '6' },
                    ],
                    selectedRatings,
                    setSelectedRatings,
                    'rating'
                )}
            </div>

            <div className={styles.poloskaa}></div>

         
            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Popular</div>
                {renderRadioList(
                    [
                        { label: 'City centre', value: 'center' },
                        { label: 'Popular places', value: 'places' },
                        { label: 'Best rating', value: 'best' },
                    ],
                    selectedPopular,
                    setSelectedPopular,
                    'popular'
                )}
            </div>

            <div className={styles.poloskaa}></div>

          
            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Stars</div>
                {renderRadioList(
                    [5, 4, 3, 2, 1].map(num => ({
                        label: `${num} Stars`,
                        value: String(num),
                        stars: num
                    })),
                    selectedStars,
                    setSelectedStars,
                    'stars',
                    (item) => (
                        <>
                            {Array.from({ length: item.stars }).map((_, i) => (
                                <img src="./litleStar.png" alt="" key={i} />
                            ))}
                        </>
                    )
                )}
            </div>

            <div className={styles.poloskaa}></div>

         
            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Near</div>
                {renderRadioList(
                    [
                        { label: 'Metro', value: 'metro' },
                        { label: 'Airoport', value: 'airport' },
                        { label: 'Station', value: 'station' },
                    ],
                    selectedNear,
                    setSelectedNear,
                    'near'
                )}
            </div>

            <div className={styles.poloskaa}></div>

         
            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Facilities</div>
                {renderRadioList(
                    [
                        { label: 'Wi-Fi', value: 'wifi' },
                        { label: 'Restaurants', value: 'restaurants' },
                        { label: '24/7', value: '24' },
                        { label: 'Food in the hotel', value: 'food' },
                        { label: 'Bar', value: 'bar' },
                        { label: "Children's area", value: 'children' },
                    ],
                    selectedFacilities,
                    setSelectedFacilities,
                    'facilities'
                )}
            </div>

            <div className={styles.poloskaa}></div>


            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Type of hotel</div>
                {renderRadioList(
                    [
                        { label: 'Motel', value: 'motel' },
                        { label: 'Resort', value: 'resort' },
                        { label: 'Inn', value: 'inn' },
                        { label: 'All-suite', value: 'suite' },
                        { label: 'Conference center', value: 'conf' },
                        { label: 'Extended stay', value: 'ext' },
                        { label: 'Boutique', value: 'boutique' },
                        { label: 'Bunkhous', value: 'bunk' },
                        { label: 'Bed and breakfasts', value: 'bnb' },
                    ],
                    selectedHotelType,
                    setSelectedHotelType,
                    'hotelType'
                )}
            </div>

            <div className={styles.poloskaa}></div>


            <div className={styles.rating__list__con}>
                <div className={styles.rating__title}>Chain hotels</div>
                {renderRadioList(
                    [
                        { label: 'Sapphire Suites', value: 'sapphire' },
                        { label: 'Ocean View Hotel', value: 'ocean' },
                        { label: 'Sunflower Resort', value: 'sunflower' },
                        { label: 'Starlight Lodge', value: 'starlight' },
                        { label: 'Paradise Plaza', value: 'paradise' },
                        { label: 'Golden Sands Inn', value: 'golden' },
                        { label: 'Moonlight Manor', value: 'moonlight' },
                        { label: 'Sunset Suites', value: 'sunset' },
                        { label: 'Skyline Hotel', value: 'skyline' },
                    ],
                    selectedChain,
                    setSelectedChain,
                    'chain'
                )}
            </div>

        </div>
    );
};

export default LeftSideBlock;
