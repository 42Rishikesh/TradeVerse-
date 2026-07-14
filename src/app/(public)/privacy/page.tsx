export default function PrivacyPolicyPage() {
  const lastUpdated = "January 15, 2025";
  const sections = [
    {
      title: "1. Information We Collect",
      content: `We collect information you provide directly, such as your name, email address, company name, phone number, and payment information when you create an account or make a transaction. We also automatically collect usage data, device information, IP addresses, and cookies when you interact with our platform.`,
    },
    {
      title: "2. How We Use Your Information",
      content: `We use your information to provide and improve our services, process transactions, send communications, personalize your experience, ensure platform security, comply with legal obligations, and facilitate connections between buyers and suppliers. We may also use aggregated data for analytics and business intelligence.`,
    },
    {
      title: "3. Information Sharing",
      content: `We share your information with other users as necessary to facilitate trade (e.g., when you send an inquiry to a supplier). We may also share information with service providers, business partners, and as required by law. We never sell your personal information to third parties for marketing purposes.`,
    },
    {
      title: "4. Data Security",
      content: `We implement industry-standard security measures including SSL encryption, secure data centers, regular security audits, and access controls. While we strive to protect your information, no method of transmission over the Internet is 100% secure.`,
    },
    {
      title: "5. Cookies & Tracking",
      content: `We use cookies and similar tracking technologies to enhance your browsing experience, analyze usage patterns, and deliver targeted content. You can control cookie preferences through your browser settings. Essential cookies are required for the platform to function properly.`,
    },
    {
      title: "6. Your Rights",
      content: `Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. You can also opt out of marketing communications, restrict processing, and withdraw consent. Contact us at privacy@tradeverse.com to exercise your rights.`,
    },
    {
      title: "7. International Data Transfers",
      content: `As a global platform, your data may be transferred to and processed in countries outside your jurisdiction. We ensure appropriate safeguards are in place, including Standard Contractual Clauses and compliance with applicable data protection frameworks.`,
    },
    {
      title: "8. Data Retention",
      content: `We retain your personal information for as long as your account is active or as needed to provide services. We may retain certain information for longer periods as required by law or for legitimate business purposes such as fraud prevention and dispute resolution.`,
    },
    {
      title: "9. Changes to This Policy",
      content: `We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on our platform and, where appropriate, sending you an email notification. Your continued use of the platform constitutes acceptance of the updated policy.`,
    },
    {
      title: "10. Contact Us",
      content: `If you have questions about this Privacy Policy or our data practices, contact our Data Protection Officer at privacy@tradeverse.com, or write to us at TradeVerse Inc., 100 Market Street, Suite 800, San Francisco, CA 94105, USA.`,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 text-center">
        <div className="container-wide">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="text-blue-200 mt-3">Last updated: {lastUpdated}</p>
        </div>
      </div>
      <div className="container-wide py-12 max-w-4xl mx-auto">
        <div className="prose prose-sm max-w-none">
          <p className="text-muted-foreground leading-relaxed mb-8">
            TradeVerse (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our platform and use our services.
          </p>
          {sections.map((section) => (
            <div key={section.title} className="mb-8">
              <h2 className="text-lg font-bold text-foreground mb-3">{section.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
