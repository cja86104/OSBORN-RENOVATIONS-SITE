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
  "green-island-pendants": {
    "authorization": "REL-2026-017",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/green-island-pendants-thumb.webp": "579f4f151ae8b9f20f4d9e5e3f6aee426e3696b5a0214d7db27bfa27206e8a17",
      "/work/gallery/kitchens/green-island-pendants-720.webp": "7b416a8898ae2a1714af997d4ec8b61921bdc159a374a629ba3ddd635ba97fe7",
      "/work/gallery/kitchens/green-island-pendants-1440.webp": "e9e7e38c84e4bdbb29339f6d5e41dff569045f75bc9cb0e704a0b559148890f3"
    }
  },
  "green-island-sink": {
    "authorization": "REL-2026-018",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/green-island-sink-thumb.webp": "f4bf773045461dd44d8a7982c2b301ae4742266b7e84d4b3aa379ddc2b0ed5d9",
      "/work/gallery/kitchens/green-island-sink-720.webp": "b7184f381659596ca297cab1f82dee601f25a912bbdc35e6799ece73ab79f4c2",
      "/work/gallery/kitchens/green-island-sink-1440.webp": "af0849950049c395971ab701b223876a69faf1c343c203834b1994d8ec0dc729"
    }
  },
  "green-island-hearth": {
    "authorization": "REL-2026-019",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/green-island-hearth-thumb.webp": "70d8420bbaeb83acbe13bc853d5b7c807a2a4e3d765b4d791e9c3e1dddb39a6d",
      "/work/gallery/kitchens/green-island-hearth-720.webp": "83e044097a6af85d65bb3d6b4b2ab9e83761ccf2c74c88c549b248c2a2ffbd64",
      "/work/gallery/kitchens/green-island-hearth-1440.webp": "e62e6212bbf94649c31d463e71956915e2fe918722fb2ccb0f146b5132537892"
    }
  },
  "two-tone-appliance-wall": {
    "authorization": "REL-2026-020",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/two-tone-appliance-wall-thumb.webp": "530da9376156ca9a958c8f667678b8ec93e892efcdbba4fef20e4bd25d127b31",
      "/work/gallery/kitchens/two-tone-appliance-wall-720.webp": "86b517dc17473a517b813a48075cd26aa4c67db611b00566c39a1cc8031ed104",
      "/work/gallery/kitchens/two-tone-appliance-wall-1080.webp": "b85e85dc81e9ebc3642e231dcf88ceeb525ee180d09fbf2721d7fa91a206f3c6"
    }
  },
  "pantry-and-pine-door": {
    "authorization": "REL-2026-021",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/pantry-and-pine-door-thumb.webp": "bae922e2b900442c640e1339f80f734f44c63eff44aa5883a82d9471402d6b36",
      "/work/gallery/kitchens/pantry-and-pine-door-720.webp": "5cd709f1bbc962a8c5924b4bbc903227b611928173cefc8f357494b3227013c7",
      "/work/gallery/kitchens/pantry-and-pine-door-1080.webp": "63965b4e5add6b392140015296cca3bf0aaf398e10f7af9251f5de27fade35f8"
    }
  },
  "ovens-and-pine-door": {
    "authorization": "REL-2026-022",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/ovens-and-pine-door-thumb.webp": "acbf640c6f10722ae3f6ebf96c8ad151fab8fc44b7187e88f650053052a6663b",
      "/work/gallery/kitchens/ovens-and-pine-door-720.webp": "abcdaebd672543395325109f0153fa717bf9cb817eb91aabe0d8762d9cfaea65",
      "/work/gallery/kitchens/ovens-and-pine-door-1440.webp": "375142e57dd5a37d5c30f1a192db56b1dfb50aa861e8de9b310648070c2922b8"
    }
  },
  "picket-tile-sink-run": {
    "authorization": "REL-2026-023",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/picket-tile-sink-run-thumb.webp": "e25ca501c9e8a4aefa32c95980963f8c317693a1a704e9ce0a019a380e4330f8",
      "/work/gallery/kitchens/picket-tile-sink-run-720.webp": "c160a15608a5156d6362c6e6480ea4b171c0e3284988f5c6d098038eab116f86",
      "/work/gallery/kitchens/picket-tile-sink-run-1440.webp": "2cd6c41287ffef355d77ccaa8750b04275cd065ac53a5947451172d2627ae57a"
    }
  },
  "coffee-bar-island": {
    "authorization": "REL-2026-024",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/coffee-bar-island-thumb.webp": "1a1d41d4a23189dda77a70ceb2efc333bac25aa991a3305d276077fd355d73bb",
      "/work/gallery/kitchens/coffee-bar-island-720.webp": "97ba6d3bee7c940e66661129dbcec6a94fd62bfb3030f9c61fe476340d29744b",
      "/work/gallery/kitchens/coffee-bar-island-1080.webp": "e2a2ad6357bff3f943ae1bb0e91cfcf9001a992427023b6fcbb2c16b209162af"
    }
  },
  "two-tone-galley": {
    "authorization": "REL-2026-025",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/two-tone-galley-thumb.webp": "7c6b62dcd9562594853649e66b0c0df6803cfb75138b1e54cb5bc06bd9dc68ea",
      "/work/gallery/kitchens/two-tone-galley-720.webp": "da75c2786879904a1c3d40334fd85d779b38418b5fe7104f244b29e37e6fa34a",
      "/work/gallery/kitchens/two-tone-galley-1440.webp": "f68bb3c8ea7b693da72229f728d2eadc81c33aa534a1952e491972cb77a3b959"
    }
  },
  "ovens-to-nook": {
    "authorization": "REL-2026-026",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/ovens-to-nook-thumb.webp": "c246515ac6bdc485540ff5aba4bdb9dfc95af5d73d1aa71a1b40bd4f0bf9434b",
      "/work/gallery/kitchens/ovens-to-nook-720.webp": "b02b158f65431498ff74d2b1d3b4eaf304ba5f3dbc7526311153f27032a65572",
      "/work/gallery/kitchens/ovens-to-nook-1440.webp": "474a14375b53545a47e9ceb03c5895b611eb02c04a3a5e0f7d458fef227b2e58"
    }
  },
  "tall-oven-cabinet": {
    "authorization": "REL-2026-027",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/tall-oven-cabinet-thumb.webp": "df1e0195c9d553e42bb8efb0c2280e4091860962b847a09aed7b08d386607ceb",
      "/work/gallery/kitchens/tall-oven-cabinet-720.webp": "79dc7996d743f3b6d91d96acfcb807fc3f51ffe51da233600c44035ddf585f56",
      "/work/gallery/kitchens/tall-oven-cabinet-1080.webp": "226a10bb7ed50ec4cc91d11d332e3c66e0504799bceb0a084c1ba0acb2d4b7e1"
    }
  },
  "espresso-island": {
    "authorization": "REL-2026-028",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/espresso-island-thumb.webp": "98121a48b33e2838712c22f61f8311da83178219007cb6806a451a423eb347fe",
      "/work/gallery/kitchens/espresso-island-720.webp": "c2cfa01d5341a5510e53cbd1d75b4811dbe8e9130ac416e77bf9992d1b606aae",
      "/work/gallery/kitchens/espresso-island-1440.webp": "51a362f66545368209f887b85ba320239d3643bdfaa02f513fb53d4085f02626"
    }
  },
  "dark-cabinets-farmhouse-sink": {
    "authorization": "REL-2026-029",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-thumb.webp": "4f87adbf6b9edc3d52890a183807e840f0963b44d323f658a027530145983d40",
      "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-720.webp": "8fb474175af6c58f8c726611acc1568e5f81e96ba5b7f162c3414c018dda2bcc",
      "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-1440.webp": "eabff48344b0b27f083cc3e66448a8c0a57415aca31c330856412d53f19e49cd"
    }
  },
  "farmhouse-sink-subway": {
    "authorization": "REL-2026-030",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/farmhouse-sink-subway-thumb.webp": "876ebbdbcd30f5cef44455dcafae50b2e414c1eaa8b6b7a3155ec1613ef38735",
      "/work/gallery/kitchens/farmhouse-sink-subway-720.webp": "622dbac858edb3672b3d9df9279083611c27f36821eff4f0ec3890826164937a",
      "/work/gallery/kitchens/farmhouse-sink-subway-1440.webp": "d587ce154aa69b620d13cf9bbed94f29466296efd50b7635158259ea309da1a7"
    }
  },
  "espresso-kitchen": {
    "authorization": "REL-2026-031",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/espresso-kitchen-thumb.webp": "1273ef724cc51a9fb35613cd1e67764faccf3b98179d71baee51fdcf1e79d777",
      "/work/gallery/kitchens/espresso-kitchen-720.webp": "9a24584fa89ec5b1d2d06bfc400d0482e7938708fc2c2f1e17ffe4fe93d4f56a",
      "/work/gallery/kitchens/espresso-kitchen-1440.webp": "ad6766005c3c04a1cd467e44998b40cc2d57e346bfb49693bf6dbefdf2e3b764"
    }
  },
  "charcoal-island-pendants": {
    "authorization": "REL-2026-032",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/charcoal-island-pendants-thumb.webp": "f2e3770fbb4cab69efacdda941bc3980746e922d783359cb9210e5cf16ca8d83",
      "/work/gallery/kitchens/charcoal-island-pendants-720.webp": "974c0c9dfc49f4263f55772a6d12543a5f948d1f076d9e7126997078c2cab213",
      "/work/gallery/kitchens/charcoal-island-pendants-1440.webp": "597d87721a7c336407821d0f37e88302f9be269b40f59b9f5753a36f56ee5e1b"
    }
  },
  "charcoal-island-wide": {
    "authorization": "REL-2026-033",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/charcoal-island-wide-thumb.webp": "0143cfb2821f418025e67ddff3c691e060f0e1bd5a4cec9a4617d5511123d8b6",
      "/work/gallery/kitchens/charcoal-island-wide-720.webp": "5cce36767f93b7a5b06c6c8e6bd417b66105a65444b777e1683565072b3cce97",
      "/work/gallery/kitchens/charcoal-island-wide-1440.webp": "969d00b7cad9fbd3b61abf77c3c72f4b883d9eeaa5172de6e2d0d136ada75297"
    }
  },
  "black-granite-island": {
    "authorization": "REL-2026-034",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/black-granite-island-thumb.webp": "6bc9c432c0358e8fab83248af2b2315b160505c3a7e9368ec966684958d05794",
      "/work/gallery/kitchens/black-granite-island-720.webp": "864541b0e6b37e3e60bccc2af07d6356ca0cd257a62ea510b188915bf9cbe520",
      "/work/gallery/kitchens/black-granite-island-1440.webp": "6d9ac676f64b1665b31101b64f322759752579024476c68d5c899682cc2bc405"
    }
  },
  "cream-kitchen-island": {
    "authorization": "REL-2026-035",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/cream-kitchen-island-thumb.webp": "8ee87b9acd7ff5e1ed9d05413cd4a9865025dd2a45dded30ad0a4bf8bddd6a8c",
      "/work/gallery/kitchens/cream-kitchen-island-720.webp": "e3da9f3970335564658e7fb17e325b3ccdf6c017975afb4cbd338d45d96bf286",
      "/work/gallery/kitchens/cream-kitchen-island-1440.webp": "a4dd308050c11d5cd469634029c358899574155e68610ab80ef1b6ec6c702f8f"
    }
  },
  "cream-kitchen-doorway": {
    "authorization": "REL-2026-036",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/cream-kitchen-doorway-thumb.webp": "7f5b974dad6ba5506417c724f2a5730ccf570bab24522d404ba1e29bfc4cb30d",
      "/work/gallery/kitchens/cream-kitchen-doorway-720.webp": "3da579c5369e0f1c189dbc1e3567837b93ff2579352656d56332b81bcc4dfff9",
      "/work/gallery/kitchens/cream-kitchen-doorway-1440.webp": "7e37ef0267ed233cf0021ac96e4bf99789713b5629c3620bfa8633c60ee679ed"
    }
  },
  "island-open-plan": {
    "authorization": "REL-2026-037",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/island-open-plan-thumb.webp": "9ee1c08d98a0021aa2d3f2d932bb1333d4e508a384704001213437cf7c1fecfb",
      "/work/gallery/kitchens/island-open-plan-720.webp": "6a1bd20883d2cf4002ad1b36cdc11ce6bf48fc5d8189d652ae3d845e95f4d1ea",
      "/work/gallery/kitchens/island-open-plan-1080.webp": "0e46e0c6cd3e802d8ce9278585794bd13e354a1882130eb9eaf59d98e3e8aff1"
    }
  },
  "glass-pantry-and-fridge": {
    "authorization": "REL-2026-038",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/glass-pantry-and-fridge-thumb.webp": "34eb382e3b80ae859c99753c5673109c3c83036618f380a6614f8861b036bd3e",
      "/work/gallery/kitchens/glass-pantry-and-fridge-720.webp": "a04b8dc7373a6bf6e3b22f59e6ff88a27bd0e16c090058095ada4c4160652f61",
      "/work/gallery/kitchens/glass-pantry-and-fridge-1080.webp": "629d8678a8b3fcbc52f6c6efe6004658e5e7560f4902bf0ae02bd187711aba19"
    }
  },
  "granite-island-window": {
    "authorization": "REL-2026-039",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/granite-island-window-thumb.webp": "426ce1b26b4f5e35cb8e914ddbc12c23ce8bfdccbe6b975090ca331194b4ad1e",
      "/work/gallery/kitchens/granite-island-window-720.webp": "a1ab15e7d271f5d54bf5040d2035d8e2b0cc96e1186df2c9ba5ae8ed722b593b",
      "/work/gallery/kitchens/granite-island-window-1440.webp": "f826c309b65c96d690718f028af95f123d9d2160145cb6ba50c4f9f485eb0ec7"
    }
  },
  "refrigerator-nook": {
    "authorization": "REL-2026-040",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/refrigerator-nook-thumb.webp": "b4831350fce64a6ea5fd25e07f018cdb80456ab5e3c485489455c858c4e9a90d",
      "/work/gallery/kitchens/refrigerator-nook-720.webp": "86b602cae17747806b95e42f9b2e1b8c71f90325de48d036a4d76019fc1f9e2c",
      "/work/gallery/kitchens/refrigerator-nook-1080.webp": "816558b085bf946440f9f808dad9c6abb7d3ea4c6af2a6e5675ac1da755cc64b"
    }
  },
  "corner-range-wall": {
    "authorization": "REL-2026-041",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/corner-range-wall-thumb.webp": "df6a7d384b339bd1e818a287954cfbd57f49addfd016d3d03e02ede839623061",
      "/work/gallery/kitchens/corner-range-wall-720.webp": "50a35309fe9369dd845ddda91e3633ef4b31928abdad25e3e053d7b234f2dca0",
      "/work/gallery/kitchens/corner-range-wall-1080.webp": "3292842754d7670dc5492b27c17f8675866ef0456a8235510bc4a3d331fcdca4"
    }
  },
  "range-and-backsplash": {
    "authorization": "REL-2026-042",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/range-and-backsplash-thumb.webp": "6e6a3aea70e504c1c93e26f41ded0c840216342c0f09c411c8ae0dee5559101e",
      "/work/gallery/kitchens/range-and-backsplash-720.webp": "c05bfc30851eea5fc4a6f56d943da154373ed637a0eec2256634d3f277dbf97b",
      "/work/gallery/kitchens/range-and-backsplash-1440.webp": "7b89d05b20c2faed10719493a264c51a886a0cbcb5b8f35004a027c70f511117"
    }
  },
  "twin-window-sink": {
    "authorization": "REL-2026-043",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/twin-window-sink-thumb.webp": "fb57169c8721aacb3d7b8c45ebda175cfbb67ee4f284c583444ef22551bdcbca",
      "/work/gallery/kitchens/twin-window-sink-720.webp": "a85256caa490c32061f98bf959105f42298f30afb86e8ae6bbbb4211b5b297dc",
      "/work/gallery/kitchens/twin-window-sink-1440.webp": "491c17464df7a120ee1a2665c06918e57d43a482d645c31f5fc21a9e883eceab"
    }
  },
  "island-drawers-oak": {
    "authorization": "REL-2026-044",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/island-drawers-oak-thumb.webp": "4e5bcddd6c8e5dd49cc8facf8eb344f1afc7d3ac6a5dd9f5bdb89f044345b27c",
      "/work/gallery/kitchens/island-drawers-oak-720.webp": "4f8319a324a4917ce255c44ebea787254b0afd48364f0bc76fc725a734aaca43",
      "/work/gallery/kitchens/island-drawers-oak-1080.webp": "6bbcc005dc2eb36ee772e3ed7dcd9168132cf8894a77ed6fcbc0f32435473f5d"
    }
  },
  "island-to-back-door": {
    "authorization": "REL-2026-045",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/island-to-back-door-thumb.webp": "861d85980885e2e0aa8c1521685ce9f306f41dec1d216d2e71d93843711db4dd",
      "/work/gallery/kitchens/island-to-back-door-720.webp": "e1638da9b87091f835b872cb3f063d8007688cd12064d48ea0857eb4b58abf84",
      "/work/gallery/kitchens/island-to-back-door-1080.webp": "4e8d5190385c9f778ce2975c3471d2ae1fcf62a686cf31799ccad72292722add"
    }
  },
  "green-island-open-kitchen": {
    "authorization": "REL-2026-046",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/green-island-open-kitchen-thumb.webp": "bac119b6591244b8028052ae3342431e554b03851a9e13bfa00cee9cf3e8f29a",
      "/work/gallery/kitchens/green-island-open-kitchen-720.webp": "c561f65bae3cba69ea763bc32998f48a39c086d4092849bec46c1a14494238b3",
      "/work/gallery/kitchens/green-island-open-kitchen-1280.webp": "6285ff5615342645bb61595d099b0dc4481faa8c9f01e392f7b0af63575105d6"
    }
  },
  "black-white-compact": {
    "authorization": "REL-2026-047",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/black-white-compact-thumb.webp": "3d56f3cfc8aa0f955bb3677a78047c8fd9f40a00a8c162a6b546eb645b5eeb07",
      "/work/gallery/kitchens/black-white-compact-720.webp": "3626ed73fb95fb8ee1e1e3c933947737d6338d4194a27fe2574d90666a58adc1",
      "/work/gallery/kitchens/black-white-compact-960.webp": "2d1d51abe2395e46a2d445f2a9e833df2b2e4eaefa4b2ba5a663677274237ddb"
    }
  },
  "black-white-galley": {
    "authorization": "REL-2026-048",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/black-white-galley-thumb.webp": "56e89b28cdcd7f859f185a73710a815b22c32e3648eba5d51c1325e6088b4e34",
      "/work/gallery/kitchens/black-white-galley-720.webp": "9040ba282cc9edb5fe3c407a28aca64f3956003c44087d66ca6c7bae3f768cab",
      "/work/gallery/kitchens/black-white-galley-960.webp": "c4ec7c7993d8eb1142efdc7c58ffdc170cce17fb94401df44e312ec7ed2bf1b2"
    }
  },
  "kitchen-to-dining": {
    "authorization": "REL-2026-049",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/kitchen-to-dining-thumb.webp": "f8ace303c7472128ac7c6b55d9228bcbb5d8e7e10b1b32aafcc179bfb455a7e8",
      "/work/gallery/kitchens/kitchen-to-dining-720.webp": "0dc5d3762a85bd8974eb34e4e097f14d357ea3d06e20f8f88d334754b4996101",
      "/work/gallery/kitchens/kitchen-to-dining-1072.webp": "5fcdc3686f2a9530ef4cbe4b4b584dcd9403a0a670d6b88372770ddb12d122d2"
    }
  },
  "pantry-skylight": {
    "authorization": "REL-2026-050",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/pantry-skylight-thumb.webp": "e243d8b0a58310de7a4f3fde734106003663d2250f667f12dee7cff2b1b91fdc",
      "/work/gallery/kitchens/pantry-skylight-720.webp": "297a859a8ed3ed4578e976e4edb5f0ca93408f21f111af7945cc546dac65c3a7",
      "/work/gallery/kitchens/pantry-skylight-1072.webp": "c7f3a84199c139ecae48d25cbb978461fbef29a1150566184467de0cb14ce29a"
    }
  },
  "u-kitchen-fridge": {
    "authorization": "REL-2026-051",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/u-kitchen-fridge-thumb.webp": "754cc52294a0a1731e31e95f459a78525c718317681a10204aa28ed73d192bb5",
      "/work/gallery/kitchens/u-kitchen-fridge-720.webp": "3d7a51086fbe75e76910dde77776be7bbe513397acc374db03d8dc26a0efc97f",
      "/work/gallery/kitchens/u-kitchen-fridge-1072.webp": "0ba1457bcd94a76b05c675556aebedb6fdf586c37f6dfe27e6c2d988b5a6bd2b"
    }
  },
  "kitchen-from-dining": {
    "authorization": "REL-2026-052",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/kitchen-from-dining-thumb.webp": "6fb93ac7b572d1c52c516a2cb6b94f02ca58c75199e4bb62bd2c99deaf26e67c",
      "/work/gallery/kitchens/kitchen-from-dining-720.webp": "23b09e42b9d4624158fefe9735c6a682d85c83f2b1eb6c99967f45965c3164c8",
      "/work/gallery/kitchens/kitchen-from-dining-1280.webp": "a481c78c26dd5920d3ec45539d705f8cc5d773ad61c6c3221eb2b4b8d8b6566e"
    }
  },
  "butcher-block-counters": {
    "authorization": "REL-2026-053",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/butcher-block-counters-thumb.webp": "a639fad308b2e810a1e5a7964625dd5e81798875105b3668eefbe8de823ded35",
      "/work/gallery/kitchens/butcher-block-counters-720.webp": "df6a400716dda3073c8852014f0ab7579b0148ffb9a58171ce3bf8b6959fb296",
      "/work/gallery/kitchens/butcher-block-counters-1072.webp": "bc2eaf0f55d1d706e3135b133c91fe11df27d6433a4c770816b33f4fc8366ec9"
    }
  },
  "butcher-block-galley": {
    "authorization": "REL-2026-054",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/butcher-block-galley-thumb.webp": "84c1e2c0beac124bce121661c49ecb3ed9608f2fbef7d1f2993e5ba771dfbbc6",
      "/work/gallery/kitchens/butcher-block-galley-720.webp": "35d59896dc0e4e601055e54968fee45819b355308d991d7c7fa6ea3d1c1c6b84",
      "/work/gallery/kitchens/butcher-block-galley-1072.webp": "386953f524da78364e3792b719d0c8fed0f453b4c4dad71a0201b7cd1165834b"
    }
  },
  "shiplap-island-hood": {
    "authorization": "REL-2026-055",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/shiplap-island-hood-thumb.webp": "166d06531b5a2ca2cb1688639f5c8a7c0d870ef5c1a6a85f50025979667ff080",
      "/work/gallery/kitchens/shiplap-island-hood-720.webp": "ffb45a8b24cfe91c4725b8cb9fdd14fdb57a776ce2d48480ccdd7d3b387ddd60",
      "/work/gallery/kitchens/shiplap-island-hood-1428.webp": "e4c258afb6a75d038d00dd5e200d66e8db8755b49a14152b976573b929173950"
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
  "shower-membrane": {
    "authorization": "REL-2026-056",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/shower-membrane-thumb.webp": "71db8db33886728681dbe10090c9952fa7248c5714b7bac0317fbf8be0c066fe",
      "/work/gallery/bathrooms/shower-membrane-720.webp": "05ab51594f25733f3275972f15a6ad043d71503d59536f6ae34abca8194a1c25",
      "/work/gallery/bathrooms/shower-membrane-1296.webp": "b4b1de85a62ace0dc0af74623bc075d0cda6aa412bd845f20c0ec4eefce195fe"
    }
  },
  "membrane-and-niche": {
    "authorization": "REL-2026-057",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/membrane-and-niche-thumb.webp": "48c4cd356a44eec98efb88d39356b16eec3a64bbd97f8a18701cb906c91d9dca",
      "/work/gallery/bathrooms/membrane-and-niche-720.webp": "dbcfd9f466248465196d0dd4353e96c0e4f3fdca4bf56b7e110577dc4f25a655",
      "/work/gallery/bathrooms/membrane-and-niche-972.webp": "44925a0ab313253ae9d7a61a7224c8df8202b0bbdd4e325c70564259de41daed"
    }
  },
  "marble-look-shower-window": {
    "authorization": "REL-2026-058",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/marble-look-shower-window-thumb.webp": "befa533871ab432026d45f53f272de326c86a4ffeebbc0221a4771dabc622938",
      "/work/gallery/bathrooms/marble-look-shower-window-720.webp": "cab4c56a1fa690b35bbfce4551f6ec6bdbc01f004cdaf33cad16c8e1d2cc50d7",
      "/work/gallery/bathrooms/marble-look-shower-window-1080.webp": "ffbeb8d5d949d74b123e322a7f00ea87573cad9f8415985fb3110518b80afce4"
    }
  },
  "hexagon-floor-niche": {
    "authorization": "REL-2026-059",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/hexagon-floor-niche-thumb.webp": "0b22df5134e07f6afaaa01c1edfc13a8bc38159ee2fe320cc6e3463c04ac15da",
      "/work/gallery/bathrooms/hexagon-floor-niche-720.webp": "19e92b97802b96bfdfe2119fd5611423119afbce5ce7b8dcd9f3171417875f70",
      "/work/gallery/bathrooms/hexagon-floor-niche-1080.webp": "4b6e3b5bf205979ac5502f52a117e93b2ad5500b374624ae719d1aa7d9a71da2"
    }
  },
  "cherry-vanity-lit-mirrors": {
    "authorization": "REL-2026-060",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-thumb.webp": "47dc851089bdb97b823fc4dd94a5bdce07622d35f1c09ee0da5312b764b294ae",
      "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-720.webp": "ba797a26496884610ef4154e54218693060c8d38d2f11e9b900f035298eb7e23",
      "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-1080.webp": "2829ff2e411cb5f8969173b92f8c3fd4400f90aa9e9a955e5ea452d68f96f0fd"
    }
  },
  "handheld-shower-niche": {
    "authorization": "REL-2026-061",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/handheld-shower-niche-thumb.webp": "be03defedccd13df4636717b8e1908fd1e6ed0d6f6fd6d17c07e425b909abacb",
      "/work/gallery/bathrooms/handheld-shower-niche-720.webp": "543599dcb17087682a6e0f6f5d64da297703d20395db439ff5ee950eac7aa01b",
      "/work/gallery/bathrooms/handheld-shower-niche-1080.webp": "5441180e279e99790cfc61c76a7dcb0a4122d9034c10510bbc965b7cce71f5cf"
    }
  },
  "gray-vanities-desk": {
    "authorization": "REL-2026-062",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/gray-vanities-desk-thumb.webp": "22f3b90b5e358b5bcaa26730b47de68ef572a6e628e692436ac5a0b5cadf360e",
      "/work/gallery/bathrooms/gray-vanities-desk-720.webp": "7b7eba16e5cfc98b9d0b1e1accdfb42005c58e81ccd1d81f58eecacde5f1f669",
      "/work/gallery/bathrooms/gray-vanities-desk-1080.webp": "9ad7d31a9ec23b7fce734ce82f5a1e0da7795c5aef26601080926edf9fe5aa9b"
    }
  },
  "tub-and-fireplace": {
    "authorization": "REL-2026-063",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/tub-and-fireplace-thumb.webp": "1b7ac752a88d0a635670012a946f389e1c26729ba98a09e3040915ffbd0d2b5c",
      "/work/gallery/bathrooms/tub-and-fireplace-720.webp": "029e01600bdc36d3ea5ace91c3652450b149104ae5ac026dfe7042154cf0daf5",
      "/work/gallery/bathrooms/tub-and-fireplace-1080.webp": "78fbf1804777263c00ccff41a1d3713b54c0978e0c863ec01de45abbadc44c19"
    }
  },
  "frameless-shower": {
    "authorization": "REL-2026-064",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/frameless-shower-thumb.webp": "d5c8992866e12ba6d9abccd2a42f8bae3c733a6ac631fea38c60970b864b2bb2",
      "/work/gallery/bathrooms/frameless-shower-720.webp": "60ee205ace3c213279cec4c46e410306e6ad9ef3c4fdf883642eba9b5469e43a",
      "/work/gallery/bathrooms/frameless-shower-1080.webp": "16ce6e7f9b119889f3a028f5a93b70a3b8df0beb8b57c2bc19f3629c09c5880a"
    }
  },
  "blue-niche-walk-in": {
    "authorization": "REL-2026-065",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/blue-niche-walk-in-thumb.webp": "75902e9c7424c730e2978f494f6f858338c44ede21afe3aea4bc768c9f9d0a78",
      "/work/gallery/bathrooms/blue-niche-walk-in-720.webp": "1542b4a56bff64fd50efabd59b58faacf26dde3f197881c6078c0636e10a61b2",
      "/work/gallery/bathrooms/blue-niche-walk-in-1080.webp": "e32f2baf3ba455331617faf031df512f269353bfce17cf3a1242bc49d0f90bdd"
    }
  },
  "half-wall-black-niche": {
    "authorization": "REL-2026-066",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/half-wall-black-niche-thumb.webp": "e8aa8f35a92b88617e53c9e40139f92e358af87a0e06147fcafaddd987c5f0e6",
      "/work/gallery/bathrooms/half-wall-black-niche-720.webp": "413197d5d58c476e656ee1235747652efaf4dfd38ab4238f705964ec174f0828",
      "/work/gallery/bathrooms/half-wall-black-niche-1080.webp": "67ead8c420bbfb257e8c71cf36c74d1e4befc9fdc8ea91393c9692340ac188ab"
    }
  },
  "slide-bar-shower": {
    "authorization": "REL-2026-067",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/slide-bar-shower-thumb.webp": "35501fd16c81fab7ecf9185432e04f7eef46776ad11c27f268671f43b169d5d1",
      "/work/gallery/bathrooms/slide-bar-shower-720.webp": "4c0856477b2b6ac101ba2c5d545db9f8f4ed94e1c8cb1692866486f6e31bfe11",
      "/work/gallery/bathrooms/slide-bar-shower-1080.webp": "b957f1ff2cda72b3943818172a79363166c24608dc53d075a0e773052ee5e0c7"
    }
  },
  "long-black-niche": {
    "authorization": "REL-2026-068",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/long-black-niche-thumb.webp": "10649d871c92aa5ba10922bbe16f3708975c01bc1b828cecd8af986458d80ef2",
      "/work/gallery/bathrooms/long-black-niche-720.webp": "d684b3a4e8e65675ff1024b6cbdc9dfd2d81c503ea3b38f8ff108fb485eeab58",
      "/work/gallery/bathrooms/long-black-niche-1440.webp": "4005b6ece352e46ff0476f19342521fd26c423fc32956325e42578447d1e5ede"
    }
  },
  "half-wall-entry": {
    "authorization": "REL-2026-069",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/half-wall-entry-thumb.webp": "53445b4ac51f1b2baf4aec0f6879a400b22eb22d522bb4898fb3d685fc76c1d4",
      "/work/gallery/bathrooms/half-wall-entry-720.webp": "af7e65578d726dd41d480b7a42ec5d4039b6db118c7044b4b4ca21d392f03faa",
      "/work/gallery/bathrooms/half-wall-entry-1080.webp": "665d32363ae30b1ea4576d8ff8dfb9ea9525a4a46909b629a7e39bbfcf3c4588"
    }
  },
  "granite-double-vanity": {
    "authorization": "REL-2026-070",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/granite-double-vanity-thumb.webp": "6dad3852c74c72fb7479ee69b187802710fdd6f2128ddcae46af16d5c8408ec4",
      "/work/gallery/bathrooms/granite-double-vanity-720.webp": "714d790e47f8a7e6879ecb2975f89dd9a0a42835853a93cbe11c44852867f4de",
      "/work/gallery/bathrooms/granite-double-vanity-1440.webp": "09b197835e7ac6695e7e09cbe06150163ad9cb5db5fe2e009390736ffb74f5bf"
    }
  },
  "compact-powder-room": {
    "authorization": "REL-2026-071",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/compact-powder-room-thumb.webp": "eb0dd2151e327c8afffb31a842e4cef20263079f91378d108d349535b6feb4ab",
      "/work/gallery/bathrooms/compact-powder-room-720.webp": "02adba2380a26011898fd17704334bc66748d773c1809df0d3c24a35417a9c7e",
      "/work/gallery/bathrooms/compact-powder-room-960.webp": "ea6d0ec4880bbd5b2c9167fbed4ea0591bcff00f4dabf48ecaa43e82ad90ece2"
    }
  },
  "wood-vanity-powder": {
    "authorization": "REL-2026-072",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/wood-vanity-powder-thumb.webp": "72d51b33989e807ab9888597cb1045b8dedd27336328cbb43e333ee6038f0a8f",
      "/work/gallery/bathrooms/wood-vanity-powder-480.webp": "5971b0eed05c017a1c5264f1882fa94768652ed59d9d1a93a64679e7b9bf3795"
    }
  },
  "powder-room-black-bars": {
    "authorization": "REL-2026-073",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/powder-room-black-bars-thumb.webp": "1d0823cf75d158879eae670dc7f93a0aa889dccea1bcce79ece388bca3c02fb8",
      "/work/gallery/bathrooms/powder-room-black-bars-480.webp": "92c4bbde50a10cdf95afe8f10079b9c203ddd5e9f8c3082c1045a519c6952b48"
    }
  },
  "pebble-shower-tub": {
    "authorization": "REL-2026-074",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/pebble-shower-tub-thumb.webp": "c566ea389a5d5b7a6531e1810d9f64ce97c13d227f1498df71b0b94121424826",
      "/work/gallery/bathrooms/pebble-shower-tub-640.webp": "4842bad82f5b7d6d926c1e8de3a0a032089df4e0f2d8141fa8786bf5a376ae9a"
    }
  },
  "tub-between-windows": {
    "authorization": "REL-2026-075",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/tub-between-windows-thumb.webp": "b252b48bd9a06ed1200a6a5bd691e22c4b821c250c0ebf6c3ccda9bae15c4c97",
      "/work/gallery/bathrooms/tub-between-windows-640.webp": "adb018979296df389466b9b77ec6b8aceeea1e77044a88d751dc6f7044d47610"
    }
  },
  "pebble-stripe-shower": {
    "authorization": "REL-2026-076",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/pebble-stripe-shower-thumb.webp": "e5a77aaa6e17ffd50480762cb8d2a1cdc1e1d479532d1b3d35c34ae2cbcfe86d",
      "/work/gallery/bathrooms/pebble-stripe-shower-480.webp": "c37c4c0da72e60f148f9a46907ee56873c15d0bc5dbd303c67dbef5c99239e7a"
    }
  },
  "subway-sliding-glass": {
    "authorization": "REL-2026-077",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/subway-sliding-glass-thumb.webp": "5f56f748e385b95fe568dfecbee0407d6a3207432fe3d443f2c3642cf3e1ed3c",
      "/work/gallery/bathrooms/subway-sliding-glass-720.webp": "920a635d0dcf394ff8f8c848168e87a2c9baffa94a3a5eecab443354438705d0",
      "/work/gallery/bathrooms/subway-sliding-glass-1072.webp": "a0a40e42f35db941c92d2f73934f6928a3051252a1c189d835bcfa92b1b4f0ce"
    }
  },
  "gray-tile-glass-shower": {
    "authorization": "REL-2026-078",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/gray-tile-glass-shower-thumb.webp": "57523edd137d2bfabf1dfc22dbe68d2160d2fc5ceafd935375c8cc17997dae03",
      "/work/gallery/bathrooms/gray-tile-glass-shower-720.webp": "50c1af0849566f026d08f49ed73dc3e48069140e3ed55316c879ac4b5ba73bfe",
      "/work/gallery/bathrooms/gray-tile-glass-shower-960.webp": "19ba0382f076e70031ca1f0c31cddffd4f4bfa7e8fb8adaac9b4e69714d04ce6"
    }
  },
  "black-frame-shower": {
    "authorization": "REL-2026-079",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/black-frame-shower-thumb.webp": "57c242fcc9239267ec643f7f4038a99b4018d295216c0ceda06d425535767b1e",
      "/work/gallery/bathrooms/black-frame-shower-720.webp": "62b54691887037e99762ebe9df6349347e9a9dd563a39e678d82af977601d794",
      "/work/gallery/bathrooms/black-frame-shower-1072.webp": "9ae7662a5ba5cca1c7efbe795ab5f89e6c22c2afd7606d3592fc4a9d1dfa9657"
    }
  },
  "navy-vanity-lit-mirror": {
    "authorization": "REL-2026-080",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/navy-vanity-lit-mirror-thumb.webp": "0237f6f158ba3465aa79e639b74e0c9fa101c81dcd43b461714ebb6af25cfdc0",
      "/work/gallery/bathrooms/navy-vanity-lit-mirror-720.webp": "34983f85e5cbdcd160aafdc3d4c09c8e7c97dca8191ef80f9a3914ef3be46f31",
      "/work/gallery/bathrooms/navy-vanity-lit-mirror-1072.webp": "f3e903b026dd2f439e5348e5f0552f16ea072d0548e6e05f97028c7f4424e3d2"
    }
  },
  "tub-shower-dark-vanity": {
    "authorization": "REL-2026-081",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/tub-shower-dark-vanity-thumb.webp": "b2680ce082890111ea52b43b37ee11dcd2a58f6cfc7d02623b4496ca3d21bd61",
      "/work/gallery/bathrooms/tub-shower-dark-vanity-720.webp": "d7c271bb91c635541c3d677440e7da63b0ef080aab3511191b5e4e76956408c7",
      "/work/gallery/bathrooms/tub-shower-dark-vanity-960.webp": "3d7d99659ecc0b5dbeaee9f4a8efd2ceccc13f0ede90b7531098296bbb09e810"
    }
  },
  "navy-double-vanity": {
    "authorization": "REL-2026-082",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/navy-double-vanity-thumb.webp": "7579c1c8df1b6635a8a35085a882580aa0ef0e8bb69fbac88c0d97f995587ee0",
      "/work/gallery/bathrooms/navy-double-vanity-720.webp": "e84d5826a018c38ba0cadb9e93e64a69e73bee01bd4b2553156b2c3570e73016",
      "/work/gallery/bathrooms/navy-double-vanity-1280.webp": "37b83bd7dfd4b170d008be34fe212202a8d2fa2efa90966e02d7baa77c616b75"
    }
  },
  "floating-vanity-lit-mirrors": {
    "authorization": "REL-2026-083",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/floating-vanity-lit-mirrors-thumb.webp": "cf9258c873bc2b62f2bb53d8bd5a0adfe03580c0f016b7d9e992b84622ae8281",
      "/work/gallery/bathrooms/floating-vanity-lit-mirrors-720.webp": "7b31c5e71d02ab512fd9abf55785de2898f80910872799636ce1acecc5c54925",
      "/work/gallery/bathrooms/floating-vanity-lit-mirrors-960.webp": "d2fbd16eb79b0e988f4487b59d557e4eca3d9a57f743e45fb75af24661d8b259"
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
  },
  "pink-room-barn-door": {
    "authorization": "REL-2026-084",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/pink-room-barn-door-thumb.webp": "b5d0e5356cdf4214cccb87b9bcacf66d05332f3caa67cb6b9ccb1ecc507127e4",
      "/work/gallery/basements/pink-room-barn-door-720.webp": "220e24448ec84767bf1a55dd49e81dfc80ded279e0bb0ba1cff3488176a86fde",
      "/work/gallery/basements/pink-room-barn-door-1280.webp": "35516b2ef17b919be05b76ca57aa8d920299c1d2a8b7c7f566b9ed44c7b533f3"
    }
  },
  "pink-columns-doors": {
    "authorization": "REL-2026-085",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/pink-columns-doors-thumb.webp": "ced65bfecdb8226b40e35adbac225fbe7984d3b4eaafb9e492ca55c8feccf252",
      "/work/gallery/basements/pink-columns-doors-720.webp": "8d9a3287c4e2a4d6ce07cb9458046aa1e52bd80704b76e5b7a287bf5a56e6ed3",
      "/work/gallery/basements/pink-columns-doors-1280.webp": "4dd5b91a78f4d36168ffe3df073bfae69bcb5f0531e72174ca180127cc94995f"
    }
  },
  "pink-open-basement": {
    "authorization": "REL-2026-086",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/pink-open-basement-thumb.webp": "c57859e0cb3b7fa62cf86b11b71c3cf60c2733767d7e66416f2fa7cc1c140bb9",
      "/work/gallery/basements/pink-open-basement-720.webp": "d83138e897063eccdf0f377669efda5015c76b8bdac437450c7d6eecdf04ee4f",
      "/work/gallery/basements/pink-open-basement-1280.webp": "0b49289e04dd6bf98d0a151af75a8f76c36d3beab1d5a2b8763ab21270179066"
    }
  },
  "closet-door-hall": {
    "authorization": "REL-2026-087",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/closet-door-hall-thumb.webp": "effe378cd6ebe63a651b8c6d32f926e34ae117d8ccad6da7c425303ec96c1fb8",
      "/work/gallery/basements/closet-door-hall-720.webp": "78b29105fe3be3492ce88ec99e8fdab10c9ce5d2f2a4d95ff4c5b9135f3eace6",
      "/work/gallery/basements/closet-door-hall-960.webp": "bce1a2c97aecb1229db610f02aed439adb647483c374807dd83305f155e11bf6"
    }
  },
  "pink-room-plank-floor": {
    "authorization": "REL-2026-088",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/pink-room-plank-floor-thumb.webp": "75d44cd0f252e2dc73137e92f197c520272b01f073ba08fce5d2828d87df9c01",
      "/work/gallery/basements/pink-room-plank-floor-720.webp": "f28f465dc880c78b0b7592525ce5e8176bb7fafa5f2b9a1a41dde11c1fb97eab",
      "/work/gallery/basements/pink-room-plank-floor-1280.webp": "4fbb1fe83869722edbebe211a4e672bc3ee57a587fc2698e5067038ed6a71a76"
    }
  },
  "pink-column-door": {
    "authorization": "REL-2026-089",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/pink-column-door-thumb.webp": "848bec76f50ab83755e9ed7753e39d75b244bdcd52c344ff8c637de85b8f6217",
      "/work/gallery/basements/pink-column-door-720.webp": "93a747c58ae47d50820a41ed2b3be9c2c25b47efd8f0619be37d3380d5c872c3",
      "/work/gallery/basements/pink-column-door-1280.webp": "c076317b6d58c0a0cea2ecb75914e24e58b3566fd8aedc84e988aca0b38a21d5"
    }
  },
  "geometric-mural": {
    "authorization": "REL-2026-090",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/geometric-mural-thumb.webp": "a10cda66a775ede391827e223db1e9a6e489d49b649dcaefc4e85f9d4b589196",
      "/work/gallery/basements/geometric-mural-720.webp": "a4425298f1de40c03e20f90bb66d9102de6849db7ec73677c18dad3e23094599",
      "/work/gallery/basements/geometric-mural-960.webp": "c4dbf66a05de2a71aba11702b89235fd60be601a3bce74aeaec84150f384be24"
    }
  },
  "teal-walls-mural": {
    "authorization": "REL-2026-091",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/teal-walls-mural-thumb.webp": "cf61e8ef3e48270a9be54bc7e93002f06029adad7ad6740b7f3e787d9418a924",
      "/work/gallery/basements/teal-walls-mural-720.webp": "ba3e69d6a1ec69a2976594b1022f4eb9e4f8263ff170f0583efa91a14ceb084d",
      "/work/gallery/basements/teal-walls-mural-1280.webp": "fc180177fe6166114fe491ff43bf6530034af12ac1ac28886f3db7f9b8add2ee"
    }
  },
  "double-barn-doors": {
    "authorization": "REL-2026-092",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/double-barn-doors-thumb.webp": "1f83ac659e1371ec321c5ca7cf867588e456c3c0532798e1c4f19431ebeff1d2",
      "/work/gallery/basements/double-barn-doors-720.webp": "bc0945d664f53ce4c0454313ea3683071c89c5e56af250272da01fd56ca76c6c",
      "/work/gallery/basements/double-barn-doors-1280.webp": "ada8edcc46fc1e4ae623e6beed0dd7655116a718af960b869c753be9c0433d8e"
    }
  },
  "teal-double-closet": {
    "authorization": "REL-2026-093",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/teal-double-closet-thumb.webp": "4c5027d6eb8fd8a8dab0db0c75c31a6561f4bc02134d9f5cddb426497d84dd03",
      "/work/gallery/basements/teal-double-closet-720.webp": "330caf769ae1d9e16df1f3b89fd5a12e06f4b0b9fd4dcfbe65dfc28c142e63e0",
      "/work/gallery/basements/teal-double-closet-1280.webp": "49a96b8a07dc0aaa809d47e6d2b346436b4a348e70ce12f347b85776ab532d9e"
    }
  },
  "plank-wall-hearth": {
    "authorization": "REL-2026-094",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/plank-wall-hearth-thumb.webp": "4f930fba4c4c1d087068a38c007e0e90a72601433cfd0ae6ff477148858e517a",
      "/work/gallery/basements/plank-wall-hearth-480.webp": "b354d73ba7b1599d8681f15824153ed444ea16ef31e952a3687048bece63d689"
    }
  },
  "soffit-room": {
    "authorization": "REL-2026-095",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/soffit-room-thumb.webp": "ab0bd56492a07fe634ab6e989d30c3a6b33fd3c90e2fcf5c1536bc734532491f",
      "/work/gallery/basements/soffit-room-480.webp": "7ad7215fdc98e266545116b538d8f828b0e51a8c5dcfabb5e9c94443eba3b966"
    }
  },
  "plank-wall-barn-door": {
    "authorization": "REL-2026-096",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/plank-wall-barn-door-thumb.webp": "9c6c8fc5743b2090f6805edcbaa1dc561488f425899f089d52cb652571a712a5",
      "/work/gallery/basements/plank-wall-barn-door-640.webp": "e3497869fb4d5f2476d57838f7a897350bbee864fe8c4c4e47fb3a5fd4421e84"
    }
  },
  "plank-wall-window": {
    "authorization": "REL-2026-097",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/plank-wall-window-thumb.webp": "618718f2671e9ac8cc2c28f91b0b642d193fd93efa35984ed8a568f19d4385d5",
      "/work/gallery/basements/plank-wall-window-640.webp": "35a9e039cb4e9d87da543e269b40b937d6037dfabce7b7c2fff48ef75546a295"
    }
  },
  "barn-door-hall": {
    "authorization": "REL-2026-098",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/barn-door-hall-thumb.webp": "44f4d49694c21a61a499e345ed4b852b2e714f40ed25e4cac511bbb960b65d4c",
      "/work/gallery/basements/barn-door-hall-720.webp": "28ed44fe053a67580ecca768a035654da09cf43bf9c477842387b40e2f5ac613",
      "/work/gallery/basements/barn-door-hall-1280.webp": "3be2d1055fdc46fdd7873c538c7b640edfd2b81d793bf35dc574e60e7bbf4140"
    }
  },
  "wood-stair": {
    "authorization": "REL-2026-099",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/wood-stair-thumb.webp": "11b61e9c18ce0a49a31ef91e2c6a99c06f4d208120613294b187259222985055",
      "/work/gallery/basements/wood-stair-480.webp": "240b2085ff54e86a366e13209b293dd422441bcfb9020633e713523789da7ae0"
    }
  },
  "taupe-room-stairs": {
    "authorization": "REL-2026-100",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/taupe-room-stairs-thumb.webp": "a811c0545a3803d0ec6202f7b6b0f457a2292e0aa9d49532eb68c9903dc4a4e8",
      "/work/gallery/basements/taupe-room-stairs-720.webp": "3085fd9f5ecad3aa83295917fad4137087cc3fa7653d8978f240c926cf4b7851",
      "/work/gallery/basements/taupe-room-stairs-1280.webp": "f3b20ac87afd7d17486c86942bb64296240bd3103120f4d23dd11a2696619477"
    }
  },
  "taupe-high-windows": {
    "authorization": "REL-2026-101",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/taupe-high-windows-thumb.webp": "c61566f060dfcab6d0d141f899707c261738c0fd9fc96cdd528a4f2cd5bb4905",
      "/work/gallery/basements/taupe-high-windows-720.webp": "263be16c2bb81e7e70f0f01135b5b534ac944f1efe6b4581b9cc55b9e289d274",
      "/work/gallery/basements/taupe-high-windows-1280.webp": "0152bd2f84339ede530ce4c7692a208696c2dffa8d6a1b80d738e455126f6590"
    }
  },
  "open-basement-plank": {
    "authorization": "REL-2026-102",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/open-basement-plank-thumb.webp": "0ebabc0f1856a4a84c5845d3e2d6746c4e04e1496e179c22bb877bdbf3a31ad7",
      "/work/gallery/basements/open-basement-plank-720.webp": "de3afb283ac166408b2895355767464c950c96737d94eccbe7d868de98671417",
      "/work/gallery/basements/open-basement-plank-1280.webp": "1742bd607353c21fc22e80ec2d350f44dc6adde2ed4df94ac5e99d630da77844"
    }
  },
  "walkout-french-doors": {
    "authorization": "REL-2026-103",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/walkout-french-doors-thumb.webp": "57c13239d2c49efc8065996bc852f1b743a599d93b857de339564ad6040908dc",
      "/work/gallery/basements/walkout-french-doors-480.webp": "1cf5b757556a0b96cd19a3ace42cdcb1c6b2ae30bd9db43e4d48822fbbb66b56"
    }
  },
  "walkout-closets-stairs": {
    "authorization": "REL-2026-104",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/basements/walkout-closets-stairs-thumb.webp": "8a9a6ec8ac108141b241b5b00ef10de09374e208e5458731fd0acda29b431659",
      "/work/gallery/basements/walkout-closets-stairs-720.webp": "c218576a3acd8a47362f5f66869279102dff569337488616eb05aa84108b937f",
      "/work/gallery/basements/walkout-closets-stairs-1428.webp": "ede7895f792bfa31aa0a25337b0a11d284c153db6af9702cf29c21018cdda186"
    }
  },
  "living-area": {
    "authorization": "REL-2026-105",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/living-area-thumb.webp": "2d8aec0abdf6c8beef68f9d7ad2ce0b4dbba3af7488531412d07ec764e683d76",
      "/work/gallery/other-work/living-area-720.webp": "c77154a974f3dc4aea4d49e8b193d04e89fff2a09487daaa0c357807984b5b5b",
      "/work/gallery/other-work/living-area-1280.webp": "55a0323e56687bd034e6cbd514c01b7cd853238a1781085df8a51e39c9eb698a"
    }
  },
  "sage-white-kitchen": {
    "authorization": "REL-2026-106",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/sage-white-kitchen-thumb.webp": "82e23447e8a0c0955108e5d34ae74dfa379049304c7b399334c5dbce7b82968f",
      "/work/gallery/kitchens/sage-white-kitchen-720.webp": "d8e590f770dd3c354914c1f4f9882e50c48f0c0aff8211f81681fe2c19b0587d",
      "/work/gallery/kitchens/sage-white-kitchen-1440.webp": "12c132de8138f9448b739dbeff9bf8db503f510efc5174292861fe1baff73e35"
    }
  },
  "dark-wood-island-top": {
    "authorization": "REL-2026-107",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/dark-wood-island-top-thumb.webp": "59a7b384725e1ce3b57078d7465b126c3fac921f706b1df628368b8b764dea83",
      "/work/gallery/kitchens/dark-wood-island-top-720.webp": "2d05bface0e59a14541abf300c2f63566cd75b0c3e895a503d38a41c1c05c6fb",
      "/work/gallery/kitchens/dark-wood-island-top-1080.webp": "225eacf1b71a978f33b3499b71ac60af7b0c5468291b6c7224d23d8abe1172b6"
    }
  },
  "light-wood-kitchen-pendants": {
    "authorization": "REL-2026-108",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/light-wood-kitchen-pendants-thumb.webp": "d27475522405db67ea959e05510e984874f22f7fa6dd67651d2553a7d57d0268",
      "/work/gallery/kitchens/light-wood-kitchen-pendants-720.webp": "eaeaef6bf1014ac643dde50000db291033875158e32566007a17de5c558cc67c",
      "/work/gallery/kitchens/light-wood-kitchen-pendants-1440.webp": "e7627bb840c5c2136ec1074702ba763bd391e78ffd38ce4e02258fb9eface824"
    }
  },
  "light-wood-kitchen-sink-wall": {
    "authorization": "REL-2026-109",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/light-wood-kitchen-sink-wall-thumb.webp": "4f84e117f953c5e5b77c7beffb21da49a65c5c5acbcf4ba305a3852ec2812392",
      "/work/gallery/kitchens/light-wood-kitchen-sink-wall-720.webp": "4689e1906bd0e2c2ef3624d630588b989b929672649f65b414c71ed08a1a517e",
      "/work/gallery/kitchens/light-wood-kitchen-sink-wall-1080.webp": "0d0c9f716eb80d185b236ec31596869b4b4b53148f63c4c52a0b9aa93d1b22ea"
    }
  },
  "light-wood-range-wall": {
    "authorization": "REL-2026-110",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/light-wood-range-wall-thumb.webp": "305e3ba226609f7d4f244a06fa9488565bb1f46093be59cc17adb5bc2226b72f",
      "/work/gallery/kitchens/light-wood-range-wall-720.webp": "1daeab20ef64b14955aa5b2bf6d6e2c0ad44e7cb84b1698c4a639fdfeaa2d670",
      "/work/gallery/kitchens/light-wood-range-wall-1080.webp": "bea5f531b1ca60e822f84e24ce43c0627a3f502dbc69866312312359576f2adc"
    }
  },
  "wood-kitchen-platform": {
    "authorization": "REL-2026-111",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/wood-kitchen-platform-thumb.webp": "08b54dc245f8cf826081c0e7e4c298503382a1606ce8838dc1aef21fe653cca0",
      "/work/gallery/kitchens/wood-kitchen-platform-720.webp": "4f008eef84c7668243d4426049371473e105dc62d3157b841a97dbfc357429df",
      "/work/gallery/kitchens/wood-kitchen-platform-1440.webp": "2c6fab3572bccdd91d1f08df2cfddcd2d65377f685cd8a3db1d49cdf3f911048"
    }
  },
  "open-knee-space-sink": {
    "authorization": "REL-2026-112",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/kitchens/open-knee-space-sink-thumb.webp": "ada3ca03c1d1b717e03791528fabaf2348ac396e297bc86c28a04e7d95e6dee9",
      "/work/gallery/kitchens/open-knee-space-sink-720.webp": "d285a13892105f4f9f0216353d52408ecf049dbd3b62414ada0c2340f263493f",
      "/work/gallery/kitchens/open-knee-space-sink-1080.webp": "8f8a1983a857b35aaebc68b57172f4b2677e972a3b36ef31fb1300e6a951e73c"
    }
  },
  "blue-stone-look-tub": {
    "authorization": "REL-2026-113",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/blue-stone-look-tub-thumb.webp": "2b7481722dfa344f89ac3e8ab470d8156402b5bcda5429fbbd22082ee8a92564",
      "/work/gallery/bathrooms/blue-stone-look-tub-720.webp": "59dcf4e7d0d736fa2d8616874089262c960be1a1b1ffdcff820db2689f7f671f",
      "/work/gallery/bathrooms/blue-stone-look-tub-1080.webp": "78b0297189c985d8fcb8ac9d0bfe24f306f16797e5137958882053d4a237e9c4"
    }
  },
  "pebble-floor-open-shower": {
    "authorization": "REL-2026-114",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/pebble-floor-open-shower-thumb.webp": "ed5fab16cb781fe0fb36a298e74b0ad8b6c6fcb53b58e09a1c193932b9d78db5",
      "/work/gallery/bathrooms/pebble-floor-open-shower-720.webp": "e478f5e6a485e728e920b3939940abf3abbbc4237ba939f61bc270ccc16c25f6",
      "/work/gallery/bathrooms/pebble-floor-open-shower-1080.webp": "b5bd5fbdcbb76bd3d1a99a09de78fa84b74ecfc76a4238d35dac76c0a96ce9a8"
    }
  },
  "navy-bath-tub": {
    "authorization": "REL-2026-115",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/navy-bath-tub-thumb.webp": "c30f5bf2d2f24a0a6f4b447df82fc5ba60017aac2a8ea04446b87dc72f3d863a",
      "/work/gallery/bathrooms/navy-bath-tub-720.webp": "c0ee5643c0bc0b1e5a6288f4b8a6edbe835256f9692ee2238d2c8cc50d4a737d",
      "/work/gallery/bathrooms/navy-bath-tub-1080.webp": "5f80008227b8688d267bd7744c8cb940c3ef24b24f90e601ca4b6173dca45f2e"
    }
  },
  "navy-bath-glass-shower": {
    "authorization": "REL-2026-116",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/navy-bath-glass-shower-thumb.webp": "a9822473d7cde0981c81ec22a398258e5f114e6d1b34e3b682b143776b525acc",
      "/work/gallery/bathrooms/navy-bath-glass-shower-720.webp": "1383d6d2c625b1e6c9e825c789901f3ce8ebc93bc7487c1f6ff28f4512c3fdd3",
      "/work/gallery/bathrooms/navy-bath-glass-shower-1080.webp": "8092881f2674112cc22e5eab8df281387387ed29e5ad751d0415ec37198d2fec"
    }
  },
  "glass-shower-to-tub": {
    "authorization": "REL-2026-117",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/glass-shower-to-tub-thumb.webp": "7fbf06a77120ba8504e8652b3f5426652f7fec9288c4b405d89b87b9d33d52a8",
      "/work/gallery/bathrooms/glass-shower-to-tub-720.webp": "447329459a2aedaf064ce2197522ccea5dd6d46aa0af311ed0e6b416b41c8351",
      "/work/gallery/bathrooms/glass-shower-to-tub-1080.webp": "0dd6830e3140c10b2c52940f1ae0d94fefd93948165831b1540bdf24cf1285ef"
    }
  },
  "marble-look-gray-niche": {
    "authorization": "REL-2026-118",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/marble-look-gray-niche-thumb.webp": "36b0514aa1adc8c67c73bf7c00d530202184828e31eb6330b84cf048a3b6126e",
      "/work/gallery/bathrooms/marble-look-gray-niche-720.webp": "80fd58f0d9c35d8d32849f3680c3d5d39ef6737bbc80e65541b8ff3b0cfdb3e0",
      "/work/gallery/bathrooms/marble-look-gray-niche-1080.webp": "35336ba25826b07e49bf14f50440f0ab870d8eb5fe934579753cfb60f1986ba0"
    }
  },
  "olive-vanity-lit-mirrors": {
    "authorization": "REL-2026-119",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/olive-vanity-lit-mirrors-thumb.webp": "309cad227290f730240a150bb0a1138808364a7a5a03224cebe57265c69f2982",
      "/work/gallery/bathrooms/olive-vanity-lit-mirrors-720.webp": "44f51e13226a8b954b8451c8647dc96f27efc11965ca40aad949c00da3fb218d",
      "/work/gallery/bathrooms/olive-vanity-lit-mirrors-1080.webp": "94c2781f6166da7fd7761c471f581da0cc002d9f817fc5338ff16b3a5166400d"
    }
  },
  "olive-vanity-stone-floor": {
    "authorization": "REL-2026-120",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/olive-vanity-stone-floor-thumb.webp": "a2e3b1022acf789538a327863c46c03e2e0048bb46a9f3f7c7a05dc330398ddb",
      "/work/gallery/bathrooms/olive-vanity-stone-floor-720.webp": "562fb126eb6aabedd2e72988c4b7e9a84f9f13ee4cd5ff952ea6ac771d4f6218",
      "/work/gallery/bathrooms/olive-vanity-stone-floor-1080.webp": "e7fd3a2359751c233a8921594433b95a3ed092ec36bba23e1ca2ab9be1e6423c"
    }
  },
  "wide-lit-mirror-vanity": {
    "authorization": "REL-2026-121",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/wide-lit-mirror-vanity-thumb.webp": "912551c7ceaa2dade11c2b342ff275aad45febc2b691da9d6dc55d128ec94a8e",
      "/work/gallery/bathrooms/wide-lit-mirror-vanity-720.webp": "1967b501b8322408096d4b0a58dca299aceea3ec4bfe13d0978bb8c5b5d72b59",
      "/work/gallery/bathrooms/wide-lit-mirror-vanity-1080.webp": "45777b4faa0179bbedf56074928137658ddf83605519bbe6d28f315fa36eb6a1"
    }
  },
  "herringbone-tub-wall": {
    "authorization": "REL-2026-122",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/herringbone-tub-wall-thumb.webp": "eef8689edad6f3cc5a54142ef1114013760c047bfc6cf946ad603900003d0ce4",
      "/work/gallery/bathrooms/herringbone-tub-wall-720.webp": "66499cba91441df83c39491eaf32ca308b588fca986a294d33abe64b3ec5f56d",
      "/work/gallery/bathrooms/herringbone-tub-wall-1080.webp": "b28b4915ddb263fc42c415294e65b09e4c71d62a460d1a0a7bf6cd647b4a27e8"
    }
  },
  "hexagon-floor-tub": {
    "authorization": "REL-2026-123",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/hexagon-floor-tub-thumb.webp": "ab1c0a59c6a20345bde0431b283ec370b2c6429550af010e6862e4194419382d",
      "/work/gallery/bathrooms/hexagon-floor-tub-720.webp": "0d8408b807f0f36e704f48f894e44173fb3cec679a714db515d7187370602bd6",
      "/work/gallery/bathrooms/hexagon-floor-tub-1080.webp": "d9d238a94027ea1934a5202cbe3874b4654326fd816b52fdc0826f23a39368ea"
    }
  },
  "hexagon-floor-curtain": {
    "authorization": "REL-2026-124",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/hexagon-floor-curtain-thumb.webp": "c27a4d45b210ecfa570e1e4677452ec08b9631a819432b3841b8442175a346b9",
      "/work/gallery/bathrooms/hexagon-floor-curtain-720.webp": "8fda636c890baa3466e0a5aefab92940a20963958f6ee67b35da7327c28d92e8",
      "/work/gallery/bathrooms/hexagon-floor-curtain-1080.webp": "904e6f80c17e4acdfd00bc150d3baceeed580e247d3c7e101a6dbd678f199471"
    }
  },
  "black-frame-sliding-shower": {
    "authorization": "REL-2026-125",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/black-frame-sliding-shower-thumb.webp": "69a19781b839cb4a70f9af9831e2dc851808846c5af0d96f320685df2da851da",
      "/work/gallery/bathrooms/black-frame-sliding-shower-720.webp": "3811e6cd85a5c2580cf45a44bbe69a556b4e8397d150d8a7f2b66c744b831bc4",
      "/work/gallery/bathrooms/black-frame-sliding-shower-1080.webp": "2acc7a431f373a7ce83fb4e7b722ca21e2f7017d692a54d13b05ed291614f3d2"
    }
  },
  "shower-with-fold-seat": {
    "authorization": "REL-2026-126",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/shower-with-fold-seat-thumb.webp": "d800357bd7b031fd43243c702f137beb3770686a400802a45645984e9c5c5dc5",
      "/work/gallery/bathrooms/shower-with-fold-seat-720.webp": "cfeaa32c9f5892baa3352bb435cc01433d05a2144a8bc6d8ba20e08c8a13e071",
      "/work/gallery/bathrooms/shower-with-fold-seat-1317.webp": "c9d5a2d87f0ccde8feeeb0e5a8e9abe6f784c082ed7c9aa11097e1e1c610ec1c"
    }
  },
  "teal-linen-cabinet": {
    "authorization": "REL-2026-127",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/teal-linen-cabinet-thumb.webp": "8abd4dc451ca737d024ea0ae0bce0b6395eff363cdc9d47510374b3c9a4219ec",
      "/work/gallery/bathrooms/teal-linen-cabinet-720.webp": "437ec349aeee4877e40b3b24f802569d7dfcb939ce007152d7b54506b97f8944",
      "/work/gallery/bathrooms/teal-linen-cabinet-1080.webp": "b2305d62cb74975db1c7915af8f044d199b3b83c74dd673163f86fc67f4af292"
    }
  },
  "glass-tub-mosaic-stripe": {
    "authorization": "REL-2026-128",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/glass-tub-mosaic-stripe-thumb.webp": "ad17ec34392d22dc2904ad6b58ad8b79959a931e06bd746ff4de300f41bd86d6",
      "/work/gallery/bathrooms/glass-tub-mosaic-stripe-720.webp": "a4b107c9cdc19535cd4a0afaee00d104c3f0ea4d2d803f910c148d1ac859e63d",
      "/work/gallery/bathrooms/glass-tub-mosaic-stripe-1080.webp": "8964ee1315a7e73c1b47c6696427bb027d7b08bb85094e765583502588cd6d6e"
    }
  },
  "mosaic-stripe-niches": {
    "authorization": "REL-2026-129",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/mosaic-stripe-niches-thumb.webp": "37b10cfce3cb01b617d2f71eb2786ab6cd1e309c6f46929eec59a6c59e29a4fc",
      "/work/gallery/bathrooms/mosaic-stripe-niches-720.webp": "31c6a04bb6480f7bf9c7d154379e3e5c16528f6723ff7e2f636d9672ac34b18b",
      "/work/gallery/bathrooms/mosaic-stripe-niches-1403.webp": "ce4714ea2a1ea3446d8c9c6d37c4277fa69063019e2a9855417751bf03450e26"
    }
  },
  "stone-look-walk-in": {
    "authorization": "REL-2026-130",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/stone-look-walk-in-thumb.webp": "19fea735bb1dca0e48917a929c60400b02faf37575e5ae9e4570f59ab2c7a1e8",
      "/work/gallery/bathrooms/stone-look-walk-in-720.webp": "44f2b43d2024f61e157d26930b73e64f20d5a6c68b279465fe21670427184e09",
      "/work/gallery/bathrooms/stone-look-walk-in-1080.webp": "8fc961d07a66f5a6024069f8d1a739923c3d0593e09dd5e43b69c1a337d61d50"
    }
  },
  "tiled-tub-deck": {
    "authorization": "REL-2026-131",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/tiled-tub-deck-thumb.webp": "0382b1ddf466c5fec3f7b2f967d3ad5949479b788cfd95609a4544a50dc75832",
      "/work/gallery/bathrooms/tiled-tub-deck-720.webp": "54f4b359e9648dbc01beef1f501ad7abce767077a409ae8ab61d5d03004b8654",
      "/work/gallery/bathrooms/tiled-tub-deck-1080.webp": "4e30c7ec9df6b944ce6946b38b7320d899ea21f7cf5194156af3b8b88ead7ea0"
    }
  },
  "sliding-shower-before-paint": {
    "authorization": "REL-2026-132",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/bathrooms/sliding-shower-before-paint-thumb.webp": "535bae013bb39a3b17a6c7af98fbfe1c442b379a21fe17f7ada0239d8ba3d43f",
      "/work/gallery/bathrooms/sliding-shower-before-paint-720.webp": "1f165e20201667de60b26fe814e1af94745928d55634fa5cb0e6bee25fc2f3e4",
      "/work/gallery/bathrooms/sliding-shower-before-paint-1440.webp": "416dbf80787a1601ef4678bd277c97026c878ed3254a618b31cdebbdcc07e8ac"
    }
  },
  "stone-look-fireplace-mantel": {
    "authorization": "REL-2026-133",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/stone-look-fireplace-mantel-thumb.webp": "ed0a1dff30d7c1173aa1d98330d9d6f947f07ecc1f87c5f7cb8d1295d04d0a07",
      "/work/gallery/other-work/stone-look-fireplace-mantel-720.webp": "af21f175ba1431bd74145fa257283af619fe386d44bf33a0b2f85f19f797d408",
      "/work/gallery/other-work/stone-look-fireplace-mantel-1080.webp": "2175a312b82208539170539acfcbe0f2bfbfdfc6fa5112e42326a54b82b296f1"
    }
  },
  "stone-look-fireplace-wall": {
    "authorization": "REL-2026-134",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/stone-look-fireplace-wall-thumb.webp": "4eaa6749147bfc17c2684978fb9eca5fbfeac91c70483d61ac587e72138bff4f",
      "/work/gallery/other-work/stone-look-fireplace-wall-720.webp": "c6fb30be3ef04910ec72e3070c3117a0de58552d77530824fab0ff3635feff75",
      "/work/gallery/other-work/stone-look-fireplace-wall-1080.webp": "c592eda5660fc013b35eb9321e7967ecfd5827a5623b3d0d3a3e4d2af4551b15"
    }
  },
  "platform-floating-shelves": {
    "authorization": "REL-2026-135",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/platform-floating-shelves-thumb.webp": "b537ba6bba520ff603d2132ead0ec7245402f3a3826b94906608ecdc17e9b390",
      "/work/gallery/other-work/platform-floating-shelves-720.webp": "3b5acb8e376980d366c822e56092350142fa847465f9a3ba624f813733ab11a4",
      "/work/gallery/other-work/platform-floating-shelves-1080.webp": "4013a965f478e1119899094d0f7958dfbc45277d861fdc57a9deb8773a5d0ee6"
    }
  },
  "sliding-glass-room-divider": {
    "authorization": "REL-2026-136",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/sliding-glass-room-divider-thumb.webp": "11650cac61095c7980ffd580a3cbfbf68877f9dd7e04ab7c3ec14263ff245ac7",
      "/work/gallery/other-work/sliding-glass-room-divider-720.webp": "c21fead7f3ea29082b8dc200bfaeb4666f7a8fc824ab118ba35552e115df08d8",
      "/work/gallery/other-work/sliding-glass-room-divider-1080.webp": "6b74309a69305e98543f9e01981cfae0d00ab74b4662705599ba8e258076c98e"
    }
  },
  "bedroom-sink-cabinet": {
    "authorization": "REL-2026-137",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/bedroom-sink-cabinet-thumb.webp": "cc316f8619c466ef3c5a9b8f26a4b6defdb9daf599f61c6f29a7a62f5a084e06",
      "/work/gallery/other-work/bedroom-sink-cabinet-720.webp": "33d92c8299c033fc041b24a680269c3b49fb3557a5a1a62fc81e0786c341f981",
      "/work/gallery/other-work/bedroom-sink-cabinet-1080.webp": "3f81cef6c99298f647747812e8a6957251a7a9a679a32ba666c24aafcf6a6522"
    }
  },
  "wood-trimmed-doorway": {
    "authorization": "REL-2026-138",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/wood-trimmed-doorway-thumb.webp": "9d4f979457cc3ff2538a9d5abe6057104fee1527b097b949ccc9b11b0af0a009",
      "/work/gallery/other-work/wood-trimmed-doorway-720.webp": "42577b4291f8283aaabc1bb7d621b0aa32693b57e420ae5c706e48da5e600905",
      "/work/gallery/other-work/wood-trimmed-doorway-1080.webp": "7d181032d982f0209ce1eec8239b4178e74d4425c25e4f7cfb8a43248a56b98d"
    }
  },
  "hall-plank-floor": {
    "authorization": "REL-2026-139",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/hall-plank-floor-thumb.webp": "11a4b319a1ca669fdc5c587380c14c70412bcc2f09f09d2f20671692602a4c0b",
      "/work/gallery/other-work/hall-plank-floor-720.webp": "9f7f8cff91d10a690c1e9fa07f21128a15444700da78ebeaf80defc2f2a13bae",
      "/work/gallery/other-work/hall-plank-floor-1080.webp": "0d3213705e1c76131134479d04db81238eead006f1a07bdb4480ad65910a2a13"
    }
  },
  "utility-room-wash-station": {
    "authorization": "REL-2026-140",
    "scope": "standalone-gallery",
    "files": {
      "/work/gallery/other-work/utility-room-wash-station-thumb.webp": "a3a4adf93f44b2cfa38d09f5d53654e5c7eb31843302eaacfb482219536ab8d1",
      "/work/gallery/other-work/utility-room-wash-station-720.webp": "19beda7fc47087c9e9ce716c322e2b188245fe4154a1a6cfbd01e9f147b41873",
      "/work/gallery/other-work/utility-room-wash-station-1080.webp": "e89dc6c8b1aa6a6da912cc1486f97395d728d172cf9fcdccc5b31ae6b28c7ec2"
    }
  }
};
