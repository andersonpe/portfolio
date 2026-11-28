export interface Group { cat: string; title: string; text: string; }
/** Textos em português: a tradução vem de core/i18n.en.ts. */
export const SKILLS: Group[] = [
  {
    "cat": "backend",
    "title": "Back-end",
    "text": "C#, .NET Framework, .NET Core, PHP, Laravel, CodeIgniter, APIs REST"
  },
  {
    "cat": "frontend",
    "title": "Front-end",
    "text": "Angular 2+, React.js, Storybook, HTML5, CSS, JavaScript, jQuery, DevExtreme, Google Material UI"
  },
  {
    "cat": "mobile",
    "title": "Mobile",
    "text": "Ionic, Apache Cordova (Android e iOS)"
  },
  {
    "cat": "dados",
    "title": "Bancos de dados",
    "text": "SQL Server, Oracle, PL/SQL, MongoDB"
  },
  {
    "cat": "relatorios",
    "title": "Relatórios",
    "text": "JasperReports, XML"
  },
  {
    "cat": "cloud",
    "title": "Cloud",
    "text": "AWS (S3, Backup, Bedrock), Microsoft Azure (Fundamentos)"
  },
  {
    "cat": "qualidade",
    "title": "Qualidade e práticas",
    "text": "Clean Code, testes unitários com xUnit, TDD, Selenium, CI/CD"
  }
];
export const COURSES: Group[] = [
  {
    "cat": "dados",
    "title": "Banco de dados",
    "text": "Sete cursos de MongoDB (2026): Aggregation, Search, versão 9.0, CRUD, Indexing Design, arquitetura e migração do modelo relacional para documentos · Oracle SQL Explorer (2026) · Formação SQL com Oracle Database, com PL/SQL, triggers e procedures (2021)"
  },
  {
    "cat": "cloud",
    "title": "Cloud",
    "text": "Amazon ECR, Connect, Bedrock, S3 e Backup (2026) · Microsoft Azure Fundamentals, AZ-900 (2021)"
  },
  {
    "cat": "testes",
    "title": "Testes",
    "text": "Formação de Testes em .NET: xUnit, TDD, Selenium e pipelines CI/CD (2023)"
  }
];
