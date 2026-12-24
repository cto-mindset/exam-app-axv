import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { BOB12_DIAGRAMS } from './Bob12Diagrams';
import { BOB34_DIAGRAMS } from './Bob34Diagrams';

export interface DiagramSpec {
  title: string;
  caption: string;
  render: () => ReactNode;
}

const ALL_DIAGRAMS: Record<string, DiagramSpec> = {
  ...BOB12_DIAGRAMS,
  ...BOB34_DIAGRAMS,
};

const MIN_ZOOM = 100;
const MAX_ZOOM = 350;
const ZOOM_STEP = 25;

function clampZoom(value: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value)));
}

function touchDistance(a: Touch, b: Touch): number {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

interface TopicDiagramProps {
  topic: string;
}

export function TopicDiagram({ topic }: TopicDiagramProps) {
  const diagram = ALL_DIAGRAMS[topic];
  const [isOpen, setIsOpen] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [isPinching, setIsPinching] = useState(false);

  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const wasOpenRef = useRef(false);
  const pinchStateRef = useRef<{ startDist: number; startZoom: number } | null>(null);

  const openZoom = useCallback(() => {
    setZoom(window.innerWidth < 640 ? 200 : 100);
    setIsOpen(true);
  }, []);

  const closeZoom = useCallback(() => {
    setIsPinching(false);
    pinchStateRef.current = null;
    setIsOpen(false);
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((z) => clampZoom(z + ZOOM_STEP));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => clampZoom(z - ZOOM_STEP));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(100);
  }, []);

  const handleToggleDoubleZoom = useCallback(() => {
    setZoom((z) => (z > 100 ? 100 : 200));
  }, []);

  // Close zoom modal if topic changes underneath
  useEffect(() => {
    setIsOpen(false);
  }, [topic]);

  // Body scroll lock & focus management
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  // Capture-phase keyboard shortcuts so Escape never closes GuideDrawer underneath
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        closeZoom();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoom();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [isOpen, closeZoom, zoomIn, zoomOut, resetZoom]);

  // Two-finger pinch-to-zoom and Ctrl/Meta + wheel zoom on viewport
  useEffect(() => {
    if (!isOpen) return;
    const el = viewportRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        pinchStateRef.current = {
          startDist: touchDistance(e.touches[0], e.touches[1]),
          startZoom: zoomRef.current,
        };
        setIsPinching(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const pinch = pinchStateRef.current;
      if (e.touches.length === 2 && pinch && pinch.startDist > 0) {
        e.preventDefault();
        const dist = touchDistance(e.touches[0], e.touches[1]);
        setZoom(clampZoom(pinch.startZoom * (dist / pinch.startDist)));
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2 && pinchStateRef.current) {
        pinchStateRef.current = null;
        setIsPinching(false);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 15 : -15;
        setZoom((z) => clampZoom(z + delta));
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('wheel', onWheel);
    };
  }, [isOpen]);

  if (!diagram) return null;

  return (
    <>
      <figure className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 sm:px-4 sm:py-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Vizual sxema · {topic}
            </span>
            <span className="truncate text-xs font-medium text-[var(--text-secondary)]">
              {diagram.title}
            </span>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={openZoom}
            aria-label="Sxemani kattalashtirib ko‘rish"
            className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Kattalashtirish</span>
            <span className="sm:hidden">Zoom</span>
          </button>
        </div>

        <button
          type="button"
          onClick={openZoom}
          aria-label={`${diagram.title} — kattalashtirish uchun bosing`}
          className="group relative block w-full bg-[var(--surface)] p-3 text-left transition-colors duration-150 hover:bg-[var(--surface-subtle)]/40 sm:p-4"
        >
          {isOpen ? (
            <div className="flex min-h-[160px] w-full items-center justify-center rounded-md border border-dashed border-[var(--border)] bg-[var(--surface-subtle)]/50 px-4 text-center text-xs text-[var(--text-muted)]">
              Sxema kattalashtirilgan oynada ochiq
            </div>
          ) : (
            <div className="w-full [&_svg]:block [&_svg]:h-auto [&_svg]:w-full">
              {diagram.render()}
            </div>
          )}

          {!isOpen ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] studio-shadow transition-opacity duration-150 sm:opacity-80 sm:group-hover:opacity-100"
            >
              <ZoomIn className="h-3 w-3" />
              Kattalashtirish
            </span>
          ) : null}
        </button>

        <figcaption className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {diagram.caption}
        </figcaption>
      </figure>

      {isOpen
        ? createPortal(
            <div
              className="fixed inset-0 z-[60] flex flex-col bg-black/70 p-2 backdrop-blur-[2px] sm:p-5"
              onClick={closeZoom}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Vizual sxema: ${diagram.title}`}
                onClick={(e) => e.stopPropagation()}
                className="overlay-shadow mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
              >
                {/* Modal toolbar */}
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 sm:px-4">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text)]">
                      {topic}
                    </span>
                    <span className="truncate text-xs font-semibold text-[var(--text)] sm:text-sm">
                      {diagram.title}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                    <button
                      type="button"
                      onClick={zoomOut}
                      disabled={zoom <= MIN_ZOOM}
                      aria-label="Kichiklashtirish"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={resetZoom}
                      title="100% ga qaytarish"
                      aria-label={`Masshtab ${zoom}%, 100% ga qaytarish`}
                      className="inline-flex h-9 min-w-[54px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 font-mono text-xs font-semibold tabular-nums text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
                    >
                      {zoom}%
                    </button>

                    <button
                      type="button"
                      onClick={zoomIn}
                      disabled={zoom >= MAX_ZOOM}
                      aria-label="Kattalashtirish"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={resetZoom}
                      aria-label="Asl o‘lchamga qaytarish"
                      className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--text)] sm:inline-flex"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="mx-0.5 h-5 w-px bg-[var(--border)]" aria-hidden="true" />

                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={closeZoom}
                      aria-label="Kattalashtirishni yopish"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Scrollable & pinch-zoomable viewport */}
                <div
                  ref={viewportRef}
                  className="flex-1 overflow-auto overscroll-contain bg-[var(--bg)] p-3 sm:p-6"
                >
                  <div
                    onDoubleClick={handleToggleDoubleZoom}
                    className={`mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:w-full ${
                      isPinching ? '' : 'transition-[width] duration-150 ease-out'
                    }`}
                    style={{
                      width: `${zoom}%`,
                      minWidth: zoom > 100 ? `${zoom}%` : undefined,
                    }}
                  >
                    {diagram.render()}
                  </div>
                </div>

                {/* Footer caption & gesture hint */}
                <div className="flex flex-col gap-1 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4">
                  <p className="min-w-0">{diagram.caption}</p>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                    Surish: barmoq bilan · Masshtab: + / − yoki 2 barmoq
                  </span>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
