import Header from "../../ui/header/Header"
import MainOverview from "../../ui/MainOverview/MainOverview"



const HotelOverview = () => {
    return (
        <div>
            <Header />
            <MainOverview images={['./mainPrhoto.png', './mainPrhoto.png', './mainPrhoto.png', './mainPrhoto.png',]} />
        </div>
    )
}

export default HotelOverview