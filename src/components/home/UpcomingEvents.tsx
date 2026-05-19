'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
  spotsLeft: number;
}

const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'סדנת פסיכודרמה קהילתית',
    date: '15 מאי',
    time: '19:30',
    location: 'מרכז קהילתי דרום',
    image: 'https://images.unsplash.com/photo-1528605248638-3efC97789c32?q=80&w=800&auto=format&fit=crop',
    category: 'תרבות',
    spotsLeft: 4,
  },
  {
    id: '2',
    title: 'ערב סיפורים ומוזיקה',
    date: '22 מאי',
    time: '20:00',
    location: 'מוזיאון בית שאן',
    image: 'https://images.unsplash.com/photo-1514525253383-56585952034f?q=80&w=800&auto=format&fit=crop',
    category: 'מוזיקה',
    spotsLeft: 12,
  },
  {
    id: '3',
    title: 'הרצאה: היסטוריה של בית שאן',
    date: '29 מאי',
    time: '18:00',
    location: 'הספריה העירונית',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop',
    category: 'העשרה',
    spotsLeft: 2,
  },
];

export default function UpcomingEvents() {
  return (
    <section className="py-20 bg-white" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
              אירועים קרובים
            </h2>
            <p className="text-neutral-600 max-w-xl">
              אל תפספסו את הפעילויות הבאות במרכזים הקהילתיים. הירשמו עכשיו כדי להבטיח את מקומכם.
            </p>
          </div>
          <Button variant="outline" className="hidden sm:flex text-primary border-primary hover:bg-primary hover:text-white transition-all">
            לכל האירועים <ArrowLeft className="mr-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-neutral-900 hover:bg-white">
                  {event.category}
                </Badge>
                {event.spotsLeft < 5 && (
                  <Badge className="absolute top-4 left-4 bg-error text-white animate-pulse">
                    נותרו {event.spotsLeft} מקומות!
                  </Badge>
                )}
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4 text-sm text-neutral-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-neutral-900 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>

                <Button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-6 rounded-xl transition-all">
                  להרשמה מהירה
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
