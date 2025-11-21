export default function Testimonials() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Wedding Planner',
      content: 'Fuzzelle Blooms created the perfect floral arrangements for our wedding. The attention to detail and freshness of the flowers was exceptional. Highly recommend for any special occasion!',
      rating: 5,
    },
    {
      name: 'Raj Kumar',
      role: 'Corporate Executive',
      content: 'Outstanding service for our office decorations. Professional, punctual, and the arrangements lasted beautifully throughout the event.',
      rating: 5,
    },
    {
      name: 'Meera Patel',
      role: 'Event Organizer',
      content: 'As someone who has worked with many florists in Delhi, I can confidently say Fuzzelle Blooms stands out for their creativity and reliability.',
      rating: 5,
    },
  ];

  const StarIcon = () => (
    <svg className="w-5 h-5 text-secondary-500 fill-current" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary-100 to-primary-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-primary-700 max-w-2xl mx-auto">
            Don't just take our word for it - hear from the happy customers who've experienced our floral magic in Delhi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Rating stars */}
              <div className="flex mb-4">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              <blockquote className="text-primary-700 italic mb-6 leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              <div className="border-t pt-4">
                <p className="font-semibold text-primary-900">
                  {testimonial.name}
                </p>
                <p className="text-primary-600 text-sm">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional SEO content */}
        <div className="mt-12 text-center">
          <p className="text-primary-800 font-medium mb-4">
            Join hundreds of satisfied customers across Delhi who trust us with their floral needs
          </p>
          <div className="flex justify-center space-x-4 text-sm text-primary-600">
            <span>⭐ 5.0 Rating</span>
            <span>•</span>
            <span>200+ Happy Customers</span>
            <span>•</span>
            <span>Serving Delhi NCR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
