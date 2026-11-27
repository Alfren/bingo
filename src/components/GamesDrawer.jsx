import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  Add,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  DarkMode,
  DeleteForever,
  LightMode,
  MoreVert,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import Wordmark from "./Wordmark";
import { useColorMode } from "../colorMode";
import { colors } from "../theme";
import { getGroupAccent } from "../utils/groupColors";

const DRAWER_WIDTH = { xs: 280, sm: 260, md: 300 };

const GamesDrawer = ({
  mobileOpen,
  onClose,
  groups,
  activeId,
  onSelect,
  onNewGame,
  devMode,
  onToggleDevMode,
  onResetAll,
  collapsed,
  onToggleCollapsed,
}) => {
  const theme = useTheme();
  const { mode, toggle: toggleColorMode } = useColorMode();
  const isTablet = useMediaQuery(theme.breakpoints.up("sm"));
  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  const closeMenu = () => setAnchorEl(null);

  const content = (
    <Box
      id="games-drawer"
      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
    >
      <Box
        sx={{
          p: { xs: 2.25, md: 2.5 },
          pb: 1.5,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Wordmark />
        <Button
          fullWidth
          variant="contained"
          startIcon={<Add />}
          onClick={onNewGame}
        >
          New game
        </Button>
      </Box>

      <Divider
        sx={{ borderColor: "var(--arcade-stroke)", borderBottomWidth: 1 }}
      />

      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          px: 2.25,
          pt: 2,
          pb: 1,
        }}
      >
        <Typography
          variant="overline"
          sx={{
            fontWeight: 900,
            letterSpacing: "0.12em",
            color: "text.secondary",
          }}
        >
          Games
        </Typography>
        <Chip
          size="small"
          label={groups.length}
          sx={{ backgroundColor: "var(--arcade-chip-bg)" }}
        />
      </Stack>

      <Box
        component="nav"
        sx={{ flex: 1, overflowY: "auto", px: 1.5, pb: 1.5 }}
      >
        {groups.length === 0 ? (
          <Typography
            variant="body2"
            sx={{ px: 1, py: 2, fontWeight: 700, color: "text.secondary" }}
          >
            No games yet. Create one to start calling.
          </Typography>
        ) : (
          <List disablePadding>
            {groups.map((group) => {
              const accent = getGroupAccent(group);
              const total = Number(group.total);
              const next = Number(group.next);
              const complete = next >= total;
              const active = group.id === activeId;

              return (
                <ListItemButton
                  key={group.id}
                  selected={active}
                  aria-label={`Show ${group.name}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => onSelect(group.id)}
                  sx={{
                    mb: 1,
                    px: 1.25,
                    py: 1,
                    borderRadius: 3,
                    color: active ? colors.ink : "text.primary",
                    border: `2px solid ${
                      active ? "var(--arcade-stroke)" : "transparent"
                    }`,
                    backgroundColor: active ? accent : "transparent",
                    boxShadow: active
                      ? "3px 3px 0 var(--arcade-stroke)"
                      : "none",
                    "&.Mui-selected": { backgroundColor: accent },
                    "&.Mui-selected:hover": { backgroundColor: accent },
                    "&:hover": {
                      backgroundColor: active
                        ? accent
                        : "rgba(127, 127, 150, 0.12)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      flexShrink: 0,
                      mr: 1.25,
                      borderRadius: "50%",
                      border: "2px solid var(--arcade-stroke)",
                      backgroundColor: accent,
                    }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      noWrap
                      sx={{ fontWeight: 800, lineHeight: 1.2 }}
                    >
                      {group.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 700,
                        color: active
                          ? "rgba(27, 27, 47, 0.72)"
                          : "text.secondary",
                      }}
                    >
                      {Number(group.min)}–{Number(group.min) + total - 1} ·{" "}
                      {next}/{total}
                    </Typography>
                  </Box>
                  {complete && (
                    <Chip
                      size="small"
                      label="BINGO!"
                      color="success"
                      sx={{
                        ml: 1,
                        height: 24,
                        fontSize: "0.65rem",
                        backgroundColor: colors.mint,
                        color: colors.ink,
                        "& .MuiChip-label": { px: 1.25 },
                      }}
                    />
                  )}
                </ListItemButton>
              );
            })}
          </List>
        )}
      </Box>

      <Divider sx={{ borderColor: "var(--arcade-stroke)" }} />

      <Box
        sx={{
          p: { xs: 1.5, md: 2 },
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            flex: 1,
            fontWeight: 700,
            color: "text.secondary",
            lineHeight: 1.3,
          }}
        >
          Made with{" "}
          <Box component="span" sx={{ color: colors.coral }}>
            ❤
          </Box>{" "}
          by Mein Mann, Wizard
        </Typography>
        <Tooltip
          title={
            mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          <IconButton
            size="small"
            aria-label={
              mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={toggleColorMode}
          >
            {mode === "dark" ? (
              <LightMode fontSize="small" />
            ) : (
              <DarkMode fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
        <Tooltip title="Settings">
          <IconButton
            size="small"
            aria-label="Settings"
            onClick={(event) => setAnchorEl(event.currentTarget)}
          >
            <MoreVert />
          </IconButton>
        </Tooltip>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={closeMenu}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MenuItem
          onClick={() => {
            onToggleDevMode();
            closeMenu();
          }}
        >
          <ListItemIcon>
            <Code fontSize="small" />
          </ListItemIcon>
          Developer mode
          {devMode && (
            <Check
              sx={{ ml: "auto", color: "success.main" }}
              fontSize="small"
            />
          )}
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => {
            closeMenu();
            onResetAll();
          }}
          sx={{ color: "error.main" }}
        >
          <ListItemIcon>
            <DeleteForever fontSize="small" sx={{ color: "error.main" }} />
          </ListItemIcon>
          Reset all data
        </MenuItem>
      </Menu>
    </Box>
  );

  const paperSx = {
    width: DRAWER_WIDTH,
    boxSizing: "border-box",
    backgroundColor: theme.palette.background.paper,
    borderRight: "3px solid var(--arcade-stroke)",
  };

  if (isTablet) {
    return (
      <>
        <Drawer
          variant="permanent"
          open
          sx={{
            width: collapsed ? 0 : DRAWER_WIDTH,
            flexShrink: 0,
            transition: "width 220ms ease",
            "& .MuiDrawer-paper": {
              ...paperSx,
              transform: collapsed ? "translateX(-100%)" : "none",
              transition: "transform 220ms ease",
            },
          }}
        >
          <Box
            inert={collapsed ? true : undefined}
            aria-hidden={collapsed ? true : undefined}
            sx={{ height: "100%" }}
          >
            {content}
          </Box>
        </Drawer>

        <Tooltip
          title={collapsed ? "Expand games" : "Collapse games"}
          placement="right"
        >
          <IconButton
            aria-label={collapsed ? "Expand games list" : "Collapse games list"}
            aria-expanded={!collapsed}
            aria-controls="games-drawer"
            onClick={() => {
              closeMenu();
              onToggleCollapsed();
            }}
            sx={{
              position: "fixed",
              top: "50%",
              left: collapsed ? 0 : DRAWER_WIDTH,
              transform: "translateY(-50%)",
              zIndex: theme.zIndex.drawer + 1,
              width: 34,
              height: 64,
              borderRadius: "0 16px 16px 0",
              border: "3px solid var(--arcade-stroke)",
              backgroundColor: colors.yellow,
              color: colors.ink,
              boxShadow: "3px 3px 0 var(--arcade-stroke)",
              transition: "left 220ms ease, background-color 120ms ease",
              "&:hover": { backgroundColor: colors.yellow },
            }}
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </IconButton>
        </Tooltip>
      </>
    );
  }

  return (
    <Drawer
      variant="temporary"
      open={mobileOpen}
      onClose={onClose}
      sx={{ "& .MuiDrawer-paper": paperSx }}
    >
      {content}
    </Drawer>
  );
};

export default GamesDrawer;
