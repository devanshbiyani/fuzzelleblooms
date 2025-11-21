import { Location } from '@/lib/constants';

interface LocationHighlightsProps {
  locations: Location[];
}

export default function LocationHighlights({ locations }: LocationHighlightsProps) {
  const highlights = [
    {
      title: 'Delhi Flower Market Access',
      description: 'Direct access to the vibrant flower markets of Delhi ensures we have the freshest blooms at competitive prices.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.25A2.25 2.25 0 0 1 0 18.75V12a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v6.75M7.5 21h4.5M7.5 18.75v-6.75a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v6.75m-4.5 0H21m-7.5-3.75a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75M16.5 12V9a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75V12" /></svg>`,
    },
    {
      title: 'Cultural Expertise',
      description: 'Understanding of Indian cultural traditions and ceremonies, perfect for weddings, festivals, and special occasions.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9s-2.015-9-4.5-9-4.5 4.03-4.5 9 2.015 9 4.5 9Z" /></svg>`,
    },
    {
      title: 'Same-Day Delivery',
      description: 'Fast and reliable delivery across Delhi NCR, with special arrangements for urgent and last-minute orders.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0V6.108c0-.806.499-1.53 1.205-1.815l3.505-1.498a.75.75 0 0 1 .99.57l1.704 10.107c.148.893.908 1.545 1.805 1.445l8.709-1.02a1.5 1.5 0 0 1 1.72 1.49V18a3 3 0 0 1-3 3H6.75A1.5 1.5 0 0 1 5.25 19.5v-9a1.5 1.5 0 0 1 1.5-1.5h4.5a1.5 1.5 0 0 1 1.5 1.5v9Z" /></svg>`,
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {locations.map((location) => (
          <div key={location.id}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                Serving {location.name}
              </h2>
              <p className="text-lg text-primary-700 max-w-2xl mx-auto">
                {location.description}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="text-center bg-primary-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div
                    className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4"
                    dangerouslySetInnerHTML={{ __html: highlight.icon }}
                  />
                  <h3 className="text-xl font-semibold text-primary-900 mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-primary-700 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-primary-600 font-medium mb-4">
                What our Delhi customers say about floral services in the city
              </p>
              <p className="text-2xl font-bold text-primary-900 mb-2">"Delhi's best kept floral secret"</p>
              <p className="text-primary-700">- Local Event Planner</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
