"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Crosshair, Globe, Minus, Plus, ScrollText, X } from "lucide-react";
import type {
  ActiveTab,
  BraveryMedal,
  Coordinates,
  GpsStatus,
  MapTheme,
  MisionTematica,
  PlayerProgress,
  ResearchLupa,
  Treasure,
} from "@/types/game";
import {
  BANDIT_STAIN_RADIUS_METERS,
  calculateDistanceMeters,
  DEFAULT_FALLBACK_COORDS,
  DINO_WILD_RADIUS_METERS,
  HAUNTED_HORROR_RADIUS_METERS,
  MONSTER_CHASE_RADIUS_METERS,
  UNLOCK_RADIUS_METERS,
} from "@/lib/geo";
import { calculateLevelInfo } from "@/lib/progression";
import { EMPTY_PROGRESS, loadProgress, saveProgress } from "@/lib/storage";
import { MAX_PHOTOS_PER_POINT } from "@/lib/imageUpload";
import {
  generateNearbyTreasures,
  mergeFixedLandmarks,
} from "@/lib/treasureGenerator";
import { MISIONES_SANTIAGO } from "@/data/misionesSantiago";
import { musicaMisterio, type ModoMusica } from "@/utils/musicaMisterio";
import { gestorMusicaCategorias } from "@/utils/gestorMusicaCategorias";
import { reproducirDesplieguePergamino } from "@/utils/sonidoPergamino";
import { MapCanvas } from "./MapCanvas";
import { TopHud } from "./TopHud";
import { BottomNav } from "./BottomNav";
import { TreasureDrawer } from "./TreasureDrawer";
import { TreasureModal } from "./TreasureModal";
import { LegendaryTreeCardModal } from "./LegendaryTreeCardModal";
import { GrimoireView } from "./GrimoireView";
import { MisionesView } from "./MisionesView";
import { MissionCompleteModal } from "./MissionCompleteModal";
import { BraveryMedalModal } from "./BraveryMedalModal";
import { LupaInvestigacionModal } from "./LupaInvestigacionModal";
import { CofreMapaTesoroModal } from "./CofreMapaTesoroModal";
import { MedallaHonorBatallaModal } from "./MedallaHonorBatallaModal";

const USER_GRANTED_UNLOCK_IDS = [
  "tunel-matucana-santiago",
  "bovedas-subterraneas-barrio-yungay",
  "tranque-de-chada-mitos-leyendas",
  "maria-de-encio-primera-hechicera",
  "juana-codosero-juicio-brujeria-1693",
  "los-brujos-calle-lastra-1920",
  "oro-cacique-vitacura",
  "entierros-jesuitas-centro",
  "tesoro-laguna-aculeo",
  "fortuna-general-san-martin-huechuraba",
  "entierro-fundo-lo-aguila",
  "claudio-gay-naturalista",
  "joaquin-toesca-arquitecto",
  "andres-bello-humanista",
  "eloisa-diaz-primera-medica",
  "rodulfo-amando-philippi",
  "pedro-lira-pintura-chilena",
  "rebeca-matte-escultora",
  "benjamin-vicuna-mackenna",
  "gabriela-mistral-nobel",
  "claudio-arrau-pianista",
  "ernestina-perez-medicina",
  "pablo-neruda-la-chascona",
  "violeta-parra-folclore-louvre",
  "jose-toribio-medina-bibliografo",
  "matilde-perez-arte-cinetico",
  "motin-de-figueroa-1811",
  "combate-tres-acequias-1814",
  "batalla-de-chacabuco-1817",
  "batalla-de-maipu-1818",
  "motin-de-urriola-1851",
  "guerra-civil-santiago-1891",
] as const;

