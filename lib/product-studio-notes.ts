/**
 * Hand-edited notes for identifiable flagship designs. Each entry is grounded
 * in the existing design description, never in invented testing or reviews.
 * Do not auto-generate similar paragraphs for every catalog item.
 */
export type StudioNote = {
  introduction: string
  checkBeforeBuying: readonly string[]
  questions: readonly { question: string; answer: string }[]
}

const notes: Record<string, StudioNote> = {
  'christmas-crochet-ornament-patterns-pdf-bundle': {
    introduction: 'Choose a flat decorative motif such as a star, mitten or snowflake bauble, or try a shaped design such as the golden bell. The collection is written in English using US crochet terms. Check each individual design for row or round counts, color changes and finishing steps.',
    checkBeforeBuying: [
      'The bundle is intended for crocheters comfortable with basic stitches, magic rings, increases, decreases, joins and some assembly. Bell and candy cane shaping need added attention.',
      'Bulky weight 5 yarn and a 5.0 mm hook are recommended; use the size that gives firm stitches and check the individual instructions.',
      'These are seasonal decorations, not toys. Keep hanging loops and small decorative parts away from young children and pets.',
    ],
    questions: [
      { question: 'What exactly do I receive?', answer: 'One 17-page English PDF containing instructions for 15 crochet Christmas ornament designs, with stitch counts, finishing and assembly notes.' },
      { question: 'Are these finished Christmas ornaments?', answer: 'No. This is a digital crochet pattern download. No finished decorations, yarn, hooks or supplies are included.' },
      { question: 'Are the instructions in US or UK terms?', answer: 'The PDF uses English US crochet terminology.' },
      { question: 'What yarn and hook should I use?', answer: 'The collection recommends bulky weight 5 yarn and a 5.0 mm hook, or a hook that produces firm stitches. Finished dimensions depend on your gauge and supplies.' },
      { question: 'Can I choose one design at a time?', answer: 'Yes. Each motif has its own instructions in the collection, so you can make only the designs you prefer.' },
      { question: 'What experience do I need?', answer: 'Be comfortable with basic stitches, magic rings, increases, decreases, joins and simple assembly. Some motifs use embroidery or short rows.' },
      { question: 'Do the gallery previews prove a finished sample?', answer: 'No. The images show the intended designs, not verified photographs of pieces made from this PDF. The transparency notice explains the review limitations.' },
      { question: 'How do I receive my file?', answer: 'After confirmed payment, follow the download instructions from the verified checkout. See the site download FAQ or contact support when needed.' },
    ],
  },
  'christmas-tree-keychain-crochet-pattern-pdf-mini-holiday-tree-ornament-festive-crochet-pattern': {
    introduction: 'The interest in this little tree comes from its silhouette: a compact stuffed centre with four scalloped tiers, a contrasting trunk and a star at the tip. The ornaments are optional, so the same base can look simple or festive. Before choosing colours, consider where you want to use it: a keyring needs a secure attachment, while a hanging ornament may use a different loop.',
    checkBeforeBuying: [
      'Check the PDF details for the tier assembly and star placement.',
      'Decide whether you want to add bead ornaments; they are optional decoration and need suitable attachment.',
      'This is a miniature decoration or keychain, not a toy for young children.',
    ],
    questions: [
      { question: 'Can I leave off the beads?', answer: 'The listed design describes the colourful beads as optional. Review the PDF finishing instructions for the version you prefer.' },
      { question: 'Does the purchase include the keyring or finished tree?', answer: 'No. You are buying digital instructions. Yarn, keyring hardware and the finished ornament are not shipped.' },
    ],
  },
  'crochet-rose-bag-pattern-3d-floral-clutch-with-gold-o-ring-handles-pdf': {
    introduction: 'This design combines a sculptural flower with a usable bag shape. The layered red petals create the rose effect, while the gold O-ring handles and the optional chain change how the finished clutch is carried. Treat the flower silhouette, bag opening and lining as three separate planning decisions before you choose materials: all three affect the final appearance.',
    checkBeforeBuying: [
      'Look at the petal layers and the bag opening in the listing photographs.',
      'Check the materials list for ring handles, any optional chain and lining fabric.',
      'This is the PDF pattern for making a clutch, not a pre-made floral handbag.',
    ],
    questions: [
      { question: 'Are gold handles or a chain shipped with the PDF?', answer: 'No hardware is supplied. The listing describes gold O-ring handles and a detachable chain as design elements; obtain the materials separately.' },
      { question: 'Can I use different yarn?', answer: 'Changing yarn weight or tension changes the structure of a sculptural bag. Compare your yarn and gauge with the pattern materials before starting.' },
    ],
  },
  'crochet-bow-bag-pattern-pdf-chunky-yarn-shoulder-purse-coquette-ribbon-bag-diy': {
    introduction: 'The oversized bow in this shoulder bag is part of the construction, not merely an appliqué stitched to the front. The listing describes a rectangle folded and cinched into a plush bow, with a functioning pouch opening and strap attachment. If you are choosing between this and a flat bow accessory, pay particular attention to the body structure and the hardware shown in the materials list.',
    checkBeforeBuying: [
      'Compare the suggested chunky tube or tape yarn with what you already have.',
      'Check how the bag opening stays accessible after the bow is formed.',
      'Plan for the strap and O-ring hardware separately; they are not in the digital download.',
    ],
    questions: [
      { question: 'Is the bag a decorative bow or a usable pouch?', answer: 'The source listing describes a functional pouch behind the sculptural bow. Review the finished-size and construction details before starting.' },
      { question: 'Will ordinary thin yarn create the same volume?', answer: 'A thinner yarn is likely to change the scale and firmness. The listing specifies a chunky yarn construction, so follow the yarn and gauge guidance before substituting.' },
    ],
  },
  'crochet-baby-clog-pattern-structured-sage-green-shoes-tutorial-pdf-download': {
    introduction: 'These sage-green crochet baby clogs are intended to keep a rounded shoe-like outline rather than the drape of a soft sock. The design includes a shaped toe section, a structured sole and a strap with button detail. For infant footwear, the most useful number is the actual foot or sole measurement, not the month label alone. Check the sizing and attachment steps carefully before making a pair.',
    checkBeforeBuying: [
      'Compare the size chart against the intended wearer’s foot length, allowing for comfortable fit.',
      'Review how the shaped toe is joined to the sole and how the strap is attached.',
      'Buttons and other small parts on baby footwear need particular care and inspection.',
    ],
    questions: [
      { question: 'Can I choose the size using age alone?', answer: 'Age bands are approximate. Measure the foot and compare it with the pattern dimensions and gauge before choosing a size.' },
      { question: 'What if a joining step is unclear?', answer: 'Contact Dyasse with the page, row or round and a photo of your work if helpful; this allows the exact instruction to be reviewed.' },
    ],
  },
  'crescent-moon-crochet-pattern-pdf-kawaii-moon-plush-amigurumi': {
    introduction: 'The curve is what makes this crescent-moon plush distinctive. The chenille-style surface, soft cheeks and embroidered expression frame that shape rather than hiding it. When planning your version, consider yarn texture, even stuffing and the position of the face details: changes to those choices can make the same instructions look noticeably different.',
    checkBeforeBuying: [
      'Check the listed yarn weight and stuffing requirements before starting the curved body.',
      'Read the face placement instructions before adding cheeks or eyes.',
      'For an item intended for a child, review all small-part and safety notes carefully.',
    ],
    questions: [
      { question: 'Is the completed moon included?', answer: 'No. The purchase is the digital crochet pattern, not a stuffed moon or the materials for one.' },
      { question: 'Does substituting yarn change the result?', answer: 'Yes. A different yarn thickness or texture can change the size, surface appearance and firmness; refer to the project’s materials and gauge guidance.' },
    ],
  },
  'strawberry-airpods-pro-case-crochet-pattern-pdf-kawaii-earbud-keychain-cover': {
    introduction: 'This strawberry design turns an earbud charging case into a small accessory: a red fitted body, separate lid, embroidered seed marks and green leaf detail. The cover is model-specific, so fit matters more than colour choice. Check which AirPods Pro model you own and the pattern’s dimensions before assuming the cover will suit a different charging case.',
    checkBeforeBuying: [
      'Confirm the charging-case model and shape before choosing the pattern.',
      'Allow for a snug crocheted fit without blocking the case opening or charging access.',
      'The pattern download does not include electronics, earbuds, keyring hardware or yarn.',
    ],
    questions: [
      { question: 'Is this a physical AirPods case?', answer: 'No. The download provides crochet instructions for making a case cover; no charging case or earbuds are included.' },
      { question: 'Will the sizing suit every earbud case?', answer: 'No universal fit should be assumed. The listing is for an AirPods Pro-inspired design; check the stated measurements and construction before buying.' },
    ],
  },
  'crochet-vintage-car-keychain-pattern-pdf-retro-amigurumi-auto-bag-charm': {
    introduction: 'The vintage look of this little car is built from distinct parts: a shaped blue body, contrasting roof and windows, padded wheels and small grille details. The miniature format makes symmetry noticeable, especially at the wheel placement and front trim. Consider whether you want it as a bag charm or keyring before attaching the final hardware.',
    checkBeforeBuying: [
      'Review the stitch and assembly instructions for the front grille and wheels.',
      'Check the measurements if you need a particular bag-charm or keyring size.',
      'Finished models, stuffing, keyring hardware and other supplies are not included.',
    ],
    questions: [
      { question: 'Does the pattern make a flat appliqué or a shaped car?', answer: 'The listing describes a three-dimensional amigurumi-style miniature with separately assembled details.' },
      { question: 'What should I check while assembling it?', answer: 'Compare the positions of both wheels and the front grille with the pattern instructions before securing each piece.' },
    ],
  },
  'ribbed-knit-hat-pattern-pdf-beginner-adult-folded-brim-beanie': {
    introduction: 'This adult beanie relies on a simple combination of stretch and structure. The ribbing gives the hat its texture, while the folded brim adds a thicker edge. Before substituting yarn, compare the suggested worsted weight, the pattern gauge and the intended finished circumference. A few stitches of gauge difference can matter more than the appearance of the yarn ball.',
    checkBeforeBuying: [
      'Check that the knitting method and techniques suit your experience.',
      'Measure gauge in the ribbed fabric rather than assuming a general yarn label is enough.',
      'Read the instructions for the folded brim and final crown finishing.',
    ],
    questions: [
      { question: 'Is the finished beanie included?', answer: 'No. This is a downloadable knitting PDF pattern; the hat, needles and yarn are purchased separately.' },
      { question: 'What happens if I change needle or yarn size?', answer: 'The hat’s circumference and stretch may change. Swatch and compare the gauge with the pattern before committing to a size.' },
    ],
  },
  'crochet-cat-keychain-pattern-pdf-chubby-amigurumi-bag-charm-kawaii-plush-tutorial': {
    introduction: 'The chubby cat crochet keychain uses an oversized rounded head, short legs and a tiny messenger bag to create its playful silhouette. The listing describes white yarn, pink embroidered facial details and a beige bag with a strap. Treat the cat, the separate bag and the keyring as three assembly decisions: each has a different attachment point and affects how the finished charm hangs from a backpack or set of keys.',
    checkBeforeBuying: [
      'Read the PDF materials list for yarn, hook, stuffing, facial details and the keyring attachment.',
      'Look at the ears, arms and bag-strap positions in the actual listing photographs; tiny changes can alter the facial symmetry.',
      'This is a decorative crochet bag charm with small-part and hardware considerations, not a certified baby toy.',
    ],
    questions: [
      { question: 'Is the little messenger bag part of the cat design?', answer: 'Yes, the product listing describes a separate miniature bag and strap. Consult the PDF for the actual assembly instructions.' },
      { question: 'Can this be used as a baby toy?', answer: 'Do not treat a decorative keychain with small facial components and metal hardware as an infant toy.' },
    ],
  },
  'crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download': {
    introduction: 'The Ruby Mary Jane download gives two finishes for one structured bootie construction: a ruby-red strap with a bow detail, or a contrasting yellow strap with embroidered decoration. Each shoe uses two matching oval soles, a back-loop wall turn, four rounds of integrated toe shaping, a raised heel cup and a sewn instep strap. The seven-page English pattern contains row-by-row and round-by-round instructions plus stitch-count tables for three sizes.',
    checkBeforeBuying: [
      'The size guide labels 0–3, 3–6 and 6–9 months. Approximate outer sole targets are 9.0–9.8 cm, 9.9–10.6 cm and 10.7–11.5 cm respectively; choose by measured foot length, not age alone.',
      'The pattern recommends Sport or DK smooth cotton, a 2.5 or 3.0 mm hook and a planning gauge of 23 single crochet stitches by 26 rows per 10 cm. Make a swatch and measure one sole; dimensions depend on yarn and tension.',
      'For infant use avoid detachable beads, buttons, snaps and other small embellishments that may pose a choking hazard. The pearl and button reference finishes are display-only. These are not protective walking shoes.',
    ],
    questions: [
      { question: 'What are the two variations?', answer: 'Both finishes share the same instep-strap construction. Use ruby red for the bow finish or a contrast yellow strap and flat yarn embroidery. A separate T-bar or character appliqué pattern is not included.' },
      { question: 'How do I choose the correct size?', answer: 'Use the three size tables as a starting point, measure the foot and check your gauge. Crochet and measure the first sole before making the rest. The listed dimensions are approximate targets, not independently measured finished samples.' },
      { question: 'What does the digital download contain?', answer: 'A single seven-page English PDF in US crochet terms with rounds, rows, stitch counts, joining and finishing instructions, and a fit checklist. No finished shoes or supplies are included.' },
    ],
  },
  'striped-crochet-hobo-bag-pattern-pdf-origami-fold-geometric-tote': {
    introduction: 'The striped origami crochet hobo bag centres its appearance on a geometric fold and contrasting colour bands. That folding step matters: the shape of the flat crocheted fabric becomes the body of the finished tote after joining. When comparing this digital bag pattern with a conventional bottom-up handbag, look at the overall panel shape, which edges are joined and how the shoulder strap supports the finished bag. Use the listing and the PDF to determine the real stitch sequence and size instructions rather than assuming the folding ratio from photographs.',
    checkBeforeBuying: [
      'Review the illustrated fold and joining directions in the specific PDF before purchasing materials for a structured tote.',
      'Check the stated yarn and hook size, handles, dimensions and any lining requirements in the actual pattern.',
      'Do not interpret marketing language such as “best seller” or “mathematically verified” as independent test evidence.',
    ],
    questions: [
      { question: 'What creates the geometric bag shape?', answer: 'The published listing describes an origami-style fold of a crocheted panel. The exact folds and joins must come from the PDF.' },
      { question: 'Does the PDF include a finished handbag?', answer: 'No. It provides digital making instructions, not a physical bag, yarn or handles.' },
    ],
  },
  'crochet-lion-keychain-pattern-pdf-8-petal-flower-amigurumi-bag-charm': {
    introduction: 'The lion flower crochet keychain places a dimensional lion face inside an eight-petal flower. The listed design combines a scalloped mane, rounded ears and a small curly tail, making placement and layering just as important as the stitchwork. If you want a decorative amigurumi bag charm with several assembled details, compare the photo of the front with the side profile before starting: the face and flower must sit together neatly without hiding the petal shapes.',
    checkBeforeBuying: [
      'The published listing mentions eight flower petals and separate face, mane and tail elements; use its charts for the exact counts and placement.',
      'Check how the keychain attachment is secured through the assembled layers, not only through a decorative edge.',
      'The finished item is a decorative charm with small-part considerations and is not presented as an infant toy.',
    ],
    questions: [
      { question: 'Is the flower a separate part?', answer: 'The product description calls this a layered crochet project, with sections made and then assembled. See the PDF for the joining order.' },
      { question: 'Do I receive the keyring?', answer: 'The purchase is for a downloadable pattern. Physical hardware and the completed charm are not included.' },
    ],
  },
  'cable-knit-scarf-pattern-pdf-easy-textured-winter-scarf': {
    introduction: 'This textured cable knit winter scarf uses raised cable stitches to create a sculpted surface. The published listing distinguishes the more defined cable detail on the front from the wearable reverse, so compare both sides before choosing it over a fully reversible scarf pattern. The style also depends on cable crossing direction and the number of plain rows between crossings; those must follow the actual PDF chart instead of being guessed from a photograph.',
    checkBeforeBuying: [
      'Check the written directions and cable chart legend, particularly the crossing direction and repeat sequence.',
      'Confirm yarn, needle size and gauge using this design’s PDF; changing them can alter the scarf width, drape and length.',
      'Plan any length changes against the actual pattern repeat and your available yarn rather than an assumed measurement.',
    ],
    questions: [
      { question: 'Is the stitch pattern identical on both sides?', answer: 'The current description notes pronounced sculpted cables on the front and a neat reverse, not necessarily identical faces.' },
      { question: 'Do I need to follow the chart?', answer: 'The PDF is described as including written instructions and cable charts. Read the symbol legend and use the format that suits the particular row.' },
    ],
  },
  'pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-kiss-lock-evening-bag-tutorial': {
    introduction: 'The pearl beaded bridal clutch pattern focuses on a structured evening-purse shape finished with a kiss-lock frame. The product description identifies right-angle weave (RAW) bead construction, so this project belongs to beadwork rather than crochet or knitting. Before planning the shape, check how the bead base, side walls and frame come together, and whether your chosen beads and clasp are compatible with the instructions. A decorative wedding clutch can have a different closure and lining from a soft fabric purse.',
    checkBeforeBuying: [
      'The current listing names right-angle weave, a kiss-lock frame and beadwork body construction; verify bead type and frame dimensions in the PDF.',
      'Check the actual supplies list for beads, line, clasp, optional lining and tools; they are not shipped with the download.',
      'Beaded evening-bag dimensions and hardware fit should come from the specific pattern, not a generic purse tutorial.',
    ],
    questions: [
      { question: 'Is this a crochet bag pattern?', answer: 'No. The listing describes a beaded evening bag made with right-angle weave and a kiss-lock frame.' },
      { question: 'Will a finished pearl clutch arrive?', answer: 'No. This is a digital PDF pattern, not a finished wedding purse or a materials kit.' },
    ],
  },
  'mini-crochet-paint-bucket-keychain-pattern-artist-charm-pdf': {
    introduction: 'The mini paint-bucket crochet keychain is a miniature artist accessory with an open-top bucket outline, bright paint-drip details, a handle and a tiny paintbrush. The listing places emphasis on round counts and the coloured drip positions; at this scale even a small placement change can affect the look of the bucket. Make the core shape first, then compare the colour sequence, handle position and accessories with the actual pattern photos before attaching the final hardware.',
    checkBeforeBuying: [
      'The product page lists specific round counts and colour-coded paint drips; follow those instructions instead of improvising the order.',
      'Check the hook, yarn, handle and paintbrush materials in the actual PDF, and budget time for finishing small parts.',
      'Inspect metal loops and keyring connections carefully if this decorative charm will be carried on a bag.',
    ],
    questions: [
      { question: 'Is the paintbrush part of the design?', answer: 'Yes. The listed miniature bucket includes a small paintbrush accessory; check the PDF for the detailed attachment method.' },
      { question: 'Can I enlarge it by changing yarn?', answer: 'Changing yarn weight and hook size generally changes size and tension. The listed dimensions apply to its stated materials, not to every substitute.' },
    ],
  },
  'no-curl-knit-headband-pattern-flat-ear-warmer-pdf-for-beginners': {
    introduction: 'The no-curl garter knit headband is a flat-knitted ear-warmer pattern aimed at makers who prefer an uncomplicated accessory. The described edge is intended to stay flat, unlike plain stockinette edges that often roll. That makes stitch consistency, the way the fabric is turned and the final seam especially important. Compare the width and the finished fit using the PDF’s gauge instructions instead of assuming that all headbands made with the same yarn will stretch equally.',
    checkBeforeBuying: [
      'The current product description identifies a flat-knitted garter-style structure; confirm yarn and needle requirements in the PDF.',
      'Read the seaming and finishing directions before casting on, particularly if a twist or decorative join is shown in the photos.',
      'Measure around the intended head and compare the finished dimensions or sizing method stated in the pattern.',
    ],
    questions: [
      { question: 'Why is this called a no-curl headband?', answer: 'The listing describes a flat edge designed to resist rolling. Actual results depend on yarn, gauge and following the instructions.' },
      { question: 'Is a finished headband shipped?', answer: 'No. You receive PDF knitting instructions; yarn and the physical accessory are not included.' },
    ],
  },
}

export function productStudioNote(slug: string): StudioNote | null {
  return Object.prototype.hasOwnProperty.call(notes, slug) ? notes[slug] : null
}
