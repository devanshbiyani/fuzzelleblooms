import { Service } from '@/lib/constants';

interface ServicesOverviewProps {
  services: Service[];
}

export default function ServicesOverview({ services }: ServicesOverviewProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Our Floral Services
          </h2>
          <p className="text-lg text-primary-700 max-w-2xl mx-auto">
            Discover our handcrafted floral creations designed to make every moment special. From personalized gifts to stunning venue transformations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-primary-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-primary-100"
            >
              <div className="mb-6">
                <div
                  className="w-16 h-16 text-primary-600 mb-4"
                  dangerouslySetInnerHTML={{ __html: service.iconSvg }}
                />
              </div>

              <h3 className="text-2xl font-bold text-primary-900 mb-4">
                {service.name}
              </h3>

              <p className="text-primary-700 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-2">
                {service.keywords.slice(0, 3).map((keyword, index) => (
                  <span
                    key={index}
                    className="inline-block bg-primary-200 text-primary-800 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              <a
                href={`/services/${service.slug}`}
                className="inline-block mt-6 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
              >
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
