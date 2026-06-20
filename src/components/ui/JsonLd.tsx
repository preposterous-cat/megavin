interface JsonLdProps {
  type: "Organization" | "Product" | "LocalBusiness" | "WebSite";
  data: Record<string, unknown>;
}

export function JsonLd({ type, data }: JsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationSchema() {
  return (
    <JsonLd
      type="Organization"
      data={{
        name: "PT Mars Lestari",
        alternateName: "MegaVin",
        url: "https://megavin.co.id",
        logo: "https://megavin.co.id/images/logo.svg",
        description:
          "Produsen Air Minum Dalam Kemasan (AMDK) bermerek MegaVin. Berdiri sejak 1994 di Banyuasin, Sumatera Selatan.",
        foundingDate: "1994",
        foundingLocation: "Banyuasin, Sumatera Selatan",
        address: {
          "@type": "PostalAddress",
          streetAddress: "RT 029, RW 007",
          addressLocality: "Banyuasin",
          addressRegion: "Sumatera Selatan",
          postalCode: "30961",
          addressCountry: "ID",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+62-811-7848-033",
            contactType: "customer service",
            availableLanguage: ["Indonesian"],
          },
        ],
      }}
    />
  );
}

export function LocalBusinessSchema() {
  return (
    <JsonLd
      type="LocalBusiness"
      data={{
        name: "PT Mars Lestari (MegaVin)",
        image: "https://megavin.co.id/images/logo.svg",
        url: "https://megavin.co.id",
        telephone: "+62-811-7848-033",
        email: "info@megavin.co.id",
        priceRange: "Rp",
        address: {
          "@type": "PostalAddress",
          streetAddress: "RT 029, RW 007",
          addressLocality: "Banyuasin",
          addressRegion: "Sumatera Selatan",
          postalCode: "30961",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -2.875,
          longitude: 104.745,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
          },
        ],
        areaServed: "Sumatera Selatan",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Produk AMDK",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "MegaVin Cup 240ml" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "MegaVin Botol 600ml" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "MegaVin Botol 1500ml" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "MegaVin Galon 19L" } },
          ],
        },
      }}
    />
  );
}

export function WebSiteSchema() {
  return (
    <JsonLd
      type="WebSite"
      data={{
        name: "MegaVin - PT Mars Lestari",
        url: "https://megavin.co.id",
        description:
          "Air Minum Dalam Kemasan Berkualitas dari Sumatera Selatan",
        inLanguage: "id-ID",
      }}
    />
  );
}

export function ProductSchema({
  name,
  description,
  sku,
  category,
  image,
}: {
  name: string;
  description: string;
  sku?: string;
  category: string;
  image?: string;
}) {
  return (
    <JsonLd
      type="Product"
      data={{
        name,
        description,
        ...(sku ? { sku } : {}),
        category,
        ...(image ? { image } : {}),
        brand: {
          "@type": "Brand",
          name: "MegaVin",
        },
        manufacturer: {
          "@type": "Organization",
          name: "PT Mars Lestari",
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "IDR",
          },
        },
      }}
    />
  );
}
