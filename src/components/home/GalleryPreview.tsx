import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/ui/SectionHeader';

const galleryImages = [
  { id: 1, category: 'Classrooms', aspect: 'aspect-square', src: '/images/Classroom.jpeg' },
  { id: 2, category: 'Activities', aspect: 'aspect-[4/3]', src: '/images/activities.jpeg' },
  { id: 3, category: 'Events', aspect: 'aspect-square', src: '/images/event.jpeg' },
  { id: 4, category: 'School Building', aspect: 'aspect-[4/3]', src: '/images/Classroom.jpeg' },
  { id: 5, category: 'Playground', aspect: 'aspect-square', src: '/images/Classroom.jpeg' },
  { id: 6, category: 'Learning', aspect: 'aspect-[4/3]', src: '/images/Classroom.jpeg' },
];

const GalleryPreview = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <SectionHeader
          subtitle="Our Gallery"
          title="Life at Jidda Standard Academy"
          description="Take a glimpse into our vibrant school community and the enriching experiences we offer."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`${image.aspect} relative rounded-2xl overflow-hidden group cursor-pointer opacity-0 animate-scale-in`}
              style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: 'forwards' }}
            >
              <Image
                src={image.src}
                alt={image.category}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

              {/* Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-center text-white">
                  <div className="w-12 h-12 mx-auto bg-primary/90 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm">
                    <Camera className="w-6 h-6" />
                  </div>
                  <p className="font-semibold">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 opacity-0 animate-fade-up" style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}>
          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <Link href="/gallery">
              View Full Gallery
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
