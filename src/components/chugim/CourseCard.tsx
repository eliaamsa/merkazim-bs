'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Users, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  ageGroup: { min: number; max: number };
  instructor: { name: string };
  schedule: { day: string; startTime: string };
  location: { name: string };
  pricing: { monthly: number };
  image: string;
  spotsLeft: number;
  status: 'open' | 'almost-full' | 'full';
}

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    slug: 'guitar-lessons',
    title: 'לימודי גיטרה למתחילים',
    description: 'סדנת גיטרה בסיסית הכוללת לימוד אקורדים, קצב ומבנה שירים. מתאים למי שמעולם לא נגע בגיטרה.',
    category: 'מוזיקה',
    ageGroup: { min: 7, max: 99 },
    instructor: { name: 'יוסי לוי' },
    schedule: { day: 'שני', startTime: '17:00' },
    location: { name: 'בית התרבות' },
    pricing: { monthly: 150 },
    image: 'https://images.unsplash.com/photo-1550291638-6a36ba5a28c7?q=80&w=800&auto=format&fit=crop',
    spotsLeft: 5,
    status: 'almost-full',
  },
  {
    id: '2',
    slug: 'oil-painting',
    title: 'ציור בשמן למבוגרים',
    description: 'לימוד טכניקות ציור מתקדמות, עבודה עם צבעים, אור וצל. דגש על נופי הגליל והסביבה.',
    category: 'אמנות',
    ageGroup: { min: 18, max: 99 },
    instructor: { name: 'שרה כהן' },
    schedule: { day: 'רביעי', startTime: '18:30' },
    location: { name: 'סטודיו לאמנות' },
    pricing: { monthly: 200 },
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3d27e216?q=80&w=800&auto=format&fit=crop',
    spotsLeft: 12,
    status: 'open',
  },
  {
    id: '3',
    slug: 'kids-yoga',
    title: 'יוגה ומרגוע לילדים',
    description: 'שיפור הגמישות, ריכוז ושלווה פנימית דרך תרגילי נשימה ותנוחות יוגה מותאמות לגיל הרך.',
    category: 'ספורט',
    ageGroup: { min: 5, max: 10 },
    instructor: { name: 'מיכל אברהם' },
    schedule: { day: 'חמישי', startTime: '16:00' },
    location: { name: 'אולם ספורט עירוני' },
    pricing: { monthly: 120 },
    image: 'https://images.unsplash.com/photo-1544367567-0fbeB4caa78d?q=80&w=800&auto=format&fit=crop',
    spotsLeft: 0,
    status: 'full',
  },
  {
    id: '4',
    slug: 'dance-basics',
    title: 'ריקודים מקצבים למשפחות',
    description: 'שילוב של מוזיקה, תנועה ושמחה. חוג המעניק הזדמנות להורים וילדים לרקוד יחד.',
    category: 'ריקוד',
    ageGroup: { min: 4, max: 99 },
    instructor: { name: 'דנה גולן' },
    schedule: { day: 'שני', startTime: '16:00' },
    location: { name: 'מרכז קהילתי דרום' },
    pricing: { monthly: 180 },
    image: 'https://images.unsplash.com/photo-1508700577946-2515eB898aC2?q=80&w=800&auto=format&fit=crop',
    spotsLeft: 8,
    status: 'open',
  },
];

export function CourseCard({ course }: { course: Course }) {
  const statusConfig = {
    open: { label: 'הרשמה פתוחה', color: 'bg-green-100 text-green-800' },
    'almost-full': { label: `נותרו ${course.spotsLeft} מקומות`, color: 'bg-orange-100 text-orange-800' },
    full: { label: 'מלא — רשימת המתנה', color: 'bg-gray-100 text-gray-800' },
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden hover:shadow-xl transition-all"
      dir="rtl"
    >
      <Link href={`/chugim/${course.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <Badge className={`absolute top-4 right-4 ${statusConfig[course.status].color}`}>
            {statusConfig[course.status].label}
          </Badge>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="text-neutral-500">{course.category}</Badge>
            <span className="text-xs text-neutral-400">גילאי {course.ageGroup.min}-{course.ageGroup.max}</span>
          </div>

          <h3 className="text-xl font-bold text-neutral-900 group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
            {course.description}
          </p>

          <div className="space-y-2 text-sm text-neutral-700">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{course.schedule.day} {course.schedule.startTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{course.location.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>{course.instructor.name}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-primary">₪{course.pricing.monthly}</span>
              <span className="text-xs text-neutral-500">לחודש</span>
            </div>
            <Button className="bg-primary hover:bg-primary-dark text-white font-bold px-6 rounded-xl transition-all">
              להרשמה
              <ArrowLeft className="mr-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
