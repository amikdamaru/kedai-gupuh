# Panduan membuat aset dengan ChatGPT (17 prompt)

Dibuat otomatis oleh `node tools/ai-referensi.mjs`.

## Cara kerja

1. Kerjakan lembar **sesuai urutan**. Lembar 01 (burger) menjadi **acuan gaya**
   untuk semua lembar berikutnya, jadi ulangi lembar 01 sampai kamu benar-benar suka.
2. Untuk tiap lembar: buka **chat baru** di ChatGPT, upload gambar yang disebutkan,
   lalu tempel prompt-nya (teks dalam kotak).
3. Download hasilnya, lalu simpan ke `tools/ai/hasil/` dengan nama yang disebutkan
   (format PNG/JPG/WebP boleh).
4. Setelah satu atau beberapa lembar tersimpan, jalankan:

   ```
   node tools/ai-import.mjs
   ```

   Skrip ini memotong tiap objek, menyimpannya ke `assets/images/` sebagai `.webp`,
   dan membuat pratinjau di `tools/ai/preview/`. Game langsung memakai gambar baru;
   gambar yang belum diganti tetap memakai SVG lama.
5. Kalau ada objek yang kurang bagus, ulangi prompt lembar itu (atau minta ChatGPT
   memperbaiki objek tertentu), simpan ulang, lalu jalankan import lagi.

## Tips

- Kalau latar hasilnya tidak transparan, tidak apa-apa **asalkan latarnya polos satu warna**.
  Skrip akan menghapusnya otomatis.
- Pastikan setiap objek **tidak saling menempel** dan posisinya mengikuti grid referensi.
  Itu yang dipakai skrip untuk memotong.
- Kalau ChatGPT menambah atau menghilangkan objek, minta: *"Keep exactly the same objects and grid as the reference, redo."*
- ChatGPT punya batas jumlah gambar per beberapa jam. Kalau kena batas, lanjutkan nanti.
- Prompt 1-7 = makanan, minuman, pelanggan. Prompt 8-17 = latar dan peralatan
  (boleh dikerjakan belakangan; selama belum ada, game memakai tampilan lama).

# Bagian A — Makanan, minuman, pelanggan (prompt 1-7)

---

## Prompt 1 — Burger (acuan gaya untuk lembar lain)

**Upload:** `tools/ai/referensi/01-burger.png`

**Prompt:**

```
Redraw every object in this reference sheet as polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Row 1 plus the first object of row 2 are horizontal SIDE-VIEW slices of one burger, drawn flat and wide with the same width so they can be stacked: bottom bun, beef patty, cheese slice with drips, wavy lettuce, thin ketchup layer, top bun with sesame seeds. Then three patties seen from above at an angle: raw (pink with fat specks), cooked (brown with grill marks), burnt (charred black). Then: whole burger bun, lettuce leaf with a tomato slice, cheese slice, red ketchup bottle. Keep EXACTLY the same 13 objects in the same order and the same 5x3 grid positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/01-burger.png`

---

## Prompt 2 — Hotdog

**Upload:** `tools/ai/referensi/02-hotdog.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Row 1: long hotdog bun plain, toasted golden, burnt black; yellow mustard bottle. Row 2: sausage raw pink, grilled with grill marks, burnt black. Row 3: assembled hotdogs in a toasted bun: bun only, bun with sausage, bun with mustard zigzag only, bun with sausage and mustard zigzag. Keep EXACTLY the same 11 objects in the same order and the same 4x3 grid positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/02-hotdog.png`

---

## Prompt 3 — Deep fried

**Upload:** `tools/ai/referensi/03-gorengan.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Row 1: french fries frozen (pale with frost), fried golden, burnt; red paper fries holder empty, and filled with golden fries. Row 2: exactly 4 chicken nuggets frozen, fried golden, burnt; open kraft-paper food box empty, and with 4 golden nuggets. Row 3: one chicken drumstick frozen, fried golden-brown, burnt; open food box with one fried drumstick. Keep EXACTLY the same 14 objects in the same order and the same 5x3 grid positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/03-gorengan.png`

---

## Prompt 4 — Pizza

