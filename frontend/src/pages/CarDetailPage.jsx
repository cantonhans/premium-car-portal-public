import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function CarDetailPage() {
    const { id } = useParams(); // 获取 URL 中的车辆 ID
    const navigate = useNavigate();

    // --- 状态管理 ---
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showContact, setShowContact] = useState(false); // 控制联系经销商弹窗
    const [showBooking, setShowBooking] = useState(false); // 控制预约试驾弹窗

    // --- 预约表单状态 ---
    const [bookingData, setBookingData] = useState({
        customerName: '',
        phone: '',
        date: ''
    });

    // --- 初始化：获取车辆详情 ---
    useEffect(() => {
        axios.get(`http://localhost:8080/api/cars/${id}`)
            .then(res => {
                setCar(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch details failed", err);
                setLoading(false);
            });
    }, [id]);

    // --- 处理预约提交 ---
    const handleBookingSubmit = async (e) => {
        e.preventDefault();

        // 组装要发送到后端的数据
        const requestData = {
            carId: car.id,
            carName: `${car.brand} ${car.model}`,
            customerName: bookingData.customerName,
            phone: bookingData.phone,
            date: bookingData.date
        };

        try {
            // 调用后端 API 写入文件
            const res = await axios.post('http://localhost:8080/api/cars/test-drive', requestData);
            alert(res.data); // 显示后端返回的成功信息
            setShowBooking(false); // 关闭弹窗
            setBookingData({ customerName: '', phone: '', date: '' }); // 重置表单
        } catch (err) {
            console.error("Booking error", err);
            alert("Booking failed, please try again later.");
        }
    };

    // 获取明天日期的字符串格式 YYYY-MM-DD
    const getTomorrowDate = () => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1); // 日期加 1
        return tomorrow.toISOString().split('T')[0]; // 截取前 10 位
    };

    if (loading) return <div className="text-center py-20 font-black text-gray-400 animate-pulse">LOADING DETAILS...</div>;
    if (!car) return <div className="text-center py-20 font-black text-red-500">VEHICLE NOT FOUND</div>;

    return (
        <div className="max-w-5xl mx-auto py-12 px-4">
            {/* 返回按钮 */}
            <button
                onClick={() => navigate(-1)}
                className="mb-8 flex items-center text-gray-400 hover:text-black font-black text-xs uppercase tracking-widest transition-all"
            >
                ← Back to Gallery
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-4xl shadow-xl overflow-hidden border border-gray-50">
                {/* 左侧：超大图展示 */}
                <div className="rounded-3xl overflow-hidden shadow-inner bg-gray-50 h-100 md:h-auto">
                    <img
                        src={car.imageUrl || 'https://via.placeholder.com/800x600'}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        alt={car.brand}
                    />
                </div>

                {/* 右侧：详细参数 */}
                <div className="flex flex-col justify-center">
                    <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-[10px] mb-2">{car.model}</span>
                    <h1 className="text-5xl font-black text-gray-900 mb-6 uppercase tracking-tighter italic">{car.brand}</h1>

                    <div className="space-y-6 mb-10">
                        <div className="flex justify-between border-b border-gray-100 pb-4">
                            <span className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Asking Price</span>
                            <span className="text-3xl font-black text-gray-900">${car.price.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-4">
                            <span className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Stock ID</span>
                            <span className="font-mono text-gray-600 font-bold">#PRM-00{car.id}</span>
                        </div>
                    </div>

                    {/* 按钮组 */}
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => setShowBooking(true)} // 触发预约弹窗
                            className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl shadow-red-100 uppercase tracking-widest"
                        >
                            Book a Test Drive
                        </button>
                        <button
                            onClick={() => setShowContact(true)}
                            className="w-full bg-gray-100 text-gray-900 py-5 rounded-2xl font-black text-lg hover:bg-gray-200 transition-all uppercase tracking-widest"
                        >
                            Contact Dealer
                        </button>
                    </div>
                </div>
            </div>

            {/* --- 弹窗 1：预约试驾 (Book Test Drive Modal) --- */}
            {showBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl transition-all">
                    <div className="bg-white w-full max-w-md p-10 rounded-5xl shadow-2xl relative">
                        <h3 className="text-3xl font-black text-gray-900 mb-2 italic tracking-tighter">BOOK A DRIVE</h3>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-8">Scheduling for: {car.brand} {car.model}</p>

                        <form onSubmit={handleBookingSubmit} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-1 block">Full Name</label>
                                <input
                                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold"
                                    required
                                    value={bookingData.customerName}
                                    onChange={e => setBookingData({ ...bookingData, customerName: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-1 block">Phone Number</label>
                                <input
                                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold"
                                    type="tel" // 使用 tel 类型，在手机端会自动弹出数字键盘
                                    required
                                    value={bookingData.phone}
                                    onChange={(e) => {
                                        // 正则表达式：只允许输入数字
                                        const val = e.target.value.replace(/\D/g, '');
                                        setBookingData({ ...bookingData, phone: val });
                                    }}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-1 block">Preferred Date</label>
                                <input
                                    type="date"
                                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold text-gray-500"
                                    required
                                    min={getTomorrowDate()} // 设置最小值，今天及以前的日期将无法点击
                                    value={bookingData.date}
                                    onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-3 pt-6">
                                <button type="submit" className="flex-2 bg-red-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-black transition-all">CONFIRM BOOKING</button>
                                <button type="button" onClick={() => setShowBooking(false)} className="flex-1 bg-gray-100 text-gray-400 py-5 rounded-2xl font-black hover:bg-gray-200 transition-all">CANCEL</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* --- 弹窗 2：联系信息 (Contact Modal) --- */}
            {showContact && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl transition-all">
                    <div className="bg-white w-full max-w-sm p-10 rounded-5xl shadow-2xl relative text-center">
                        <div className="bg-gray-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-gray-200">
                            <span className="text-4xl text-white">📞</span>
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tighter">Contact Agent</h3>
                        <p className="text-gray-400 text-xs font-bold mb-8">Our expert will assist your purchase.</p>

                        <div className="space-y-4 text-left">
                            <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Office Hotline</p>
                                <p className="text-lg font-black text-gray-900">+64 020-0123-4567</p>
                            </div>
                            <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Support Email</p>
                                <p className="text-lg font-black text-gray-900 font-mono">vip@premiumcars.com</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setShowContact(false)}
                            className="mt-8 w-full py-5 bg-gray-900 text-white rounded-2xl font-black hover:bg-black transition-all shadow-lg"
                        >
                            CLOSE
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CarDetailPage;