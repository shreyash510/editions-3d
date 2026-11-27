# Image prompts

All artwork for this site is generated with **ChatGPT** (image generation) from the prompts below.
Each image is saved as its own file in `public/figures/`.

| File | Section | Status |
|------|---------|--------|
| `figures.png` | Hero: two figures reaching | ✅ in use |
| `scene-2.png` | ✦ After Hours (night sky) | ✅ in use |
| `scene-3.png` | Library (floating cards) | ⏳ not generated yet |
| `scene-4.png` | ✎ The Studio (monitor + drawing board) | ✅ in use |
| `scene-5.png` | ☼ Out There (billboard) | ✅ in use |
| `scene-6.png` | ✧ Members Only (portrait with card) | ✅ in use |
| `scene-7.png` | ✺ The Round Table (3D globe in centre) | ✅ in use |
| `scene-8.png` | ⚑ The Rider (white horse, phone flash) | ✅ in use |
| `scene-9.png` | ❦ The Courtyard (couple with laptop) | ✅ in use |
| `scene-10.png` | ◎ Falling Gold (woman with phone, coins) | ✅ in use |
| `scene-11.png` | ⚿ The Courier (lion with parcel, key) | ✅ in use |
| `scene-12.png` | ✍ The Sketch (profile with headphones) | ✅ in use |
| `globe-map.png` | Optional real map for the globe | ⏳ optional |

**Tips**
- Paste prompts into the **same ChatGPT chat** so the painting style stays consistent.
- If a transparent background doesn't come out transparent, reply: *"Make the background fully transparent and give me the PNG."*
- Screens/boards/billboards are asked for **blank** on purpose: live content is added in code on top.
- After saving a new image, its overlay corner points may need measuring again (see the `*Scene.tsx` components).

---

## `figures.png` — Hero: two figures reaching

Transparent background. Split into left/right halves in code (`src/config/models.ts → FIGURES`).

```
Create a wide image (16:9, landscape) of TWO separate full-body figures, painted in the style of an Italian Renaissance oil painting (like Raphael or Titian), with visible brushstrokes and soft dramatic lighting.

Both figures float weightlessly mid-air and reach toward each other, their pointing index fingers almost touching in the centre of the image, like Michelangelo's "Creation of Adam".

LEFT figure: a young woman with voluminous curly auburn hair, wearing flowing cream silk robes with billowing sleeves and a teal and gold sash, with modern white chunky sneakers. Her other hand holds a smartphone.

RIGHT figure: a young man with short dark curly hair, wearing a deep burgundy velvet cape over a modern black hoodie and loose cream trousers, with white sneakers. His other hand holds a canvas tote bag.

Keep a clear empty gap between the two bodies (only their fingertips come close). Fully TRANSPARENT background: no landscape, no ground, no shadows, no text.
```

---

## `scene-2.png` — ✦ After Hours

Transparent background. The starry night sky is generated in code (`NightSky` in `Scene.tsx`).

```
Create a wide image (16:9, landscape) in the style of an Italian Renaissance portrait oil painting (like Bronzino or Raphael), with visible brushstrokes, rich velvet textures and soft dramatic lighting.

A young woman with dark braided hair pinned up, shown from the waist up, sitting at a desk on the RIGHT side of the image, turned slightly toward the viewer with a confident, knowing half-smile. She wears a deep emerald-green velvet Renaissance gown with gold embroidery and a white lace collar, plus a modern touch: small round gold-tinted sunglasses. Her hands rest on the keyboard of a sleek modern silver laptop (no logo) that is open on the desk in front of her.

On the LEFT side of the desk: a polished brass armillary sphere (astronomical rings) glowing softly, a small terracotta vase, and a stack of old leather books.

Fully TRANSPARENT background: only the woman, the desk and the objects, no sky, no wall, no text, no logos.
```

---

## `scene-3.png` — Library (not generated yet)

Full background. Floating cards and the flip-book will be built in code.

```
Create a wide image (16:9, landscape) in the style of a 15th-century Flemish / Italian Renaissance oil painting (like Jan van Eyck or Leonardo), dark and moody with warm candlelight, rich browns and deep shadows, visible fine brushstrokes.

The interior of an old scholar's study. Tall wooden bookshelves full of worn leather-bound books on the far left and far right edges. In the centre back wall, a tall framed window or painting showing a grand stone cathedral interior with arches.

On the LEFT, a calm young man with shoulder-length dark wavy hair sits relaxed in a carved wooden chair, wearing a deep plum velvet robe over a simple white pleated shirt, one hand resting on his knee, looking thoughtfully at the viewer. Modern touch: he wears small white wireless earbuds.

On the RIGHT side, an empty slanted wooden reading stand (lectern) on a desk, with nothing on it.

Keep the upper middle of the image fairly dark and empty (objects will float there). No text, no logos.
```

---

## `scene-4.png` — ✎ The Studio

