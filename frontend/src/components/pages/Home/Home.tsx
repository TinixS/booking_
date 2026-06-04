import Footer from '../../ui/Footer/Footer'
import Header from '../../ui/header/Header'
import Main from '../../ui/main/Main'
import styles from './Home.module.css'

const Home = () => {
  return (
    <div className={styles.main__con}>
      <Header />
      <Main />
      <div className={styles.palka}>
      </div>
      <Footer />
    </div>


  )
}

export default Home