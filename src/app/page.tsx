import HeroSection from '@/components/home/HeroSection';
import AboutPreview from '@/components/home/AboutPreview';
import AcademicsOverview from '@/components/home/AcademicsOverview';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import GalleryPreview from '@/components/home/GalleryPreview';
import ContactPreview from '@/components/home/ContactPreview';

export const metadata = {
  title: 'Jidda Standard Academy | Arabic & Western Education in Zaria, Nigeria',
  description: 'Jidda Standard Academy offers quality Arabic and Western education in Zaria, Kaduna State. Nurturing moral excellence and academic achievement from Nursery to Senior Secondary.',
  keywords: ['Jidda Standard Academy', 'Islamic school Zaria', 'Arabic education Nigeria', 'Western education Kaduna', 'Nursery Primary Secondary school'],
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <AboutPreview />
      <AcademicsOverview />
      <WhyChooseUs />
      <GalleryPreview />
      <ContactPreview />
    </div>
  );
}
