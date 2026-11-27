# Image prompts: Strakly "Gymnasion"

Version of [PROMPTS.md](PROMPTS.md) rewritten for **Strakly**.

**Concept.** "Gym" comes from the Greek *gymnasion*, the place where athletes trained. Every painting is a
**Neoclassical scene of the ancient gymnasium** (in the style of Jacques-Louis David, Alma-Tadema and Lord
Leighton), with **one modern Strakly touch**: a phone, a smartwatch, a QR check-in, a membership card or a
parcel. The live Strakly UI (dashboard, attendance, payments and so on) is added **in code** on top of blank
screens, so the images never contain text or logos.

> Tagline idea: *"2,500 years of training. Now run on Strakly."*

| File | Section | Strakly feature | Status |
|------|---------|-----------------|--------|
| `figures.png` | Hero: trainer and member reaching toward each other | The trainer–member bond | ✅ in use |
| `scene-2.png` | ✦ After Hours | 24/7 access, QR check-in, attendance | ✅ in use |
| `scene-3.png` | The Library (optional) | Docs, workout and diet library | 🖼 saved, scene not built yet |
| `scene-4.png` | ✎ The Front Desk | Owner dashboard: revenue, active members | ⏳ |
| `scene-5.png` | ☼ Out There | Gym website, coupons and offers | ✅ in use |
| `scene-6.png` | ✧ Members Only | Memberships and plans | ✅ in use |
| `scene-7.png` | ✺ The Round Table | Multi-branch management | ✅ in use |
| `scene-8.png` | ⚑ The Rider | Member app: progress photos, streaks | ✅ in use |
| `scene-9.png` | ❦ The Courtyard | Personal training and diet plans | ✅ in use |
| `scene-10.png` | ◎ Falling Gold | Payments and fee collection | ⏳ |
| `scene-11.png` | ⚿ The Courier | **Strakly Shop**: orders and delivery | ⏳ |
| `scene-12.png` | ✍ The Sketch | Workout planning | ✅ in use |
| `globe-map.png` | Optional real map for the globe | Branches around the world | ⏳ optional |

## Rules for every image

- **Size:** 16:9 landscape. Export at **1672×941**, the size the code expects. If ChatGPT gives a different
  size, keep 16:9 and tell Claude, who will adjust the config.
- **Same chat:** paste the **Style primer** first, then every prompt into the **same ChatGPT chat**, so all
  paintings share one look.
- **No text, no logos:** AI garbles letters. The Strakly logo and all UI are added in code.
- **Blank surfaces stay blank:** screens, cards, labels and billboards must come out plain. Live content goes on
  top of them.
- **Same layout as before:** each prompt keeps its screen, board or empty space in roughly the **same place** as the
  original image, so the overlay corners only need small re-measuring.
- **Transparent PNGs:** if the background doesn't come out transparent, reply: *"Make the background fully
  transparent and give me the PNG."*
- **Brand colours:** the modern touches use Strakly accents, so the live UI blends in. *(Swap these if the
  brand palette is different.)*
  - **Accent:** electric lime `#B4FF00`
  - **Dark:** deep charcoal `#16181D`
  - **Warm:** terracotta `#C8553D`

---

## Style primer (paste first, once)

```
For this whole chat, every image I ask for should share ONE consistent style:
a Neoclassical oil painting of ancient Greece, in the manner of Jacques-Louis David, Lawrence Alma-Tadema and Frederic Leighton.
Warm Mediterranean light, white and cream marble, terracotta, olive green, deep Aegean blue, gold accents.
Athletic, strong, healthy figures with realistic anatomy and dignified poses. Visible fine brushstrokes and a slight aged-varnish feel.
Each painting contains exactly ONE or TWO subtle modern fitness-tech details (smartphone, smartwatch, wireless earbuds, modern sneakers, a glossy card),
whose accent colour is electric lime green (#B4FF00) or deep charcoal.
Never include any readable text, letters, numbers, brand names or logos anywhere.
Always 16:9 landscape.
Reply "ready" and wait for my prompts.
```

---

## `figures.png`: Hero, trainer and member reaching

Transparent background. Split into left/right halves in code (`src/config/models.ts → FIGURES`). The gap
between the fingertips must sit **just right of centre** (around 51% of the width).

