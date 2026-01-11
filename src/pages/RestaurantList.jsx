import { useState, useMemo } from 'react';
import { restaurants } from '../data/restaurants';
import RestaurantCard from '../components/UI/RestaurantCard';
import classes from './RestaurantList.module.css';
import { Search, Filter } from 'lucide-react';

const RestaurantList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedArea, setSelectedArea] = useState('All');

    const areas = ['All', ...new Set(restaurants.map(r => r.area))];

    const filteredRestaurants = useMemo(() => {
        return restaurants.filter(restaurant => {
            const matchesSearch = restaurant.name.includes(searchTerm) || restaurant.address.includes(searchTerm);
            const matchesArea = selectedArea === 'All' || restaurant.area === selectedArea;
            return matchesSearch && matchesArea;
        });
    }, [searchTerm, selectedArea]);

    return (
        <div className={`container ${classes.page}`}>
            <div className={classes.header}>
                <h1 className={classes.title}>Restaurant List</h1>
                <p className={classes.subtitle}>
                    これまで訪れた、選りすぐりのペペロンチーノをご紹介。
                </p>
            </div>

            <div className={classes.controls}>
                <div className={classes.searchBar}>
                    <Search className={classes.searchIcon} size={18} />
                    <input
                        type="text"
                        placeholder="店名やエリアで検索..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={classes.searchInput}
                    />
                </div>

                <div className={classes.filters}>
                    <div className={classes.filterLabel}>
                        <Filter size={16} /> Area:
                    </div>
                    <div className={classes.areaButtons}>
                        {areas.map(area => (
                            <button
                                key={area}
                                className={`${classes.areaButton} ${selectedArea === area ? classes.active : ''}`}
                                onClick={() => setSelectedArea(area)}
                            >
                                {area}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {filteredRestaurants.length > 0 ? (
                <div className={classes.grid}>
                    {filteredRestaurants.map(restaurant => (
                        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                    ))}
                </div>
            ) : (
                <div className={classes.emptyState}>
                    <p>条件に一致するレストランが見つかりませんでした。</p>
                </div>
            )}
        </div>
    );
};

export default RestaurantList;
