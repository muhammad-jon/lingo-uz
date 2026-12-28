import { useSyncExternalStore } from 'react';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

type State = {
  /** Navbatni boshlagan tugma */
  owner: string | null;
  /** Navbatdagi nechanchi fayl o'qilyapti */
  index: number;
  failedOwner: string | null;
};

const IDLE: State = { owner: null, index: -1, failedOwner: null };

let state = IDLE;
let queue: string[] = [];
let element: HTMLAudioElement | null = null;

const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function fail() {
  if (state.owner) setState({ ...IDLE, failedOwner: state.owner });
}

function playCurrent() {
  if (!element) return;
  const src = queue[state.index];
  element.src = src.startsWith('/') ? `${CONFIG.site.basePath}${src}` : src;
  element.play().catch((error) => {
    // Boshqa ovoz bosilganda oldingisi shu xato bilan to'xtaydi
    if (error.name !== 'AbortError') fail();
  });
}

/** Butun sahifada bitta <audio>: ovozlar ustma-ust tushmaydi, iOS navbatni bloklamaydi. */
export function play(owner: string, sources: string[]) {
  if (!element) {
    element = new Audio();
    element.addEventListener('error', fail);
    element.addEventListener('ended', () => {
      if (state.index + 1 < queue.length) {
        setState({ ...state, index: state.index + 1 });
        playCurrent();
      } else {
        setState(IDLE);
      }
    });
  }
  queue = sources;
  setState({ owner, index: 0, failedOwner: null });
  playCurrent();
}

export function stop() {
  element?.pause();
  setState(IDLE);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    // Kun sahifasidan chiqilganda ovoz davom etmasin
    if (!listeners.size) stop();
  };
}

export function usePlayer() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => IDLE
  );
}
