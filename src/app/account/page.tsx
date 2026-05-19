'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LogOut, User, Calendar, CreditCard, Plus, Trash2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserData() {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) {
        window.location.href = '/login';
        return;
      }

      setUser(authUser);

      // Fetch profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      // Fetch registrations
      const { data: regs } = await supabase
        .from('registrations')
        .select('*, courses(*)')
        .eq('user_id', authUser.id);

      setRegistrations(regs || []);
      setLoading(false);
    }
    loadUserData();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-neutral-500">טוען נתונים...</div>;

  return (
    <div className="min-h-screen bg-neutral-50 pt-24 pb-12" dir="rtl">
      <div className="container mx-auto px-4 space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-primary-light text-primary rounded-full flex items-center justify-center font-bold text-3xl">
              {user?.email?.[0].toUpperCase()}
            </div>
            <div className="text-right">
              <h1 className="text-3xl font-bold text-neutral-900">שלום, {user?.email}</h1>
              <p className="text-neutral-500">ברוך הבא לאזור האישי שלך במרכזים הקהילתיים</p>
            </div>
          </div>
          <Button variant="outline" className="flex items-center gap-2 border-neutral-200 hover:bg-neutral-100 text-neutral-600" onClick={() => supabase.auth.signOut().then(() => window.location.href = '/')}>
            <LogOut className="w-4 h-4" /> התנתק
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar: Quick Actions */}
          <div className="space-y-6">
            <Card className="p-6 rounded-3xl border-neutral-100 shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-neutral-900 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> ניהול פרופיל
              </h3>
              <div className="space-y-3">
                <Button className="w-full justify-start gap-3 h-12 bg-neutral-100 text-neutral-700 hover:bg-neutral-200" variant="ghost">
                  <User className="w-4 h-4" /> עדכון פרטים אישיים
                </Button>
                <Button className="w-full justify-start gap-3 h-12 bg-neutral-100 text-neutral-700 hover:bg-neutral-200" variant="ghost">
                  <Users className="w-4 h-4" /> ניהול בני משפחה
                </Button>
              </div>
            </Card>

            <Card className="p-6 rounded-3xl border-neutral-100 shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-neutral-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" /> תשלומים וקבלות
              </h3>
              <div className="space-y-3">
                <Button className="w-full justify-start gap-3 h-12 bg-neutral-100 text-neutral-700 hover:bg-neutral-200" variant="ghost">
                  <Calendar className="w-4 h-4" /> היסטוריית תשלומים
                </Button>
                <Button className="w-full justify-start gap-3 h-12 bg-neutral-100 text-neutral-700 hover:bg-neutral-200" variant="ghost">
                  <Plus className="w-4 h-4" /> בקשת החזר כספי
                </Button>
              </div>
            </Card>
          </div>

          {/* Main Content: My Registrations */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral-900">ההרשמות שלי</h2>
              <Link href="/chugim" className="text-primary font-medium hover:underline flex items-center gap-1">
                חזור לקטלוג החוגים <ArrowRight className="w-4 h-4 rotate-180" />
              </Link>
            </div>

            {registrations.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-neutral-300">
                <Calendar className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
                <p className="text-neutral-500">עדיין לא נרשמת לשום חוג או אירוע.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {registrations.map((reg) => (
                  <div key={reg.id} className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm flex items-center justify-between group hover:border-primary transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary-light text-primary rounded-2xl flex items-center justify-center font-bold">
                        {reg.courses?.title[0]}
                      </div>
                      <div className="text-right">
                        <h4 className="font-bold text-neutral-900">{reg.courses?.title}</h4>
                        <p className="text-sm text-neutral-500">סטטוס: <Badge variant="outline">{reg.status}</Badge></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-neutral-600 font-medium">₪{reg.amount_paid}</span>
                      <Button variant="ghost" size="icon" className="text-neutral-400 hover:text-error">
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
