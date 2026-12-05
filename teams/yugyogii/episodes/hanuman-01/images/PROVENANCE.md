# PROVENANCE: hanuman-01 stills

Model: Tongyi Z-Image-Turbo (apache-2.0) via the HF Space mcp-tools/Z-Image-Turbo (tool gr1_z_image_turbo_generate), 8 steps, shift 3, random seed. Run 2026-12-05.
The tool has no negative-prompt input, so the episode negative_prompt could not be passed; its intent is carried by the 'no text, no letters, no writing, no symbols' clauses in each prompt.
Output: webp from the tool, converted to PNG with PIL; no edits, no crops.

Status: 3 of 18 done. Stopped: the free ZeroGPU quota ran out (error 'ZeroGPU quota exceeded ... 0s left') on 03a, and was still out after 10 min.

## Done

### 01a.png
- seed: 165119  size: 1152x2048  retries: 2
- note: Tries 1-2 drew a trident instead of the vajra; try 3 removes trident but vajra still sits on a staff and framing is not close-up. WEAK.
- prompt: cinematic 3D render, divine Hindu epic, Indra, king of the devas: regal, golden crown, rich blue and gold garments, volumetric god rays, warm golden key light from upper left, deep indigo shadows, shallow depth of field, ultra detailed, 9:16 vertical, centred subject in middle third, empty top 15% and bottom 25%, no text, no letters, no writing, no watermark, waist-up close-up of Indra among storm clouds, right fist raised high, clutching a short glowing golden vajra the size of his forearm, shaped like a dumbbell with a round middle grip and a cage of curved prongs at each of its two ends, white lightning arcing from both ends, no staff, no trident, no pole, stern face, foreground wisps of cloud, no symbols

### 01b.png
- seed: 472115  size: 1152x2048  retries: 2
- note: Try 1 drew a large human-faced child with a crown, no tail, not a silhouette (character drift). Try 2 good silhouette but sun looked like a cratered moon. Try 3 kept: fiery sun, tail visible; faint crater texture remains.
- prompt: cinematic 3D render, divine Hindu epic, extreme wide shot at dawn of an enormous blazing rising sun, a ball of roiling fire and glowing plasma with flaming corona (not the moon, no craters), and far away in front of it a tiny dark silhouette of a small monkey child with a long curled tail leaping toward the sun with arms outstretched, the figure very small in frame, wide sky of saffron and gold, layers of foreground clouds, volumetric god rays, deep indigo shadows at the edges, ultra detailed, 9:16 vertical, empty top 15% and bottom 25%, no text, no letters, no writing, no watermark, no symbols

### 02.png
- seed: 769433  size: 1152x2048  retries: 0
- note: First try accepted. Subject sits low (lower half); top half is empty ray-lit space.
- prompt: cinematic 3D render, divine Hindu epic, volumetric god rays, warm golden key light from upper left, deep indigo shadows, shallow depth of field, ultra detailed, 9:16 vertical, centred subject in middle third, empty top 15% and bottom 25%, no text, no letters, no writing, no watermark, close-up of devotees' hands (no faces) holding a rudraksha mala beside a lit brass diya on red cloth, warm bokeh of many diyas behind, no symbols

## Pending (not generated)

Lesson from 01b try 1: the spec's Bal block alone gives a human-faced child with a crown and no tail. For pending Bal shots, use this stronger block in place of characters.bal:
`Bal Hanuman: small vanara monkey child with a monkey face and soft muzzle, golden-orange fur covering the body, round face, big bright eyes, small gold kundal, red tilak, saffron loincloth, long curled monkey tail visible, bare head with no crown and no headdress`
Lesson from 01a: 'vajra' alone gives a trident; describe it as a short double-ended dumbbell-shaped weapon and add 'no trident, no staff'.

- 03a.png
- 03b.png
- 04.png
- 05a.png
- 05b.png
- 06a.png
- 06b.png
- 07a.png
- 07b.png
- 08a.png
- 08b.png
- 09a.png
- 09b.png
- 11.png
- 12.png
