import { EnvelopeIcon } from "@heroicons/react/24/outline";

export default function NewsletterCTA() {
  return (
    <div className="mt-16">
      <div className="bg-gray-100 rounded-3xl p-10 text-center">
        <div className="flex justify-center">
          <EnvelopeIcon className="w-12 h-12 text-primary" />
        </div>
        <h2 className="mt-3 text-3xl font-bold text-gray-800">
          Get Travel Deals Directly
        </h2>
        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
          Subscribe to our newsletter and get early access to hidden gems and
          seasonal discounts. No spam, only adventure.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <input
            type="email"
            placeholder="Your email address"
            className="w-125 px-5 py-4 rounded-xl border border-blue-300 bg-white outline-none"
          />
          <button className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-semibold">
            Subscribe Now
          </button>
        </div>
        <p className="mt-4 text-xs text-gray-400">
          By subscribing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
