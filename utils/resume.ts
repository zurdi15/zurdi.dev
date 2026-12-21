// The resume timeline. Each stage is an employer: consultancies (TMC, Alten)
// place me at a client, which the role names; a product company (Busuu) is its
// own client. Newest first. Translatable words live under `resume.*` in the
// locales; dates are "YYYY-MM" (or "YYYY") and are formatted per locale.

export type Tech = { name: string; icon?: string; image?: string };

export type Role = {
  // A job title as it was (titles stay in English), or a locale key under
  // `resume.` for what has a translation.
  title?: string;
  titleKey?: string;
  client?: string;
  clientKey?: string;
  start: string;
  // No end: still there.
  end?: string;
  stack?: Tech[];
};

export type Stage = {
  // A name as it is, or `education`, which is translated.
  employer: string;
  kind?: "consultancy" | "product";
  roles: Role[];
};

const onPremise: Tech = { name: "On-premise", icon: "mdi-server-network" };
const azure: Tech = { name: "Azure", icon: "mdi-microsoft-azure" };
const aws: Tech = { name: "AWS", icon: "mdi-aws" };
const python: Tech = { name: "Python", icon: "mdi-language-python" };
const terraform: Tech = { name: "Terraform", icon: "mdi-terraform" };

export const resume: Stage[] = [
  {
    employer: "TMC",
    kind: "consultancy",
    roles: [
      {
        title: "DevOps/Sysadmin",
        client: "ENGIE",
        start: "2026-11",
        stack: [
          onPremise,
          azure,
          { name: "Linux", icon: "mdi-linux" },
          { name: "Windows", icon: "mdi-microsoft-windows" },
        ],
      },
    ],
  },
  {
    employer: "Busuu",
    kind: "product",
    roles: [
      {
        title: "Platform Engineer (CloudOps)",
        start: "2025-08",
        end: "2026-07",
        stack: [
          aws,
          { name: "Kubernetes", icon: "mdi-kubernetes" },
          { name: "Karpenter", image: "karpenter" },
          terraform,
          { name: "ArgoCD", image: "argocd" },
          { name: "New Relic", image: "newrelic" },
        ],
      },
    ],
  },
  {
    employer: "TMC",
    kind: "consultancy",
    roles: [
      {
        title: "Senior MLOps Engineer",
        client: "Inditex",
        start: "2022-02",
        end: "2025-08",
        stack: [azure, terraform, { name: "Azure DevOps", image: "azuredevops" }, python],
      },
      {
        title: "Senior Data Engineer",
        client: "Atresmedia",
        start: "2021-01",
        end: "2022-02",
        stack: [aws, { name: "Ansible", icon: "mdi-ansible" }, python],
      },
      {
        title: "Data Engineer",
        client: "Orange España",
        start: "2019-12",
        end: "2021-01",
        stack: [onPremise, python],
      },
    ],
  },
  {
    employer: "Alten",
    kind: "consultancy",
    roles: [
      {
        title: "Data Engineer",
        client: "Unidad Editorial",
        start: "2017-05",
        end: "2019-12",
        stack: [onPremise, python],
      },
    ],
  },
  {
    employer: "education",
    roles: [
      {
        titleKey: "degree",
        clientKey: "university",
        start: "2011",
      },
    ],
  },
];

// "2026-11" → "Nov 2026" / "Nov 2026"; "2011" → "2011".
export function formatMonth(value: string, locale: string): string {
  const [year, month] = value.split("-").map(Number);
  if (!month) return String(year);
  const name = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, 1)))
    .replace(".", "");
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${year}`;
}
