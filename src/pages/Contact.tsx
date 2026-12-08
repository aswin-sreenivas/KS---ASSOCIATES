/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Contact & Consultation Desk
 */

import React from 'react';
import { COMPANY_INFO } from '../data/company';
import { WhatsAppDirectDesk } from '../components/WhatsAppDirectDesk';
import { Icon } from '../components/Icon';

export const Contact: React.FC = () => {
  const mapEmbedUrl = `https://www.google.com/maps?q=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}&z=17&hl=en&output=embed`;

  return (
    <div className="ks-page-wrap">
      <section className="ks-page-header">
        <div className="corporate-container">
          <div className="ks-page-header__inner">
            <span className="ks-kicker ks-kicker--light">Engineering Consultation &amp; Desk</span>
            <h1 className="ks-page-header__title">Contact Us</h1>
            <p className="ks-page-header__desc">
              Reach our engineering office in Feroke, Calicut to discuss building construction works or precision land surveying.
            </p>
          </div>
        </div>
      </section>

      <div className="corporate-container ks-stack">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="ks-kicker">Official Registered Office</span>
              <h2 className="font-fancy-entry font-bold text-xl sm:text-2xl leading-tight text-[#343A24] mt-1">{COMPANY_INFO.fullName}</h2>
              <p className="ks-kicker ks-kicker--compact mt-1">{COMPANY_INFO.tagline}</p>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="w-9 h-9 rounded-[2px] bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <Icon name="message-square" className="ks-icon ks-icon--md" />
                </div>
                <div>
                  <span className="ks-card__note uppercase">WhatsApp (Official Desk)</span>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      COMPANY_INFO.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center text-base font-numeric font-bold text-[#292B27] hover:text-[#15803D]"
                  >
                    {COMPANY_INFO.displayWhatsApp}
                  </a>
                  <p className="text-xs text-[#595B53]">
                    Instant messaging for drawings, site surveys, and quotes.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="ks-index-badge">
                  <Icon name="mail" className="ks-icon ks-icon--md" />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <span className="ks-card__note uppercase">Official Email</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="min-h-[44px] flex items-center text-sm font-semibold text-[#292B27] hover:text-[#7D6326] break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <p className="text-xs text-[#595B53]">
                    Send tender documents, architectural CAD files, and enquiries.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="ks-index-badge">
                  <Icon name="map-pin" className="ks-icon ks-icon--md" />
                </div>
                <div>
                  <span className="ks-card__note uppercase">Office Location</span>
                  <address className="not-italic text-sm text-[#292B27] leading-relaxed font-medium mt-1">
                    {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.landmark}
                    <br />
                    {COMPANY_INFO.address.postOffice}, {COMPANY_INFO.address.city} – {COMPANY_INFO.address.pincode}
                    <br />
                    <span className="text-[#595B53] font-normal">
                      {COMPANY_INFO.address.state}, {COMPANY_INFO.address.country}
                    </span>
                  </address>
                </div>
              </div>

              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="ks-index-badge">
                  <Icon name="file-text" className="ks-icon ks-icon--md" />
                </div>
                <div>
                  <span className="ks-card__note uppercase">Tax Registration</span>
                  <p className="text-sm font-numeric font-bold text-[#292B27] mt-1">
                    GSTIN: {COMPANY_INFO.gstin}
                  </p>
                  <p className="text-xs text-[#595B53] mt-0.5">
                    Official Goods &amp; Services Tax identification number.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-[2px] border border-[#292B27]/12 space-y-6">
            <div>
              <span className="ks-kicker">Direct WhatsApp Consultation</span>
              <h2 className="ks-heading-lg mt-1">Send Project Enquiry via WhatsApp</h2>
              <p className="text-xs sm:text-sm text-[#595B53] mt-1">
                Fill in your project details below to prepare a structured engineering brief and connect directly with our team on WhatsApp.
              </p>
            </div>

            <WhatsAppDirectDesk variant="page" />
          </div>
        </div>

        <section className="bg-white rounded-[2px] overflow-hidden border border-[#292B27]/10 space-y-4 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#292B27]/8">
            <div>
              <h2 className="ks-heading-md">Office Location Map</h2>
              <p className="text-xs text-[#595B53]">
                {COMPANY_INFO.address.landmark}, Feroke, Calicut, {COMPANY_INFO.address.state} – {COMPANY_INFO.address.pincode}
              </p>
            </div>
            <a
              href={COMPANY_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ks-link-action ks-link-action--gold"
            >
              Open in Google Maps
              <Icon name="external-link" />
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-[2px] overflow-hidden bg-black/5 relative">
            <iframe
              title="K S Associates Office Location Map"
              src={mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
