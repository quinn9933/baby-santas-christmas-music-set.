import { useCallback, useEffect, useRef, useState } from 'react';

interface PlaybackEventData {
  data?: { is_playing?: boolean };
}

interface EmbedController {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  addListener: (event: string, cb: (e: PlaybackEventData) => void) => void;
}

interface IFrameApi {
  createController: (
    el: HTMLElement,
    options: Record<string, unknown>,
    cb: (controller: EmbedController) => void,
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: IFrameApi) => void;
  }
}

// initial embed content (paused) so the controller can be created before the
// first vinyl is dropped — track 01, only played after a user gesture
const INITIAL_URI = 'spotify:track:2HEd2fkMbbIclpv8pYvWW0';

let apiPromise: Promise<IFrameApi> | null = null;

function loadIframeApi(): Promise<IFrameApi> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    window.onSpotifyIframeApiReady = (api) => resolve(api);
    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api-v1';
    script.async = true;
    document.body.appendChild(script);
  });
  return apiPromise;
}

export function useSpotifyPlayer() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<EmbedController | null>(null);
  const pendingRef = useRef<{ uri: string; autoplay: boolean } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadIframeApi().then((api) => {
      const host = hostRef.current;
      if (cancelled || !host) return;
      api.createController(
        host,
        { uri: pendingRef.current?.uri ?? INITIAL_URI, width: '100%', height: 80 },
        (controller) => {
          if (cancelled) return;
          controllerRef.current = controller;
          controller.addListener('ready', () => setReady(true));
          controller.addListener('playback_update', (e) => setIsPlaying(!!e.data?.is_playing));
          setReady(true);
          // if a vinyl was dropped while the API was still loading, start it now
          if (pendingRef.current) {
            controller.loadUri(pendingRef.current.uri);
            if (pendingRef.current.autoplay) controller.play();
            pendingRef.current = null;
          }
        },
      );
    });
    return () => {
      cancelled = true;
      controllerRef.current = null;
    };
  }, []);

  const loadTrack = useCallback((uri: string, autoplay: boolean) => {
    const controller = controllerRef.current;
    if (!controller) {
      pendingRef.current = { uri, autoplay };
      return;
    }
    controller.loadUri(uri);
    if (autoplay) controller.play();
  }, []);

  const play = useCallback(() => {
    controllerRef.current?.play();
  }, []);

  const pause = useCallback(() => {
    controllerRef.current?.pause();
  }, []);

  return { hostRef, isPlaying, ready, loadTrack, play, pause };
}
