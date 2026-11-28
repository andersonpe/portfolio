import { L10n } from './posts.data';
export type DocType = 'pdf' | 'img';
export type DocCat = 'curriculo' | 'certificados' | 'idiomas';
export interface DocItem { id: string; type: DocType; cat: DocCat; date: string; file: string; title: L10n; }
/** Coloque os arquivos em public/docs/ (servidos como docs/...). */
export const DOCS: DocItem[] = [
  {
    "id": "curriculo",
    "type": "pdf",
    "cat": "curriculo",
    "date": "11/2026",
    "file": "docs/CV_-_11-2026.pdf",
    "title": {
      "pt": "Currículo completo",
      "en": "Full résumé"
    }
  },
  {
    "id": "ef-set",
    "type": "img",
    "cat": "idiomas",
    "date": "09/2026",
    "file": "docs/ef-set.png",
    "title": {
      "pt": "Resultado EF SET (inglês C2)",
      "en": "EF SET result (English C2)"
    }
  },
  {
    "id": "az-900",
    "type": "pdf",
    "cat": "certificados",
    "date": "05/2021",
    "file": "docs/az-900.pdf",
    "title": {
      "pt": "Microsoft Azure Fundamentals (AZ-900)",
      "en": "Microsoft Azure Fundamentals (AZ-900)"
    }
  },
  {
    "id": "testes-dotnet",
    "type": "pdf",
    "cat": "certificados",
    "date": "03/2023",
    "file": "docs/testes-dotnet.pdf",
    "title": {
      "pt": "Formação de Testes em .NET",
      "en": "Testing in .NET track"
    }
  },
  {
    "id": "sql-oracle",
    "type": "pdf",
    "cat": "certificados",
    "date": "05/2021",
    "file": "docs/sql-oracle.pdf",
    "title": {
      "pt": "Formação SQL com Oracle Database",
      "en": "SQL with Oracle Database track"
    }
  },
  {
    "id": "mongodb-aggregation",
    "type": "pdf",
    "cat": "certificados",
    "date": "10/2026",
    "file": "docs/mongodb-aggregation.pdf",
    "title": {
      "pt": "MongoDB Aggregation Fundamentals",
      "en": "MongoDB Aggregation Fundamentals"
    }
  },
  {
    "id": "mongodb-crud",
    "type": "pdf",
    "cat": "certificados",
    "date": "10/2026",
    "file": "docs/mongodb-crud.pdf",
    "title": {
      "pt": "MongoDB CRUD Operations",
      "en": "MongoDB CRUD Operations"
    }
  },
  {
    "id": "mongodb-indexing",
    "type": "pdf",
    "cat": "certificados",
    "date": "10/2026",
    "file": "docs/mongodb-indexing.pdf",
    "title": {
      "pt": "MongoDB Indexing Design Fundamentals",
      "en": "MongoDB Indexing Design Fundamentals"
    }
  },
  {
    "id": "aws-connect",
    "type": "img",
    "cat": "certificados",
    "date": "10/2026",
    "file": "docs/aws-connect.png",
    "title": {
      "pt": "Amazon Connect Fundamentals",
      "en": "Amazon Connect Fundamentals"
    }
  }
];
