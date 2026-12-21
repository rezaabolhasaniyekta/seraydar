-- Roles, customers, buildings, contracts, payments, districts and blog articles.

CREATE TYPE public.app_role AS ENUM ('customer', 'admin', 'visitor');
CREATE TYPE public.contract_status AS ENUM ('draft', 'pending', 'approved', 'cancelled', 'ended');
CREATE TYPE public.payment_status AS ENUM ('pending', 'succeeded', 'failed', 'refunded');
CREATE TYPE public.payment_kind AS ENUM ('prepayment', 'installment');

CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS trigger
LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END $$;

-- ---------- users and roles ----------
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT, INSERT, DELETE ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE POLICY "Users read own profile, admins read all" ON public.profiles FOR SELECT TO authenticated
  USING (id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Users update own profile, admins update all" ON public.profiles FOR UPDATE TO authenticated
  USING (id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Users read own roles, admins read all" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins grant roles" ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins remove roles" ON public.user_roles FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE TRIGGER profiles_set_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- customers ----------
CREATE TABLE public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.customers TO authenticated;
GRANT ALL ON public.customers TO service_role;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read own record, admins read all" ON public.customers FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Customers update own record, admins update all" ON public.customers FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add customers" ON public.customers FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete customers" ON public.customers FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE TRIGGER customers_set_updated_at BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- New accounts start as a customer with a profile and a customer record.
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_name text := left(coalesce(NEW.raw_user_meta_data->>'full_name', ''), 100);
  v_phone text := left(coalesce(NEW.raw_user_meta_data->>'phone', ''), 20);
BEGIN
  INSERT INTO public.profiles (id, full_name, phone) VALUES (NEW.id, v_name, v_phone)
    ON CONFLICT (id) DO NOTHING;
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'customer')
    ON CONFLICT (user_id, role) DO NOTHING;
  INSERT INTO public.customers (user_id, full_name, phone, email)
    VALUES (NEW.id, v_name, v_phone, coalesce(NEW.email, ''))
    ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ---------- districts ----------
CREATE TABLE public.districts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  min_contracts integer NOT NULL DEFAULT 5 CHECK (min_contracts >= 1),
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.districts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.districts TO authenticated;
GRANT ALL ON public.districts TO service_role;
ALTER TABLE public.districts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors read active districts" ON public.districts FOR SELECT TO anon USING (is_active);
CREATE POLICY "Signed-in users read active districts, admins read all" ON public.districts FOR SELECT TO authenticated
  USING (is_active OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add districts" ON public.districts FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update districts" ON public.districts FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete districts" ON public.districts FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.districts (name, sort_order) VALUES
  ('سعادت‌آباد', 1), ('شهرک غرب', 2), ('ونک', 3), ('یوسف‌آباد', 4), ('پونک', 5), ('جنت‌آباد', 6),
  ('صادقیه', 7), ('گیشا', 8), ('پاسداران', 9), ('نیاوران', 10), ('تهرانپارس', 11), ('نارمک', 12);

-- ---------- buildings ----------
CREATE TABLE public.buildings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
  district_id uuid REFERENCES public.districts(id) ON DELETE SET NULL,
  name text NOT NULL,
  manager_name text NOT NULL DEFAULT '',
  manager_phone text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  floors integer CHECK (floors IS NULL OR floors BETWEEN 1 AND 200),
  units integer CHECK (units IS NULL OR units BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX buildings_customer_id_idx ON public.buildings (customer_id);
CREATE INDEX buildings_district_id_idx ON public.buildings (district_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.buildings TO authenticated;
GRANT ALL ON public.buildings TO service_role;
ALTER TABLE public.buildings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read own buildings, admins read all" ON public.buildings FOR SELECT TO authenticated
  USING (
    customer_id IN (SELECT id FROM public.customers WHERE user_id = (select auth.uid()))
    OR (select public.has_role((select auth.uid()), 'admin'))
  );
CREATE POLICY "Admins add buildings" ON public.buildings FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update buildings" ON public.buildings FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete buildings" ON public.buildings FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE TRIGGER buildings_set_updated_at BEFORE UPDATE ON public.buildings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- contracts ----------
CREATE TABLE public.contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  building_id uuid NOT NULL REFERENCES public.buildings(id) ON DELETE RESTRICT,
  package_id uuid NOT NULL REFERENCES public.packages(id) ON DELETE RESTRICT,
  status public.contract_status NOT NULL DEFAULT 'draft',
  monthly_price_toman bigint NOT NULL CHECK (monthly_price_toman >= 0),
  starts_on date,
  ends_on date,
  file_path text,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX contracts_building_id_idx ON public.contracts (building_id);
CREATE INDEX contracts_package_id_idx ON public.contracts (package_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contracts TO authenticated;
GRANT ALL ON public.contracts TO service_role;
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read own contracts, admins read all" ON public.contracts FOR SELECT TO authenticated
  USING (
    building_id IN (
      SELECT b.id FROM public.buildings b
      JOIN public.customers c ON c.id = b.customer_id
      WHERE c.user_id = (select auth.uid())
    )
    OR (select public.has_role((select auth.uid()), 'admin'))
  );
CREATE POLICY "Admins add contracts" ON public.contracts FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update contracts" ON public.contracts FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete contracts" ON public.contracts FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE TRIGGER contracts_set_updated_at BEFORE UPDATE ON public.contracts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- payments ----------
-- Signed-in users can only read payments. Rows are written by server code after the
-- payment gateway confirms the transaction, so a browser can never mark one as paid.
CREATE TABLE public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id uuid NOT NULL REFERENCES public.contracts(id) ON DELETE RESTRICT,
  kind public.payment_kind NOT NULL DEFAULT 'prepayment',
  amount_toman bigint NOT NULL CHECK (amount_toman > 0),
  status public.payment_status NOT NULL DEFAULT 'pending',
  gateway text NOT NULL DEFAULT '',
  gateway_ref text,
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT payments_succeeded_needs_verification
    CHECK (status <> 'succeeded' OR (verified_at IS NOT NULL AND gateway_ref IS NOT NULL))
);
CREATE INDEX payments_contract_id_idx ON public.payments (contract_id);
CREATE UNIQUE INDEX payments_gateway_ref_key ON public.payments (gateway, gateway_ref) WHERE gateway_ref IS NOT NULL;
GRANT SELECT ON public.payments TO authenticated;
GRANT ALL ON public.payments TO service_role;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read own payments, admins read all" ON public.payments FOR SELECT TO authenticated
  USING (
    contract_id IN (
      SELECT ct.id FROM public.contracts ct
      JOIN public.buildings b ON b.id = ct.building_id
      JOIN public.customers c ON c.id = b.customer_id
      WHERE c.user_id = (select auth.uid())
    )
    OR (select public.has_role((select auth.uid()), 'admin'))
  );
CREATE TRIGGER payments_set_updated_at BEFORE UPDATE ON public.payments
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Confirmed contracts per district: approved contracts with a successful prepayment.
CREATE OR REPLACE FUNCTION public.district_contract_stats()
RETURNS TABLE (district_id uuid, name text, min_contracts integer, confirmed_contracts bigint, is_ready boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT d.id, d.name, d.min_contracts, count(ct.id), count(ct.id) >= d.min_contracts
  FROM public.districts d
  LEFT JOIN public.buildings b ON b.district_id = d.id
  LEFT JOIN public.contracts ct ON ct.building_id = b.id
    AND ct.status = 'approved'
    AND EXISTS (
      SELECT 1 FROM public.payments p
      WHERE p.contract_id = ct.id AND p.kind = 'prepayment' AND p.status = 'succeeded'
    )
  WHERE d.is_active
  GROUP BY d.id
  ORDER BY d.sort_order, d.name
$$;
REVOKE EXECUTE ON FUNCTION public.district_contract_stats() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.district_contract_stats() TO authenticated, service_role;

-- ---------- packages: admins can edit ----------
GRANT INSERT, UPDATE, DELETE ON public.packages TO authenticated;
DROP POLICY "Anyone can read active packages" ON public.packages;
CREATE POLICY "Visitors read active packages" ON public.packages FOR SELECT TO anon USING (is_active);
CREATE POLICY "Signed-in users read active packages, admins read all" ON public.packages FOR SELECT TO authenticated
  USING (is_active OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add packages" ON public.packages FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update packages" ON public.packages FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete packages" ON public.packages FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE TRIGGER packages_set_updated_at BEFORE UPDATE ON public.packages
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- service requests: website form and visitor entries ----------
ALTER TABLE public.service_requests
  ADD COLUMN district_id uuid REFERENCES public.districts(id) ON DELETE SET NULL,
  ADD COLUMN source text NOT NULL DEFAULT 'website' CHECK (source IN ('website', 'visitor')),
  ADD COLUMN created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  ADD COLUMN building_name text NOT NULL DEFAULT '' CHECK (char_length(building_name) <= 150),
  ADD COLUMN address text NOT NULL DEFAULT '' CHECK (char_length(address) <= 300),
  ADD COLUMN floors integer CHECK (floors IS NULL OR floors BETWEEN 1 AND 200);
CREATE INDEX service_requests_district_id_idx ON public.service_requests (district_id);
CREATE INDEX service_requests_created_by_idx ON public.service_requests (created_by);
GRANT SELECT, UPDATE, DELETE ON public.service_requests TO authenticated;

DROP POLICY "Visitors can submit a service request" ON public.service_requests;
CREATE POLICY "Website visitors submit a request" ON public.service_requests FOR INSERT TO anon
  WITH CHECK (
    char_length(full_name) BETWEEN 2 AND 100
    AND phone ~ '^09[0-9]{9}$'
    AND char_length(district) <= 100
    AND char_length(message) <= 1000
    AND (units IS NULL OR units BETWEEN 1 AND 1000)
    AND (package_slug IS NULL OR char_length(package_slug) <= 50)
    AND source = 'website' AND created_by IS NULL AND status = 'new'
  );
CREATE POLICY "Signed-in users submit a request, sales visitors register theirs" ON public.service_requests FOR INSERT TO authenticated
  WITH CHECK (
    char_length(full_name) BETWEEN 2 AND 100
    AND phone ~ '^09[0-9]{9}$'
    AND char_length(district) <= 100
    AND char_length(message) <= 1000
    AND (units IS NULL OR units BETWEEN 1 AND 1000)
    AND (package_slug IS NULL OR char_length(package_slug) <= 50)
    AND status = 'new'
    AND (
      (source = 'website' AND created_by IS NULL)
      OR (
        source = 'visitor' AND created_by = (select auth.uid())
        AND (
          (select public.has_role((select auth.uid()), 'visitor'))
          OR (select public.has_role((select auth.uid()), 'admin'))
        )
      )
    )
  );
CREATE POLICY "Admins read requests" ON public.service_requests FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update requests" ON public.service_requests FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete requests" ON public.service_requests FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

-- ---------- contact messages: admins can read ----------
GRANT SELECT, DELETE ON public.contact_messages TO authenticated;
CREATE POLICY "Admins read contact messages" ON public.contact_messages FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete contact messages" ON public.contact_messages FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

-- ---------- contract files (private bucket "contracts") ----------
CREATE POLICY "Contract files: admins and the owning customer can read" ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'contracts'
    AND (
      (select public.has_role((select auth.uid()), 'admin'))
      OR name IN (
        SELECT ct.file_path FROM public.contracts ct
        JOIN public.buildings b ON b.id = ct.building_id
        JOIN public.customers c ON c.id = b.customer_id
        WHERE c.user_id = (select auth.uid())
      )
    )
  );
CREATE POLICY "Contract files: admins upload" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'contracts' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Contract files: admins replace" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'contracts' AND (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (bucket_id = 'contracts' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Contract files: admins delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'contracts' AND (select public.has_role((select auth.uid()), 'admin')));

-- ---------- blog articles ----------
CREATE TABLE public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  published_at timestamptz NOT NULL DEFAULT now(),
  read_minutes integer NOT NULL DEFAULT 5,
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  body jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX articles_published_at_idx ON public.articles (published_at DESC);
GRANT SELECT ON public.articles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.articles TO authenticated;
GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors read published articles" ON public.articles FOR SELECT TO anon USING (is_published);
CREATE POLICY "Signed-in users read published articles, admins read all" ON public.articles FOR SELECT TO authenticated
  USING (is_published OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add articles" ON public.articles FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update articles" ON public.articles FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete articles" ON public.articles FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE TRIGGER articles_set_updated_at BEFORE UPDATE ON public.articles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.articles (slug, title, excerpt, category, published_at, read_minutes, image_url, image_alt, body) VALUES
('shared-caretaker-vs-full-time', 'سرایدار اشتراکی یا تمام‌وقت؛ کدام برای ساختمان شما به‌صرفه‌تر است؟', 'هزینه حقوق، بیمه و واحد سرایداری را کنار هزینه یک سرویس اشتراکی می‌گذاریم تا تصمیم‌گیری برای هیئت‌مدیره ساده‌تر شود.', 'مدیریت هزینه', '2026-12-16T08:00:00+03:30', 6, '/__l5e/assets-v1/a5f255a3-026f-48b6-a440-b275dd5e28fa/manager.jpg', 'میز کار مدیر ساختمان با دفترچه، ماشین‌حساب و کلید', '[{"type":"p","text":"بسیاری از ساختمان‌های مسکونی تهران، به‌ویژه ساختمان‌های زیر بیست واحد، برای نگه‌داری روزمره با یک دوراهی روبه‌رو هستند: استخدام سرایدار تمام‌وقت یا واگذاری کار به یک سرویس دوره‌ای. هر دو روش طرفداران خودش را دارد، اما تفاوت اصلی در این است که ساختمان شما واقعاً به چند ساعت کار در هفته نیاز دارد."},{"type":"h","text":"هزینه‌های پنهان سرایدار تمام‌وقت"},{"type":"p","text":"حقوق ماهانه فقط بخشی از ماجراست. وقتی ساختمان کارفرما می‌شود، مسئولیت‌های دیگری هم به گردن مدیر و مالکان می‌افتد:"},{"type":"ul","items":["حق بیمه، عیدی، سنوات و مرخصی سالانه","اختصاص یک واحد یا سوئیت سرایداری و هزینه قبض‌های آن","پیدا کردن جایگزین در روزهای مرخصی یا بیماری","مسئولیت حقوقی کارفرما در قبال حوادث حین کار"]},{"type":"h","text":"مدل اشتراکی چطور کار می‌کند؟"},{"type":"p","text":"در مدل اشتراکی، یک تیم خدماتی آموزش‌دیده بین چند ساختمان نزدیک به هم تقسیم می‌شود. هر ساختمان فقط هزینه ساعت‌هایی را می‌پردازد که واقعاً به آن نیاز دارد و برنامه مراجعه از قبل مشخص است. ساختمان کارفرمای مستقیم نیست، واحد سرایداری لازم ندارد و در نبود یک نیرو، نیروی جایگزین همان برنامه را ادامه می‌دهد."},{"type":"h","text":"کدام ساختمان‌ها بهتر است سرایدار تمام‌وقت داشته باشند؟"},{"type":"p","text":"برج‌ها و مجتمع‌های بزرگ با لابی‌من، نگهبانی شبانه‌روزی یا تأسیسات پیچیده معمولاً به حضور دائمی نیرو نیاز دارند. اما اگر نیاز اصلی ساختمان شما نظافت مشاعات، جمع‌آوری زباله و رسیدگی‌های کوچک روزانه است، پرداخت هزینه حضور تمام‌وقت توجیه چندانی ندارد."},{"type":"h","text":"جمع‌بندی"},{"type":"p","text":"پیش از تصمیم‌گیری، فهرست کارهایی را که ساختمان در یک هفته لازم دارد بنویسید و زمان هرکدام را تخمین بزنید. اگر جمع این ساعت‌ها از یک شیفت کامل کاری فاصله زیادی دارد، مدل اشتراکی احتمالاً انتخاب منطقی‌تری برای شماست."}]'::jsonb),
('stairwell-cleaning-schedule', 'برنامه هفتگی نظافت راه‌پله و مشاعات؛ یک چک‌لیست ساده', 'چه کارهایی باید هر روز انجام شود و چه کارهایی هفتگی یا ماهانه؟ یک برنامه عملی که می‌توانید روی تابلو اعلانات نصب کنید.', 'نظافت', '2026-12-03T08:00:00+03:30', 5, '/__l5e/assets-v1/54b6c097-77c5-4ac2-94ff-2ba2f35df41e/stairs.jpg', 'نیروی خدمات در حال تی‌کشیدن پله‌های سنگی ساختمان', '[{"type":"p","text":"راه‌پله پررفت‌وآمدترین بخش ساختمان است و زودتر از هر جای دیگری کثیف می‌شود. نظافت نامنظم نه‌تنها ظاهر ساختمان را خراب می‌کند، بلکه به مرور باعث کدر شدن سنگ و فرسودگی کف‌پوش‌ها می‌شود. داشتن یک برنامه مکتوب، اختلاف‌نظر میان ساکنان را هم کم می‌کند."},{"type":"h","text":"کارهای هر مراجعه"},{"type":"ul","items":["جاروکشی پله‌ها و پاگردها از بالاترین طبقه به پایین","تی‌کشی با شوینده مناسب سنگ یا سرامیک","دستمال‌کشی نرده‌ها و دکمه‌های آسانسور","خالی کردن سطل‌های مشاعات"]},{"type":"h","text":"کارهای هفتگی"},{"type":"ul","items":["گردگیری قرنیزها، کلید و پریزها و تابلوهای برق","نظافت آینه و بدنه کابین آسانسور","تمیز کردن شیشه‌های درب ورودی و پنجره‌های راه‌پله"]},{"type":"h","text":"کارهای ماهانه"},{"type":"ul","items":["شست‌وشوی کامل پارکینگ و رمپ","گردگیری چراغ‌ها و سقف راه‌پله","نظافت پشت‌بام و بازدید از راه‌آب‌ها"]},{"type":"h","text":"چند نکته کوچک اما مؤثر"},{"type":"p","text":"برای سنگ‌های طبیعی از شوینده‌های اسیدی استفاده نکنید؛ جلای سنگ را از بین می‌برند. هنگام تی‌کشی از تابلو «زمین خیس است» استفاده شود تا خطر لیز خوردن ساکنان کم شود. و مهم‌تر از همه، ساعت نظافت را ثابت نگه دارید؛ ساکنان به برنامه ثابت زودتر عادت می‌کنند و همکاری بیشتری دارند."}]'::jsonb),
('building-waste-management', 'مدیریت زباله در ساختمان‌های مسکونی؛ از طبقات تا مخزن', 'بوی نامطبوع، حشرات و اختلاف میان همسایه‌ها معمولاً از یک برنامه نامشخص برای زباله شروع می‌شود. راه‌حل ساده‌تر از چیزی است که فکر می‌کنید.', 'بهداشت ساختمان', '2026-11-19T08:00:00+03:30', 4, '/__l5e/assets-v1/ea687bf7-01ce-402f-ab3a-4afc6dd2c7cb/waste.jpg', 'سطل‌های دربسته زباله و بازیافت در فضای خدماتی مرتب یک ساختمان', '[{"type":"p","text":"زباله اگر درست مدیریت نشود، خیلی زود به پرتکرارترین موضوع گروه ساختمان تبدیل می‌شود. خبر خوب این است که با چند قانون ساده و یک برنامه ثابت، بیشتر این مشکلات حل می‌شود."},{"type":"h","text":"ساعت مشخص برای جمع‌آوری"},{"type":"p","text":"یک بازه زمانی ثابت برای بیرون گذاشتن کیسه‌ها تعیین کنید؛ برای نمونه یک ساعت پیش از مراجعه نیروی خدمات. کیسه‌ای که از صبح پشت در واحد بماند، هم بو می‌دهد و هم ظاهر راهرو را خراب می‌کند."},{"type":"h","text":"قوانینی که بهتر است همه بدانند"},{"type":"ul","items":["کیسه‌ها حتماً گره‌زده و بدون نشتی باشند","شیشه شکسته و اجسام تیز جدا و با برچسب بسته‌بندی شود","کارتن‌ها تا شده و کنار هم قرار بگیرند","نخاله ساختمانی و وسایل حجیم جزو سرویس روزانه نیست و باید جداگانه هماهنگ شود"]},{"type":"h","text":"تفکیک از مبدأ را ساده شروع کنید"},{"type":"p","text":"لازم نیست از روز اول چند سطل رنگی داشته باشید. یک سطل جدا برای پسماند خشک (کاغذ، پلاستیک، فلز) در پارکینگ کافی است تا حجم زباله‌تر به شکل محسوسی کم شود."},{"type":"h","text":"نظافت سطل‌ها را فراموش نکنید"},{"type":"p","text":"سطل‌های مشترک باید به‌صورت دوره‌ای شسته و ضدعفونی شوند، به‌خصوص در ماه‌های گرم سال. این کار کوچک، بیشترین تأثیر را در جلوگیری از بو و حشرات دارد."}]'::jsonb),
('preparing-building-for-winter', 'آماده‌سازی مشاعات ساختمان برای فصل سرما', 'پیش از اولین برف و باران، چند بازدید ساده می‌تواند جلوی خسارت‌های پرهزینه و حوادث ناگوار را بگیرد.', 'نگه‌داری', '2026-11-01T08:00:00+03:30', 5, '/__l5e/assets-v1/b636fcc1-9cb9-4948-bd76-9cadf72abe84/common.jpg', 'ورودی پارکینگ و حیاط مشترک یک ساختمان مسکونی مدرن', '[{"type":"p","text":"پاییز بهترین زمان برای بازدید از بخش‌هایی است که در طول سال کمتر به چشم می‌آیند. بیشتر خسارت‌های زمستانی، مثل نم‌زدگی سقف یا یخ‌زدگی رمپ پارکینگ، با چند اقدام پیشگیرانه قابل جلوگیری است."},{"type":"h","text":"پشت‌بام و راه‌آب‌ها"},{"type":"p","text":"برگ درختان و گردوخاک، آبروها را مسدود می‌کند. پیش از شروع بارندگی، پشت‌بام جارو و دهانه ناودان‌ها باز شود. همین کار ساده جلوی جمع شدن آب و نفوذ آن به سقف طبقه آخر را می‌گیرد."},{"type":"h","text":"رمپ و ورودی"},{"type":"ul","items":["تهیه نمک یا شن برای روزهای یخبندان","قرار دادن پادری جاذب آب در ورودی و جلوی آسانسور","بازدید از نوار ضدلغزش پله‌های بیرونی"]},{"type":"h","text":"روشنایی مشاعات"},{"type":"p","text":"با کوتاه شدن روزها، روشنایی راه‌پله، پارکینگ و ورودی اهمیت بیشتری پیدا می‌کند. لامپ‌های سوخته تعویض و تایمر یا سنسورهای حرکتی بازبینی شود."},{"type":"h","text":"موتورخانه و لوله‌ها"},{"type":"p","text":"سرویس موتورخانه کار متخصص تأسیسات است، اما نیروی خدمات می‌تواند نشتی‌ها، صداهای غیرعادی یا لوله‌های بدون عایق در فضای باز را به مدیر گزارش دهد تا پیش از سرد شدن هوا رسیدگی شود."}]'::jsonb),
('building-manager-monthly-report', 'گزارش ماهانه ساختمان؛ چه چیزهایی را باید به ساکنان اطلاع داد؟', 'شفافیت، بهترین راه برای جلب همکاری ساکنان و پرداخت به‌موقع شارژ است. یک قالب ساده برای گزارش ماهانه مدیر ساختمان.', 'مدیریت ساختمان', '2026-10-14T08:00:00+03:30', 4, '/__l5e/assets-v1/20029d82-0693-4f55-8adf-cb96e471fe92/lobby.jpg', 'لابی روشن و تمیز یک ساختمان مسکونی با کف سنگی و گلدان', '[{"type":"p","text":"ساکنان وقتی بدانند شارژ ماهانه صرف چه کارهایی شده است، با رغبت بیشتری آن را پرداخت می‌کنند. یک گزارش کوتاه و منظم، بسیاری از سوءتفاهم‌ها را پیش از آنکه به جلسه ساختمان کشیده شود برطرف می‌کند."},{"type":"h","text":"بخش‌های اصلی یک گزارش خوب"},{"type":"ul","items":["خلاصه دریافتی‌ها و هزینه‌های ماه","کارهای خدماتی و نظافتی انجام‌شده","تعمیرات انجام‌شده و تعمیرات در انتظار","موارد ایمنی یا خرابی‌هایی که نیاز به تصمیم‌گیری دارد","برنامه ماه آینده"]},{"type":"h","text":"کوتاه و قابل‌فهم بنویسید"},{"type":"p","text":"گزارش ماهانه نباید از یک صفحه بیشتر شود. از عددهای سرراست و جمله‌های کوتاه استفاده کنید و جزئیات فاکتورها را فقط برای کسانی که درخواست می‌کنند بفرستید."},{"type":"h","text":"نقش تیم خدمات در گزارش"},{"type":"p","text":"نیرویی که هر هفته به همه بخش‌های ساختمان سر می‌زند، بهترین منبع اطلاعات مدیر است. ثبت کارهای انجام‌شده در هر مراجعه و اعلام به‌موقع خرابی‌ها، نوشتن گزارش ماهانه را به کاری چنددقیقه‌ای تبدیل می‌کند."}]'::jsonb);
