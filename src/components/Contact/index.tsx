import React from "react";
import Breadcrumb from "../Common/Breadcrumb";
import { SOCIAL_LINKS, WHATSAPP_PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/contact";

const Contact = () => (
  <>
    <Breadcrumb title="Contact" pages={["contact"]} />

    <section className="overflow-hidden bg-brand-cream/40 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-[1170px] px-4 sm:px-8 xl:px-0">
        <div className="grid gap-6 xl:grid-cols-[370px_minmax(0,1fr)]">
          <aside className="border border-brand-ink/10 bg-white p-6 sm:p-8">
            <p className="type-subsection mb-6 text-brand-ink">Contact Information</p>
            <div className="flex flex-col gap-5 text-sm text-brand-ink/75">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-rust">Location</p>
                <p>Wambugu Grove, Parklands, Nairobi</p>
              </div>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-rust">WhatsApp</p>
                <p className="font-medium text-brand-ink group-hover:text-brand-rust">{WHATSAPP_PHONE_DISPLAY}</p>
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 border-t border-brand-ink/10 pt-6">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-sm font-medium hover:text-brand-rust">Facebook</a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-sm font-medium hover:text-brand-rust">Instagram</a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-sm font-medium hover:text-brand-rust">TikTok</a>
            </div>
          </aside>

          <div className="border border-brand-ink/10 bg-white p-6 sm:p-8">
            <div className="mb-5 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-brand-ink">
                First name
                <input name="firstName" className="mt-2 w-full border border-brand-ink/15 px-4 py-3 outline-none focus:border-brand-rust" />
              </label>
              <label className="block text-sm font-medium text-brand-ink">
                Phone
                <input name="phone" className="mt-2 w-full border border-brand-ink/15 px-4 py-3 outline-none focus:border-brand-rust" />
              </label>
            </div>
            <label className="mb-6 block text-sm font-medium text-brand-ink">
              Message
              <textarea name="text" rows={5} className="mt-2 w-full border border-brand-ink/15 p-4 outline-none focus:border-brand-rust" />
            </label>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
              Send via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Contact;
