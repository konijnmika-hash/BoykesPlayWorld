import type { Region } from './islandMap';

/**
 * Kleuren van de hele wereld: helder speelgoed. Elke familie heeft een diepe, een volle en een lichte toon,
 * zodat elk model van diep onderaan naar licht bovenaan kan verlopen. Natuur houdt haar eigen kleur: groen, zand, bloesem en warm hout.
 * Nooit zwart of vlak grijs: donker is altijd blauw of een diepe streekkleur.
 */
export const PAL = {
  plum: 0x414a5a, pearl: 0xfffaf0, shell: 0xfbf7f3,
  coral: [0xca4a3c, 0xe96d60, 0xecd1b1], apricot: [0xc9924d, 0xe08a45, 0xf3d7a8], gold: [0xc9923a, 0xe8b84a, 0xf3e0a8],
  mint: [0x2a7a62, 0x5cb88a, 0xd4f0e2], lagoon: [0x1c5d93, 0x2a90b5, 0x96cfe4], sky: [0x3a85c3, 0x73b3e8, 0xe2eef7],
  peri: [0x4f8bbc, 0x8dc1ec, 0xe5eff8], lilac: [0x7a6aa8, 0xb7a6d4, 0xeee8f6], orchid: [0xc46a72, 0xe8a0a4, 0xf8e4e2], rose: [0xc45d6a, 0xe88990, 0xf8d8d4],
  leaf: [0x2e6f3c, 0x60a96b, 0x8dd18f], moss: [0x4d8755, 0x70bc74, 0xa7dba6],
  wood: [0x847158, 0xbaab98, 0xeeece8], stone: [0xb9aa97, 0xe4d3b8, 0xf3ead8],
} as const;

/** Grond per gebied, zodat paden, borden en decor bij hun omgeving passen. Gras in twee tonen, rots van licht naar donker. */
export interface LandTones { grass: readonly [number, number]; sand: number; rock: readonly [light: number, full: number, dark: number]; path: number; /** Platte stenen langs het pad. */ curb: number }
export const LAND: Record<Region, LandTones> = {
  strand: { grass: [0x6fbe68, 0x5eae5c], sand: 0xf0d2a0, rock: [0xe8c896, 0xd4ae78, 0xb08958], path: 0xf0d7a8, curb: 0xd4b07a },
  jungle: { grass: [0x3f8f4c, 0x2f7340], sand: 0xd9c49a, rock: [0x8eaa78, 0x6d8a5c, 0x4e6844], path: 0xe4c992, curb: 0xc4a86e },
  kloof: { grass: [0x6aaa5c, 0x5a984e], sand: 0xe8c99a, rock: [0xe0a56a, 0xc47a4a, 0x8f5434], path: 0xead0a0, curb: 0xc9a06a },
  grot: { grass: [0x4f8eae, 0x3d7a98], sand: 0xd5e4ea, rock: [0x6ea4c8, 0x4a7eaa, 0x2f5a7a], path: 0xc5d8e4, curb: 0x8fb8d0 },
  eilanden: { grass: [0x5fb56a, 0x4ea45c], sand: 0xf0e0b8, rock: [0xe8c9a4, 0xd4ae86, 0xb08962], path: 0xf0dcb4, curb: 0xd2b888 },
  top: { grass: [0x62b05e, 0x529e52], sand: 0xead8b4, rock: [0xc4a888, 0xa88868, 0x7a6248], path: 0xe8d4ae, curb: 0xc9b086 },
};
