/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Direct WhatsApp Consultation Form
 */

import React, { useEffect, useId, useMemo, useState } from 'react';
import { COMPANY_INFO } from '../data/company';
import { ServiceCategory } from '../types/app';
import { Icon } from './Icon';

interface WhatsAppDirectDeskProps {
  defaultService?: ServiceCategory | '';
  variant?: 'page' | 'modal';
}

type ServiceOption = ServiceCategory | 'General Consultation';

export const WhatsAppDirectDesk: React.FC<WhatsAppDirectDeskProps> = ({
  defaultService = '',
  variant = 'page',
}) => {
  const formId = useId();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceOption>(defaultService || 'Construction');
  const [projectStage, setProjectStage] = useState('New Project Planning');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const formattedMessage = useMemo(() => {
    const lines = [
      'Hello K S Associates,',
      '',
      fullName.trim() ? `Name: ${fullName.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Service: ${service}`,
      `Project Stage: ${projectStage}`,
      location.trim() ? `Site Location: ${location.trim()}` : 'Site Location: Feroke / Calicut',
      details.trim() ? `Project Details: ${details.trim()}` : null,
      '',
      'Please share availability for an engineering consultation / quote.',
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  }, [fullName, phone, service, projectStage, location, details]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const nameId = `${formId}-name`;
  const phoneId = `${formId}-phone`;
  const serviceId = `${formId}-service`;
  const stageId = `${formId}-stage`;
  const locationId = `${formId}-location`;
  const detailsId = `${formId}-details`;

  return (
    <form onSubmit={(e) => e.preventDefault()} className="ks-form-grid">
      <div className="ks-form-grid ks-form-grid--2">
        <div>
          <label htmlFor={nameId} className="ks-label">Full Name</label>
          <input
            id={nameId}
            name="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your name"
            className="ks-input"
          />
        </div>

        <div>
          <label htmlFor={phoneId} className="ks-label">Phone / WhatsApp Number</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={COMPANY_INFO.displayPhone}
            className="ks-input"
          />
        </div>
      </div>

      <div className="ks-form-grid ks-form-grid--2">
        <div>
          <label htmlFor={serviceId} className="ks-label">Service Required</label>
          <select
            id={serviceId}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceOption)}
            className="ks-input"
          >
            <option value="Construction">Construction &amp; RCC Works</option>
            <option value="Survey">Land &amp; Route Survey</option>
            <option value="General Consultation">Full Consultation</option>
          </select>
        </div>

        <div>
          <label htmlFor={stageId} className="ks-label">Project Stage</label>
          <select
            id={stageId}
            name="projectStage"
            value={projectStage}
            onChange={(e) => setProjectStage(e.target.value)}
            className="ks-input"
          >
            <option value="New Project Planning">New Project Planning</option>
            <option value="Site Survey Needed">Site Survey Needed</option>
            <option value="Drawings Ready">Drawings Ready</option>
            <option value="Ongoing Site">Ongoing Site</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={locationId} className="ks-label">Site Location</label>
        <input
          id={locationId}
          name="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Feroke, Kozhikode / Malappuram"
          className="ks-input"
        />
      </div>

      <div>
        <label htmlFor={detailsId} className="ks-label">Project Brief / Requirements</label>
        <textarea
          id={detailsId}
          name="details"
          rows={variant === 'modal' ? 3 : 4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Share plot extent, proposed built-up area, survey scope, or construction requirements..."
          className="ks-input resize-y"
        />
      </div>

      <div className={`flex flex-col ${variant === 'page' ? 'sm:flex-row' : ''} gap-3 pt-1`}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ks-btn ks-btn--wa"
        >
          <Icon name="whatsapp" className="ks-icon ks-icon--md" />
          Send via WhatsApp
          <Icon name="arrow-up-right" className="ks-icon ks-icon--md" />
        </a>

        <a href={`tel:${COMPANY_INFO.phone}`} className="ks-btn ks-btn--subtle">
          <Icon name="phone" className="ks-icon ks-icon--md ks-icon--accent" />
          <span>
            Call <strong className="font-numeric">{COMPANY_INFO.displayPhone}</strong>
          </span>
        </a>
      </div>
    </form>
  );
};
