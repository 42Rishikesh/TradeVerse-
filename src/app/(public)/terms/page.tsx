export default function TermsPage() {
  const lastUpdated = "January 15, 2025";
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing or using TradeVerse, you agree to be bound by these Terms of Service. If you do not agree, you may not use our platform. These terms apply to all users including buyers, suppliers, and visitors.",
    },
    {
      title: "2. Account Registration",
      content: "You must provide accurate, complete, and current information when creating an account. You are responsible for maintaining the confidentiality of your credentials and for all activities under your account. You must be at least 18 years old and have the authority to bind your business entity.",
    },
    {
      title: "3. Platform Usage",
      content: "TradeVerse provides a platform for B2B trade connections. We do not manufacture, store, or ship products. All transactions are between buyers and suppliers. We are not a party to any transaction unless explicitly stated through our Trade Assurance program.",
    },
    {
      title: "4. Supplier Obligations",
      content: "Suppliers must provide accurate product listings, maintain valid business licenses, respond to inquiries promptly, fulfill orders as agreed, and comply with all applicable laws and regulations. Misrepresentation of products or services may result in account suspension.",
    },
    {
      title: "5. Buyer Obligations",
      content: "Buyers must use the platform in good faith, provide accurate contact information, honor accepted quotations, make payments as agreed, and not engage in fraudulent or abusive behavior toward suppliers.",
    },
    {
      title: "6. Intellectual Property",
      content: "All content on TradeVerse, including logos, designs, text, and software, is our property or that of our licensors. Users retain ownership of content they post but grant us a non-exclusive license to display and distribute it on the platform.",
    },
    {
      title: "7. Trade Assurance",
      content: "Our Trade Assurance program provides additional protection for qualifying transactions. Coverage terms, limits, and conditions are detailed in the Trade Assurance Agreement. Not all transactions are eligible for Trade Assurance.",
    },
    {
      title: "8. Prohibited Activities",
      content: "Users may not post illegal products, engage in fraud, spam other users, scrape data, circumvent security measures, post false information, or use the platform for any purpose other than legitimate B2B trade activities.",
    },
    {
      title: "9. Limitation of Liability",
      content: "TradeVerse provides the platform \"as is\" and makes no warranties regarding the quality, safety, or legality of products listed. We are not liable for any disputes between buyers and suppliers, except as covered under Trade Assurance.",
    },
    {
      title: "10. Dispute Resolution",
      content: "Any disputes arising from these terms shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. The arbitration shall take place in San Francisco, California.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 text-center">
        <div className="container-wide">
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="text-blue-200 mt-3">Last updated: {lastUpdated}</p>
        </div>
      </div>
      <div className="container-wide py-12 max-w-4xl mx-auto">
        <div className="prose prose-sm max-w-none">
          <p className="text-muted-foreground leading-relaxed mb-8">
            Welcome to TradeVerse. These Terms of Service (&quot;Terms&quot;) govern your use of our B2B marketplace platform and all associated services.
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
