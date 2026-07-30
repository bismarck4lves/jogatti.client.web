import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Avatar, Box } from "@mui/material";
import { onAuthStateChanged } from "firebase/auth";
import Copy from "components/ui/Copy";
import { NotificationsNoneIcon, GroupIcon, SearchIcon, PersonOutlineIcon } from "components/ui/icons";
import siteMap from "routes/siteMap";
import { auth } from "services/firebase";
import { colors } from "theme";

export default function BottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [photoURL, setPhotoURL] = useState(auth.currentUser?.photoURL ?? null);

  useEffect(() => onAuthStateChanged(auth, (user) => setPhotoURL(user?.photoURL ?? null)), []);

  const items = [
    { name: "updates", path: siteMap.protected.updates, label: t("bottomNav.updates"), Icon: NotificationsNoneIcon },
    { name: "home", path: siteMap.protected.home, label: t("bottomNav.groups"), Icon: GroupIcon },
    { name: "search", path: siteMap.protected.search, label: t("bottomNav.search"), Icon: SearchIcon },
    { name: "account", path: siteMap.protected.account, label: t("bottomNav.you"), Icon: PersonOutlineIcon },
  ];

  return (
    <Box
      sx={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        maxWidth: 420,
        mx: "auto",
        backgroundColor: colors.bgCard,
        borderRadius: "24px",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
        px: 1,
        py: 1,
        display: "flex",
        zIndex: 10,
      }}
    >
      {items.map(({ path, label, Icon, name }) => {
        const active = pathname === path;
        const isAccount = "account" === name;
        return (
          <Box
            key={path}
            onClick={() => navigate(path)}
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0.4,
              py: 0.5,
              borderRadius: "16px",
              cursor: "pointer",
            }}
          >
            {isAccount && photoURL ? (
              <Avatar
                src={photoURL}
                sx={{
                  width: 22,
                  height: 22,
                  border: active ? `1.5px solid ${colors.accent}` : "1.5px solid transparent",
                }}
              />
            ) : (
              <Icon sx={{ fontSize: 22, color: active ? colors.accent : colors.textMuted }} />
            )}
            <Copy
              text={label}
              size="xxs"
              weight={active ? 600 : 400}
              color={active ? colors.textPrimary : colors.textMuted}
            />
          </Box>
        );
      })}
    </Box>
  );
}
