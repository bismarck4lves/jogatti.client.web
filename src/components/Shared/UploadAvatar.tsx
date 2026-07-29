import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Avatar, Box, IconButton, Slider } from "@mui/material";
import Cropper, { Area, Point } from "react-easy-crop";
import BottomSheet from "components/ui/BottomSheet";
import ButtonPrimary from "components/ui/ButtonPrimary";
import { PhotoCameraIcon } from "components/ui/icons";
import { colors } from "theme";
import { getCroppedImageBase64 } from "utils/imageCrop";

const OUTPUT_SIZE = 128;

interface Props {
  value?: string | null;
  onChange: (base64: string) => void;
  fallbackText?: string;
  size?: number;
}

export default function UploadAvatar({ value, onChange, fallbackText, size = 96 }: Props) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [sending, setSending] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setCroppedAreaPixels(null);
    };
    reader.readAsDataURL(file);
  };

  const handleCropComplete = useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleClose = () => setImageSrc(null);

  const handleSend = async () => {
    if (!imageSrc || !croppedAreaPixels) return;

    setSending(true);
    try {
      const base64 = await getCroppedImageBase64(imageSrc, croppedAreaPixels, OUTPUT_SIZE);
      onChange(base64);
      setImageSrc(null);
    } finally {
      setSending(false);
    }
  };

  return (
    <Box sx={{ position: "relative", width: size, height: size }}>
      <Avatar
        src={value ?? undefined}
        sx={{
          width: size,
          height: size,
          backgroundColor: colors.avatarConfirmed,
          fontSize: size * 0.35,
        }}
      >
        {fallbackText}
      </Avatar>

      <IconButton
        onClick={() => inputRef.current?.click()}
        sx={{
          position: "absolute",
          right: -4,
          bottom: -4,
          width: 32,
          height: 32,
          backgroundColor: colors.accent,
          border: `2px solid ${colors.bgPage}`,
          "&:hover": { backgroundColor: colors.accent },
        }}
      >
        <PhotoCameraIcon sx={{ fontSize: 16, color: colors.bgPage }} />
      </IconButton>

      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFileChange} />

      <BottomSheet
        open={!!imageSrc}
        title={t("uploadAvatar.editTitle")}
        onClose={handleClose}
        footer={
          <ButtonPrimary onClick={handleSend}>
            {sending ? t("uploadAvatar.sending") : t("uploadAvatar.send")}
          </ButtonPrimary>
        }
      >
        {imageSrc && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3, pb: 2 }}>
            <Box sx={{ position: "relative", width: "100%", height: 300 }}>
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={handleCropComplete}
              />
            </Box>

            <Slider
              value={zoom}
              min={1}
              max={3}
              step={0.01}
              onChange={(_, newZoom) => setZoom(newZoom as number)}
              sx={{ color: colors.accent }}
            />
          </Box>
        )}
      </BottomSheet>
    </Box>
  );
}
