import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="prose dark:prose-invert lg:prose-xl mx-auto text-primary-light dark:text-primary-dark">
          <h1 className="text-4xl font-serif font-bold">Terms of Service</h1>
          <p className="text-lg text-secondary-light dark:text-secondary-dark">Last updated: {new Date().toLocaleDateString()}</p>

          <h2>1. Agreement to Terms</h2>
          <p>
            By using DeclutterHub NG, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use our services.
          </p>

          <h2>2. User Accounts</h2>
          <p>
            You must be at least 18 years old to create an account. You are responsible for maintaining the confidentiality of your account and password and for all activities that occur under your account.
          </p>

          <h2>3. User Conduct</h2>
          <p>
            You agree not to use the service to post any content that is illegal, fraudulent, harassing, or otherwise objectionable. We reserve the right to remove any content and terminate accounts that violate these terms.
          </p>
          
          <h2>4. Transactions</h2>
          <p>
            DeclutterHub NG facilitates transactions between buyers and sellers but is not a party to any transaction. We use a third-party payment processor (Paystack) to handle payments. We are not responsible for any disputes between users.
          </p>
          
          <h2>5. Limitation of Liability</h2>
          <p>
            DeclutterHub NG is provided "as is" without any warranties. We are not liable for any damages or losses resulting from your use of the service.
          </p>

          <h2>6. Changes to Terms</h2>
          <p>
            We may modify these terms at any time. We will notify you of any changes by posting the new terms on this page.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at <a href="mailto:support@declutterhub.ng" className="text-accent hover:underline">support@declutterhub.ng</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
