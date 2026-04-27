import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const VerificationSuccess = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();
    const [message, setMessage] = React.useState('Verifying your account...');

    useEffect(() => {
        const verifyEmail = async () => {
            try {
                const response = await axios.get(`http://localhost:8092/api/auth/verify?token=${token}`);
                setMessage(response.data);
                setTimeout(() => navigate('/'), 3000);
            } catch (error) {
                setMessage(error.response?.data || 'Verification failed');
            }
        };
        
        verifyEmail();
    }, [token, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
                <h2 className="text-2xl font-bold mb-4">Email Verification</h2>
                <p className="text-gray-600">{message}</p>
            </div>
        </div>
    );
};

export default VerificationSuccess;