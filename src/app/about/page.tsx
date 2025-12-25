import SectionHeader from '@/components/ui/SectionHeader';
import { BookOpen, Target, Eye, Heart, Award, Users, Shield, History, MapPin } from 'lucide-react';

export const metadata = {
    title: 'About Us | Jidda Standard Academy',
    description: 'Learn about Jidda Standard Academy, our mission, vision, core values, and history of excellence in Arabic and Western education.',
};

const values = [
    {
        icon: Heart,
        title: 'Islamic Morals',
        description: 'Instilling the fear of Allah and teachings of the Prophet (SAW) in daily life.',
    },
    {
        icon: Award,
        title: 'Academic Excellence',
        description: 'Pursuing the highest standards in both Arabic and Western academic curricula.',
    },
    {
        icon: Shield,
        title: 'Discipline',
        description: 'Building strong character, respect, and self-control in every student.',
    },
    {
        icon: Users,
        title: 'Community Service',
        description: 'Encouraging students to contribute positively to society and the Ummah.',
    },
];

const history = [
    {
        year: '2010',
        title: 'Establishment',
        description: 'Jidda Standard Academy was founded with a vision to bridge the gap between Islamic and Western education.',
    },
    {
        year: '2015',
        title: 'Expansion',
        description: 'Start of Secondary Section and relocation to permanent site in Zaria.',
    },
    {
        year: '2020',
        title: 'Excellence Award',
        description: 'Recognized as one of the best performing schools in Zaria for integrated education.',
    },
    {
        year: 'Present',
        title: 'Growing Legacy',
        description: 'Continuing to nurture future leaders with over 500 graduate students.',
    },
];

const logoMeanings = [
    { icon: BookOpen, title: 'The Book', description: 'Represents knowledge, specifically the Quran and academic text.' },
    { icon: Target, title: 'The Pencil', description: 'Symbolizes the tools of learning and continuous improvement.' },
    { icon: Award, title: 'The Laurel', description: 'Signifies excellence, achievement, and success.' },
];

export default function About() {
    return (
        <>
            <section className="py-20 bg-secondary/30 islamic-pattern">
                <div className="container">
                    <SectionHeader
                        subtitle="About Our School"
                        title="Nurturing Minds, Building Character"
                        description="We are dedicated to producing well-rounded individuals who are academically competent and morally upright."
                    />
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="card-elevated p-10 flex flex-col items-center text-center animate-fade-up">
                            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                                <Target className="w-10 h-10 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                To provide quality education that combines the best of Arabic and Western curricula,
                                fostering moral uprightness, academic excellence, and community responsibility in every student.
                            </p>
                        </div>

                        <div className="card-elevated p-10 flex flex-col items-center text-center animate-fade-up stagger-2">
                            <div className="w-20 h-20 rounded-2xl bg-accent/20 flex items-center justify-center mb-8">
                                <Eye className="w-10 h-10 text-accent" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                To become a leading institution that produces graduates who excel academically,
                                are grounded in Islamic values, and contribute positively to their communities and the nation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-secondary/20">
                <div className="container">
                    <SectionHeader
                        subtitle="Our Principles"
                        title="Core Values"
                        description="The pillars that guide our educational philosophy and daily interactions."
                    />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                        {values.map((value, index) => (
                            <div
                                key={value.title}
                                className="card-elevated p-6 animate-fade-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="w-14 h-14 rounded-xl bg-background border border-primary/10 flex items-center justify-center mb-4 text-primary">
                                    <value.icon className="w-7 h-7" />
                                </div>
                                <h4 className="font-bold mb-2">{value.title}</h4>
                                <p className="text-sm text-muted-foreground">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* History */}
            <section className="py-20 bg-background islamic-pattern">
                <div className="container">
                    <SectionHeader
                        subtitle="Our Journey"
                        title="History of Excellence"
                        description="From our humble beginnings to becoming a beacon of learning in Zaria."
                    />

                    <div className="max-w-3xl mx-auto mt-12 space-y-8 relative before:absolute before:inset-0 before:left-8 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
                        {history.map((item, index) => (
                            <div key={item.year} className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="absolute left-8 -translate-x-1/2 md:left-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-background z-10" />

                                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12 text-left' : 'md:pr-12 md:text-right'}`}>
                                    <span className="text-primary font-bold text-xl block mb-2">{item.year}</span>
                                    <div className="card-elevated p-6 relative">
                                        <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                                        <p className="text-muted-foreground text-sm">{item.description}</p>
                                    </div>
                                </div>
                                <div className="hidden md:block md:w-1/2" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Logo Meaning */}
            <section className="py-20 bg-primary/5">
                <div className="container">
                    <SectionHeader
                        subtitle="Our Identity"
                        title="Meaning of Our Logo"
                        description="The symbols that represent our commitment to knowledge and excellence."
                    />

                    <div className="grid md:grid-cols-3 gap-8 mt-12">
                        {logoMeanings.map((item, index) => (
                            <div key={item.title} className="text-center animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                                <div className="w-24 h-24 mx-auto rounded-full bg-background border-4 border-primary/20 flex items-center justify-center mb-6 shadow-soft">
                                    <item.icon className="w-10 h-10 text-primary" />
                                </div>
                                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                                <p className="text-muted-foreground">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
                        <div className="absolute inset-0 islamic-pattern opacity-10" />
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <MapPin className="w-12 h-12 mx-auto mb-6 opacity-80" />
                            <h2 className="text-3xl font-display font-bold mb-6">Our Location & Community</h2>
                            <p className="opacity-90 leading-relaxed mb-8">
                                Located in the historic city of Zaria, Jidda Standard Academy serves as a hub for both moral and academic learning.
                                We are deeply rooted in the community, working together with parents and local leaders to raise the next generation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
