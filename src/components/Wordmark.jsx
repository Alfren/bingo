import { Box, Typography } from "@mui/material";
import { colors, displayFont } from "../theme";

const Wordmark = () => (
  <Box
    sx={{
      px: 1.5,
      py: 0.5,
      display: "inline-flex",
      alignSelf: "flex-start",
      alignItems: "baseline",
      backgroundColor: colors.yellow,
      border: `3px solid ${colors.ink}`,
      borderRadius: "14px 18px 16px 20px",
      boxShadow: `3px 3px 0 ${colors.ink}`,
      transform: "rotate(-2deg)",
    }}
  >
    <Typography
      sx={{
        fontFamily: displayFont,
        fontWeight: 700,
        fontSize: { xs: "1.3rem", sm: "1.55rem" },
        lineHeight: 1,
        letterSpacing: "0.02em",
      }}
    >
      BINGO
    </Typography>
    <Typography
      sx={{
        fontFamily: displayFont,
        fontWeight: 700,
        fontSize: { xs: "1.3rem", sm: "1.55rem" },
        lineHeight: 1,
        color: colors.coral,
      }}
    >
      !
    </Typography>
  </Box>
);

export default Wordmark;
