import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function CarDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    // --- State Management: Vehicle Data & UI Overlays ---
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showContact, setShowContact] = useState(false); // Controls Contact Agent modal
    const [showBooking, setShowBooking] = useState(false); // Controls Test Drive Booking modal

    // --- Form State: Appointment Scheduling ---
    const [bookingData, setBookingData] = useState({
        customerName: '',
        phone: '',
        date: ''
    });

    // --- Lifecycle: Fetch Vehicle Specifications on Mount ---
    useEffect(() => {
        axios.get(`http://localhost:8080/api/cars/${id}`)
            .then(res => {
                setCar(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Critical: Failed to retrieve vehicle details", err);
                setLoading(false);
            });
    }, [id]);

    /**
     * Handles Test Drive booking submission.
     * Persists request data via backend file-system logging.
     */
    const handleBookingSubmit = async (e) => {
        e.preventDefault();

        const requestData = {
            carId: car.id,
            carName: `${car.brand} ${car.model}`,
            customerName: bookingData.customerName,
            phone: bookingData.phone,
            date: bookingData.date
        };

        try {
            // POST request triggers server-side IO (test_drives.txt)
            const res = await axios.post('http://localhost:8080/api/cars/test-drive', requestData);
            alert(res.data); // Notify user of success message from server
            setShowBooking(false); // Close overlay
            setBookingData({ customerName: '', phone: '', date: '' }); // Reset form
        } catch (err) {
            console.error("Booking submission error", err);
            alert("Booking failed. Our server is currently busy, please try again later.");
        }
    };

    /**
     * Utility: Calculates the minimum allowable booking date (Tomorrow).
     * Formats to YYYY-MM-DD for standard <input type="date"> compatibility.
     */
    const getTomorrowDate = () => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    };

    // --- Render Logic: Early Returns for Loading & Error States ---
    if (loading) return <div className="text-center py-20 font-black text-gray-400 animate-pulse">SYNCHRONIZING DATA...</div>;
    if (!car) return <div className="text-center py-20 font-black text-red-500 uppercase">Resource Not Found: 404</div>;

    return (
        <div className="max-w-5xl mx-auto py-12 px-4">
            {/* Navigation: Contextual Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mb-8 flex items-center text-gray-400 hover:text-black font-black text-xs uppercase tracking-widest transition-all"
            >
                ← Back to Gallery
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-4xl shadow-xl overflow-hidden border border-gray-50">
                {/* Visual Section: High-Resolution Display */}
                <div className="rounded-3xl overflow-hidden shadow-inner bg-gray-50 h-100 md:h-auto">
                    <img
                        src={car.imageUrl || 'https://via.placeholder.com/800x600'}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        alt={car.brand}
                    />
                </div>

                {/* Technical Specs: Descriptive Attributes */}
                <div className="flex flex-col justify-center">
                    <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-[10px] mb-2">{car.model}</span>
                    <h1 className="text-5xl font-black text-gray-900 mb-6 uppercase tracking-tighter italic">{car.brand}</h1>

                    <div className="space-y-6 mb-10">
                        <div className="flex justify-between border-b border-gray-100 pb-4">
                            <span className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Market Value</span>
                            <span className="text-3xl font-black text-gray-900">${car.price.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-4">
                            <span className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Registry ID</span>
                            <span className="font-mono text-gray-600 font-bold">#PRM-00{car.id}</span>
                        </div>
                    </div>

                    {/* Action Hub: Call-to-Action Group */}
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => setShowBooking(true)}
                            className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl shadow-red-100 uppercase tracking-widest"
                        >
                            Schedule Test Drive
                        </button>
                        <button
                            onClick={() => setShowContact(true)}
                            className="w-full bg-gray-100 text-gray-900 py-5 rounded-2xl font-black text-lg hover:bg-gray-200 transition-all uppercase tracking-widest"
                        >
                            Inquire with Specialist
                        </button>
                    </div>
                </div>
            </div>

            {/* --- Overlay Component: Booking Reservation Modal --- */}
            {showBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl transition-all">
                    <div className="bg-white w-full max-w-md p-10 rounded-5xl shadow-2xl relative">
                        <h3 className="text-3xl font-black text-gray-900 mb-2 italic tracking-tighter">BOOK A DRIVE</h3>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-8">Scheduling for: {car.brand} {car.model}</p>

                        <form onSubmit={handleBookingSubmit} className="space-y-4">
                            {/* Input: Customer Identification */}
                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-1 block">Legal Name</label>
                                <input
                                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold"
                                    required
                                    value={bookingData.customerName}
                                    onChange={e => setBookingData({ ...bookingData, customerName: e.target.value })}
                                />
                            </div>
                            {/* Input: Numeric Phone Validation */}
                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-1 block">Contact Number</label>
                                <input
                                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold"
                                    type="tel"
                                    required
                                    value={bookingData.phone}
                                    onChange={(e) => {
                                        // RegEx: Sanitizes input to allow digits only
                                        const val = e.target.value.replace(/\D/g, '');
                                        setBookingData({ ...bookingData, phone: val });
                                    }}
                                />
                            </div>
                            {/* Input: Future Date Selection */}
                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-1 block">Requested Date</label>
                                <input
                                    type="date"
                                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold text-gray-500"
                                    required
                                    min={getTomorrowDate()}
                                    value={bookingData.date}
                                    onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-3 pt-6">
                                <button type="submit" className="flex-2 bg-red-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-black transition-all">RESERVE NOW</button>
                                <button type="button" onClick={() => setShowBooking(false)} className="flex-1 bg-gray-100 text-gray-400 py-5 rounded-2xl font-black hover:bg-gray-200 transition-all">DISMISS</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* --- Overlay Component: Agent Contact Information --- */}
            {showContact && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl transition-all">
                    <div className="bg-white w-full max-w-sm p-10 rounded-5xl shadow-2xl relative text-center">
                        <div className="bg-gray-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-gray-200">
                            <span className="text-4xl text-white">📞</span>
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tighter">Concierge</h3>
                        <p className="text-gray-400 text-xs font-bold mb-8">Our advisors will facilitate your purchase.</p>

                        <div className="space-y-4 text-left">
                            <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">24/7 Hotline</p>
                                <p className="text-lg font-black text-gray-900">+64 020-0123-4567</p>
                            </div>
                            <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Enterprise Email</p>
                                <p className="text-lg font-black text-gray-900 font-mono">vip@premiumcars.com</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setShowContact(false)}
                            className="mt-8 w-full py-5 bg-gray-900 text-white rounded-2xl font-black hover:bg-black transition-all shadow-lg"
                        >
                            RETURN
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CarDetailPage;