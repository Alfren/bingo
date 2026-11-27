import { Add, Menu as MenuIcon } from "@mui/icons-material";
import { Box, Button, IconButton } from "@mui/material";
import Wordmark from "./Wordmark";
import { colors } from "../theme";

const MobileHeader = ({ onOpenDrawer, onNewGame }) => (
  <Box
    component="header"
    sx={{
      display: { xs: "flex", sm: "none" },
      position: "sticky",
      top: 0,
      zIndex: 20,
      alignItems: "center",
      gap: 1,
      px: 1.5,
      py: 1.25,
      backgroundColor: "rgba(255, 247, 232, 0.88)",
      backdropFilter: "blur(12px)",
      borderBottom: `2px solid ${colors.ink}`,
    }}
  >
    <IconButton aria-label="Open games list" onClick={onOpenDrawer}>
      <MenuIcon />
    </IconButton>
    <Wordmark />
    <Box sx={{ flex: 1 }} />
    <Button
      variant="contained"
      aria-label="New game"
      onClick={onNewGame}
      sx={{ minWidth: 0, px: 1.5 }}
    >
      <Add />
    </Button>
  </Box>
);

export default MobileHeader;
