'use client';

import React from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden" dir="rtl">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 scale-110 animate-slow-zoom"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1523580494863-6f30c0773707?q=80&w=2070&auto=format&fit=crop")', // Placeholder for wheat field/local scenery
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white text-center lg:text-right">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            ברוכים הבאים ל<br />
            <span className="text-primary">מרכזים קהילתיים בית שאן</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-2xl font-light leading-relaxed">
            המקום שבו הקהילה נפגשת. גלו את כל החוגים, הסדנאות והאירועים של העיר במקום אחד.
            הצטרפו אלינו והעשרו את הפנאי שלכם ושל ילדיכם.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-bold px-8 py-6 rounded-xl text-lg transition-all hover:scale-105">
              גלו את החוגים
              <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 px-8 py-6 rounded-xl text-lg transition-all">
              אירועי השבוע
            </Button>
          </div>

          {/* Hero Search Bar */}
          <div className="mt-12 relative max-w-2xl group">
            <div className="absolute inset-0 bg-primary blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative flex items-center bg-white rounded-2xl p-2 shadow-2xl">
              <div className="flex-1 relative">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <Input
                  placeholder="מה תרצו ללמוד היום? (למשל: גיטרה, ציור, ספורט...)"
                  className="pr-12 border-none focus:ring-0 text-neutral-900 text-lg h-12"
                />
              </div>
              <Button size="lg" className="bg-primary hover:bg-primary-dark text-white font-bold px-6 rounded-xl h-12">
                חפש
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
      `}</style>
    </section>
  );
}
