import React from 'react';
import { GoogleLogin } from '@react-oauth/google';

const Login = ({ onLoginSuccess }) => {
  const handleSuccess = async (credentialResponse) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: credentialResponse.credential }),
      });

      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data.user);
      } else {
        alert(data.message || "Login failed. Use your university email.");
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Server is offline. Start your backend first!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] px-6">
      {/* Abstract Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>

      <div className="glass-card w-full max-w-md p-10 relative z-10 animate-fade-in text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center font-bold text-2xl text-white shadow-xl shadow-blue-500/20 mx-auto mb-4">
            DS
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">SRU Data Club</h1>
          <p className="text-slate-400 mt-2 text-sm">Sign in with your university account to continue</p>
        </div>

        <div className="flex justify-center py-4">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => alert("Google Login Failed")}
            useOneTap
            theme="filled_black"
            shape="pill"
            text="continue_with"
          />
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">
            Secure MERN Stack Portal • SR University
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;