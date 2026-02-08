import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';

function FavoritesPage() {
    const [favoriteCars, setFavoriteCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        /**
             * Fetch user-specific bookmarks via the CarController.
             * The backend returns a Set<Car>, which is parsed as a standard JS Array.
             */
        api.get(`/cars/favorites/${user.id}`)
            .then(res => {
                setFavoriteCars(Object.values(res.data));
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch favorites", err);
                setLoading(false);
            });
    }, [navigate, user?.id]);

    if (loading) return <div className="text-center py-20 font-bold">Loading your collection...</div>;

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            <header className="mb-10">
                <h1 className="text-4xl font-black text-gray-900 uppercase">My Favorites ❤️</h1>
                <p className="text-gray-500">Your personalized collection of premium vehicles.</p>
            </header>

            {favoriteCars.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-4xl border-2 border-dashed border-gray-200">
                    <p className="text-gray-400 font-bold text-xl">You haven't favorited any cars yet.</p>
                    <button onClick={() => navigate('/')} className="mt-4 text-blue-600 font-black hover:underline">
                        GO BROWSE →
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {favoriteCars.map(car => (
                        <div key={car.id}
                            onClick={() => navigate(`/car/${car.id}`)}
                            className="bg-white p-4 rounded-4xl shadow-sm border border-gray-100 group cursor-pointer hover:shadow-2xl transition-all duration-500">
                            <div className="h-52 w-full overflow-hidden rounded-3xl mb-4 bg-gray-100">
                                <img src={car.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                            </div>
                            <h2 className="text-xl font-black text-gray-800 uppercase px-2">{car.brand}</h2>
                            <p className="text-blue-500 font-bold text-xs uppercase px-2 mb-4">{car.model}</p>
                            <div className="flex justify-between items-center px-2">
                                <p className="text-2xl font-black text-gray-900">${car.price.toLocaleString()}</p>
                                <span className="text-blue-600 font-bold text-sm">VIEW →</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FavoritesPage;