export interface Certification {
  name: string;
  issuer: string;
  issued: Date;
  href: string;
}

export const certifications: Certification[] = [
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: new Date("2026-07-26"),
    href: "https://www.credly.com/badges/390ed8b6-5d51-4f74-a8ae-1e4c30a2f7c3",
  },
];

export const formatMonth = (date: Date) =>
  date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
