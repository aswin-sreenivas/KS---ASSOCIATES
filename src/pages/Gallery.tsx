/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Architectural Elevations, CAD Drawings & Field Work Gallery
 */

import React, { useEffect, useMemo, useRef, useState, useId } from 'react';
import { PROJECTS, ProjectItem } from '../data/company';
import { PageRoute, ServiceCategory } from '../types/app';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import { Icon } from '../components/Icon';

import clientSiteHandoverImg from '@/src/assets/images/client_site_handover_1796557233076.jpg';
import clientSiteHandoverWebp from '@/src/assets/optimized/client_site_handover.webp';
import constructionRccImg from '@/src/assets/images/ks_construction_rcc_1793621557021.jpg';
import constructionRccWebp from '@/src/assets/optimized/ks_construction_rcc.webp';
import surveyingSiteImg from '@/src/assets/images/ks_surveying_site_1793621570744.jpg';
import surveyingSiteWebp from '@/src/assets/optimized/ks_surveying_site.webp';
import bcroadFloorPlanGfWebp from '@/src/assets/optimized/bcroad_floorplan_gf.webp';
import royalVillaFloorPlanWebp from '@/src/assets/optimized/royalvilla_floorplan.webp';

interface GalleryProps {
  onNavigate: (page: PageRoute, hashSection?: string) => void;
  onOpenProjectModal: (project: ProjectItem) => void;
  onOpenContactModal: (service?: ServiceCategory) => void;
}

type GalleryCategory = 'all' | 'elevations' | 'plans' | 'fieldwork';

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  location: string;
  caption: string;
  image: string;
  thumbnailWebp?: string;
  linkedProjectId?: string;
}

function buildGalleryItems(): GalleryItem[] {
  const items: GalleryItem[] = [];

  for (const project of PROJECTS) {
    if (!project.drawings || project.drawings.length === 0) continue;

    for (let idx = 0; idx < project.drawings.length; idx += 1) {
      const drawing = project.drawings[idx];
      const isFieldProject =
        project.id === 'govt-iti-tuneri' || project.id === 'hyderabad-road-survey';

      let category: Exclude<GalleryCategory, 'all'> = 'elevations';
      let categoryLabel = '3D Elevation';

      if (drawing.type === 'floorplan' || drawing.type === 'siteplan') {
        category = 'plans';
        categoryLabel = drawing.type === 'siteplan' ? 'Site Plan' : 'CAD Floor Plan';
      } else if (isFieldProject) {
        category = 'fieldwork';
        categoryLabel = project.category === 'survey' ? 'Survey Fieldwork' : 'Site Execution';
      }

      let thumbnailWebp: string | undefined = idx === 0 ? project.thumbnailWebp : undefined;
      if (drawing.image.includes('bcroad_floorplan_gf')) {
        thumbnailWebp = bcroadFloorPlanGfWebp;
      } else if (drawing.image.includes('royalvilla_floorplan')) {
        thumbnailWebp = royalVillaFloorPlanWebp;
      }

      items.push({
        id: `${project.id}-${idx}`,
        title: `${project.title} — ${drawing.label}`,
        category,
        categoryLabel,
        location: project.location,
        caption: drawing.caption || project.description,
        image: drawing.image,
        thumbnailWebp,
        linkedProjectId: project.id,
      });
    }
  }

  // Dedicated field photography moments
  items.push(
    {
      id: 'field-site-handover-feroke',
      title: 'On-Site CAD Drawing Review & Client Inspection',
      category: 'fieldwork',
      categoryLabel: 'Site Supervision',
      location: 'Feroke, Calicut, Kerala',
      caption:
        'Engineering review of architectural CAD floor plans and column layout markers on site with the homeowner in Feroke.',
      image: clientSiteHandoverImg,
      thumbnailWebp: clientSiteHandoverWebp,
      linkedProjectId: 'royal-villa-feroke',
    },
    {
      id: 'field-total-station-survey',
      title: 'Total Station & DGPS Control Point Survey',
      category: 'fieldwork',
      categoryLabel: 'Land Surveying',
      location: 'Kozhikode & Telangana Corridors',
      caption:
        'Precision Total Station boundary verification, contour elevation checks, and highway alignment setting-out.',
      image: surveyingSiteImg,
      thumbnailWebp: surveyingSiteWebp,
      linkedProjectId: 'hyderabad-road-survey',
    },
    {
      id: 'field-rcc-shuttering-works',
      title: 'Reinforced Concrete Framing & Shuttering Works',
      category: 'fieldwork',
      categoryLabel: 'RCC Execution',
      location: 'Tuneri, Kozhikode, Kerala',
      caption:
        'Structural columns, reinforcement steel tying, and floor beam formwork inspected against approved drawings.',
      image: constructionRccImg,
      thumbnailWebp: constructionRccWebp,
      linkedProjectId: 'govt-iti-tuneri',
    }
  );

  // Deduplicate identical drawing images while preserving order
  const seenImages = new Set<string>();
  return items.filter((item) => {
    if (seenImages.has(item.image)) return false;
    seenImages.add(item.image);
    return true;
  });
}

