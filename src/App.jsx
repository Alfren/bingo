import { useEffect, useRef, useState } from "react";
import { Box, Chip, CircularProgress, Stack, Typography } from "@mui/material";
import { useSnackbar } from "notistack";
import confetti from "canvas-confetti";
import ConfirmDialog from "./components/ConfirmDialog";
import CreateGroupDialog from "./components/CreateGroupDialog";
import EmptyState from "./components/EmptyState";
import GameCard from "./components/GameCard";
import GamesDrawer from "./components/GamesDrawer";
import MobileHeader from "./components/MobileHeader";
import {
  addGroup,
  deleteDatabase,
  deleteGroup,
  listGroups,
  saveGroup,
} from "./db";
import { colors } from "./theme";
import { shuffle } from "./utils/shuffle";

const App = () => {
  const { enqueueSnackbar: msg } = useSnackbar();
  const [groups, setGroups] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerCollapsed, setDrawerCollapsed] = useState(false);
  const [devMode, setDevMode] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const busyGroups = useRef(new Set());

  const refreshGroups = async (preferredId) => {
    try {
      const nextGroups = await listGroups();
      setGroups(nextGroups);
      setActiveId((current) => {
        const target = preferredId ?? current;
        if (nextGroups.some((group) => group.id === target)) {
          return target;
        }
        return nextGroups[0]?.id ?? null;
      });
    } catch (error) {
      console.error(error);
      setGroups([]);
      setActiveId(null);
      msg("Couldn't load your games. Refresh and try again.", {
        variant: "error",
      });
    }
  };

  useEffect(() => {
    refreshGroups();
    // Only run on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreateDialog = () => {
    setMobileOpen(false);
    setShowCreate(true);
  };

  const createGroup = async ({ groupName, groupCount, groupMin }) => {
    const name = groupName.trim();

    if (!name) {
      msg("Enter a game name before creating the game.", {
        variant: "error",
      });
      return;
    }

    const duplicate = (groups ?? []).some(
      (group) => group.name.trim().toLowerCase() === name.toLowerCase()
    );
    if (duplicate) {
      msg(`A game named “${name}” already exists. Choose a different name.`, {
        variant: "error",
      });
      return;
    }

    try {
      const id = await addGroup({
        name,
        count: shuffle(Number(groupCount), Number(groupMin)),
        min: Number(groupMin),
        total: Number(groupCount),
        next: 0,
        expanded: true,
      });
      setShowCreate(false);
      msg(`“${name}” is ready!`, { variant: "success" });
      await refreshGroups(id);
    } catch (error) {
      console.error(error);
      const isDuplicate =
        error?.name === "ConstraintError" ||
        /constraint/i.test(error?.message ?? "");
      msg(
        isDuplicate
          ? `A game named “${name}” already exists. Choose a different name.`
          : "Couldn't create the game. Please try again.",
        { variant: "error" }
      );
    }
  };

  const persistGroup = async (group) => {
    try {
      await saveGroup(group);
      await refreshGroups();
      return true;
    } catch (error) {
      console.error(error);
      msg("Couldn't update the game. Please try again.", {
        variant: "error",
      });
      return false;
    }
  };

  const celebrate = () => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    confetti({
      particleCount: 120,
      spread: 78,
      startVelocity: 42,
      origin: { y: 0.62 },
      colors: [
        colors.coral,
        colors.yellow,
        colors.mint,
        colors.pink,
        colors.sky,
        colors.lavender,
      ],
      disableForReducedMotion: true,
    });
  };

  const drawNext = async (group) => {
    if (busyGroups.current.has(group.id)) return;
    busyGroups.current.add(group.id);

    const next = Number(group.next) + 1;
    try {
      const saved = await persistGroup({ ...group, next });
      if (saved && next >= Number(group.total)) {
        celebrate();
      }
    } finally {
      busyGroups.current.delete(group.id);
    }
  };

  const reshuffleGroup = async (group) => {
    const saved = await persistGroup({
      ...group,
      count: shuffle(Number(group.total), Number(group.min)),
      next: 0,
      min: Number(group.min),
      total: Number(group.total),
    });

    if (saved) {
      msg("Numbers shuffled — ready to play!", { variant: "success" });
    }
  };

  const requestResetGroup = (group) => {
    const next = Number(group.next);
    const total = Number(group.total);

    if (next === 0 || next >= total) {
      reshuffleGroup(group);
      return;
    }

    setConfirm({
      title: `Reset “${group.name}”?`,
      message: `This clears ${next} drawn number${
        next === 1 ? "" : "s"
      } and shuffles a fresh deck.`,
      confirmLabel: "Reset game",
      action: () => reshuffleGroup(group),
    });
  };

  const removeGroup = async (group) => {
    try {
      await deleteGroup(group.id);
      await refreshGroups();
      msg("Game deleted", { variant: "success" });
    } catch (error) {
      console.error(error);
      msg("Couldn't delete the game. Please try again.", {
        variant: "error",
      });
    }
  };

  const requestDeleteGroup = (group) => {
    setConfirm({
      title: `Delete “${group.name}”?`,
      message:
        "This removes the game and its draw history. This cannot be undone.",
      confirmLabel: "Delete game",
      action: () => removeGroup(group),
    });
  };

  const resetAll = async () => {
    try {
      await deleteDatabase();
      setGroups([]);
      setActiveId(null);
      msg("All data reset", { variant: "success" });
    } catch (error) {
      console.error(error);
      msg("Couldn't reset your data. Please try again.", {
        variant: "error",
      });
    }
  };

  const requestResetAll = () => {
    setConfirm({
      title: "Reset everything?",
      message:
        "Every game and all draw history will be deleted from this browser.",
      confirmLabel: "Reset all data",
      action: resetAll,
    });
  };

  const handleConfirm = () => {
    const action = confirm?.action;
    setConfirm(null);
    action?.();
  };

  const games = groups ?? [];
  const activeGame =
    games.find((group) => group.id === activeId) ?? games[0] ?? null;
  const activeIndex = games.findIndex((group) => group.id === activeGame?.id);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <GamesDrawer
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        groups={games}
        activeId={activeGame?.id ?? null}
        onSelect={(id) => {
          setActiveId(id);
          setMobileOpen(false);
        }}
        onNewGame={openCreateDialog}
        devMode={devMode}
        onToggleDevMode={() => setDevMode((value) => !value)}
        onResetAll={requestResetAll}
        collapsed={drawerCollapsed}
        onToggleCollapsed={() => setDrawerCollapsed((value) => !value)}
      />

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <MobileHeader
          onOpenDrawer={() => setMobileOpen(true)}
          onNewGame={openCreateDialog}
        />

        <Box
          component="main"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            px: { xs: 2, md: 4 },
            pt: { xs: 3, md: 4 },
            pb: 4,
          }}
        >
          {groups === null ? (
            <Box sx={{ display: "grid", placeItems: "center", py: 12 }}>
              <CircularProgress aria-label="Loading games" />
            </Box>
          ) : !activeGame ? (
            <Box sx={{ width: "100%", maxWidth: 620 }}>
              <EmptyState onCreate={openCreateDialog} />
            </Box>
          ) : (
            <>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  width: "100%",
                  maxWidth: 620,
                  mb: 2,
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    fontWeight: 900,
                    letterSpacing: "0.14em",
                    color: "text.secondary",
                  }}
                >
                  Now playing
                </Typography>
                {games.length > 1 && (
                  <Chip
                    size="small"
                    label={`${activeIndex + 1} of ${games.length}`}
                    sx={{ backgroundColor: "var(--arcade-chip-bg)" }}
                  />
                )}
              </Stack>

              <Box sx={{ width: "100%", maxWidth: 620 }}>
                <GameCard
                  key={activeGame.id}
                  group={activeGame}
                  onDraw={() => drawNext(activeGame)}
                  onReset={() => requestResetGroup(activeGame)}
                  onDelete={() => requestDeleteGroup(activeGame)}
                />
              </Box>
            </>
          )}

          {devMode && (
            <Box
              component="pre"
              sx={{
                mt: 4,
                width: "100%",
                maxWidth: 620,
                p: 2,
                maxHeight: 360,
                overflow: "auto",
                backgroundColor: colors.ink,
                color: "#F8F8FF",
                border: "3px solid var(--arcade-stroke)",
                borderRadius: 4,
                fontSize: "0.8rem",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {JSON.stringify(groups, null, 2)}
            </Box>
          )}
        </Box>
      </Box>

      <CreateGroupDialog
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreate={createGroup}
        existingNames={games.map((group) => group.name)}
      />

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title ?? ""}
        message={confirm?.message ?? ""}
        confirmLabel={confirm?.confirmLabel ?? "Confirm"}
        onConfirm={handleConfirm}
        onClose={() => setConfirm(null)}
      />
    </Box>
  );
};

export default App;
