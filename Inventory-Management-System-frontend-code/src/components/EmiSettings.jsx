import React, { useEffect, useState } from 'react';
import axios from '../axios';

function EmiSettings() {
    const [emiProducts, setEmiProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        emiEnabled: false,
        emiMonths: 6,
        emiInterestRate: 0
    });

    useEffect(() => {
        fetchEmiProducts();
    }, []);

    const fetchEmiProducts = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('/emi/products', { // Added /api prefix
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            setEmiProducts(response.data);
        } catch (error) {
            console.error('Error fetching EMI products:', error);
            alert('Error fetching EMI products. Please check your permissions.');
        }
    };
    const handleEditClick = (product) => {
        setEditingProduct(product);
        setFormData({
            emiEnabled: product.emiEnabled,
            emiMonths: product.emiMonths || 6,
            emiInterestRate: product.emiInterestRate || 0
        });
    };
    const handleUpdate = async (productId) => {
        try {
            const token = localStorage.getItem('token');
            const payload = {
                emiEnabled: Boolean(formData.emiEnabled),
                emiMonths: Number(formData.emiMonths),
                emiInterestRate: Number(formData.emiInterestRate)
            };

            await axios.put(`/emi/update/${productId}`, payload, { // Added /api prefix
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            fetchEmiProducts();
            setEditingProduct(null);
            alert('EMI settings updated successfully!');
        } catch (error) {
            console.error('Error updating EMI settings:', error);
            alert('Error updating EMI settings. Please check your input.');
        }
    };

    // Rest of the component remains the same


    return (
        <div className="emi-settings">
            <h2>EMI Enabled Products</h2>
            <div className="emi-products-list">
                {emiProducts.map(product => (
                    <div key={product.pid} className="emi-product-card">
                        <h3>{product.pname}</h3>
                        <p>Price: ₹{product.pprice}</p>
                        <div className="emi-settings-fields">
                            {editingProduct?.pid === product.pid ? (
                                <>
                                    <div className="form-group">
                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={formData.emiEnabled}
                                                onChange={(e) => setFormData({
                                                    ...formData, 
                                                    emiEnabled: e.target.checked
                                                })}
                                            />
                                            Enable EMI
                                        </label>
                                    </div>
                                    <div className="form-group">
                                        <label>
                                            EMI Months:
                                            <input
                                                type="number"
                                                min="1"
                                                max="24"
                                                value={formData.emiMonths}
                                                onChange={(e) => setFormData({
                                                    ...formData, 
                                                    emiMonths: e.target.value
                                                })}
                                            />
                                        </label>
                                    </div>
                                    <div className="form-group">
                                        <label>
                                            Interest Rate (%):
                                            <input
                                                type="number"
                                                step="0.1"
                                                min="0"
                                                max="30"
                                                value={formData.emiInterestRate}
                                                onChange={(e) => setFormData({
                                                    ...formData, 
                                                    emiInterestRate: e.target.value
                                                })}
                                            />
                                        </label>
                                    </div>
                                    <div className="form-actions">
                                        <button 
                                            className="btn-save"
                                            onClick={() => handleUpdate(product.pid)}
                                        >
                                            Save
                                        </button>
                                        <button 
                                            className="btn-cancel"
                                            onClick={() => setEditingProduct(null)}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p>EMI Enabled: {product.emiEnabled ? 'Yes' : 'No'}</p>
                                    {product.emiEnabled && (
                                        <>
                                            <p>EMI Months: {product.emiMonths}</p>
                                            <p>Interest Rate: {product.emiInterestRate}%</p>
                                        </>
                                    )}
                                    <button 
                                        className="btn-edit"
                                        onClick={() => handleEditClick(product)}
                                    >
                                        Edit EMI Settings
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EmiSettings;