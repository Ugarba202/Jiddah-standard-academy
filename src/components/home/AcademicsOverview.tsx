import Link from 'next/link';
import { GraduationCap, BookOpen, Users, BookMarked, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/ui/SectionHeader';

const academicSections = [
  {
    icon: Users,
    title: 'Nursery & Primary',
    description: 'A nurturing environment for early learners with a solid foundation in basic education and moral values.',
    levels: ['Nursery 1-3', 'Primary 1-6'],
  },
  {
    icon: GraduationCap,
    title: 'Junior Secondary',
    description: 'Comprehensive curriculum preparing students for senior secondary education with emphasis on core subjects.',
    levels: ['JSS 1', 'JSS 2', 'JSS 3'],
  },
  {
    icon: BookMarked,
    title: 'Senior Secondary',
    description: 'Advanced academic preparation for higher education with specialized streams in Science, Arts, and Commercial.',
    levels: ['SS 1', 'SS 2', 'SS 3'],
  },
  {
    icon: BookOpen,
    title: 'Arabic & Islamic Studies',
    description: 'In-depth Arabic language and Islamic education for students, children, and adults of all backgrounds.',
    levels: ['Quranic Studies', 'Islamiyyah', 'Arabic Language'],
  },
];

const AcademicsOverview = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <SectionHeader
          subtitle="Our Programs"
          title="Academic Sections"
          description="Comprehensive educational programs designed to nurture academic excellence and moral development."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {academicSections.map((section, index) => (
            <div
              key={section.title}
              className="card-elevated p-6 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 opacity-0 animate-fade-up"
              style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: 'forwards' }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <section.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{section.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{section.description}</p>
              <div className="flex flex-wrap gap-2">
                {section.levels.map((level) => (
                  <span
                    key={level}
                    className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                  >
                    {level}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 opacity-0 animate-fade-up" style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}>
          <Button asChild size="lg" className="btn-primary-gradient rounded-xl">
            <Link href="/academics">
              View All Programs
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AcademicsOverview;
