import PrivacyHeader from "../components/PrivacyHeader";
import PrivacySection from "../components/PrivacySection";
import PrivacyFooter from "../components/PrivacyFooter";
import TableOfContents from "../components/TableOfContent"

const Index = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <PrivacyHeader />

            <main className="flex-1">
                <div className="container mx-auto px-4 py-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Page Title */}
                        <div className="mb-8">
                            <h1 className="text-4xl font-bold mb-2 text-heading">Privacy Policy</h1>
                        </div>

                        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
                            {/* Table of Contents - Sidebar */}
                            <aside className="hidden lg:block">
                                <TableOfContents />
                            </aside>

                            {/* Main Content */}
                            <div className="space-y-6">
                                <PrivacySection id="introduction" title="Introduction">
                                    <p className="mb-4">
                                        Welcome to Aladdin Deals. We respect your privacy and are committed to protecting your personal data.
                                        This privacy policy explains how we collect, use, and safeguard your information when you interact
                                        with our social media platforms.
                                    </p>
                                    <p>
                                        Aladdin Deals finds the best product deals from popular e-commerce platforms including Amazon and
                                        Flipkart, and shares them on our social media channels like Facebook, Instagram, and Twitter. We do
                                        not operate any application. We are committed to maintaining the highest standards of transparency
                                        and security, and we do not promote any scams or content that could harm users.
                                    </p>
                                </PrivacySection>

                                <PrivacySection id="information-collection" title="Information We Collect">
                                    <h3 className="text-xl font-semibold mb-3 text-heading">Information You Provide</h3>
                                    <ul className="list-disc pl-6 mb-4 space-y-2">
                                        <li>Email address when you subscribe to our newsletter or notifications</li>
                                        <li>Social media interactions (likes, comments, shares on our posts)</li>
                                        <li>Product preferences and feedback you provide</li>
                                        <li>Communication preferences</li>
                                    </ul>

                                    <h3 className="text-xl font-semibold mb-3 text-heading">Automatically Collected Information</h3>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Device information when you visit our website (browser type, operating system)</li>
                                        <li>Usage data (pages visited on our website)</li>
                                        <li>IP address and general location data</li>
                                        <li>Social media engagement metrics (post views, interactions)</li>
                                    </ul>
                                </PrivacySection>

                                <PrivacySection id="how-we-use" title="How We Use Your Information">
                                    <p className="mb-4">We use the collected information for the following purposes:</p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li><strong>Deal Curation:</strong> To find and share the best product deals from Amazon, Flipkart, and other e-commerce platforms</li>
                                        <li><strong>Social Media Posts:</strong> To post curated deals on our social media platforms (Facebook, Instagram, Twitter)</li>
                                        <li><strong>Content Improvement:</strong> To understand which types of deals our audience prefers</li>
                                        <li><strong>Communication:</strong> To send you notifications about exceptional deals if you've subscribed</li>
                                        <li><strong>Analytics:</strong> To improve our content quality and understand engagement</li>
                                        <li><strong>Security:</strong> To ensure all shared deals are legitimate and protect against scams</li>
                                    </ul>
                                </PrivacySection>

                                <PrivacySection id="data-sharing" title="Data Sharing and Third Parties">
                                    <h3 className="text-xl font-semibold mb-3 text-heading">E-Commerce Platforms</h3>
                                    <p className="mb-4">
                                        We access product information from Amazon and Flipkart through their official APIs. We do not share
                                        your personal information with these platforms beyond what is necessary for finding deals.
                                    </p>

                                    <h3 className="text-xl font-semibold mb-3 text-heading">Social Media Platforms</h3>
                                    <p className="mb-4">
                                        We maintain our own social media accounts on Facebook, Instagram, and Twitter where we post deals.
                                        When you interact with our posts (likes, comments, shares), those interactions are governed by the
                                        respective social media platform's privacy policies. We do not post on your behalf or access your
                                        personal social media accounts.
                                    </p>

                                    <h3 className="text-xl font-semibold mb-3 text-heading">We Do NOT</h3>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Sell your personal information to third parties</li>
                                        <li>Share your data with marketers without your consent</li>
                                        <li>Promote scams or harmful content</li>
                                        <li>Use your data for purposes beyond what's stated in this policy</li>
                                    </ul>
                                </PrivacySection>

                                <PrivacySection id="user-rights" title="Your Rights">
                                    <p className="mb-4">You have the following rights regarding your personal data:</p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li><strong>Access:</strong> Request a copy of your personal data</li>
                                        <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                                        <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
                                        <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications</li>
                                        <li><strong>Data Portability:</strong> Receive your data in a structured format</li>
                                        <li><strong>Revoke Consent:</strong> Disconnect social media accounts at any time</li>
                                    </ul>
                                    <p className="mt-4">
                                        To exercise any of these rights, please reach out to us through our social media channels.
                                    </p>
                                </PrivacySection>

                                <PrivacySection id="security" title="Data Security">
                                    <p className="mb-4">
                                        We implement industry-standard security measures to protect your personal information:
                                    </p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Encryption of data in transit and at rest</li>
                                        <li>Regular security audits and vulnerability assessments</li>
                                        <li>Strict access controls and authentication measures</li>
                                        <li>Secure API integrations with e-commerce and social media platforms</li>
                                        <li>Regular backups and disaster recovery procedures</li>
                                    </ul>
                                    <p className="mt-4">
                                        While we strive to protect your data, no method of transmission over the internet is 100% secure.
                                        We encourage you to use strong passwords and enable two-factor authentication where available.
                                    </p>
                                </PrivacySection>

                                <PrivacySection id="children" title="Children's Privacy">
                                    <p>
                                        Aladdin Deals is not intended for users under the age of 13. We do not knowingly collect personal
                                        information from children. If you believe we have inadvertently collected information from a child,
                                        please contact us immediately, and we will take steps to delete such information.
                                    </p>
                                </PrivacySection>

                                <PrivacySection id="changes" title="Changes to Privacy Policy">
                                    <p className="mb-4">
                                        We may update this privacy policy from time to time to reflect changes in our practices or legal
                                        requirements. We will notify you of any material changes by:
                                    </p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Posting the updated policy on our website</li>
                                        <li>Updating the "Last Updated" date at the top of this policy</li>
                                        <li>Sending an email notification for significant changes</li>
                                    </ul>
                                    <p className="mt-4">
                                        We encourage you to review this policy periodically to stay informed about how we protect your data.
                                    </p>
                                </PrivacySection>

                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <PrivacyFooter />
        </div>
    );
};

export default Index;
