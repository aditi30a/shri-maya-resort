import { create } from "zustand";
import { api } from "../lib/api";
import { demoFeed } from "../lib/demoData";

export const useAppStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("cineverse_user") || "null"),
  token: localStorage.getItem("cineverse_token"),
  feed: null,
  genres: [],
  watchlist: [],
  loading: false,
  setSession: ({ user, token }) => {
    localStorage.setItem("cineverse_user", JSON.stringify(user));
    localStorage.setItem("cineverse_token", token);
    set({ user, token, watchlist: user.watchlist || [] });
  },
  login: async (payload) => {
    const { data } = await api.post("/api/auth/login", payload);
    get().setSession(data);
  },
  signup: async (payload) => {
    const { data } = await api.post("/api/auth/signup", payload);
    get().setSession(data);
  },
  logout: async () => {
    await api.post("/api/auth/logout").catch(() => {});
    localStorage.removeItem("cineverse_user");
    localStorage.removeItem("cineverse_token");
    set({ user: null, token: null, watchlist: [] });
  },
  fetchFeed: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get("/api/movies/home");
      set({ feed: data, genres: data.genres || [], loading: false });
    } catch {
      set({ feed: demoFeed, genres: demoFeed.genres, loading: false });
    }
  },
  toggleWatchlist: async (movieId) => {
    const { data } = await api.post(`/api/users/watchlist/${movieId}`);
    set({ watchlist: data.watchlist });
  }
}));
