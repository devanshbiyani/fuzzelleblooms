import { Metadata } from 'next';
import { services, locations, contactDetails } from '@/lib/constants';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const params: { 'service-slug': string; 'location-slug': string }[] = [];

  services.forEach(service => {
    locations.forEach(location => {
      params.push({
        'service-slug': service.slug,
        'location-slug': location.slug,
      });
    });
  });

  return params;
}

interface ServiceLocationPageProps {
  params: { 'service-slug': string; 'location-slug': string };
}

export async function generateMetadata({ params }: ServiceLocationPageProps): Promise<Metadata> {
  const service = services.find(s => s.slug === params['service-slug']);
  const location = locations.find(l => l.slug === params['location-slug']);

  if (!service || !location) {
    return {
      title: 'Service Not Found',
    };
  }

  const title = `${service.name} in ${location.name} | Fuzzelle Blooms`;
  const description = `Professional ${service.name.toLowerCase()} services in ${location.name}. Handcrafted floral arrangements for all occasions with same-day ${location.name} delivery.`;

  return {
    title,
    description,
    keywords: [...service.keywords, location.name, 'florist', 'flower delivery', 'handcrafted', 'wedding', 'events'],
  };
}

export default function ServiceLocationPage({ params }: ServiceLocationPageProps) {
  const service = services.find(s => s.slug === params['service-slug']);
  const location = locations.find(l => l.slug === params['location-slug']);

  if (!service || !location) {
    notFound();
  }

  // Different template for different services
  const getTemplateBlocks = (service: any) => {
    if (service.id === 'floral-gifts') {
      return [
        {
          type: 'hero',
          title: 'Gift Flowers That Speak Volumes',
          content: `Perfect personalized floral gifts for any occasion in ${location.name}. Our expert florists create meaningful arrangements that express your sentiments beautifully.`,
          bgColor: 'bg-rose-50',
          icon: service.iconSvg,
        },
        {
          type: 'content',
          title: 'Popular Gift Occasions',
          content: `Birthday bouquets, anniversary arrangements, congratulations flowers, thank you bouquets, get well soon arrangements, and sympathy flowers. Each designed with care and attention to cultural significance.`,
          list: ['Wedding Gifts', 'Corporate Presents', 'Holiday Flowers', 'Sympathy Arrangements', 'Graduation Bouquets', 'Mother\'s Day Specials'],
        },
        {
          type: 'feature',
          title: 'Personalization Options',
          content: `Add handwritten notes, custom color schemes, specific flower types, themed designs, corporate branding, and delivery timing preferences. Make every gift uniquely special.`,
        },
        {
          type: 'benefit',
          title: 'Why Choose Our Gift Flowers?',
          benefits: [
            'Same-day delivery across Delhi NCR',
            'Freshness guarantee for 7+ days',
            'Free delivery on orders above ₹1000',
            'Expert florist consultation',
            'Vase and care instructions included',
          ],
        },
        {
          type: 'pricing',
          title: 'Gift Flower Packages',
          packages: [
            { name: 'Deluxe Bouquet', price: '₹1500+', features: ['Premium flowers', 'Designer packaging', 'Same day delivery'] },
            { name: 'Luxury Arrangement', price: '₹2500+', features: ['Exotic flowers', 'Crystal vase', 'Personal card'] },
            { name: 'Corporate Gift', price: '₹5000+', features: ['Custom branding', 'Bulk discounts', 'Branded packaging'] },
          ],
        },
        {
          type: 'testimonial',
          quote: `"The personalized bouquet I ordered for my mother's birthday was absolutely stunning. The flowers lasted over two weeks and brought tears to her eyes. Exceptional service!"`,
          author: 'Ananya Sharma',
          role: 'Satisfied Customer - Delhi',
        },
        {
          type: 'faq',
          questions: [
            {
              q: 'How far in advance should I order gift flowers?',
              a: 'We recommend ordering at least 24 hours in advance for standard deliveries. Same-day delivery is available for most areas within Delhi NCR.',
            },
            {
              q: 'Can I include a custom message?',
              a: 'Yes! We include personalized handwritten cards with your message. Digital cards and voice messages are also available for special occasions.',
            },
            {
              q: 'Do you offer flower delivery to office addresses?',
              a: 'Absolutely! We specialize in corporate gift delivery. All office deliveries include discreet packaging and professional handling.',
            },
          ],
        },
      ];
    } else if (service.id === 'floral-places') {
      return [
        {
          type: 'hero',
          title: 'Transform Your Space with Floral Elegance',
          content: `Professional event and venue floral decorations in ${location.name}. From intimate gatherings to grand celebrations, we create stunning floral installations that captivate and delight.`,
          bgColor: 'bg-emerald-50',
          icon: service.iconSvg,
        },
        {
          type: 'content',
          title: 'Event Types We Beautifully Decorate',
          content: `Weddings, corporate events, private parties, hotel lobbies, restaurants, exhibition halls, and religious ceremonies. Each space gets a custom floral design.`,
          list: ['Wedding Venues', 'Hotel Lobbies', 'Corporate Offices', 'Event Halls', 'Churches & Temples', 'Private Residences'],
        },
        {
          type: 'feature',
          title: 'Complete Venue Transformation',
          content: `From grand entrance arches to sophisticated centerpieces, we handle everything. Our team coordinates with event planners and venues for seamless execution.`,
        },
        {
          type: 'benefit',
          title: 'Our Venue Decoration Advantages',
          benefits: [
            'On-site floral artists for installation',
            'Weather-protected arrangements',
            '24/7 maintenance during events',
            'Post-event floral cleanup',
            'Emergency backup arrangements',
          ],
        },
        {
          type: 'pricing',
          title: 'Venue Decoration Packages',
          packages: [
            { name: 'Essential Setup', price: '₹10000+', features: ['Basic arrangements', 'Standard flowers', 'Installation'] },
            { name: 'Premium Decor', price: '₹25000+', features: ['Premium florals', 'Custom designs', 'Full maintenance'] },
            { name: 'Luxury Transformation', price: '₹50000+', features: ['Exotic flowers', 'Bridal arches', 'Complete coordination'] },
          ],
        },
        {
          type: 'testimonial',
          quote: `"Fuzzelle Blooms transformed our wedding venue into a floral paradise. The attention to detail and the way they handled last-minute changes was incredible. Our guests are still talking about it!"`,
          author: 'Rajesh & Meera Kapoor',
          role: 'Happy Couple - Delhi Wedding',
        },
        {
          type: 'faq',
          questions: [
            {
              q: 'How long before the event should we book?',
              a: 'For weddings and large events, we recommend booking 4-6 weeks in advance. For smaller events, 2-3 weeks is typically sufficient.',
            },
            {
              q: 'Do you provide installation and takedown?',
              a: 'Yes! Our professional team handles complete installation and takedown. We also offer floral maintenance throughout your event.',
            },
            {
              q: 'What if something goes wrong with the flowers?',
              a: 'We provide backup arrangements and on-site florists. Our fresh flower guarantee ensures your event looks perfect from start to finish.',
            },
          ],
        },
      ];
    }
    return [];
  };

  const blocks = getTemplateBlocks(service);

  const renderBlock = (block: any, index: number) => {
    switch (block.type) {
      case 'hero':
        return (
          <section key={index} className={`${block.bgColor} py-16 px-4`}>
            <div className="max-w-4xl mx-auto text-center">
              <div
                className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-6"
                dangerouslySetInnerHTML={{ __html: block.icon }}
              />
              <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">
                {block.title}
              </h1>
              <p className="text-xl text-primary-700 mb-8 max-w-2xl mx-auto">
                {block.content}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300"
                >
                  Get Free Quote
                </a>
                <a
                  href={`tel:${contactDetails.phone}`}
                  className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors duration-300"
                >
                  Call Now: {contactDetails.phone}
                </a>
              </div>
            </div>
          </section>
        );

      case 'content':
        return (
          <section key={index} className="py-16 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary-900 mb-6 text-center">
                {block.title}
              </h2>
              <p className="text-lg text-primary-700 mb-8 text-center">
                {block.content}
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {block.list.map((item: string, i: number) => (
                  <div key={i} className="bg-primary-50 p-6 rounded-lg text-center">
                    <h3 className="font-semibold text-primary-900">{item}</h3>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'feature':
        return (
          <section key={index} className="py-16 px-4 bg-primary-50">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-primary-900 mb-6 text-center">
                {block.title}
              </h2>
              <p className="text-lg text-primary-700 leading-relaxed">
                {block.content}
              </p>
            </div>
          </section>
        );

      case 'benefit':
        return (
          <section key={index} className="py-16 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">
                {block.title}
              </h2>
              <div className="grid md:grid-cols-1 gap-4">
                {block.benefits.map((benefit: string, i: number) => (
                  <div key={i} className="flex items-center space-x-4 p-4 bg-primary-50 rounded-lg">
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                    <p className="text-primary-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'pricing':
        return (
          <section key={index} className="py-16 px-4 bg-primary-100">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">
                {block.title}
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {block.packages.map((pkg: any, i: number) => (
                  <div key={i} className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-xl font-bold text-primary-900 mb-2">{pkg.name}</h3>
                    <p className="text-2xl font-bold text-primary-600 mb-4">{pkg.price}</p>
                    <ul className="space-y-2 mb-6">
                      {pkg.features.map((feature: string, j: number) => (
                        <li key={j} className="flex items-center space-x-2">
                          <span className="text-primary-500">•</span>
                          <span className="text-primary-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300">
                      Get Quote
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'testimonial':
        return (
          <section key={index} className="py-16 px-4 bg-primary-900 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <blockquote className="text-xl italic mb-6">
                "{block.quote}"
              </blockquote>
              <p className="font-semibold">{block.author}</p>
              <p className="text-primary-200">{block.role}</p>
            </div>
          </section>
        );

      case 'faq':
        return (
          <section key={index} className="py-16 px-4 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary-900 mb-8 text-center">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {block.questions.map((item: any, i: number) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="font-semibold text-primary-900 mb-2">{item.q}</h3>
                    <p className="text-primary-700">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen">
      {blocks.map((block, index) => renderBlock(block, index))}

      {/* Footer CTA */}
      <section className="py-16 px-4 bg-primary-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Book Your {service.name} in {location.name}?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today for a free consultation and personalized quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${contactDetails.phone}`}
              className="bg-white text-primary-900 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors duration-300"
            >
              Call Now: {contactDetails.phone}
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-900 transition-colors duration-300"
            >
              Send Message
            </a>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <div className="sr-only">
        <h1>{service.name} in {location.name} - Professional Floral Services</h1>
        <p>Expert {service.name.toLowerCase()} in {location.name}. Handcrafted floral arrangements, same-day delivery, expert designers. Serving {location.name} with premium flower services.</p>
        <p>Best {service.name.toLowerCase()} {location.name} florist. Wedding flowers, event decorations, corporate arrangements, gift bouquets. Fresh flowers, expert craftsmanship, guaranteed quality.</p>
      </div>
    </main>
  );
}
