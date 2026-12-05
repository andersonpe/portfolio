export interface L10n { pt: string; en: string; };
export interface Slug { pt: string; en: string; };
export interface Post { slug: Slug; cover: string; date: string; minutes: number; docs: string[]; tag: L10n; title: L10n; excerpt: L10n; }
/** Posts de exemplo: troque pelo conteúdo real. */
export const POSTS: Post[] = [
  {
    "slug": {
      pt: "flash-para-angular",
      en: "flash-to-angular"
    },
    "cover": "</>",
    "date": "2026-11-12",
    "minutes": 8,
    "docs": [],
    "tag": {
      "pt": "Angular",
      "en": "Angular"
    },
    "title": {
      "pt": "Do Adobe Flash ao Angular: lições de uma migração grande",
      "en": "From Adobe Flash to Angular: lessons from a large migration"
    },
    "excerpt": {
      "pt": "Reflexões sobre reescrever sistemas analíticos legados em uma SPA moderna.",
      "en": "Reflections on rewriting legacy analytics systems as a modern SPA."
    }
  },
  {
    "slug": {
      pt: "biblioteca-de-componentes",
      en: "component-library"
    },
    "cover": "React",
    "date": "2026-10-28",
    "minutes": 5,
    "docs": [],
    "tag": {
      "pt": "React",
      "en": "React"
    },
    "title": {
      "pt": "Biblioteca de componentes com React e Storybook",
      "en": "A component library with React and Storybook"
    },
    "excerpt": {
      "pt": "Como padronizar o visual e acelerar o desenvolvimento das telas.",
      "en": "How to standardize the UI and speed up screen development."
    }
  },
  {
    "slug": {
      pt: "pix-no-erp",
      en: "pix-into-an-erp"
    },
    "cover": "PIX",
    "date": "2026-10-05",
    "minutes": 6,
    "docs": [],
    "tag": {
      "pt": "Integrações",
      "en": "Integrations"
    },
    "title": {
      "pt": "Liquidando pagamentos via PIX direto do ERP",
      "en": "Settling PIX payments straight from the ERP"
    },
    "excerpt": {
      "pt": "Integração com API bancária: passos, cuidados e fim da conciliação manual.",
      "en": "Banking API integration: steps, caveats and the end of manual reconciliation."
    }
  },
  {
    "slug": {
        pt: "sql-para-mongodb",
        en: "sql-to-mongodb"
    },
    "cover": "SQL",
    "date": "2026-09-20",
    "minutes": 7,
    "docs": [
      "mongodb-aggregation",
      "mongodb-crud",
      "mongodb-indexing",
      "sql-oracle"
    ],
    "tag": {
      "pt": "Banco de dados",
      "en": "Databases"
    },
    "title": {
      "pt": "Do SQL ao MongoDB: pensando em documentos",
      "en": "From SQL to MongoDB: thinking in documents"
    },
    "excerpt": {
      "pt": "Notas de quem vem do modelo relacional para o modelo de documentos.",
      "en": "Notes from moving from the relational model to the document model."
    }
  },
  {
    "slug": {
      pt: "testes-em-dotnet",
      en: "testing-in-dotnet"
    },
    "cover": "xUnit",
    "date": "2026-09-02",
    "minutes": 6,
    "docs": [
      "testes-dotnet"
    ],
    "tag": {
      "pt": "Testes",
      "en": "Testing"
    },
    "title": {
      "pt": "Testes em .NET com xUnit e Selenium",
      "en": "Testing in .NET with xUnit and Selenium"
    },
    "excerpt": {
      "pt": "Do teste unitário ao teste de interface, dentro do pipeline de CI/CD.",
      "en": "From unit tests to UI tests, inside the CI/CD pipeline."
    }
  }
];
