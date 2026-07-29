import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import api from "./api";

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
