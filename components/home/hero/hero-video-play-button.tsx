"use client";

import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib";

import { IconButton, Play } from "@/components/shared";

const emptySubscribe = () => () => {};

export type HeroVideoPlayButtonProps = Readonly<{
  /** Direct URL to a video file (.mp4, .webm). YouTube page URLs are not valid for HTML5 video. */
  videoSrc: string;
  className?: string;
}>;

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function HeroVideoPlayButton({ videoSrc, className }: HeroVideoPlayButtonProps) {
  const isClient = useIsClient();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const src = videoSrc.trim();
  const canPlay = src.length > 0;

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setOpen(false);
  }, []);

  useLayoutEffect(() => {
    if (!isClient) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        try {
          dialog.showModal();
        } catch {
          return;
        }
      }
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isClient, open]);

  useEffect(() => {
    if (!isClient) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onNativeClose = () => setOpen(false);
    dialog.addEventListener("close", onNativeClose);
    return () => dialog.removeEventListener("close", onNativeClose);
  }, [isClient]);

  const onVideoReady = useCallback(() => {
    if (!open) return;
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => {});
  }, [open]);

  const modal = (
    <dialog
      ref={dialogRef}
      className={cn(
        "fixed inset-0 z-50 m-0 min-h-dvh w-full max-w-none cursor-default border-0 bg-transparent p-0",
        // Tailwind `flex` overrides the closed <dialog> UA `display:none`, so the overlay was always visible.
        open ? "flex items-center justify-center" : "hidden",
        open && "backdrop:bg-black/80 backdrop:backdrop-blur-sm",
      )}
      aria-labelledby={titleId}
    >
      <button
        type="button"
        aria-label="Close video"
        className="absolute inset-0 z-0 cursor-pointer border-0 bg-transparent p-0"
        onClick={close}
      />
      <div className="relative z-10 isolate mx-4 w-full max-w-[min(100%,960px)] shrink-0 cursor-auto">
        <h2 id={titleId} className="sr-only">
          Video
        </h2>
        {open && canPlay ? (
          <div className="relative z-0 aspect-video w-full overflow-hidden rounded-xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
            <video
              ref={videoRef}
              key={src}
              className="size-full"
              controls
              playsInline
              preload="metadata"
              src={src}
              onLoadedData={onVideoReady}
            >
              <track
                kind="captions"
                srcLang="en"
                label="English"
                src="/captions/hero-placeholder.vtt"
              />
            </video>
          </div>
        ) : null}
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close"
          className="pointer-events-auto absolute right-2 top-2 z-50 flex size-10 items-center justify-center rounded-full bg-neutral-800/95 text-neutral-0 shadow-lg backdrop-blur-sm transition hover:bg-neutral-700"
          onClick={close}
        >
          <span aria-hidden className="text-xl leading-none">
            ×
          </span>
        </button>
      </div>
    </dialog>
  );

  return (
    <>
      <IconButton
        aria-label="Play video"
        aria-haspopup="dialog"
        aria-expanded={open}
        variant="play"
        className={cn(className)}
        type="button"
        disabled={!canPlay}
        onClick={() => setOpen(true)}
      >
        <Play width={40} height={40} fill="currentColor" aria-hidden />
      </IconButton>
      {isClient ? createPortal(modal, document.body) : null}
    </>
  );
}
