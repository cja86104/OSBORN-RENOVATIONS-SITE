/** Build-only records of Chris's explicit public-use authorization for exact homepage derivatives.
 * The source record is held privately; no case-study or project release is established by this file. */
import type { ExhibitService } from "../app/content/service-exhibits.ts";

export interface ExhibitRelease {
  readonly authorization: string;
  readonly files: Readonly<Record<string, string>>;
}

export const EXHIBIT_RELEASES: Readonly<Partial<Record<ExhibitService, ExhibitRelease>>> = {
  kitchens: {
    authorization: "REL-2026-141",
    files: {
      "/services/exhibits/kitchen-720.webp": "17e344babffb4d318cb3a0275b6101ad015f1223e3c58741122d19e261b357cd",
      "/services/exhibits/kitchen-1440.webp": "b4c5d7ca29930902d41106dcee9ff1c9c3b6f9fb7c54b228d12ba888b46d2565",
    },
  },
  bathrooms: {
    authorization: "REL-2026-002",
    files: {
      "/services/exhibits/bathroom-720.webp": "38646d788b424eb23cc1bc41e9e536d8507545c423d1a6411f88a3817dade32e",
      "/services/exhibits/bathroom-1440.webp": "f006b6fa549d35fa098309316deffd5dc2e1041fdb2b9017043cf4234d80cf34",
    },
  },
  basements: {
    authorization: "REL-2026-003",
    files: {
      "/services/exhibits/basement-720.webp": "3a65c03fd2ca85e90c231c2a0ca5fdf2226324053efd8997953cec911ce0df01",
      "/services/exhibits/basement-1440.webp": "a4ab1eaf51a6c43d7f5630e3b7ee58c89bdb78a0d4915a0d135e74a6a2bb82a3",
    },
  },
};
