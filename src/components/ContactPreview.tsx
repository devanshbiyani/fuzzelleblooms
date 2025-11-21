import { contactDetails } from '@/lib/constants';

export default function ContactPreview() {
  const ContactIcon = (props: { d: string; label: string }) => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label={props.label}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={props.d} />
    </svg>
  );

  return (
    <section className="py-20 px-4 bg-primary-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Create Something Beautiful?
        </h2>
        <p className="text-xl mb-8 text-primary-100">
          Contact us today to discuss your floral vision. Whether it's a special gift or grand event decoration, we're here to make it unforgettable.
        </p>

        <div className="bg-white bg-opacity-10 p-8 rounded-xl backdrop-blur-sm">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col items-center">
              <div className="bg-white bg-opacity-20 p-3 rounded-full mb-3">
                <ContactIcon
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  label="Phone"
                />
              </div>
              <p className="font-semibold">{contactDetails.phone}</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white bg-opacity-20 p-3 rounded-full mb-3">
                <ContactIcon
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  label="Email"
                />
              </div>
              <p className="font-semibold">{contactDetails.email}</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white bg-opacity-20 p-3 rounded-full mb-3">
                <ContactIcon
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  label="Address"
                />
              </div>
              <p className="font-semibold text-center">{contactDetails.address}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary-900 px-8 py-3 rounded-lg font-semibold hover:bg-primary-100 transition-colors duration-300"
            >
              Get in Touch
            </a>
            <p className="text-sm text-primary-200 self-center">
              Open: {contactDetails.workingHours}
            </p>
          </div>
        </div>

        {/* SEO content */}
        <div className="sr-only">
          <h3>Contact Fuzzelle Blooms Florists Delhi India</h3>
          <p>Get in touch with leading handcrafted flower experts in Delhi. Professional floral services for weddings, events, gifts, and corporate arrangements.</p>
        </div>
      </div>
    </section>
  );
}
