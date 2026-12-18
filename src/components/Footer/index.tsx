import Image from "@/components/Common/BrandedImage";
import { SOCIAL_LINKS, WHATSAPP_PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/contact";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-brand-cream">
      <div className="mx-auto max-w-[1170px] px-4 pb-10 pt-12 sm:px-8 xl:px-0 xl:pb-15 xl:pt-22.5">
        <div className="grid grid-cols-1 gap-10 border-b border-brand-ink/10 pb-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-19">
          <div className="w-full max-w-[330px]">
            <Image
              src="/images/logo/vintage-one.png"
              alt="254Vintage Audio"
              width={552}
              height={402}
              className="mb-6 w-[120px] sm:w-[150px]"
              style={{ height: "auto" }}
            />
            <p className="mb-6 max-w-[290px] text-custom-sm text-brand-ink/70">
              A considered collection of classic hi-fi, turntables, and audio equipment for better listening.
            </p>
            <h2 className="type-subsection mb-5 text-brand-ink">Visit 254Vintage Audio</h2>
            <ul className="flex flex-col gap-3">
              <li className="text-custom-sm text-brand-ink/75">Wambugu Grove, Parklands, Nairobi</li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-custom-sm hover:text-brand-rust"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7.2 3.5h2l1.1 4-1.5 1.2c.9 2 2.6 3.7 4.6 4.6l1.2-1.5 4 1.1v2c0 1.2-.9 2.1-2.1 2.1C10.2 16.8 5.2 11.8 5.1 5.6c0-1.2.9-2.1 2.1-2.1Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {WHATSAPP_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-custom-sm hover:text-brand-rust"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7.2 3.5h2l1.1 4-1.5 1.2c.9 2 2.6 3.7 4.6 4.6l1.2-1.5 4 1.1v2c0 1.2-.9 2.1-2.1 2.1C10.2 16.8 5.2 11.8 5.1 5.6c0-1.2.9-2.1 2.1-2.1Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </li>
            </ul>

            <div className="mt-7.5 flex items-center gap-4">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-sm font-medium hover:text-brand-rust">Facebook</a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-sm font-medium hover:text-brand-rust">Instagram</a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-sm font-medium hover:text-brand-rust">TikTok</a>
            </div>
          </div>

          <div className="w-full">
            <h2 className="type-subsection mb-5 text-brand-ink">Explore</h2>
            <ul className="flex flex-col gap-3">
              <li><a className="hover:text-brand-rust" href="/shop-with-sidebar">The Collection</a></li>
              <li><a className="hover:text-brand-rust" href="/blogs/blog-grid">Listening Room</a></li>
              <li><a className="hover:text-brand-rust" href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="w-full sm:max-w-[250px] lg:justify-self-end lg:text-right">
            <h2 className="type-subsection mb-5 text-brand-ink">Our Promise</h2>
            <p className="type-supporting text-brand-ink/75">
              Carefully checked pieces, honest descriptions, and a passion for keeping great equipment in rotation.
            </p>
            <a
              className="mt-5 inline-flex border border-brand-rust px-5 py-3 font-medium text-brand-rust transition-colors hover:bg-brand-rust hover:text-white"
              href="/shop-with-sidebar"
            >
              Browse the collection
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-ink/10 bg-brand-ink py-5 text-brand-cream xl:py-7.5">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-8 xl:px-0">
          <p className="font-medium text-brand-cream/80">&copy; {year}. 254Vintage Audio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
