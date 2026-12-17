// Build-only opaque references into the private clearance log. Never import in browser code.
export interface ExhibitionRelease {
  readonly authorization: string;
  /** Validated at build time, including records manually edited with the wrong scope. */
  readonly scope: string;
  readonly files: Readonly<Record<string, string>>;
}

export const EXHIBITION_RELEASES: Readonly<Record<string, ExhibitionRelease>> = {
  "blue-island": {
    "authorization": "REL-2026-004",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/blue-island-thumb.webp": "87611320f0c2d3962f547b698461145ba108e09f4a7c2564349d1a72c1aeed0e",
      "/work/gallery/kitchens/blue-island-720.webp": "0ddb5c7a55ad7b128c6a78c2451e0e27092aa7ed5ea45bfd747d41e40845c361",
      "/work/gallery/kitchens/blue-island-1428.webp": "7bc9d9b42f209150073add155cdc2b69f243ef7ed3e1d8e5026b1a2423bfcaf7"
    }
  },
  "wood-and-white": {
    "authorization": "REL-2026-005",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/wood-and-white-thumb.webp": "2c3ce75f9e2b71157a24ca54128a1c3caa1818d868f16351c0a8d6846c8f2124",
      "/work/gallery/kitchens/wood-and-white-720.webp": "cca319da91782dc63f720b48ee07de2957fcb48de5b14b82ebcf912b98614856",
      "/work/gallery/kitchens/wood-and-white-1440.webp": "eddddcf621c85aff52f0e365451243ad6fb8522d144e14f911a61269e9900282"
    }
  },
  "patterned-backsplash": {
    "authorization": "REL-2026-006",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/patterned-backsplash-thumb.webp": "7940c29b11123fe3fdaca6430e69cc638ecd03aaa4ed11f03474052f47d141ed",
      "/work/gallery/kitchens/patterned-backsplash-720.webp": "f3d77a6bb102c9db00001baec96f8b4afbe911f2b39435e380f0656b1cddc2cd",
      "/work/gallery/kitchens/patterned-backsplash-1440.webp": "00ce6cd260a9132d8095866745d2b459513d606127830bb90961720b29174938"
    }
  },
  "gray-island": {
    "authorization": "REL-2026-007",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/gray-island-thumb.webp": "834a5a7921953a110f68cef8e9ba86e607c6b2bf7d4b11bf276273b82e49ad05",
      "/work/gallery/kitchens/gray-island-720.webp": "41432d4e9c790fe111ae078dc018a8dd6ab76a1bbd3a5c981b387c909707bfc5",
      "/work/gallery/kitchens/gray-island-1428.webp": "a74c705235c56a61f4538dc598d7538a97397b3595e5fada39fe8231081b8aed"
    }
  },
  "freestanding-tub": {
    "authorization": "REL-2026-008",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/freestanding-tub-thumb.webp": "b574ad822aacad451bc57c258748145ab69422e690c490c4d1f9b0843032eed8",
      "/work/gallery/bathrooms/freestanding-tub-720.webp": "b3ea296e73a7ae1855a2cb7b1dd6baea4c54e0ea6ec04417f8e8302787a65195",
      "/work/gallery/bathrooms/freestanding-tub-1072.webp": "b93cd50136eda231192802c338f2d09bbd03f3e2e7193022a3e68e20581e04ec"
    }
  },
  "windowed-shower": {
    "authorization": "REL-2026-009",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/windowed-shower-thumb.webp": "065ee99616a9d6263492ce5bb8c6f4d5f569098ee650fda1e7b068f67da3bf37",
      "/work/gallery/bathrooms/windowed-shower-720.webp": "4822c5724cf39bf4e4431411540541ca504c0b7e7ff56d18acd1d6c17c4ff837",
      "/work/gallery/bathrooms/windowed-shower-1280.webp": "126aa20536551e04a0e9cbd8f69cd1020a3a3e8df867dba06ea75d508c4a0906"
    }
  },
  "mosaic-niche": {
    "authorization": "REL-2026-010",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/mosaic-niche-thumb.webp": "f00df679d5a16c4811c128dcb1a38ac202b0c929722af1e65e3910162a850ed3",
      "/work/gallery/bathrooms/mosaic-niche-720.webp": "0784b8d9592101fe8b733e898ad81ed49aac008dd7c208eb1ea47438cc88bb53",
      "/work/gallery/bathrooms/mosaic-niche-1440.webp": "eaf1c4dc38ba7e37e4030a8a60e18d285911499865cfda0c32df23d8d7dda7cb"
    }
  },
  "blue-double-vanity": {
    "authorization": "REL-2026-011",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/blue-double-vanity-thumb.webp": "d1a374783ce90d8edfcb188fe14588191cc362473651d6281229ac692c91336b",
      "/work/gallery/bathrooms/blue-double-vanity-720.webp": "b7cbbf80018a5cae04dab38df1005f822ea36a1613e14616df6f752b85788e84",
      "/work/gallery/bathrooms/blue-double-vanity-1440.webp": "89cf34925d07cedf14263902d9bf152a3773c937d7a5af379927d2bbaee260ae"
    }
  },
  "vessel-sink": {
    "authorization": "REL-2026-012",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/vessel-sink-thumb.webp": "e50f15acdc7da13cc2a5a4d55f59caecab87462587338b25e7c77a0177ba7efd",
      "/work/gallery/bathrooms/vessel-sink-720.webp": "7227f735e73b350fee73b0810d042d9a17b5dd6ec79f0d821a9df96865081077",
      "/work/gallery/bathrooms/vessel-sink-1072.webp": "f1d0d06e07d03dbe2ad49db73237ec07c234d91fdb81f2384f7d46b60a29a472"
    }
  },
  "daylight-and-stairs": {
    "authorization": "REL-2026-013",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/daylight-and-stairs-thumb.webp": "6ef0d0633456ddf4f88a6720df0ce0823a18352fd5688e85416f52b7562dd2a0",
      "/work/gallery/basements/daylight-and-stairs-720.webp": "2f3e19224857894907c04633c3a97b8a0574a770fd2adf4f599f1525d396509e",
      "/work/gallery/basements/daylight-and-stairs-1428.webp": "c760e48be21169cd200b5afd16dbe2d748873f38efb8efefb386a5c5f77beeb2"
    }
  },
  "open-floor": {
    "authorization": "REL-2026-014",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/open-floor-thumb.webp": "32d8637af0560943e34c1dd870bb0ee4dd947db51ea2fad907478fa7b0430846",
      "/work/gallery/basements/open-floor-720.webp": "ccdbb90a9be2201680eabe2c079f708709477d11ed453e1f87499d9efd845b9d",
      "/work/gallery/basements/open-floor-1280.webp": "8cdce75f973e0bbff4ff67da519f59a3aa3d027b5815444bec020f259cb3269e"
    }
  },
  "color-and-storage": {
    "authorization": "REL-2026-015",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/color-and-storage-thumb.webp": "34ceae7bc032997b572e468957882a807d0fe7a46288abaa923b6260f00e1548",
      "/work/gallery/basements/color-and-storage-720.webp": "31fe90c855a218b70de6f4e7c78428dbb0875fe9fa96125f59fd848d2c1937ee",
      "/work/gallery/basements/color-and-storage-1090.webp": "0bf738a0f721b1f2048a3a7ffb62df0dc2d76263cb7f1638581e13ffb7a1a4ee"
    }
  },
  "columns-and-trim": {
    "authorization": "REL-2026-016",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/columns-and-trim-thumb.webp": "656a3c4e667dfd99796cba12bf87032d769d03c1103f1f613a27fb18ca5e8c65",
      "/work/gallery/basements/columns-and-trim-720.webp": "a2c8455d295b83a1d4f62b87b419db650646386394f54984e9bb80958af1dbe0",
      "/work/gallery/basements/columns-and-trim-1072.webp": "462f1a54435db74da97a37c2c611bf7e4ddc7a695fb5ece71c936e4f54a5841c"
    }
  }
};
