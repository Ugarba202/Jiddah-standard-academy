import Link from 'next/link';
import { ArrowRight, Target, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/ui/SectionHeader';

const AboutPreview = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionHeader
          subtitle="Who We Are"
          title="Welcome to Jidda Standard Academy"
          description="A premier institution dedicated to nurturing well-rounded individuals through comprehensive Arabic and Western education."
        />

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Mission */}
          <div className="card-elevated p-8 opacity-0 animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To provide quality education that combines the best of Arabic and Western curricula,
              fostering moral uprightness, academic excellence, and community responsibility in every student.
            </p>
          </div>

          {/* Vision */}
          <div className="card-elevated p-8 opacity-0 animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become a leading institution that produces graduates who excel academically,
              are grounded in Islamic values, and contribute positively to their communities and the nation.
            </p>
          </div>
        </div>

        <div className="text-center mt-12 opacity-0 animate-fade-up" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <Link href="/about">
              Read More About Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
