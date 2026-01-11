import { useParams, Link } from 'react-router-dom';
import { restaurants } from '../data/restaurants';
import classes from './RestaurantDetail.module.css';
import { MapPin, ArrowLeft, Star, Flame, Droplet, Wind, Utensils } from 'lucide-react';

const RestaurantDetail = () => {
    const { id } = useParams();
    const restaurant = restaurants.find(r => r.id === parseInt(id));

    if (!restaurant) {
        return <div className={`container ${classes.notFound}`}>Restaurant not found.</div>;
    }

    return (
        <div className={classes.page}>
            <div className={classes.hero}>
                <img src={restaurant.image} alt={restaurant.name} className={classes.heroImage} />
                <div className={classes.heroOverlay}>
                    <div className="container">
                        <Link to="/restaurants" className={classes.backLink}>
                            <ArrowLeft size={20} /> Back to List
                        </Link>
                        <h1 className={classes.name}>{restaurant.name}</h1>
                        <div className={classes.areaTag}>
                            <MapPin size={16} /> {restaurant.address}
                        </div>
                    </div>
                </div>
            </div>

            <div className={`container ${classes.content}`}>
                <div className={classes.mainColumn}>
                    <section className={classes.section}>
                        <div className={classes.ratingHeader}>
                            <div className={classes.ratingParams}>
                                <div className={classes.mainRating}>
                                    <span className={classes.ratingLabel}>総合評価</span>
                                    <div className={classes.stars}>
                                        <Star size={24} fill="#D4A373" color="#D4A373" />
                                        <span>{restaurant.rating}</span>
                                    </div>
                                </div>
                                <div className={classes.spiciness}>
                                    <span className={classes.ratingLabel}>辛さ</span>
                                    <div className={classes.flames}>
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Flame
                                                key={i}
                                                size={18}
                                                color={i < restaurant.spiciness ? "#E63946" : "#E0E0E0"}
                                                fill={i < restaurant.spiciness ? "#E63946" : "none"}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className={classes.description}>{restaurant.description}</p>

                        <div className={classes.detailsGrid}>
                            <div className={classes.detailItem}>
                                <div className={classes.detailIcon}><Wind size={20} /></div>
                                <div className={classes.detailInfo}>
                                    <span>Garlic</span>
                                    <div className={classes.barContainer}>
                                        <div className={classes.bar} style={{ width: `${(restaurant.details?.garlic || 0) * 20}%` }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className={classes.detailItem}>
                                <div className={classes.detailIcon}><Droplet size={20} /></div>
                                <div className={classes.detailInfo}>
                                    <span>Oil</span>
                                    <div className={classes.barContainer}>
                                        <div className={classes.bar} style={{ width: `${(restaurant.details?.oil || 0) * 20}%` }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className={classes.detailItem}>
                                <div className={classes.detailIcon}><span style={{ fontSize: '20px', fontWeight: 'bold' }}>S</span></div>
                                <div className={classes.detailInfo}>
                                    <span>Salt</span>
                                    <div className={classes.barContainer}>
                                        <div className={classes.bar} style={{ width: `${(restaurant.details?.salt || 0) * 20}%` }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className={classes.detailItem}>
                                <div className={classes.detailIcon}><Utensils size={20} /></div>
                                <div className={classes.detailInfo}>
                                    <span>Volume</span>
                                    <div className={classes.barContainer}>
                                        <div className={classes.bar} style={{ width: `${(restaurant.details?.volume || 0) * 20}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {restaurant.gallery && restaurant.gallery.length > 0 && (
                        <section className={classes.section}>
                            <h2 className={classes.sectionTitle}>Gallery</h2>
                            <div className={classes.galleryGrid}>
                                {restaurant.gallery.map((img, index) => (
                                    <img key={index} src={img} alt={`${restaurant.name} ${index + 1}`} className={classes.galleryImage} />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetail;
