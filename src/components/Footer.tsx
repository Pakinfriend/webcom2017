import Container from "./Container";

const FacebookIcon = () => (
  <svg
    className="w-5 h-5 stroke-gray-400 hover:stroke-gray-600 cursor-pointer"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    className="w-5 h-5 stroke-gray-400 hover:stroke-gray-600 cursor-pointer"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwitterIcon = () => (
  <svg
    className="w-5 h-5 stroke-gray-400 hover:stroke-gray-600 cursor-pointer"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

export default function Footer() {
  return (
    <div className="border-t border-gray-200">
      <Container className="py-4">
        <div className="flex justify-between">
          <div className="max-w-87.5">
            <h2 className="text-xl font-semibold text-gray-800">T-Goda</h2>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              Making world travel accessible, affordable, and delightful for
              everyone since 2024. Your journey starts here.
            </p>
            <p className="mt-6 text-gray-400 text-sm">
              © 2024 T-Goda Booking. All rights reserved.
            </p>
            <div className="flex gap-4 mt-6">
              <FacebookIcon />
              <InstagramIcon />
              <TwitterIcon />
            </div>
          </div>

          <div className="flex gap-20">
            {/* Company */}
            <div>
              <h3 className="text-gray-700 font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="hover:text-gray-700 cursor-pointer">About Us</li>
                <li className="hover:text-gray-700 cursor-pointer">Careers</li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-gray-700 font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="hover:text-gray-700 cursor-pointer">Support</li>
                <li className="hover:text-gray-700 cursor-pointer">
                  Mobile App
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-gray-700 font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="hover:text-gray-700 cursor-pointer">
                  Privacy Policy
                </li>
                <li className="hover:text-gray-700 cursor-pointer">
                  Terms of Service
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
