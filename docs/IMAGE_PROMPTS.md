# Reform Vital — Image prompts (Rugiet style)

Goal: photos that look **shot on a real camera**, not AI renders — like rugiet.com.
Every image below has an **exact size**. The page frames use the same shape, so nothing stretches or gets cut badly on any device.

## Rules for every prompt (paste at the end of each one)

```
Shot on a full-frame camera, 50mm lens, f/2.8, natural skin texture with pores and fine hairs, real fabric texture, true-to-life colour, subtle film grain, sharp focus on the subject, no blur on the main subject, no plastic skin, no CGI look, no text, no watermark, no extra logos, no distorted hands or fingers, editorial health-brand photography, high dynamic range, ultra high resolution.
```

## Where files go

| Slot | Size (px) | Shape | Save as |
|---|---|---|---|
| Product studio photo | **2400 × 2000** | 6:5 | `public/images/products/{key}-hero.webp` |
| Points portrait | **1200 × 1600** | 3:4 | `public/images/products/people/{key or category}/points.webp` |
| Wide story banner | **2400 × 1200** | 2:1 | `public/images/products/people/{key or category}/story.webp` |
| How-it-works photo | **1200 × 1500** | 4:5 | `public/images/products/people/{key or category}/cta.webp` |

**Product keys:** `semaglutide`, `tirzepatide`, `bpc-157`, `nad`, `glutathione`, `testosterone`, `enclomiphene`, `sildenafil`, `tadalafil`, `finasteride`, `tretinoin`

**Category folders** (one set covers every product in that category):
`weight-management`, `hormone-optimization`, `peptides-and-longevity`, `sexual-wellness`, `hair-loss`, `dermatology`

The page picks the product's own photo first, then the category photo, then an existing site photo. So you can start with just the 6 category sets (18 photos) and add product-specific ones later.

