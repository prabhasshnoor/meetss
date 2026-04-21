import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Where they were trying to go (or defaulting to home)
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (email === 'demo@shnoor.com' && password === 'admin123') {
      const userData = {
        name: 'Demo Admin',
        email: 'demo@shnoor.com',
        picture: '',
        token: 'demo-token-12345',
      };
      login(userData);
      navigate(from, { replace: true });
    } else {
      setError('Invalid email or password. Try the demo credentials!');
    }
  };

  const handleSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("User Logged In:", decoded);
      
      const userData = {
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        token: credentialResponse.credential, // Could be used later for backend auth
      };

      login(userData);
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Error decoding token", err);
    }
  };

  const handleError = () => {
    console.error('Login Failed');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8 space-y-8 m-4"
      >
        <div className="text-center space-y-2">
          {/* Shnoor Meetings Custom Logo Placeholder */}
          <div className="flex justify-center items-center mb-6">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30 overflow-hidden">
              <img src="/hero.jpg" alt="Shnoor Meetings" className="w-full h-full object-contain" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back
          </h2>
          <p className="text-slate-500 font-medium">
            Sign in to continue to Shnoor Meetings
          </p>
        </div>

        <div className="flex flex-col items-center justify-center space-y-6 pt-4">
          <div className="w-full flex justify-center">
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={handleError}
              useOneTap
              theme="outline"
              size="large"
              width="300"
              shape="pill"
            />
          </div>
          
          <div className="w-full relative">
             <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
             </div>
             <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-400">OR</span>
             </div>
          </div>

          <form onSubmit={handleEmailLogin} className="w-full space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg text-center font-medium">
                {error}
              </div>
            )}
            <div>
              <input 
                type="email" 
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-colors"
                required
              />
            </div>
            <div>
              <input 
                type="password" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-colors"
                required
              />
            </div>
            <div className="flex items-start gap-2 px-1 pb-1 pt-2">
              <input 
                type="checkbox" 
                id="terms"
                required
                className="mt-1 w-4 h-4 text-blue-600 bg-white border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer">
                I accept the <button type="button" onClick={() => setShowTerms(true)} className="text-blue-600 hover:underline bg-transparent border-none p-0 cursor-pointer">Terms of Service</button> and <button type="button" onClick={() => setShowPrivacy(true)} className="text-blue-600 hover:underline bg-transparent border-none p-0 cursor-pointer">Privacy Policy</button>.
              </label>
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-blue-600/20"
            >
              Sign in with Email
            </button>
          </form>
        </div>
      </motion.div>

      {/* Terms of Service Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] px-4 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg max-h-[80vh] flex flex-col"
          >
            <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
              <h2 className="text-xl font-semibold text-gray-800">Terms of Service</h2>
              <button onClick={() => setShowTerms(false)} className="text-gray-400 hover:bg-gray-100 rounded-full p-2 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="overflow-y-auto pr-2 text-sm text-gray-600 space-y-4 flex-1">
              <p>Welcome to Shnoor Meetings. By accessing our platform, you agree to these Terms of Service.</p>
              <h3 className="font-semibold text-gray-800">1. Acceptable Use</h3>
              <p>You agree not to use the service for any unlawful purposes or to conduct any illegal activities.</p>
              <h3 className="font-semibold text-gray-800">2. Account Responsibility</h3>
              <p>You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.</p>
              <h3 className="font-semibold text-gray-800">3. Termination</h3>
              <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              <button onClick={() => setShowTerms(false)} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                I Understand
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] px-4 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg max-h-[80vh] flex flex-col"
          >
            <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
              <h2 className="text-xl font-semibold text-gray-800">Privacy Policy</h2>
              <button onClick={() => setShowPrivacy(false)} className="text-gray-400 hover:bg-gray-100 rounded-full p-2 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="overflow-y-auto pr-2 text-sm text-gray-600 space-y-4 flex-1">
              <p>Your privacy is important to us. It is Shnoor Meetings' policy to respect your privacy regarding any information we may collect from you.</p>
              <h3 className="font-semibold text-gray-800">1. Information We Collect</h3>
              <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.</p>
              <h3 className="font-semibold text-gray-800">2. Security</h3>
              <p>What data we store, we'll protect within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>
              <h3 className="font-semibold text-gray-800">3. Third Parties</h3>
              <p>We don't share any personally identifying information publicly or with third-parties, except when required to by law.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              <button onClick={() => setShowPrivacy(false)} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                I Understand
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
