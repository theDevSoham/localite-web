import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Localite",
  description: "Please read the privacy policy for the user retention data"
}

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>

      <p className="mb-4">
        Localite respects your privacy and is committed to protecting your
        personal data. This privacy policy explains how we collect, use, and
        protect your information.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        1. Information We Collect
      </h2>
      <ul className="list-disc list-inside mb-4">
        <li>Name and contact details</li>
        <li>Location information</li>
        <li>Events you create or join</li>
        <li>Messages sent in event chats</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc list-inside mb-4">
        <li>To connect you with local events</li>
        <li>To communicate updates or changes</li>
        <li>To improve our app experience</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        3. Third-Party Services
      </h2>
      <p className="mb-4">
        We may use services like Cloudinary, Firebase, and Google Maps for media
        storage, authentication, and location mapping. These services have their
        own privacy policies.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Data Retention</h2>
      <p className="mb-4">
        Your data will be retained as long as your account is active. You may
        delete your account at any time.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Contact Us</h2>
      <p>
        If you have any questions or concerns about this policy, contact us at{" "}
        <a
          href="mailto:localite123@gmail.com"
          className="text-blue-600 underline"
        >
          localite123@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
