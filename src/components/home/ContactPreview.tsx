import Link from 'next/link';
import { MapPin, Phone, Mail, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ContactPreview = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-block text-sm font-semibold uppercase tracking-wider mb-3 opacity-80">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Contact Us Today
              </h2>
              <p className="text-lg opacity-80 leading-relaxed">
                Have questions about our programs or want to learn more about Jidda Standard Academy?
                We'd love to hear from you. Reach out to us through any of the following channels.
              </p>
            </div>

            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Contact Cards */}
          {/* <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: MapPin,
                title: 'Visit Us',
                details: ['Zaria, Kaduna State', 'Nigeria'],
              },
              {
                icon: Phone,
                title: 'Call Us',
                details: ['+234 801 234 5678', '+234 802 345 6789'],
              },
              {
                icon: Mail,
                title: 'Email Us',
                details: ['info@jiddastandard.edu.ng', 'admissions@jiddastandard.edu.ng'],
              },
              {
                icon: Clock,
                title: 'Office Hours',
                details: ['Mon - Fri: 8:00 AM - 4:00 PM', 'Sat: 9:00 AM - 1:00 PM'],
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-primary-foreground/10 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                {item.details.map((detail) => (
                  <p key={detail} className="text-sm opacity-80">{detail}</p>
                ))}
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;
