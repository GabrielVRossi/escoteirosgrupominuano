Role: Senior UX/UI DesignerProject: Complete Portal and Dashboard for "71º Grupo de Escoteiros Minuano" (NGO / Scouting Movement in São Paulo).Design System Style: Institutional, welcoming, adventurous, trustworthy, and modern. Use a clean color palette based on scouting colors (deep green, navy blue, gold/yellow accents, and light gray/white backgrounds for readability). Accessible typography (sans-serif) and clean UI elements.

Generate a comprehensive wireframe/UI layout for a responsive web platform, covering the following structures, pages, and components based on the strict requirements below:



1. GLOBAL NAVIGATION & STRUCTURE

Header/Navbar: Logo placeholder, Group Name ("71º GE Minuano"), and a clean dropdown navigation menu:

Quem Somos (Sub-items: Escoteiros do Brasil, Nossa Missão, Nosso Patrono, Nossa Sede)

Escotismo (Sub-items: Princípios, Métodos, Lema, Ramos, Modalidades, Especialidades, Como me inscrever)

Ramos (Sub-items: Lobinhos, Escoteiros, Sênior, Pioneiros)

Nossas Atividades (Sub-items: Calendário, Agenda, Atividades Realizadas, Galeria)

Doe Agora | Downloads | Parceiros | Contato

CTA Button: "Área Restrita" (Login)

Footer: Full address (Av. Waldemar Tietz, 1154 - Conj. Hab. Padre José de Anchieta, São Paulo - SP), Social Media Icons (highlighting Instagram), links to Partners, and institutional credits (UEB affiliation).

2. HOME PAGE LAYOUT

Hero Section: A dynamic Carousel Component supporting up to 6 high-impact highlight images with text overlays and navigation arrows.

Quick Access Cards: 4 interactive visual blocks representing the Scout Branches (Lobinhos, Escoteiros, Sênior, Pioneiros) to drive engagement.

News / Activities Feed: A dynamic grid layout for "Atividades Realizadas" acting as a news feed. Each card must include: Image placeholder, Title, Short Description, and Date.

Partners Section: A clean horizontal logo grid to display corporate partners and sponsors with outward link indicators.

3. INTERNAL PAGE TEMPLATES & DYNAMIC CONTENT

Static Content Layout (AE): A clean text-and-image template optimized for reading institutional content (Mission, Patron, Principles, Scout Methods).

Events & Calendar UI (AD): - Annual Calendar: A structured text-based list view for yearly events (no images).

Monthly Agenda: A visual calendar grid or list layout where events display a title, date, time, description, and an accompanying event image placeholder.

Media Gallery (AD): A clean media grid layout showcasing photo albums (with automatic aspect-ratio/resizing frames) and video blocks (with visible auto-play/video player UI indicators).

Document Downloads Center (AD): A clean, professional data table or list split into three sections (Escoteiros do Brasil, Escoteiros de SP, Grupo Minuano). Items must feature a file icon, document title, download action button, and a status badge showing either "DISPONÍVEL" (Green) or "INDISPONÍVEL" (Gray/Red).

4. FORMS & USER INTERACTION (UX PLACEHOLDERS)

Contact Form ("Fale Conosco"): A clean UI form block. Include standard form fields (Name, Email, Subject, Message) and a clear "Enviar" button. Add a visual annotation text: "Nota: Layout e campos adicionais pendentes de alinhamento com Chefe Sandro".

Registration Form ("Como me inscrever"): An onboarding form layout targeting youth registration for Lobinhos or Escoteiros. Include basic data fields, dropdown selection for the desired branch, parent/guardian info fields, and submission button. Add a visual annotation: "Campos finais a serem definidos com o cliente".

5. RESTRICTED AREA (PORTAL MANAGEMENT DASHBOARD)

Login Screen: A simple, secure minimalist interface centered on the page with Username/Email input, Password input, "Lembrar-me" checkbox, and a "Acessar" button. Strict access control state (completely locked without authentication).

Dashboard Management UI: A clean back-end admin panel featuring a left sidebar navigation and a main content workspace. The interface must dynamically represent two permission levels via UI components or text notes:

Chefes View: Access to content management tools: Update Carousel, Add/Edit Events (Agenda/Calendar), Post Activities (News format), Manage Photo/Video Gallery, Upload Documents (with status toggle), and Manage Partners list.

Administradores View: Everything the "Chefes" can access, plus an exclusive, highlighted User Management Module block (Add/Edit accounts, assign roles between Admin/Chefe).

6. TECHNICAL DESIGN NOTES & UI ANNOTATIONS

Incorporate subtle visual placeholders, border boxes, or text annotations across the layout indicating database integration areas and client touchpoints as requested in the scope:



Add a tiny alert or label next to dynamic sections (Agenda, News, Gallery, Downloads) saying: "[Equipe de Requisitos: Validar implementação de Banco de Dados MySQL 5.7 / Diretório no provedor Locaweb]".

Ensure the structural grid is highly modular, reflecting compatibility with a WordPress integration or clean standard HTML/PHP/Node.js frameworks.