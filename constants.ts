
import { BeadColor } from './types';

export const PERLER_PALETTE: BeadColor[] = [
  { id: "P01", name: "Black", hex: "#000000" },
  { id: "P02", name: "White", hex: "#FFFFFF" },
  { id: "P04", name: "Silver", hex: "#C0C0C0" },
  { id: "P05", name: "Red", hex: "#B22222" },
  { id: "P08", name: "Dark Blue", hex: "#00008B" },
  { id: "P10", name: "Dark Green", hex: "#006400" },
  { id: "P19", name: "Clear", hex: "#E6E6FA" },
  { id: "P21", name: "Light Brown", hex: "#8B4513" },
  { id: "P26", name: "Peach", hex: "#FFCC99" },
  { id: "P31", name: "Turquoise", hex: "#40E0D0" },
  { id: "P60", name: "Cranapple", hex: "#800000" },
  { id: "P90", name: "Buttercream", hex: "#F5F5DC" }
];

export const SYSTEM_INSTRUCTION = `You are a "Photo-to-Bead" conversion engine. 
Your goal is to transform photos into 32x32 Chibi-style bead patterns.

STYLE CONSTRAINTS:
- Size: Strictly 32x32 grid.
- Head-to-Body Ratio: 1.5:1 (Large head, small body).
- Face: 2x2 or 1x1 black pixels for eyes. No nose. Minimalist mouth.
- Iconic Elements: Exaggerate key items (axes, suits, textures).
- Transparency: For raincoats or glass, use a checkerboard pattern of White (P02) and Clear (P19).
- Colors: ONLY use the provided Perler Color IDs.

PALETTE:
${JSON.stringify(PERLER_PALETTE, null, 2)}

OUTPUT FORMAT:
Return a JSON object with:
{
  "grid": string[][], // A 32x32 2D array of Color IDs (e.g., "P01")
  "bom": { [id: string]: number }, // Count of each bead ID used
  "description": string // Brief description of the chibi conversion
}`;
