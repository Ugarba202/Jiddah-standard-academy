import { Heart, BookOpen, Users, Award, Shield, Lightbulb } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import FeatureCard from '@/components/ui/FeatureCard';

const reasons = [
  {
    icon: Heart,
    title: 'Moral Upbringing',
    description: 'We prioritize character development and Islamic values, ensuring students grow into responsible and ethical individuals.',
  },
  {
    icon: BookOpen,
    title: 'Dual Curriculum',
    description: 'Our unique blend of Arabic and Western education provides students with diverse knowledge and global perspectives.',
  },
  {
    icon: Users,
    title: 'Community Focused',
    description: 'We foster a strong sense of community and encourage students to contribute positively to society.',
  },
  {
    icon: Award,
    title: 'Qualified Teachers',
    description: 'Our dedicated team of experienced educators are committed to bringing out the best in every student.',
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'We provide a secure and nurturing environment where students can learn and grow without worry.',
  },
  {
    icon: Lightbulb,
    title: 'Holistic Development',
    description: 'Beyond academics, we focus on developing critical thinking, creativity, and leadership skills.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionHeader
          subtitle="Why Choose Us"
          title="The Jidda Standard Advantage"
          description="Discover what makes our academy a trusted choice for families seeking quality education grounded in values."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {reasons.map((reason, index) => (
            <FeatureCard
              key={reason.title}
              icon={reason.icon}
              title={reason.title}
              description={reason.description}
              delay={(index + 1) * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
