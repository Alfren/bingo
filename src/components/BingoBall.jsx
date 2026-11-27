import { Box, Typography } from "@mui/material";
import { colors, displayFont } from "../theme";

const BingoBall = ({ value = null, accent = colors.yellow }) => {
  const idle = value === null || value === undefined;
  const label = idle ? "?" : String(value);
  const fontSize =
    label.length > 4
      ? { xs: "2.2rem", sm: "2.6rem" }
      : label.length > 2
        ? { xs: "3rem", sm: "3.6rem" }
        : { xs: "4rem", sm: "4.8rem" };

  return (
    <Box
      sx={{
        position: "relative",
        width: { xs: 164, sm: 190 },
        height: { xs: 164, sm: 190 },
        borderRadius: "50%",
        border: `4px solid ${colors.ink}`,
        backgroundColor: idle ? colors.white : accent,
        boxShadow: `8px 8px 0 ${colors.ink}`,
        display: "grid",
        placeItems: "center",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 13,
          borderRadius: "50%",
          border: "2px dashed rgba(27, 27, 47, 0.32)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          top: "13%",
          left: "17%",
          width: "28%",
          height: "17%",
          borderRadius: "50%",
          backgroundColor: "rgba(255, 255, 255, 0.6)",
          filter: "blur(2px)",
          transform: "rotate(-25deg)",
        },
      }}
    >
      <Typography
        key={label}
        className={idle ? undefined : "ball-pop"}
        sx={{
          position: "relative",
          zIndex: 1,
          fontFamily: displayFont,
          fontWeight: 700,
          lineHeight: 1,
          fontSize: idle ? { xs: "4rem", sm: "4.8rem" } : fontSize,
          color: idle ? "rgba(27, 27, 47, 0.25)" : colors.ink,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
};

export default BingoBall;
