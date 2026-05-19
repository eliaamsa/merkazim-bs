/*
  SUPABASE DATABASE SCHEMA
  Run this SQL in the Supabase SQL Editor to set up the tables.
*/

-- 1. Profiles table (Extends Supabase Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  id_number TEXT UNIQUE,
  phone TEXT,
  address TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Family Members (For kids registration)
CREATE TABLE family_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  id_number TEXT,
  birth_date DATE,
  gender TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Courses table
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  age_min INTEGER,
  age_max INTEGER,
  instructor_name TEXT,
  instructor_bio TEXT,
  day_of_week TEXT,
  start_time TIME,
  end_time TIME,
  location_name TEXT,
  location_address TEXT,
  price_monthly NUMERIC,
  capacity INTEGER,
  enrolled_count INTEGER DEFAULT 0,
  image_url TEXT,
  status TEXT DEFAULT 'open'
);

-- 4. Registrations table
CREATE TABLE registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  user_id UUID REFERENCES profiles(id),
  participant_id UUID REFERENCES family_members(id), -- Null if the user themselves are the participant
  status TEXT DEFAULT 'pending', -- pending, confirmed, cancelled
  payment_status TEXT DEFAULT 'unpaid', -- unpaid, paid, refunded
  amount_paid NUMERIC,
  payment_method TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Simple Policies: Courses are readable by everyone, profiles and registrations only by the owner
CREATE POLICY "Courses are viewable by everyone" ON courses FOR SELECT USING (true);
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can view their own registrations" ON registrations FOR SELECT USING (auth.uid() = user_id);
