"use client";

import { create } from "zustand";

export type ViewId =
  | "home"
  | "shop"
  | "product"
  | "story"
  | "custom"
  | "journal"
  | "classes"
  | "contact";

export interface RouterState {
  view: ViewId;
  params: Record<string, string>;
  history: ViewId[];
  navigate: (view: ViewId, params?: Record<string, string>, opts?: { replace?: boolean }) => void;
  back: () => void;
  setFromHash: (hash: string) => void;
}

function parseHash(hash: string): { view: ViewId; params: Record<string, string> } {
  const clean = hash.replace(/^#\/?/, "");
  if (!clean) return { view: "home", params: {} };
  const [path, query] = clean.split("?");
  const seg = path.split("/").filter(Boolean)[0] as ViewId;
  const valid: ViewId[] = [
    "home", "shop", "product", "story", "custom", "journal", "classes", "contact",
  ];
  const view = valid.includes(seg) ? seg : "home";
  const params: Record<string, string> = {};
  if (query) {
    for (const part of query.split("&")) {
      const [k, v] = part.split("=");
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v ?? "");
    }
  }
  return { view, params };
}

export function viewToHash(view: ViewId, params?: Record<string, string>): string {
  let hash = `#/${view === "home" ? "" : view}`;
  if (params && Object.keys(params).length) {
    const q = Object.entries(params)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");
    hash += `?${q}`;
  }
  return hash;
}

export const useRouter = create<RouterState>((set, get) => ({
  view: "home",
  params: {},
  history: ["home"],
  navigate: (view, params, opts) => {
    set((state) => ({
      view,
      params: params ?? {},
      history: opts?.replace ? state.history : [...state.history, view],
    }));
    if (typeof window !== "undefined") {
      const hash = viewToHash(view, params);
      if (opts?.replace) window.history.replaceState(null, "", hash);
      else window.history.pushState(null, "", hash);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  },
  back: () => {
    const h = get().history;
    if (h.length > 1) {
      const prev = h[h.length - 2];
      const rest = h.slice(0, -1);
      set({ view: prev, history: rest, params: {} });
      if (typeof window !== "undefined") window.history.back();
    }
  },
  setFromHash: (hash) => {
    const { view, params } = parseHash(hash);
    set({ view, params });
  },
}));
