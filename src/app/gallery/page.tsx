'use client';



import { useState } from 'react';
import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [
    'All',
    'School Building',
    'Classrooms',
    'Playground',
    'Activities',
    'Events',
];

const galleryItems = [
    { id: 1, category: 'School Building', title: 'Main Campus Building', src: '/images/Classroom.jpeg' },
    { id: 2, category: 'Classrooms', title: 'Primary Classroom', src: '/images/Classroom.jpeg' },
    { id: 3, category: 'Playground', title: 'Outdoor Play Area', src: '/images/Classroom.jpeg' },
    { id: 4, category: 'Activities', title: 'Students Learning', src: '/images/activities.jpeg' },
    { id: 5, category: 'Events', title: 'Annual Day Celebration', src: '/images/event.jpeg' },
    { id: 6, category: 'School Building', title: 'School Entrance', src: '/images/Classroom.jpeg' },
    { id: 7, category: 'Classrooms', title: 'Arabic Studies Class', src: '/images/Classroom.jpeg' },
    { id: 8, category: 'Activities', title: 'Group Study Session', src: '/images/activities.jpeg' },
    { id: 9, category: 'Events', title: 'Islamic Program', src: '/images/event.jpeg' },
    { id: 10, category: 'Playground', title: 'Sports Activities', src: '/images/Classroom.jpeg' },
    { id: 11, category: 'Classrooms', title: 'Computer Lab', src: '/images/Classroom.jpeg' },
    { id: 12, category: 'Activities', title: 'Art & Craft Session', src: '/images/activities.jpeg' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const filteredItems = activeCategory === 'All'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    const currentIndex = selectedImage !== null
        ? filteredItems.findIndex(item => item.id === selectedImage)
        : -1;

    const goToPrevious = () => {
        if (currentIndex > 0) {
            setSelectedImage(filteredItems[currentIndex - 1].id);
        }
    };

    const goToNext = () => {
        if (currentIndex < filteredItems.length - 1) {
            setSelectedImage(filteredItems[currentIndex + 1].id);
        }
    };

    return (
        <>
            {/* Hero */}
            <section className="py-20 bg-secondary/30 islamic-pattern">
                <div className="container">
                    <SectionHeader
                        subtitle="Photo Gallery"
                        title="Life at Jidda Standard Academy"
                        description="A glimpse into our vibrant school community, facilities, and the memorable moments we create together."
                    />
                </div>
            </section>

            {/* Gallery */}
            <section className="py-20 bg-background">
                <div className="container">
                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={activeCategory === category ? 'default' : 'outline'}
                                onClick={() => setActiveCategory(category)}
                                className="rounded-full"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredItems.map((item, index) => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedImage(item.id)}
                                className="aspect-square relative rounded-2xl overflow-hidden group cursor-pointer opacity-0 animate-scale-in"
                                style={{ animationDelay: `${(index % 8) * 50}ms`, animationFillMode: 'forwards' }}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="text-center text-primary-foreground p-4">
                                        <Camera className="w-8 h-8 mx-auto mb-2" />
                                        <p className="text-sm font-medium">{item.title}</p>
                                        <p className="text-xs opacity-80">{item.category}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Empty State */}
                    {filteredItems.length === 0 && (
                        <div className="text-center py-20">
                            <Camera className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                            <p className="text-muted-foreground">No photos in this category yet.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage !== null && (
                <div
                    className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-4 right-4 w-12 h-12 rounded-full bg-card/20 hover:bg-card/40 flex items-center justify-center text-primary-foreground transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    {currentIndex > 0 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
                            className="absolute left-4 w-12 h-12 rounded-full bg-card/20 hover:bg-card/40 flex items-center justify-center text-primary-foreground transition-colors"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                    )}

                    {currentIndex < filteredItems.length - 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); goToNext(); }}
                            className="absolute right-4 w-12 h-12 rounded-full bg-card/20 hover:bg-card/40 flex items-center justify-center text-primary-foreground transition-colors"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    )}

                    <div
                        className="max-w-4xl w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {selectedImage !== null && (
                            <Image
                                src={filteredItems.find(item => item.id === selectedImage)?.src || ''}
                                alt={filteredItems.find(item => item.id === selectedImage)?.title || ''}
                                fill
                                className="object-contain"
                            />
                        )}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                            <h3 className="text-xl font-semibold">
                                {filteredItems.find(item => item.id === selectedImage)?.title}
                            </h3>
                            <p className="text-sm opacity-80">
                                {filteredItems.find(item => item.id === selectedImage)?.category}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