export const Gallery: React.FC<GalleryProps> = ({
  onNavigate,
  onOpenProjectModal,
  onOpenContactModal,
}) => {
  const allItems = useMemo(() => buildGalleryItems(), []);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const modalRef = useRef<HTMLDivElement>(null);
  const modalTitleId = useId();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [allItems, activeCategory]);

  const counts = useMemo(
    () => ({
      all: allItems.length,
      elevations: allItems.filter((i) => i.category === 'elevations').length,
      plans: allItems.filter((i) => i.category === 'plans').length,
      fieldwork: allItems.filter((i) => i.category === 'fieldwork').length,
    }),
    [allItems]
  );

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useDialogBehavior(
    Boolean(selectedItem),
    () => {
      setSelectedIndex(null);
      setZoomScale(1);
    },
    modalRef
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setZoomScale(1);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setZoomScale(1);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredItems.length]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const openItem = (index: number) => {
    setZoomScale(1);
    setSelectedIndex(index);
  };

  const handleOpenRelatedProject = (projectId?: string) => {
    if (!projectId) return;
    const matched = PROJECTS.find((p) => p.id === projectId);
    if (matched) {
      setSelectedIndex(null);
      setZoomScale(1);
      onOpenProjectModal(matched);
    }
  };

  return (
    <div className="ks-page-wrap">
      <section className="ks-page-header mb-12">
        <div className="corporate-container">
          <div className="ks-page-header__inner">
            <span className="ks-kicker ks-kicker--light">
              3D Elevations, CAD Plates &amp; Site Works
            </span>
            <h1 className="ks-page-header__title">Engineering Gallery</h1>
            <p className="ks-page-header__desc">
              Explore architectural 3D elevations, build-ready floor and site plans, and on-site construction and Total Station surveying photography.
            </p>
          </div>
        </div>
      </section>

      <div className="corporate-container space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#292B27]/10">
          <div
            role="group"
            aria-label="Filter gallery images by category"
            className="ks-tab-bar"
          >
            {[
              { id: 'all' as const, label: 'All Visuals', count: counts.all },
              { id: 'elevations' as const, label: '3D Elevations', count: counts.elevations },
              { id: 'plans' as const, label: 'CAD & Site Plans', count: counts.plans },
              { id: 'fieldwork' as const, label: 'Site & Survey', count: counts.fieldwork },
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedIndex(null);
                    setActiveCategory(tab.id);
                  }}
                  className={`ks-tab-btn ${isActive ? 'ks-tab-btn--active' : ''}`}
                >
                  {tab.label}
                  <span className="ks-tab-count">({tab.count})</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#595B53]">
            Showing <strong className="font-numeric text-[#292B27]">{filteredItems.length}</strong>{' '}
            {filteredItems.length === 1 ? 'plate' : 'plates'}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => (
            <article key={item.id} className="ks-card ks-interactive-card group">
              <div>
                <figure className="ks-card__media">
                  {failedImages[item.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-[#242918] space-y-2">
                      <Icon name="layers" className="ks-icon ks-icon--xl ks-icon--gold" />
                      <span className="text-xs text-[#DECA8D]">{item.categoryLabel}</span>
                    </div>
                  ) : (
                    <picture className="block w-full h-full">
                      {item.thumbnailWebp && <source srcSet={item.thumbnailWebp} type="image/webp" />}
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.location}`}
                        width={880}
                        height={535}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : undefined}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(item.id)}
                        className="ks-card__img"
                      />
                    </picture>
                  )}

                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center">
                    <span className="px-3.5 py-1.5 bg-[#343A24] text-[#C6A65B] rounded-[2px] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 border border-[#C6A65B]/40">
                      <Icon name="zoom-in" />
                      <span>Open Viewer</span>
                    </span>
                  </div>
                </figure>

                <div className="ks-card__body">
                  <p className="ks-card__meta">
                    <span className="ks-card__type">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.location}</span>
                  </p>
                  <h2 className="ks-card__title">{item.title}</h2>
                  <p className="ks-body-copy ks-clamp-2">{item.caption}</p>
                </div>
              </div>

              <div className="ks-card__footer">
                <span className="ks-card__note">Click to inspect full plate</span>
                <button
                  type="button"
                  onClick={() => openItem(index)}
                  className="ks-link-action ks-stretched-trigger"
                >
                  View Image
                  <Icon name="arrow-right" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Consultation Strip */}
        <section className="p-6 sm:p-8 bg-white rounded-[2px] border border-[#292B27]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <span className="ks-kicker">Custom CAD Planning &amp; Execution</span>
            <h2 className="ks-heading-md">Planning a Residential, Villa, or Commercial Site?</h2>
            <p className="ks-body-copy">
              Speak directly with our Feroke engineering office for site surveying, CAD floor plans, and turnkey civil construction.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContactModal()}
              className="ks-btn ks-btn--olive"
            >
              Discuss Your Project
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="ks-btn ks-btn--subtle"
            >
              View All Projects
              <Icon name="arrow-right" />
            </button>
          </div>
        </section>
      </div>

      {/* Interactive Gallery Lightbox */}
      {selectedItem && selectedIndex !== null && (
        <div
          onClick={() => {
            setSelectedIndex(null);
            setZoomScale(1);
          }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 flex items-center justify-center p-3 sm:p-6"
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-white rounded-[3px] border border-[#292B27]/20 shadow-2xl overflow-hidden focus:outline-none"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#343A24] text-white border-b border-[#C6A65B]/25">
              <div className="flex items-center gap-2 text-xs min-w-0">
                <Icon name="layers" className="ks-icon ks-icon--md ks-icon--gold" />
                <span className="font-semibold text-[#DECA8D] uppercase tracking-wider shrink-0">
                  {selectedItem.categoryLabel}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="font-numeric text-white/85 shrink-0">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setZoomScale(1);
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                    );
                  }}
                  className="ks-icon-btn"
                  aria-label="Previous gallery image"
                >
                  <Icon name="chevron-left" className="ks-icon ks-icon--lg" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomScale(1);
                    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
                  }}
                  className="ks-icon-btn"
                  aria-label="Next gallery image"
                >
                  <Icon name="chevron-right" className="ks-icon ks-icon--lg" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                  className="ks-icon-btn"
                  aria-label="Zoom In"
                >
                  <Icon name="zoom-in" className="ks-icon ks-icon--md" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  className="ks-icon-btn"
                  aria-label="Zoom Out"
                >
                  <Icon name="zoom-out" className="ks-icon ks-icon--md" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="ks-icon-btn"
                  aria-label="Reset Zoom"
                >
                  <Icon name="rotate-ccw" className="ks-icon ks-icon--md" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIndex(null);
                    setZoomScale(1);
                  }}
                  className="ks-icon-btn"
                  aria-label="Close gallery viewer"
                >
                  <Icon name="x" className="ks-icon ks-icon--lg" />
                </button>
              </div>
            </div>

            {/* Image Canvas */}
            <div className="bg-[#1C2014] max-h-[65vh] overflow-auto flex items-center justify-center p-3 sm:p-6">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                width={1600}
                height={972}
                referrerPolicy="no-referrer"
                className={`max-h-[58vh] w-auto object-contain origin-center transition-transform duration-150 ${
                  zoomScale === 1
                    ? 'scale-100'
                    : zoomScale === 1.5
                      ? 'scale-150'
                      : zoomScale === 2
                        ? 'scale-[2]'
                        : 'scale-[2.5]'
                }`}
              />
            </div>

            {/* Caption & Actions Footer */}
            <div className="p-5 sm:p-6 bg-[#F5F4EF] border-t border-[#292B27]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <h2 id={modalTitleId} className="text-lg sm:text-xl font-heading font-semibold text-[#292B27]">
                  {selectedItem.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#4A4D46]">{selectedItem.caption}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {selectedItem.linkedProjectId && (
                  <button
                    type="button"
                    onClick={() => handleOpenRelatedProject(selectedItem.linkedProjectId)}
                    className="ks-btn ks-btn--olive"
                  >
                    Open Project Details
                    <Icon name="arrow-right" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIndex(null);
                    setZoomScale(1);
                  }}
                  className="ks-btn ks-btn--subtle"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