**Upload:** `tools/ai/referensi/04-pizza.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Pizzas seen exactly from the top. Row 1: raw dough ball, blue bowl of pepperoni slices, blue bowl of pineapple chunks. Row 2: unbaked pizzas (pale dough, tomato sauce, white mozzarella): plain, with 5 pepperoni (4 corners + center of a 3x3 grid), with 4 pineapple pieces (middle of each edge), with both. Row 3: the same four pizzas baked (golden crust, melted bubbly cheese). Topping counts and positions must match the reference exactly. Keep EXACTLY the same 11 objects in the same order and the same 4x3 grid positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/04-pizza.png`

---

## Prompt 5 — Minuman, es krim, UI

**Upload:** `tools/ai/referensi/05-minuman-dessert.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. IMPORTANT: every drink liquid, ice-cream scoop and dispenser color panel must be BRIGHT PURE GREEN (it will be recolored automatically); nothing else may be green except the trash bin. Row 1: empty short glass, empty tall glass, short glass of green drink with a red straw, tall glass of green drink with a red straw (clearly taller and holding more), drink dispenser machine with a green panel. Row 2: empty paper cup with light-blue stripes, empty waffle cone, cup with green soft-serve, cone with green soft-serve, soft-serve machine with a green swirl on top. Row 3: grey-green trash bin with lid, yellow four-point sparkle star, logo: white chef hat above a small burger. Keep EXACTLY the same 13 objects in the same order and the same 5x3 grid positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/05-minuman-dessert.png`

---

## Prompt 6 — Pelanggan (ekspresi normal)

**Upload:** `tools/ai/referensi/06-pelanggan-normal.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Six restaurant customers, bust view (head, shoulders and upper chest), facing forward, friendly smile, big head (about half of the height), simple readable faces at small size. Top row: man with glasses in a blue shirt; woman with glasses and long hair in a purple shirt; man without accessories in a green shirt. Bottom row: woman without accessories in an orange shirt; man with a blue baseball cap in a red shirt; woman with a pink baseball cap and long hair in a yellow-orange shirt. Keep EXACTLY the same 6 objects in the same order and the same 3x2 grid positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/06-pelanggan-normal.png`

---

## Prompt 7 — Pelanggan (ekspresi marah) - edit dari hasil lembar 06

**Upload:** `tools/ai/hasil/06-pelanggan-normal.png` (hasilmu dari lembar 06)

**Prompt:**

```
Edit this image: make all six characters look ANGRY by changing ONLY their eyebrows (angled down toward the nose) and their mouths (a frown). Change nothing else - same characters, faces, hair, accessories, clothes, colors, poses, sizes and positions. Keep the landscape 3:2 format and transparent background (PNG). No text, no extra effects, no anger symbols.
```

**Simpan hasil sebagai:** `tools/ai/hasil/07-pelanggan-marah.png`

# Bagian B — Latar dan peralatan (prompt 8-17)

Untuk latar (8-15), referensinya adalah tangkapan layar tampilan game sekarang:
dipakai sebagai acuan **warna dan posisi meja**. Hasil tidak perlu transparan.

Untuk peralatan (16-17), yang paling penting adalah **posisi slot** (tempat makanan
diletakkan) sama dengan referensi, karena gambarnya akan direntangkan pas ke kotak alat.

---

## Prompt 8 — Latar menu utama

**Upload:** `tools/ai/referensi/08-latar-menu.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Title-screen background for a cute mobile cooking game about a small Indonesian food stall, portrait 2:3. A cozy warm food-stall interior or storefront scene with soft bokeh-like depth. Keep the CENTER area calm and simple: a logo and a big PLAY button will be placed in the middle. Warm cream and orange colors like the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/08-latar-menu.png`

---

## Prompt 9 — Latar antrean pelanggan

**Upload:** `tools/ai/referensi/09-latar-antrean.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background strip for the customer-queue area at the top of a mobile cooking game screen, landscape 3:2. Front view of a warm food-stall dining area wall, flat, no perspective. Across the bottom 13% runs a wooden counter edge (top edge is a straight horizontal line at 87% of the height). Customers will stand in front of it, so NO people, NO furniture in front, NO text. The top third may be cropped on some phones, so keep it simple. Same colors as the reference. No text, no letters, no logos, no UI. Landscape 3:2 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/09-latar-antrean.png`

---

## Prompt 10 — Latar stasiun burger

**Upload:** `tools/ai/referensi/10-latar-burger.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background for the burger station screen of a mobile cooking game, portrait 2:3. A kitchen wall seen straight from the front (flat, no perspective): warm orange and cream checkerboard tiles. Across the bottom 26% of the image runs the front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. Use the same colors as the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/10-latar-burger.png`

---