Full background. Monitor and drawing board are blank; typing code + pencil sketch are added in code (`StudioScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of a Baroque oil painting (like Vermeer or Velázquez), with rich velvet textures, soft window light and visible brushstrokes.

A young woman with her dark hair in a loose low bun, seen from BEHIND and slightly to the side, sitting at a wooden desk in the centre of the image. She wears a flowing dusty-rose velvet robe draped over one shoulder and a white billowing linen shirt. Her right arm is raised, drawing with a pencil on a large tilted drawing board on the right side of the desk.

On the LEFT side of the desk stands a modern slim black computer monitor, facing the viewer at a slight angle, next to a small brass candlestick and a seashell.

IMPORTANT: the monitor screen is plain solid dark grey and the drawing board is plain blank off-white paper — both completely empty, no text, no drawings.

Background: a huge heavy red velvet curtain draped across the top and left side, pulled open to reveal a bright blue sky with big fluffy painterly white clouds on the right.

No text, no logos.
```

---

## `scene-5.png` — ☼ Out There

Full background. Billboard is blank; the animated ad is added in code (`BillboardScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of a 17th-century classical Italian landscape oil painting (like Claude Lorrain or Poussin), golden-hour light, soft hazy atmosphere, visible brushstrokes, aged varnish feel.

A wide view over a calm deep-blue lake in a valley, with soft purple mountains in the far distance and a small terracotta hill town on the right shore. On the LEFT, a tall Italian umbrella pine tree in the foreground. On the RIGHT, dark tall cypress trees and lush bushes. Rolling green grass and leafy bushes across the bottom foreground.

Modern twist: on the right side, standing on the grass, a large modern roadside billboard on a single grey metal pole, facing the viewer at a slight angle. IMPORTANT: the billboard panel is completely blank plain white — no image, no text.

Near the base of the billboard, a small shepherd in Renaissance clothing with a walking staff, and two goats grazing.

No text, no logos.
```

---

## `scene-6.png` — ✧ Members Only

Transparent background. Floats over a parallax landscape with leaves in front, and a shine sweeps across the card (`MembersScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of an Italian High Renaissance portrait oil painting (like Raphael), smooth porcelain skin, soft diffused light, fine glazing and visible delicate brushstrokes.

A young man with shoulder-length wavy golden-blond hair, shown from the waist up, slightly RIGHT of centre, head tilted a little, looking at the viewer with a calm, slightly amused expression. He wears a sage-green Renaissance doublet with a black velvet over-robe and an embroidered neckline, and a thin gold chain necklace.

Modern twist: he wears a bright hot-pink knitted beanie (plain, no labels), and with his raised LEFT hand (on the left side of the image) he holds up a plain glossy hot-pink membership card with a small gold chip, showing it to the viewer (no text or numbers on the card).

Fully TRANSPARENT background: only the person, no landscape, no plants, no text, no logos.
```

---

## `scene-7.png` — ✺ The Round Table

Full background. The globe on the empty table is real-time 3D with a map generated in code (`GlobeScene.tsx`, `GlobeCanvas.tsx`).

```
Create a wide image (16:9, landscape) in the style of a 16th-century Northern Renaissance group portrait oil painting (like Hans Holbein), rich jewel-toned fabrics, fine detail, soft even light, visible delicate brushstrokes.

Five people from different parts of the world sit side by side behind a long wooden table covered with a deep red-brown cloth, facing the viewer, shown from the waist up:
- far left: a dignified older man with a grey beard in a deep sapphire-blue embroidered robe
- second: a young woman with short black hair in a mustard-gold silk doublet
- centre: a middle-aged man with a neat moustache in a black-and-gold striped doublet with a white fur collar
- fourth: a young man with red hair in a forest-green velvet jacket with a lace collar
- far right: a young woman with long braids wrapped in a jewelled headscarf, wearing a teal and gold brocade gown
Each has one subtle modern touch: a smartwatch, wireless earbuds, a fitness band, round glasses, a phone peeking from a sleeve.

IMPORTANT: the centre of the table, in front of the middle person, is completely EMPTY with clear space above it (a large glowing object will be placed there).

Background: a dark deep-teal wall with a faint painted night-sky texture. No text, no logos.
```

---

## `scene-8.png` — ⚑ The Rider

Transparent background. Rides in over a starry sky and painted hillside built in code; the phone fires a camera flash (`RiderScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of an Italian Renaissance equestrian portrait oil painting (like Titian or Van Dyck), with glossy oil glazes, soft dramatic light and visible brushstrokes.

A calm young woman with long wavy strawberry-blonde hair, shown from the waist up, sitting on a majestic white horse. She is slightly LEFT of centre and looks straight at the viewer with a cool, unbothered expression. She wears a mustard-yellow flowing Renaissance tunic with a deep teal velvet cloak draped over one shoulder.

The white horse's head and neck fill the RIGHT side of the image, turned three-quarters toward the viewer, with a thin brown leather bridle and a flowing silver-white mane.

Modern twist: she wears a bright electric-blue baseball cap (plain, no logo), and holds up a matching electric-blue smartphone in one hand, as if about to take a photo.

Fully TRANSPARENT background: only the rider and the horse, no landscape, no sky, no text, no logos.
```

---

## `globe-map.png` — Optional real map for the globe

If you want real continents instead of the generated imaginary world. Then set `GLOBE_MAP = "/figures/globe-map.png"` in `src/components/GlobeScene.tsx`.

```
Create an antique world map in equirectangular projection (exactly 2:1 aspect ratio, e.g. 2048×1024), filling the whole image edge to edge with no border or frame, in the style of a 16th-century hand-painted map: aged parchment ocean with soft teal wash, ochre and olive land, fine ink coastlines, faint latitude/longitude grid, a few tiny sailing ships and sea creatures. No text, no labels, no compass rose, no frame.
```

---

## `scene-9.png` — ❦ The Courtyard

Full background. Glowing monogram on the laptop lid, live stars + shooting star in the sky, fireflies (`CourtyardScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of a Pre-Raphaelite / Italian Renaissance oil painting (like Lord Leighton or Botticelli), soft dusky evening light, muted sage-green and rose tones, smooth glazes and visible delicate brushstrokes.

A long arcaded Renaissance courtyard: pale green stone columns and arches on both sides leading into the distance, potted orange trees and climbing roses, a glossy black-and-white checkered marble floor with soft reflections. The top of the image is open to a deep, dark night sky.

In the centre foreground, two young people sit side by side on a low carved marble bench, turned toward each other in quiet conversation:
- LEFT: a young man with dark curly hair, wearing a modern oversized dusty-blue linen blazer over a loose white shirt and wide cream trousers. He holds an open modern laptop on his lap, its lid facing the viewer.
- RIGHT: a young woman with short curly copper hair, in a flowing dusty-rose Renaissance gown with a gold embroidered bodice and long sleeves.

IMPORTANT: the laptop lid is plain smooth silver with NO logo. No text, no logos anywhere.
```

---

## `scene-10.png` — ◎ Falling Gold

Full background. Purse app on the phone counts up while gold coins rain and flip, all in code (`FallingGoldScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of a Pre-Raphaelite oil painting (like Dante Gabriel Rossetti or Burne-Jones), moody moonlit night, deep greens and browns, soft glowing skin tones, visible brushstrokes.

A dark garden at night under a dramatic cloudy sky with a faint moon glow. Two slender young trees with sparse golden-brown leaves stand on the far LEFT and far RIGHT edges, framing the scene. A few red pomegranates lie in the dark grass.

In the centre, a young woman with dark wavy hair pinned up with a thin circlet, shown from the thighs up, in a dusty-rose satin Renaissance gown with gold embroidery at the neckline. Long sheer white silk sleeves billow out to both sides as if caught in the wind. Her head is tilted, gazing up dreamily; her LEFT hand is raised open toward the sky, and her RIGHT hand holds up a modern smartphone facing the viewer.

IMPORTANT: the phone screen is plain solid white — completely blank. Keep the upper middle of the sky fairly empty (things will fall from there). No text, no logos.
```

---

## `scene-11.png` — ⚿ The Courier

Full background. Shipping label printed on the parcel; a glowing key flies from the sky into the lock as you scroll (`CourierScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of an Italian Renaissance oil painting (like Piero della Francesca or Mantegna), calm dusk light, a soft teal-blue evening sky with a few painterly clouds and faint stars, visible brushstrokes.

A majestic lion with a golden mane walks proudly in profile toward the LEFT, standing on top of a long carved stone pedestal decorated with a classical relief frieze. The lion wears an ornate gold-embroidered collar and a deep burgundy velvet saddle cloth draped over its back, held by gold-studded leather straps with a small lock.

Modern twist: strapped on top of the saddle cloth is a plain bright orange cardboard shipping box with a blank white label rectangle on its front.

On the far LEFT edge, a domed Renaissance bell tower in warm stone. Keep the upper RIGHT sky fairly empty (a glowing object will float there).

IMPORTANT: the label on the box is completely blank white. No text, no logos.
```

---

## `scene-12.png` — ✍ The Sketch

Full background (aged paper). Floating 3D sepia wireframe study + sound waves from the headphones, in code (`SketchScene.tsx`, `SketchCanvas.tsx`).

```
Create a wide image (16:9, landscape) in the style of a Leonardo da Vinci red-chalk and sepia ink study drawing on aged cream paper: fine hatching, soft smudges, faint stains and foxing, a few faded handwriting-like scribbles (illegible) in the corners.

On the RIGHT side, a young man shown in strict profile facing LEFT, from the chest up, with short wavy hair, drawn in sepia chalk with subtle white highlights. Modern twist: he wears large over-ear studio headphones, drawn in the same chalk style, with the cable hanging down.

His raised RIGHT hand, in the centre-left of the image, points his index finger upward as if touching something floating just above it.

IMPORTANT: keep the space above his fingertip on the LEFT completely empty paper (an object will float there). No readable text, no logos.
```
