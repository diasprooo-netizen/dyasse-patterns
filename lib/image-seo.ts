import type { Product } from '@/types/product'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, productDisplayTitle } from '@/lib/seo'

// Cover descriptions are grounded in the published catalog's actual product designs.
// Other gallery slides intentionally avoid claiming a camera angle or feature that
// hasn't been verified for that particular asset.
const coverAltBySlug: Record<string, string> = {
  // 27 December 2026: visually inspected previously generic catalog covers.
  "adult-crochet-sandals-pattern-pdf-pearl-flower-crochet-shoes-rubber-sole-summer-footwear":
    "beige open-loop crochet adult sandals with large flowers and pearl-like centers",
  "amigurumi-carrot-pattern-pdf-crochet-carrot-keychain-kawaii-veggie-plush-tutorial":
    "orange crochet carrot amigurumi with green leafy top and small black eyes",
  "baby-booties-crochet-pattern-pdf-floral-mary-jane-baby-shoes":
    "yellow crochet Mary Jane booties with tiny pastel flowers and square gold-tone buckles",
  "baby-giraffe-amigurumi-pattern-pdf-overalls-plush-toy-crochet-tutorial-english-nursery-gift":
    "yellow crochet baby giraffe with brown muzzle, hooves and brown overalls",
  "baby-mary-jane-booties-crochet-pattern-pdf-yellow-ribbon-t-strap-shoes-0-3m":
    "pale yellow crochet T-strap baby booties with ribbon bows and sparkling centers",
  "baby-mary-jane-espadrille-booties-crochet-pattern-pdf-summer-baby-shoes-heart-charm-0-6m":
    "red crochet Mary Jane baby booties with tan soles, gold heart charms and ankle straps",
  "beaded-bag-pattern-pdf-leopard-crystal-kiss-lock-clutch-evening-purse-tutorial":
    "leopard-print beaded handbag with black and gold spots, curved handle and clasp frame",
  "beaded-crochet-slipper-pattern-pdf-adult-women-lattice-house-shoes-red-slippers-tutorial":
    "burgundy crochet adult slippers with rows of small gold-colored bead accents",
  "beaded-flap-bag-pattern-pdf-structured-black-purse-tutorial":
    "structured black beaded flap purse with curved top handle, long strap and decorative bow",
  "beginner-knit-beanie-pattern-pdf-adult-everyday-hat":
    "pattern cover showing a gray knitted beanie with ribbed folded brim, beside yarn and needles",
  "beginner-reversible-scarf-cowl-knitting-pattern-bundle-pdf-download":
    "pattern bundle cover depicting a gray and cream cowl and scarf with prominent braided motifs",
  "boho-skullcap-crochet-pattern-pdf-sequin-mesh-hair-net-cowrie-shell-festival-cap-tutorial":
    "brown open-mesh crochet skullcap edged with white shell and gold-colored star charms",
  "cable-knit-hat-and-scarf-pattern-bundle-pdf-advanced-winter-set":
    "schematic illustration of a folded-rib cable hat and rib-ended five-column cable scarf knitting pattern bundle",
  "cable-knit-hat-pattern-pdf-textured-beanie-with-ribbed-brim":
    "pattern cover showing gray, cream and brown cable-knit beanies with folded ribbed brims",
  "cable-knit-headband-pattern-braided-ear-warmer-pdf-for-beginner-knitters":
    "cream knit headband with central crossing cable braid and textured edges",
  "cable-knit-headband-pattern-pdf-advanced-saxon-braid-ear-warmer":
    "cream knitted headband with raised interlaced braid cable framed by narrow textured edges",
  "cable-knit-scarf-pattern-pdf-advanced-reversible-braided-winter-scarf-with-charts":
    "ivory ribbed cable knit scarf with raised braided motifs on an illustrated pattern cover",
  "cable-knit-scarf-pattern-pdf-easy-textured-winter-scarf":
    "cream knitted scarf with raised braided cables and broad ribbed ends",
  "christmas-tree-keychain-crochet-pattern-pdf-mini-holiday-tree-ornament-festive-crochet-pattern":
    "pattern cover showing a small green crochet Christmas tree keychain with yellow star and colorful bead decorations",
  "chunky-crochet-backpack-pattern-pdf-structured-drawstring-mochila":
    "three chunky crochet backpacks in cream, pink and sage with flaps and drawstrings",
  "chunky-infinity-scarf-knitting-pattern-pdf-easy-bulky-yarn-cowl-beginner-circular-knit-tutorial":
    "pattern cover showing a cream chunky knitted infinity scarf looped around a model",
  "chunky-twisted-headband-knitting-pattern-pdf-bulky-yarn-ear-warmer-no-curl-beginner-tutorial":
    "gray knitted headband with a wide textured fabric and central front twist, worn on a model",
  "cowl-knitting-pattern-pdf-ribbed-neck-warmer-3-sizes-beginner-instant-download":
    "gray ribbed knit cowl worn around the neck beside its illustrated PDF cover",
  "crochet-baby-beanie-pattern-pdf-pink-ribbed-pom-baby-hat-newborn-winter-cap-tutorial":
    "pink crochet baby beanie with pompom, ribbed edge and taupe and white stripes",
  "crochet-baby-booties-pattern-blue-white-newborn-shoes-0-3-months-pdf-download":
    "blue and white crochet newborn booties with tall white cuffs and blue ribbon bows",
  "crochet-baby-booties-pattern-mary-jane-girl-shoes-pdf-easy-0-6-months-tutorial":
    "white crochet baby Mary Jane booties with coral straps and dotted white bows",
  "crochet-baby-booties-pattern-pdf-ballerina-shoes-and-headband-set-with-satin-bow":
    "pink crochet baby ballerina shoes decorated with large satin bows",
  "crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download":
    "red crochet Mary Jane booties with red bows and sparkling white centers",
  "crochet-baby-booties-pattern-pdf-rainbow-moccasin-shoes-easy-0-6-months-tutorial":
    "cream crochet baby moccasins with rainbow-striped toes and cream bows",
  "crochet-baby-booties-pattern-pdf-rainbow-toe-prewalker-shoes-lace-tie-newborn-tutorial":
    "white crochet baby booties with pastel rainbow appliques and tied ankle straps",
  "crochet-baby-booties-pattern-pdf-ribbed-infant-shoes-daisy-bow-tutorial-3-sizes":
    "light blue ribbed crochet baby booties with dotted ribbon bows and daisy centers",
  "crochet-baby-booties-pattern-plum-flower-slippers-pdf-download":
    "deep plum crochet baby booties with pink cuff edging and pink flower appliques",
  "crochet-baby-booties-pattern-ribbed-puff-cuff-slippers-0-6-months-pdf":
    "tan crochet baby booties with pink cuffs and textured soles",
  "crochet-baby-booties-pattern-t-bar-shoes-tutorial-star-bow-infant-3-6m-pdf-download":
    "white crochet T-bar baby booties with tan soles and translucent star-patterned bows",
  "crochet-baby-boots-pattern-pdf-two-tone-winter-booties-buckle-strap-infant-shoes-tutorial":
    "cream and brown crochet baby boots with rolled cuffs and mustard buckle accents",
  "crochet-baby-dress-pattern-off-shoulder-ombre-skirt-frock-set-pdf-download":
    "purple and coral ombre crochet baby dress with white bodice, scalloped neckline and matching bow accessories",
  "crochet-baby-espadrilles-pattern-pdf-mesh-toe-newborn-sandals-tutorial-diy-infant-gift":
    "beige crochet baby espadrille booties with a square mesh toe and heel tab",
  "crochet-baby-loafer-pattern-pdf-red-navy-button-strap-slippers-classic-infant-shoes-tutorial":
    "pattern cover showing red and navy crochet baby loafers with cream side buttons",
  "crochet-baby-sandal-pattern-pdf-rainbow-boho-structured-shoes-tutorial":
    "beige crochet baby sandal with rainbow front straps and a pink ankle buckle strap",
  "crochet-baby-sandals-pattern-blue-heart-buckle-open-toe-thong-pdf-download":
    "blue crochet baby flip-flop sandals with tan soles and plush white heart decorations",
  "crochet-baby-sandals-pattern-pdf-black-platform-t-strap-shoes-gold-stud-buckle-tutorial":
    "black crochet open-toe platform T-strap sandals with gold-tone studs and buckles",
  "crochet-baby-sandals-pattern-pdf-boho-booties-pink-bow-summer-shoes-newborn-gift":
    "taupe crochet baby sandals with pink tied bows and side buckles",
  "crochet-baby-sandals-pattern-pdf-butterfly-t-strap-shoes-double-sole-couture-tutorial":
    "pink crochet T-strap baby sandals with butterfly embellishments and golden bead trim",
  "crochet-baby-sandals-pattern-pdf-criss-cross-platform-sole-tutorial":
    "beige crochet platform sandals with pink soles, multicolor crossing straps and ankle ties",
  "crochet-baby-sandals-pattern-pdf-fuchsia-bow-buckle-strap-baby-girl-summer-shoes-tutorial":
    "fuchsia crochet baby sandals with large bows, pale insoles and gold-tone accents",
  "crochet-baby-sandals-pattern-pdf-lattice-toe-infant-shoes-tutorial-pink-and-blue":
    "blue and pink crochet baby lace-up sandals with openwork toes, shown as two pairs",
  "crochet-baby-sandals-pattern-pdf-nautical-t-strap-color-block-double-sole-tutorial":
    "navy, white and rust crochet baby sandals with striped straps and round decorative buttons",
  "crochet-baby-sandals-pattern-pdf-pearl-princess-booties-double-sole-and-buckle-tutorial":
    "white crochet baby sandals with pink heart accents, pearl-like trims and gold-tone buckles",
  "crochet-baby-sandals-pattern-pdf-rainbow-bow-infant-shoes-tutorial":
    "tan crochet baby sandals with bright rainbow bows and tied ankle straps",
  "crochet-baby-sandals-pattern-pdf-red-beige-criss-cross-double-sole-tutorial":
    "red crochet baby sandals with criss-cross front straps and tan soles",
  "crochet-baby-sandals-pattern-pdf-rust-criss-cross-infant-shoes-double-sole-buckle-tutorial":
    "rust orange crochet criss-cross baby sandals with pale insoles and metal buckles",
  "crochet-baby-sandals-pattern-pdf-strappy-gladiator-booties-summer-newborn-gift":
    "tan crochet gladiator baby sandals with woven front straps and side buckles",
  "crochet-baby-sandals-pattern-pdf-teddy-bear-double-sole-tutorial":
    "navy and tan crochet baby sandals with teddy bear faces and side buttons",
  "crochet-baby-sandals-pattern-red-beige-braided-toe-shoes-pdf-download":
    "brown crochet baby sandals with red trim, braided red and white toe straps, and side buttons",
  "crochet-baby-set-pattern-pdf-pink-teddy-bear-hat-and-sandals":
    "pink crochet baby bear hat and matching booties with brown teddy faces",
  "crochet-baby-shoes-pattern-pdf-mary-jane-booties-double-sole-and-headband":
    "taupe crochet baby Mary Jane shoes with shell-textured toes beside a matching flower headband",
  "crochet-baby-slides-pattern-pdf-sporty-striped-baby-sandals-double-sole-elastic-strap-tutorial":
    "black crochet baby slide sandals with red stripes, dark front accents and white heel straps",
  "crochet-baby-slides-pattern-pdf-sporty-summer-infant-sandals-double-sole-tutorial":
    "beige crochet baby slide sandals with black heel straps and lightning bolt appliques",
  "crochet-baby-sneaker-pattern-pdf-high-top-booties-retro-lace-up-baby-shoes-tutorial":
    "dark green crochet high-top baby sneakers with cream laces, toes and circular star patches",
  "crochet-baby-sneakers-pattern-pdf-forest-green-wrap-strap-booties-modern-infant-shoes-tutorial":
    "forest green crochet baby sneakers with wrap-around straps and light side buttons",
  "crochet-ballerina-flats-baby-shoes-pattern-pdf-flower-pearl-slippers-tutorial":
    "pink crochet baby ballerina slippers with flower embellishments and translucent ribbon bows",
  "crochet-bee-pattern-pdf-bumblebee-amigurumi-toy-baby-shower-gift-download":
    "yellow and black crochet bumblebee amigurumi with white wings and pink flower accent",
  "crochet-bucket-bag-pattern-pearl-strap-drawstring-purse-pdf-download":
    "white openwork crochet bucket bag with a drawstring top and pearl-like bead handle and long strap",
  "crochet-butterfly-bow-pattern-pdf-ribbed-hair-bow-applique-two-tone-baby-headband-clip":
    "cream crochet butterfly bow applique with burgundy borders and center",
  "crochet-cat-keychain-pattern-pdf-chubby-amigurumi-bag-charm-kawaii-plush-tutorial":
    "white crochet cat keychain with pink whiskers, beige crossbody bag and silver ring",
  "crochet-chicken-egg-basket-pattern-pdf-chunky-easter-hen-kitchen-decor":
    "yellow crochet hen-shaped basket with red comb and a raised tail, holding eggs",
  "crochet-clutch-bag-pattern-emerald-ribbed-dumpling-evening-purse-pdf-download":
    "emerald green gathered crochet clutch with curved beaded handle and gold-tone chain",
  "crochet-clutch-bag-pattern-pdf-metallic-gold-dumpling-evening-purse-flex-frame-tutorial":
    "gold-colored textured crochet clutch with rounded folded side panel",
  "crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial":
    "purple metallic crochet clutch with gold-tone flex frame on an illustrated pattern cover",
  "crochet-cockatiel-pattern-pdf-amigurumi-bird-pair-parrot-plush-tutorial-pet-lover-gift":
    "two gray and yellow crochet cockatiels with crests and orange cheeks",
  "crochet-gladiator-sandal-pattern-pdf-sage-green-boho-footwear-pre-made-sole-tutorial":
    "sage green crochet gladiator sandals with three front straps and dark soles",
  "crochet-hair-bandana-pattern-pdf-gold-mesh-headscarf-tutorial-boho-triangle-kerchief-summer-festival":
    "golden open-mesh crochet triangle bandana with thin ties",
  "crochet-hobo-bag-pattern-pdf-geometric-origami-shoulder-purse-tutorial":
    "cream origami-style crochet hobo purse with dark stripes and a wide integrated handle",
  "crochet-hobo-tote-bag-pattern-pdf-raffia-tote-with-integrated-handles":
    "taupe textured crochet hobo tote with integrated oval hand opening and small label",
  "crochet-mesh-skullcap-pattern-pdf-beaded-hair-net-boho-headpiece":
    "white open-mesh skullcap with long colorful beaded fringe",
  "crochet-micro-bag-pattern-pdf-mini-tote-earbud-pouch-tutorial":
    "three tiny pink, cream and olive crochet earbud pouches with straps and button closures",
  "crochet-pineapple-keychain-pattern-pdf-tropical-fruit-bag-charm-mini-pineapple-crochet-digital-downl":
    "yellow textured crochet pineapple keychain with green leaves and a silver ring",
  "crochet-rose-bag-pattern-3d-floral-clutch-with-gold-o-ring-handles-pdf":
    "deep red crochet rose-shaped clutch with layered petals and gold-tone ring handles",
  "crochet-sandals-pattern-pdf-adult-mandala-t-strap-boho-shoes-for-pre-made-sole":
    "burgundy crochet T-strap sandals with round mandala toe motifs and black insoles",
  "crochet-sandals-pattern-pdf-royal-blue-adult-summer-shoes-pre-punched-rubber-sole-tutorial":
    "royal blue crochet adult sandals with black insoles and ankle straps",
  "crochet-shell-bandana-pattern-pdf-lace-triangle-headscarf-boho-hair-kerchief-tutorial":
    "four lace crochet triangle bandanas in blue, red, green and white",
  "crochet-sling-bag-pattern-cloud-puff-stitch-phone-pouch-pdf-download":
    "cream puff-textured crochet mini shoulder purse with gold-tone chain and clasp",
  "crochet-slipper-pattern-pdf-white-rust-honeycomb-adult-footwear-cozy-indoor-shoes-tutorial":
    "white crochet slippers with burgundy open honeycomb-patterned panels and edging",
  "crochet-sunflower-pattern-pdf-potted-plant-amigurumi-easy-floral-desk-decor-gift":
    "yellow crocheted sunflower on a green stem with leaf and brown flowerpot",
  "crochet-watermelon-baby-sandals-pattern-pdf-hot-pink-double-sole-shoes-with-floral-headband":
    "pink and green watermelon crochet baby sandals beside a matching flower headband",
  "crying-duck-crochet-pattern-pdf-chunky-chenille-amigurumi-plush-easy-duck-toy-tutorial":
    "yellow crochet duck amigurumi with an orange beak and white embroidered tears",
  "easy-cowl-knitting-pattern-pdf-beginner-one-stitch-repeat-neck-warmer-quick-gift-project":
    "pattern cover showing a beige textured knitted cowl with overlapped front fold",
  "fingerless-gloves-knitting-pattern-pdf-chunky-cable-mitts-for-typing":
    "cream cable-knit fingerless mitts worn while holding a mug and phone",
  "golden-crystal-beaded-clutch-pattern-right-angle-weave-evening-purse-pdf-download":
    "gold-colored beaded rectangular clutch with chevron pattern and round ring handle",
  "heart-cable-scarf-knitting-pattern-pdf-romantic-winter-scarf-with-charts-and-fringe":
    "pattern cover showing an ivory knitted scarf with raised heart-shaped cable motifs and fringe",
  "kawaii-crochet-pencil-case-pattern-zipper-pouch-pdf":
    "cream, yellow and pink crochet pencil pouch with a smiling face and pink zipper",
  "knit-scarf-patterns-bundle-pdf-2-beginner-reversible-winter-scarves-easy-gift-knitting-patterns":
    "pattern bundle cover showing two gray textured knit scarf designs",
  "knitted-sewing-kit-pattern-pdf-modern-travel-organizer-tri-fold-hussif-needle-case-tutorial":
    "open taupe knitted travel sewing organizer with scissors, needle holder and thread spools",
  "knitting-pattern-bundle-pdf-twisted-no-curl-headband-and-chunky-infinity-scarf-beginner-winter-set":
    "pattern bundle cover showing a cream textured front-twist headband and loop scarf",
  "mini-crochet-heart-ring-keychain-pdf-pattern-tiny-bag-charm":
    "mustard crochet ring keychain with a small blue heart and silver split ring",
  "mini-penguin-crochet-pattern-pdf-kawaii-amigurumi-toy-tiny-chubby-plush-tutorial":
    "small gray and white crochet penguin with yellow feet and beak",
  "miniature-woven-basket-pattern-daisy-trim-pearl-handle-pdf-download":
    "green woven mini basket with rounded handle and row of white daisy embellishments",
  "mint-crochet-baby-booties-pattern-t-strap-newborn-shoes-tutorial-pdf-download":
    "mint green crochet T-strap booties with satin bows and round side buttons",
  "mommy-and-me-headband-knitting-pattern-modern-twist-rib-matching-set-pdf-download":
    "pattern cover with a mother and child wearing matching gray ribbed front-twist headbands",
  "mustard-mesh-crochet-tote-bag-pattern-pdf-macrame-cord-market-bag-beach-shoulder-purse-tutorial":
    "mustard yellow open-mesh crochet tote with long handles and tassel accent",
  "navy-blue-pearl-bow-baby-sandals-crochet-pattern-double-sole-headband-set-pdf":
    "navy crochet baby sandals with large bows and pearl-like centers beside a matching headband",
  "pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-kiss-lock-evening-bag-tutorial":
    "ivory pearl-like beaded frame clutch with a large satin bow and kiss-lock clasp",
  "pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-right-angle-weave-evening-bag-tutorial":
    "ivory pearl-like beaded purse with gold-toned arch handle and satin bow",
  "pearl-beaded-phone-bag-pattern-pdf-envelope-flap-crossbody-pouch-tutorial-diy-smartphone-purse":
    "ivory pearl-like beaded phone pouch with open flap, gold-tone snap and chain strap",
  "red-crystal-kiss-lock-bag-pattern-pdf-vintage-beaded-evening-frame-purse-tutorial":
    "red crystal-like beaded purse with silver-tone frame clasp and curved handle",
  "reversible-knit-scarf-pattern-pdf-beginner-2-row-repeat-easy-modern-winter-gift-scarf":
    "beige textured knitted scarf with raised rows, shown on a pattern cover",
  "reversible-ribbed-knit-scarf-pattern-pdf-beginner-2-row-repeat-winter-scarf-with-slip-edge":
    "gray ribbed knit scarf beside its illustrated pattern cover",
  "ribbed-balaclava-cowl-knitting-pattern-bundle-beginner-winter-hood-neck-warmer-pdf":
    "pattern bundle cover showing matching taupe rib-knit balaclava and cowl",
  "ribbed-balaclava-knitting-pattern-pdf-cozy-winter-hood-beginner-seamless-tutorial-3-sizes":
    "pattern cover showing a cream rib-knit balaclava worn around the face and neck",
  "ribbed-hat-knitting-pattern-bundle-pdf-2-beginner-adult-folded-brim-beanies-easy-winter-set":
    "bundle pattern cover showing a gray and a cream folded-brim ribbed beanie",
  "round-crochet-bag-pattern-pdf-structured-tambourine-crossbody-purse-chunky-cord-handbag-tutorial":
    "close-up of a black textured crochet bag flap with gold-tone clasp and label",
  "santa-baby-booties-crochet-pattern-christmas-infant-shoes-pdf-download":
    "red Santa-style crochet baby booties with white cuffs, black trim and yellow buckle motifs",
  "sculptural-mini-tote-crochet-pattern-pdf-seamless-waistcoat-stitch-modern-minimalist-handbag":
    "black textured crochet mini tote with wrapped round handle and long tassel",
  "socks-knitting-pattern-pdf-beginner-2-in-1-toe-up-and-cuff-down-everyday-socks-3-sizes":
    "knitting pattern cover displaying pale blue and dark green knitted socks beside yarn and needles",
  "striped-crochet-hobo-bag-pattern-pdf-origami-fold-geometric-tote":
    "black and cream striped crochet hobo bag with triangular body and integrated handle",
  "tuxedo-baby-loafers-crochet-pattern-black-white-bowtie-booties-pdf-download":
    "black and white crochet baby loafers with bow ties and two dark buttons",
  "twist-headband-knitting-pattern-pdf-ribbed-ear-warmer-for-beginners":
    "pattern cover showing a gray ribbed knitted headband with a central front twist",

  'cocoa-bobble-handbag-crochet-pattern-pdf-chunky-tube-yarn-purse-with-d-shaped-handles':
    'Cocoa brown crochet handbag with raised bobble texture and rigid D-shaped handles',
  'color-block-crochet-wristlet-keychain-pattern-strap-pdf':
    'Color block crochet wristlet keychain in turquoise, coral and mustard yarn',
  'crochet-bicycle-keychain-pattern-mini-flower-bike-pdf':
    'Miniature crochet bicycle keychain with spoked wheels and a flower-filled front basket',
  'crochet-eiffel-tower-keychain-pattern-pdf-3d-paris-souvenir-miniature-crochet-tutorial-digital-downl':
    'Three dimensional crochet Eiffel Tower souvenir keychain with lattice detailing',
  'crochet-leaf-hair-net-pattern-pdf-open-mesh-snood-cap-with-leaf-garland':
    'Open mesh crochet snood hair net with leaf garland, hanging vines and flower',
  'crochet-pencil-case-pattern-pdf-pastel-cherry-zipper-pouch-tutorial-beginner-friendly':
    'Pastel crochet pencil case with cherry decorations and a zipper closure',
  'crochet-soccer-ball-keychain-pattern-football-charm-pdf':
    'Black and white crochet soccer ball keychain assembled from pentagon and hexagon motifs',
  'crochet-swing-doll-ornament-pdf-pattern-amigurumi-hanging-car-charm':
    'Crochet swing doll ornament with a sky blue bow and hanging swing',
  'gray-crochet-cat-bun-cover-pdf-pattern-kitty-hair-accessory':
    'Gray cat shaped crochet bun cover with pointed ears and textured stitches',
  'gray-raised-diagonal-crochet-handbag-pattern-pdf-flower-shoulder-bag':
    'Gray crochet handbag with raised diagonal texture and flower accent',
  'mini-crochet-backpack-keychain-pattern-tiny-bag-charm-pdf':
    'Olive green miniature crochet backpack keychain with tan front pocket',
  'mini-crochet-baseball-cap-keychain-pattern-tiny-hat-charm-pdf':
    'Navy miniature crochet baseball cap keychain with cream visor',
  'mini-crochet-beanie-keychain-pattern-tiny-pom-pom-hat-pdf':
    'Miniature powder blue crochet beanie keychain with ribbed cuff and pom pom',
  'mini-crochet-paint-bucket-keychain-pattern-artist-charm-pdf':
    'Mini crochet paint bucket keychain with colorful paint drips and tiny paintbrush',
  'sunshine-daisy-crochet-backpack-pattern-pdf-floral-drawstring-bag-tutorial-digital-download':
    'Yellow daisy crochet backpack with floral appliques and drawstring closure',
  'terracotta-crochet-sun-hat-pdf-pattern-lace-brim-summer-hat':
    'Terracotta crochet sun hat with lace bands, scalloped brim and flower',
  'watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf':
    'Watermelon Mary Jane booties design preview with green soles and button-like accents',
  'yellow-kitty-keychain-crochet-pattern-pdf-big-eye-cat-amigurumi':
    'Yellow amigurumi cat crochet keychain with oversized eyes and curled tail',
'purple-crochet-sun-visor-pattern-pdf-adjustable-double-brim-with-flower-us-terms':
    'Deep plum crochet sun visor with structured brim and flower detail',
  'amigurumi-mouse-keychain-crochet-pattern-pdf':
    'Grey crocheted amigurumi mouse keychain with pink ears and metal keyring',
  'avocado-crossbody-bag-crochet-pattern-pdf-fruit-purse-digital-download':
    'Green avocado-shaped crochet crossbody purse with a round brown centre and strap',
  'crochet-bucket-hat-pattern-pdf-burgundy-bow-sun-hat-with-mesh-brim-for-women':
    'Burgundy crochet bucket hat with open mesh brim and a large matching bow',
  'crochet-heart-keychain-pattern-pdf-coquette-lace-amigurumi-bag-charm':
    'Blue crochet heart keychain with cream lace trim and ribbon bow',
  'crochet-cow-baby-booties-pattern-pdf-newborn-farm-animal-shoes-0-3-month-tutorial':
    'White crochet baby bootie decorated with pink cow ears and muzzle',
  'crochet-glasses-case-pattern-pdf-cat-eyeglass-pouch-with-wrist-strap':
    'Cat-shaped crochet glasses pouch with green eyes and beige pointed ears',
  'crescent-moon-crochet-pattern-pdf-kawaii-moon-plush-amigurumi':
    'Soft yellow crochet crescent moon plush with embroidered eyes and pink cheeks',
  'crochet-lion-keychain-pattern-pdf-8-petal-flower-amigurumi-bag-charm':
    'Amigurumi lion face keychain surrounded by blue crochet flower petals',
  'mint-crochet-bucket-hat-pattern-pdf-lace-sun-hat-with-scalloped-brim-flower':
    'Mint green crochet sun hat with scalloped brim and cream flower embellishment',
  'penguin-coin-purse-crochet-pattern-pdf-navy-kiss-clasp-pouch':
    'Navy crochet penguin coin purse with a white face and silver kiss clasp',
  'crochet-dolphin-pattern-pdf-rainbow-amigurumi-sea-animal-ocean-nursery-crochet':
    'Pastel rainbow crochet dolphin amigurumi plush with green fins',
  'crochet-baby-sandals-pattern-pdf-red-gold-t-strap-shoes-double-sole-and-headband-set':
    'Red crochet baby sandals with gold trim and flower embellishments beside matching headband',
  'strawberry-airpods-pro-case-crochet-pattern-pdf-kawaii-earbud-keychain-cover':
    'Red strawberry crochet AirPods case with green leaf top and white earbuds',
  'bumblebee-keychain-crochet-pattern-pdf':
    'Yellow and black striped amigurumi bumblebee crochet keychain with metal split ring',
  'crochet-bunny-coaster-pattern-pdf-3d-sleeping-bunny-mug-rug-easter-decor':
    'Cream crochet sleeping bunny on a yellow scalloped coaster',
  'crochet-turtle-mug-rug-pattern-pdf-animal-coaster-with-3d-amigurumi-head':
    'Turquoise turtle crochet mug rug with three-dimensional turtle head beside a cup',
  'crochet-vintage-car-keychain-pattern-pdf-retro-amigurumi-auto-bag-charm':
    'Blue miniature vintage car crochet keychain with silver front grille',
  'crochet-owl-pattern-pdf-chubby-woodland-amigurumi-with-tapestry-crochet-belly':
    'Blue and cream crochet woodland owl amigurumi with large round eyes',
  'crochet-raffia-clutch-pattern-pdf-dumpling-flex-frame-purse-tutorial-summer-bag':
    'Natural raffia crochet dumpling clutch purse with a rounded body and flex frame closure',
  'crochet-baby-sandals-pattern-pdf-criss-cross-double-sole-tutorial':
    'Crochet baby sandals with criss-cross front straps and double-layer soles',
  'crochet-baby-clog-pattern-structured-sage-green-shoes-tutorial-pdf-download':
    'Sage green crochet baby clogs with rounded toes and structured soles',
  'no-curl-knit-headband-pattern-flat-ear-warmer-pdf-for-beginners':
    'Textured garter stitch knit headband with a twisted front and flat edges',
  'crochet-baby-booties-pattern-pdf-scalloped-newborn-shoes-with-ribbon':
    'Crochet newborn baby booties with scalloped edging and ribbon detail',
  'alpine-blanket-crochet-pattern-pdf-seamless-luxury-throw-8-sizes-baby-to-king-ribbed-border':
    'Alpine stitch crochet blanket with textured rows and a ribbed border',
  'crochet-scooter-keychain-pattern-pdf-retro-moped-bag-charm-2d-amigurumi-gift':
    'Miniature blue crochet retro scooter keychain with black wheels and a yellow headlight',
  'structured-crochet-tote-bag-pattern-pdf-chevron-bobble-bag-with-wooden-ring-handles':
    'Structured crochet tote bag with raised chevron bobble texture and wooden ring handles',
  'advanced-cable-knit-hat-pattern-lace-charts-folded-brim-beanie-pdf-download':
    'Cable and lace knit beanie with a folded ribbed brim and a central braid motif',
  'crochet-lion-keychain-pattern-pdf-safari-amigurumi-bag-charm-jungle-baby-shower-gift':
    'Little safari lion amigurumi crochet keychain with mane and keyring',
  'god-crochet-keychain-pattern-pdf-christian-faith-gift-digital-download':
    'Crocheted God word keychain with blue tassel and metal keyring',
  'twisted-knit-headband-pattern-pdf-easy-no-curl-ear-warmer-beginner-flat-edge-tutorial':
    'Twisted flat-knit headband with soft textured stitches and no-curl edges',
  'crochet-bee-keychain-pattern-pdf-backpacker-amigurumi-with-bucket-hat-and-backpack':
    'Amigurumi crochet bee keychain wearing a tiny bucket hat and backpack',
  'crochet-baby-mary-jane-shoes-pattern-pdf-flower-baby-booties-tutorial':
    'Blush pink crochet baby Mary Jane shoes with flower appliques and button straps',
  'crochet-bow-bag-pattern-pdf-chunky-yarn-shoulder-purse-coquette-ribbon-bag-diy':
    'Chunky crochet shoulder purse shaped like a large bow with tails and a strap',
  'ribbed-knit-hat-pattern-pdf-beginner-adult-folded-brim-beanie':
    'Ribbed knitted adult beanie hat with a wide folded brim',
  'crochet-puppy-wall-organizer-pattern-pdf-dog-nursery-storage-hanging-pocket-decor':
    'Puppy-themed crochet hanging wall organizer with three storage pockets',
  'blue-whale-crochet-keychain-pattern-pdf-amigurumi-bag-charm':
    'Blue amigurumi whale crochet keychain with a contrasting white belly'
}

