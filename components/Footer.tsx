import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 mb-8">
          {/* Logo and Contact Section */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-primary mb-6">Cozy®</h2>
            <div className="space-y-2 text-sm text-secondary mb-6">
              <p>at31 Avenue George V, 75008 Paris.</p>
              <p>11H00 - 13H30 | 14H30 - 20H | Tuesday to Saturday +33</p>
              <p>(0)7 66 89 76</p>
              <p>lorem@gmail.com</p>
            </div>
            {/* Payment Methods */}
            <div className="flex items-center gap-4 mt-6">
              <div className="text-xs text-muted">Payment Methods:</div>
              <div className="flex items-center gap-3">
                <div className="text-xs font-semibold text-primary">VISA</div>
                <div className="text-xs font-semibold text-primary">MC</div>
                <div className="text-xs font-semibold text-primary">Valu</div>
                <div className="text-xs font-semibold text-primary">Sympl</div>
              </div>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="text-sm font-semibold text-primary mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/?category=real-estate"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Real Estate
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=furniture"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Furniture
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=decor"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Decor
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=bedding"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Bedding
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=outdoor"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Outdoor
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Brands Column */}
          <div>
            <h3 className="text-sm font-semibold text-primary mb-4">
              Popular Brands
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/?brand=ikea"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Ikea
                </Link>
              </li>
              <li>
                <Link
                  href="/?brand=ashley-furniture"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Ashley Furniture
                </Link>
              </li>
              <li>
                <Link
                  href="/?brand=crate-barrel"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Crate & Barrel
                </Link>
              </li>
              <li>
                <Link
                  href="/?brand=pottery-barn"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Pottery Barn
                </Link>
              </li>
              <li>
                <Link
                  href="/?brand=havertys"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Havertys
                </Link>
              </li>
              <li>
                <Link
                  href="/?brand=bassett-furniture"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Bassett Furniture
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-semibold text-primary mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-secondary hover:text-primary"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Our Community
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="text-sm text-secondary hover:text-primary"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">
                Sign up for our newsletter
              </h3>
            </div>
            <div className="flex-1 max-w-md">
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email here"
                  className="flex-1  border border-border bg-background px-4 py-2 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                />
                <button
                  type="submit"
                  className=" bg-button-primary px-6 py-2 text-button-primary-text transition-colors hover:bg-button-hover"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4">
                Social
              </h3>
              <div className="flex gap-4">
                <Link
                  href="https://instagram.com"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Instagram
                </Link>
                <Link
                  href="https://facebook.com"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Facebook
                </Link>
                <Link
                  href="https://twitter.com"
                  className="text-sm text-secondary hover:text-primary"
                >
                  Twitter
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-muted">
            <div className="flex flex-col md:flex-row gap-4">
              <span>Cairo, Egypt</span>
              <span>Local Time - 07:00 AM</span>
            </div>
            <div className="flex gap-4">
              <Link href="/terms" className="hover:text-primary">
                Terms of Service
              </Link>
              <Link href="/privacy" className="hover:text-primary">
                Privacy Policy
              </Link>
            </div>
            <div>
              <span>©2024</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
