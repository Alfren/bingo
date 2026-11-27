import { Add } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { colors, displayFont } from "../theme";

const LETTERS = ["B", "I", "N", "G", "O"];
const LETTER_COLORS = [
  colors.yellow,
  colors.mint,
  colors.pink,
  colors.lavender,
  colors.sky,
];

const EmptyState = ({ onCreate }) => (
  <Card sx={{ maxWidth: 640, mx: "auto", mt: { xs: 2, md: 4 } }}>
    <CardContent
      sx={{
        p: { xs: 3, md: 5 },
        textAlign: "center",
        "&:last-child": { pb: { xs: 3, md: 5 } },
      }}
    >
      <Box
        className="bob"
        aria-hidden="true"
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: { xs: 0.5, sm: 1.5 },
          mb: 3,
        }}
      >
        {LETTERS.map((letter, index) => (
          <Box
            key={letter}
            sx={{
              width: { xs: 40, sm: 64 },
              height: { xs: 40, sm: 64 },
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              backgroundColor: LETTER_COLORS[index],
              border: "3px solid var(--arcade-stroke)",
              boxShadow: "4px 4px 0 var(--arcade-stroke)",
              transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)`,
            }}
          >
            <Typography
              sx={{
                fontFamily: displayFont,
                fontWeight: 700,
                fontSize: { xs: "1.2rem", sm: "1.9rem" },
                color: colors.ink,
              }}
            >
              {letter}
            </Typography>
          </Box>
        ))}
      </Box>

      <Typography variant="h4" sx={{ mb: 1 }}>
        Your first game starts here
      </Typography>
      <Typography
        sx={{
          maxWidth: 420,
          mx: "auto",
          mb: 3,
          color: "text.secondary",
          fontWeight: 700,
        }}
      >
        Create a game, then tap <strong>Draw number</strong> to start calling.
        Every game gets its own shuffled deck.
      </Typography>
      <Button
        size="large"
        variant="contained"
        startIcon={<Add />}
        onClick={onCreate}
      >
        Create your first game
      </Button>
    </CardContent>
  </Card>
);

export default EmptyState;
