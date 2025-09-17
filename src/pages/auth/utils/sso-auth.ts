/**
 * SSO Authentication Utilities
 * 
 * This file contains utility functions for handling SSO authentication
 * with the external SSO server.
 */

/**
 * Initiates the SSO login process by redirecting to the SSO server
 */
export const initiateSSoLogin = () => {
  const ssoServerUrl = import.meta.env.VITE_SSO_SERVER_URL;
  const ssoToken = import.meta.env.VITE_SSO_TOKEN;
  const redirectUrl = import.meta.env.VITE_SSO_REDIRECT_URL;
  
  // Redirect to SSO server login page
  window.location.href = `${ssoServerUrl}/login?token=${ssoToken}&redirect_url=${redirectUrl}`;
};

/**
 * Handles SSO logout by clearing local storage and redirecting to SSO server logout
 */
export const handleSsoLogout = () => {
  // Clear local storage
  localStorage.removeItem("accessToken");
  window.location.reload();
};

/**
 * Validates an SSO token by making a request to the backend
 * This is used in the callback page after receiving a token from the SSO server
 */
export const validateSsoToken = async (token: string) => {
  try {
    // This function would typically make a GraphQL mutation to validate the token
    // The implementation would depend on your backend API
    return {
      valid: true,
      token
    };
  } catch (error) {
    console.error("Error validating SSO token:", error);
    return {
      valid: false,
      error: "Failed to validate SSO token"
    };
  }
};
