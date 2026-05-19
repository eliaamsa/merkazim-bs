'use client';

import React, { useState } from 'react';
import { CourseCard } from './CourseCard';
import CourseFilters from './CourseFilters';
import { motion } from 'framer-motion';

const MOCK_COURSES = [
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
    image: 'https://images.unsplash.com/photo-157978390 la-f7789c32?q=80&w=800&auto=format&fit=crop',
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

export default function CourseGrid() {
  const [filters, setFilters] = useState({ search: '', category: 'all' });
  const [filteredCourses, setFilteredCourses] = useState(MOCK_COURSES);

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);

    const filtered = MOCK_COURSES.filter(course => {
      const matchesSearch = course.title.includes(newFilters.search) || course.description.includes(newFilters.search);
      const matchesCategory = newFilters.category === 'all' || course.category === newFilters.category;
      return matchesSearch && matchesCategory;
    });
    setFilteredCourses(filtered);
  };

  return (
    <div className="space-y-8" dir="rtl">
      <CourseFilters onFilterChange={handleFilterChange} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <p className="text-neutral-500 text-lg">לא מצאנו חוגים התואמים את החיפוש שלך.</p>
          <Button variant="outline" onClick={() => handleFilterChange({ search: '', category: 'all' })}>
            ביטול פילטרים
          </Button>
        </div>
      )}
    </div>
  );
}
