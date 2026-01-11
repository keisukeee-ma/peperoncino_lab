import { Link } from 'react-router-dom';
import { MapPin, Star, Flame } from 'lucide-react';
import classes from './RestaurantCard.module.css';

const RestaurantCard = ({ restaurant }) => {
    return (
        <Link to={`/restaurants/${restaurant.id}`} className={classes.card}>
            <div className={classes.imageContainer}>
                <img src={restaurant.image} alt={restaurant.name} className={classes.image} loading="lazy" />
                <span className={classes.areaTag}>{restaurant.area}</span>
            </div>
            <div className={classes.content}>
                <div className={classes.header}>
                    <h3 className={classes.name}>{restaurant.name}</h3>
                    <div className={classes.rating}>
                        <Star size={14} fill="#D4A373" color="#D4A373" />
                        <span>{restaurant.rating}</span>
                    </div>
                </div>

                <p className={classes.comment}>{restaurant.comment}</p>

                <div className={classes.footer}>
                    <div className={classes.info}>
                        <MapPin size={14} />
                        <span>{restaurant.address}</span>
                    </div>
                    <div className={classes.meta}>
                        <span className={classes.price}>{restaurant.priceRange}</span>
                        <div className={classes.spiciness}>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Flame
                                    key={i}
                                    size={12}
                                    color={i < restaurant.spiciness ? "#E63946" : "#E0E0E0"}
                                    fill={i < restaurant.spiciness ? "#E63946" : "none"}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RestaurantCard;
