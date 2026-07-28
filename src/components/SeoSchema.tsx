import React, { useEffect } from 'react';

export const SeoSchema: React.FC = () => {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "name": "Spire Aesthetics",
      "url": "https://spireaesthetics.co.uk",
      "logo": "https://spireaesthetics.co.uk/assets/logo.png",
      "image": "https://spireaesthetics.co.uk/assets/clinic.jpg",
      "description": "Doctor-led UK medical aesthetics clinic specialising in Actinic Keratoses treatment, Age Spots removal, and Ultimate Skin Tightening.",
      "telephone": "+44 1753 847290",
      "email": "enquiries@spireaesthetics.co.uk",
      "priceRange": "£££",
      "medicalSpecialty": ["Dermatology", "Aesthetic Medicine"],
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "14 St Alban’s Street",
          "addressLocality": "Windsor",
          "addressRegion": "Berkshire",
          "postalCode": "SL4 1PD",
          "addressCountry": "GB"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "8 Billing Road",
          "addressLocality": "Northampton",
          "postalCode": "NN1 5AW",
          "addressCountry": "GB"
        }
      ],
      "availableService": [
        {
          "@type": "MedicalProcedure",
          "name": "Actinic Keratoses Treatment",
          "procedureType": "Non-surgical dermatology procedure",
          "description": "Targeted medical management and clearance of precancerous sun-damaged skin patches using cryotherapy, photodynamic therapy and topicals."
        },
        {
          "@type": "MedicalProcedure",
          "name": "Age Spots Removal",
          "procedureType": "Laser pigmentation removal",
          "description": "Precision Q-Switched laser and IPL treatment to shatter melanin clusters and clear benign solar lentigines."
        },
        {
          "@type": "MedicalProcedure",
          "name": "Ultimate Skin Tightening Treatment",
          "procedureType": "Radiofrequency Microneedling & HIFU",
          "description": "Non-surgical deep dermal remodeling to stimulate neocollagenesis and lift sagging skin."
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'spire-schema-jsonld';
    script.text = JSON.stringify(schemaData);

    const existing = document.getElementById('spire-schema-jsonld');
    if (existing) {
      existing.remove();
    }
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('spire-schema-jsonld');
      if (el) el.remove();
    };
  }, []);

  return null;
};
