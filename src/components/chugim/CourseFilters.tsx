'use client';

import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CourseFiltersProps {
  onFilterChange: (filters: any) => void;
}

export default function CourseFilters({ onFilterChange }: CourseFiltersProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const handleSearch = (val: string) => {
    setSearch(val);
    onFilterChange({ search: val, category });
  };

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    onFilterChange({ search, category: val });
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 p-6 bg-white rounded-3xl shadow-sm border border-neutral-100" dir="rtl">
      <div className="relative w-full lg:w-96 group">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-primary transition-colors" />
        <Input
          placeholder="חפש חוג, מורה או תחום..."
          className="pr-12 h-14 rounded-xl border-neutral-200 focus:ring-primary text-lg"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-neutral-500" />
          <span className="text-sm font-medium text-neutral-600">סינון לפי:</span>
        </div>

        <Select value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-48 h-14 rounded-xl border-neutral-200">
            <SelectValue placeholder="בחר קטגוריה" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הקטגוריות</SelectItem>
            <SelectItem value="music">מוזיקה</SelectItem>
            <SelectItem value="art">אמנות</SelectItem>
            <SelectItem value="sport">ספורט</SelectItem>
            <SelectItem value="dance">ריקוד</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="h-14 px-6 rounded-xl border-neutral-200 hover:bg-neutral-100">
          גילאים
        </Button>
      </div>
    </div>
  );
}