```
Create a wide image (16:9, landscape) of TWO separate full-body figures in the Neoclassical style of Jacques-Louis David, with visible brushstrokes and soft dramatic sculptural lighting, like living marble athletes.

Both figures float weightlessly mid-air and reach toward each other, their pointing index fingers almost touching just right of the centre of the image.

LEFT figure: a strong, athletic female coach with dark curly hair tied up in a high bun and a thin gold headband, wearing a short draped cream Greek chiton belted at the waist with a terracotta cord, and modern lime-green running sneakers. Her other hand holds a small bronze kettlebell.

RIGHT figure: a young male athlete with short dark curly hair and a light beard, muscular but natural, wearing a draped deep Aegean-blue himation over one shoulder and modern charcoal training shorts, with lime-green sneakers. A slim modern charcoal smartwatch is on his other wrist.

Keep a clear empty gap between the two bodies (only their fingertips come close). Fully TRANSPARENT background: no landscape, no ground, no shadows, no text, no logos.
```

---

## `scene-2.png`: ✦ After Hours (24/7 check-in)

Transparent background. The starry sky is generated in code (`NightSky` in `Scene.tsx`). The **glowing object
on the left** (around 19% across, 50% down) gets a sparkle glow. Keep it there.

```
Create a wide image (16:9, landscape) in the Neoclassical style of Alma-Tadema, night-time, lit warmly by a single oil lamp, visible brushstrokes.

A young woman athlete with dark braided hair pinned up, shown from the waist up, sitting at a carved marble reception counter on the RIGHT side of the image, turned slightly toward the viewer with a confident half-smile. She wears a sleeveless olive-green Greek training chiton, a towel over one shoulder and a slim lime-green smartwatch. She holds up a modern charcoal smartphone toward the counter as if scanning in; the phone screen is plain dark (blank).

On the LEFT side of the counter: a glowing bronze oil lamp with a warm flame, a pair of small bronze dumbbells, a rolled cream towel and a terracotta water amphora.

Fully TRANSPARENT background: only the woman, the counter and the objects. No sky, no wall, no text, no logos.
```

---

## `scene-3.png`: The Library (optional)

Full background. Floating workout and diet cards will be built in code.

```
Create a wide image (16:9, landscape) in the Neoclassical style of Alma-Tadema, an interior lit by warm late-afternoon light through tall columns, visible brushstrokes.

A Greek gymnasium library: marble shelves on the far left and far right filled with papyrus scrolls and wax tablets. In the centre back, an open colonnade showing a sunlit running track (stadion) in the distance.

On the LEFT, a calm young male trainer with shoulder-length dark wavy hair sits relaxed on a marble bench, wearing a plum-coloured himation over a white chiton, a towel around his neck, looking thoughtfully at the viewer. Modern touch: small white wireless earbuds.

On the RIGHT side, an empty slanted marble reading stand with nothing on it.

Keep the upper middle of the image fairly dark and empty (objects will float there). No text, no logos.
```

---

## `scene-4.png`: ✎ The Front Desk (owner dashboard)

Full background. Live code shows the **Strakly dashboard** on the monitor, and a **weekly class timetable** is
drawn on the board (`StudioScene.tsx`).

```
Create a wide image (16:9, landscape) in the Neoclassical style of Jacques-Louis David and Vermeer's window light, visible brushstrokes.

A strong young woman gym owner with dark hair in a low bun, seen from BEHIND and slightly to the side, sitting at a carved wooden and marble desk in the centre of the image. She wears a terracotta Greek peplos draped over one shoulder and a white linen undershirt. Her right arm is raised, writing with a stylus on a large tilted blank board on the right side of the desk.

On the LEFT side of the desk stands a modern slim black computer monitor, facing the viewer at a slight angle, next to a small bronze kettlebell and an olive branch in a cup.

IMPORTANT: the monitor screen is plain solid dark grey and the board is plain blank off-white. Both completely empty: no text, no drawings.

Background: a heavy deep-red curtain draped across the top and left side, pulled open on the right to reveal a sunlit Greek palaestra (training courtyard) with marble columns, a blue sky and painterly white clouds.

No text, no logos.
```

---

## `scene-5.png`: ☼ Out There (gym website and offers)

Full background. An animated ad runs on the billboard: the gym's website, "Join now", coupons (`BillboardScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of a classical landscape oil painting (like Claude Lorrain), golden-hour light, soft hazy atmosphere, visible brushstrokes, aged varnish feel.

A wide view over a calm deep-blue Aegean bay, soft purple mountains in the far distance, and on the right shore a small white Greek hill town with a marble temple. On the LEFT, a tall umbrella pine in the foreground. On the RIGHT, dark cypress trees and olive bushes. A dirt running path winds across the grassy foreground.

Modern twist: on the right side, standing on the grass, a large modern roadside billboard on a single grey metal pole, facing the viewer at a slight angle. IMPORTANT: the billboard panel is completely blank plain white, with no image and no text.

On the path near the billboard, two ancient Greek runners in short chitons jog past, one glancing up at the billboard.

