import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete Account | Localite",
  description:
    "We're sorry to see you go. Please read the steps to delete your account",
};

export default function DeleteAccountPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">Delete Your Account</h1>

      <p className="mb-4">
        We&apos;re sorry to see you go! Here&apos;s how you can permanently delete your
        Localite account:
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        Steps to Delete Your Account
      </h2>
      <ol className="list-decimal list-inside mb-6">
        <li>Open the Localite app on your device</li>
        <li>
          Go to <strong>Profile → Settings</strong>
        </li>
        <li>
          Tap <strong>&ldquo;Delete Account&rdquo;</strong>
        </li>
        <li>Confirm the deletion</li>
      </ol>

      <p className="mb-4">
        Once deleted, all your data including events, messages, and profile info
        will be removed permanently and cannot be recovered.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Need Help?</h2>
      <p>
        If you have trouble deleting your account or have any concerns, please
        contact us at{" "}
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
