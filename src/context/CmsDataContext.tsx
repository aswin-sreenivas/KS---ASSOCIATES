/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Firebase Auth & Public/Admin CMS Data Context
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  PROJECTS,
  CERTIFICATES_AND_AWARDS,
  SCROLL_CLIENTS_AND_AWARDS,
  ProjectItem,
  AwardCertificateItem,
} from '../data/company';
import { GalleryItem, buildBuiltInGalleryItems } from '../utils/galleryData';
import type { CmsAwardDoc, CmsGalleryDoc, CmsProjectDoc } from '../services/cmsService';

interface CmsDataContextValue {
  projects: ProjectItem[];
  awards: AwardCertificateItem[];
  scrollRecords: AwardCertificateItem[];
  galleryItems: GalleryItem[];
  cmsProjectIds: Set<string>;
  cmsAwardIds: Set<string>;
  cmsGalleryIds: Set<string>;
  cmsAwardsRaw: Map<string, CmsAwardDoc>;
  isLoadingCms: boolean;
  cmsError: string | null;
  authReady: boolean;
  user: User | null;
  isAdminUser: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshCmsData: () => Promise<void>;
}

const DEFAULT_BUILT_IN_GALLERY = buildBuiltInGalleryItems(PROJECTS);

const CmsDataContext = createContext<CmsDataContextValue>({
  projects: PROJECTS,
  awards: CERTIFICATES_AND_AWARDS,
  scrollRecords: SCROLL_CLIENTS_AND_AWARDS,
  galleryItems: DEFAULT_BUILT_IN_GALLERY,
  cmsProjectIds: new Set(),
  cmsAwardIds: new Set(),
  cmsGalleryIds: new Set(),
  cmsAwardsRaw: new Map(),
  isLoadingCms: false,
  cmsError: null,
  authReady: false,
  user: null,
  isAdminUser: false,
  authError: null,
  signInWithGoogle: async () => {},
  signOutAdmin: async () => {},
  refreshCmsData: async () => {},
});

function mapCmsProject(docData: CmsProjectDoc, baseProject?: ProjectItem): ProjectItem {
  const useCustomImage = Boolean(docData.image && docData.image !== baseProject?.image);
  return {
    id: docData.id,
    title: docData.title,
    projectType: docData.projectType,
    category: docData.category,
    status: docData.status,
    location: docData.location,
    client: {
      name: docData.clientName,
      contactPerson: baseProject?.client.contactPerson,
      sector: docData.clientSector,
      engagementScope:
        baseProject?.client.engagementScope || `${docData.projectType} · ${docData.location}`,
    },
    verified: docData.verified,
    image: docData.image,
    thumbnailWebp: useCustomImage ? undefined : baseProject?.thumbnailWebp,
    cadDrawing: baseProject?.cadDrawing,
    drawings: baseProject?.drawings || [
      {
        label: docData.category === 'survey' ? 'Survey Field View' : 'Project Elevation / Site View',
        type: 'exterior',
        image: docData.image,
        caption: docData.description,
      },
    ],
    areaDetails: baseProject?.areaDetails,
    totalArea: docData.totalArea || baseProject?.totalArea,
    availableMaterials: baseProject?.availableMaterials || [
      `${docData.projectType} Scope`,
      `Status: ${docData.status}`,
      docData.location,
    ],
    description: docData.description,
    subcontractDetails: baseProject?.subcontractDetails,
  };
}

function mapCmsAward(
  docData: CmsAwardDoc,
  baseAward?: AwardCertificateItem
): AwardCertificateItem {
  const useCustomImage = Boolean(docData.image && docData.image !== baseAward?.image);
  return {
    id: docData.id,
    category: docData.category,
    referenceCode: docData.referenceCode,
    title: docData.title,
    issuer: docData.issuer,
    issuerNote: docData.issuerNote || undefined,
    recipient: docData.recipient,
    date: docData.date,
    location: docData.location,
    domain: docData.domain,
    image: docData.image,
    thumbnailWebp: useCustomImage ? undefined : baseAward?.thumbnailWebp,
    pdfUrl: docData.pdfUrl || undefined,
    mediaFit: baseAward?.mediaFit || (docData.pdfUrl ? 'document' : 'cover'),
    imageAlt: `${docData.title} — ${docData.issuer}`,
    summary: docData.summary,
    quote: docData.quote || undefined,
    clientRole: baseAward?.clientRole,
    highlights: baseAward?.highlights || [
      `Category: ${docData.category}`,
      `Issuer: ${docData.issuer}`,
      `Location: ${docData.location}`,
    ],
    disclaimer: baseAward?.disclaimer,
  };
}

