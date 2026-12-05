export const ROUTES = {
    home: "/",
    library: "/library",
    templates: "/templates",
    templateNew: "/templates/new",
    templateEdit: (id: string) => `/templates/${encodeURIComponent(id)}/edit`,
    templateEditPattern: "/templates/:id/edit",
    practice: (templateId: string) => `/practice/${encodeURIComponent(templateId)}`,
    practicePattern: "/practice/:templateId",
    demo: "/demo",
} as const;
