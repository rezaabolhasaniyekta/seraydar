CREATE TABLE public.packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  tagline text NOT NULL DEFAULT '',
  price_toman bigint NOT NULL,
  price_note text NOT NULL DEFAULT 'ماهانه برای هر ساختمان',
  visits_per_week integer NOT NULL DEFAULT 1,
  features text[] NOT NULL DEFAULT '{}',
  is_featured boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.packages TO anon, authenticated;
GRANT ALL ON public.packages TO service_role;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read active packages" ON public.packages FOR SELECT TO anon, authenticated USING (is_active);

CREATE TABLE public.service_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  district text NOT NULL DEFAULT '',
  units integer,
  package_slug text,
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX service_requests_created_at_idx ON public.service_requests (created_at DESC);
GRANT INSERT ON public.service_requests TO anon, authenticated;
GRANT ALL ON public.service_requests TO service_role;
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit a service request" ON public.service_requests FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(full_name) BETWEEN 2 AND 100
    AND phone ~ '^09[0-9]{9}$'
    AND char_length(district) <= 100
    AND char_length(message) <= 1000
    AND (units IS NULL OR units BETWEEN 1 AND 1000)
    AND (package_slug IS NULL OR char_length(package_slug) <= 50)
  );

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX contact_messages_created_at_idx ON public.contact_messages (created_at DESC);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can send a contact message" ON public.contact_messages FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(full_name) BETWEEN 2 AND 100
    AND phone ~ '^09[0-9]{9}$'
    AND char_length(subject) <= 150
    AND char_length(message) BETWEEN 5 AND 2000
  );

INSERT INTO public.packages (slug, name, tagline, price_toman, visits_per_week, features, is_featured, sort_order) VALUES
  ('economy', 'بسته اقتصادی', 'مناسب ساختمان‌های کوچک تا ۸ واحد', 4500000, 2,
   ARRAY['۲ نوبت مراجعه در هفته','نظافت راه‌پله و مشاعات','نظافت ورودی ساختمان','جمع‌آوری و انتقال زباله در روزهای مراجعه','گزارش ماهانه به مدیر ساختمان'], false, 1),
  ('standard', 'بسته استاندارد', 'انتخاب بیشتر ساختمان‌های ۸ تا ۲۰ واحدی', 7500000, 4,
   ARRAY['۴ نوبت مراجعه در هفته','نظافت راه‌پله، مشاعات و آسانسور','نظافت ورودی و لابی','جمع‌آوری و انتقال روزانه زباله','نظافت پارکینگ دو بار در ماه','گزارش هفتگی به مدیر ساختمان'], true, 2),
  ('premium', 'بسته ویژه', 'رسیدگی کامل برای ساختمان‌های بزرگ و لوکس', 12000000, 6,
   ARRAY['مراجعه روزانه، ۶ روز در هفته','نظافت کامل راه‌پله، مشاعات و آسانسور','نظافت روزانه لابی و ورودی','جمع‌آوری و انتقال روزانه زباله','نظافت هفتگی پارکینگ و حیاط','رسیدگی به امور روزمره ساختمان','گزارش تصویری هفتگی و پشتیبانی اختصاصی'], true, 3);
UPDATE public.packages SET is_featured = false WHERE slug = 'premium';