import axiosInstance from "./axios";

export const login = async (data: any) => {
  const response = await axiosInstance.post("/api/auth/login/", data);
  if (response.data) {
    const { access, refresh, user, profile } = response.data;
    localStorage.setItem("accessToken", access);
    localStorage.setItem("refreshToken", refresh);
    localStorage.setItem("user", JSON.stringify(user));
    if (profile) {
      localStorage.setItem("profile", JSON.stringify(profile));
    }
  }
  return response.data;
};

export const signup = async (data: any) => {
  // Map form data to API expected payload
  const payload = {
    email: data.email,
    password: data.password,
    password_confirmation: data["confirm password"],
    username: data.UserName,
    first_name: "", // Defaults as not collected in form
    last_name: "",  // Defaults as not collected in form
    dob: data.date,
    gender: "M",    // Default value
    country: "1",   // Default value
    state: "",      // Default value
    zipcode: "",    // Default value
    phoneField1: "", // Default value
    phoneField1_phoneCode: "", // Default value
    address: "",    // Default value
    tac: data.Agreement,
    bonus_offer: false,
    ref_key: "null",
    pro_child: ""
  };

  const response = await axiosInstance.post("/api/auth/register/", payload);
  // Note: Registration API does not return tokens, user needs to verify email.
  return response.data;
};

export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  localStorage.removeItem("profile");
  window.location.href = "/login";
};

export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("accessToken");
  }
  return null;
};

export const getUser = () => {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (e) {
        return null;
      }
    }
  }
  return null;
};

export const getProfile = () => {
  if (typeof window !== "undefined") {
    const profileStr = localStorage.getItem("profile");
    if (profileStr) {
      try {
        return JSON.parse(profileStr);
      } catch (e) {
        return null;
      }
    }
  }
  return null;
};

export const isAdmin = () => {
  const user = getUser();
  if (user && user.role) {
    const role = user.role.toLowerCase();
    return role === "admin";
  }
  return false;
};

export const isUser = () => {
  const user = getUser();
  if (user && user.role) {
    const role = user.role.toLowerCase();
    return role === "user";
  }
  return false;
};
