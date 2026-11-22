import { PageRoute } from '../types';
import { PROJECTS, FIELD_NOTES, LAB_EXPERIMENTS } from '../data/content';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  ogImage?: string;
  ogImageAlt?: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  author?: string;
}

const BASE_URL = 'https://eddiprince.com';
const DEFAULT_AUTHOR = 'EddiPRINCE';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og/og-default.jpg`;

export function getRouteSeo(page: PageRoute, itemId?: string): RouteSeoMeta {
  switch (page) {
    case 'home':
      return {
        title: 'EddiPRINCE — Tatashi Market & Founder Headquarters',
        description: 'Founder headquarters of David Innocent (EddiPRINCE), featuring Tatashi Market: inventory, POS credit ledger, and verified cross-border trade infrastructure.',
        canonical: `${BASE_URL}/`,
        ogTitle: 'EddiPRINCE — Tatashi Market & Founder Headquarters',
        ogDescription: 'Founder headquarters of David Innocent (EddiPRINCE), featuring Tatashi Market: inventory, POS credit ledger, and verified cross-border trade infrastructure.',
        ogUrl: `${BASE_URL}/`,
        ogImage: `${BASE_URL}/og/og-home.jpg`,
        ogImageAlt: 'EddiPRINCE — Tatashi Market & Founder Headquarters',
        twitterTitle: 'EddiPRINCE — Tatashi Market & Founder Headquarters',
        twitterDescription: 'Founder headquarters of David Innocent (EddiPRINCE), featuring Tatashi Market.',
        twitterImage: `${BASE_URL}/og/og-home.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'tatashi':
      return {
        title: 'Tatashi Market — Product Overview | EddiPRINCE',
        description: 'Connected inventory, POS & credit ledger, and verified cross-border commerce infrastructure for independent merchants.',
        canonical: `${BASE_URL}/tatashi`,
        ogTitle: 'Tatashi Market — Product Overview | EddiPRINCE',
        ogDescription: 'Connected inventory, POS & credit ledger, and verified cross-border commerce infrastructure for independent merchants.',
        ogUrl: `${BASE_URL}/tatashi`,
        ogImage: `${BASE_URL}/og/og-project-tatashi-market.jpg`,
        ogImageAlt: 'Tatashi Market — Product Overview',
        twitterTitle: 'Tatashi Market — Product Overview | EddiPRINCE',
        twitterDescription: 'Connected inventory, POS & credit ledger, and verified cross-border commerce infrastructure.',
        twitterImage: `${BASE_URL}/og/og-project-tatashi-market.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'pricing':
      return {
        title: 'Pricing — Tatashi Market | EddiPRINCE',
        description: 'Transparent pre-launch pricing hypotheses for Tatashi Market: Starter (₦4,900/mo), Growth (₦9,900/mo), and Business (₦19,900/mo).',
        canonical: `${BASE_URL}/pricing`,
        ogTitle: 'Pricing — Tatashi Market | EddiPRINCE',
        ogDescription: 'Starter (₦4,900/mo), Growth (₦9,900/mo), and Business (₦19,900/mo) plans plus optional ₦2,000 early-access invoice credit.',
        ogUrl: `${BASE_URL}/pricing`,
        ogImage: `${BASE_URL}/og/og-project-tatashi-market.jpg`,
        ogImageAlt: 'Tatashi Market Pricing Plans',
        twitterTitle: 'Pricing — Tatashi Market | EddiPRINCE',
        twitterDescription: 'Starter (₦4,900/mo), Growth (₦9,900/mo), and Business (₦19,900/mo).',
        twitterImage: `${BASE_URL}/og/og-project-tatashi-market.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'early-access':
      return {
        title: 'Early Access Reservation — Tatashi Market | EddiPRINCE',
        description: 'Register for Tatashi Market early access free or reserve priority launch onboarding with a ₦2,000 deposit credited toward your first invoice.',
        canonical: `${BASE_URL}/early-access`,
        ogTitle: 'Early Access — Tatashi Market | EddiPRINCE',
        ogDescription: 'Join the Tatashi Market waitlist or reserve priority onboarding with a ₦2,000 first-invoice credit.',
        ogUrl: `${BASE_URL}/early-access`,
        ogImage: `${BASE_URL}/og/og-project-tatashi-market.jpg`,
        ogImageAlt: 'Tatashi Market Early Access',
        twitterTitle: 'Early Access — Tatashi Market | EddiPRINCE',
        twitterDescription: 'Register free or reserve priority onboarding with a ₦2,000 first-invoice credit.',
        twitterImage: `${BASE_URL}/og/og-project-tatashi-market.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'success':
      return {
        title: 'Confirmation — Tatashi Market | EddiPRINCE',
        description: 'Verified registration and reservation confirmation for Tatashi Market.',
        canonical: `${BASE_URL}/success`,
        ogTitle: 'Confirmation — Tatashi Market | EddiPRINCE',
        ogDescription: 'Verified registration and reservation confirmation for Tatashi Market.',
        ogUrl: `${BASE_URL}/success`,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: 'Tatashi Market Confirmation',
        twitterTitle: 'Confirmation — Tatashi Market | EddiPRINCE',
        twitterDescription: 'Verified registration and reservation confirmation.',
        twitterImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary',
        author: DEFAULT_AUTHOR,
      };

    case 'admin':
      return {
        title: 'Commercial Analytics — EddiPRINCE',
        description: 'Protected commercial validation analytics dashboard.',
        canonical: `${BASE_URL}/admin`,
        ogTitle: 'Commercial Analytics — EddiPRINCE',
        ogDescription: 'Protected commercial validation analytics dashboard.',
        ogUrl: `${BASE_URL}/admin`,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: 'Commercial Analytics',
        twitterTitle: 'Commercial Analytics — EddiPRINCE',
        twitterDescription: 'Protected commercial validation analytics dashboard.',
        twitterImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary',
        author: DEFAULT_AUTHOR,
      };

    case 'about':
      return {
        title: 'About EddiPRINCE — Creator, Builder & Founder-in-Progress',
        description: "Foundations, operating principles, and the anti-prestige philosophy behind EddiPRINCE's journey building software from the zero state.",
        canonical: `${BASE_URL}/about`,
        ogTitle: 'About EddiPRINCE — Creator, Builder & Founder-in-Progress',
        ogDescription: "Foundations, operating principles, and the anti-prestige philosophy behind EddiPRINCE's journey building software from the zero state.",
        ogUrl: `${BASE_URL}/about`,
        ogImage: `${BASE_URL}/og/og-about.jpg`,
        ogImageAlt: 'About EddiPRINCE — Foundations & Craft',
        twitterTitle: 'About EddiPRINCE — Creator, Builder & Founder-in-Progress',
        twitterDescription: "Foundations, operating principles, and the anti-prestige philosophy behind EddiPRINCE's journey building software from the zero state.",
        twitterImage: `${BASE_URL}/og/og-about.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'builds':
    case 'build-detail': {
      if (itemId) {
        const project = PROJECTS.find((p) => p.id === itemId);
        if (project) {
          const detailTitle = `${project.title} — Builds | EddiPRINCE`;
          const detailDesc = project.shortDescription || project.tagline;
          const isTatashi = project.id === 'tatashi-market';
          const projectOgImage = isTatashi
            ? `${BASE_URL}/og/og-project-tatashi-market.jpg`
            : `${BASE_URL}/og/og-builds.jpg`;

          return {
            title: detailTitle,
            description: detailDesc,
            canonical: `${BASE_URL}/builds/${project.id}`,
            ogTitle: detailTitle,
            ogDescription: detailDesc,
            ogUrl: `${BASE_URL}/builds/${project.id}`,
            ogImage: projectOgImage,
            ogImageAlt: `${project.title} — Status: ${project.status}`,
            twitterTitle: detailTitle,
            twitterDescription: detailDesc,
            twitterImage: projectOgImage,
            twitterCard: 'summary_large_image',
            author: DEFAULT_AUTHOR,
          };
        }
      }
      return {
        title: 'Builds — EddiPRINCE',
        description: 'Production systems, working prototypes, and technical architectures built by EddiPRINCE, including Tatashi Market for emerging merchant trade.',
        canonical: `${BASE_URL}/builds`,
        ogTitle: 'Builds — EddiPRINCE',
        ogDescription: 'Production systems, working prototypes, and technical architectures built by EddiPRINCE, including Tatashi Market for emerging merchant trade.',
        ogUrl: `${BASE_URL}/builds`,
        ogImage: `${BASE_URL}/og/og-builds.jpg`,
        ogImageAlt: 'Builds & Systems Architecture — EddiPRINCE',
        twitterTitle: 'Builds — EddiPRINCE',
        twitterDescription: 'Production systems, working prototypes, and technical architectures built by EddiPRINCE, including Tatashi Market for emerging merchant trade.',
        twitterImage: `${BASE_URL}/og/og-builds.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };
    }

    case 'writing':
    case 'notes':
    case 'note-detail': {
      if (itemId) {
        const note = FIELD_NOTES.find((n) => n.slug === itemId || n.id === itemId);
        if (note) {
          const noteTitle = `${note.title} — Writing | EddiPRINCE`;
          const noteDesc = note.summary;
          let noteOgImage = `${BASE_URL}/og/og-writing.jpg`;

          if (note.slug === 'the-zero-state' || note.id === 'fn-001') {
            noteOgImage = `${BASE_URL}/og/og-note-the-zero-state.jpg`;
          } else if (note.slug === 'deconstructing-tatashi-market' || note.id === 'fn-002') {
            noteOgImage = `${BASE_URL}/og/og-note-deconstructing-tatashi-market.jpg`;
          } else if (note.slug === 'ai-leverage-and-velocity' || note.id === 'fn-003') {
            noteOgImage = `${BASE_URL}/og/og-note-ai-leverage-and-velocity.jpg`;
          } else if (note.slug === 'tatashi-market-backend-consolidation' || note.id === 'fn-004') {
            noteOgImage = `${BASE_URL}/og/og-project-tatashi-market.jpg`;
            return {
              title: 'Tatashi Market Backend Consolidation | EddiPRINCE',
              description: 'How I consolidated Tatashi Market from competing Express and FastAPI implementations into one canonical backend and authoritative request path.',
              canonical: `${BASE_URL}/writing/tatashi-market-backend-consolidation`,
              ogTitle: 'Tatashi Market: Consolidating the Backend — EddiPRINCE',
              ogDescription: 'How I consolidated Tatashi Market from competing Express and FastAPI implementations into one canonical backend and authoritative request path.',
              ogUrl: `${BASE_URL}/writing/tatashi-market-backend-consolidation`,
              ogImage: noteOgImage,
              ogImageAlt: 'Tatashi Market: Consolidating the Backend — EddiPRINCE',
              twitterTitle: 'Tatashi Market Backend Consolidation | EddiPRINCE',
              twitterDescription: 'How I consolidated Tatashi Market from competing Express and FastAPI implementations into one canonical backend and authoritative request path.',
              twitterImage: noteOgImage,
              twitterCard: 'summary_large_image',
              author: DEFAULT_AUTHOR,
            };
          } else if (note.slug === 'seeing-tatashi-market-as-a-system' || note.id === 'fn-005') {
            noteOgImage = `${BASE_URL}/og/og-note-seeing-tatashi-market-as-a-system.jpg`;
            return {
              title: 'Seeing Tatashi Market as a System | EddiPRINCE',
              description: 'A builder\'s reflection on visualizing the Tatashi Market codebase and how seeing the architecture as a connected system changed what I focused on next.',
              canonical: `${BASE_URL}/writing/seeing-tatashi-market-as-a-system`,
              ogTitle: 'Seeing Tatashi Market as a System — EddiPRINCE',
              ogDescription: 'A builder\'s reflection on visualizing the Tatashi Market codebase and how seeing the architecture as a connected system changed what I focused on next.',
              ogUrl: `${BASE_URL}/writing/seeing-tatashi-market-as-a-system`,
              ogImage: noteOgImage,
              ogImageAlt: 'Seeing Tatashi Market as a System — EddiPRINCE',
              twitterTitle: 'Seeing Tatashi Market as a System | EddiPRINCE',
              twitterDescription: 'A builder\'s reflection on visualizing the Tatashi Market codebase and how seeing the architecture as a connected system changed what I focused on next.',
              twitterImage: noteOgImage,
              twitterCard: 'summary_large_image',
              author: DEFAULT_AUTHOR,
            };
          }

          return {
            title: noteTitle,
            description: noteDesc,
            canonical: `${BASE_URL}/writing/${note.slug}`,
            ogTitle: noteTitle,
            ogDescription: noteDesc,
            ogUrl: `${BASE_URL}/writing/${note.slug}`,
            ogImage: noteOgImage,
            ogImageAlt: `${note.title} — EddiPRINCE`,
            twitterTitle: noteTitle,
            twitterDescription: noteDesc,
            twitterImage: noteOgImage,
            twitterCard: 'summary_large_image',
            author: DEFAULT_AUTHOR,
          };
        }
      }
      return {
        title: 'Writing — EddiPRINCE',
        description: 'Field notes, architectural essays, and deconstructions on distributed systems, AI leverage, and building software from day zero.',
        canonical: `${BASE_URL}/writing`,
        ogTitle: 'Writing — EddiPRINCE',
        ogDescription: 'Field notes, architectural essays, and deconstructions on distributed systems, AI leverage, and building software from day zero.',
        ogUrl: `${BASE_URL}/writing`,
        ogImage: `${BASE_URL}/og/og-writing.jpg`,
        ogImageAlt: 'Field Notes & Architectural Essays — EddiPRINCE',
        twitterTitle: 'Writing — EddiPRINCE',
        twitterDescription: 'Field notes, architectural essays, and deconstructions on distributed systems, AI leverage, and building software from day zero.',
        twitterImage: `${BASE_URL}/og/og-writing.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };
    }

    case 'journey':
      return {
        title: 'The Journey — EddiPRINCE',
        description: 'An honest chronological timeline documenting day-zero milestones, pivotal architectural choices, and lessons learned in the open.',
        canonical: `${BASE_URL}/journey`,
        ogTitle: 'The Journey — EddiPRINCE',
        ogDescription: 'An honest chronological timeline documenting day-zero milestones, pivotal architectural choices, and lessons learned in the open.',
        ogUrl: `${BASE_URL}/journey`,
        ogImage: `${BASE_URL}/og/og-journey.jpg`,
        ogImageAlt: 'The Journey: Timeline from Day Zero — EddiPRINCE',
        twitterTitle: 'The Journey — EddiPRINCE',
        twitterDescription: 'An honest chronological timeline documenting day-zero milestones, pivotal architectural choices, and lessons learned in the open.',
        twitterImage: `${BASE_URL}/og/og-journey.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'now':
      return {
        title: 'Now (/now) — EddiPRINCE',
        description: 'What EddiPRINCE is currently building, learning, exploring, and reading during the active cycle, updated regularly.',
        canonical: `${BASE_URL}/now`,
        ogTitle: 'Now (/now) — EddiPRINCE',
        ogDescription: 'What EddiPRINCE is currently building, learning, exploring, and reading during the active cycle, updated regularly.',
        ogUrl: `${BASE_URL}/now`,
        ogImage: `${BASE_URL}/og/og-now.jpg`,
        ogImageAlt: 'What I am Doing Now — EddiPRINCE',
        twitterTitle: 'Now (/now) — EddiPRINCE',
        twitterDescription: 'What EddiPRINCE is currently building, learning, exploring, and reading during the active cycle, updated regularly.',
        twitterImage: `${BASE_URL}/og/og-now.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'lab':
    case 'lab-detail': {
      if (itemId) {
        const exp = LAB_EXPERIMENTS.find((e) => e.id === itemId || e.slug === itemId);
        if (exp) {
          const expTitle = `${exp.title} — The Lab | EddiPRINCE`;
          const expDesc = exp.hypothesis;
          return {
            title: expTitle,
            description: expDesc,
            canonical: `${BASE_URL}/lab/${exp.slug || exp.id}`,
            ogTitle: expTitle,
            ogDescription: expDesc,
            ogUrl: `${BASE_URL}/lab/${exp.slug || exp.id}`,
            ogImage: `${BASE_URL}/og/og-lab.jpg`,
            ogImageAlt: `The Lab: ${exp.title} — EddiPRINCE`,
            twitterTitle: expTitle,
            twitterDescription: expDesc,
            twitterImage: `${BASE_URL}/og/og-lab.jpg`,
            twitterCard: 'summary_large_image',
            author: DEFAULT_AUTHOR,
          };
        }
      }
      return {
        title: 'The Lab — EddiPRINCE',
        description: 'Falsifiable technical hypotheses, isolated code prototypes, and empirical investigations in distributed networks, AI, and security.',
        canonical: `${BASE_URL}/lab`,
        ogTitle: 'The Lab — EddiPRINCE',
        ogDescription: 'Falsifiable technical hypotheses, isolated code prototypes, and empirical investigations in distributed networks, AI, and security.',
        ogUrl: `${BASE_URL}/lab`,
        ogImage: `${BASE_URL}/og/og-lab.jpg`,
        ogImageAlt: 'The Lab: Hypotheses & Experiments — EddiPRINCE',
        twitterTitle: 'The Lab — EddiPRINCE',
        twitterDescription: 'Falsifiable technical hypotheses, isolated code prototypes, and empirical investigations in distributed networks, AI, and security.',
        twitterImage: `${BASE_URL}/og/og-lab.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };
    }

    case 'resources':
      return {
        title: 'Curated Resources — EddiPRINCE',
        description: "Books, foundational papers, developer tools, and mental models that shape EddiPRINCE's architectural thinking.",
        canonical: `${BASE_URL}/resources`,
        ogTitle: 'Curated Resources — EddiPRINCE',
        ogDescription: "Books, foundational papers, developer tools, and mental models that shape EddiPRINCE's architectural thinking.",
        ogUrl: `${BASE_URL}/resources`,
        ogImage: `${BASE_URL}/og/og-resources.jpg`,
        ogImageAlt: 'Curated Resources & Foundations — EddiPRINCE',
        twitterTitle: 'Curated Resources — EddiPRINCE',
        twitterDescription: "Books, foundational papers, developer tools, and mental models that shape EddiPRINCE's architectural thinking.",
        twitterImage: `${BASE_URL}/og/og-resources.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'contact':
      return {
        title: 'Contact & Inquiries — EddiPRINCE',
        description: 'Direct electronic channels to contact EddiPRINCE for technical dialogue, architecture reviews, or inquiries.',
        canonical: `${BASE_URL}/contact`,
        ogTitle: 'Contact & Inquiries — EddiPRINCE',
        ogDescription: 'Direct electronic channels to contact EddiPRINCE for technical dialogue, architecture reviews, or inquiries.',
        ogUrl: `${BASE_URL}/contact`,
        ogImage: `${BASE_URL}/og/og-contact.jpg`,
        ogImageAlt: 'Contact & Inquiries — EddiPRINCE',
        twitterTitle: 'Contact & Inquiries — EddiPRINCE',
        twitterDescription: 'Direct electronic channels to contact EddiPRINCE for technical dialogue, architecture reviews, or inquiries.',
        twitterImage: `${BASE_URL}/og/og-contact.jpg`,
        twitterCard: 'summary_large_image',
        author: DEFAULT_AUTHOR,
      };

    case 'privacy':
      return {
        title: 'Privacy & Data Ethics — EddiPRINCE',
        description: 'Zero-surveillance privacy commitment: no tracking beacons, no third-party analytics pixels, and local-only client preferences.',
        canonical: `${BASE_URL}/privacy`,
        ogTitle: 'Privacy & Data Ethics — EddiPRINCE',
        ogDescription: 'Zero-surveillance privacy commitment: no tracking beacons, no third-party analytics pixels, and local-only client preferences.',
        ogUrl: `${BASE_URL}/privacy`,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: 'Privacy & Data Ethics — EddiPRINCE',
        twitterTitle: 'Privacy & Data Ethics — EddiPRINCE',
        twitterDescription: 'Zero-surveillance privacy commitment: no tracking beacons, no third-party analytics pixels, and local-only client preferences.',
        twitterImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary',
        author: DEFAULT_AUTHOR,
      };

    case 'terms':
      return {
        title: 'Terms of Use — EddiPRINCE',
        description: 'Professional usage conditions and intellectual property disclosures for EddiPRINCE.com and upcoming software builds.',
        canonical: `${BASE_URL}/terms`,
        ogTitle: 'Terms of Use — EddiPRINCE',
        ogDescription: 'Professional usage conditions and intellectual property disclosures for EddiPRINCE.com and upcoming software builds.',
        ogUrl: `${BASE_URL}/terms`,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: 'Terms of Use — EddiPRINCE',
        twitterTitle: 'Terms of Use — EddiPRINCE',
        twitterDescription: 'Professional usage conditions and intellectual property disclosures for EddiPRINCE.com and upcoming software builds.',
        twitterImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary',
        author: DEFAULT_AUTHOR,
      };

    case 'trust':
      return {
        title: 'Trust & Operating Standards — EddiPRINCE',
        description: 'Open source licensing, operating standards, technical colophon, and epistemic benchmarks for eddiprince.com.',
        canonical: `${BASE_URL}/trust`,
        ogTitle: 'Trust & Operating Standards — EddiPRINCE',
        ogDescription: 'Open source licensing, operating standards, technical colophon, and epistemic benchmarks for eddiprince.com.',
        ogUrl: `${BASE_URL}/trust`,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: 'Trust & Operating Standards — EddiPRINCE',
        twitterTitle: 'Trust & Operating Standards — EddiPRINCE',
        twitterDescription: 'Open source licensing, operating standards, technical colophon, and epistemic benchmarks for eddiprince.com.',
        twitterImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary',
        author: DEFAULT_AUTHOR,
      };

    case 'not-found':
    default:
      return {
        title: "404: This page doesn't exist — EddiPRINCE",
        description: 'The requested artifact or route could not be located in the digital archive. Explore builds, read field notes, or return home.',
        canonical: `${BASE_URL}/404`,
        ogTitle: "404: This page doesn't exist — EddiPRINCE",
        ogDescription: 'The requested artifact or route could not be located in the digital archive. Explore builds, read field notes, or return home.',
        ogUrl: `${BASE_URL}/404`,
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: "404: This page doesn't exist — EddiPRINCE",
        twitterTitle: "404: This page doesn't exist — EddiPRINCE",
        twitterDescription: 'The requested artifact or route could not be located in the digital archive.',
        twitterImage: DEFAULT_OG_IMAGE,
        twitterCard: 'summary',
        author: DEFAULT_AUTHOR,
      };
  }
}

/**
 * Dynamically updates document title and head meta tags for runtime client-side navigation.
 */
export function applySeoMeta(meta: RouteSeoMeta): void {
  if (typeof document === 'undefined') return;

  // Title
  document.title = meta.title;

  // Meta helper
  const setMetaTag = (selector: string, attributeName: string, attributeValue: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attributeName, attributeValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // Standard description & author
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  if (meta.author) {
    setMetaTag('meta[name="author"]', 'name', 'author', meta.author);
  }

  // Canonical link
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', meta.canonical);

  // Open Graph Core
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.ogTitle);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.ogDescription);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.ogUrl);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');

  // Open Graph Image
  const ogImg = meta.ogImage || DEFAULT_OG_IMAGE;
  const ogAlt = meta.ogImageAlt || meta.title;
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImg);
  setMetaTag('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', ogImg);
  setMetaTag('meta[property="og:image:type"]', 'property', 'og:image:type', 'image/jpeg');
  setMetaTag('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
  setMetaTag('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
  setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogAlt);

  // Twitter / X Cards
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.twitterTitle);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.twitterDescription);
  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', meta.twitterCard || 'summary_large_image');
  const twImg = meta.twitterImage || ogImg;
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', twImg);
  setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogAlt);
}