const ornamentAltByFilename: Record<string, string> = {
  'crochet-christmas-star-gingerbread-ornament-patterns.webp': 'Design preview of an ivory crocheted star with red embroidery beside a brown gingerbread ornament with a red bow',
  'crochet-snowman-christmas-stocking-ornament-patterns.webp': 'Design preview of an ivory crochet snowman with sage scarf beside a burgundy stocking with cream cuff',
  'crochet-christmas-tree-mitten-ornament-patterns.webp': 'Design preview of a flat triangular sage crochet tree and burgundy mitten with embroidered crosses',
  'crochet-christmas-bow-golden-bell-ornament-patterns.webp': 'Design preview of a burgundy crocheted bow and golden bell with ivory clapper',
  'crochet-christmas-wreath-snowflake-bauble-patterns.webp': 'Design preview of a sage crochet wreath with burgundy bow beside a red bauble with ivory snowflake',
  'crochet-gift-box-holly-berries-ornament-patterns.webp': 'Design preview of a sage gift ornament with red ribbon beside holly leaves and red berries',
  'crochet-santa-reindeer-christmas-ornament-patterns.webp': 'Design preview of flat crochet Santa with scalloped beard beside a red-nose reindeer',
  'crochet-red-ivory-candy-cane-ornament-pattern.webp': 'Design preview of a curved red and ivory crocheted candy cane with cream ends',
}
function ornamentAlt(url: string | undefined): string {
  const filename = url?.split('?')[0].split('/').pop() ?? ''
  return ornamentAltByFilename[filename.replace(/\.(?:png|jpe?g|webp)$/i, '.webp')] ?? 'Christmas crochet ornament pattern bundle design preview'
}

