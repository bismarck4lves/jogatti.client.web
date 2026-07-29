import { useState } from "react";
import { Button, CircularProgress } from "@mui/material";
import { colors } from "theme";
import { signInWithApple, signInWithFacebook, signInWithGoogle } from "services/authService";
import Flex from "components/ui/Flex";

interface SocialSignInButtonsProps {
  onSignIn: () => void;
}

const buttonSx = {
  backgroundColor: colors.btnLight,
  color: colors.btnLightText,
  borderRadius: "14px",
  py: 1.8,
  fontSize: "16px",
  fontWeight: 500,
  display: "flex",
  gap: 1.5,
  "&:hover": {
    backgroundColor: colors.btnLightHover,
  },
};

export default function SocialSignInButtons({ onSignIn }: SocialSignInButtonsProps) {
  const [loading, setLoading] = useState<"google" | "apple" | "facebook" | null>(null);

  const handleGoogleClick = async () => {
    setLoading("google");
    try {
      const { access, refresh } = await signInWithGoogle();
      localStorage.setItem("token", access);
      localStorage.setItem("refreshToken", refresh);
      onSignIn();
    } catch (error) {
      console.error("Google sign-in failed:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleAppleClick = async () => {
    setLoading("apple");
    try {
      const { access, refresh } = await signInWithApple();
      localStorage.setItem("token", access);
      localStorage.setItem("refreshToken", refresh);
      onSignIn();
    } catch (error) {
      console.error("Apple sign-in failed:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleFacebookClick = async () => {
    setLoading("facebook");
    try {
      const { access, refresh } = await signInWithFacebook();
      localStorage.setItem("token", access);
      localStorage.setItem("refreshToken", refresh);
      onSignIn();
    } catch (error) {
      console.error("Facebook sign-in failed:", error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <Flex direction="column" gap={2}>
      <Button fullWidth disabled={!!loading} onClick={handleGoogleClick} sx={buttonSx}>
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Continuar com Google
        {loading === "google" && <CircularProgress size={20} />}
      </Button>

      <Button fullWidth disabled={!!loading} onClick={handleAppleClick} sx={buttonSx}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill={colors.btnLightText}>
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        Continuar com Apple
        {loading === "apple" && <CircularProgress size={20} />}
      </Button>

      <Button fullWidth disabled={!!loading} onClick={handleFacebookClick} sx={buttonSx}>
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path
            d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.25h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07"
            fill="#1877F2"
          />
        </svg>
        Continuar com Facebook
        {loading === "facebook" && <CircularProgress size={20} />}
      </Button>
    </Flex>
  );
}
