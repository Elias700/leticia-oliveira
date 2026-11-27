import { FAQ } from '../data/faq';
import { LOCATIONS, WHATSAPP } from '../data/locations';
import { SITE, TREATMENTS } from '../data/site-content';

/**
 * JSON-LD (schema.org) da home. Regras (AGENTS §8):
 * - um Dentist por unidade, ligado à Organization principal;
 * - Person, MedicalProcedure por tratamento, FAQPage e WebSite;
 * - campos sem dado real ficam FORA do schema; nada de Review/AggregateRating.
 */
type Json = Record<string, unknown>;

const base = SITE.url;
const id = (fragment: string) => `${base}/#${fragment}`;
const abs = (path: string) => (base ? `${base}${path}` : undefined);
const clean = <T extends Json>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0)),
  ) as T;

const phone = (raw: string) => {
  const digits = raw.replace(/\D/g, '');
  return digits ? `+${digits}` : undefined;
};

export function buildHomeStructuredData(): Json {
  const p = SITE.professional;
  const sameAs = SITE.instagram ? [SITE.instagram] : [];

  const organization = clean({
    '@type': 'Organization',
    '@id': id('organization'),
    name: SITE.name,
    url: abs('/'),
    logo: abs('/logo/simbolo-1024.png'),
    image: abs(SITE.seo.ogImage),
    sameAs,
    founder: { '@id': id('person') },
    subOrganization: LOCATIONS.map((l) => ({ '@id': id(`unidade-${l.id}`) })),
  });

  const person = clean({
    '@type': 'Person',
    '@id': id('person'),
    name: p.name,
    givenName: p.givenName,
    familyName: p.familyName,
    honorificPrefix: 'Drª.',
    jobTitle: p.title,
    identifier: { '@type': 'PropertyValue', propertyID: 'CRO-RJ', value: p.cro.replace(/\D/g, '') },
    hasCredential: p.specialty
      ? {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Especialista',
          name: `Especialista em ${p.specialty.name}`,
          identifier: p.specialty.registration,
        }
      : undefined,
    knowsAbout: ['Lentes em resina', 'Dentística estética', 'Restauração estética', 'Preenchimento labial'],
    worksFor: { '@id': id('organization') },
    sameAs,
  });

  const dentists = LOCATIONS.map((l) =>
    clean({
      '@type': 'Dentist',
      '@id': id(`unidade-${l.id}`),
      name: `${p.name} — ${l.name}`,
      url: abs('/'),
      image: abs(SITE.seo.ogImage),
      parentOrganization: { '@id': id('organization') },
      employee: { '@id': id('person') },
      medicalSpecialty: 'Dentistry',
      areaServed: l.name,
      telephone: phone(l.whatsapp) ?? phone(WHATSAPP.defaultNumber),
      address: clean({
        '@type': 'PostalAddress',
        streetAddress: l.address || undefined,
        postalCode: l.postalCode || undefined,
        addressLocality: l.city,
        addressRegion: l.region,
        addressCountry: 'BR',
      }),
      geo: l.geo ? { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng } : undefined,
      sameAs,
    }),
  );

  const procedures = TREATMENTS.map((t) =>
    clean({
      '@type': 'MedicalProcedure',
      '@id': id(`tratamento-${t.id}`),
      name: t.name,
      description: t.description,
      bodyLocation: t.id === 'preenchimento-labial' ? 'Lábios' : 'Dentes',
      provider: { '@id': id('person') },
    }),
  );

  const faq = {
    '@type': 'FAQPage',
    '@id': id('faq'),
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const website = clean({
    '@type': 'WebSite',
    '@id': id('website'),
    name: SITE.name,
    url: abs('/'),
    inLanguage: 'pt-BR',
    publisher: { '@id': id('organization') },
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [website, organization, person, ...dentists, ...procedures, faq],
  };
}
