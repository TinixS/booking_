// News.jsx
import React from 'react'
import styles from './News.module.css'
import Topic from '../Topic/Topic'

const News = () => {
  return (
    <div className={styles.main__con}>
      <div className={styles.container}>
        <div className={styles.title}>
          Newsletters
        </div>
        <div className={styles.container__up}>
          <div className={styles.img__con}>
            <img src="./imgnews.png" alt="" />
          </div>
          <div className={styles.second__container__up} >
            <div className={styles.text__container__up} >
              We curate a daily selection of topics based on your interests and send them straight to your email adress.
            </div>
            <div className={styles.button__container__up}>
              <button className={styles.btn__up}>SUBSCRIBE</button>
            </div>
          </div>
        </div>

        <div className={styles.topics__container}>
          <div className={styles.up__title}>
            CHOOSE TOPICS
          </div>
          <div className={styles.topic__con}>
            <Topic img={'./topics.png'} title='Seasonal offers' text='Discover the finest offers for every season. Every season has its own uniqueness, and we are here to assist you in finding the most exceptional deals' />
            <Topic img={'./topics.png'} title='Seasonal offers' text='Discover the finest offers for every season. Every season has its own uniqueness, and we are here to assist you in finding the most exceptional deals' />
            <Topic img={'./topics.png'} title='Seasonal offers' text='Discover the finest offers for every season. Every season has its own uniqueness, and we are here to assist you in finding the most exceptional deals' />
            <Topic img={'./topics.png'} title='Seasonal offers' text='Discover the finest offers for every season. Every season has its own uniqueness, and we are here to assist you in finding the most exceptional deals' />
          </div>
        </div>

        <div className={styles.info__con}>
          <div className={styles.info__title}>
            INFO
          </div>
          <div className={styles.info__container}>
            <div className={styles.text__con__info}>
              Discover captivating travel articles crafted by our expert team. Each week, we curate the most relevant and fascinating texts on selected topics, ensuring our site users enjoy a captivating reading experience. Delve into inspiring stories, helpful travel tips, and exciting destinations to fuel your wanderlust. Stay tuned for our weekly updates and embark on a journey through our engaging articles. Happy reading!
            </div>
            <div className={styles.con__ing__info}>
              <img src="infosamolet.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default News
