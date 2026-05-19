import React from 'react';
import CourseGrid from '@/components/chugim/CourseGrid';

export default function ChugimPage() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-24 pb-12" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">
            קטלוג חוגים והעשרה
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
            מצאו את החוג המתאים לכם ולילדיכם. סינון קל, הרשמה מהירה וכל המידע במקום אחד.
          </p>
        </div>

        <CourseGrid />
      </div>
    </div>
  );
}
