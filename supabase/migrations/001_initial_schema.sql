-- ServiAPP Database Schema
-- Run this in your Supabase SQL editor to create all tables

-- Enable PostGIS for geospatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- =====================================================
-- PROFILES (extends Supabase auth.users)
-- =====================================================
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'provider', 'both')),
  bio TEXT,
  rating_score NUMERIC(3,2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  bayesian_score NUMERIC(4,2) DEFAULT 3.5,
  kyc_status TEXT DEFAULT 'none' CHECK (kyc_status IN ('none', 'pending', 'verified', 'rejected')),
  location GEOGRAPHY(POINT, 4326),
  address TEXT,
  is_available BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- CATEGORIES
-- =====================================================
CREATE TABLE public.categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0
);

INSERT INTO public.categories (name, icon, description, sort_order) VALUES
  ('Plomería', 'construct', 'Reparaciones de tuberías, grifos y drenajes', 1),
  ('Electricidad', 'flash', 'Instalaciones y reparaciones eléctricas', 2),
  ('Limpieza', 'sparkles', 'Limpieza de hogar y oficina', 3),
  ('Pintura', 'color-palette', 'Pintura interior y exterior', 4),
  ('Carpintería', 'hammer', 'Muebles y reparaciones de madera', 5),
  ('Jardinería', 'leaf', 'Mantenimiento de jardines y áreas verdes', 6),
  ('Mudanzas', 'car', 'Transporte y mudanzas locales', 7),
  ('Tecnología', 'laptop', 'Soporte técnico y reparación de equipos', 8),
  ('Belleza', 'cut', 'Estilismo, manicure y maquillaje', 9),
  ('Salud', 'heart', 'Enfermería, fisioterapia y cuidado personal', 10),
  ('Tutorías', 'school', 'Clases particulares y asesorías', 11),
  ('Mascotas', 'paw', 'Paseos, cuidado y grooming', 12);

-- =====================================================
-- SERVICES
-- =====================================================
CREATE TABLE public.services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  provider_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES public.categories(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(10,2) DEFAULT 0,
  price_type TEXT NOT NULL DEFAULT 'fixed' CHECK (price_type IN ('fixed', 'hourly', 'quote')),
  images TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- BOOKINGS
-- =====================================================
CREATE TABLE public.bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES public.profiles(id) NOT NULL,
  provider_id UUID REFERENCES public.profiles(id) NOT NULL,
  service_id UUID REFERENCES public.services(id) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'in_progress', 'completed', 'cancelled', 'disputed')),
  price_agreed NUMERIC(10,2) NOT NULL,
  notes TEXT,
  scheduled_at TIMESTAMPTZ,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- TRANSACTIONS (Escrow)
-- =====================================================
CREATE TABLE public.transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL UNIQUE,
  amount NUMERIC(10,2) NOT NULL,
  platform_fee NUMERIC(10,2) NOT NULL,
  provider_payout NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'held', 'released', 'refunded', 'disputed')),
  payment_method TEXT,
  payment_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- REVIEWS (verified, tied to completed bookings)
-- =====================================================
CREATE TABLE public.reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
  reviewer_id UUID REFERENCES public.profiles(id) NOT NULL,
  reviewee_id UUID REFERENCES public.profiles(id) NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(booking_id, reviewer_id)
);

-- =====================================================
-- CONVERSATIONS & MESSAGES
-- =====================================================
CREATE TABLE public.conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES public.bookings(id),
  participant_ids UUID[] NOT NULL,
  last_message TEXT,
  last_message_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES public.profiles(id) NOT NULL,
  content TEXT NOT NULL,
  type TEXT DEFAULT 'text' CHECK (type IN ('text', 'image', 'system')),
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- DISPUTES
-- =====================================================
CREATE TABLE public.disputes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
  filed_by UUID REFERENCES public.profiles(id) NOT NULL,
  reason TEXT NOT NULL,
  description TEXT NOT NULL,
  evidence_urls TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'under_review', 'resolved', 'escalated')),
  resolution TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- =====================================================
-- KYC DOCUMENTS
-- =====================================================
CREATE TABLE public.kyc_documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  document_type TEXT NOT NULL,
  document_url TEXT NOT NULL,
  selfie_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('none', 'pending', 'verified', 'rejected')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- BAYESIAN SCORE FUNCTION
