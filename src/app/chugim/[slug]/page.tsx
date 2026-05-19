'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import RegistrationWizard from '@/components/registration/RegistrationWizard';

// Mock data for a single course (will later be fetched from Supabase via [slug])
const courseData = {
  id: 'course-123',
  title: 'לימודי גיטרה למתחילים',
  description: 'סדנת גיטרה בסיסית הכוללת לימוד אקורדים, קצב ומבנה שירים. מתאים למי שמעולם לא נגע בגיטרה.',
  category: 'מוזיקה',
  ageGroup: { min: 7, max: 99 },
  instructor: { name: 'יוסי לוי', bio: 'מומחה לגיטרה קלאסית ואקוסטית עם 15 שנות ניסיון בהוראה לילדים ומבוגרים.' },
  schedule: { day: 'שני', startTime: '17:00', endTime: '18:00' },
  location: { name: 'בית התרבות', address: 'רח\' המרכז, בית שאן' },
  pricing: { monthly: 150 },
  image: 'https://images.unsplash.com/photo-1550291638-6a36ba5a28c7?q=80&w=800&auto=format&fit=crop',
  spotsLeft: 5,
};

export default function CourseDetailPage() {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 pt-24 pb-12" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-video rounded-3xl overflow-hidden shadow-xl"
            >
              <img src={courseData.image} alt={courseData.title} className="w-full h-full object-cover" />
            </motion.div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Badge className="px-3 py-1 text-sm">{courseData.category}</Badge>
                <span className="text-neutral-500 text-sm">גילאי {courseData.ageGroup.min}-{courseData.ageGroup.max}</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
                {courseData.title}
              </h1>

              <p className="text-lg text-neutral-600 leading-relaxed">
                {courseData.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-y border-neutral-200">
                <div className="space-y-3">
                  <h3 className="font-bold text-neutral-900 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" /> לו"ז שיעורים
                  </h3>
                  <p className="text-neutral-600">ימי {courseData.schedule.day} בשעה {courseData.schedule.startTime} - {courseData.schedule.endTime}</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-neutral-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> מיקום
                  </h3>
                  <p className="text-neutral-600">{courseData.location.name}, {courseData.location.address}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm space-y-4">
                <h3 className="font-bold text-neutral-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" /> המורה: {courseData.instructor.name}
                </h3>
                <p className="text-neutral-600">{courseData.instructor.bio}</p>
              </div>
            </div>
          </div>

          {/* Sidebar Registration Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-28 bg-white p-8 rounded-3xl border border-neutral-200 shadow-xl space-y-6"
            >
              <div className="space-y-2">
                <span className="text-neutral-500 text-sm">מחיר חודשי:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">₪{courseData.pricing.monthly}</span>
                  <span className="text-neutral-400 text-sm">{courseData.pricing.unit}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4 border-y border-neutral-100">
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-neutral-700">
                  נותרו רק {courseData.spotsLeft} מקומות פנויים!
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-right">הרשמה מאובטחת ואונליין</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-right">אישור מיידי למייל</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-right">אפשרות לתשלום בפריסה</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-8 rounded-2xl text-xl transition-all hover:scale-105"
                onClick={() => setIsRegistering(true)}
              >
                הירשם עכשיו
                <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <RegistrationWizard
        course={courseData}
        isOpen={isRegistering}
        onClose={() => setIsRegistering(false)}
      />
    </div>
  );
}