## Prompt 11 — Latar stasiun hotdog

**Upload:** `tools/ai/referensi/11-latar-hotdog.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background for the hotdog station screen of a mobile cooking game, portrait 2:3. A kitchen wall seen straight from the front (flat, no perspective): soft yellow vertical striped wallpaper. Across the bottom 26% of the image runs the front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. Use the same colors as the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/11-latar-hotdog.png`

---

## Prompt 12 — Latar stasiun gorengan

**Upload:** `tools/ai/referensi/12-latar-gorengan.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background for the deep-fried food station screen of a mobile cooking game, portrait 2:3. A kitchen wall seen straight from the front (flat, no perspective): tan and beige checkerboard tiles. Across the bottom 26% of the image runs the front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. Use the same colors as the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/12-latar-gorengan.png`

---

## Prompt 13 — Latar stasiun pizza

**Upload:** `tools/ai/referensi/13-latar-pizza.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background for the pizza station screen of a mobile cooking game, portrait 2:3. A kitchen wall seen straight from the front (flat, no perspective): warm terracotta-pink brick wall. Across the bottom 26% of the image runs the front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. Use the same colors as the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/13-latar-pizza.png`

---

## Prompt 14 — Latar stasiun minuman

**Upload:** `tools/ai/referensi/14-latar-minuman.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background for the drinks station screen of a mobile cooking game, portrait 2:3. A kitchen wall seen straight from the front (flat, no perspective): light cream checkerboard tiles. Across the bottom 26% of the image runs the front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. Use the same colors as the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/14-latar-minuman.png`

---

## Prompt 15 — Latar stasiun dessert

**Upload:** `tools/ai/referensi/15-latar-dessert.png` (layout & warna) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout and color reference, image 2 is the art-style reference. Paint a new image in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Background for the ice-cream dessert station screen of a mobile cooking game, portrait 2:3. A kitchen wall seen straight from the front (flat, no perspective): pastel pink wall with small polka dots. Across the bottom 26% of the image runs the front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. Use the same colors as the reference. No text, no letters, no logos, no UI. Portrait 2:3 image, fully opaque background (no transparency).
```

**Simpan hasil sebagai:** `tools/ai/hasil/15-latar-dessert.png`

---

## Prompt 16 — Peralatan 1 (grill, nampan, penggorengan, toaster)

**Upload:** `tools/ai/referensi/16-peralatan-1.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Kitchen equipment seen exactly from the top (flat, no perspective). Row 1: a flat-top burger grill plate with 2 square cooking spots; a wooden serving tray with 2 square spots; a deep fryer with 3 wire baskets filled with golden oil. Row 2: a wooden serving tray with 3 square spots; a small sausage grill with 2 tall cooking spots side by side; a bread toaster with 2 wide slots stacked vertically. Keep EXACTLY the same 6 objects in the same order and the same 3x2 grid positions as the reference. Each object must keep the SAME width-to-height proportions as in the reference, and every slot, spot, basket or opening must be at the SAME position and size as in the reference (food will be placed exactly there). Leave those spots empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. No text, no labels, no food, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/16-peralatan-1.png`

---

## Prompt 17 — Peralatan 2 (oven, papan pizza, panel dispenser)

**Upload:** `tools/ai/referensi/17-peralatan-2.png` (layout) + `tools/ai/hasil/01-burger.png` (acuan gaya, hasilmu dari lembar 01)

**Prompt:**

```
Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 in exactly the same art style as image 2: polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, brick red), clean dark-brown hand-inked outline with slightly varying thickness. Flat front/top view, no perspective. Row 1: a brick pizza oven front with a vent strip at the top and one big glowing oven opening; an oval wooden pizza preparation board filling its whole frame. Row 2: a plain light-blue tiled backsplash panel with a metal frame (drink machines will be mounted on it later, keep it empty); a plain pastel-pink tiled backsplash panel with a metal frame (keep it empty). Keep EXACTLY the same 4 objects in the same order and the same 2x2 grid positions as the reference. Each object must keep the SAME width-to-height proportions as in the reference, and every slot, spot, basket or opening must be at the SAME position and size as in the reference (food will be placed exactly there). Leave those spots empty. Every object is fully separate with generous empty space around it - nothing touches or overlaps. No text, no labels, no food, no ground shadows. Landscape 3:2 image, transparent background (PNG).
```

**Simpan hasil sebagai:** `tools/ai/hasil/17-peralatan-2.png`

