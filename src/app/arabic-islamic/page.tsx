import SectionHeader from '@/components/ui/SectionHeader';
import { BookOpen, Users, Heart, Clock, Star, Moon, Book, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
    title: 'Arabic & Islamic Studies | Jidda Standard Academy',
    description: 'Our comprehensive Arabic and Islamic education program, including Quranic memorization, Islamiyyah for children and married women.',
};

const departments = [
    {
        icon: BookOpen,
        title: 'Arabic Department 1',
        subtitle: 'Quranic Memorization & Islamic Studies',
        description: 'Dedicated to the memorization (Hifz) of the Holy Quran and comprehensive Islamic education.',
        features: [
            'Structured Quranic Memorization',
            'Tajweed Rules & Application',
            'Islamic Jurisprudence (Fiqh)',
            'Hadith Studies',
        ],
        schedule: 'Full-time & Weekend options',
        audience: 'Students of all ages',
    },
    {
        icon: Users,
        title: 'Arabic Department 2',
        subtitle: 'Arabic & Islamiyyah for Children',
        description: 'A focused foundation program ensuring every child gains a strong footing in Islamic knowledge.',
        features: [
            'Quranic Arabic vocabulary',
            'Islamic manners & etiquette',
            'Stories of the Prophets',
            'Basic prayer and worship education',
        ],
        schedule: 'After school hours and weekends',
        audience: 'Children from ages 5-12',
    },
    {
        icon: Heart,
        title: 'Arabic Department 3',
        subtitle: 'Arabic & Islamiyyah for Women',
        description: 'A dedicated program for married women to learn Arabic and deepen their Islamic knowledge.',
        features: [
            'Quran reading with Tajweed',
            'Islamic family life education',
            'Women in Islam studies',
            'Practical worship guidance',
        ],
        schedule: 'Flexible morning sessions',
        audience: 'Married women and adult female learners',
    },
];

export default function ArabicIslamic() {
    return (
        <>
            <section className="py-20 bg-primary/10 islamic-pattern">
                <div className="container">
                    <SectionHeader
                        subtitle="Spiritual Growth"
                        title="Arabic & Islamic Studies"
                        description="At the core of Jidda Standard Academy is a commitment to deep, authentic Islamic knowledge and practice."
                    />
                </div>
            </section>

            {/* Departments */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {departments.map((dept, index) => (
                            <div key={dept.title} className="card-elevated flex flex-col h-full animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                                <div className="p-8 border-b border-border/50 bg-secondary/20">
                                    <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-6 shadow-soft">
                                        <dept.icon className="w-7 h-7" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{dept.title}</h3>
                                    <p className="text-sm font-medium text-primary mb-0">{dept.subtitle}</p>
                                </div>

                                <div className="p-8 flex-1 flex flex-col">
                                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                                        {dept.description}
                                    </p>

                                    <div className="space-y-4 mb-8 flex-1">
                                        {dept.features.map((feature) => (
                                            <div key={feature} className="flex items-start gap-3">
                                                <Star className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                                <span className="text-sm text-foreground/90">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-3 pt-6 border-t border-border/50">
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <Clock className="w-4 h-4 text-primary" />
                                            {dept.schedule}
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <Users className="w-4 h-4 text-primary" />
                                            {dept.audience}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Philosophy of Moral Dev */}
            <section className="py-20 bg-secondary/30">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <Moon className="w-6 h-6 text-primary" />
                                <h3 className="text-2xl font-bold">Moral & Spiritual Development</h3>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                We believe that education is incomplete without Tarbiyah (moral upbringing). Our Islamic curriculum is not just academic but practical, designed to shape the character of our students.
                            </p>

                            <ul className="space-y-4">
                                {[
                                    'Daily Congregational Prayers (Zuhr & Asr)',
                                    'Weekly Hadith & Moral circles',
                                    'Emphasis on Adab (Etiquette) with parents and teachers',
                                    'Quran Recitation Competitions'
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 bg-background p-3 rounded-lg border border-border/50 shadow-sm">
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                        <span className="font-medium text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="card-elevated p-8 bg-gradient-primary text-primary-foreground relative overflow-hidden">
                            <div className="absolute inset-0 islamic-pattern opacity-10" />
                            <div className="relative z-10 text-center">
                                <Book className="w-16 h-16 mx-auto mb-6 opacity-90" />
                                <h3 className="text-2xl font-display font-bold mb-4">"The Best of You..."</h3>
                                <p className="text-lg opacity-90 italic mb-6">
                                    "The best of you are those who learn the Quran and teach it."
                                </p>
                                <div className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium border border-white/20">
                                    Join our Hifz Program
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
