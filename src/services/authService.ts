import axios from "axios";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, appleProvider, facebookProvider } from "./firebase";
import api, { API_URL } from "./api";

interface AuthResponse {
  access: string;
  refresh: string;
}

export const signInWithGoogle = async (): Promise<AuthResponse> => {
  const result = await signInWithPopup(auth, googleProvider);
  const firebaseToken = await result.user.getIdToken();

  const { data } = await api.post<AuthResponse>("auth/social/sign-in/", {
    firebaseToken,
    provider: "google",
  });

  return data;
};

export const signInWithApple = async (): Promise<AuthResponse> => {
  const result = await signInWithPopup(auth, appleProvider);
  const firebaseToken = await result.user.getIdToken();

  const { data } = await api.post<AuthResponse>("auth/social/sign-in/", {
    firebaseToken,
    provider: "apple",
  });

  return data;
};

export const signInWithFacebook = async (): Promise<AuthResponse> => {
  const result = await signInWithPopup(auth, facebookProvider);
  const firebaseToken = await result.user.getIdToken();

  const { data } = await api.post<AuthResponse>("auth/social/sign-in/", {
    firebaseToken,
    provider: "facebook",
  });

  return data;
};

export const isAuthenticated = (): boolean => !!localStorage.getItem("token");

// Validates a token against the API without relying on the shared `api`
// instance, whose request interceptor would override the Authorization
// header with whatever token is already stored in localStorage.
export const getMe = (token: string): Promise<unknown> =>
  axios
    .get(`${API_URL}v1/auth/me/`, { headers: { Authorization: `Bearer ${token}` } })
    .then((res) => res.data);

export const logout = async (): Promise<void> => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Firebase sign-out failed:", error);
  }
};
