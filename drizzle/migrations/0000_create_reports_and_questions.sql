CREATE TABLE public.reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  type text NOT NULL,
  plant text NOT NULL,
  note text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX reports_user_created_idx ON public.reports (user_id, created_at DESC);
GRANT SELECT, INSERT, DELETE ON public.reports TO authenticated;
GRANT ALL ON public.reports TO service_role;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Farmers read own reports" ON public.reports FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Farmers add own reports" ON public.reports FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Farmers delete own reports" ON public.reports FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE TABLE public.questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  question text NOT NULL,
  answer text NOT NULL,
  language text NOT NULL DEFAULT 'en',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX questions_user_created_idx ON public.questions (user_id, created_at DESC);
GRANT SELECT, INSERT, DELETE ON public.questions TO authenticated;
GRANT ALL ON public.questions TO service_role;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Farmers read own questions" ON public.questions FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Farmers add own questions" ON public.questions FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Farmers delete own questions" ON public.questions FOR DELETE TO authenticated USING (user_id = (select auth.uid()));