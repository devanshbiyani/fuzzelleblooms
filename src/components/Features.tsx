export default function Features() {
  const features = [
    {
      title: 'Handcrafted Excellence',
      description: 'Every arrangement is meticulously crafted by skilled artisans using only the freshest, premium flowers sourced sustainably.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 1 18 18a8.967 8.967 0 0 1-6 2.292m0-14.25v14.25" /></svg>`,
    },
    {
      title: 'Personalized Service',
      description: 'We take the time to understand your vision and create custom designs that perfectly capture your unique style and occasion.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V3a.75.75 0 0 1 .75-.75A2.25 2.25 0 0 1 16.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.48-.691.886-1.221 1.123-.482.226-.968.371-1.442.46-1.693.314-3. Massive .656-4.625.645-1.137-.014-2.16-.34-2.963-.68a5.478 5.478 0 0 0 -1.544-.481c-.486-.089-.973-.234-1.456.46-.265.247-.69.266-.994.994-.21.48-.185.91-.082 1.314.196.659.631 1.107 1.137 1.306" /></svg>`,
    },
    {
      title: 'Sustainable Practices',
      description: 'Committed to eco-friendly sourcing and practices, we ensure beautiful blooms that are kind to the environment and your conscience.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>`,
    },
    {
      title: 'Local Expertise in Delhi',
      description: 'Deep knowledge of local floral preferences and traditions, coupled with international design trends for authentic regional appeal.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1 1 15 0Z" /></svg>`,
    },
  ];

  return (
    <section className="py-20 px-4 bg-primary-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Why Choose Fuzzelle Blooms?
          </h2>
          <p className="text-lg text-primary-700 max-w-2xl mx-auto">
            Experience the difference of working with passionate florists who understand the language of flowers and the art of meaningful arrangements.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div
                  className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600"
                  dangerouslySetInnerHTML={{ __html: feature.icon }}
                />
                <div>
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-primary-700 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional content for SEO - hidden but accessible */}
        <div className="sr-only">
          <h3>What Makes Our Florals Unique</h3>
          <p>Florists in Delhi specializing in handcrafted bouquets, corporate arrangements, wedding flowers, and event decorations.</p>
          <p>Best florist Delhi India for personalized flower gifts, sustainable floral design, and premium quality blooms.</p>
        </div>
      </div>
    </section>
  );
}
