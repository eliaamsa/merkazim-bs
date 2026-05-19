'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      // Create the profile in our custom profiles table
      if (data.user) {
        await supabase.from('profiles').insert([
          { id: data.user.id, first_name: firstName, last_name: lastName },
        ]);
      }

      alert('ההרשמה הצליחה! בדוק את המייל שלך לאישור החשבון.');
      window.location.href = '/login';
    } catch (err: any) {
      alert(err.message || 'שגיאה בהרשמה. נא לנסות שוב');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-neutral-100 p-8 space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            ב
          </div>
          <h1 className="text-3xl font-bold text-neutral-900">צור חשבון חדש</h1>
          <p className="text-neutral-500">הצטרף לקהילת בית שאן ונהל את ההרשמות שלך</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-700">שם פרטי</label>
              <Input
                placeholder="ישראל"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-700">שם משפחה</label>
              <Input
                placeholder="ישראלי"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700">אימייל</label>
            <div className="relative">
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700">סיסמה</label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-6 rounded-xl text-lg transition-all"
          >
            {loading ? 'יוצר חשבון...' : 'הירשם עכשיו'}
            <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
          </Button>
        </form>

        <div className="text-center pt-4 border-t border-neutral-100">
          <p className="text-neutral-500 text-sm">
            כבר יש לך חשבון? <Link href="/login" className="text-primary font-bold hover:underline">התחבר כאן</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
