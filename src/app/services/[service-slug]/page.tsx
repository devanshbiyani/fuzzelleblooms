import { Metadata } from 'next';
import { services } from '@/lib/constants';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return services.map((service) => ({
    'service-slug': service.slug,
  }));
}

interface ServicePageProps {
  params: { 'service-slug': string };
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = services.find(s => s.slug === params['service-slug']);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.name} | Fuzzelle Blooms Delhi`,
    description: service.description,
    keywords: [...service.keywords, 'Delhi florist', 'handcrafted flowers India'],
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find(s => s.slug === params['service-slug']);

  if (!service) {
    notFound();
  }

  const ModularBlock = ({ title, content, bgColor = 'bg-white' }: { title: string; content: string; bgColor?: string }) => (
    <div className={`${bgColor} p-8 rounded-lg shadow-md`}>
      <h3 className="text-2xl font-bold text-primary-900 mb-4">{title}</h3>
      <p className="text-primary-700 leading-relaxed">{content}</p>
    </div>
  );

  const blocks = [
    {
      title: `What Makes Our ${service.name} Special?`,
      content: `Each ${service.name.toLowerCase()} is crafted with meticulous attention to detail, combining traditional floral artistry with modern design sensibilities. We source the freshest flowers directly from Delhi's premium markets to ensure maximum longevity and vibrancy.`,
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Perfect for Any Occasion',
      content: `Whether it's a birthday, anniversary, corporate event, or wedding celebration, our ${service.name.toLowerCase()} are designed to capture the essence of your special moment. Customize colors, arrangements, and themes to perfectly match your vision.`,
      bgColor: 'bg-white',
    },
    {
      title: 'Local Delhi Expertise',
      content: 'As Delhi-based florists, we understand local preferences and cultural significance of flowers. Our designs blend traditional Indian aesthetics with contemporary styles, making them uniquely suited for Delhi NCR clientele.',
      bgColor: 'bg-primary-100',
    },
    {
      title: 'Quality Guarantee',
      content: 'We stand behind our work with a satisfaction guarantee. All arrangements come with care instructions and longevity tips. Fresh flower guarantee ensures your investment lasts as long as promised.',
      bgColor: 'bg-white',
    },
    {
      title: `Popular ${service.name} Styles`,
      content: `From minimalist contemporary designs to lush, traditional arrangements, we offer various styles including wedding arches, table centerpieces, gift baskets, and seasonal bouquets. Our portfolio showcases award-winning designs.`,
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Contact Us Today',
      content: 'Ready to discuss your floral needs? Our team of expert designers is available to consult on your specific requirements. Get a personalized quote and see how we can bring your floral vision to life.',
      bgColor: 'bg-white',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6"
            dangerouslySetInnerHTML={{ __html: service.iconSvg }}
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {service.name}
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            {service.description}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {service.keywords.map((keyword, index) => (
              <span
                key={index}
                className="bg-white bg-opacity-20 px-4 py-2 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`/services/${service.slug}/delhi-india`}
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors duration-300"
            >
              Book in Delhi
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-colors duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Modular Content Blocks */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blocks.map((block, index) => (
              <ModularBlock
                key={index}
                title={block.title}
                content={block.content}
                bgColor={block.bgColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-primary-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Create Your Perfect {service.name}?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss your vision and bring it to life with our expert floral craftsmanship.
          </p>
          <a
            href={`/services/${service.slug}/delhi-india`}
            className="bg-white text-primary-900 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors duration-300 inline-block"
          >
            Explore {service.name} in Delhi
          </a>
        </div>
      </section>

      {/* SEO Content */}
      <div className="sr-only">
        <h2>{service.name} Delhi India</h2>
        <p>Professional {service.name.toLowerCase()} services in Delhi. Handcrafted floral arrangements for gifts, events, and special occasions. Award-winning florists with fresh flower guarantee.</p>
        <p>Best florist in Delhi for {service.keywords.join(', ')}. Customized floral designs, same-day delivery, expert craftsmanship.</p>
      </div>
    </main>
  );
}
