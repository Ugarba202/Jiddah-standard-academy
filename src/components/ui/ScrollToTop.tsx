'use client';

import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const [isOverFooter, setIsOverFooter] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            // Show button when page is scrolled down 300px
            const scrolled = window.scrollY > 300;
            setIsVisible(scrolled);

            // Check overlap with footer
            const footer = document.getElementById('footer');
            if (footer) {
                const footerRect = footer.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                // If footer is approaching the bottom of the viewport
                // The button is roughly 32px from bottom + 48px height = 80px space.
                // Let's say if footer is within 100px of view bottom
                if (footerRect.top < windowHeight - 20) {
                    setIsOverFooter(true);
                } else {
                    setIsOverFooter(false);
                }
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        // Initial check
        toggleVisibility();

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed bottom-8 right-8 z-50 animate-fade-in">
            <Button
                onClick={scrollToTop}
                size="icon"
                className={cn(
                    "rounded-full shadow-elevated w-12 h-12 transition-all duration-300 transform hover:scale-110",
                    isOverFooter
                        ? "bg-white text-emerald-950 hover:bg-gray-100"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
                aria-label="Scroll to top"
            >
                <ChevronUp className="h-6 w-6" />
            </Button>
        </div>
    );
}
