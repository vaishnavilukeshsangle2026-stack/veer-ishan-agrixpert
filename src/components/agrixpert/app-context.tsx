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
import { pageForFeature, translations, type Lang } from "@/lib/agrixpert-data";

export type Report = { date: string; type: string; plant: string; note: string };

const STORAGE_KEY = "agrixpertReports";

type AppContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  tr: (key: string) => string;
  reports: Report[];
  saveReport: (type: string, plant: string, note: string) => void;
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

export function AppProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [lang, setLang] = useState<Lang>("en");
  const [reports, setReports] = useState<Report[]>([]);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [dialogFeature, setDialogFeature] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(parsed)) setReports(parsed.filter(isReport));
    } catch {
      // Unreadable saved data: start with an empty list.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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

  const saveReport = useCallback((type: string, plant: string, note: string) => {
    setReports((prev) => {
      const next = [
        { date: new Date().toLocaleDateString(), type, plant: plant || "Unknown plant", note },
        ...prev,
      ];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage full or blocked: the report stays for this visit only.
      }
      return next;
    });
  }, []);

  const openFeature = useCallback(
    (key: string) => {
      const page = (pageForFeature as Record<string, (typeof pageForFeature)[keyof typeof pageForFeature]>)[key];
      if (page) void navigate({ to: page });
      else setDialogFeature(key);
    },
    [navigate],
  );

  const closeFeature = useCallback(() => setDialogFeature(null), []);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      tr,
      reports,
      saveReport,
      toast,
      toastMessage,
      toastVisible,
      openFeature,
      dialogFeature,
      closeFeature,
    }),
    [lang, tr, reports, saveReport, toast, toastMessage, toastVisible, openFeature, dialogFeature, closeFeature],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
