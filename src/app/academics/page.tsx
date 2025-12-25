import SectionHeader from '@/components/ui/SectionHeader';
import { Baby, School, GraduationCap, BookMarked, Languages, BookOpen, Users, Award } from 'lucide-react';

export const metadata = {
    title: 'Academics | Jidda Standard Academy',
    description: 'Explore our academic programs including Nursery, Primary, Junior and Senior Secondary schools.',
};

// ... content ported from Academics.tsx ...
// I will reuse the content I read earlier.

const levels = [
    {
        icon: Baby,
        title: 'Nursery School',
        age: 'Ages 2-5',
        description: 'A nurturing environment where young learners begin their educational journey through play-based learning and early literacy development.',
        features: ['Montessori Approach', 'Basic Arabic & Quran', 'Social Skills Development', 'Creative Arts', 'Play-based Learning'],
    },
    {
        icon: School,
        title: 'Primary School',
        age: 'Ages 5-11',
        description: 'Foundation years focusing on core subjects and moral upbringing. We build a strong academic base alongside Islamic values.',
        features: ['English, Mathematics, Science', 'Social Studies & Civic Education', 'Arabic & Islamic Studies', 'Vocational subjects', 'Computer Studies'],
    },
    {
        icon: GraduationCap,
        title: 'Junior Secondary (JSS)',
        age: 'JSS 1-3',
        description: 'Transition phase introducing more specialized subjects and preparing students for the Senior Secondary curriculum.',
        features: ['Basic Science & Technology', 'Business Studies', 'National Values', 'Pre-Vocational Studies', 'Arabic & Islamic Studies'],
    },
    {
        icon: BookMarked,
        title: 'Senior Secondary School',
        age: 'SS 1-3',
        description: 'Advanced academic preparation with specialized streams to prepare students for higher education and professional careers.',
        features: ['Science: Physics, Chemistry, Biology', 'Arts: Literature, Government, History', 'Commercial: Economics, Accounting', 'Arabic & Islamic Studies', 'Computer Science'],
    },
];

const subjects = {
    core: ['English Language', 'Mathematics', 'Basic Science', 'Social Studies', 'Civic Education'],
    islamic: ['Quranic Studies', 'Islamic Studies (Islamiyyah)', 'Arabic Language', 'Hadith & Fiqh', 'Islamic History'],
    vocational: ['Computer Studies', 'Agricultural Science', 'Home Economics', 'Business Studies'],
};

export default function Academics() {
    return (
        <>
            <section className="py-20 bg-primary/5 islamic-pattern">
                <div className="container">
                    <SectionHeader
                        subtitle="Academic Programs"
                        title="A Journey of Lifelong Learning"
                        description="From Nursery to Senior Secondary, we provide a structured path for academic excellence and moral development."
                    />
                </div>
            </section>

            {/* Levels */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-8">
                        {levels.map((level, index) => (
                            <div key={level.title} className="card-elevated p-8 hover:border-primary/50 transition-colors animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                                <div className="flex items-start gap-6">
                                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <level.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <h3 className="text-xl font-bold">{level.title}</h3>
                                            <span className="text-xs font-semibold px-2 py-1 bg-accent/20 text-accent-foreground rounded-full border border-accent/20">
                                                {level.age}
                                            </span>
                                        </div>
                                        <p className="text-muted-foreground mb-6 leading-relaxed">
                                            {level.description}
                                        </p>
                                        <ul className="grid sm:grid-cols-2 gap-3">
                                            {level.features.map((feature) => (
                                                <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Subjects & Approach */}
            <section className="py-20 bg-secondary/30">
                <div className="container">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <BookOpen className="w-6 h-6 text-primary" />
                                Curriculum Highlights
                            </h3>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="card-elevated p-6">
                                    <h4 className="font-bold border-b border-border pb-3 mb-4 text-primary">Core Subjects</h4>
                                    <ul className="space-y-2">
                                        {subjects.core.map(s => (
                                            <li key={s} className="text-sm text-muted-foreground flex items-center gap-2">
                                                <span className="w-1 h-1 rounded-full bg-primary" />{s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="card-elevated p-6">
                                    <h4 className="font-bold border-b border-border pb-3 mb-4 text-primary">Islamic Studies</h4>
                                    <ul className="space-y-2">
                                        {subjects.islamic.map(s => (
                                            <li key={s} className="text-sm text-muted-foreground flex items-center gap-2">
                                                <span className="w-1 h-1 rounded-full bg-primary" />{s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="card-elevated p-6">
                                    <h4 className="font-bold border-b border-border pb-3 mb-4 text-primary">Vocational</h4>
                                    <ul className="space-y-2">
                                        {subjects.vocational.map(s => (
                                            <li key={s} className="text-sm text-muted-foreground flex items-center gap-2">
                                                <span className="w-1 h-1 rounded-full bg-primary" />{s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="card-elevated p-8 bg-primary text-primary-foreground border-none">
                                <Languages className="w-10 h-10 mb-4 opacity-90" />
                                <h4 className="text-xl font-bold mb-3">Languages of Instruction</h4>
                                <p className="opacity-90 mb-4">
                                    We maintain a dual-language environment to ensure proficiency in both:
                                </p>
                                <div className="flex gap-4">
                                    <span className="px-3 py-1 bg-white/10 rounded-lg text-sm font-medium border border-white/20">English</span>
                                    <span className="px-3 py-1 bg-white/10 rounded-lg text-sm font-medium border border-white/20">Arabic</span>
                                </div>
                            </div>

                            <div className="card-elevated p-8">
                                <Users className="w-10 h-10 mb-4 text-accent" />
                                <h4 className="text-xl font-bold mb-3">Teaching Approach</h4>
                                <p className="text-muted-foreground">
                                    Our qualified teachers use student-centered methods, encouraging critical thinking, participation, and practical application of knowledge.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