Export as **WebP, quality 85**, exactly the size in the table (crop, don't squash).

---

## 1. Product studio photos — 2400 × 2000 (6:5)

**Attach the real VCO product image as a reference** and tell the tool to keep the label exactly the same. Generators can't spell labels reliably, so never let them redraw the label. If the label comes out wrong, generate the scene with an empty spot and place the real VCO image into it in Photoshop or Canva.

Base prompt (swap the colour and props per product):

```
Professional studio product photograph of the attached Reform Vital {PRODUCT} {vial / bottle / tube}, label kept exactly as in the reference image. Product standing on a seamless {COLOUR} paper backdrop, placed slightly right of centre with generous empty space on the left. Hard directional key light from the upper left creating one crisp, defined shadow to the right, soft fill bounce. {PROPS}. Minimal, bold, confident composition like a premium men's health brand ad. 6:5 landscape, 2400x2000.
```

| Product | Key | Backdrop colour | Props |
|---|---|---|---|
| Semaglutide | `semaglutide` | soft mint green `#E1EEEF` | one sealed insulin syringe lying flat in front |
| Tirzepatide | `tirzepatide` | deep navy `#0B1A2C` (light rim on the vial) | one sealed syringe and a folded white care card |
| BPC-157 | `bpc-157` | pale lavender `#ECE8F6` | small stack of smooth grey stones |
| NAD+ | `nad` | warm sand `#EFE7DA` | a glass of water with morning light through it |
| Glutathione | `glutathione` | pale lavender `#ECE8F6` | a sliced lemon half, soft focus |
| Testosterone | `testosterone` | slate blue `#E4EAF4` | a black kettlebell handle edge in frame |
| Enclomiphene | `enclomiphene` | slate blue `#E4EAF4` | a folded grey t-shirt |
| Sildenafil | `sildenafil` | blush `#F6E8E4` | two espresso cups on a marble slab |
| Tadalafil | `tadalafil` | terracotta `#E9C9B8` | a leather watch strap |
| Finasteride | `finasteride` | warm stone `#EFEAE1` | a wooden comb |
| Tretinoin | `tretinoin` | peach `#F4ECE4` | a white face towel, rolled |

---

## 2. People photos per category

### Weight Management → `people/weight-management/`

**points.webp — 1200 × 1600 (3:4)**
```
Candid portrait of a fit woman in her late 30s in a bright minimalist kitchen, holding a high-protein bowl of grilled chicken, quinoa and greens, relaxed genuine smile looking just off camera. Morning window light from the left, real skin texture, light freckles, grey cotton t-shirt. Clean white and oak interior, shallow depth of field. Vertical 3:4, 1200x1600.
```

**story.webp — 2400 × 1200 (2:1)**
```
Wide editorial photo of a man in his 40s walking up an outdoor stone staircase at sunrise in athletic wear, mid-stride, confident, seen from the side, city park setting with soft haze. Warm low sun, long shadows, lots of open sky on the right half for text. Wide 2:1, 2400x1200.
```

**cta.webp — 1200 × 1500 (4:5)**
```
A woman in her 40s sitting on a sofa at home with a laptop, on a video call with her doctor (doctor visible small on the screen, out of focus), holding a mug, relaxed, natural daylight, cream knit sweater, plants in the background. Vertical 4:5, 1200x1500.
```

### Hormone Optimization → `people/hormone-optimization/`

**points.webp — 1200 × 1600**
```
Portrait of a strong man in his mid-40s in a gym, sitting on a bench between sets, forearms on knees, calm focused look at camera, grey sweat-damp t-shirt, real skin texture, salt-and-pepper stubble. Moody side light from a window, dark concrete background. Vertical 3:4, 1200x1600.
```

**story.webp — 2400 × 1200**
```
Wide shot of a man in his 40s doing a heavy farmer's carry with kettlebells across an industrial gym floor, motion frozen, side view, hard light through tall windows, dust in the light beams, open dark space on the left for text. Wide 2:1, 2400x1200.
```

**cta.webp — 1200 × 1500**
```
Close, candid photo of a man in his 40s at a kitchen counter reading lab results on his phone, coffee in hand, white button shirt with sleeves rolled, soft morning light, modern apartment. Vertical 4:5, 1200x1500.
```

### Peptides & Longevity → `people/peptides-and-longevity/`

**points.webp — 1200 × 1600**
```
Portrait of a healthy woman in her early 50s after an outdoor swim, wet hair slicked back, towel over shoulders, genuine calm smile, natural sun-kissed skin with fine lines visible, ocean softly behind. Golden hour light. Vertical 3:4, 1200x1600.
```

**story.webp — 2400 × 1200**
```
Wide photo of a man and woman in their 50s on a morning trail run along a coastal cliff path, seen from behind and slightly to the side, sunrise haze, athletic but real bodies, open sky on the right for text. Wide 2:1, 2400x1200.
```

**cta.webp — 1200 × 1500**
```
A man in his 40s in a quiet bedroom at dawn sitting on the edge of the bed stretching, white linen sheets, soft blue morning light, peaceful expression, real skin texture. Vertical 4:5, 1200x1500.
```

### Sexual Wellness → `people/sexual-wellness/`

**points.webp — 1200 × 1600**
```
Tasteful portrait of a confident man in his late 30s in a well-tailored navy shirt, leaning on a kitchen island at night, warm tungsten lamp light, slight smile, real skin texture, stubble. Fully clothed, classy, not suggestive. Vertical 3:4, 1200x1600.
```

**story.webp — 2400 × 1200**
```
Wide candid photo of a couple in their 40s laughing together on a restaurant terrace at dusk, warm string lights, glasses of wine, close and affectionate but fully clothed and tasteful. Shallow depth of field, open dark space on the left. Wide 2:1, 2400x1200.
```

**cta.webp — 1200 × 1500**
```
A discreet plain navy delivery box on a doormat outside a modern apartment door, morning light, a man's hand reaching down to pick it up, no logos visible. Vertical 4:5, 1200x1500.
```

### Hair Loss → `people/hair-loss/`

**points.webp — 1200 × 1600**
```
Portrait of a man in his early 30s with thick, healthy, slightly messy hair, running a hand through it, bathroom mirror reflection, soft daylight, white t-shirt, real scalp and skin texture, natural look. Vertical 3:4, 1200x1600.
```

**story.webp — 2400 × 1200**
```
Wide studio photo of a man in his 30s from behind and slightly above showing a full head of healthy hair, dark charcoal backdrop, single hard light from above, navy knit sweater. Open space on both sides. Wide 2:1, 2400x1200.
```

**cta.webp — 1200 × 1500**
```
A man in his 30s taking a photo of the top of his head with his phone in a bright bathroom, focused, white towel on shoulder, natural light. Vertical 4:5, 1200x1500.
```

### Dermatology → `people/dermatology/`

**points.webp — 1200 × 1600**
```
Close beauty portrait of a woman in her late 30s with clear, healthy skin, no heavy makeup, real pores and fine texture visible, hair tied back, soft window light, cream background, calm direct look. Vertical 3:4, 1200x1600.
```

**story.webp — 2400 × 1200**
```
Wide photo of a woman in her 40s applying a small amount of cream to her cheek in front of a bathroom mirror at night, warm vanity light, white robe, real skin, calm routine moment, open space on the right. Wide 2:1, 2400x1200.
```

**cta.webp — 1200 × 1500**
```
A woman in her 30s outdoors on a sunny city street wearing a wide-brim hat and sunglasses, applying sunscreen to her face, candid, bright natural light. Vertical 4:5, 1200x1500.
```

---

## After generating

1. Crop to the exact size in the table (don't resize to a different shape).
2. Export WebP quality 85, under ~400 KB each.
3. Put the file in the folder above with the exact name. No code changes needed: the page picks it up on the next deploy.
