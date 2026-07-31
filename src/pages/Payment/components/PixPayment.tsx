import { useState } from "react";
import { Box } from "@mui/material";
import { QRCodeSVG } from "qrcode.react";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors, motion } from "theme";

interface Props {
  hash: string;
}

export default function PixPayment({ hash }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncated = `${hash.slice(0, 24)}...`;

  return (
    <Flex direction="column" align="center" gap={3} mt={1}>
      <Box sx={{ backgroundColor: colors.paymentBgRow, borderRadius: "12px", p: 2.5 }}>
        <QRCodeSVG
          value={hash}
          size={180}
          bgColor={colors.paymentBgRow}
          fgColor={colors.paymentText}
          level="M"
        />
      </Box>

      <Flex direction="column" align="center" gap={1.5} width="100%">
        <Box sx={{ backgroundColor: colors.paymentBgRow, borderRadius: "12px", px: 2, py: 1.5, width: "100%" }}>
          <Copy text={truncated} color={colors.paymentTextMuted} size="xs" />
        </Box>

        <Box
          onClick={handleCopy}
          sx={{
            width: "100%",
            backgroundColor: copied ? colors.paymentText : colors.paymentBgTabBar,
            borderRadius: "12px",
            py: 1.8,
            textAlign: "center",
            cursor: "pointer",
            transition: `background-color 0.2s ${motion.easing}`,
          }}
        >
          <Copy
            text={copied ? "Copiado!" : "Copiar chave PIX"}
            color={copied ? colors.paymentBgPage : colors.paymentText}
            size="normal"
            weight={600}
          />
        </Box>
      </Flex>
    </Flex>
  );
}
