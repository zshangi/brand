import axios from "axios";

// Register Function
export const register = async (email, password, confirmPassword, mobile, verificationCode) => {
    const response = await fetch(`/api/v1/users/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, confirmPassword, mobile, verificationCode }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Registration failed");

    return data;
};
// Login Function
export const login = async (email, password) => {
    try {
        console.log("Logging in with:", email, password);
        const response = await axios.post("/api/v1/users/login/", { email, password });

        // Check if token exists in response
        if (response.data && response.data.token) {
            const { token, user } = response.data; // Get token & user info
            console.log("Token received:", token);
            console.log("User Info:", user);

            // Store token and user info in localStorage
            localStorage.setItem("userToken", token);
            localStorage.setItem("userInfo", JSON.stringify(user)); // Store user as string

        } else {
            console.warn("No token received in response!");
        }

        return response.data;
    } catch (error) {
        console.error("Login error:", error.response ? error.response.data : error);
        throw error;
    }
};

export const loginwithcgoogle = async (code) => {
    try {
        const response = await axios.post("/api/v1/users/google-login/", { code });

        // Check if token exists in response
        if (response.data && response.data.token) {
            const { token, user } = response.data; // Get token & user info
            console.log("Token received:", token);
            console.log("User Info:", user);

            // Store token and user info in localStorage
            localStorage.setItem("userToken", token);
            localStorage.setItem("userInfo", JSON.stringify(user)); // Store user as string

        } else {
            console.warn("No token received in response!");
        }

        return response.data;
    } catch (error) {
        console.error("Login error:", error.response ? error.response.data : error);
        throw error;
    }
};

// Verify Code Function
export const verifyCode = async (email, code, language) => {
    const response = await fetch(`/api/v1/users/verify/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, language }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Verification failed");

    // Store token & user info after verification
    localStorage.setItem("userToken", data.token);
    localStorage.setItem("userInfo", JSON.stringify(data.user));

    return data;
};

// Logout Function
export const logout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo"); // Remove user info on logout

};

// Function to Get User ID
export const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("userInfo")); // Parse stored data
    return user ? user.id : null;
};

// Function to Get User Email
export const getUserEmail = () => {
    const user = JSON.parse(localStorage.getItem("userInfo")); // Parse stored data
    return user ? user.email : null;
};

// Change Password Function
export const changePassword = async (email,currentPassword, newPassword, confirmPassword) => {
    try {
     

        const response = await axios.post(
            "/api/v1/users/change-password/",
            { email,currentPassword, newPassword, confirmPassword }
        );

        return response.data;
    } catch (error) {
        console.error("Change password error:", error.response ? error.response.data : error);
        throw error;
    }
};


export const checkUserSubscription = async (userId) => {
  const response = await axios.post('/api/v1/zarinpal/get-user-payments/', {
    user_id: userId,
  });

  const now = new Date();
  return response.data.some(payment => {
    if (!payment.paidAt || !payment.duration) return false;
    const expiry = new Date(payment.paidAt);
    expiry.setDate(expiry.getDate() + payment.duration);
    return expiry > now;
  });
};