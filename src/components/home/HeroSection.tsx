import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden islamic-pattern">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-background" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

      <div className="container relative py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-fade-in">
              <span className="text-sm font-medium text-primary">Arabic & Western Education</span>
            </div>

            {/* Heading */}
            <div className="space-y-4 animate-fade-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Jidda Standard
                <span className="block text-gradient">Academy</span>
              </h1>
              <p className="text-xl md:text-2xl font-display italic text-primary">
                "Knowledge is Light"
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed animate-fade-up stagger-1">
              Nurturing young minds through the perfect blend of Arabic and Western education,
              building moral character and academic excellence for a brighter future.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-up stagger-2">
              <Button asChild size="lg" className="btn-primary-gradient rounded-xl h-14 px-8">
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl h-14 px-8 border-2">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4 animate-fade-up stagger-3">
              {[
                { icon: BookOpen, value: '6', label: 'Levels' },
                { icon: Users, value: '1000+', label: 'Students' },
                { icon: Award, value: '4+', label: 'Years' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary mb-2">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative hidden lg:block animate-fade-in stagger-2">
            <div className="relative">
              {/* Main Image Container */}
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border/50 shadow-elevated overflow-hidden relative">
                <Image
                  src="/images/logo.jpeg"
                  alt="Jidda Standard Academy"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 islamic-pattern opacity-30" />
              </div>

              {/* Floating Card */}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
