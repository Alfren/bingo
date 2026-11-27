import { useEffect, useRef, useState } from "react";
import {
  Casino,
  DeleteOutlined,
  MoreVert,
  Replay,
  Shuffle,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  LinearProgress,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import BingoBall from "./BingoBall";
import { colors, displayFont } from "../theme";
import { getGroupAccent } from "../utils/groupColors";

const GameCard = ({ group, onDraw, onReset, onDelete }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const historyRef = useRef(null);

  const total = Number(group.total);
  const next = Number(group.next);
  const min = Number(group.min);
  const max = min + total - 1;
  const drawn = group.count.slice(0, next);
  const remaining = total - next;
  const complete = next >= total;
  const currentNumber = next > 0 ? group.count[next - 1] : null;
  const progress = total > 0 ? (next / total) * 100 : 0;
  const accent = getGroupAccent(group);
  const menuOpen = Boolean(anchorEl);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollLeft = historyRef.current.scrollWidth;
    }
  }, [next]);

  const closeMenu = () => setAnchorEl(null);

  return (
    <Card
      className="card-in"
      sx={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        height: "100%",
      }}
    >
      <Box
        sx={{
          height: 10,
          flexShrink: 0,
          backgroundColor: accent,
          borderBottom: "3px solid var(--arcade-stroke)",
        }}
      />
      <CardContent
        sx={{
          p: { xs: 2.25, sm: 3 },
          display: "flex",
          flexDirection: "column",
          gap: 2,
          flex: 1,
          "&:last-child": { pb: { xs: 2.25, sm: 3 } },
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h5" noWrap title={group.name}>
              {group.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: 800, color: "text.secondary" }}
            >
              Numbers {min}–{max}
            </Typography>
          </Box>
          <Chip
            size="small"
            label={`${next} / ${total}`}
            sx={{
              mt: 0.5,
              flexShrink: 0,
              backgroundColor: "var(--arcade-chip-bg)",
            }}
          />
          <Tooltip title="Game options">
            <IconButton
              size="small"
              aria-label={`Options for ${group.name}`}
              onClick={(event) => setAnchorEl(event.currentTarget)}
              sx={{ mt: 0.25 }}
            >
              <MoreVert fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>

        <Box
          sx={{
            position: "relative",
            display: "grid",
            justifyItems: "center",
            gap: 1.5,
            py: 1.5,
          }}
        >
          {complete && (
            <Box
              className="bingo-sticker"
              sx={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%) rotate(-6deg)",
                px: 1.75,
                py: 0.35,
                zIndex: 2,
                backgroundColor: colors.yellow,
                border: "3px solid var(--arcade-stroke)",
                borderRadius: 999,
                boxShadow: "3px 3px 0 var(--arcade-stroke)",
                color: colors.ink,
                fontFamily: displayFont,
                fontWeight: 700,
                fontSize: "1.05rem",
                whiteSpace: "nowrap",
              }}
            >
              BINGO!
            </Box>
          )}
          <BingoBall value={currentNumber} accent={accent} />
          <Typography
            sx={{
              minHeight: 24,
              fontWeight: 800,
              color: complete ? "success.main" : "text.secondary",
            }}
          >
            {complete
              ? "Card full — nice work!"
              : next === 0
                ? "Tap draw to start"
                : `${remaining} number${remaining === 1 ? "" : "s"} to go`}
          </Typography>
        </Box>

        <Box>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ "& .MuiLinearProgress-bar": { backgroundColor: accent } }}
          />
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", mt: 0.75 }}
          >
            <Typography variant="caption" sx={{ fontWeight: 800 }}>
              {next} drawn
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 800 }}>
              {remaining} left
            </Typography>
          </Stack>
        </Box>

        <Button
          fullWidth
          size="large"
          variant="contained"
          onClick={complete ? onReset : onDraw}
          startIcon={complete ? <Replay /> : <Casino />}
          sx={{
            minHeight: 58,
            fontSize: { xs: "1.05rem", sm: "1.15rem" },
            flexShrink: 0,
          }}
        >
          {complete ? "Play again" : "Draw number"}
        </Button>

        {drawn.length > 0 && (
          <Box>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                fontWeight: 800,
                color: "text.secondary",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Drawn
            </Typography>
            <Box
              ref={historyRef}
              aria-label="Drawn numbers"
              sx={{
                display: "flex",
                gap: 1,
                overflowX: "auto",
                py: 0.75,
                px: 0.25,
                scrollbarWidth: "thin",
              }}
            >
              {drawn.map((number, index) => {
                const latest = index === drawn.length - 1;
                return (
                  <Box
                    key={`${group.id}-${index}`}
                    sx={{
                      flex: "0 0 auto",
                      minWidth: 38,
                      height: 38,
                      px: 1,
                      borderRadius: 999,
                      display: "grid",
                      placeItems: "center",
                      fontSize: "0.85rem",
                      fontWeight: 900,
                      color: latest ? colors.ink : "text.primary",
                      border: "2px solid var(--arcade-stroke)",
                      backgroundColor: latest
                        ? accent
                        : "var(--arcade-surface)",
                      boxShadow: latest
                        ? "2px 2px 0 var(--arcade-stroke)"
                        : "none",
                    }}
                  >
                    {number}
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={closeMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem
            onClick={() => {
              closeMenu();
              onReset();
            }}
          >
            <ListItemIcon>
              <Shuffle fontSize="small" />
            </ListItemIcon>
            {next === 0 ? "Reshuffle numbers" : "Reset game"}
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeMenu();
              onDelete();
            }}
            sx={{ color: "error.main" }}
          >
            <ListItemIcon>
              <DeleteOutlined fontSize="small" sx={{ color: "error.main" }} />
            </ListItemIcon>
            Delete game
          </MenuItem>
        </Menu>
      </CardContent>
    </Card>
  );
};

export default GameCard;
