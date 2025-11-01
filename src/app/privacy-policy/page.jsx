export default function page() {
  return (
    <div className="min-h-screen bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900">
          Privacy Policy of a Leading Interior Designing Company
        </h1>

        {/* Section 1 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">Privacy Policy</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          The privacy of our visitors is one of our top priorities at DesignVista, accessible at{" "}
          <a
            href="https://www.designvista.com"
            className="text-blue-600 hover:underline"
          >
            www.designvista.com
          </a>
          . This Privacy Policy outlines what type of information we collect, how we use it, and how we keep it safe.
        </p>
        <p className="text-gray-700 mb-4 leading-relaxed">
          If you have any questions or require more information about our Privacy Policy, please feel free to contact us.
        </p>
        <p className="text-gray-700 mb-6 leading-relaxed">
          This Privacy Policy applies only to our online activities and is valid for visitors to our website regarding the
          information that they share or collect in DesignVista.
        </p>

        {/* Section 2 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Information That We Gather
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          When you fill out a contact or inquiry form, we may ask for details such as your name, email, phone number,
          and company information to provide better service.
        </p>
        <p className="text-gray-700 mb-6 leading-relaxed">
          We may also collect information that you voluntarily provide when you communicate with us directly or through
          our website forms.
        </p>

        {/* Section 3 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          How We Use Your Information
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          The information we collect is used in several ways, including:
        </p>
        <ul className="list-disc ml-6 text-gray-700 mb-6 space-y-2">
          <li>To operate, maintain, and improve our website</li>
          <li>To personalize user experience and provide better design consultation</li>
          <li>To analyze how users interact with our site</li>
          <li>To create and enhance services, features, and content</li>
          <li>To communicate directly for updates, customer support, and promotions</li>
        </ul>

        {/* Section 4 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Third-Party Privacy Policies
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          DesignVista’s Privacy Policy does not apply to other advertisers or websites. We recommend you review the
          privacy policies of these third-party ad servers for more information on their practices.
        </p>

        {/* Section 5 */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          CCPA Privacy Rights (Do Not Sell My Personal Information)
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Under the California Consumer Privacy Act (CCPA), consumers have the right to:
        </p>
        <ul className="list-disc ml-6 text-gray-700 mb-6 space-y-2">
          <li>Request that a business disclose categories of personal data collected about them</li>
          <li>Request deletion of personal data collected</li>
          <li>Opt out of the sale of their personal data</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          If you make a request, we have one month to respond. Please contact us if you wish to exercise these rights.
        </p>
      </div>
    </div>
  );
}
