export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="200" cy="200" r="50" className="text-primary-500"/>
            <circle cx="300" cy="150" r="30" className="text-accent-500"/>
            <circle cx="100" cy="250" r="40" className="text-secondary-500"/>
            {/* Add more circles for floral pattern */}
            <circle cx="350" cy="300" r="20" className="text-primary-400"/>
            <circle cx="50" cy="100" r="25" className="text-accent-400"/>
          </g>
        </svg>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-900 mb-6 leading-tight">
          Handcrafted Florals <br />
          <span className="text-accent-600">for Every Occasion</span>
        </h1>
        <p className="text-lg md:text-xl text-primary-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          Expert floral arrangements crafted with passion in Delhi. Transform your gifts, events, and spaces with our bespoke floral creations that speak from the heart.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="/services/florals-for-gifts"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            Explore Gift Flowers
          </a>
          <a
            href="/services/florals-for-places"
            className="bg-transparent border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
          >
            Venue Decorations
          </a>
        </div>
      </div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-accent-200 rounded-full opacity-70 animate-bounce" style={{ animationDelay: '0s' }}></div>
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-secondary-200 rounded-full opacity-70 animate-bounce" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-primary-200 rounded-full opacity-70 animate-bounce" style={{ animationDelay: '2s' }}></div>
    </section>
  );
}
