import { useState, useEffect } from 'react';
import { Edit, Trash2, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = "http://localhost:8000/admin";

const AdminCakeView = () => {
    const [cakes, setCakes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedCake, setSelectedCake] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // Mouse position tracking for image preview
    const handleMouseMove = (event) => {
        setMousePosition({
            x: event.clientX,
            y: event.clientY
        });
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        fetchCakes();
    }, []);

    const fetchCakes = async () => {
        try {
            const response = await fetch(`${API_URL}/cakes`);
            if (!response.ok) throw new Error('Failed to fetch cakes');
            const data = await response.json();
            if (data.success) {
                setCakes(data.data);
            } else {
                throw new Error(data.message);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getImageUrl = (imagePath) => {
        if (!imagePath) return '';
        return imagePath.startsWith('http') ? imagePath : `http://localhost:8000${imagePath}`;
    };

    const handleDeleteCake = async (id) => {
        if (!window.confirm('Are you sure you want to delete this cake order?')) return;

        try {
            const response = await fetch(`${API_URL}/cakes/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete cake');
            const data = await response.json();
            if (data.success) {
                setCakes(cakes.filter(cake => cake._id !== id));
            } else {
                throw new Error(data.message);
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const CakeDetailsModal = ({ cake, onClose }) => (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-gray-800/90 p-6 rounded-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto border border-gray-700"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Cake Order Details</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-gray-400">Customer Email</p>
                            <p className="text-white">{cake.user_email}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Event Type</p>
                            <p className="text-white">{cake.natureOfEvent}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Cake Type</p>
                            <p className="text-white">{cake.baseTypeOfCake}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Size</p>
                            <p className="text-white">{cake.cakeSize}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Pickup Option</p>
                            <p className="text-white">{cake.pickupOption}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Price</p>
                            <p className="text-white">LKR {cake.price}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-gray-400">Base Colors</p>
                        <div className="flex gap-2 mt-1">
                            {cake.baseColors.map((color, index) => (
                                <div
                                    key={index}
                                    className="w-6 h-6 rounded-full border border-gray-600"
                                    style={{ backgroundColor: color }}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-gray-400">Toppings</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {cake.toppings.map((topping, index) => (
                                <span
                                    key={index}
                                    className="px-2 py-1 bg-gray-700 rounded-full text-sm text-white"
                                >
                                    {topping}
                                </span>
                            ))}
                        </div>
                    </div>

                    {cake.writingsOnTop && (
                        <div>
                            <p className="text-gray-400">Writings on Top</p>
                            <p className="text-white">{cake.writingsOnTop}</p>
                        </div>
                    )}

                    {cake.additionalNotes && (
                        <div>
                            <p className="text-gray-400">Additional Notes</p>
                            <p className="text-white">{cake.additionalNotes}</p>
                        </div>
                    )}

                    {cake.imageUrl && (
                        <div>
                            <p className="text-gray-400">Reference Image</p>
                            <img
                                src={getImageUrl(cake.imageUrl)}
                                alt="Cake Reference"
                                className="mt-2 rounded-lg max-h-48 object-cover"
                            />
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Cake Orders Management</h1>
                <p className="text-gray-400">Manage and track custom cake orders</p>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                </div>
            ) : error ? (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-500">
                    {error}
                </div>
            ) : (
                <div className="bg-gray-800/50 rounded-lg shadow-lg border border-gray-700 backdrop-blur-sm overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead>
                            <tr className="border-b border-gray-700 bg-gray-900/50 text-gray-300 text-sm">
                                <th className="py-3 px-6 text-left">Customer</th>
                                <th className="py-3 px-6 text-left">Event Type</th>
                                <th className="py-3 px-6 text-left">Cake Type</th>
                                <th className="py-3 px-6 text-left">Size</th>
                                <th className="py-3 px-6 text-left">Price</th>
                                <th className="py-3 px-6 text-left">Required Date</th>
                                <th className="py-3 px-6 text-left">Pickup Option</th>
                                <th className="py-3 px-6 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-300">
                            {cakes.map((cake) => (
                                <tr
                                    key={cake._id}
                                    className="border-b border-gray-700/50 hover:bg-gray-700/20"
                                >
                                    <td className="py-4 px-6">{cake.user_email}</td>
                                    <td className="py-4 px-6">{cake.natureOfEvent}</td>
                                    <td className="py-4 px-6">{cake.baseTypeOfCake}</td>
                                    <td className="py-4 px-6">{cake.cakeSize}</td>
                                    <td className="py-4 px-6">LKR {cake.price}</td>
                                    <td className="py-4 px-6">{formatDate(cake.dateOfRequirement)}</td>
                                    <td className="py-4 px-6">{cake.pickupOption}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center justify-center space-x-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedCake(cake);
                                                    setShowModal(true);
                                                }}
                                                className="p-2 text-blue-400 hover:text-blue-300 transition-colors"
                                                title="View Details"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteCake(cake._id)}
                                                className="p-2 text-red-400 hover:text-red-300 transition-colors"
                                                title="Delete Order"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <AnimatePresence>
                {showModal && selectedCake && (
                    <CakeDetailsModal
                        cake={selectedCake}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedCake(null);
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Floating Image Preview */}
            <AnimatePresence>
                {previewImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed pointer-events-none z-50"
                        style={{
                            left: mousePosition.x + 20,
                            top: mousePosition.y + 20,
                            maxWidth: '200px'
                        }}
                    >
                        <img
                            src={previewImage}
                            alt="Preview"
                            className="rounded-lg shadow-xl border border-gray-700"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminCakeView; 