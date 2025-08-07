import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const OtpVerify = () => {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('userId');
    try {
      const res = await API.post('/auth/verify-otp', { userId, otp });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'OTP verification failed');
    }
  };

return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-blue-100 px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl px-8 py-10 animate-fade-in">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6 tracking-tight">
          Verify OTP 🔐
        </h2>
        <p className="text-gray-500 text-center text-sm mb-8">
          Please enter the 6-digit code sent to your email
        </p>

        <form onSubmit={handleVerify} className="space-y-6">
          <input
            type="text"
            maxLength={6}
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full text-center tracking-widest text-xl px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md transition-all duration-300"
          >
            Verify OTP
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Didn’t receive the code?{' '}
          <button
            type="button"
            className="text-blue-600 font-medium hover:underline"
            onClick={() => alert('Coming Soon...')}
          >
            Resend
          </button>
        </p>
      </div>
    </div>
  );
};

export default OtpVerify;
