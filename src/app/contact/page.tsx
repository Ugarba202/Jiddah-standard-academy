'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const contactInfo = [
    {
        icon: MapPin,
        title: 'Main Campus',
        details: ['Jidda Standard Academy', 'Zaria, Kaduna State', 'Nigeria'],
    },
    {
        icon: MapPin,
        title: 'Annex Campus',
        details: ['Jidda Standard Academy (Annex)', 'Zaria, Kaduna State', 'Nigeria'],
    },
    {
        icon: Phone,
        title: 'Phone Numbers',
        details: ['+234 801 234 5678', '+234 802 345 6789'],
    },
    {
        icon: Mail,
        title: 'Email Address',
        details: ['info@jiddastandard.edu.ng', 'admissions@jiddastandard.edu.ng'],
    },
    {
        icon: Clock,
        title: 'Office Hours',
        details: ['Monday - Friday: 8:00 AM - 4:00 PM', 'Saturday: 9:00 AM - 1:00 PM', 'Sunday: Closed'],
    },
];

export default function Contact() {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
            toast({
                title: 'Please fill all fields',
                description: 'All fields are required to submit the form.',
                variant: 'destructive',
            });
            return;
        }

        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', phone: '', message: '' });

        toast({
            title: 'Message Sent!',
            description: 'Thank you for contacting us. We will get back to you soon.',
        });

        // Reset success state after a delay
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <>
            {/* Hero */}
            <section className="py-20 bg-secondary/30 islamic-pattern">
                <div className="container">
                    <SectionHeader
                        subtitle="Get In Touch"
                        title="Contact Us"
                        description="Have questions or want to learn more about our programs? We'd love to hear from you."
                    />
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="card-elevated p-8 lg:p-10">
                            <h2 className="text-2xl font-bold text-foreground mb-2">Send us a Message</h2>
                            <p className="text-muted-foreground mb-8">
                                Fill out the form below and we'll get back to you as soon as possible.
                            </p>

                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
                                    <p className="text-muted-foreground">
                                        Thank you for reaching out. We'll respond shortly.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                                            Your Name
                                        </label>
                                        <Input
                                            id="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="h-12"
                                            maxLength={100}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                                            Phone Number
                                        </label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            placeholder="Enter your phone number"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="h-12"
                                            maxLength={20}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                                            Your Message
                                        </label>
                                        <Textarea
                                            id="message"
                                            placeholder="How can we help you?"
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            rows={5}
                                            maxLength={1000}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full btn-primary-gradient rounded-xl h-14"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            'Sending...'
                                        ) : (
                                            <>
                                                Send Message
                                                <Send className="ml-2 w-5 h-5" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-6">
                            {contactInfo.map((item, index) => (
                                <div
                                    key={item.title}
                                    className="card-elevated p-6 animate-fade-up"
                                    style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: 'forwards' }}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <item.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                                            {item.details.map((detail) => (
                                                <p key={detail} className="text-sm text-muted-foreground">
                                                    {detail}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="py-20 bg-secondary/30">
                <div className="container">
                    <div className="max-w-4xl mx-auto text-center mb-12">
                        <h2 className="text-3xl font-bold text-foreground mb-4">Find Us</h2>
                        <p className="text-muted-foreground">
                            Located in the historic city of Zaria, Kaduna State, Nigeria.
                        </p>
                    </div>

                    <div className="aspect-video max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border/50 overflow-hidden islamic-pattern flex items-center justify-center">
                        <div className="text-center p-8">
                            <MapPin className="w-16 h-16 text-primary/50 mx-auto mb-4" />
                            <p className="text-lg font-semibold text-foreground mb-2">
                                Jidda Standard Academy
                            </p>
                            <p className="text-muted-foreground">Zaria, Kaduna State, Nigeria</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