export function GameShell() {
  const [progress, setProgress] = useState<PlayerProgress>(EMPTY_PROGRESS);
  const [userCoords, setUserCoords] = useState<Coordinates>(
    DEFAULT_FALLBACK_COORDS
  );
  const [gpsStatus, setGpsStatus] = useState<GpsStatus>("locating");
  const [isVirtualMode, setIsVirtualMode] = useState<boolean>(false);
  const [isClearVision, setIsClearVision] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>("mapa");
  const [mapTheme, setMapTheme] = useState<MapTheme>("dark");
  const [is3DView, setIs3DView] = useState<boolean>(true);
  const [recenterSignal, setRecenterSignal] = useState<number>(0);
  const [zoomCommand, setZoomCommand] = useState<{
    delta: number;
    seq: number;
  } | null>(null);
  const [overviewSignal, setOverviewSignal] = useState<number>(0);
  const [isMapPanned, setIsMapPanned] = useState<boolean>(false);
  const [focusTarget, setFocusTarget] = useState<{
    coords: Coordinates;
    seq: number;
  } | null>(null);

  const [selectedTreasureId, setSelectedTreasureId] = useState<string | null>(
    null
  );
  const [activeMissionId, setActiveMissionId] = useState<string | null>(null);
  const [modalTreasure, setModalTreasure] = useState<Treasure | null>(null);
  const [missionModalState, setMissionModalState] = useState<{
    mision: MisionTematica;
    isNewlyEarned: boolean;
    leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  } | null>(null);
  const [braveryModalState, setBraveryModalState] = useState<{
    medal: BraveryMedal;
    treasure: Treasure;
    isNewlyEarned: boolean;
    leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  } | null>(null);
  const [lupaModalState, setLupaModalState] = useState<{
    lupa: ResearchLupa;
    treasure: Treasure;
    isNewlyEarned: boolean;
    leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  } | null>(null);
  const [chestModalState, setChestModalState] = useState<{
    treasure: Treasure;
    isNewlyOpened: boolean;
  } | null>(null);
  const [honorModalState, setHonorModalState] = useState<{
    treasure: Treasure;
    isNewlyEarned: boolean;
  } | null>(null);
  const [hoveredBandit, setHoveredBandit] = useState<Treasure | null>(null);
  const [recentJoyUnlock, setRecentJoyUnlock] = useState<Treasure | null>(null);
  const joyUnlockTimerRef = useRef<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const pendingLupaModalRef = useRef<{
    lupa: ResearchLupa;
    treasure: Treasure;
    isNewlyEarned: boolean;
    leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  } | null>(null);
  const userMutedMusicRef = useRef<boolean>(false);

  const pendingMissionModalRef = useRef<{
    mision: MisionTematica;
    isNewlyEarned: boolean;
    leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  } | null>(null);

  const pendingBraveryModalRef = useRef<{
    medal: BraveryMedal;
    treasure: Treasure;
    isNewlyEarned: boolean;
    leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  } | null>(null);

  const pendingChestModalRef = useRef<{
    treasure: Treasure;
    isNewlyOpened: boolean;
  } | null>(null);

  const pendingHonorModalRef = useRef<{
    treasure: Treasure;
    isNewlyEarned: boolean;
  } | null>(null);

  const isVirtualModeRef = useRef<boolean>(false);
  const hasInitializedTreasuresRef = useRef<boolean>(false);
  const isFallbackOriginRef = useRef<boolean>(false);
  const unlockedCountRef = useRef<number>(0);
  const originCoordsRef = useRef<Coordinates | null>(null);
  const autoOpenedIdsRef = useRef<Set<string>>(new Set());
  const lastAutoShownNearbyIdRef = useRef<string | null>(null);
  const appliedGrantsRef = useRef<Set<string>>(new Set());
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    isVirtualModeRef.current = isVirtualMode;
  }, [isVirtualMode]);

  useEffect(() => {
    unlockedCountRef.current = progress.unlockedIds.length;
    originCoordsRef.current = progress.originCoords;
  }, [progress.unlockedIds.length, progress.originCoords]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  // Helper to bootstrap treasures around a detected/fallback origin
  const spawnTreasuresAround = useCallback(
    (origin: Coordinates, isFallback: boolean, force = false) => {
      if (hasInitializedTreasuresRef.current && !force) return;
      hasInitializedTreasuresRef.current = true;
      isFallbackOriginRef.current = isFallback;
      originCoordsRef.current = origin;

      const generated = mergeFixedLandmarks(generateNearbyTreasures(origin));
      setProgress((prev) => {
        const next: PlayerProgress = {
          ...prev,
          treasures: generated,
          originCoords: origin,
        };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  // Load persisted progress & start real-time GPS watcher
  useEffect(() => {
    const saved = loadProgress();
    if (saved && saved.treasures.length > 0) {
      hasInitializedTreasuresRef.current = true;
      unlockedCountRef.current = saved.unlockedIds.length;
      originCoordsRef.current = saved.originCoords;
      const mergedSaved: PlayerProgress = {
        ...saved,
        treasures: mergeFixedLandmarks(saved.treasures),
      };
      setProgress(mergedSaved);
      if (saved.originCoords) {
        setUserCoords(saved.originCoords);
      }
    }
    setHydrated(true);

    // Fallback bootstrap timer so desktop browsers without GPS load smoothly
    const fallbackTimer = window.setTimeout(() => {
      if (!hasInitializedTreasuresRef.current) {
        setGpsStatus("fallback");
        setUserCoords(DEFAULT_FALLBACK_COORDS);
        spawnTreasuresAround(DEFAULT_FALLBACK_COORDS, true);
      }
    }, 2800);

    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      window.clearTimeout(fallbackTimer);
      setGpsStatus("fallback");
      spawnTreasuresAround(DEFAULT_FALLBACK_COORDS, true);
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        window.clearTimeout(fallbackTimer);
        const liveCoords: Coordinates = {
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
        };

        if (!isVirtualModeRef.current) {
          setUserCoords(liveCoords);
          setGpsStatus("active");
        }

        const currentOrigin = originCoordsRef.current;
        const farFromOrigin =
          currentOrigin !== null &&
          calculateDistanceMeters(currentOrigin, liveCoords) > 1000;

        if (!hasInitializedTreasuresRef.current) {
          spawnTreasuresAround(liveCoords, false, true);
          setRecenterSignal((n) => n + 1);
        } else if (
          (isFallbackOriginRef.current || farFromOrigin) &&
          unlockedCountRef.current === 0
        ) {
          // Real GPS resolved after fallback or user opened app in a new city with 0 progress
          spawnTreasuresAround(liveCoords, false, true);
          setRecenterSignal((n) => n + 1);
        }
      },
      () => {
        window.clearTimeout(fallbackTimer);
        if (!isVirtualModeRef.current) {
          setGpsStatus("fallback");
        }
        spawnTreasuresAround(DEFAULT_FALLBACK_COORDS, true);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 10000,
      }
    );

    return () => {
      window.clearTimeout(fallbackTimer);
      navigator.geolocation.clearWatch(watchId);
    };
  }, [spawnTreasuresAround]);

  // Persist progress whenever it updates after hydration
  useEffect(() => {
    if (!hydrated || progress.treasures.length === 0) return;
    saveProgress(progress);
  }, [hydrated, progress]);

  // Apply user-requested landmark unlocks automatically on any open tab/profile without duplicating XP
  useEffect(() => {
    if (!hydrated || progress.treasures.length === 0) {
      return;
    }

    const missingIds = USER_GRANTED_UNLOCK_IDS.filter(
      (id) =>
        !appliedGrantsRef.current.has(id) && !progress.unlockedIds.includes(id)
    );
    if (missingIds.length === 0) return;

    for (const id of missingIds) {
      appliedGrantsRef.current.add(id);
    }

    const now = new Date().toISOString();
    setProgress((prev) => {
      const actuallyMissing = missingIds.filter(
        (id) => !prev.unlockedIds.includes(id)
      );
      if (actuallyMissing.length === 0) return prev;

      let addedXp = 0;
      const nextUnlockedAt = { ...prev.unlockedAt };
      for (const id of actuallyMissing) {
        const found = prev.treasures.find((t) => t.id === id);
        if (found) {
          addedXp += found.xpRecompensa;
        }
        nextUnlockedAt[id] = now;
      }

      const nextXp = prev.xp + addedXp;
      const nextLevel = calculateLevelInfo(nextXp).nivel;
      const updated: PlayerProgress = {
        ...prev,
        xp: nextXp,
        nivel: nextLevel,
        unlockedIds: [...prev.unlockedIds, ...actuallyMissing],
        unlockedAt: nextUnlockedAt,
      };
      saveProgress(updated);
      return updated;
    });
  }, [hydrated, progress.treasures.length, progress.unlockedIds]);

  const unlockedSet = useMemo(
    () => new Set(progress.unlockedIds),
    [progress.unlockedIds]
  );

  // Merge user-uploaded gallery photos (up to 5 per point) seamlessly into treasures
  const hydratedTreasures = useMemo(() => {
    const customPhotos = progress.customPhotos ?? {};
    return progress.treasures.map((t) => {
      const userPhotos = customPhotos[t.id];
      if (!userPhotos || userPhotos.length === 0) return t;
      return {
        ...t,
        imagenesUsuario: userPhotos,
        imagenUrl: userPhotos[0],
        creditoFoto:
          userPhotos.length > 1
            ? `Tu galería · ${userPhotos.length}/${MAX_PHOTOS_PER_POINT} fotos reales`
            : "Foto real · Subida desde tu galería",
      };
    });
  }, [progress.treasures, progress.customPhotos]);

  const handleAddPhotos = useCallback(
    (treasureId: string, dataUrls: string[]) => {
      if (dataUrls.length === 0) return;

      const existing = progress.customPhotos?.[treasureId] ?? [];
      const remaining = Math.max(0, MAX_PHOTOS_PER_POINT - existing.length);
      if (remaining === 0) {
        showToast(
          `Este punto ya tiene el máximo de ${MAX_PHOTOS_PER_POINT} fotos.`
        );
        return;
      }

      const added = dataUrls.slice(0, remaining);
      const nextPhotos = [...existing, ...added].slice(0, MAX_PHOTOS_PER_POINT);

      setProgress((prev) => {
        const current = prev.customPhotos?.[treasureId] ?? [];
        const merged = [...current, ...added].slice(0, MAX_PHOTOS_PER_POINT);
        const updated: PlayerProgress = {
          ...prev,
          customPhotos: {
            ...(prev.customPhotos ?? {}),
            [treasureId]: merged,
          },
        };
        saveProgress(updated);
        return updated;
      });

      setModalTreasure((prev) =>
        prev && prev.id === treasureId
          ? {
              ...prev,
              imagenesUsuario: nextPhotos,
              imagenUrl: nextPhotos[0],
              creditoFoto:
                nextPhotos.length > 1
                  ? `Tu galería · ${nextPhotos.length}/${MAX_PHOTOS_PER_POINT} fotos reales`
                  : "Foto real · Subida desde tu galería",
            }
          : prev
      );

      showToast(
        added.length > 1
          ? `${added.length} fotos guardadas (${nextPhotos.length}/${MAX_PHOTOS_PER_POINT}) en el punto y Mi Grimorio.`
          : `Foto guardada (${nextPhotos.length}/${MAX_PHOTOS_PER_POINT}) en el punto y Mi Grimorio.`
      );
    },
    [progress.customPhotos, showToast]
  );

  const handleRemovePhoto = useCallback(
    (treasureId: string, photoIndex: number) => {
      const existing = progress.customPhotos?.[treasureId] ?? [];
      if (photoIndex < 0 || photoIndex >= existing.length) return;

      const nextPhotos = existing.filter((_, idx) => idx !== photoIndex);
      const originalTreasure = progress.treasures.find(
        (t) => t.id === treasureId
      );

      setProgress((prev) => {
        const current = prev.customPhotos?.[treasureId] ?? [];
        const filtered = current.filter((_, idx) => idx !== photoIndex);
        const nextCustomPhotos = { ...(prev.customPhotos ?? {}) };
        if (filtered.length > 0) {
          nextCustomPhotos[treasureId] = filtered;
        } else {
          delete nextCustomPhotos[treasureId];
        }
        const updated: PlayerProgress = {
          ...prev,
          customPhotos: nextCustomPhotos,
        };
        saveProgress(updated);
        return updated;
      });

      setModalTreasure((prev) =>
        prev && prev.id === treasureId
          ? {
              ...prev,
              imagenesUsuario: nextPhotos.length > 0 ? nextPhotos : undefined,
              imagenUrl: nextPhotos[0] ?? originalTreasure?.imagenUrl,
              creditoFoto:
                nextPhotos.length > 1
                  ? `Tu galería · ${nextPhotos.length}/${MAX_PHOTOS_PER_POINT} fotos reales`
                  : nextPhotos.length === 1
                    ? "Foto real · Subida desde tu galería"
                    : originalTreasure?.creditoFoto,
            }
          : prev
      );

      showToast(
        `Foto eliminada (${nextPhotos.length}/${MAX_PHOTOS_PER_POINT} en este punto).`
      );
    },
    [progress.customPhotos, progress.treasures, showToast]
  );

  // Compute nearest treasure (locked OR unlocked) currently inside the 40m radius
  const nearbyTreasure = useMemo(() => {
    let closest: { treasure: Treasure; distance: number } | null = null;
    for (const treasure of hydratedTreasures) {
      const dist = calculateDistanceMeters(userCoords, {
        lat: treasure.lat,
        lng: treasure.lng,
      });
      if (dist <= UNLOCK_RADIUS_METERS) {
        if (!closest || dist < closest.distance) {
          closest = { treasure, distance: dist };
        }
      }
    }
    return closest;
  }, [hydratedTreasures, userCoords]);

  // Automatically reveal the photograph + description card whenever player approaches
  // ANY point physically (GPS) or virtually (Virtual Mode) within 40m.
  useEffect(() => {
    if (!nearbyTreasure) {
      lastAutoShownNearbyIdRef.current = null;
      return;
    }
    if (modalTreasure) return;

    const { treasure } = nearbyTreasure;
    if (lastAutoShownNearbyIdRef.current !== treasure.id) {
      lastAutoShownNearbyIdRef.current = treasure.id;
      setSelectedTreasureId(treasure.id);
    }

    if (
      !unlockedSet.has(treasure.id) &&
      treasure.autoAbrirAlLlegar &&
      !autoOpenedIdsRef.current.has(treasure.id)
    ) {
      autoOpenedIdsRef.current.add(treasure.id);
      setActiveTab("mapa");
      setModalTreasure(treasure);
    }
  }, [nearbyTreasure, unlockedSet, modalTreasure]);

  const selectedTreasure = useMemo(() => {
    if (!selectedTreasureId) return null;
    return (
      hydratedTreasures.find((t) => t.id === selectedTreasureId) ?? null
    );
  }, [hydratedTreasures, selectedTreasureId]);

  const selectedDistance = useMemo(() => {
    if (!selectedTreasure) return 0;
    return calculateDistanceMeters(userCoords, {
      lat: selectedTreasure.lat,
      lng: selectedTreasure.lng,
    });
  }, [selectedTreasure, userCoords]);

  const levelInfo = useMemo(
    () => calculateLevelInfo(progress.xp),
    [progress.xp]
  );

  const unlockedCount = useMemo(
    () => progress.treasures.filter((t) => unlockedSet.has(t.id)).length,
    [progress.treasures, unlockedSet]
  );

  const completedMissionsCount = useMemo(
    () =>
      MISIONES_SANTIAGO.filter((m) =>
        m.puntosRequeridosIds.every((id) => unlockedSet.has(id))
      ).length,
    [unlockedSet]
  );

  const activeMission = useMemo(
    () => MISIONES_SANTIAGO.find((m) => m.id === activeMissionId) ?? null,
    [activeMissionId]
  );

  const highlightedTreasureIds = useMemo(
    () => activeMission?.puntosRequeridosIds ?? [],
    [activeMission]
  );

  // Automatic Mission Completion Reward Engine:
  // Awards medal + bonus XP the moment all required points of a mission are unlocked
  useEffect(() => {
    if (!hydrated || progress.treasures.length === 0) return;
    const earned = progress.earnedMedals ?? {};

    const newlyCompleted = MISIONES_SANTIAGO.find(
      (m) =>
        !earned[m.medalla.id] &&
        m.puntosRequeridosIds.every((id) => unlockedSet.has(id))
    );

    if (!newlyCompleted) return;

    const prevLevel = calculateLevelInfo(progress.xp).nivel;
    const nextXp = progress.xp + newlyCompleted.xpBonus;
    const nextLevel = calculateLevelInfo(nextXp).nivel;
    const leveledUpInfo = {
      leveledUp: nextLevel > prevLevel,
      newLevel: nextLevel,
    };

    setProgress((prev) => {
      if (prev.earnedMedals?.[newlyCompleted.medalla.id]) return prev;
      const updated: PlayerProgress = {
        ...prev,
        xp: prev.xp + newlyCompleted.xpBonus,
        nivel: nextLevel,
        earnedMedals: {
          ...(prev.earnedMedals ?? {}),
          [newlyCompleted.medalla.id]: new Date().toISOString(),
        },
      };
      saveProgress(updated);
      return updated;
    });

    const celebrationPayload = {
      mision: newlyCompleted,
      isNewlyEarned: true,
      leveledUpInfo,
    };

    if (modalTreasure || braveryModalState) {
      pendingMissionModalRef.current = celebrationPayload;
    } else {
      setMissionModalState(celebrationPayload);
    }
  }, [
    hydrated,
    progress.treasures.length,
    progress.earnedMedals,
    progress.xp,
    unlockedSet,
    modalTreasure,
    braveryModalState,
  ]);

  // Automatic Individual "Medalla de Valentía" Engine for Heritage Tunnels:
  // Awards a unique Bravery Medal (+100 XP Bonus) each time a player unlocks a Túnel Patrimonial
  useEffect(() => {
    if (!hydrated || hydratedTreasures.length === 0) return;
    const earned = progress.earnedMedals ?? {};

    const newlyConqueredTunnel = hydratedTreasures.find(
      (t) =>
        Boolean(t.medallaValentia) &&
        unlockedSet.has(t.id) &&
        !earned[t.medallaValentia!.id]
    );

    if (!newlyConqueredTunnel || !newlyConqueredTunnel.medallaValentia) return;
    const medal = newlyConqueredTunnel.medallaValentia;

    const prevLevel = calculateLevelInfo(progress.xp).nivel;
    const nextXp = progress.xp + medal.xpBonus;
    const nextLevel = calculateLevelInfo(nextXp).nivel;
    const leveledUpInfo = {
      leveledUp: nextLevel > prevLevel,
      newLevel: nextLevel,
    };

    setProgress((prev) => {
      if (prev.earnedMedals?.[medal.id]) return prev;
      const updated: PlayerProgress = {
        ...prev,
        xp: prev.xp + medal.xpBonus,
        nivel: nextLevel,
        earnedMedals: {
          ...(prev.earnedMedals ?? {}),
          [medal.id]: new Date().toISOString(),
        },
      };
      saveProgress(updated);
      return updated;
    });

    const braveryPayload = {
      medal,
      treasure: newlyConqueredTunnel,
      isNewlyEarned: true,
      leveledUpInfo,
    };

    if (modalTreasure || missionModalState || braveryModalState) {
      pendingBraveryModalRef.current = braveryPayload;
    } else {
      setBraveryModalState(braveryPayload);
    }
  }, [
    hydrated,
    hydratedTreasures,
    progress.earnedMedals,
    progress.xp,
    unlockedSet,
    modalTreasure,
    missionModalState,
    braveryModalState,
  ]);

  // Flush queued Battle Honor Medal, Treasure Chest Map, Research Lupa, Bravery Medal, then Mission Complete modal cleanly
  useEffect(() => {
    if (modalTreasure) return;
    if (!honorModalState && pendingHonorModalRef.current) {
      setHonorModalState(pendingHonorModalRef.current);
      pendingHonorModalRef.current = null;
      return;
    }
    if (!honorModalState && !chestModalState && pendingChestModalRef.current) {
      setChestModalState(pendingChestModalRef.current);
      pendingChestModalRef.current = null;
      return;
    }
    if (
      !honorModalState &&
      !chestModalState &&
      !lupaModalState &&
      pendingLupaModalRef.current
    ) {
      setLupaModalState(pendingLupaModalRef.current);
      pendingLupaModalRef.current = null;
      return;
    }
    if (
      !honorModalState &&
      !chestModalState &&
      !lupaModalState &&
      !braveryModalState &&
      pendingBraveryModalRef.current
    ) {
      setBraveryModalState(pendingBraveryModalRef.current);
      pendingBraveryModalRef.current = null;
      return;
    }
    if (
      !honorModalState &&
      !chestModalState &&
      !lupaModalState &&
      !braveryModalState &&
      !missionModalState &&
      pendingMissionModalRef.current
    ) {
      setMissionModalState(pendingMissionModalRef.current);
      pendingMissionModalRef.current = null;
    }
  }, [
    modalTreasure,
    honorModalState,
    chestModalState,
    lupaModalState,
    braveryModalState,
    missionModalState,
  ]);

  const handleToggleVirtualMode = useCallback(() => {
    setIsVirtualMode((prev) => {
      const next = !prev;
      if (next) {
        setGpsStatus("simulated");
        showToast(
          "Modo Explorador Virtual activo: haz clic en cualquier punto del mapa para caminar."
        );
      } else {
        setGpsStatus("active");
        showToast("Modo GPS real reactivado.");
      }
      return next;
    });
  }, [showToast]);

  // Detect if player physically/virtually entered a Monstruos ("persecucion"),
  // Bandidos Históricos ("peligro"), Patrimonial Histórico Embrujado ("terror"),
  // or Dinosaurios de Santiago ("salvaje") zone
  const playerAtmospherePoint = useMemo(() => {
    let closest: { treasure: Treasure; dist: number } | null = null;
    for (const t of hydratedTreasures) {
      let radius = 0;
      if (t.categoria === "Monstruos") {
        radius = MONSTER_CHASE_RADIUS_METERS;
      } else if (t.categoria === "Bandidos Históricos") {
        radius = BANDIT_STAIN_RADIUS_METERS;
      } else if (t.categoria === "Patrimonial Histórico Embrujado") {
        radius = HAUNTED_HORROR_RADIUS_METERS;
      } else if (t.categoria === "Dinosaurios de Santiago") {
        radius = DINO_WILD_RADIUS_METERS;
      } else {
        continue;
      }

      const dist = calculateDistanceMeters(userCoords, {
        lat: t.lat,
        lng: t.lng,
      });
      if (dist <= radius) {
        if (!closest || dist < closest.dist) {
          closest = { treasure: t, dist };
        }
      }
    }
    return closest?.treasure ?? null;
  }, [hydratedTreasures, userCoords]);

  const isUnlockedSaberes = (t: Treasure | null) =>
    Boolean(
      t &&
        t.categoria === "Saberes, Ciencia y Arte" &&
        unlockedSet.has(t.id)
    );

  const focusedSpecialPoint =
    recentJoyUnlock ??
    (isUnlockedSaberes(modalTreasure) ||
    modalTreasure?.categoria === "Competencias Históricas" ||
    modalTreasure?.categoria === "Monstruos"
      ? modalTreasure
      : isUnlockedSaberes(selectedTreasure) ||
          selectedTreasure?.categoria === "Competencias Históricas" ||
          selectedTreasure?.categoria === "Monstruos"
        ? selectedTreasure
        : null);

  const activeAtmospherePoint =
    focusedSpecialPoint ??
    (activeTab === "mapa" ? (playerAtmospherePoint ?? hoveredBandit) : null);

  const musicMode: ModoMusica =
    activeAtmospherePoint?.categoria === "Saberes, Ciencia y Arte"
      ? "alegre"
      : activeAtmospherePoint?.categoria === "Competencias Históricas"
        ? "deportivo"
        : activeAtmospherePoint?.categoria === "Monstruos"
          ? "persecucion"
          : activeAtmospherePoint?.categoria === "Dinosaurios de Santiago"
            ? "salvaje"
            : activeAtmospherePoint?.categoria === "Patrimonial Histórico Embrujado"
              ? "terror"
              : activeAtmospherePoint?.categoria === "Bandidos Históricos"
                ? "peligro"
                : "misterio";

  // Switch procedural Web Audio soundtrack smoothly between "misterio", "peligro", and "terror"
  // both when arriving near a point AND when hovering/approaching with the cursor
  useEffect(() => {
    musicaMisterio.establecerModo(musicMode);

    if (
      musicMode !== "misterio" &&
      !isMusicPlaying &&
      !userMutedMusicRef.current
    ) {
      musicaMisterio.iniciar(musicMode).then((started) => {
        if (started) {
          setIsMusicPlaying(true);
        }
      });
    }
  }, [musicMode, isMusicPlaying]);

  // Stop procedural ambient audio cleanly if GameShell unmounts
  useEffect(() => {
    return () => {
      if (joyUnlockTimerRef.current) {
        window.clearTimeout(joyUnlockTimerRef.current);
      }
      musicaMisterio.destruir();
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (isMusicPlaying) {
      userMutedMusicRef.current = true;
      musicaMisterio.detener();
      gestorMusicaCategorias.detenerPistaExterna();
      setIsMusicPlaying(false);
      showToast("Música ambiental silenciada.");
      return;
    }
    userMutedMusicRef.current = false;
    const active = await musicaMisterio.iniciar(musicMode);
    setIsMusicPlaying(active);
    showToast(
      active
        ? musicMode === "alegre"
          ? "¡Música muy alegre activada para Saberes, Ciencia y Arte!"
          : musicMode === "deportivo"
            ? "Música deportiva alegre activada."
            : musicMode === "persecucion"
              ? "Música de persecución activada."
              : musicMode === "salvaje"
                ? "Ritmo salvaje con tambores activado."
                : musicMode === "terror"
                  ? "Atmósfera de terror paranormal activada."
                  : musicMode === "peligro"
                    ? "Atmósfera de peligro y misterio activada."
                    : "Atmósfera de suspenso y misterio activada."
        : "No se pudo iniciar el audio en este navegador."
    );
  }, [isMusicPlaying, musicMode, showToast]);

  // Award the Historical Research Magnifying Glass ("Lupa") the instant a Bandit point is opened
  const handleOpenTreasurePoint = useCallback(
    (treasure: Treasure) => {
      if (mapTheme === "parchment") {
        reproducirDesplieguePergamino("punto");
      }
      if (treasure.categoria === "Golpes y Quiebres") {
        void gestorMusicaCategorias.reproducirParaCategoria(
          "Golpes y Quiebres",
          userMutedMusicRef.current
        );
      }
      setModalTreasure(treasure);

      const lupa = treasure.lupaInvestigacion;
      if (!lupa) return;

      const alreadyHasLupa = Boolean(progress.earnedMedals?.[lupa.id]);
      if (alreadyHasLupa) return;

      const prevLevel = calculateLevelInfo(progress.xp).nivel;
      const nextXp = progress.xp + lupa.xpBonus;
      const nextLevel = calculateLevelInfo(nextXp).nivel;
      const leveledUpInfo = {
        leveledUp: nextLevel > prevLevel,
        newLevel: nextLevel,
      };
      const now = new Date().toISOString();

      setProgress((prev) => {
        if (prev.earnedMedals?.[lupa.id]) return prev;
        const updated: PlayerProgress = {
          ...prev,
          xp: prev.xp + lupa.xpBonus,
          nivel: nextLevel,
          earnedMedals: {
            ...(prev.earnedMedals ?? {}),
            [lupa.id]: now,
          },
        };
        saveProgress(updated);
        return updated;
      });

      pendingLupaModalRef.current = {
        lupa,
        treasure,
        isNewlyEarned: true,
        leveledUpInfo,
      };

      showToast(
        `¡Premio a la investigación histórica! Recibiste una Lupa (+${lupa.xpBonus} XP).`
      );
    },
    [mapTheme, progress.earnedMedals, progress.xp, showToast]
  );

  const handleToggleClearVision = useCallback(() => {
    setIsClearVision((prev) => {
      const next = !prev;
      showToast(
        next
          ? "Vista Ver Todo activa: todos los puntos y calles nítidos."
          : "Modo Niebla por distancia activo: acércate para enfocar los tesoros."
      );
      return next;
    });
  }, [showToast]);

  const handleVirtualMove = useCallback(
    (coords: Coordinates) => {
      setUserCoords(coords);
      setGpsStatus("simulated");

      // Check if we just stepped into range of any point (locked or unlocked)
      const inRange = hydratedTreasures.find(
        (t) =>
          calculateDistanceMeters(coords, { lat: t.lat, lng: t.lng }) <=
          UNLOCK_RADIUS_METERS
      );

      if (inRange) {
        lastAutoShownNearbyIdRef.current = inRange.id;
        setSelectedTreasureId(inRange.id);
        if (!unlockedSet.has(inRange.id)) {
          showToast(`¡Punto cercano revelado: ${inRange.nombre}!`);
        }
      }
    },
    [hydratedTreasures, unlockedSet, showToast]
  );

  const handleRegenerateTreasures = useCallback(() => {
    const freshTreasures = mergeFixedLandmarks(
      generateNearbyTreasures(userCoords)
    );
    setProgress((prev) => {
      const next: PlayerProgress = {
        ...prev,
        treasures: freshTreasures,
        unlockedIds: [],
        unlockedAt: {},
        originCoords: userCoords,
      };
      saveProgress(next);
      return next;
    });
    setSelectedTreasureId(null);
    setModalTreasure(null);
    setRecenterSignal((n) => n + 1);
    showToast(
      "5 nuevos puntos cercanos + hitos históricos reales listos en el mapa."
    );
  }, [userCoords, showToast]);

  const handleUnlockSuccess = useCallback(
    (treasure: Treasure): { leveledUp: boolean; newLevel: number } => {
      const prevLevel = calculateLevelInfo(progress.xp).nivel;
      const alreadyUnlocked = progress.unlockedIds.includes(treasure.id);
      if (alreadyUnlocked) {
        return { leveledUp: false, newLevel: prevLevel };
      }

      const nextXp = progress.xp + treasure.xpRecompensa;
      const nextLevel = calculateLevelInfo(nextXp).nivel;

      setProgress((prev) => {
        if (prev.unlockedIds.includes(treasure.id)) return prev;
        const updated: PlayerProgress = {
          ...prev,
          xp: prev.xp + treasure.xpRecompensa,
          nivel: nextLevel,
          unlockedIds: [...prev.unlockedIds, treasure.id],
          unlockedAt: {
            ...prev.unlockedAt,
            [treasure.id]: new Date().toISOString(),
          },
        };
        saveProgress(updated);
        return updated;
      });

      if (treasure.categoria === "Tesoros No Encontrados") {
        pendingChestModalRef.current = {
          treasure,
          isNewlyOpened: true,
        };
      }

      if (treasure.categoria === "Batallas Históricas") {
        pendingHonorModalRef.current = {
          treasure,
          isNewlyEarned: true,
        };
      }

      if (treasure.categoria === "Saberes, Ciencia y Arte") {
        setRecentJoyUnlock(treasure);
        if (joyUnlockTimerRef.current) {
          window.clearTimeout(joyUnlockTimerRef.current);
        }
        joyUnlockTimerRef.current = window.setTimeout(() => {
          setRecentJoyUnlock(null);
        }, 12000);
        if (!userMutedMusicRef.current) {
          musicaMisterio.establecerModo("alegre");
          musicaMisterio.iniciar("alegre").then((started) => {
            if (started) setIsMusicPlaying(true);
          });
        }
      }

      return {
        leveledUp: nextLevel > prevLevel,
        newLevel: nextLevel,
      };
    },
    [progress.xp, progress.unlockedIds]
  );

  return (
    <main
      data-shell-theme={mapTheme}
      className="relative h-dvh w-screen overflow-hidden bg-[#090d16]"
    >
      {/* Floating Top HUD */}
      <TopHud
        activeTab={activeTab}
        levelInfo={levelInfo}
        totalXp={progress.xp}
        unlockedCount={unlockedCount}
        totalCount={progress.treasures.length || 5}
        gpsStatus={gpsStatus}
        isVirtualMode={isVirtualMode}
        isClearVision={isClearVision}
        isMusicPlaying={isMusicPlaying}
        musicMode={musicMode}
        dangerBanditName={activeAtmospherePoint?.nombre ?? null}
        mapTheme={mapTheme}
        onToggleVirtualMode={handleToggleVirtualMode}
        onToggleClearVision={handleToggleClearVision}
        onToggleMusic={handleToggleMusic}
        onSelectMapTheme={(nextTheme) => {
          setMapTheme(nextTheme);
          if (nextTheme === "parchment") {
            reproducirDesplieguePergamino("mapa");
          }
          const names: Record<MapTheme, string> = {
            dark: "Modo Nocturno Dorado activado.",
            parchment: "Mapa Pergamino Antiguo activado.",
            satellite: "Vista Satelital (Esri World Imagery) activada.",
          };
          showToast(names[nextTheme]);
        }}
        onRegenerateTreasures={handleRegenerateTreasures}
      />

      {/* Full-Screen Interactive Map Layer (kept mounted for instant tab switching) */}
      <div
        className={`h-full w-full transition-opacity duration-200 ${
          activeTab === "mapa"
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <MapCanvas
          userCoords={userCoords}
          treasures={hydratedTreasures}
          unlockedIds={progress.unlockedIds}
          isVirtualMode={isVirtualMode}
          isClearVision={isClearVision}
          mapTheme={mapTheme}
          is3DView={is3DView}
          recenterSignal={recenterSignal}
          zoomCommand={zoomCommand}
          overviewSignal={overviewSignal}
          focusTarget={focusTarget}
          selectedTreasureId={selectedTreasureId}
          highlightedTreasureIds={highlightedTreasureIds}
          onMapClickMove={handleVirtualMove}
          onSelectTreasure={(treasure) => {
            if (mapTheme === "parchment") {
              reproducirDesplieguePergamino("punto");
            }
            setSelectedTreasureId(treasure.id);
          }}
          onUserPan={() => setIsMapPanned(true)}
          onBanditZoneHoverChange={setHoveredBandit}
        />
      </div>

      {/* Active Mission Floating Pill on Map */}
      {activeTab === "mapa" && activeMission && !modalTreasure && (
        <div className="pointer-events-none fixed inset-x-0 top-32 z-[1050] flex justify-center px-4">
          <div
            data-testid="active-mission-banner"
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-amber-400/60 bg-[#241038]/94 px-3.5 py-1.5 text-xs font-semibold text-amber-100 shadow-2xl backdrop-blur-md"
          >
            <ScrollText className="h-3.5 w-3.5 text-amber-300 shrink-0" />
            <span className="max-w-[220px] truncate sm:max-w-xs">
              Ruta activa: {activeMission.titulo}
            </span>
            <button
              type="button"
              onClick={() => setActiveMissionId(null)}
              aria-label="Ocultar resaltado de ruta"
              className="ml-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-amber-200 hover:bg-white/20 cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom-Right Floating Controls: Zoom +/-, Ver Santiago, 3D/2D, and "Centrar en mí" */}
      {activeTab === "mapa" &&
        !modalTreasure &&
        !honorModalState &&
        !chestModalState &&
        !missionModalState &&
        !braveryModalState &&
        !lupaModalState && (
        <div className="fixed bottom-24 right-3.5 z-[1000] flex flex-col items-center gap-2 sm:right-5">
          {/* Zoom In / Zoom Out Controls */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b101d]/90 shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-xl">
            <button
              type="button"
              data-testid="zoom-in-btn"
              onClick={() =>
                setZoomCommand({ delta: 1.5, seq: Date.now() })
              }
              title="Acercar mapa"
              aria-label="Acercar mapa"
              className="flex h-10 w-11 items-center justify-center border-b border-slate-700/70 text-slate-200 transition-colors hover:bg-amber-500/15 hover:text-amber-200 active:scale-95 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              data-testid="zoom-out-btn"
              onClick={() => {
                setIsMapPanned(true);
                setZoomCommand({ delta: -1.5, seq: Date.now() });
              }}
              title="Alejar mapa (hasta vista completa de Santiago y región)"
              aria-label="Alejar mapa"
              className="flex h-10 w-11 items-center justify-center text-slate-200 transition-colors hover:bg-amber-500/15 hover:text-amber-200 active:scale-95 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            data-testid="overview-santiago-btn"
            onClick={() => {
              setIsMapPanned(true);
              setOverviewSignal((n) => n + 1);
            }}
            title="Ver Santiago completo"
            aria-label="Ver Santiago completo"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/80 bg-[#0b101d]/90 text-sky-300 shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all hover:border-sky-400/70 hover:text-sky-200 active:scale-95 cursor-pointer"
          >
            <Globe className="h-4 w-4" />
          </button>

          <button
            type="button"
            data-testid="toggle-3d-btn"
            onClick={() => setIs3DView((prev) => !prev)}
            title={
              is3DView
                ? "Cambiar a vista plana 2D"
                : "Activar vista 3D estilo videojuego"
            }
            aria-label="Alternar vista 3D y 2D"
            className={`flex h-11 w-11 flex-col items-center justify-center rounded-2xl border text-[10px] font-extrabold tracking-wider shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all active:scale-95 cursor-pointer ${
              is3DView
                ? "border-amber-400/75 bg-amber-500/20 text-amber-200"
                : "border-slate-700/80 bg-[#0b101d]/90 text-slate-300 hover:border-amber-400/50 hover:text-amber-200"
            }`}
          >
            <Box className="h-3.5 w-3.5 mb-0.5" />
            <span>{is3DView ? "3D" : "2D"}</span>
          </button>

          <button
            type="button"
            data-testid="recenter-floating-btn"
            onClick={() => {
              setIsMapPanned(false);
              setRecenterSignal((n) => n + 1);
            }}
            title="Centrar en mi ubicación"
            aria-label="Centrar en mí"
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all active:scale-95 cursor-pointer ${
              isMapPanned
                ? "border-emerald-400/80 bg-emerald-950/90 text-emerald-300 ring-2 ring-emerald-400/40"
                : "border-amber-400/40 bg-[#0b101d]/90 text-amber-300 hover:border-amber-400 hover:text-amber-200"
            }`}
          >
            <Crosshair className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Misiones (Thematic Routes) Overlay */}
      {activeTab === "misiones" && (
        <div className="fixed inset-0 z-[900]">
          <MisionesView
            misiones={MISIONES_SANTIAGO}
            treasures={hydratedTreasures}
            unlockedIds={progress.unlockedIds}
            earnedMedals={progress.earnedMedals ?? {}}
            userCoords={userCoords}
            activeMissionId={activeMissionId}
            onViewMissionOnMap={(mision, targetTreasure) => {
              setActiveMissionId(mision.id);
              setActiveTab("mapa");
              setSelectedTreasureId(targetTreasure.id);
              setFocusTarget({
                coords: { lat: targetTreasure.lat, lng: targetTreasure.lng },
                seq: Date.now(),
              });
              showToast(`Ruta destacada: ${mision.titulo}`);
            }}
            onInspectMedal={(mision) =>
              setMissionModalState({
                mision,
                isNewlyEarned: false,
              })
            }
          />
        </div>
      )}

      {/* Mi Grimorio (Collection) Overlay */}
      {activeTab === "grimorio" && (
        <div className="fixed inset-0 z-[900]">
          <GrimoireView
            treasures={hydratedTreasures}
            misiones={MISIONES_SANTIAGO}
            unlockedIds={progress.unlockedIds}
            unlockedAt={progress.unlockedAt}
            earnedMedals={progress.earnedMedals ?? {}}
            userCoords={userCoords}
            levelInfo={levelInfo}
            totalXp={progress.xp}
            onInspectTreasure={handleOpenTreasurePoint}
            onFocusOnMap={(treasure) => {
              if (mapTheme === "parchment") {
                reproducirDesplieguePergamino("punto");
              }
              setActiveTab("mapa");
              setSelectedTreasureId(treasure.id);
              setFocusTarget({
                coords: { lat: treasure.lat, lng: treasure.lng },
                seq: Date.now(),
              });
            }}
            onInspectMedal={(mision) =>
              setMissionModalState({
                mision,
                isNewlyEarned: false,
              })
            }
            onInspectBraveryMedal={(treasure) => {
              if (!treasure.medallaValentia) return;
              setBraveryModalState({
                medal: treasure.medallaValentia,
                treasure,
                isNewlyEarned: false,
              });
            }}
            onInspectResearchLupa={(treasure) => {
              if (!treasure.lupaInvestigacion) return;
              setLupaModalState({
                lupa: treasure.lupaInvestigacion,
                treasure,
                isNewlyEarned: false,
              });
            }}
            onInspectChestMap={(treasure) => {
              setChestModalState({
                treasure,
                isNewlyOpened: false,
              });
            }}
            onInspectHonorMedal={(treasure) => {
              setHonorModalState({
                treasure,
                isNewlyEarned: false,
              });
            }}
          />
        </div>
      )}

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`pointer-events-none fixed inset-x-0 z-[1200] flex justify-center px-4 transition-all ${
            activeTab === "mapa" && activeMission ? "top-44" : "top-32"
          }`}
        >
          <div className="rounded-full border border-amber-400/40 bg-slate-950/92 px-4 py-2 text-center text-xs font-semibold text-amber-100 shadow-2xl backdrop-blur-md">
            {toast}
          </div>
        </div>
      )}

      {/* Selected / Nearby Treasure Drawer on Map */}
      {activeTab === "mapa" && selectedTreasure && !modalTreasure && (
        <TreasureDrawer
          treasure={selectedTreasure}
          distanceMeters={selectedDistance}
          isUnlocked={unlockedSet.has(selectedTreasure.id)}
          isVirtualMode={isVirtualMode}
          onDiscover={handleOpenTreasurePoint}
          onTeleportNear={(coords) => {
            handleVirtualMove(coords);
            setRecenterSignal((n) => n + 1);
          }}
          onAddPhotos={handleAddPhotos}
          onRemovePhoto={handleRemovePhoto}
          onClose={() => setSelectedTreasureId(null)}
        />
      )}

      {/* Floating Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        unlockedCount={unlockedCount}
        totalCount={progress.treasures.length || 5}
        completedMissionsCount={completedMissionsCount}
        totalMissionsCount={MISIONES_SANTIAGO.length}
        onChangeTab={setActiveTab}
      />

      {/* Individual Tactical Battle Animation + Honor Medal Modal */}
      {honorModalState && !modalTreasure && (
        <MedallaHonorBatallaModal
          treasure={honorModalState.treasure}
          isNewlyEarned={honorModalState.isNewlyEarned}
          unlockedDate={progress.unlockedAt[honorModalState.treasure.id]}
          onOpenGrimoire={() => {
            setHonorModalState(null);
            setActiveTab("grimorio");
          }}
          onClose={() => setHonorModalState(null)}
        />
      )}

      {/* Animated Treasure Chest & Ancient Parchment Map Reward Modal */}
      {chestModalState && !modalTreasure && (
        <CofreMapaTesoroModal
          treasure={chestModalState.treasure}
          isNewlyOpened={chestModalState.isNewlyOpened}
          unlockedDate={progress.unlockedAt[chestModalState.treasure.id]}
          onOpenGrimoire={() => {
            setChestModalState(null);
            setActiveTab("grimorio");
          }}
          onClose={() => setChestModalState(null)}
        />
      )}

      {/* Historical Research Lupa Reward Modal for Bandidos Históricos */}
      {lupaModalState && !modalTreasure && (
        <LupaInvestigacionModal
          lupa={lupaModalState.lupa}
          treasure={lupaModalState.treasure}
          isEarned={Boolean(progress.earnedMedals?.[lupaModalState.lupa.id])}
          isNewlyEarned={lupaModalState.isNewlyEarned}
          leveledUpInfo={lupaModalState.leveledUpInfo}
          earnedDate={progress.earnedMedals?.[lupaModalState.lupa.id]}
          onOpenGrimoire={() => {
            setLupaModalState(null);
            setActiveTab("grimorio");
          }}
          onFocusOnMap={(treasure) => {
            setLupaModalState(null);
            setActiveTab("mapa");
            setSelectedTreasureId(treasure.id);
            setFocusTarget({
              coords: { lat: treasure.lat, lng: treasure.lng },
              seq: Date.now(),
            });
          }}
          onClose={() => setLupaModalState(null)}
        />
      )}

      {/* Individual Tunnel Bravery Medal Modal */}
      {braveryModalState && !modalTreasure && !lupaModalState && (
        <BraveryMedalModal
          medal={braveryModalState.medal}
          treasure={braveryModalState.treasure}
          isEarned={Boolean(
            progress.earnedMedals?.[braveryModalState.medal.id] ||
              unlockedSet.has(braveryModalState.treasure.id)
          )}
          isNewlyEarned={braveryModalState.isNewlyEarned}
          leveledUpInfo={braveryModalState.leveledUpInfo}
          earnedDate={progress.earnedMedals?.[braveryModalState.medal.id]}
          onOpenGrimoire={() => {
            setBraveryModalState(null);
            setActiveTab("grimorio");
          }}
          onFocusOnMap={(treasure) => {
            setBraveryModalState(null);
            setActiveTab("mapa");
            setSelectedTreasureId(treasure.id);
            setFocusTarget({
              coords: { lat: treasure.lat, lng: treasure.lng },
              seq: Date.now(),
            });
          }}
          onClose={() => setBraveryModalState(null)}
        />
      )}

      {/* Mission Completed / Medal Showcase Modal */}
      {missionModalState &&
        !modalTreasure &&
        !honorModalState &&
        !chestModalState &&
        !braveryModalState && (
        <MissionCompleteModal
          mision={missionModalState.mision}
          treasures={hydratedTreasures}
          isNewlyEarned={missionModalState.isNewlyEarned}
          leveledUpInfo={missionModalState.leveledUpInfo}
          earnedDate={progress.earnedMedals?.[missionModalState.mision.medalla.id]}
          onOpenGrimoire={() => {
            setMissionModalState(null);
            setActiveTab("grimorio");
          }}
          onClose={() => setMissionModalState(null)}
        />
      )}

      {/* Discovery & Trivia Modal OR Legendary Trees Collectible Card Modal */}
      {modalTreasure &&
        (modalTreasure.categoria === "Árbol Legendario" ? (
          <LegendaryTreeCardModal
            treasure={modalTreasure}
            isAlreadyUnlocked={unlockedSet.has(modalTreasure.id)}
            unlockedDate={progress.unlockedAt[modalTreasure.id]}
            onClaimCard={handleUnlockSuccess}
            onAddPhotos={handleAddPhotos}
            onRemovePhoto={handleRemovePhoto}
            onOpenGrimoire={() => {
              setModalTreasure(null);
              setActiveTab("grimorio");
            }}
            onClose={() => setModalTreasure(null)}
          />
        ) : (
          <TreasureModal
            treasure={modalTreasure}
            isAlreadyUnlocked={unlockedSet.has(modalTreasure.id)}
            isLupaEarned={Boolean(
              modalTreasure.lupaInvestigacion &&
                progress.earnedMedals?.[modalTreasure.lupaInvestigacion.id]
            )}
            unlockedDate={progress.unlockedAt[modalTreasure.id]}
            onUnlockSuccess={handleUnlockSuccess}
            onAddPhotos={handleAddPhotos}
            onRemovePhoto={handleRemovePhoto}
            onInspectLupa={(treasure) => {
              if (!treasure.lupaInvestigacion) return;
              setModalTreasure(null);
              pendingLupaModalRef.current = null;
              setLupaModalState({
                lupa: treasure.lupaInvestigacion,
                treasure,
                isNewlyEarned: false,
              });
            }}
            onInspectChestMap={(treasure) => {
              const isNew =
                pendingChestModalRef.current?.treasure.id === treasure.id;
              if (isNew) {
                pendingChestModalRef.current = null;
              }
              setModalTreasure(null);
              setChestModalState({
                treasure,
                isNewlyOpened: isNew,
              });
            }}
            onInspectHonorMedal={(treasure) => {
              const isNew =
                pendingHonorModalRef.current?.treasure.id === treasure.id;
              if (isNew) {
                pendingHonorModalRef.current = null;
              }
              setModalTreasure(null);
              setHonorModalState({
                treasure,
                isNewlyEarned: isNew,
              });
            }}
            onOpenGrimoire={() => {
              setModalTreasure(null);
              setActiveTab("grimorio");
            }}
            onClose={() => setModalTreasure(null)}
          />
        ))}
    </main>
  );
}
