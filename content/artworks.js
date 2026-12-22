/* ============================================================
   GREENLIGHT · content/artworks.js
   The catalog — curated via image research + vision-model QC pass
   (watermark / artifact screening). Titles, photographers, locations
   and stories are illustrative demo copy; photographs are real,
   sourced from the public web via Greenlight's research pipeline.
   Edit freely — the Studio (content manager) edits this at runtime.
   ============================================================ */
const IMG = 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/';

const CATALOG = [
  { id: 'gl-01', t: 'The Red Umbrella', by: 'Mira Tanaka', loc: 'Kyoto, Japan', time: '05:47', cam: 'Sony A7R V · 35mm f/1.4', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Emerald & Crimson', img: IMG + '1404df0f25ac.jpg', w: 980, h: 1470, ed: 'Edition of 150', pd: 29, pp: 69, px: 199,
    story: 'Mira walked the bamboo fence line until the steps and the mist aligned; the red wagasa was her companion\u2019s idea \u2014 one point of crimson in a world of green. Twenty minutes after this frame, the sunburst was gone.' },
  { id: 'gl-02', t: 'The Gardener\u2019s Guest', by: 'Mira Tanaka', loc: 'Ubud, Bali', time: '06:12', cam: 'Canon R5 · 100mm macro', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Deep Emerald', img: IMG + '8650f7458d1f.jpg', w: 3000, h: 2000, ed: 'Edition of 150', pd: 29, pp: 69, px: 199,
    story: 'Three dawns on the same terrace before the garden\u2019s smallest resident climbed the split leaf to inspect the lens. The mantis held its pose for exactly eleven seconds \u2014 long enough for one frame.' },
  { id: 'gl-03', t: 'Cathedral of Fog', by: 'Jonas Lindqvist', loc: 'Dalarna, Sweden', time: '07:22', cam: 'Nikon Z8 · 85mm f/1.8', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Amber & Pine', img: IMG + '247802491d32.jpg', w: 3000, h: 2000, ed: 'Edition of 200', pd: 24, pp: 59, px: 179,
    story: 'Jonas waited inside the fog for the sun to break through the trunks like stained glass. When the beams finally landed, the forest went silent \u2014 even the birds stopped to watch.' },
  { id: 'gl-04', t: 'Still Water Lily', by: 'Mira Tanaka', loc: 'Kyoto, Japan', time: '05:12', cam: 'Hasselblad 907X · 65mm', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Rose & Ink', img: IMG + '803cc367400d.jpeg', w: 5616, h: 3744, ed: 'Edition of 250', pd: 29, pp: 69, px: 199,
    story: 'One bloom, fully lit, in a pond that refused all light. Mira arrived before the gardeners, balanced on the deck\u2019s edge, and let the water go black around a single point of pink.' },
  { id: 'gl-05', t: 'Tokyo Voltage', by: 'Ravi Menon', loc: 'Tokyo, Japan', time: '02:20', cam: 'Sony A1 · 24mm f/1.4', cat: 'automobiles', catLabel: 'Automobiles', pal: 'Neon & Navy', img: IMG + '70dbc5f0af4d.jpeg', w: 4500, h: 2512, ed: 'Edition of 100', pd: 24, pp: 59, px: 179,
    story: 'A night chase through neon-wet streets at 1/13th of a second, panning with the gold-streaked hybrid hypercar as the signage smeared into color. Tokyo after rain is the only studio Ravi needs.' },
  { id: 'gl-06', t: 'Spiral at First Light', by: 'Sofia Marchetti', loc: 'Lake Como, Italy', time: '06:38', cam: 'Canon R5 · 100mm macro', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Green & Silver', img: IMG + '4edff137a783.jpg', w: 816, h: 1456, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A fiddlehead coiled tight as a watch spring, strung with overnight dew. Sofia shot it against the moss bank while the lake was still holding its breath.' },
  { id: 'gl-07', t: 'Understory', by: 'Mira Tanaka', loc: 'Ubud, Bali', time: '16:20', cam: 'Leica SL2 · 50mm f/1.4', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Olive & Shadow', img: IMG + '9b3e4674e536.jpeg', w: 2283, h: 4064, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Banana leaves pushing out of near-total darkness, lit only by a shaft of late sun through the canopy. Metering for the highlights let the shadow side of the garden go to ink.' },
  { id: 'gl-08', t: 'Stripes, Resting', by: 'Amara Okafor', loc: 'Serengeti, Tanzania', time: '16:50', cam: 'Nikon Z9 · 400mm f/2.8', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Sepia & Charcoal', img: IMG + '067e9c65190f.jpeg', w: 4160, h: 6240, ed: 'Edition of 200', pd: 24, pp: 59, px: 179, wildFact: 'No two zebras wear the same stripes — each hide is as individual as a fingerprint.',
    story: 'The herd had moved on; one mare stayed behind in the dust haze, head bowed. Amara desaturated everything but the animal, letting sepia do the remembering.' },
  { id: 'gl-09', t: 'Amber Hour', by: 'Elena Duarte', loc: 'Lisbon, Portugal', time: '18:05', cam: 'Fujifilm GFX 100 II · 120mm', cat: 'products', catLabel: 'Products', pal: 'Amber & Cream', img: IMG + 'a7746099dec1.png', w: 1744, h: 2336, ed: null, pd: 24, pp: 59, px: 179,
    story: 'Two amber flasks on a west-facing sill, five minutes before the light turned. The prismatic refractions on the glass are completely unretouched \u2014 the sun did the styling.' },
  { id: 'gl-10', t: 'Pod & Bud', by: 'Mira Tanaka', loc: 'Ayutthaya, Thailand', time: '06:44', cam: 'Hasselblad 907X · 65mm', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Magenta & Viridian', img: IMG + 'd947e1113ac2.jpeg', w: 4800, h: 7200, ed: null, pd: 19, pp: 49, px: 149,
    story: 'One lotus finishing, one just beginning \u2014 the seed pod and the closed bud framed as a single sentence about time. Shot hand-held from a narrow longboat.' },
  { id: 'gl-11', t: 'Old Growth, Old Light', by: 'Jonas Lindqvist', loc: 'Olympic NP, Washington', time: '07:58', cam: 'Nikon Z8 · 70-200mm', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Amber & Moss', img: IMG + '7ebb4abb5fe2.jpg', w: 3000, h: 4500, ed: 'Edition of 200', pd: 24, pp: 59, px: 179,
    story: 'Five-hundred-year-old firs draped in lichen, the fog deciding which trunk to reveal. Jonas calls these forests \u201cthe slowest theatre on earth\u201d \u2014 he waited four days for this act.' },
  { id: 'gl-12', t: 'Emerald Rim', by: 'Mira Tanaka', loc: 'Singapore', time: '14:05', cam: 'Leica SL2 · 90mm macro', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Lime & Emerald', img: IMG + 'cc7838978853.jpg', w: 3000, h: 2250, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A leaf edge abstracted until it reads as a coastline. Shot at f/11 so the rim stayed lit while the interior folded into deep emerald shadow.' },
  { id: 'gl-13', t: 'Rain Check, 1948', by: 'Ravi Menon', loc: 'Chicago, Illinois', time: '21:15', cam: 'Leica M11 · 35mm · B&W', cat: 'automobiles', catLabel: 'Automobiles', pal: 'Silver & Noir', img: IMG + '4f57a444a7aa.jpg', w: 768, h: 1344, ed: null, pd: 24, pp: 59, px: 179,
    story: 'A forties sedan waiting out a downpour beneath the underpass, one sodium lamp doing the work of a whole lighting crew. Shot monochrome in-camera, grain intact.' },
  { id: 'gl-14', t: 'Hosta Study No. 3', by: 'Sofia Marchetti', loc: 'Lake Como, Italy', time: '07:15', cam: 'Fujifilm GFX 100 II · 63mm', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Forest & Cream', img: IMG + '0843b8ac7d01.jpg', w: 3000, h: 4500, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Shot straight down from a balcony rail, a crowd of hostas with cream margins jostling like gallery-goers. The overcast morning gave the leaves their own softbox.' },
  { id: 'gl-15', t: 'Storm-Lit', by: 'Diego Fuentes', loc: 'Dolomites, Italy', time: '17:45', cam: 'Sony A1 · 135mm f/1.8', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Amber & Slate', img: IMG + 'c66a01de2aae.jpg', w: 3000, h: 2000, ed: 'Edition of 250', pd: 24, pp: 59, px: 179,
    story: 'The last sun of the day igniting a cliff face while a storm cell argues overhead. Diego shot from the saddle between peaks, one eye on the light, one on the sky.' },
  { id: 'gl-16', t: 'Fiddlehead, Unfurling', by: 'Mira Tanaka', loc: 'Kyoto, Japan', time: '06:21', cam: 'Canon R5 · 100mm macro', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Spring Green', img: IMG + 'be496efe7a41.jpeg', w: 2000, h: 1333, ed: 'Edition of 250', pd: 19, pp: 49, px: 149,
    story: 'A single ostrich-fern crozier opening against a taupe morning, with two smaller coils waiting their turn below. Kyoto\u2019s temple gardens prune everything \u2014 except the fiddleheads.' },
  { id: 'gl-17', t: 'Triptych in Cane', by: 'Sofia Marchetti', loc: 'Stockholm, Sweden', time: '10:45', cam: 'Leica SL2 · 35mm', cat: 'wallart', catLabel: 'Wall Art', pal: 'Taupe & Fern', img: IMG + '494ad5e01919.jpg', w: 1400, h: 1400, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A fern-and-ginkgo triptych holding court over a cane armchair \u2014 Sofia\u2019s study in how a green light above a quiet chair changes the whole room\u2019s breathing.' },
  { id: 'gl-18', t: 'Rain on the Creeper', by: 'Sofia Marchetti', loc: 'Lake Como, Italy', time: '17:30', cam: 'Sony A7R V · 90mm macro', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Burgundy & Rain', img: IMG + '970ed6caee05.png', w: 768, h: 1344, ed: 'Edition of 300', pd: 19, pp: 49, px: 149,
    story: 'Virginia creeper turning burgundy after the season\u2019s first real rain, one droplet caught mid-fall from the leaf tip. Sofia braced the tripod through the shower for this one frame.' },
  { id: 'gl-19', t: 'Above the Weather', by: 'Jonas Lindqvist', loc: 'Dolomites, Italy', time: '06:10', cam: 'Nikon Z8 · 70-200mm', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Blue & Gold', img: IMG + '7d56e5a27238.jpg', w: 736, h: 1104, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A two-hour pre-dawn climb to stand where the peak clears the cloud sea. Jonas describes the summit as \u201cthe only place where the forecast is always clear.\u201d' },
  { id: 'gl-20', t: 'Dew Collectors', by: 'Sofia Marchetti', loc: 'Dolomites Foothills, Italy', time: '05:52', cam: 'Canon R5 · 100mm macro', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Lime & Silver', img: IMG + '8106dfdbf536.jpg', w: 3000, h: 4000, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Backlit at dawn, every hair on the leaf holds its own lens of water. A study in how a plant becomes a chandelier if you arrive early enough.' },
  { id: 'gl-21', t: 'Little Bandit', by: 'Amara Okafor', loc: 'Algonquin, Ontario', time: '08:30', cam: 'Nikon Z9 · 400mm f/2.8', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Slate & Green', img: IMG + '843bcbbfc134.jpg', w: 3000, h: 4500, ed: null, pd: 19, pp: 49, px: 149, wildFact: 'A raccoon\u2019s paws are so sensitive it can tell shapes by touch alone — even underwater.',
    story: 'A raccoon holding breakfast with both paws, entirely unbothered by the lens. Amara lay flat in the leaf litter for forty minutes; the bandit never once looked up.' },
  { id: 'gl-22', t: 'Taillights, Wet', by: 'Ravi Menon', loc: 'Houston, Texas', time: '20:40', cam: 'Sony A1 · 135mm f/1.8', cat: 'automobiles', catLabel: 'Automobiles', pal: 'Teal & Amber', img: IMG + '654ec866df0c.jpg', w: 1175, h: 2092, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A rear three-quarter portrait in the rain, the amber taillight glow doing all the talking. Ravi metered for the highlight on the rear deck and let the street dissolve.' },
  { id: 'gl-23', t: 'Way Through the Grove', by: 'Sofia Marchetti', loc: 'Kyoto, Japan', time: '06:05', cam: 'Fujifilm GFX 100 II · 45mm', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Gold & Deep Green', img: IMG + '1e3b6f9352d2.jpg', w: 1024, h: 1024, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Round stone steppers threading a mossy grove while the first sun shafts land between the culms. Sofia stood in exactly one spot until her shoes went green.' },
  { id: 'gl-24', t: 'Goldbanks', by: 'Diego Fuentes', loc: 'Piedmont, Italy', time: '07:05', cam: 'Sony A1 · 24mm f/1.4', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Amber & Slate', img: IMG + '38df8f0ee039.jpg', w: 1024, h: 1024, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Fog banks laid across the hills like ingots in a vault, bare trees keeping watch above the deposit. A long-lens stack of four frames, blended by hand.' },
  { id: 'gl-25', t: 'The Sideboard Exhibit', by: 'Sofia Marchetti', loc: 'Copenhagen, Denmark', time: '11:20', cam: 'Leica SL2 · 50mm', cat: 'wallart', catLabel: 'Wall Art', pal: 'Terracotta & Cream', img: IMG + 'cb606a7441ff.jpg', w: 2000, h: 2000, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Two botanical prints leaning casually on a mid-century sideboard, pampas grass doing the supporting act. Proof that a gallery needs no nails \u2014 only good light.' },
  { id: 'gl-26', t: 'Fir & Peach', by: 'Jonas Lindqvist', loc: 'Lapland, Finland', time: '05:40', cam: 'Nikon Z8 · 85mm', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Peach & Fir', img: IMG + '4056f3c92504.jpg', w: 1456, h: 816, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Spruce silhouettes wading through peach fog at first light. The color is not a grade \u2014 Lapland simply does this for eleven minutes a year.' },
  { id: 'gl-27', t: 'Amber Meridian', by: 'Diego Fuentes', loc: 'Val d\u2019Orcia, Italy', time: '06:33', cam: 'Sony A1 · 70-200mm', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Amber & Viridian', img: IMG + 'eb1259894513.jpeg', w: 3803, h: 5716, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Tuscan ridgelines trading places in the mist, firs and oaks holding the darker notes. Diego shot sixty frames; only this one kept all seven layers separate.' },
  { id: 'gl-28', t: 'Two Friends', by: 'Amara Okafor', loc: 'Ngorongoro, Tanzania', time: '17:10', cam: 'Nikon Z9 · 600mm · B&W', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Charcoal & White', img: IMG + 'de6ae232a9ce.jpg', w: 1800, h: 1200, ed: null, pd: 19, pp: 49, px: 149, wildFact: 'Herd mates rest head-to-back so the pair keeps eyes on every direction.',
    story: 'One zebra resting its head across another\u2019s back as the day wound down. Amara kept the monochrome conversion honest \u2014 stripes, after all, invented it.' },
  { id: 'gl-29', t: 'Sea of Quiet', by: 'Jonas Lindqvist', loc: 'Lofoten, Norway', time: '04:55', cam: 'Nikon Z8 · 24-120mm', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Slate & Powder', img: IMG + 'ef3a81fb4ce2.jpeg', w: 3000, h: 4000, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A sea of cloud filling the valleys while dark treetops hold the foreground. Jonas hiked through the night to be above the tide when the sun finally came up.' },
  { id: 'gl-30', t: 'Ridgeline Waking', by: 'Jonas Lindqvist', loc: 'J\u00e4mtland, Sweden', time: '06:50', cam: 'Hasselblad 907X · 38mm', cat: 'landscapes', catLabel: 'Landscapes', pal: 'Sepia & Cream', img: IMG + 'f5f2c9017745.jpeg', w: 1260, h: 709, ed: null, pd: 19, pp: 49, px: 149,
    story: 'The sun\u2019s first disagreement with the fog, fought over a Swedish ridgeline. Sepia-toned in the morning haze itself \u2014 the film of the atmosphere, not the grade.' },
  { id: 'gl-31', t: 'The Straw Hat', by: 'Mira Tanaka', loc: 'Kyoto, Japan', time: '07:31', cam: 'Sony A7R V · 24mm f/1.4', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Teal & Alabaster', img: IMG + 'ab324f676707.jpg', w: 1440, h: 1920, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A lone figure in white and a straw hat dissolving into the tall grove at Arashiyama. Mira exposed for the sky so the bamboo would keep its blue-green hush.' },
  { id: 'gl-32', t: 'Stone & Leaf', by: 'Mira Tanaka', loc: 'Kyoto, Japan', time: '06:55', cam: 'Hasselblad 907X · 38mm', cat: 'botanicals', catLabel: 'Botanicals', pal: 'Moss & Scarlet', img: IMG + 'b75839469481.jpg', w: 768, h: 1344, ed: null, pd: 19, pp: 49, px: 149,
    story: 'Stepping stones crossing a mirror-still temple pond, one red maple leaf adrift in the foreground. The gardeners rake everything \u2014 the leaf was a gift from the wind.' },
  { id: 'gl-33', t: 'Bezel & Spray', by: 'Elena Duarte', loc: 'Lisbon, Portugal', time: '15:10', cam: 'Fujifilm GFX 100 II · 120mm macro', cat: 'products', catLabel: 'Products', pal: 'Steel & Ice', img: IMG + 'd82c31ba3073.jpg', w: 1456, h: 816, ed: null, pd: 24, pp: 59, px: 179,
    story: 'A dive chronograph beaded with spray from a water-bomb test, its parts scattered like a still from a workshop dream. Elena lit the droplets from below to keep the steel cold.' },
  { id: 'gl-34', t: 'Aperture Study', by: 'Elena Duarte', loc: 'Lisbon, Portugal', time: '11:35', cam: 'Leica SL2 · 90mm macro', cat: 'products', catLabel: 'Products', pal: 'Silver & Ink', img: IMG + 'be582c2fdf24.jpeg', w: 1260, h: 709, ed: null, pd: 19, pp: 49, px: 149,
    story: 'A fifty-year-old rangefinder, its distance scale worn to silver by a lifetime of thumbs. Elena lit it the way its first owner would have \u2014 one window, one afternoon.' },
  { id: 'gl-35', t: 'Filigree No. 7', by: 'Elena Duarte', loc: 'Porto, Portugal', time: '16:20', cam: 'Fujifilm GFX 100 II · 120mm macro', cat: 'products', catLabel: 'Products', pal: 'Gold & Umber', img: IMG + '3b41a4c1e4fe.jpg', w: 2000, h: 2000, ed: 'Edition of 250', pd: 24, pp: 59, px: 179,
    story: 'A gold filigree band resting on bark, shot at f/8 so every scroll survives. One LED, one reflector, and forty minutes of focus stacking.' },
  { id: 'gl-36', t: 'The Amber Sovereign', by: 'Amara Okafor', loc: 'Masai Mara, Kenya', time: '06:32', cam: 'Nikon Z9 · 600mm f/4', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Gold & Shadow', img: IMG + '5c417e6f1bfb.jpg', w: 3000, h: 3750, ed: 'Edition of 100', pd: 24, pp: 59, px: 179, wildFact: 'A lion\u2019s roar carries as far as eight kilometres on a still night.',
    story: 'The pride had eaten and folded into shade; the queen stayed at the edge of the dark to watch the plain. Amara held the frame until the amber eye found hers \u2014 two seconds of stillness, then gone.' },
  { id: 'gl-37', t: 'The Grey Procession', by: 'Amara Okafor', loc: 'Amboseli, Kenya', time: '17:40', cam: 'Sony A1 · 400mm f/2.8', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Dust & Slate', img: IMG + '07d65a3dd5bd.jpg', w: 2121, h: 1414, ed: 'Edition of 150', pd: 24, pp: 59, px: 179, wildFact: 'Elephants talk in rumbles below human hearing \u2014 the ground carries them for kilometres.',
    story: 'Sixteen grey giants walking out of the dust straight toward the lens. Amara stood her ground at the last responsible metre \u2014 \u201cthey decide the distance,\u201d she says \u2014 and let their breath fog the glass.' },
  { id: 'gl-38', t: 'Necking, Gently', by: 'Amara Okafor', loc: 'Serengeti, Tanzania', time: '06:48', cam: 'Nikon Z9 · 220mm', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Amber & Viridian', img: IMG + '48e634cc84c5.jpg', w: 1067, h: 1601, ed: null, pd: 19, pp: 49, px: 149, wildFact: 'A giraffe sleeps about two hours a night \u2014 almost always standing up.',
    story: 'Two Masai bulls crossing necks in the first gold of the morning \u2014 not fighting, negotiating. Amara shadowed the pair for an hour before they stopped, at once, like a held breath.' },
  { id: 'gl-39', t: 'The Winter Gaze', by: 'Amara Okafor', loc: 'Hokkaido, Japan', time: '08:05', cam: 'Canon R5 · 600mm f/4', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Frost & Amber', img: IMG + '158d8b4e735d.jpeg', w: 4160, h: 6240, ed: null, pd: 24, pp: 59, px: 179, wildFact: 'A red fox can hear a mouse moving under two metres of snow.',
    story: 'Twenty below zero, and the fox walked the frost line straight to the lens. It held Amara\u2019s gaze for nine full seconds \u2014 the longest contract between photographer and wild thing she has ever signed.' },
  { id: 'gl-40', t: 'The Silent One', by: 'Amara Okafor', loc: 'Häme, Finland', time: '15:52', cam: 'Sony A1 · 600mm f/4', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Umber & Ember', img: IMG + 'dbc0d36ba537.jpg', w: 3000, h: 4000, ed: 'Edition of 150', pd: 24, pp: 59, px: 179, wildFact: 'Serrated wing feathers let an owl arrive without a single sound.',
    story: 'An eagle-owl that chose not to be seen \u2014 which is exactly how Amara found it. One orange eye open in the last blue of a Finnish afternoon, the forest holding its breath around the branch.' },
  { id: 'gl-41', t: 'Monsoon Monarch', by: 'Amara Okafor', loc: 'Ranthambore, India', time: '07:12', cam: 'Nikon Z9 · 400mm f/2.8', cat: 'wildlife', catLabel: 'Wildlife', pal: 'Gold & Viridian', img: IMG + '3cf406626ad2.jpeg', w: 6000, h: 4000, ed: 'Edition of 100', pd: 24, pp: 59, px: 179, wildFact: 'A tiger\u2019s stripes reach the skin \u2014 even shaved, it stays striped.',
    story: 'A dominant male wading chest-deep through a monsoon channel, watching the far bank the whole way across. Amara shot from an open jeep in the rain \u2014 \u201cthe stripes,\u201d she says, \u201cdo the composition for you.\u201d' },
];

const CATEGORY_LABELS = {
  botanicals: 'Garden Wonders',
  automobiles: 'Wheels & Whistles',
  products: 'Curious Things',
  wallart: 'Cosy Corners',
  landscapes: 'Faraway Places',
  wildlife: 'Wildwood Friends',
};

/* dominant artwork colours and story-world category names */
const DOMINANT = {
  'gl-01': '#7c7c3b', 'gl-02': '#85a93b', 'gl-03': '#595f4e', 'gl-04': '#ad7f6d', 'gl-05': '#234e71',
  'gl-06': '#4b7a10', 'gl-07': '#5f5b2c', 'gl-08': '#614936', 'gl-09': '#95613c', 'gl-10': '#a18996',
  'gl-11': '#8d8174', 'gl-12': '#3f7846', 'gl-13': '#5b5b5b', 'gl-14': '#334c28', 'gl-15': '#ccb497',
  'gl-16': '#8c876e', 'gl-17': '#9d8f80', 'gl-18': '#622234', 'gl-19': '#b97e47', 'gl-20': '#708e3e',
  'gl-21': '#8ca18e', 'gl-22': '#44697e', 'gl-23': '#79826b', 'gl-24': '#ba884e', 'gl-25': '#8e6b48',
  'gl-26': '#ca8f61', 'gl-27': '#9f7451', 'gl-28': '#848484', 'gl-29': '#5f758b', 'gl-30': '#a19386',
  'gl-31': '#619773', 'gl-32': '#b3b180', 'gl-33': '#728b94', 'gl-34': '#4c4c4c', 'gl-35': '#917f6a',
  'gl-36': '#805f44', 'gl-37': '#b1a184', 'gl-38': '#b78547', 'gl-39': '#97a2af', 'gl-40': '#96867a', 'gl-41': '#7a5d4c',
};
CATALOG.forEach((i) => {
  i.c1 = DOMINANT[i.id] || '#46d68c';
  i.catLabel = CATEGORY_LABELS[i.cat] || i.catLabel;
});

export { IMG, CATALOG, DOMINANT };
