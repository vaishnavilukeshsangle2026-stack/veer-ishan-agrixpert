import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";
import { pageForFeature, translations, type Lang } from "@/lib/agrixpert-data";

export type Report = { date: string; type: string; plant: string; note: string };
export type AppUser = { id: string; email: string };

const STORAGE_KEY = "agrixpertReports";

type AppContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  tr: (key: string) => string;
  /** The signed-in farmer, or null while signed out. */
  user: AppUser | null;
  signOut: () => Promise<void>;
  reports: Report[];
  /** Saves to the farmer's account when signed in, otherwise to this device. */
  saveReport: (type: string, plant: string, note: string) => Promise<"account" | "device">;
  toast: (message: string) => void;
  toastMessage: string;
  toastVisible: boolean;
  /** Opens the tool's page when it has one, otherwise the quick-tool dialog. */
  openFeature: (key: string) => void;
  dialogFeature: string | null;
  closeFeature: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function isReport(value: unknown): value is Report {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r["date"] === "string" &&
    typeof r["type"] === "string" &&
    typeof r["plant"] === "string" &&
    typeof r["note"] === "string"
  );
}

function writeLocal(reports: Report[]) {
  try {
    if (reports.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage full or blocked: the reports stay for this visit only.
  }
}

async function fetchAccountReports(): Promise<Report[]> {
  const { data, error } = await supabase
    .from("reports")
    .select("id, type, plant, note, created_at")
    .order("created_at", { ascending: false })
    .order("id")
    .limit(500);
  if (error) throw error;
  return data.map((r) => ({
    date: new Date(r.created_at).toLocaleDateString(),
    type: r.type,
    plant: r.plant,
    note: r.note,
  }));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [lang, setLang] = useState<Lang>("en");
  const [user, setUser] = useState<AppUser | null>(null);
  const [localReports, setLocalReports] = useState<Report[]>([]);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [dialogFeature, setDialogFeature] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moving = useRef(false);

  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(parsed)) setLocalReports(parsed.filter(isReport));
    } catch {
      // Unreadable saved data: start with an empty list.
    }
  }, []);

  // The one place that follows sign-in state for the whole app.
  useEffect(() => {
    const apply = (u: { id: string; email?: string | undefined } | null | undefined) =>
      setUser((prev) => {
        if (!u) return null;
        const next = { id: u.id, email: u.email ?? "" };
        return prev && prev.id === next.id && prev.email === next.email ? prev : next;
      });
    void supabase.auth.getSession().then(({ data }) => apply(data.session?.user));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      apply(session?.user);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const userId = user?.id ?? null;
  const account = useQuery({
    queryKey: ["reports", userId],
    queryFn: fetchAccountReports,
    enabled: userId !== null,
  });

  // After sign-in, reports kept on this device move into the farmer's account.
  useEffect(() => {
    if (!userId || !localReports.length || moving.current) return;
    moving.current = true;
    void supabase
      .from("reports")
      .insert(localReports.map((r) => ({ type: r.type, plant: r.plant, note: r.note })))
      .then(({ error }) => {
        moving.current = false;
        if (error) return;
        writeLocal([]);
        setLocalReports([]);
        void queryClient.invalidateQueries({ queryKey: ["reports", userId] });
      });
  }, [userId, localReports, queryClient]);

  const tr = useCallback(
    (key: string) => translations[lang][key] ?? translations.en[key] ?? key,
    [lang],
  );

  const toast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600);
  }, []);

  const saveReport = useCallback(
    async (type: string, plant: string, note: string) => {
      const plantName = plant || "Unknown plant";
      if (userId) {
        const { error } = await supabase.from("reports").insert({ type, plant: plantName, note });
        if (error) throw error;
        await queryClient.invalidateQueries({ queryKey: ["reports", userId] });
        return "account" as const;
      }
      setLocalReports((prev) => {
        const next = [{ date: new Date().toLocaleDateString(), type, plant: plantName, note }, ...prev];
        writeLocal(next);
        return next;
      });
      return "device" as const;
    },
    [userId, queryClient],
  );

  const signOut = useCallback(async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
  }, [queryClient]);

  const openFeature = useCallback(
    (key: string) => {
      const page = (pageForFeature as Record<string, (typeof pageForFeature)[keyof typeof pageForFeature]>)[key];
      if (page) void navigate({ to: page });
      else setDialogFeature(key);
    },
    [navigate],
  );

  const closeFeature = useCallback(() => setDialogFeature(null), []);

  const reports = userId ? (account.data ?? []) : localReports;

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      tr,
      user,
      signOut,
      reports,
      saveReport,
      toast,
      toastMessage,
      toastVisible,
      openFeature,
      dialogFeature,
      closeFeature,
    }),
    [lang, tr, user, signOut, reports, saveReport, toast, toastMessage, toastVisible, openFeature, dialogFeature, closeFeature],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
