import { Link } from 'react-router-dom';
import classes from './Home.module.css';
import heroImage from '../assets/hero.png';
import { ArrowRight } from 'lucide-react';
import { restaurants } from '../data/restaurants';

const Home = () => {
    // Get the latest 3 restaurants
    const latestRestaurants = restaurants.slice(0, 3);

    return (
        <div className={classes.home}>
            {/* Hero Section */}
            <section className={classes.hero}>
                <div className={classes.heroImageContainer}>
                    <img src={heroImage} alt="Delicious Peperoncino" className={classes.heroImage} />
                    <div className={classes.heroOverlay}>
                        <div className={classes.heroContent}>
                            <h1 className={classes.heroTitle}>
                                <span className="text-serif">No PePe, No LIFE.</span>
                            </h1>
                            <p className={classes.heroSubtitle}>
                                究極のペペロンチーノを求めて、<br />
                                全国を巡る旅の記録。
                            </p>
                            <Link to="/restaurants" className={classes.heroButton}>
                                レポートを見る <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Concept Section */}
            <section className={`container ${classes.section}`}>
                <div className={classes.concept}>
                    <h2 className={`text-serif ${classes.sectionTitle}`}>Concept</h2>
                    <p className={classes.conceptText}>
                        シンプルだからこそ、嘘がつけない。<br />
                        にんにく、オリーブオイル、赤唐辛子。<br />
                        たった3つの食材が織りなす無限の小宇宙。<br />
                        <br />
                        「ペペロンチーノ研究所」は、<br />
                        所長が実際に足を運び、舌で確かめた<br />
                        至高の一皿を記録・発信するアーカイブサイトです。
                    </p>
                </div>
            </section>

            {/* Latest Updates */}
            <section className={`container ${classes.section}`}>
                <div className={classes.latestHeader}>
                    <h2 className={`text-serif ${classes.sectionTitle}`}>Latest Reports</h2>
                    <Link to="/restaurants" className={classes.viewAll}>View All</Link>
                </div>
                <div className={classes.grid}>
                    {latestRestaurants.map((restaurant) => (
                        <Link to={`/restaurants/${restaurant.id}`} key={restaurant.id} className={classes.card}>
                            <div className={classes.cardImage}>
                                <img src={restaurant.image} alt={restaurant.name} />
                            </div>
                            <div className={classes.cardContent}>
                                <span className={classes.cardDate}>Latest Update</span>
                                <h3 className={classes.cardTitle}>{restaurant.name}</h3>
                                <p className={classes.cardLocation}>{restaurant.area}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
