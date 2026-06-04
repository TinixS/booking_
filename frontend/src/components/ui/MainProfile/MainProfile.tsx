import React, { useState } from 'react';
import SwitchBtn from '../../shared/SwitchBtn/SwitchBtn';
import styles from './MainProfile.module.css';
import { CiCreditCard2, CiUser } from "react-icons/ci";
import { IoIosTrain } from "react-icons/io";
import { IoChatboxEllipsesOutline, IoBagRemoveOutline } from "react-icons/io5";
import ProfileAccount from '../ProfileAccount/ProfileAccount';
import Payment from '../Payment/Payment';
import TravelInformation from '../TravelInformation/TravelInformation';
import News from '../News/News';
import Security from '../Security/Security';

const MainProfile = () => {

    const [selectedTab, setSelectedTab] = useState('Account');


    const handleTabClick = (tabName: string) => {
        setSelectedTab(tabName);
    };

    return (
        <div className={styles.main__container}>
            <div className={styles.header__con}>
                <div className={styles.header}>
                    <div>
                        Hotel for <span className={styles.purple__header__span}>you.</span>
                    </div>
                    <img src="./flag.png" alt="flag" />
                </div>
            </div>


            <div className={styles.switch__btn__con}>
                <div className={styles.btn__con}>
                    <SwitchBtn
                        text='Account'
                        img={<CiUser />}
                        isSelected={selectedTab === 'Account'}
                        onClick={() => handleTabClick('Account')}
                    />
                    <SwitchBtn
                        text='Payment method'
                        img={<CiCreditCard2 />}
                        isSelected={selectedTab === 'Payment method'}
                        onClick={() => handleTabClick('Payment method')}
                    />
                    <SwitchBtn
                        text='Travel information'
                        img={<IoIosTrain />}
                        isSelected={selectedTab === 'Travel information'}
                        onClick={() => handleTabClick('Travel information')}
                    />
                    <SwitchBtn
                        text='Newsletters'
                        img={<IoChatboxEllipsesOutline />}
                        isSelected={selectedTab === 'Newsletters'}
                        onClick={() => handleTabClick('Newsletters')}
                    />
                    <SwitchBtn
                        text='Security'
                        img={<IoBagRemoveOutline />}
                        isSelected={selectedTab === 'Security'}
                        onClick={() => handleTabClick('Security')}
                    />
                </div>
            </div>

            <div className={styles.container}>
                <div>
                    {selectedTab === 'Account' && <ProfileAccount />}
                    {selectedTab === 'Payment method' && <Payment />}
                    {selectedTab === 'Travel information' && <TravelInformation />}
                    {selectedTab === 'Newsletters' && <News />}
                    {selectedTab === 'Security' && <Security />}
                </div>
            </div>
        </div>
    )
}

export default MainProfile;
