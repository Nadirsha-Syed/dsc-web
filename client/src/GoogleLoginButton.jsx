import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode'; // Optional: used to see user details

const GoogleLoginButton = () => {
  
  // This function runs if the Google login is successful
  const handleSuccess = (credentialResponse) => {
    // The 'credential' is a JSON Web Token (JWT)
    const token = credentialResponse.credential;
    
    // For now, we decode it to see the user's name/email in the console
    const userDetails = jwtDecode(token);
    console.log("Login Successful! User Details:", userDetails);

    // TODO: Send this 'token' to our Express backend for verification
  };

  // This function runs if the login fails or is closed by the user
  const handleError = () => {
    console.log("Login Failed. Please try again.");
  };

  return (
    <div className="login-container">
      {/* The GoogleLogin component renders a standard 'Sign in' button.
          We can customize the theme (outline/filled) and shape.
      */}
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        theme="outline"
        shape="pill"
        useOneTap // Optional: shows a small popup for returning users
      />
    </div>
  );
};

export default GoogleLoginButton;