function mapCmsGallery(docData: CmsGalleryDoc, baseItem?: GalleryItem): GalleryItem {
  const useCustomImage = Boolean(docData.image && docData.image !== baseItem?.image);
  return {
    id: docData.id,
    title: docData.title,
    category: docData.category,
    categoryLabel: docData.categoryLabel,
    location: docData.location,
    caption: docData.caption,
    image: docData.image,
    thumbnailWebp: useCustomImage ? undefined : baseItem?.thumbnailWebp,
    linkedProjectId: docData.linkedProjectId || undefined,
    isCmsManaged: true,
  };
}

export const CmsDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cmsProjects, setCmsProjects] = useState<CmsProjectDoc[]>([]);
  const [cmsAwards, setCmsAwards] = useState<CmsAwardDoc[]>([]);
  const [cmsGallery, setCmsGallery] = useState<CmsGalleryDoc[]>([]);
  const [isLoadingCms, setIsLoadingCms] = useState(false);
  const [cmsError, setCmsError] = useState<string | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshCmsData = useCallback(async () => {
    if (typeof window === 'undefined') return;
    setIsLoadingCms(true);
    setCmsError(null);
    try {
      const { fetchAllCmsCollections } = await import('../services/cmsService');
      const data = await fetchAllCmsCollections();
      setCmsProjects(data.projects);
      setCmsAwards(data.awards);
      setCmsGallery(data.gallery);
    } catch (error) {
      console.warn('CMS sync skipped or unavailable:', error);
      setCmsError(error instanceof Error ? error.message : 'Unable to sync live updates.');
    } finally {
      setIsLoadingCms(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    const initFirebase = async () => {
      void refreshCmsData();
      try {
        const [{ onAuthStateChanged }, { auth }, { checkIsUserAdmin }] = await Promise.all([
          import('firebase/auth'),
          import('../lib/firebase'),
          import('../services/cmsService'),
        ]);
        if (cancelled) return;
        unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
          if (cancelled) return;
          setUser(nextUser);
          if (nextUser) {
            const verifiedAdmin = await checkIsUserAdmin(
              nextUser.uid,
              nextUser.email,
              nextUser.emailVerified
            );
            if (!cancelled) setIsAdminUser(verifiedAdmin);
          } else {
            setIsAdminUser(false);
          }
          if (!cancelled) setAuthReady(true);
        });
      } catch (error) {
        console.warn('Auth listener unavailable:', error);
        if (!cancelled) setAuthReady(true);
      }
    };

    const isAdminPath = window.location.pathname.includes('/admin') || window.location.hash.includes('admin');
    const timer = window.setTimeout(() => {
      void initFirebase();
    }, isAdminPath ? 0 : 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (unsubscribe) unsubscribe();
    };
  }, [refreshCmsData]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      const [{ signInWithPopup }, { auth, googleProvider }, { checkIsUserAdmin }] =
        await Promise.all([
          import('firebase/auth'),
          import('../lib/firebase'),
          import('../services/cmsService'),
        ]);
      const result = await signInWithPopup(auth, googleProvider);
      const signedIn = result.user;
      const verifiedAdmin = await checkIsUserAdmin(
        signedIn.uid,
        signedIn.email,
        signedIn.emailVerified
      );
      setIsAdminUser(verifiedAdmin);
      if (!verifiedAdmin) {
        setAuthError(
          `Signed in as ${signedIn.email || 'unknown account'}, which does not have administrator permissions for K S Associates.`
        );
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Sign-in could not be completed. Please try again.';
      setAuthError(message);
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    const [{ signOut }, { auth }] = await Promise.all([
      import('firebase/auth'),
      import('../lib/firebase'),
    ]);
    await signOut(auth);
    setIsAdminUser(false);
  }, []);

  const cmsProjectIds = useMemo(() => new Set(cmsProjects.map((p) => p.id)), [cmsProjects]);
  const cmsAwardIds = useMemo(() => new Set(cmsAwards.map((a) => a.id)), [cmsAwards]);
  const cmsGalleryIds = useMemo(() => new Set(cmsGallery.map((g) => g.id)), [cmsGallery]);
  const cmsAwardsRaw = useMemo(
    () => new Map(cmsAwards.map((a) => [a.id, a])),
    [cmsAwards]
  );

  const projects = useMemo<ProjectItem[]>(() => {
    if (cmsProjects.length === 0) return PROJECTS;
    const byId = new Map(cmsProjects.map((p) => [p.id, p]));
    const builtInIds = new Set(PROJECTS.map((p) => p.id));

    const mergedBuiltIn = PROJECTS.map((base) => {
      const override = byId.get(base.id);
      return override ? mapCmsProject(override, base) : base;
    });

    const addedCustom = cmsProjects
      .filter((p) => !builtInIds.has(p.id))
      .map((p) => mapCmsProject(p));

    return [...addedCustom, ...mergedBuiltIn];
  }, [cmsProjects]);

  const awards = useMemo<AwardCertificateItem[]>(() => {
    if (cmsAwards.length === 0) return CERTIFICATES_AND_AWARDS;
    const byId = new Map(cmsAwards.map((a) => [a.id, a]));
    const builtInIds = new Set(CERTIFICATES_AND_AWARDS.map((a) => a.id));

    const mergedBuiltIn = CERTIFICATES_AND_AWARDS.map((base) => {
      const override = byId.get(base.id);
      return override ? mapCmsAward(override, base) : base;
    });

    const addedCustom = cmsAwards
      .filter((a) => !builtInIds.has(a.id))
      .map((a) => mapCmsAward(a));

    return [...addedCustom, ...mergedBuiltIn];
  }, [cmsAwards]);

  const scrollRecords = useMemo<AwardCertificateItem[]>(() => {
    const featuredCustom = cmsAwards
      .filter((a) => a.showInScroll && !SCROLL_CLIENTS_AND_AWARDS.some((s) => s.id === a.id))
      .map((a) => mapCmsAward(a));

    const byId = new Map(cmsAwards.map((a) => [a.id, a]));
    const updatedBase = SCROLL_CLIENTS_AND_AWARDS.map((base) => {
      const override = byId.get(base.id);
      return override ? mapCmsAward(override, base) : base;
    });

    return [...featuredCustom, ...updatedBase];
  }, [cmsAwards]);

  const galleryItems = useMemo<GalleryItem[]>(() => {
    const baseItems = buildBuiltInGalleryItems(projects);
    if (cmsGallery.length === 0) return baseItems;
    const byId = new Map(cmsGallery.map((g) => [g.id, g]));
    const baseIds = new Set(baseItems.map((b) => b.id));

    const mergedBase = baseItems.map((base) => {
      const override = byId.get(base.id);
      return override ? mapCmsGallery(override, base) : base;
    });

    const addedCustom = cmsGallery
      .filter((g) => !baseIds.has(g.id))
      .map((g) => mapCmsGallery(g));

    return [...addedCustom, ...mergedBase];
  }, [projects, cmsGallery]);

  const value = useMemo<CmsDataContextValue>(
    () => ({
      projects,
      awards,
      scrollRecords,
      galleryItems,
      cmsProjectIds,
      cmsAwardIds,
      cmsGalleryIds,
      cmsAwardsRaw,
      isLoadingCms,
      cmsError,
      authReady,
      user,
      isAdminUser,
      authError,
      signInWithGoogle,
      signOutAdmin,
      refreshCmsData,
    }),
    [
      projects,
      awards,
      scrollRecords,
      galleryItems,
      cmsProjectIds,
      cmsAwardIds,
      cmsGalleryIds,
      cmsAwardsRaw,
      isLoadingCms,
      cmsError,
      authReady,
      user,
      isAdminUser,
      authError,
      signInWithGoogle,
      signOutAdmin,
      refreshCmsData,
    ]
  );

  return <CmsDataContext.Provider value={value}>{children}</CmsDataContext.Provider>;
};

export function useCmsData(): CmsDataContextValue {
  return useContext(CmsDataContext);
}