function cleanFallbackAlt(title: string): string {
  return title
    // Remove format-only parentheticals in full before stripping format words.
    // Otherwise `(PDF)` becomes `()` and `(PDF Download)` becomes `( Download)`.
    .replace(/\(\s*(?:PDF(?:\s+Download)?|Digital(?:\s+Download)?|Download|Tutorial)\s*\)/gi, '')
    .replace(/\b(?:Digital Download|PDF|Download|Tutorial)\b/gi, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+\)/g, ')')
    .replace(/\s+([,;:.!?])/g, '$1')
    .replace(/[,\s;:–-]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const verifiedAltByUrl: Record<string, string> = {
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/ribbed-hat-knitting-pattern-bundle-pdf-2-beginner-adult-folded-brim-beanies-easy-winter-set/b4a2183b5b80e617795e6270.jpg": "Design preview: cream ribbed knit beanie with folded brim, shown on its pattern cover",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/ribbed-hat-knitting-pattern-bundle-pdf-2-beginner-adult-folded-brim-beanies-easy-winter-set/07bd81bc694725d7c8a8100c.jpg": "Illustration of a cream skein, circular needles, double-pointed needles and stitch marker",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/ribbed-hat-knitting-pattern-bundle-pdf-2-beginner-adult-folded-brim-beanies-easy-winter-set/3d9181926cad502182cb4431.jpg": "Illustrated ribbed hat PDF pattern pages beside a digital download icon",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/chunky-twisted-headband-knitting-pattern-pdf-bulky-yarn-ear-warmer-no-curl-beginner-tutorial/cdce2782785c9a81b5fb2a06.jpg": "Design preview: gray chunky front-twist knit headband worn with a winter coat",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/chunky-twisted-headband-knitting-pattern-pdf-bulky-yarn-ear-warmer-no-curl-beginner-tutorial/29a91ccb064ec15d568f6981.jpg": "Design preview: gray chunky twist headband laid flat beside yarn, needle and scissors",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/chunky-twisted-headband-knitting-pattern-pdf-bulky-yarn-ear-warmer-no-curl-beginner-tutorial/353ee8859a3bb6616c2d24c1.jpg": "Design preview: close-up of the gray front twist and chunky stitches",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/826678e671f168d73b32bcd1.jpg": "Design preview: metallic purple crochet purse held by its braided handle",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/e117736b31a30d3aad4d6e39.jpg": "Design preview: purple braided handle with gold-tone clips at both ends",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/7fac4f0ae30ac5e3fe90ea05.jpg": "Design preview: close-up of gold-tone clip and shiny purple yarn",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/67591c83e2256a8af5ae9ce0.jpg": "Design preview: open purple crochet purse with gold-tone frame, dark interior and accessories",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/8d9539162b13446064a12b6b.jpg": "Design preview: purple crochet purse beside metallic yarn, hook and gold-tone fittings",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/24a97e64f3acf67b9e1b0b12.jpg": "Design preview: metallic purple purse held against a green evening dress",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/86d74d5db360c318fc95be05.jpg": "Design preview: purple crochet purse beside yarn and a digital PDF download sign",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/ribbed-hat-knitting-pattern-bundle-pdf-2-beginner-adult-folded-brim-beanies-easy-winter-set/fb6840deaaa0829191f0c057.jpg": "Design preview: charcoal gray ribbed knit beanie with folded brim, shown on its pattern cover",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/cable-knit-hat-pattern-pdf-textured-beanie-with-ribbed-brim/cd49b188255517fa740fa984.jpg": "Design preview: gray, cream and brown cable-knit beanies with folded ribbed brims, shown as illustrative colorways",
  "https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial/4dafedd88fb19eb21f48407d.jpg": "Design preview: metallic purple crochet flex-frame purse with braided handle and gold-tone clips",
}

export function productCoverAlt(product: Product): string {
  if (verifiedAltByUrl[product.image_url]) return verifiedAltByUrl[product.image_url]
  if (product.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG) return ornamentAlt(product.image_url)
  return `Design preview: ${coverAltBySlug[product.slug] ?? cleanFallbackAlt(productDisplayTitle(product))}`
}

export function productGalleryAlt(product: Product, galleryIndex: number, image?: string): string {
  if (image && verifiedAltByUrl[image]) return verifiedAltByUrl[image]
  if (product.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG) return ornamentAlt(image ?? product.gallery_images[galleryIndex - 1])
  const subject = cleanFallbackAlt(productDisplayTitle(product))
  // Describe only the item pictured; alternate gallery views may be lifestyle,
  // detail or assembly photos, so do not invent specific angles or attributes.
  return `Additional design preview ${galleryIndex + 1}: ${subject}`
}
