import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { restaurants } from '../data/restaurants';
import classes from './MapPage.module.css';
import { Link } from 'react-router-dom';
import L from 'leaflet';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const MapPage = () => {
    // Center of Japan or something appropriate
    const center = [36.204824, 138.252924];
    const zoom = 5;

    return (
        <div className={classes.page}>
            <div className={classes.header}>
                <h1 className={classes.title}>Peperoncino Map</h1>
                <p className={classes.subtitle}>
                    全国のペペロンチーノ訪問記録
                </p>
            </div>

            <div className={classes.mapContainer}>
                <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className={classes.map}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {restaurants.map(restaurant => (
                        <Marker key={restaurant.id} position={restaurant.coords}>
                            <Popup>
                                <div className={classes.popupContent}>
                                    <img src={restaurant.image} alt={restaurant.name} className={classes.popupImage} />
                                    <h3 className={classes.popupTitle}>{restaurant.name}</h3>
                                    <p className={classes.popupAddress}>{restaurant.area}</p>
                                    <Link to={`/restaurants/${restaurant.id}`} className={classes.popupLink}>詳細を見る</Link>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default MapPage;
