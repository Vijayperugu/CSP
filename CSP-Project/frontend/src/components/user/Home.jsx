


import road from '../../assets/road.jpg'
import water from '../../assets/water.jpg'
import ligth from '../../assets/light.jpg'
import '../../style/Home.css'
import { useNavigate } from 'react-router-dom'
const Home = () => {

    const navigate = useNavigate()

    const handleNavigate =()=> navigate('/govt-schema');
    const handleNavigateTo =()=> navigate('/register');


    return (

        <>

            {/* <!-- HERO SECTION --> */}
            <section className="user-hero user-hero--with-image">
                <h1 className="user-hero__title">Welcome to Jan Sewa Portal</h1>
                <p className="user-hero__subtitle">Empowering Rural Communities</p>

                <div className="user-hero__actions">
                    <button onClick={handleNavigateTo} className="hero-btn hero-btn--primary">Register a Complaint</button>
                    <button onClick={handleNavigate}  className="hero-btn hero-btn--secondary" >View Government Schemes</button>
                </div>
            </section>

            {/* <!-- ISSUES SECTION --> */}
            <section className="user-issues">
                <h2 className="user-issues__title">Report Issues in Your Village</h2>

                <div className="user-issues__cards">

                    <div className="issue-card">
                        <img src={road} className="issue-card__image" alt="Road Issue" />
                            <p className="issue-card__label">Road Damage</p>
                    </div>

                    <div className="issue-card">
                        <img src={water} className="issue-card__image" alt="Water Issue" />
                            <p className="issue-card__label">Water Supply</p>
                    </div>

                    <div className="issue-card">
                        <img src={ligth} className="issue-card__image" alt="Street Light Issue" />
                            <p className="issue-card__label">Street Light</p>
                    </div>

                </div>
            </section>

        </>
    )
}
export default Home
