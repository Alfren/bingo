import { useEffect, useRef, useState } from "react";
import { Casino, Close } from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { colors } from "../theme";

const MAX_GROUP_COUNT = 1000;
const MAX_LOWEST_NUMBER = 100000;

const clampNumber = (value, max) => {
  if (value === "") return "";
  const num = Math.floor(Number(value));
  if (Number.isNaN(num)) return "";
  return String(Math.min(Math.max(num, 0), max));
};

const CreateGroupDialog = ({ open, onClose, onCreate, existingNames = [] }) => {
  const [groupName, setGroupName] = useState("");
  const [groupMin, setGroupMin] = useState("");
  const [groupCount, setGroupCount] = useState("");
  const [viewportHeight, setViewportHeight] = useState(null);
  const [showErrors, setShowErrors] = useState(false);
  const nameRef = useRef(null);
  const minRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setGroupName("");
      setGroupMin("");
      setGroupCount("");
      setShowErrors(false);
    }
  }, [open]);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return undefined;

    const updateHeight = () => setViewportHeight(viewport.height);
    updateHeight();
    viewport.addEventListener("resize", updateHeight);
    viewport.addEventListener("scroll", updateHeight);

    return () => {
      viewport.removeEventListener("resize", updateHeight);
      viewport.removeEventListener("scroll", updateHeight);
    };
  }, []);

  const min = Number(groupMin);
  const count = Number(groupCount);
  const trimmedName = groupName.trim();
  const duplicateName =
    trimmedName.length > 0 &&
    existingNames.some(
      (name) => String(name).trim().toLowerCase() === trimmedName.toLowerCase()
    );

  const nameValid = trimmedName.length > 0 && !duplicateName;
  const minValid =
    groupMin !== "" &&
    Number.isInteger(min) &&
    min >= 0 &&
    min <= MAX_LOWEST_NUMBER;
  const countValid =
    groupCount !== "" &&
    Number.isInteger(count) &&
    count >= 1 &&
    count <= MAX_GROUP_COUNT;
  const isValid = nameValid && minValid && countValid;

  const nameError = duplicateName
    ? `“${trimmedName}” is already in use. Choose a different name.`
    : showErrors && !trimmedName
      ? "Enter a game name."
      : "";
  const minError =
    showErrors && !minValid
      ? groupMin === ""
        ? "Enter the lowest number."
        : `Use a whole number from 0 to ${MAX_LOWEST_NUMBER.toLocaleString()}.`
      : "";
  const countError =
    showErrors && !countValid
      ? groupCount === ""
        ? "Enter how many numbers."
        : `Choose between 1 and ${MAX_GROUP_COUNT} numbers.`
      : "";

  const submit = () => {
    setShowErrors(true);

    if (!isValid) {
      if (!nameValid) {
        nameRef.current?.focus();
      } else if (!minValid) {
        minRef.current?.focus();
      } else if (!countValid) {
        countRef.current?.focus();
      }
      return;
    }

    onCreate({ groupName: trimmedName, groupCount, groupMin });
  };

  const applyPreset = (presetCount) => {
    setGroupMin("1");
    setGroupCount(String(presetCount));
  };

  // Keep the dialog inside the visible area when the on-screen keyboard opens.
  const dialogMaxHeight = viewportHeight
    ? `${Math.max(viewportHeight - 32, 240)}px`
    : { xs: "calc(100dvh - 24px)", sm: "calc(100dvh - 64px)" };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      sx={{ "& .MuiDialog-container": { alignItems: "flex-start" } }}
      slotProps={{
        paper: {
          sx: {
            maxHeight: dialogMaxHeight,
            m: { xs: 1.5, sm: 2.5 },
            mt: { xs: 1.5, sm: 3 },
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          pr: 2,
          py: { xs: 1.5, sm: 2 },
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            flexShrink: 0,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            backgroundColor: colors.yellow,
            border: "2px solid var(--arcade-stroke)",
            color: colors.ink,
          }}
        >
          <Casino fontSize="small" />
        </Box>
        New game
        <IconButton
          aria-label="Close"
          onClick={onClose}
          size="small"
          sx={{ ml: "auto" }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: { xs: 1, sm: 1.5 }, px: { xs: 2, sm: 3 } }}>
        <Typography sx={{ mb: 2, color: "text.secondary", fontWeight: 700 }}>
          Give it a name, pick the number range, and you&apos;re ready to call.
        </Typography>

        <Stack spacing={2}>
          <TextField
            inputRef={nameRef}
            label="Game name"
            value={groupName}
            fullWidth
            required
            error={Boolean(nameError)}
            helperText={nameError || undefined}
            onChange={(event) => setGroupName(event.target.value)}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              inputRef={minRef}
              label="Lowest number"
              value={groupMin}
              type="number"
              fullWidth
              required
              error={Boolean(minError)}
              helperText={minError || undefined}
              onChange={(event) =>
                setGroupMin(clampNumber(event.target.value, MAX_LOWEST_NUMBER))
              }
              slotProps={{ htmlInput: { min: 0, max: MAX_LOWEST_NUMBER } }}
            />
            <TextField
              inputRef={countRef}
              label="How many numbers"
              value={groupCount}
              type="number"
              fullWidth
              required
              error={Boolean(countError)}
              onChange={(event) =>
                setGroupCount(clampNumber(event.target.value, MAX_GROUP_COUNT))
              }
              slotProps={{ htmlInput: { min: 1, max: MAX_GROUP_COUNT } }}
              helperText={countError || `1–${MAX_GROUP_COUNT} numbers`}
            />
          </Stack>

          <Box>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mb: 1,
                fontWeight: 800,
                color: "text.secondary",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Quick start
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: "wrap" }}
            >
              <Button
                size="small"
                variant="outlined"
                onClick={() => applyPreset(75)}
              >
                75-ball
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => applyPreset(90)}
              >
                90-ball
              </Button>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: { xs: 2, sm: 3 }, pt: 1 }}>
        <Button color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={submit}>
          Create game
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateGroupDialog;
