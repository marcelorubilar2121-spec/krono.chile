"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Plus,
  RotateCcw,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { Treasure } from "@/types/game";
import { getCategoryVisual } from "@/lib/categoryVisuals";
import {
  compressGalleryImage,
  MAX_PHOTOS_PER_POINT,
} from "@/lib/imageUpload";

interface PointPhotoGalleryProps {
  treasure: Treasure;
  compact?: boolean;
  testIdPrefix?: "drawer" | "modal";
  onAddPhotos: (treasureId: string, dataUrls: string[]) => void;
  onRemovePhoto: (treasureId: string, photoIndex: number) => void;
  topRightBadge?: React.ReactNode;
}

export function PointPhotoGallery({
  treasure,
  compact = false,
  testIdPrefix = "modal",
  onAddPhotos,
  onRemovePhoto,
  topRightBadge,
}: PointPhotoGalleryProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const activeTouchesRef = useRef<Map<number, { x: number; y: number }>>(
    new Map()
  );
  const pinchStartRef = useRef<{ dist: number; scale: number } | null>(null);

  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4;

  function resetZoom() {
    setZoomScale(1);
    setPanOffset({ x: 0, y: 0 });
    setIsDragging(false);
    dragStartRef.current = null;
  }

  function applyZoom(nextScale: number) {
    const clamped = Number(
      Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextScale)).toFixed(2)
    );
    setZoomScale(clamped);
    if (clamped <= 1) {
      setPanOffset({ x: 0, y: 0 });
    }
  }

  const userPhotos = treasure.imagenesUsuario ?? [];
  const hasUserPhotos = userPhotos.length > 0;
  const remainingSlots = Math.max(0, MAX_PHOTOS_PER_POINT - userPhotos.length);
  const visual = getCategoryVisual(treasure.categoria);

  // Reset active photo index cleanly when switching treasures or deleting photos
  useEffect(() => {
    setActiveIdx(0);
    setIsLightboxOpen(false);
    resetZoom();
  }, [treasure.id]);

  // Reset zoom/pan when changing active photo or closing lightbox
  useEffect(() => {
    resetZoom();
  }, [activeIdx, isLightboxOpen]);

  useEffect(() => {
    if (userPhotos.length === 0) {
      setActiveIdx(0);
    } else if (activeIdx >= userPhotos.length) {
      setActiveIdx(userPhotos.length - 1);
    }
  }, [userPhotos.length, activeIdx]);

  // Keyboard navigation & zoom shortcuts when full-screen lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;
    function onKeyDown(ev: KeyboardEvent) {
      if (ev.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (ev.key === "ArrowLeft" && userPhotos.length > 1) {
        setActiveIdx((prev) => (prev - 1 + userPhotos.length) % userPhotos.length);
      } else if (ev.key === "ArrowRight" && userPhotos.length > 1) {
        setActiveIdx((prev) => (prev + 1) % userPhotos.length);
      } else if (ev.key === "+" || ev.key === "=") {
        setZoomScale((prev) => Number(Math.min(4, prev + 0.5).toFixed(2)));
      } else if (ev.key === "-") {
        setZoomScale((prev) => {
          const next = Number(Math.max(1, prev - 0.5).toFixed(2));
          if (next <= 1) setPanOffset({ x: 0, y: 0 });
          return next;
        });
      } else if (ev.key === "0") {
        resetZoom();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLightboxOpen, userPhotos.length]);

  const currentPhotoUrl = hasUserPhotos
    ? userPhotos[Math.min(activeIdx, userPhotos.length - 1)]
    : (treasure.imagenUrl ?? visual.fallbackPhoto);

  const captionText = hasUserPhotos
    ? `Tu galería · Foto ${Math.min(activeIdx, userPhotos.length - 1) + 1} de ${userPhotos.length}`
    : (treasure.creditoFoto ?? `Archivo visual · ${treasure.categoria}`);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const toProcess = files.slice(0, remainingSlots);
    const compressed: string[] = [];

    for (const file of toProcess) {
      try {
        const dataUrl = await compressGalleryImage(file);
        compressed.push(dataUrl);
      } catch {
        // Ignore invalid image files
      }
    }

    if (compressed.length > 0) {
      const nextIndex = userPhotos.length;
      onAddPhotos(treasure.id, compressed);
      setActiveIdx(Math.min(MAX_PHOTOS_PER_POINT - 1, nextIndex));
    }

    e.target.value = "";
  }

  function handlePrev() {
    if (userPhotos.length <= 1) return;
    setActiveIdx((prev) => (prev - 1 + userPhotos.length) % userPhotos.length);
  }

  function handleNext() {
    if (userPhotos.length <= 1) return;
    setActiveIdx((prev) => (prev + 1) % userPhotos.length);
  }

  return (
    <div data-testid={`${testIdPrefix}-photo-card`} className="space-y-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
        data-testid={`${testIdPrefix}-photo-input`}
      />

      {/* Main Photo Viewport (press photo to open full-screen lightbox) */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-400/35 bg-slate-950 shadow-lg">
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          data-testid={`${testIdPrefix}-open-lightbox-btn`}
          aria-label="Ver fotografía en pantalla completa"
          title="Toca para ver la fotografía en grande"
          className="group relative block w-full cursor-zoom-in focus:outline-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentPhotoUrl}
            alt={treasure.nombre}
            className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
              compact ? "h-36" : "h-44 sm:h-52"
            }`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white/90 opacity-85 backdrop-blur-md transition-opacity group-hover:opacity-100"
            style={topRightBadge ? { display: "none" } : undefined}
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>

        {/* Top-Left Photo Slot Counter */}
        <span
          data-testid={`${testIdPrefix}-photo-count`}
          className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/85 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 backdrop-blur-md tabular-nums"
        >
          <Camera className="h-3 w-3 text-amber-300" />
          {userPhotos.length}/{MAX_PHOTOS_PER_POINT} fotos
        </span>

        {topRightBadge && (
          <div className="absolute right-2.5 top-2.5">{topRightBadge}</div>
        )}

        {/* Carousel Prev / Next Arrows when multiple user photos exist */}
        {userPhotos.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white backdrop-blur-md hover:border-amber-400 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Foto siguiente"
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white backdrop-blur-md hover:border-amber-400 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Bottom Caption + Add Photo Button */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 pb-2 pt-7">
          <span className="block max-w-[58%] truncate text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200/90">
            {captionText}
          </span>
        </div>

        <button
          type="button"
          disabled={remainingSlots === 0}
          onClick={() => fileInputRef.current?.click()}
          data-testid={`${testIdPrefix}-upload-photo-btn`}
          title={
            remainingSlots > 0
              ? `Agregar hasta ${remainingSlots} foto(s) más desde tu galería`
              : "Límite de 5 fotos alcanzado (elimina una para subir otra)"
          }
          className={`absolute bottom-2 right-2 flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold backdrop-blur-md transition-colors ${
            remainingSlots > 0
              ? "border-amber-400/50 bg-slate-950/85 text-amber-200 hover:border-amber-300 hover:bg-amber-500/20 cursor-pointer"
              : "border-slate-700 bg-slate-900/80 text-slate-400 cursor-not-allowed"
          }`}
        >
          <Camera className="h-3 w-3" />
          {remainingSlots > 0
            ? `Agregar foto (${userPhotos.length}/${MAX_PHOTOS_PER_POINT})`
            : `Máx. ${MAX_PHOTOS_PER_POINT}/${MAX_PHOTOS_PER_POINT}`}
        </button>
      </div>

      {/* Multi-Photo Thumbnail Strip (up to 5 slots) */}
      {hasUserPhotos && (
        <div
          data-testid={`${testIdPrefix}-photo-strip`}
          className="flex items-center gap-2 overflow-x-auto pb-0.5"
        >
          {userPhotos.map((photo, idx) => {
            const isActive = idx === Math.min(activeIdx, userPhotos.length - 1);
            return (
              <div
                key={`${treasure.id}-thumb-${idx}`}
                className="relative shrink-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      setIsLightboxOpen(true);
                    } else {
                      setActiveIdx(idx);
                    }
                  }}
                  aria-label={`Ver foto ${idx + 1}`}
                  title={
                    isActive
                      ? "Toca de nuevo para ampliar en pantalla completa"
                      : `Ver foto ${idx + 1}`
                  }
                  className={`block h-12 w-14 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                    isActive
                      ? "border-amber-400 ring-2 ring-amber-400/35"
                      : "border-slate-700/80 opacity-75 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo}
                    alt={`${treasure.nombre} · Foto ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={(ev) => {
                    ev.stopPropagation();
                    onRemovePhoto(treasure.id, idx);
                  }}
                  data-testid={`${testIdPrefix}-remove-photo-${idx}`}
                  aria-label={`Eliminar foto ${idx + 1}`}
                  title="Eliminar esta foto"
                  className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-red-300/70 bg-red-600 text-white shadow hover:bg-red-500 cursor-pointer"
                >
                  <Trash2 className="h-2.5 w-2.5" />
                </button>
              </div>
            );
          })}

          {remainingSlots > 0 && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Agregar otra foto"
              title={`Agregar foto (${userPhotos.length}/${MAX_PHOTOS_PER_POINT})`}
              className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-amber-400/50 bg-amber-500/10 text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/20 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span className="text-[9px] font-bold">
                {userPhotos.length}/{MAX_PHOTOS_PER_POINT}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Full-Screen Photo Lightbox Viewer */}
      {isLightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada de ${treasure.nombre}`}
            data-testid="photo-lightbox"
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-[3000] flex flex-col items-center justify-between bg-black/92 p-4 backdrop-blur-md sm:p-6"
          >
            {/* Top Info Strip + Zoom Controls */}
            <div
              onClick={(ev) => ev.stopPropagation()}
              className="flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/85 px-4 py-2.5 text-left"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-amber-100 sm:text-base">
                  {treasure.nombre}
                </p>
                <p
                  data-testid="lightbox-caption"
                  className="text-[11px] font-medium text-amber-300/85"
                >
                  {captionText}
                  {zoomScale > 1 ? " · Arrastra para explorar detalles" : ""}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <div className="inline-flex items-center overflow-hidden rounded-full border border-white/15 bg-slate-900/90">
                  <button
                    type="button"
                    disabled={zoomScale <= MIN_ZOOM}
                    onClick={() => applyZoom(zoomScale - 0.5)}
                    data-testid="lightbox-zoom-out-btn"
                    aria-label="Alejar fotografía"
                    title="Alejar zoom"
                    className={`flex h-8 w-8 items-center justify-center transition-colors ${
                      zoomScale <= MIN_ZOOM
                        ? "text-slate-600 cursor-not-allowed"
                        : "text-slate-200 hover:bg-amber-500/20 hover:text-amber-200 cursor-pointer"
                    }`}
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={resetZoom}
                    data-testid="lightbox-zoom-level"
                    title="Restablecer zoom a 100%"
                    className="min-w-[48px] px-1.5 text-center text-[11px] font-bold text-amber-200 tabular-nums hover:text-white cursor-pointer"
                  >
                    {Math.round(zoomScale * 100)}%
                  </button>
                  <button
                    type="button"
                    disabled={zoomScale >= MAX_ZOOM}
                    onClick={() => applyZoom(zoomScale + 0.5)}
                    data-testid="lightbox-zoom-in-btn"
                    aria-label="Acercar fotografía"
                    title="Acercar zoom (hasta 400%)"
                    className={`flex h-8 w-8 items-center justify-center transition-colors ${
                      zoomScale >= MAX_ZOOM
                        ? "text-slate-600 cursor-not-allowed"
                        : "text-slate-200 hover:bg-amber-500/20 hover:text-amber-200 cursor-pointer"
                    }`}
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>

                {zoomScale > 1 && (
                  <button
                    type="button"
                    onClick={resetZoom}
                    data-testid="lightbox-zoom-reset-btn"
                    aria-label="Restablecer zoom"
                    title="Restablecer vista original"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/45 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}

                {hasUserPhotos && (
                  <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-200 tabular-nums">
                    {Math.min(activeIdx, userPhotos.length - 1) + 1} /{" "}
                    {userPhotos.length}
                  </span>
                )}
              </div>
            </div>

            {/* Center Full-Resolution Image with Zoom (wheel/pinch/double-click) & Drag-to-Pan */}
            <div
              onClick={(ev) => ev.stopPropagation()}
              onWheel={(ev) => {
                ev.preventDefault();
                const delta = ev.deltaY < 0 ? 0.35 : -0.35;
                applyZoom(zoomScale + delta);
              }}
              onPointerDown={(ev) => {
                activeTouchesRef.current.set(ev.pointerId, {
                  x: ev.clientX,
                  y: ev.clientY,
                });

                if (activeTouchesRef.current.size === 2) {
                  const pts = Array.from(activeTouchesRef.current.values());
                  const dist = Math.hypot(
                    pts[1].x - pts[0].x,
                    pts[1].y - pts[0].y
                  );
                  pinchStartRef.current = { dist, scale: zoomScale };
                  dragStartRef.current = null;
                  setIsDragging(false);
                  return;
                }

                if (zoomScale > 1) {
                  ev.currentTarget.setPointerCapture(ev.pointerId);
                  dragStartRef.current = {
                    pointerId: ev.pointerId,
                    startX: ev.clientX,
                    startY: ev.clientY,
                    originX: panOffset.x,
                    originY: panOffset.y,
                  };
                  setIsDragging(true);
                }
              }}
              onPointerMove={(ev) => {
                if (activeTouchesRef.current.has(ev.pointerId)) {
                  activeTouchesRef.current.set(ev.pointerId, {
                    x: ev.clientX,
                    y: ev.clientY,
                  });
                }

                if (
                  activeTouchesRef.current.size === 2 &&
                  pinchStartRef.current &&
                  pinchStartRef.current.dist > 0
                ) {
                  const pts = Array.from(activeTouchesRef.current.values());
                  const dist = Math.hypot(
                    pts[1].x - pts[0].x,
                    pts[1].y - pts[0].y
                  );
                  applyZoom(
                    pinchStartRef.current.scale *
                      (dist / pinchStartRef.current.dist)
                  );
                  return;
                }

                if (
                  dragStartRef.current &&
                  dragStartRef.current.pointerId === ev.pointerId &&
                  zoomScale > 1
                ) {
                  const dx = ev.clientX - dragStartRef.current.startX;
                  const dy = ev.clientY - dragStartRef.current.startY;
                  const maxPan = (zoomScale - 1) * 260;
                  setPanOffset({
                    x: Math.max(
                      -maxPan,
                      Math.min(maxPan, dragStartRef.current.originX + dx)
                    ),
                    y: Math.max(
                      -maxPan,
                      Math.min(maxPan, dragStartRef.current.originY + dy)
                    ),
                  });
                }
              }}
              onPointerUp={(ev) => {
                activeTouchesRef.current.delete(ev.pointerId);
                if (activeTouchesRef.current.size < 2) {
                  pinchStartRef.current = null;
                }
                if (dragStartRef.current?.pointerId === ev.pointerId) {
                  dragStartRef.current = null;
                  setIsDragging(false);
                }
              }}
              onPointerCancel={(ev) => {
                activeTouchesRef.current.delete(ev.pointerId);
                pinchStartRef.current = null;
                dragStartRef.current = null;
                setIsDragging(false);
              }}
              className="relative my-3 flex min-h-0 flex-1 w-full max-w-5xl touch-none items-center justify-center overflow-hidden px-12 sm:px-16"
            >
              {userPhotos.length > 1 && (
                <button
                  type="button"
                  onPointerDown={(ev) => ev.stopPropagation()}
                  onClick={handlePrev}
                  data-testid="lightbox-prev-btn"
                  aria-label="Foto anterior"
                  className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-950/85 text-white shadow-xl backdrop-blur-md hover:border-amber-400 hover:text-amber-200 cursor-pointer sm:left-3"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentPhotoUrl}
                alt={treasure.nombre}
                draggable={false}
                onDoubleClick={() => applyZoom(zoomScale > 1 ? 1 : 2.5)}
                data-testid="lightbox-image"
                data-zoom-scale={zoomScale}
                style={{
                  transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${zoomScale})`,
                  transition: isDragging
                    ? "none"
                    : "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className={`max-h-full max-w-full select-none rounded-2xl border border-white/15 object-contain shadow-[0_20px_70px_rgba(0,0,0,0.95)] ${
                  zoomScale > 1
                    ? isDragging
                      ? "cursor-grabbing"
                      : "cursor-grab"
                    : "cursor-zoom-in"
                }`}
              />

              {userPhotos.length > 1 && (
                <button
                  type="button"
                  onPointerDown={(ev) => ev.stopPropagation()}
                  onClick={handleNext}
                  data-testid="lightbox-next-btn"
                  aria-label="Foto siguiente"
                  className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-950/85 text-white shadow-xl backdrop-blur-md hover:border-amber-400 hover:text-amber-200 cursor-pointer sm:right-3"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnails + Bottom Close Button */}
            <div
              onClick={(ev) => ev.stopPropagation()}
              className="flex w-full max-w-md flex-col items-center gap-3"
            >
              {userPhotos.length > 1 && (
                <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-0.5">
                  {userPhotos.map((photo, idx) => {
                    const isActive =
                      idx === Math.min(activeIdx, userPhotos.length - 1);
                    return (
                      <button
                        key={`lb-thumb-${idx}`}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Ver foto ${idx + 1} en grande`}
                        className={`h-11 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                          isActive
                            ? "border-amber-400 ring-2 ring-amber-400/40"
                            : "border-white/20 opacity-65 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo}
                          alt={`Miniatura ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                data-testid="close-photo-lightbox-btn"
                aria-label="Cerrar vista de fotografía"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600/80 bg-slate-900/95 px-5 py-2.5 text-sm font-semibold text-slate-100 shadow-xl transition-colors hover:border-amber-400/60 hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
                Cerrar
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