No text, no logos.
```

---

## `scene-6.png`: ✧ Members Only (membership card)

Transparent background. It floats over a parallax landscape, and a shine sweeps across the card, which shows the member's plan in
code (`MembersScene.tsx`).

```
Create a wide image (16:9, landscape) in the Neoclassical portrait style of Frederic Leighton, smooth skin, soft diffused light, fine glazing and visible brushstrokes.

A young male athlete with short wavy golden-blond hair and a laurel wreath, shown from the waist up, slightly RIGHT of centre, head tilted a little, looking at the viewer with a calm, slightly amused expression. He wears a sage-green Greek chiton fastened at one shoulder with a gold brooch, his athletic shoulder and arm visible, and a towel around his neck.

Modern twist: with his raised LEFT hand (on the left side of the image) he holds up a plain glossy lime-green (#B4FF00) membership card with a small gold chip, showing it to the viewer. There is no text or numbers on the card.

Fully TRANSPARENT background: only the person, no landscape, no plants, no text, no logos.
```

---

## `scene-7.png`: ✺ The Round Table (multi-branch)

Full background. A real-time 3D globe sits on the empty table, with branch pins lighting up (`GlobeScene.tsx`).

```
Create a wide image (16:9, landscape) in the Neoclassical group-portrait style of Jacques-Louis David, rich fabrics, fine detail, soft even light, visible brushstrokes.

Five gym owners from different parts of the world sit side by side behind a long marble table covered with a deep terracotta cloth, facing the viewer, shown from the waist up. All look fit and strong:
- far left: a dignified older man with a grey beard in a deep Aegean-blue himation
- second: a young woman with short black hair in a mustard-gold chiton, athletic shoulders
- centre: a broad-shouldered middle-aged man with a neat moustache in a black-and-gold bordered toga
- fourth: a young man with red hair in a forest-green chiton with a leather training belt
- far right: a young woman with long braids and a gold headband, in a teal and gold draped peplos
Each has one subtle modern touch: a smartwatch, wireless earbuds, a fitness band, a phone, a modern water bottle.

IMPORTANT: the centre of the table, in front of the middle person, is completely EMPTY with clear space above it (a large glowing globe will be placed there).

Background: a dark deep-teal wall with a faint painted night-sky texture and two marble columns. No text, no logos.
```

---

## `scene-8.png`: ⚑ The Rider (member app, progress photo)

Transparent background. It rides in over a starry sky built in code, and the phone fires a camera flash, as if for a progress photo
(`RiderScene.tsx`).

```
Create a wide image (16:9, landscape) in the Neoclassical equestrian style of Jacques-Louis David, glossy oil glazes, soft dramatic light, visible brushstrokes.

A strong, calm young woman athlete with long wavy strawberry-blonde hair, shown from the waist up, riding a majestic white horse. She is slightly LEFT of centre and looks straight at the viewer with a cool, confident expression. She wears a mustard-yellow short Greek chiton with a deep teal cloak over one shoulder and a leather arm guard.

The white horse's head and neck fill the RIGHT side of the image, turned three-quarters toward the viewer, with a thin leather bridle and a flowing silver-white mane.

Modern twist: she wears a lime-green (#B4FF00) headband (plain, no logo) and holds up a matching lime-green smartphone in one hand, as if about to take a photo.

Fully TRANSPARENT background: only the rider and the horse, no landscape, no sky, no text, no logos.
```

---

## `globe-map.png`: optional real map for the globe

Use this for real continents and branch pins. Then set `GLOBE_MAP = "/figures/globe-map.png"` in
`src/components/GlobeScene.tsx`.

```
Create an antique world map in equirectangular projection (exactly 2:1 aspect ratio, e.g. 2048×1024), filling the whole image edge to edge with no border or frame, in the style of an ancient Greek / Hellenistic hand-painted map: aged parchment, ocean in soft Aegean-blue wash, ochre and olive land, fine ink coastlines, faint latitude/longitude grid, a few tiny triremes and sea creatures. No text, no labels, no compass rose, no frame.
```

---

## `scene-9.png`: ❦ The Courtyard (personal training and diet plan)

Full background. The **Strakly mark** glows on the laptop lid, with live stars, a shooting star and fireflies
(`CourtyardScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of Frederic Leighton and Alma-Tadema, soft dusky evening light, muted sage-green and rose tones, smooth glazes and visible brushstrokes.

A long Greek palaestra courtyard: pale marble columns and arches on both sides leading into the distance, potted olive and lemon trees, climbing jasmine, a polished black-and-white marble floor with soft reflections. A rack of bronze dumbbells stands quietly between two columns. The top of the image is open to a deep, dark night sky.

In the centre foreground, two people sit side by side on a low marble bench, turned toward each other in conversation, a personal trainer with a client:
- LEFT: a young male trainer with dark curly hair, wearing a modern oversized dusty-blue linen overshirt over a white tee and loose cream trousers, a towel around his neck. He holds an open modern laptop on his lap, its lid facing the viewer.
- RIGHT: a young woman client with short curly copper hair, in a dusty-rose Greek chiton with a gold-embroidered belt, holding a terracotta water cup.

IMPORTANT: the laptop lid is plain smooth silver with NO logo. No text, no logos anywhere.
```

---

## `scene-10.png`: ◎ Falling Gold (payments)

Full background. The phone screen shows **Strakly payments** counting up ("Fee received ✓") while gold coins rain
down (`FallingGoldScene.tsx`).

```
Create a wide image (16:9, landscape) in the style of Frederic Leighton, moody moonlit night, deep greens and browns, softly glowing skin tones, visible brushstrokes.

A dark Greek garden at night under a dramatic cloudy sky with a faint moon glow. Two slender olive trees with sparse silvery leaves stand on the far LEFT and far RIGHT edges, framing the scene. A few red pomegranates and a bronze discus lie in the dark grass.

In the centre, a strong young woman gym owner with dark wavy hair pinned up with a thin gold circlet, shown from the thighs up, in a dusty-rose satin Greek peplos with gold embroidery at the neckline. Long sheer white silk sleeves billow out to both sides as if caught in the wind. Her head is tilted, gazing up; her LEFT hand is raised open toward the sky, and her RIGHT hand holds up a modern smartphone facing the viewer.

IMPORTANT: the phone screen is plain solid white and completely blank. Keep the upper middle of the sky fairly empty (things will fall from there). No text, no logos.
```

---

## `scene-11.png`: ⚿ The Courier (Strakly Shop delivery)

Full background. A shipping label from a **Strakly Shop** order is printed on the parcel, and a glowing key flies into the
lock (`CourierScene.tsx`). The lion stays because it stands for strength.

```
Create a wide image (16:9, landscape) in the Neoclassical style of Jacques-Louis David, calm dusk light, a soft teal-blue evening sky with a few painterly clouds and faint stars, visible brushstrokes.

A majestic muscular lion with a golden mane walks proudly in profile toward the LEFT, on top of a long carved marble pedestal decorated with a relief frieze of ancient Greek athletes (runners, wrestlers, discus throwers). The lion wears an ornate gold collar and a deep burgundy saddle cloth held by gold-studded leather straps with a small lock.

Modern twist: strapped on top of the saddle cloth is a plain lime-green (#B4FF00) cardboard shipping box with a blank white label rectangle on its front, and beside it a modern charcoal shaker bottle.

On the far LEFT edge, a white marble Greek temple with columns. Keep the upper RIGHT sky fairly empty (a glowing object will float there).

IMPORTANT: the label on the box is completely blank white. No text, no logos.
```

---

## `scene-12.png`: ✍ The Sketch (workout planning)

Full background (aged paper). A floating 3D sepia wireframe shows a **dumbbell or kettlebell study**, with sound waves
coming from the headphones (`SketchScene.tsx`, `SketchCanvas.tsx`).

```
Create a wide image (16:9, landscape) in the style of a red-chalk and sepia ink anatomical study drawing on aged cream paper (like da Vinci's anatomy sheets): fine hatching, soft smudges, faint stains, a few faded illegible scribbles and small sketches of muscles and athletes in motion in the corners.

On the RIGHT side, a young male athlete shown in strict profile facing LEFT, from the chest up, short wavy hair, defined shoulder and neck muscles, drawn in sepia chalk with subtle white highlights. Modern twist: he wears large over-ear headphones, drawn in the same chalk style, with the cable hanging down.

His raised RIGHT hand, in the centre-left of the image, points his index finger upward as if touching something floating just above it.

IMPORTANT: keep the space above his fingertip on the LEFT completely empty paper (an object will float there). No readable text, no logos.
```

---

## After you generate them

1. Save each image into `public/figures/` using the **same file name** (overwrite the old one).
2. Tell Claude which ones are new. Claude will then:
   - re-measure the overlay corners in each `*Scene.tsx`
   - restyle the live overlays as Strakly UI (dashboard, check-in, payments, Shop label)
   - rewrite the page copy, nav and credits for Strakly, and drop the "Dreamscape Edition" naming
   - swap the floating 3D props (vase and bust) for CC0 gym equipment (dumbbell, kettlebell)
   - remove unused assets (`gothic_statue`, the default SVGs)
