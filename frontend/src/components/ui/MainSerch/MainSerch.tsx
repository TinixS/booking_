import { useState } from 'react'
import Card from '../card/Card'
import LeftSideBlock from '../LeftSideBlock/LeftSideBlock'
import Panel from '../Panel/Panel'
import RightSideBlock from '../RightSideBlock/RightSideBlock'
import styles from './MainSerch.module.css'


const MainSerch = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        setIsOpen(prev => !prev);
    };






    return (
        <div className={styles.main__container}>

            <div className={styles.background}>
            </div>
            <div className={styles.container}>
                <div className={styles.container__panel}>
                    <div className={styles.panel}>
                        <Panel />
                    </div>
                </div>

                <div className={styles.cards__container}>
                    <Card img='./medalstar.png' text='Suppliers 60+' alt='' />
                    <Card img='./link21.png ' text='Match 756' alt='' />
                    <Card img='./buildings2.png' text='Hotels 1323' alt='' />
                </div>



                <div className={styles.container__two__block}>
                    <div className={styles.pustoy__con}>
                        <div className={styles.mobile__left__side} onClick={toggleSidebar}>
                            <div className={styles.left__side__container}>
                                <div className={styles.mobile__settings}>Filter</div>
                                <img className={styles.img__mobile} src="./set.png" alt="" />
                            </div>
                            {isOpen && <LeftSideBlock />}
                        </div>

                        <div className={styles.pustoy}>
                            See the map
                            <img src="/location.png" alt="" />
                        </div>

                        <div className={styles.desktop__left__side}>
                            <div className={styles.left__side__container}>
                                <LeftSideBlock />
                            </div>
                        </div>


                    </div>

                    <div className={styles.right__side__container}>
                        <RightSideBlock
                            img='/pravilna.png'
                            hotelName={'Синигал'}
                            quantityOfStars='quantityOfStars'
                            category={['ослы', 'ещё ослы', 'и ещё ослы']}
                            text='text'
                            assessments='10'
                            assessmentsText='assessmentsText'
                            price='10000'
                            place='aleee'
                        />

                    </div>
                </div>
            </div>



        </div>
    )
}

export default MainSerch