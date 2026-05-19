import Hero from '@/components/home/Hero';
import CategoryGrid from '@/components/home/CategoryGrid';
import UpcomingEvents from '@/components/home/UpcomingEvents';
import NewsletterBand from '@/components/home/NewsletterBand';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-0" dir="rtl">
      <Hero />
      <CategoryGrid />
      <UpcomingEvents />
      <NewsletterBand />
    </div>
  );
}
