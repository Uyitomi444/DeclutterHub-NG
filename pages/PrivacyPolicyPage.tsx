import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="prose dark:prose-invert lg:prose-xl mx-auto text-primary-light dark:text-primary-dark">
          <h1 className="text-4xl font-serif font-bold">Privacy Policy</h1>
          <p className="text-lg text-secondary-light dark:text-secondary-dark">Last updated: {new Date().toLocaleDateString()}</p>

          <h2>1. Introduction</h2>
          <p>
            Welcome to DeclutterHub NG ("we," "our," or "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
          </p>

          <h2>2. Information We Collect</h2>
          <p>
            We may collect personal information that you provide to us, such as your name, email address, phone number, and payment information. We also collect information automatically when you use our services, such as your IP address and browsing history.
          </p>
          
          <h2>3. How We Use Your Information</h2>
          <p>
            We use the information we collect to:
            <ul>
              <li>Provide, operate, and maintain our services.</li>
              <li>Process your transactions and manage your orders.</li>
              <li>Improve, personalize, and expand our services.</li>
              <li>Communicate with you, including for customer service and marketing purposes.</li>
            </ul>
          </p>

          <h2>4. Sharing Your Information</h2>
          <p>
            We do not sell your personal information. We may share information with third-party service providers to perform services on our behalf, such as payment processing and data analysis.
          </p>
          
          <h2>5. Security of Your Information</h2>
          <p>
            We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that no security measures are perfect or impenetrable.
          </p>

           <h2>6. Your Data Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. You can manage your account settings from your user dashboard.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@declutterhub.ng" className="text-accent hover:underline">privacy@declutterhub.ng</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
