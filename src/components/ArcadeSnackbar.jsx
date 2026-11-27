import { forwardRef } from "react";
import { Box } from "@mui/material";
import {
  CheckCircle,
  ErrorOutlined,
  InfoOutlined,
  WarningAmber,
} from "@mui/icons-material";
import { colors } from "../theme";

const TONES = {
  default: { background: colors.peach, icon: null },
  success: {
    background: colors.mint,
    icon: <CheckCircle fontSize="small" />,
    iconColor: "#137A52",
  },
  error: {
    background: colors.coral,
    icon: <ErrorOutlined fontSize="small" />,
    iconColor: "#8C1D18",
  },
  warning: {
    background: colors.yellow,
    icon: <WarningAmber fontSize="small" />,
    iconColor: "#7A5200",
  },
  info: {
    background: colors.sky,
    icon: <InfoOutlined fontSize="small" />,
    iconColor: "#1D4ED8",
  },
};

const ArcadeSnackbar = forwardRef(function ArcadeSnackbar(props, ref) {
  const {
    id,
    message,
    action,
    variant = "default",
    style,
    className,
    hideIconVariant,
  } = props;
  const tone = TONES[variant] ?? TONES.default;

  return (
    <Box
      ref={ref}
      role="alert"
      aria-describedby={id ? `${id}-message` : undefined}
      className={className}
      style={style}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        minWidth: { xs: "auto", sm: 280 },
        maxWidth: 460,
        px: 2,
        py: 1.5,
        backgroundColor: tone.background,
        color: colors.ink,
        border: "3px solid var(--arcade-stroke)",
        borderRadius: 18,
        boxShadow: "5px 5px 0 var(--arcade-stroke)",
        fontWeight: 800,
        fontSize: "0.95rem",
        lineHeight: 1.35,
      }}
    >
      {!hideIconVariant && tone.icon && (
        <Box
          component="span"
          sx={{
            display: "flex",
            flexShrink: 0,
            color: tone.iconColor,
          }}
        >
          {tone.icon}
        </Box>
      )}
      <Box
        component="span"
        id={id ? `${id}-message` : undefined}
        sx={{ minWidth: 0 }}
      >
        {message}
      </Box>
      {action && (
        <Box
          component="span"
          sx={{ ml: "auto", display: "flex", flexShrink: 0 }}
        >
          {typeof action === "function" ? action(id) : action}
        </Box>
      )}
    </Box>
  );
});

export default ArcadeSnackbar;
