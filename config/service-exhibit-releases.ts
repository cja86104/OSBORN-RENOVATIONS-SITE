/** Build-only records of Chris's explicit public-use authorization for exact homepage derivatives.
 * The source record is held privately; no case-study or project release is established by this file. */
import type { ExhibitService } from "../app/content/service-exhibits.ts";

export interface ExhibitRelease {
  readonly authorization: string;
  readonly files: Readonly<Record<string, string>>;
}

export const EXHIBIT_RELEASES: Readonly<Partial<Record<ExhibitService, ExhibitRelease>>> = {
  kitchens: {
    authorization: "REL-2026-001",
    files: {
      "/services/exhibits/kitchen-720.webp": "a2d889e3538a8b656760d39df2b69ac5959d5a120f12cf4c5d8c3e227579ed93",
      "/services/exhibits/kitchen-1440.webp": "2dfeb55aafa8d7cb86080ea1e61cc0518a93b9373cdd8a4265522a64ea9bc25c",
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
