export default function page() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900">
          Terms and Conditions of Our Architecture & Design Studio
        </h1>

        {/* Section 1 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Privacy Policy
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          These terms define how we handle your information when you use our website.
          By browsing or submitting any form, you agree to our privacy policy and
          terms mentioned below. Please do not continue using our website if you do
          not agree with these terms.
        </p>

        {/* Section 2 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Data Collection and Purpose
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          We collect details such as your name, email, contact number, and location
          when you fill out inquiry or contact forms. This data helps us personalize
          our communication, improve service quality, and provide better design
          consultation experiences.
        </p>

        {/* Section 3 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Intellectual Property
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          All content, images, and design concepts displayed on this website are the
          exclusive property of our company. Copying, reproducing, or redistributing
          any material without written consent is strictly prohibited.
        </p>

        {/* Section 4 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          External Links
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          Our website may include links to external websites for reference purposes.
          We are not responsible for the accuracy, content, or practices of those
          external sites. Linking to our website requires prior written approval.
        </p>

        {/* Section 5 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Contact and Support
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          For questions regarding these terms, data handling, or any general
          inquiries, feel free to reach out to our support team.
        </p>

        {/* Contact Info */}
        <p className="text-gray-800 font-medium">
          📞 Call / WhatsApp: <span className="text-blue-700">+91 91234 56789</span>
        </p>
        <p className="text-gray-800 font-medium">
          🌐 Visit Our Website:{" "}
          <a
            href="https://www.archidreams.com"
            className="text-blue-700 hover:underline"
          >
            www.archidreams.com
          </a>
        </p>
      </div>
    </div>
  );
}
