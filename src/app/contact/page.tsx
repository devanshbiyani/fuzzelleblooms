import { Metadata } from 'next';
import { contactDetails } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Fuzzelle Blooms - Delhi Florist',
  description: 'Get in touch with Delhi\'s premier handcrafted floral specialists. Contact us for custom arrangements, venue decorations, and floral consultations.',
  keywords: ['contact florist Delhi', 'florist Delhi India', 'flower delivery Delhi', 'wedding florist contact'],
};

export const revalidate = 3600; // ISR

export default function ContactPage() {
  const ContactIcon = ({ d, label }: { d: string; label: string }) => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label={label}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
    </svg>
  );

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Fuzzelle Blooms
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Ready to create something beautiful? Let's discuss your floral vision and bring it to life with our expert craftsmanship.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-primary-900 mb-6">
                  Get In Touch
                </h2>
                <p className="text-lg text-primary-700 mb-8">
                  We're here to help you create memorable floral experiences. Reach out to us through any of the channels below or fill out the contact form.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md border border-primary-100">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <ContactIcon
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        label="Phone"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900">Phone</h3>
                      <a
                        href={`tel:${contactDetails.phone}`}
                        className="text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        {contactDetails.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border border-primary-100">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <ContactIcon
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        label="Email"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900">Email</h3>
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        {contactDetails.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border border-primary-100">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <ContactIcon
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        label="Address"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900">Address</h3>
                      <address className="text-primary-700 not-italic">
                        {contactDetails.address}
                      </address>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border border-primary-100">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <ContactIcon
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        label="Hours"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900">Working Hours</h3>
                      <p className="text-primary-700">
                        {contactDetails.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-primary-100">
              <h2 className="text-2xl font-bold text-primary-900 mb-6">
                Send Us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-primary-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-primary-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-primary-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-primary-700 mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="floral-gifts">Handcrafted Florals for Gifts</option>
                    <option value="floral-places">Floral Decorations for Places</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Tell us about your floral needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>

                <p className="text-sm text-primary-600 text-center">
                  * Required fields. We'll respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-16 px-4 bg-primary-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-900 mb-6">
            Visit Our Showroom
          </h2>
          <p className="text-lg text-primary-700 mb-8">
            Located in the heart of Connaught Place, our showroom showcases premium floral arrangements and design inspiration.
          </p>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="aspect-video bg-primary-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ContactIcon
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    label="Location"
                  />
                </div>
                <h3 className="text-lg font-semibold text-primary-900 mb-2">
                  Connaught Place, New Delhi
                </h3>
                <p className="text-primary-700">
                  Interactive map would display here showing our location in Delhi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <div className="sr-only">
        <h2>Contact Information Fuzzelle Blooms Delhi Florist</h2>
        <p>Reach out to professional florists in Delhi for handcrafted floral arrangements. Contact details, showroom location, working hours for flower deliveries and consultations.</p>
        <p>Florist contact Delhi NCR, wedding flowers, event decorations, gift bouquets. Call us for fresh flower arrangements and personalized floral design services.</p>
      </div>
    </main>
  );
}