-- =====================================================
CREATE OR REPLACE FUNCTION bayesian_score(avg_rating NUMERIC, review_count INTEGER)
RETURNS NUMERIC AS $$
  -- C = 3.5 (prior mean), m = 5 (min reviews for confidence)
  SELECT ROUND((3.5 * 5 + avg_rating * review_count) / (5 + review_count), 2);
$$ LANGUAGE SQL IMMUTABLE;

-- Trigger to update profile scores after review insert
CREATE OR REPLACE FUNCTION update_provider_score()
RETURNS TRIGGER AS $$
DECLARE
  avg_r NUMERIC;
  cnt INTEGER;
BEGIN
  SELECT AVG(rating), COUNT(*) INTO avg_r, cnt
  FROM public.reviews WHERE reviewee_id = NEW.reviewee_id;

  UPDATE public.profiles SET
    rating_score = ROUND(avg_r, 2),
    total_reviews = cnt,
    bayesian_score = bayesian_score(avg_r, cnt),
    updated_at = NOW()
  WHERE id = NEW.reviewee_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_review_created
  AFTER INSERT ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION update_provider_score();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kyc_documents ENABLE ROW LEVEL SECURITY;

-- Profiles: public read, own write
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Categories: public read
CREATE POLICY "Categories are viewable by everyone" ON public.categories FOR SELECT USING (true);

-- Services: public read, provider can manage own
CREATE POLICY "Services are viewable by everyone" ON public.services FOR SELECT USING (true);
CREATE POLICY "Providers can insert own services" ON public.services FOR INSERT WITH CHECK (auth.uid() = provider_id);
CREATE POLICY "Providers can update own services" ON public.services FOR UPDATE USING (auth.uid() = provider_id);

-- Bookings: participants can view, client can create
CREATE POLICY "Users see own bookings" ON public.bookings FOR SELECT
  USING (auth.uid() = client_id OR auth.uid() = provider_id);
CREATE POLICY "Clients can create bookings" ON public.bookings FOR INSERT WITH CHECK (auth.uid() = client_id);
CREATE POLICY "Participants can update bookings" ON public.bookings FOR UPDATE
  USING (auth.uid() = client_id OR auth.uid() = provider_id);

-- Transactions: booking participants only
CREATE POLICY "Booking participants see transactions" ON public.transactions FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.bookings b WHERE b.id = booking_id
    AND (auth.uid() = b.client_id OR auth.uid() = b.provider_id)
  ));

-- Reviews: public read, reviewer can create
CREATE POLICY "Reviews are viewable by everyone" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Reviewers can create reviews" ON public.reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- Conversations: participants only
CREATE POLICY "Participants see conversations" ON public.conversations FOR SELECT
  USING (auth.uid() = ANY(participant_ids));
CREATE POLICY "Users can create conversations" ON public.conversations FOR INSERT
  WITH CHECK (auth.uid() = ANY(participant_ids));

-- Messages: conversation participants only
CREATE POLICY "Participants see messages" ON public.messages FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.conversations c WHERE c.id = conversation_id
    AND auth.uid() = ANY(c.participant_ids)
  ));
CREATE POLICY "Participants can send messages" ON public.messages FOR INSERT
  WITH CHECK (auth.uid() = sender_id);

-- Disputes: participants only
CREATE POLICY "Dispute participants can view" ON public.disputes FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.bookings b WHERE b.id = booking_id
    AND (auth.uid() = b.client_id OR auth.uid() = b.provider_id)
  ));
CREATE POLICY "Users can file disputes" ON public.disputes FOR INSERT WITH CHECK (auth.uid() = filed_by);

-- KYC: own documents only
CREATE POLICY "Users see own KYC docs" ON public.kyc_documents FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can upload KYC docs" ON public.kyc_documents FOR INSERT WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- INDEXES
-- =====================================================
CREATE INDEX idx_services_provider ON public.services(provider_id);
CREATE INDEX idx_services_category ON public.services(category_id);
CREATE INDEX idx_bookings_client ON public.bookings(client_id);
CREATE INDEX idx_bookings_provider ON public.bookings(provider_id);
CREATE INDEX idx_messages_conversation ON public.messages(conversation_id);
CREATE INDEX idx_reviews_reviewee ON public.reviews(reviewee_id);
CREATE INDEX idx_profiles_location ON public.profiles USING GIST(location);

-- Enable Realtime for messages
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.conversations;
