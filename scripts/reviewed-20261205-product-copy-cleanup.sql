-- REVIEW-ONLY SQL MIGRATION. This script has NOT been applied by committing it to GitHub.
-- Scope: 54 verified published, QA-approved products. As-of 2026-12-05.
-- Each prior description is protected by its MD5; any concurrent source edit aborts.
-- New copy retains product-specific facts, materials and construction assertions from
-- the verified existing description; no product URLs, prices, PDF paths or imagery change.
-- Genuine designer credits, licence notes and copyright remain unchanged.
BEGIN;
CREATE SCHEMA IF NOT EXISTS dyasse_ops;
CREATE TABLE IF NOT EXISTS dyasse_ops.product_copy_before_20261205 (
  slug text PRIMARY KEY, original_description text NOT NULL,
  original_md5 text NOT NULL, copied_at timestamptz DEFAULT now()
);
REVOKE ALL ON SCHEMA dyasse_ops FROM PUBLIC;
CREATE TEMP TABLE staged_copy (
 slug text PRIMARY KEY,
 expected_md5 text NOT NULL,
 revised_description text NOT NULL
) ON COMMIT DROP;
INSERT INTO staged_copy (slug,expected_md5,revised_description) VALUES
  ('adult-crochet-sandals-pattern-pdf-pearl-flower-crochet-shoes-rubber-sole-summer-footwear','d523421d15464112430bfa886058ed0f','Pearl-flower crochet sandals for adults are the design in this downloadable footwear pattern. This is a PDF crochet pattern, not finished physical sandals.

This premium footwear tutorial teaches you how to make elegant handmade sandals using a pre-punched EVA or rubber sole, cream-colored crochet upper, radiating chain-loop construction, a 3D layered crochet flower, pearl cluster center, and a delicate ankle strap with pearl button closure.

Designed for makers who want to create boutique-quality summer footwear, this pattern is perfect for handmade shops, personal wardrobe pieces, beach outfits, boho-chic styling, vacation wear, and luxury craft collections.

🧶 What Makes This Pattern Special

This is not a basic slipper pattern. This is a complete crochet footwear masterclass designed to help you build real wearable sandals on a durable pre-punched sole.

You will learn how to anchor crochet directly into punched EVA or rubber soles, create a secure foundation edge, build radiating chain loops over the foot, assemble a center gather structure, crochet a 3-layer 3D flower, and finish the design with a hand-sewn pearl cluster and ankle strap closure.

The result is an elegant, high-end handmade sandal with a luxury boutique look.

📏 Sizes Covered

This pattern includes guidance for:

Small — approx. US 5–6 / EU 36–37
Medium — approx. US 7–8 / EU 38–39
Large — approx. US 9–10 / EU 40–41

The pattern is designed for pre-punched adult EVA or rubber soles and includes stitch-count guidance based on sole hole counts.

📥 What You Will Receive

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Standard US crochet terminology
• Pre-punched sole foundation instructions
• Radiating chain-loop upper construction
• Center gather ring instructions
• 3D layered crochet flower tutorial
• Pearl cluster assembly guide
• Ankle strap and pearl button closure instructions
• ASCII stitch charts and visual diagrams
• Mermaid.js construction schemas
• Materials and tools list
• Finishing and durability checklist

⭐ Skill Level

Intermediate to Advanced

You should be comfortable with basic crochet stitches, working with tight tension, counting stitches carefully, attaching crochet to a pre-punched sole, and assembling multi-part crochet projects.

Every construction phase is explained clearly with diagrams and charts.

🧵 Materials Needed

• Sturdy mercerized cotton yarn or specialized footwear yarn
• 2.0 mm crochet hook
• 2.25 mm crochet hook if needed for the sole edge
• Pre-punched adult EVA or rubber soles
• 6–8 mm faux pearls
• Pearl button, approx. 10–12 mm
• Strong nylon thread
• Sewing needle
• Yarn needle
• Stitch markers
• Scissors
• Measuring tape
• Optional sandal form or blocking pins

Recommended color: cream, ivory, natural cotton, beige, or soft champagne

🎁 Perfect For

• Handmade summer sandals
• Boho crochet footwear
• Beach outfit accessories
• Vacation wardrobe pieces
• Handmade shop inventory
• Boutique-style crochet products
• DIY adult footwear projects
• Luxury crochet gift projects

⚠️ Important Digital Product Notice

This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.

No finished sandals will be shipped.
No rubber soles, yarn, pearls, hooks, or physical materials are included.
Your PDF file will be available to download after purchase.

Because this is a digital item, returns, exchanges, or refunds are not accepted after download.

This listing offers a downloadable digital pattern, not the finished item.

✅ Selling Finished Items

You may sell finished physical sandals made from this pattern in small handmade quantities.

Please credit Dyasse Shop as the original designer when possible.

You may not copy, resell, share, distribute, rewrite, translate, upload, or claim this digital pattern, text, charts, diagrams, or images as your own.

© 2026 Dyasse Shop. All rights reserved.'),
  ('baby-booties-crochet-pattern-pdf-floral-mary-jane-baby-shoes','73bc3185edc5cb17b328a6e834ca1b0d','Sunny yellow floral Mary Jane baby booties are the pictured project in this digital crochet pattern. This digital pattern is designed for 0–6 months and includes a firm oval sole, rounded toe shaping, mirrored ankle straps, square gold buckle placement, satin ribbon rosette embellishments, clear diagrams, fit checks, and troubleshooting help.

This listing is for a DIGITAL PDF CROCHET PATTERN only. Finished booties are not included.

WHAT YOU WILL RECEIVE
• Instant digital PDF download
• Step-by-step crochet instructions
• Size: 0–6 months
• Finished sole length: 9.5–10 cm / 3.75–4 in
• Sole increase chart
• Toe decrease map
• Strap placement diagram
• Right and left bootie strap instructions
• Embellishment placement guide
• Fit & troubleshooting page
• Safety note for small sewn decorations

MATERIALS USED
• Medium / worsted weight cotton yarn in sunny yellow
• Crochet hook: 3.0 mm or 3.5 mm
• 2 small square gold metal buckles
• Tiny satin ribbon rosettes
• Green satin ribbon leaves
• Small pearl sprigs
• Yarn needle, sewing needle, stitch markers, scissors, measuring tape

This baby booties crochet pattern is perfect for makers who love cute baby crochet projects, Mary Jane booties, floral baby shoes, handmade baby gifts, baby shower gifts, and boutique-style crochet accessories.

SAFETY NOTE
Because the design includes small sewn embellishments, finished booties are best used as a photo prop or under close adult supervision only. Always sew decorations securely and check them before use.'),
  ('baby-mary-jane-espadrille-booties-crochet-pattern-pdf-summer-baby-shoes-heart-charm-0-6m','71244d2927b8a3b143846bcb96e4a593','Summer Mary Jane espadrille-style baby booties are the focus of this crochet PDF pattern. This is a digital download only — no finished shoes will be shipped.

ABOUT THIS DIGITAL PATTERN

The Summer Heart Espadrille Booties Crochet Pattern PDF
By Dyasse Shop

Make a beautiful pair of coral-red baby Mary Jane espadrille booties with a natural beige jute-style sole, crisp white crochet trim, and a small gold heart charm detail.

This pattern is designed for a polished handmade look: soft summer style, a structured espadrille base, a clean Mary Jane strap, and a premium boutique finish.

PLEASE NOTE
This is a DIGITAL CROCHET PATTERN PDF only.
You will not receive finished physical baby shoes.

WHAT YOU WILL MAKE
A pair of baby Mary Jane espadrille booties featuring:

• Coral-red crochet upper
• Natural beige / jute-style textured sole
• Crisp white trim around the opening and strap
• Mary Jane ankle strap
• Gold heart charm detail
• Optional white inner sole
• Dyasse Shop style heel tag placement
• Size: 0–6 months

WHAT IS INCLUDED
Your PDF pattern includes:

• Step-by-step written instructions
• US crochet terms
• Exact stitch counts for every round
• Sole increase map
• Toe decrease map
• Right and left strap placement
• Strap trim chart
• Assembly and finishing notes
• Hardware placement guide
• Final blocking and quality check
• Troubleshooting page

SKILL LEVEL
Easy to confident beginner / intermediate.

You should be comfortable with basic crochet stitches, working in rounds, increasing, decreasing, and reading stitch counts.

MATERIALS NEEDED
• Medium / worsted weight cotton yarn in natural beige
• Medium / worsted weight cotton yarn in coral-red
• White cotton yarn or thread for trim
• 3.0 mm crochet hook
• 3.5 mm hook if needed for gauge
• Yarn needle
• Stitch markers
• Measuring tape
• 2 small gold heart charms
• 2 small gold jump rings
• Optional small white fabric labels

FINISHED SIZE
Designed for 0–6 months.

Approximate finished sole length: 9.5–10 cm / 3.75–4 in.

IMPORTANT SAFETY NOTE
Gold charms and metal rings are decorative. Please attach all hardware securely. Do not leave a baby unattended with small hardware, and remove charms for sleep or unsupervised wear.

DIGITAL DOWNLOAD
After purchase, you will receive a PDF file that you can download and use right away.

No physical item will be shipped.

COPYRIGHT
This crochet pattern and the images belong to Dyasse Shop.
The pattern is for personal use only. Please do not copy, share, rewrite, redistribute, upload, translate, or resell this pattern or its images.

You may sell finished handmade booties made by you in small quantities. Please credit the design to Dyasse Shop when possible.

SUPPORT
For pattern support, contact: dias.prooo@gmail.com
For pattern support, contact Dyasse Shop through dyasse.com/contact.'),
  ('beaded-bag-pattern-pdf-leopard-crystal-kiss-lock-clutch-evening-purse-tutorial','a41d2e695dcaab74e03cff6297ec7a9f','The leopard crystal kiss-lock handbag combines a structured beadwork body with a framed evening-bag silhouette. Learn how to create a structured beaded handbag using Right Angle Weave beadwork, a kiss-lock frame, couture lining, and a reinforced handle. This listing is for a pattern only — no physical bag or materials will be shipped.

Create a bold luxury evening bag with a sparkling leopard print crystal design in amber, black, and champagne tones. This technical masterclass is designed for makers who want a polished, high-end finish with clear construction logic from start to finish.

What you’ll learn inside the PDF:

Right Angle Weave foundation and fabric building
Leopard / animal print bead matrix logic
Front panel, back panel, and gusset construction
Satin lining with clean couture fit
Kiss-lock frame integration
Reinforced top handle assembly
Technical diagrams and step-by-step build order

Why buyers will love this pattern:

Luxury statement handbag design
Strong, structured construction
Elegant crystal leopard pattern
Ideal for evening bags and special occasion accessories
Digital download for instant access

Skill level:
Intermediate
Ambitious beginners can also complete it with patience and careful counting.

Materials used:

8mm faceted crystal beads
Amber, black, and champagne colors
0.5mm or 0.6mm clear nylon monofilament
18cm metal sew-in kiss-lock frame
Satin or silk lining
D-rings and optional chain

Important note:
This is a digital PDF download only.
You will not receive a finished handbag, beads, frame, or tools.

© 2026 dyasse shop

MATERIALS FIELD
amber crystal beads, black crystal beads, champagne crystal beads, nylon thread, kiss lock frame'),
  ('beaded-flap-bag-pattern-pdf-structured-black-purse-tutorial','61ac5d7fde4a033742172452f0ab257a','A structured black beaded flap purse with a defined opening is the focus of this digital pattern. Learn how to create a luxury berry bead handbag using Right-Angle Weave (RAW), a black velvet lining, a magnetic snap closure, and a polished signature finish.

This masterclass is designed for makers who want a clean, structured, high-end result with clear technical steps and a couture-inspired look. The pattern teaches how to build the body, flap, tubular handle, long strap, and finishing details in a way that feels polished and professional.

What you’ll learn inside the PDF:

rectangular base and 3D wall construction
seamless flap extension from the back wall
tubular top handle construction
long strap attachment
velvet lining preparation
magnetic snap placement
logo plate and scarf finishing details

Why buyers will love this pattern:

elegant black luxury bag design
structured silhouette
clear technical logic
digital instant download
premium handmade finish

Skill level:
Intermediate
Ambitious beginners can also complete it with patience, careful counting, and consistent tension.

Materials used:

10mm textured black acrylic beads
0.6mm clear nylon monofilament
black velvet fabric
sew-in magnetic snap
gold-tone logo plate
silk twill scarf

Important note:
This listing is for a digital PDF pattern only.
No physical bag, beads, hardware, velvet, scarf, or finished item will be shipped.

© 2026 dyasse shop. All rights reserved.'),
  ('beginner-knit-beanie-pattern-pdf-adult-everyday-hat','3e4d03002da7bbb9045a45bfc2bed40b','This Everyday Knit Beanie Pattern by dyasse is a clean, simple, and beginner-friendly knitting pattern designed for adult size.
Perfect for knitters who want a classic beanie that works for everyday wear.

✔ Beginner friendly
✔ Worked in the round
✔ Clear step-by-step instructions
✔ Quick and enjoyable project

📦 WHAT YOU WILL RECEIVE

• 1 PDF knitting pattern
• Adult size instructions
• Easy to follow layout
• Instant digital download

⚠️ This is a digital product. No physical item will be shipped.

🧵 MATERIALS NEEDED

• Worsted weight yarn (approx. 100–120 yards)
• US 8 (5 mm) circular needles (16”)
• US 8 (5 mm) double pointed needles
• Stitch marker
• Tapestry needle

📏 SIZE

• Adult – fits head circumference 21–23 inches (53–58 cm)
• Classic fit (option to knit longer for a slouchy style)

📐 SKILL LEVEL

Beginner / Easy

Basic knitting knowledge required (knit, purl, knitting in the round).

📥 DOWNLOAD

Your files will be available for instant download once payment is confirmed.

© COPYRIGHT

This pattern is for personal use only.
You may sell finished items made from this pattern with credit to dyasse.
Pattern may not be copied, shared, or resold.'),
  ('chunky-crochet-backpack-pattern-pdf-structured-drawstring-mochila','0d404cef41cd07950f748097a779d94a','Create your own structured chunky crochet backpack with this premium pattern by dyasse shop.

The Chunky Cord Mochila Backpack is designed for makers who want a clean, modern, boutique-style result. This pattern teaches you how to build a firm crochet backpack with a structured base, seamless body walls, drawstring eyelets, a fold-over flap with braided edging, and elegant hardware details.

This is not a floppy bag pattern.
It is a high-tension crochet design made to help your finished backpack hold its shape beautifully.

What’s inside:
• Step-by-step PDF tutorial in English
• Structured base construction
• Seamless wall technique
• Drawstring eyelet placement
• Flap construction
• Braided edge finish
• Handle and strap instructions
• Hardware assembly guidance

Skill level: Intermediate

Materials needed:
• 4 mm to 5 mm chunky tubular cotton yarn or thick macrame cord
• 5.0 mm or 6.0 mm crochet hook
• 2 gold D-rings
• 2 chain segments
• Tapestry needle
• Stitch markers

Important:
This listing is for a digital crochet pattern only.
No finished backpack, yarn, hardware, or physical materials are included.

© 2026 dyasse shop. All rights reserved.'),
  ('color-block-crochet-wristlet-keychain-pattern-strap-pdf','4b752fb4aba3acc2ed3b8247de38b266','Make a colorful crochet wristlet keychain with turquoise edging and cheerful coral and mustard blocks. The PDF gives a fixed 96-row color map, clean edge finish, reinforced overlap tab and secure keyring assembly.

YOU WILL RECEIVE
• 1 English PDF pattern written in US terms
• Exact 12-block color sequence
• Row-by-row instructions for all 96 rows
• Edging, blocking, loop and reinforcement guidance
• Hardware placement, measurements and count audit

FINISHED SIZE
Approx. 13 cm folded loop length x 1.6 cm wide. Raw strip length approx. 28 cm.

SKILL LEVEL
Advanced beginner. You should know chains, single crochet, slip stitches, color changes and basic sewing.

MATERIALS
Sport-weight cotton in turquoise teal, coral pink and mustard yellow; 2.25 mm hook; yarn needle; one anchor jump ring; one split keyring.

IMPORTANT
This is a digital crochet pattern, not a finished wristlet. Please contact Dyasse Shop if you need pattern support.

SAFETY
The finished item contains small metal parts and is not a toy. Keep away from children and pets.'),
  ('crochet-baby-booties-pattern-pdf-ballerina-shoes-and-headband-set-with-satin-bow','cb0c7e2b4da95b866b93537831f81aef','Create a boutique-style crochet baby booties pattern PDF featuring soft ballerina-inspired baby shoes with satin ribbon bows and a matching crochet headband. This is a digital crochet pattern, not finished physical booties.

This premium pattern set is designed for makers who want to create a delicate handmade baby gift with a polished luxury finish. The booties feature a structured oval sole, smooth rounded toe shaping, a textured reverse single crochet edge, and a shiny satin bow placed beautifully on the front toe box. The matching ribbed headband completes the set for newborn photos, baby showers, christenings, and special handmade gifts.

🧶 What Makes This Pattern Special

This is not a basic baby bootie pattern. You will learn how to build a clean oval sole, shape the toe with precise decreases, create a neat ballerina-style silhouette, finish the top edge with reverse single crochet, and securely attach satin ribbon bows for a boutique-quality look.

The matching crochet headband adds extra value to the pattern and makes the finished set feel complete, giftable, and perfect for baby photography or handmade shop collections.

📏 Sizes Included

This PDF includes instructions for:

0–3 Months — approx. 9.0–9.5 cm sole
3–6 Months — approx. 10.0–10.5 cm sole

The pattern includes hook guidance and gauge notes to help you achieve the correct finished size.

📥 What You Will Receive

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Instructions for both baby booties and matching headband
• Standard US crochet terminology
• Foundation sole chart
• Construction diagrams and visual references
• Toe-shaping stitch counts
• Reverse single crochet edging instructions
• Satin bow attachment guide
• Materials and tools list
• Finishing and quality-control checklist

⭐ Skill Level

Advanced Beginner to Intermediate

You should be comfortable with basic crochet stitches, working in joined rounds, counting stitches, making decreases, and following structured shaping instructions. The pattern is written clearly so each phase is easy to follow.

🧵 Materials Needed

• DK or light worsted baby cotton/acrylic yarn
• 2.5 mm crochet hook for 0–3 months
• 3.0 mm crochet hook for 3–6 months
• Pink satin ribbon for the bootie bows
• Wider satin ribbon for the headband bow
• Stitch markers
• Yarn needle
• Sewing needle and matching thread
• Scissors

Recommended yarn color: soft baby pink, blush pink, pastel pink, or ballet pink

🎁 Perfect For

• Baby shower gifts
• Newborn photography props
• Handmade baby boutiques
• Christening accessories
• Baby girl outfit sets
• Crochet gift projects
• Handmade shop inventory
• Luxury baby keepsakes

⚠️ Important Digital Product Notice

This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.

No finished baby booties will be shipped.
No physical headband will be shipped.
No yarn, ribbon, or tools are included.

Your PDF file will be available to download after purchase.

Because this is a digital item, returns, exchanges, or refunds are not accepted after download.

✅ Selling Finished Items

You may sell finished physical booties and headbands made from this pattern in small handmade quantities.

Please credit Dyasse Shop as the original designer when possible.

You may not copy, resell, share, distribute, rewrite, translate, upload, or claim this digital pattern or its images as your own.

© 2026 Dyasse Shop. All rights reserved.'),
  ('crochet-baby-booties-pattern-pdf-rainbow-toe-prewalker-shoes-lace-tie-newborn-tutorial','a62b5d0d7a6c8fb83afe457a293f6544','Create your own sweet rainbow toe baby booties with this premium crochet pattern PDF by dyasse shop.

The Rainbow Toe Baby Booties are designed for makers who love soft, delicate baby footwear with a clean handmade finish. This pattern guides you step by step to create white newborn booties featuring a rounded crochet sole, pastel striped midsole, open lace-tie ankle, rainbow toe appliqué, and soft white scallop cloud trim.

Perfect for baby shower gifts, newborn photo props, handmade baby outfits, and boutique-style crochet projects.

WHAT THIS PATTERN INCLUDES:
• Step-by-step crochet PDF tutorial in English
• US crochet terms
• Newborn / 0–3 months size
• Oval crochet sole construction
• Pastel striped midsole detail
• White upper body shaping
• Toe vamp and heel cup instructions
• Long lace-tie ankle cords
• Rainbow toe motif instructions
• White scallop cloud trim
• Separate diagrams and quick-reference chart
• Gauge, materials, abbreviations, safety notes, and care notes

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Crochet Terms: US terms
• Skill Level: Intermediate
• Size: Newborn / 0–3 months
• Finished Sole Length: approx. 9 cm / 3.5 in
• Style: Rainbow baby booties / lace-tie prewalker shoes
• Design Focus: Soft newborn footwear with pastel rainbow detail

MATERIALS NEEDED:
• Fine / sport-weight mercerized cotton
• White cotton yarn
• Pink cotton yarn
• Yellow cotton yarn
• Mint / aqua cotton yarn
• Sage green cotton yarn
• Turquoise cotton yarn
• 2.5 mm crochet hook
• Tapestry needle
• Stitch markers
• Scissors

PERFECT FOR:
• Baby shower gift projects
• Newborn photo prop outfits
• Handmade baby girl booties
• Rainbow baby theme gifts
• Crochet sellers making boutique baby footwear
• Makers who love soft pastel crochet patterns
• Prewalker baby shoe projects

IMPORTANT SAFETY NOTE:
These booties are decorative prewalker baby booties and should be used with supervision only. Remove during sleep and unsupervised periods. The design uses ankle ties, so always keep cords secure and inspect before use.

IMPORTANT DIGITAL PRODUCT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.

No finished booties, no yarn, no hook, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with clarity, soft detail, and elevated handmade design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, resell, translate, or redistribute this pattern.'),
  ('crochet-baby-booties-pattern-pdf-ribbed-infant-shoes-daisy-bow-tutorial-3-sizes','976e688eb696228ef8bbc3c96ef65eb0','Create a boutique-style pair of ribbed crochet baby booties with this detailed digital crochet pattern. This is a PDF pattern, not finished physical shoes.

This premium crochet pattern teaches you how to make soft baby booties with a structured oval sole, a clean enclosed rounded toe, a beautiful horizontal ribbed texture, and a sweet white polka-dot bow finished with a tiny daisy center.

Designed in two delicate color editions — Pastel Blue and Baby Pink — this pattern is perfect for baby shower gifts, newborn photography props, handmade baby boutiques, and special crochet gift projects.

🧶 What Makes This Pattern Special

This is not a basic baby bootie pattern. You will learn how to create a polished, boutique-quality shape using a structured oval sole, precise toe decreases, and a raised ribbed body texture created with the 3rd-loop technique.

The finished booties have a premium handmade look with a soft rounded front, visible stitch definition, and a beautiful daisy bow detail that makes the design stand out in photos and gifts.

📏 Sizes Included

This PDF includes instructions for:

0–3 Months
3–6 Months
6–9 Months

The pattern includes stitch counts, sizing guidance, and construction charts to help you follow each phase clearly.

📥 What You Will Receive

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Standard US crochet terminology
• Instructions for Pastel Blue and Baby Pink editions
• Structured oval sole instructions
• Ribbed body texture instructions
• Toe decrease shaping guide
• ASCII stitch charts
• Technical construction diagrams
• Materials and tools list
• Ribbon and daisy applique specifications
• Finishing and quality-control checklist

⭐ Skill Level

Intermediate

You should be comfortable with basic crochet stitches, working in joined rounds, counting stitches, making decreases, and working into the 3rd loop to create ribbed texture.

Every construction phase is explained clearly so you can follow the pattern step by step.

🧵 Materials Needed

• Premium DK weight baby cotton yarn
• 2.5 mm, 2.75 mm, or 3.0 mm crochet hook
• Stitch markers
• Yarn needle
• Scissors
• White ribbon with black polka dots
• Tiny daisy appliques, approx. 10–12 mm
• Sewing needle and matching thread

Recommended yarn colors:

Pastel Blue Edition: powder blue, soft sky blue, baby blue
Baby Pink Edition: blush pink, ballet pink, soft rose pink

🎁 Perfect For

• Baby shower gifts
• Newborn photography props
• Handmade baby boutiques
• Crochet baby gift sets
• Infant slipper projects
• DIY baby accessories
• Spring and summer baby outfits
• Handmade shop inventory

⚠️ Important Digital Product Notice

This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.

No finished baby booties will be shipped.
No yarn, ribbon, daisy appliques, hooks, or physical materials are included.
Your PDF file will be available to download after purchase.

Because this is a digital product, returns, exchanges, or refunds are not accepted after download.

✅ Selling Finished Items

You may sell finished physical booties made from this pattern in small handmade quantities.

Please credit Dyasse Shop as the original designer when possible.

You may not copy, resell, share, distribute, rewrite, translate, upload, or claim this digital pattern or its images as your own.

© 2026 Dyasse Shop. All rights reserved.'),
  ('crochet-baby-booties-pattern-pdf-scalloped-newborn-shoes-with-ribbon','2c4135926a086a5cf202a6561dce58dd','Create a beautiful pair of crochet baby booties with a soft blush-pink boutique look, a textured ribbed body, a scalloped shell-stitch edge, and a delicate satin ribbon bow.

This premium PDF pattern is designed for makers who want to create elegant handmade baby shoes for newborn gifts, baby showers, photography props, or small handmade shop collections.

These booties feature a rounded enclosed toe, horizontal ribbed texture, evenly spaced ribbon eyelets, and a graceful scalloped top edge for a polished heirloom-style finish.

🧶 WHAT YOU WILL MAKE

A luxury pair of soft blush pink crocheted baby booties featuring:

• Horizontal ribbed crochet texture
• Rounded closed toe shape
• Scalloped shell-stitch ankle edge
• Eyelet row for satin ribbon
• Front satin ribbon bow
• Boutique-style baby shoe finish

📏 SIZES INCLUDED

• 0–3 Months — approx. 9 cm sole
• 3–6 Months — approx. 10 cm sole
• 6–9 Months — approx. 11 cm sole

📥 WHAT YOU WILL RECEIVE

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Structured sole construction
• Ribbed body technique using 3rd-loop texture
• Toe shaping and decrease guidance
• Eyelet row instructions for ribbon placement
• Scalloped shell-stitch edge instructions
• Ribbon finishing and bow assembly guide
• ASCII stitch charts and text diagrams
• US crochet terminology
• Materials and tools list

🧵 MATERIALS NEEDED

• DK weight cotton yarn
• 2.5 mm crochet hook
• Thin blush pink satin ribbon
• Tapestry needle
• Sharp scissors

⭐ SKILL LEVEL

Intermediate

You should be comfortable with basic crochet stitches, working in the round, increases, decreases, and shell stitches. The pattern is written clearly so each shaping step is easy to follow.

🎁 PERFECT FOR

• Baby shower gifts
• Newborn photography props
• Handmade baby boutique items
• Crochet baby shoe collections
• Elegant handmade keepsakes
• DIY newborn accessories

⚠️ IMPORTANT DIGITAL ITEM NOTICE

This listing is for a digital PDF crochet pattern only.

No physical booties, yarn, ribbon, or finished product will be shipped. Your file will be available to download after purchase.

Due to the digital nature of this product, refunds, returns, or exchanges are not accepted.

⚖️ COPYRIGHT & SELLING POLICY

You may sell finished booties made from this pattern in small handmade quantities.

You may not copy, resell, share, reproduce, translate, redistribute, or upload this PDF pattern, its text, photos, charts, or diagrams.

© 2026 Dyasse Shop. All rights reserved.'),
  ('crochet-baby-booties-pattern-t-bar-shoes-tutorial-star-bow-infant-3-6m-pdf-download','19d9f3b8bbb98bde11d61fe92931d421','The Star Bow T-Bar baby booties pattern features a boutique-inspired infant shoe silhouette. The Star Bow T-Bar Baby Booties are designed for makers who love elegant baby footwear with soft texture, warm neutral tones, and delicate handmade detail. This pattern guides you step by step to create decorative soft-soled baby booties featuring a white textured crochet upper, a warm brown crochet sole, a center T-bar, a horizontal ankle strap, and a beautiful white star-print tulle bow.

This design is perfect for baby shower gifts, newborn-style photo outfits, handmade keepsakes, boutique baby accessories, and elegant prewalker crochet projects.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF crochet pattern in English
• US crochet terms
• Written instructions for 3–6 months
• Finished sole length approx. 10.5 cm / 4 in
• Brown oval crochet sole construction
• White side wall and heel cuff instructions
• Shaped toe / vamp construction
• Center T-bar and ankle strap assembly
• Star-print tulle bow finishing guide
• Safe button-loop / sewn closure guidance
• Display-only gold pin styling note
• Schematic diagrams included inside the PDF
• Gauge, materials, abbreviations, safety notes, and care notes

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Crochet Terms: US terms
• Skill Level: Advanced Beginner – Intermediate
• Size: 3–6 months
• Sole Length: approx. 10.5 cm / 4 in
• Style: T-bar baby booties / soft sole baby shoes
• Design Focus: Decorative crochet baby footwear with star bow detail

MATERIALS NEEDED:
• Sport / DK mercerized cotton yarn in white
• Sport / DK cotton yarn in warm brown / camel
• White star-print tulle or organza ribbon
• 2.75 mm crochet hook
• Tapestry needle
• Matching sewing thread
• Stitch markers
• Scissors
• Optional gold pin for photo styling only

IMPORTANT SAFETY NOTE:
The gold pin shown in the photos is for styling and display only. It should be removed before baby wear. The written pattern includes a safer button-loop, closed flat charm, or sewn closure option. Finished booties are decorative soft-soled baby booties, not walking shoes. Always supervise use and remove before sleep.

PERFECT FOR:
• Baby shower gift projects
• Handmade baby girl booties
• Boutique baby photo props
• Crochet baby shoe makers
• Soft sole infant shoe projects
• Elegant keepsake baby accessories
• Makers who love detailed crochet footwear patterns

IMPORTANT DIGITAL PRODUCT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.

No finished booties, no yarn, no hook, no ribbon, no pin, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with clarity, soft detail, and elevated handmade design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, resell, translate, or redistribute this pattern.'),
  ('crochet-baby-clog-pattern-structured-sage-green-shoes-tutorial-pdf-download','23572a5a81879ebdd593d09d45fec3d8','Create your own structured sage green baby clogs with this premium PDF masterclass by dyasse shop.

The Sage Botanical Baby Clogs are designed for makers who want a polished, boutique-style result. This pattern teaches you how to build beautifully structured crocheted baby clogs with a rounded toe-box canopy, a sturdy sole, a pivoting strap, and rustic wooden button details.

Unlike soft crochet booties that lose their shape, this design focuses on structure, precise shaping, clean edging, and professional finishing so the finished clogs look elegant, modern, and beautifully handmade.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF tutorial in English
• Flat oval sole construction
• Optional double sole with EVA foam support
• Structured toe-box canopy shaping
• Heel cup construction
• Non-stretch opening edge
• Separate articulated strap with buttonhole loops
• Wooden button placement and pivot assembly guidance
• Clean technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Skill Level: Intermediate to Advanced
• Style: Structured baby clogs / boho baby shoes
• Design Focus: Baby clog architecture and boutique finishing

SIZES INCLUDED:
• 0–3 months
• 3–6 months
• 6–9 months

MATERIALS NEEDED:
• 100% premium cotton yarn, medium / worsted weight
• Sage or olive green yarn
• 2 mm EVA foam sheet (optional)
• 15 mm wooden buttons
• 3.0 mm or 3.5 mm crochet hook
• Stitch markers
• Tapestry needle
• Scissors

PERFECT FOR:
• Makers who love premium baby crochet patterns
• Crocheters looking for a boutique-style baby clog design
• Buyers who want a digital DIY tutorial with structure and polish
• Handmade gift makers creating beautiful baby shower gifts

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished clogs, no yarn, no buttons, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('crochet-baby-dress-pattern-off-shoulder-ombre-skirt-frock-set-pdf-download','1adbd5b18d8aeb6585165a2e0ede9b99','Create your own boutique-style off shoulder baby girl frock set with this premium crochet pattern PDF by dyasse shop.

The Off-Shoulder Ombré Shell Baby Girl Frock Set is designed for makers who love elegant baby crochet patterns with a polished handmade finish. This pattern teaches you how to create a delicate baby frock featuring a deep purple scalloped yoke, a clean white bodice, a flared ombré shell-stitch skirt, a pearl-accented waist bow, a matching headband band, and two beaded bow appliqués.

Unlike simple baby dress patterns, this design focuses on visual structure, color-block balance, lace texture, clean waist finishing, and boutique-style presentation — perfect for crocheters who want a finished piece that looks refined, detailed, and gift-ready.

WHAT THIS PATTERN INCLUDES:
• Step-by-step crochet PDF tutorial in English
• Off-shoulder yoke band construction
• White bodice with back opening
• Deep purple waist trim detail
• Flared shell-stitch skirt worked in ombré color blocks
• Scalloped deep purple hem
• Pearl-accented front bow instructions
• Two matching beaded bow appliqués
• Matching baby headband band
• Separate diagrams and stitch charts
• Baby safety notes for beads, buttons, bows, and headband
• Clean technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Crochet Terms: US terms
• Skill Level: Intermediate
• Main Size: 0–6 months
• Bonus Notes: 6–12 months adjustment guidance
• Style: Baby girl frock set / boutique crochet dress
• Design Focus: Off-shoulder yoke, ombré shell skirt, matching accessory set

MATERIALS NEEDED:
• Baby DK / Light 3 yarn
• Deep purple yarn
• White or cream yarn
• Peach / salmon yarn
• Lavender yarn
• 4.0 mm crochet hook
• Pearl-style beads
• 2 baby-safe buttons
• Sewing needle and thread
• Tapestry needle
• Stitch markers
• Scissors

PERFECT FOR:
• Makers who love premium baby crochet patterns
• Crocheters looking for an elegant baby dress PDF
• Handmade baby shower gift projects
• Boutique-style baby girl outfits
• Crochet sellers creating photo-ready handmade pieces
• Makers who enjoy shell stitch, lace texture, and matching accessories

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.

No finished dress, no yarn, no beads, no buttons, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with clarity, structure, and elevated handmade design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, resell, translate, or redistribute this pattern.'),
  ('crochet-baby-sandal-pattern-pdf-rainbow-boho-structured-shoes-tutorial','7133d7141832e3b8ae68830b66b4539a','Create your own structured rainbow baby sandals with this premium PDF masterclass by dyasse shop.

The Rainbow Boho-Chic Baby Sandal is designed for makers who want a polished, boutique-style result. This pattern teaches you how to build beautifully structured crocheted baby sandals with a double sole, hidden EVA foam support, rainbow toe straps, heel support, and a functional ankle buckle.

Unlike soft crochet booties that collapse easily, this design focuses on structure, precise anchor points, clean finishing, and real footwear construction so the finished sandals look elegant, refined, and professionally made.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF tutorial in English
• Oval sole construction for all sole layers
• EVA foam “sandwich” sole assembly
• Rainbow front strap placement with exact anchor points
• Heel cup and ankle strap construction
• Functional buckle attachment guidance
• Clear technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Skill Level: Intermediate to Advanced
• Style: Boho baby sandals / structured crochet baby shoes
• Design Focus: Structured baby footwear construction

SIZES INCLUDED:
• 0–3 months
• 3–6 months

MATERIALS NEEDED:
• 100% mercerized cotton yarn, Size 2 Fine / Sport weight
• Main color: beige or mocha
• Small amounts of pink, purple, blue, green, yellow, and orange
• 2 mm EVA foam sheet
• Flexible fabric glue
• 2 tiny metal buckles (10–12 mm)
• 2.5 mm or 3.0 mm crochet hook
• Stitch markers
• Tapestry needle
• Scissors

PERFECT FOR:
• Makers who love premium baby crochet patterns
• Crocheters looking for a boutique-style baby sandal design
• Buyers who want a digital DIY tutorial with structure and polish
• Handmade gift makers creating special baby shower gifts

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished sandals, no yarn, no buckles, no foam, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('crochet-baby-sandals-pattern-pdf-black-platform-t-strap-shoes-gold-stud-buckle-tutorial','a10841b276d6582c416bb81ff187863d','Create your own boutique-style black crochet baby platform sandals with this premium PDF pattern by dyasse shop.

The Black Crochet Baby Platform T-Strap Sandals are designed for makers who love structured baby footwear, clean modern silhouettes, and polished handmade details. This pattern teaches you how to build a dense crocheted platform sole, an open-toe sandal shape, a center T-strap with gold stud accents, a functional buckle-style ankle strap, and a supportive sling-back heel strap.

Unlike basic soft baby booties, this design focuses on structure, shaping, hardware placement, reinforced assembly, and a boutique footwear finish — perfect for makers who want a bold, elegant, photo-ready baby sandal pattern.

WHAT THIS PATTERN INCLUDES:
• Step-by-step crochet PDF tutorial in English
• US crochet terms
• Full written instructions for 3 baby sizes
• Structured oval sole base
• Raised platform wall construction
• Optional EVA / firm insert support method
• Open-toe front band instructions
• Center T-strap with 3 gold stud placement
• Buckle tab and adjustable ankle tail construction
• Sling-back heel strap instructions
• Hardware attachment and reinforcement guidance
• Separate diagrams and charts PDF
• Baby safety notes for hardware, buckle, adhesive, and inserts
• No-hardware substitution note for a safer photo-prop version

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Crochet Terms: US terms
• Skill Level: Intermediate
• Sizes Included: 0–3 months, 3–6 months, 6–9 months
• Style: Crochet baby sandals / platform baby shoes
• Design Focus: Structured sole, T-strap upper, gold hardware, boutique finish

SIZES INCLUDED:
• 0–3 months
• 3–6 months
• 6–9 months

MATERIALS NEEDED:
• Solid black DK / Light 3 cotton yarn
• 3.0 mm crochet hook
• Gold-tone round studs
• Gold-tone buckles
• Optional EVA / firm foam insert
• Optional fabric or craft adhesive
• Sewing needle and strong thread
• Tapestry needle
• Stitch markers
• Scissors

PERFECT FOR:
• Makers who love premium baby crochet patterns
• Crocheters looking for a structured baby sandal design
• Handmade baby shower gift projects
• Boutique baby photo props
• Crochet sellers creating polished baby footwear
• Makers who enjoy detailed assembly and clean finishing

IMPORTANT SAFETY NOTE:
This pattern includes small hardware such as studs and buckles. Finished sandals should be used as decorative photo props or for supervised wear only. Never use during sleep, and always inspect all hardware before every wear.

IMPORTANT DIGITAL PRODUCT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.

No finished sandals, no yarn, no hardware, no buckles, no inserts, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated handmade design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, resell, translate, or redistribute this pattern.'),
  ('crochet-baby-sandals-pattern-pdf-boho-booties-pink-bow-summer-shoes-newborn-gift','254dab8dd0eddc9955ed3ab58ddcd828','Boho-style baby sandals with a soft mocha look form the featured design in this crochet PDF. The Boho Baby Sandals are designed with a soft mocha cotton look, a closed front toe, open summer sides, a back heel strap, a tiny gold buckle detail, and a pastel pink crocheted cord bow on the front. They make a beautiful handmade project for baby showers, summer outfits, photo props, and keepsake gifts.

This is a digital crochet pattern only. No finished shoes will be shipped.

WHAT YOU WILL GET:
• 1 PDF crochet pattern for Boho Baby Sandals
• Step-by-step written instructions in US crochet terms
• Size guide included: 0-3M, 3-6M, 6-9M, 9-12M
• Sole, toe box, heel, strap, and bow instructions
• Stitch count charts and placement guidance
• Materials and tools list
• Optional fabric insole instructions for a boutique-style finish

PATTERN DETAILS:
• Skill Level: Easy / Confident Beginner
• Language: English
• Crochet Terms: US Terms
• Yarn: Fine / Sport Weight Cotton Yarn, Size 2 or light Size 3
• Hook: 2.5 mm
• Main Color: Mocha / Light Brown
• Bow Color: Pastel Pink
• Extra Details: Tiny gold buckle and optional dotted fabric insole

PLEASE NOTE:
This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.
You will not receive a physical pair of sandals.

After PayPal confirms payment on dyasse.com, download your PDF from your Dyasse Shop account under Orders.

Because this is a digital product, contact Dyasse Shop via dyasse.com/contact if you experience a problem with the file or pattern.

COPYRIGHT:
This pattern and its images are the property of Dyasse Shop. You may sell finished physical sandals made from this pattern in small quantities, but you may not copy, share, resell, rewrite, translate, upload, or redistribute the digital pattern or its images.'),
  ('crochet-baby-sandals-pattern-pdf-butterfly-t-strap-shoes-double-sole-couture-tutorial','9a9d8fa478252b28555adb1bcc9653bd','Create your own couture-inspired baby sandals with this premium PDF masterclass by dyasse shop.

The Rose Gold Butterfly T-Strap Baby Sandals are designed for makers who want a polished, boutique-style result. This pattern teaches you how to build beautifully structured crocheted baby sandals with a reinforced double sole, a refined T-strap upper, a heel cup with buckle closure, and luxurious butterfly embellishment details.

Unlike soft crochet booties that lose their shape, this design focuses on structure, precise shaping, clean finishing, and couture-level presentation so the finished sandals look elegant, feminine, and beautifully handmade.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF tutorial in English
• Oval sole construction
• EVA foam double-sole support method
• T-strap architecture and anchor-point placement
• Heel cup and ankle harness construction
• Buckle integration guidance
• Rhinestone strip placement
• Butterfly appliqué placement
• Clean technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Skill Level: Intermediate to Advanced
• Style: Structured baby sandals / couture butterfly baby shoes
• Design Focus: Baby sandal architecture and luxury finishing

SIZES INCLUDED:
• 0–3 months
• 3–6 months
• 6–9 months
• 9–12 months

MATERIALS NEEDED:
• 100% mercerized cotton yarn, Sport or DK weight
• Soft rose pink yarn
• 2 mm white EVA foam sheet
• Flexible fabric glue
• Gold metal shoe buckle
• Gold rhinestone strip
• Pink butterfly appliqué
• 2.5 mm or 3.0 mm crochet hook
• Stitch markers
• Tapestry needle
• Hot glue gun

PERFECT FOR:
• Makers who love luxury baby crochet patterns
• Crocheters looking for a boutique-style baby sandal design
• Buyers who want a premium digital DIY tutorial
• Handmade gift makers creating elegant baby shower gifts

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished sandals, no yarn, no buckle, no rhinestones, no butterfly appliqués, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('crochet-baby-sandals-pattern-pdf-lattice-toe-infant-shoes-tutorial-pink-and-blue','39db68e77301bb74bad07acf7763948f','Create a boutique-quality pair of lattice-toe crochet baby sandals with this detailed digital crochet pattern. This is a PDF pattern, not finished shoes.

Designed for makers who love polished baby footwear, this pattern teaches you how to create delicate crocheted sandals with an elegant open-lattice toe, soft crocheted laces, a structured baby-shoe shape, and a small pearl button detail for a luxury handmade finish.

This design includes instructions for both Baby Pink and Pastel Blue colorways, making it perfect for newborn gifts, baby showers, twin projects, summer baby outfits, boutique photography props, and handmade shop collections.

🧶 What Makes This Pattern Special

This is not a basic baby bootie pattern. You will learn how to build a clean oval sole, shape the side panels, create the open mesh lattice toe, add a separate front vamp, form lacing eyelets, and finish the sandals with pearl-button details.

The result is a refined, boutique-style crochet baby sandal that looks elegant, breathable, and professionally finished while keeping the charm of handmade crochet.

📏 Sizes Included

This PDF includes instructions for:

0–3 Months — approx. 9.5 cm sole
3–6 Months — approx. 10.8 cm sole
6–12 Months — approx. 12 cm sole

The pattern includes hook guidance so you can adjust sizing with the correct crochet hook and gauge.

📥 What You Will Receive

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Standard US crochet terminology
• Detailed construction phases
• Lattice toe-box instructions
• Stitch counts for multiple baby sizes
• Materials and tools list
• Pearl button placement guide
• Color guide for pink and blue versions
• Diagrams and visual construction references

⭐ Skill Level

Intermediate

You should be comfortable with basic crochet stitches, working around a sole, counting stitches, using chain spaces, and following structured shaping instructions. The lattice toe section is clearly explained step by step.

🧵 Materials Needed

• Fingering-weight or fine cotton yarn
• Crochet hook according to size
• Yarn needle
• Stitch markers
• Scissors
• Two small pearl buttons, approx. 8 mm
• Optional blocking tools

Recommended colors:

Pink Version: baby pink, blush pink, or soft rose cotton
Blue Version: pastel blue, powder blue, or baby blue cotton

⚠️ Important Digital Product Notice

This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.

No finished baby sandals will be shipped.
No physical product is included.
Your file will be available to download after purchase.

Because this is a digital product, refunds, returns, or exchanges are not accepted after download.

✅ You May Sell Finished Items

You may sell finished baby sandals made from this pattern in small handmade quantities.

Please credit Dyasse Shop as the designer when possible.

You may not copy, resell, share, rewrite, redistribute, or upload this PDF pattern or its images anywhere.

© 2026 Dyasse Shop. All rights reserved.'),
  ('crochet-baby-sandals-pattern-pdf-nautical-t-strap-color-block-double-sole-tutorial','6966986c3e765b76a3be2de6958e9d8e','Create your own structured nautical color-block baby sandals with this detailed crochet pattern by dyasse shop.

This design is made for makers who want a polished, boutique-style finish. The pattern teaches you how to build a beautiful pair of baby sandals with a two-tone sole, modular T-strap construction, white topstitch-style surface slip stitching, a wooden button detail, and a functional buckle strap.

This is not a basic floppy sandal pattern.
It is a more structured design created to give a neat, tailored, high-end result.

What’s included
Step-by-step PDF tutorial in English
Two-tone double sole construction
Modular front strap assembly
Vertical T-strap instructions
Surface slip-stitch detailing
Heel strap and buckle guidance
Clear construction flow for easy assembly
Technical layout for a clean learning experience
Pattern details
Format: Digital PDF download
Language: English
Skill level: Intermediate to Advanced
Style: Nautical baby sandals / T-strap baby shoes / color-block crochet sandals
Sizes included
0–3 months
3–6 months
6–9 months
9–12 months
Materials needed
Sport or DK weight cotton yarn
Navy blue yarn
White yarn
Rust / terracotta yarn
2.5 mm or 3.0 mm crochet hook
2 silver buckles
2 wooden buttons
Optional EVA foam for extra sole structure
Tapestry needle
Stitch markers
Perfect for
Baby boy sandals
Nautical baby outfits
Summer baby shoes
Handmade baby shower gifts
Boutique-style crochet footwear
Important note

This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished shoes, yarn, buckles, buttons, or physical materials are included.

dyasse shop
Patterns designed with structure, clarity, and elegant finishing.

© 2026 dyasse shop. All rights reserved.'),
  ('crochet-baby-sandals-pattern-pdf-red-gold-t-strap-shoes-double-sole-and-headband-set','b070d9387848d91bc174e55c4b2153cc','Create a striking boutique-style baby accessory set with this detailed crochet baby sandals pattern PDF. This digital tutorial teaches you how to make red and gold baby T-strap sandals with a sturdy double sole, metallic gold trim, gold bead flower details, a Velcro ankle strap, and a matching triple-flower crochet headband.

This is a digital crochet pattern, not finished physical sandals.

Designed for makers who love premium baby footwear, this pattern is perfect for baby shower gifts, newborn photo props, handmade baby boutiques, special occasion outfits, and luxury crochet gift sets.

🧶 What Makes This Pattern Special

This is not a basic baby bootie pattern. You will learn how to create a structured double sole using two crocheted soles with an EVA foam insert placed between them for a firmer, more realistic shoe base.

The sole is finished with a metallic gold slip-stitch trim for a luxury handmade look. The front uses a T-strap / toe-loop sandal construction decorated with 3D crochet flowers and tiny gold bead centers. The heel cup extends into a functional ankle strap that loops through a small gold ring and closes with a sewn black Velcro tab.

The matching red crochet headband adds extra value to the pattern, featuring three aligned flowers with gold bead centers for a complete boutique baby set.

📏 Sizes Included

This PDF includes instructions for:

0–3 Months — approx. 9 cm sole
3–6 Months — approx. 10 cm sole
6–9 Months — approx. 11 cm sole

The pattern includes stitch counts, diagrams, charts, and assembly guidance for each size.

📥 What You Will Receive

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Standard US crochet terminology
• Baby sandal construction guide
• Matching triple-flower headband instructions
• Double sole and EVA foam insert method
• Metallic gold trim instructions
• T-strap / toe-loop upper construction
• 3D crochet flower chart
• Gold bead placement guide
• Heel cup and Velcro strap assembly
• Structural diagrams and visual schematics
• Materials and tools list
• Finishing and quality-control checklist

⭐ Skill Level

Intermediate to Advanced

You should be comfortable with basic crochet stitches, working in rounds, counting stitches carefully, shaping small footwear pieces, and assembling crochet with extra materials such as Velcro, metal rings, beads, and EVA foam.

Every phase is clearly explained with diagrams.

🧵 Materials Needed

• Premium red cotton yarn
• Metallic gold accent yarn
• 2.5 mm crochet hook
• White EVA foam sheet for sole inserts
• Small gold metal rings
• Small gold beads
• Thin black Velcro strips
• Sewing needle
• Nylon thread
• Yarn needle
• Stitch markers
• Scissors

Recommended color palette:

Vivid red, ruby red, cherry red, metallic gold, black Velcro, white EVA insert

🎁 Perfect For

• Baby shower gifts
• Newborn photography props
• Baby girl crochet outfits
• Handmade baby boutiques
• Special occasion baby shoes
• Crochet baby sandal projects
• DIY infant footwear
• Luxury crochet gift sets
• Finished handmade shop inventory

⚠️ Important Digital Product Notice

This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.

No finished baby sandals will be shipped.
No physical headband will be shipped.
No yarn, foam, Velcro, gold rings, beads, hooks, or materials are included.

Your PDF file will be available to download after purchase.

Because this is a digital item, returns, exchanges, or refunds are not accepted after download.

✅ Selling Finished Items

You may sell finished physical sandals and headbands made from this pattern in small handmade quantities.

Please credit Dyasse Shop as the original designer when possible.

You may not copy, resell, share, distribute, rewrite, translate, upload, or claim this digital PDF pattern, text, diagrams, charts, or images as your own.

© 2026 Dyasse Shop. All rights reserved.'),
  ('crochet-baby-sandals-pattern-pdf-teddy-bear-double-sole-tutorial','439908498b6baecc39128c91d44ecb24','Create your own structured teddy bear baby sandals with this premium PDF masterclass by dyasse shop.

The Denim Bear Baby Sandals are designed for makers who want a polished, boutique-style result. This pattern teaches you how to build beautifully structured crocheted baby sandals with a double sole, open side gaps, a heel cup with button strap, and an adorable 3D teddy bear appliqué on the front.

Unlike soft crochet booties that lose their shape, this design focuses on structure, precise shaping, clean finishing, and professional assembly so the finished sandals look elegant, playful, and beautifully handmade.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF tutorial in English
• Oval sole construction for all sole layers
• Optional double sole with EVA foam support
• Cut-out toe box and side-gap mapping
• Heel cup and ankle strap construction
• Functional button closure guidance
• 3D teddy bear appliqué mini-pattern
• Clean technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Skill Level: Intermediate to Advanced
• Style: Structured baby sandals / teddy bear baby shoes
• Design Focus: Baby sandal architecture and appliqué finishing

SIZES INCLUDED:
• 0–3 months
• 3–6 months
• 6–9 months

MATERIALS NEEDED:
• 100% cotton yarn, Sport or DK weight
• Denim blue, beige, white, and dark brown yarn
• Optional 2 mm EVA foam sheet
• 15 mm wooden buttons
• Tiny black beads or black yarn for embroidered eyes
• 2.5 mm or 3.0 mm crochet hook
• Stitch markers
• Tapestry needle
• Scissors

PERFECT FOR:
• Makers who love premium baby crochet patterns
• Crocheters looking for a boutique-style baby sandal design
• Buyers who want a digital DIY tutorial with structure and polish
• Handmade gift makers creating adorable baby shower gifts

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished sandals, no yarn, no buttons, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.

Materials
cotton yarn, denim blue yarn, beige yarn, wooden buttons, eva foam sheet, crochet hook, stitch markers, tapestry needle, scissors'),
  ('crochet-baby-sandals-pattern-red-beige-braided-toe-shoes-pdf-download','bc11a49cd9a6b1a73a9fb8bf31567f77','No physical sandals will be shipped.

Create a beautiful pair of red beige braided toe crochet baby sandals with this premium PDF crochet pattern by dyasse shop.

This design features a warm camel/beige crochet base, bold red edging, an open toe sandal shape, a raised oval sole, a chunky red-white-camel braided toe band, a side ankle strap, and a clean white button detail. The result is a boutique-style baby sandal perfect for handmade gifts, baby shower projects, summer outfits, and newborn photo props.

This pattern is designed for makers who love detailed baby crochet patterns with a polished handmade finish.

What This Pattern Includes

• Step-by-step written crochet instructions
• US crochet terms
• Clear construction guidance
• Oval sole and raised wall structure
• Open toe sandal shaping
• Braided toe band instructions
• Ankle strap and button closure
• Assembly and finishing notes
• Baby safety and care guidance
• Printable PDF format

Pattern Details

• Format: Digital PDF download
• Language: English
• Skill Level: Intermediate
• Style: Crochet baby sandals / open toe baby shoes
• Colors shown: camel beige, red, and white
• Product type: Crochet pattern only

Perfect For

• Baby shower handmade gifts
• Summer baby outfits
• Newborn photo props
• Boutique-style crochet projects
• Crochet baby shoe makers
• DIY baby sandal lovers
• Makers selling finished handmade baby items

Important Note

This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
You will not receive finished sandals, yarn, buttons, or any physical materials.

Finished size may vary depending on yarn, hook size, and personal tension. Please check gauge before starting and always secure buttons and raised details carefully.

For baby safety, these sandals are decorative soft baby shoes and should be used only with supervision.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, resell, or redistribute this pattern.'),
  ('crochet-baby-shoes-pattern-pdf-mary-jane-booties-double-sole-and-headband','ff9bc587ca8d2627e75a633878562b1d','Create a boutique-quality crochet baby shoes pattern PDF featuring dusty pink Mary Jane baby booties with a sturdy double sole, scalloped shell-stitch toe box, tiny gold buckle strap, and a matching floral crochet headband.

This is a digital crochet pattern, not finished physical shoes.

Designed for makers who want a premium baby gift project, this set is perfect for baby showers, newborn photography props, baby girl outfits, handmade boutique inventory, christening accessories, and luxury crochet gift collections.

🧶 What Makes This Pattern Special

This pattern is not a basic baby bootie tutorial. You will learn the professional double sole construction method used to create a stronger, more realistic baby shoe base.

The design uses two crocheted soles with a thin white EVA foam insert sandwiched between them, creating a thicker and more structured foundation. The closed Mary Jane toe is finished with a beautiful scalloped shell-stitch edge, giving the shoes a polished boutique look.

The matching crochet headband adds extra value to the set, featuring a 3D crochet flower, small green leaves, and a pearl center for a complete handmade baby accessory collection.

📏 Sizes Included

This PDF includes instructions for:

0–3 Months — approx. 9 cm sole
3–6 Months — approx. 10 cm sole
6–9 Months — approx. 11 cm sole

The pattern includes stitch counts, shaping instructions, and visual charts for each construction phase.

📥 What You Will Receive

You will receive a digital PDF crochet pattern including:

• Step-by-step written instructions
• Standard US crochet terminology
• Instructions for baby Mary Jane shoes
• Matching floral headband instructions
• Double sole construction guide
• EVA foam insert placement instructions
• Scalloped shell-stitch toe chart
• Heel cup and buckle strap instructions
• Technical diagrams and visual schemas
• Materials and tools list
• Finishing and quality-control checklist

⭐ Skill Level

Intermediate

You should be comfortable with basic crochet stitches, working in the round, counting stitches, shaping a toe box, making shell stitches, and assembling crochet pieces.

The double-sole construction is explained step by step with diagrams.

🧵 Materials Needed

• DK weight cotton yarn
• 2.5 mm crochet hook
• White EVA foam sheet for sole inserts
• Tiny gold metal buckles
• Small faux pearls
• Nylon thread
• Sewing needle
• Yarn needle
• Stitch markers
• Scissors

Recommended yarn colors:

Dusty pink, blush pink, ballet pink, soft rose, muted baby pink

🎁 Perfect For

• Baby shower gifts
• Newborn photography props
• Baby girl crochet outfits
• Handmade baby boutiques
• Christening accessories
• Crochet baby shoe projects
• DIY infant footwear
• Premium handmade gift sets
• Handmade shop inventory

⚠️ Important Digital Product Notice

This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.

No finished baby shoes will be shipped.
No physical headband will be shipped.
No yarn, foam, buckles, pearls, hooks, or materials are included.

Your PDF file will be available to download after purchase.

Because this is a digital item, returns, exchanges, or refunds are not accepted after download.

✅ Selling Finished Items

You may sell finished physical shoes and headbands made from this pattern in small handmade quantities.

Please credit Dyasse Shop as the original designer when possible.

You may not copy, resell, share, distribute, rewrite, translate, upload, or claim this digital PDF pattern, text, diagrams, charts, or images as your own.

© 2026 Dyasse Shop. All rights reserved.'),
  ('crochet-baby-slides-pattern-pdf-sporty-summer-infant-sandals-double-sole-tutorial','c691692da65b5b716ae4a4fb9d629693','Create your own sporty baby slide sandals with this detailed crochet pattern by dyasse shop.

This design is made for makers who want a clean, structured finish instead of a soft floppy sandal. The pattern teaches you how to build a ribbed upper band, a double sole, a hidden fringe sandwich construction, a black elastic heel strap, and a generic sporty lightning bolt appliqué for a modern athletic look.

What makes this pattern special

ribbed upper band with strong shape
hidden fringe sole construction
double-layer sandal base
elastic heel strap for a secure fit
clean sporty finish
generic lightning bolt patch
step-by-step PDF in English

Pattern details

Format: Digital PDF download
Language: English
Skill level: Intermediate
Style: Sporty baby sandals / crochet baby slides / summer baby shoes

Sizes included

0–3 months
3–6 months
6–9 months
9–12 months

Materials needed

beige or sand cotton yarn
black elastic band
small black felt or faux leather piece
2.5 mm or 3.0 mm crochet hook
tapestry needle
stitch markers
scissors
fabric glue

You’ll learn how to make

the ribbed upper band
the hidden fringe anchor system
the inner and outer sole sandwich
the elastic heel strap placement
the sporty appliqué finish

Important note
This listing is for a DIGITAL PDF CROCHET PATTERN ONLY.
No finished sandals, yarn, elastic, or physical materials are included.

dyasse shop
Structured crochet patterns with a clean premium finish.'),
  ('crochet-baby-sneaker-pattern-pdf-high-top-booties-retro-lace-up-baby-shoes-tutorial','da3097e145bfd880b2b6dcdfaa7998cb','Create your own structured retro high-top baby sneakers with this detailed crochet pattern by dyasse shop.

This design is made for makers who want a clean, realistic sneaker look instead of a soft, shapeless bootie. The pattern teaches you how to build a structured baby shoe with a beige bumper sole, black pinstripe detail, forest green high-top upper, separate toe cap, crocheted tongue, and real lace-up finish.

What makes this pattern special
Structured sneaker-inspired shape
Separate toe cap for a realistic finish
Surface slip-stitch sole pinstripe
High-top upper with lace eyelets
Real shoelace styling
Generic star ankle patch detail
Step-by-step construction flow
Pattern details
Format: Digital PDF download
Language: English
Skill level: Intermediate to Advanced
Style: Retro baby sneakers / high-top baby booties / crochet baby shoes
Sizes included
0–3 months
3–6 months
6–9 months
9–12 months
Materials needed
Sport or DK weight cotton yarn
Forest green yarn
Tan / beige yarn
Black yarn
White cotton shoelaces
2.5 mm or 3.0 mm crochet hook
Tapestry needle
Stitch markers
You’ll learn how to make
The sole base and bumper edge
The black sneaker-style pinstripe
The separate toe cap
The high-top upper walls
The tongue and lace opening
The ankle patch detail
Final sneaker assembly
Important note

This listing is for a DIGITAL CROCHET PATTERN ONLY.
No finished shoes, yarn, shoelaces, or physical materials are included.

dyasse shop
Structured patterns with a clean, premium finish.'),
  ('crochet-bee-pattern-pdf-bumblebee-amigurumi-toy-baby-shower-gift-download','8763b6e946fed0d92dc2334d7c0e3065','No finished toy will be shipped.

Create the sweetest little springtime friend with The Sweet Spring Bee, a premium amigurumi crochet pattern by Dyasse Shop.

This cute bumblebee pattern is designed for makers who love cheerful handmade plushies, spring crochet projects, nursery decor, baby shower gifts, and adorable amigurumi characters. The finished bee has a round yellow head, glossy safety eyes, delicate embroidered eyelashes, a sweet black smile, pink cheeks, black antennae, soft white wings, a striped yellow-and-black body, and a tiny pink crochet flower with green leaves.

This listing is for the digital PDF crochet pattern, so you can make your own bee at home.

WHAT YOU WILL RECEIVE

• 1 premium PDF crochet pattern
• Step-by-step written instructions
• Standard US crochet terms
• Clear round-by-round stitch counts
• Materials and tools list
• Assembly instructions
• Face embroidery guidance
• Flower, leaves, wings, arms, legs, and antennae instructions
• Finishing, care, and quality check notes

PATTERN DETAILS

• Pattern Name: The Sweet Spring Bee
• Skill Level: Confident Beginner to Intermediate
• Language: English
• Crochet Terms: US terms
• Format: Digital PDF download
• Finished Size: Approx. 18–22 cm / 7–8.7 in tall, depending on yarn, hook, and tension
• Yarn: Medium / Worsted Weight Matte Cotton Yarn, Size 4
• Hook: 2.5 mm or 3.0 mm crochet hook
• Style: Cute amigurumi bee, bumblebee plush pattern, spring crochet toy

MATERIALS NEEDED

• Bright yellow cotton yarn
• Black cotton yarn
• White cotton yarn
• Soft pink cotton yarn
• Leaf green cotton yarn
• Small amount of yellow yarn or embroidery thread for the flower center
• Black embroidery thread
• 10 mm or 12 mm safety eyes
• Polyester fiberfill stuffing
• Tapestry needle
• Stitch markers
• Scissors

IMPORTANT NOTE

This is a digital crochet pattern PDF only.
You will not receive a finished bee, plush toy, or physical product.

Because this is a digital download, refunds or returns are not accepted after purchase. If you have any questions while working on the pattern, please message Dyasse Shop and I will be happy to help.

Safety note: If making this toy for a baby or child under 3, embroider the eyes instead of using safety eyes and secure all small parts firmly.

HOW TO DOWNLOAD

After PayPal confirms payment on dyasse.com, download your PDF from your Dyasse Shop account under Orders.

COPYRIGHT

This digital pattern file is for personal use only. Finished physical toys made from this pattern may be sold in small handmade quantities with credit to Dyasse Shop as the designer.

You may not copy, share, resell, redistribute, upload, translate, alter, or claim this digital pattern or its images as your own.

Add this sweet crochet bee pattern to your collection and start making your own cheerful spring bumblebee today.'),
  ('crochet-cat-keychain-pattern-pdf-chubby-amigurumi-bag-charm-kawaii-plush-tutorial','6e018372aceec8259e7010319e5056cd','Make a tiny chubby crochet cat keychain with a soft white amigurumi body, rounded ears, short arms, pink embroidered face, and a small beige crossbody messenger bag.

This PDF pattern is made for crochet makers who love cute amigurumi accessories, mini bag charms, kawaii keychains, and small handmade-style gifts. The finished design is a decorative crochet charm with a round oversized head, short chubby body, tiny split legs, shiny black eyes, two pink whiskers on each cheek, and a silver keychain ring attached at the top.

WHAT YOU WILL RECEIVE:
A clean digital PDF crochet pattern for the Chubby Cat Keychain by Dyasse Shop.

THE PDF INCLUDES:

Written crochet instructions in US terms
Finished size guide: approx. 7 cm / 2.75 in excluding keyring
Materials list
Stitch abbreviations
Head, body, ears, arms, bag, and strap instructions
Stitch count charts
Placement diagrams
Assembly sequence
Photo-match checklist
One-page maker checklist

MATERIALS NEEDED:

Sport/DK cotton yarn in white
Beige/tan yarn for the tiny bag
Bright pink yarn or embroidery thread
2.5 mm crochet hook
8 mm black safety eyes or sewn eyes
Fiberfill
Yarn needle
Stitch marker
Silver keychain ring or jump ring

SKILL LEVEL:
Advanced beginner to intermediate.

You should know basic amigurumi stitches such as magic ring, single crochet, increase, invisible decrease, slip stitch, and simple sewing for assembly.

IMPORTANT NOTE:
This is a digital crochet pattern, not a finished toy or physical keychain. Because the design can use small safety eyes and metal hardware, the finished item is intended as a decorative keychain charm, not a baby toy. For a child-safe version, embroider the eyes and omit the metal ring.

DOWNLOAD:
After PayPal confirms payment on dyasse.com, download your PDF from your Dyasse Shop account under Orders.

Thank you for supporting Dyasse Shop.
For pattern support, contact Dyasse Shop through dyasse.com/contact.'),
  ('crochet-cow-baby-booties-pattern-pdf-newborn-farm-animal-shoes-0-3-month-tutorial','cdf249d9b6de40663ce6508cd86a8246','Make a sweet pair of cow-inspired baby booties with a white cotton body, soft pink snout and inner ears, one little pink bow on each bootie, glossy black eyes, and playful black spots.

The Little Cow Booties pattern guides you through the oval sole, rounded toe shaping, clean opening edge, crochet facial details, and final assembly. The instructions include stitch-count checks, heel and toe marker guidance, measurement checkpoints, and a final checklist to help both booties come out even.

WHAT YOU WILL RECEIVE

• One 6-page digital PDF crochet pattern
• Round-by-round instructions in standard US crochet terms
• Complete materials and abbreviations list
• Sole and body stitch-count tables
• Heel and toe marker guidance
• Separate instructions for the snout, ears, bow, and spots
• Detailed assembly and placement instructions
• Finishing, care, and photo-match quality checks

PATTERN DETAILS

Skill Level:
Confident Beginner / Intermediate

Finished Size:
0–3 months

Approximate Measurements:
• Sole length: 9 cm
• Sole width: 4.5 cm
• Opening: approximately 11–12 cm around

Recommended Yarn:
Light / DK cotton yarn, CYC 3

Colors:
• Pure white
• Baby pink
• Black

Recommended Hook:
• 3.0 mm crochet hook
• Optional 3.5 mm hook for the final edging

Other Materials:
• Tapestry needle
• Stitch markers
• Scissors
• Small amount of fiberfill
• Four 6–8 mm safety eyes, or black yarn for embroidered eyes

THE FINISHED DESIGN INCLUDES

• Rounded white crochet bootie body
• Large lightly raised pink snout
• Two vertical embroidered nostrils
• Pointed white ears with pink inner panels
• One small centered pink bow on each bootie
• Irregular black crochet spots
• Smooth slip-stitch opening edge

IMPORTANT SAFETY NOTE

Plastic safety eyes create the glossy look shown in the photos, but small parts may become a choking hazard if they loosen.

For booties intended to be worn regularly by an infant, embroidered eyes are recommended. Any booties made with plastic eyes or attached decorations should only be used with direct adult supervision.

INSTANT DOWNLOAD

This is a digital product. No physical booties, yarn, hooks, or materials will be mailed.


PLEASE NOTE

• Basic crochet knowledge is recommended.
• Final measurements may vary slightly depending on yarn, hook size, and personal tension.
• Check your sole measurement before continuing with the bootie body.
• Please review all listing details before purchasing.
• Send Dyasse Shop a message if you need help while working through the pattern.

© 2026 Dyasse Shop

This crochet pattern, its instructions, layout, and images are for personal use only.

You may not copy, translate, share, upload, redistribute, alter, or resell this digital pattern or any part of it.

SECURE DIGITAL DELIVERY
After PayPal confirms payment on dyasse.com, download your PDF from the secure link shown after checkout or from your Dyasse Shop account under Orders. Need help? Contact Dyasse Shop support.'),
  ('crochet-gladiator-sandal-pattern-pdf-sage-green-boho-footwear-pre-made-sole-tutorial','390a7a9e531959bf6af85c3522b5470b','Create your own sage green gladiator-style crochet sandals with this premium PDF pattern by dyasse shop.

The Sage Green Gladiator Crochet Sandal is designed for makers who love structured handmade footwear, clean boho styling, and professional finishing. This pattern teaches you how to build a chunky crochet sandal upper directly onto a pre-made rubber or EVA sole with punched perimeter holes.

The finished design features three horizontal instep straps, a central woven T-bar, an ankle strap, and a cylindrical silver slider bead closure for a polished handmade look.

Unlike basic crochet slippers, this sandal focuses on structure, strap placement, sole preparation, clean anchoring, and a wearable gladiator-style silhouette.

WHAT THIS PATTERN INCLUDES:
• Step-by-step crochet PDF tutorial in English
• Pre-punched rubber/EVA sole preparation
• Base anchor round construction
• Three horizontal instep straps
• Central T-bar strap with over-under weaving guidance
• Heel anchor tabs
• Adjustable ankle strap construction
• Silver metal slider bead closure instructions
• Strap placement measurements
• Technical diagrams and construction maps
• Size adjustment notes for EU 36–41

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Crochet terms: US terminology
• Skill level: Intermediate
• Main sample size: Adult EU 38 / US 7.5
• Style: Gladiator sandal / boho crochet footwear
• Design focus: Structured strap architecture and sole-based construction

MATERIALS NEEDED:
• Pre-made rubber or EVA sandal soles
• Sage green chunky cotton cord or macrame-style yarn
• 4.0 mm or 4.5 mm crochet hook
• Leather punch or awl for sole holes
• 2 cylindrical silver metal slider beads
• Tapestry needle
• Stitch markers
• Scissors

PERFECT FOR:
• Crocheters who love handmade footwear patterns
• Makers looking for a summer sandal crochet project
• DIY crafters who enjoy boho-style accessories
• Handmade sellers creating boutique-style crochet sandals
• Anyone wanting a polished digital crochet tutorial with structure and detail

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.

No finished sandals, no yarn, no soles, no beads, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('crochet-hobo-bag-pattern-pdf-geometric-origami-shoulder-purse-tutorial','cb20a62b1dc32d53bb211ee039c78fb3','Elevate your accessory game with the Geometric Origami Hobo—a masterpiece of architectural folding and minimalist luxury. This isn’t just a crochet project; it’s a statement piece designed for the modern maker who values precision, clean lines, and a high-end aesthetic.

✨ WHY THIS PATTERN IS A MASTERCLASS:
Most hobo bags lack structure. Our Origami Hobo uses a unique 3:1 geometric folding technique that transforms a simple flat rectangle into a sophisticated, 3D sculptural vessel.

What makes a dyasse shop pattern different?

Zero-Question Clarity: A 15-page exhaustive PDF guide.

Mathematically Verified: Instructions provided for 3 sizes (Small, Medium, Large).

Pro Finishing: Learn the "Invisible Mattress Stitch" and "Waistcoat St" for a leather-like, luxury woven texture.

Integrated Strength: Reinforcement techniques to ensure your handle never stretches.

📂 WHAT’S INSIDE THE PDF:
Row-by-Row Instructions: Every single row written out with exact stitch counts in BOLD.

Technical Visual Map: A step-by-step geometric folding guide that makes the assembly feel like magic.

Pro Tips: Invisible color changes, steam blocking secrets, and professional silk lining tutorial.

Schematics: Clear blueprints showing exactly where to fold and seam.

📏 SIZING & MATERIALS:
Sizes: Small (Chic Mini), Medium (Everyday), Large (Statement Tote).

Recommended Yarn: 2mm Premium Cotton Cord or Raffia for that crisp, high-end finish.

Hook Size: 4.0mm or 4.5mm.

⚖️ TERMS OF USE:
Digital Product: This is an instant download PDF pattern, not a physical bag.

Copyright: Intellectual property of dyasse shop. For personal use only.

Small Business Friendly: You ARE permitted to sell finished items made from this pattern in small quantities, provided you credit dyasse shop as the designer.'),
  ('crochet-lion-keychain-pattern-pdf-safari-amigurumi-bag-charm-jungle-baby-shower-gift','2f7a4fda4b07a74fcfc811b1efe03dea','Stitch up the king of the jungle as your cutest companion! 🦁💛

Welcome to Dyasse Shop! Bring a wild touch of fun to your keys, backpack, or next event with this adorable Safari Lion Keychain Amigurumi Pattern. Whether you are crafting a unique handmade gift for an animal lover, making trendy bag charms, or creating unforgettable favors for a jungle-themed baby shower, this little lion is designed as a cheerful decorative keepsake.

Designed with high-end boutique details—including an adorable protruding white muzzle, sweet facial embroidery, and a beautifully textured 3D looped mane—this step-by-step PDF tutorial will guide you smoothly to a picture-perfect finish. 

🌟 WHAT YOU WILL GET:
• 1 High-Quality PDF File (Instant Download).
• Flawlessly calculated, row-by-row instructions in standard US Crochet Terms.
• A complete list of materials and tools needed.
• Clear, easy-to-follow instructions on how to create the textured looped mane and perfect facial features.

🧶 PATTERN DETAILS:
• Skill Level: Confident Beginner / Intermediate.
• Yarn: Fine / Sport Weight Matte Cotton yarn (Size 2 or 3).
• Language: English.
• Features: Seamless body design, highly textured mane using loop stitches, and secure keychain hardware attachment instructions.

⚠️ PLEASE NOTE - READ BEFORE BUYING:
This listing is for a DIGITAL CROCHET PATTERN (PDF FILE) ONLY. 
No physical keychain or finished toy will be shipped to you. Due to the nature of digital downloads, returns or refunds are not accepted, but I am always happy to help if you have questions!

📥 HOW TO DOWNLOAD:

© COPYRIGHT:
This pattern and its images are the intellectual property of Dyasse Shop. This pattern is for personal use only. You may sell the finished physical items made from this pattern in small quantities, but you may NOT copy, share, alter, or resell this digital pattern or its images.

Grab your hook, your brightest yellow and orange yarn, and let’s start stitching your new little mascot! Add to cart now. 🛒✨

SECURE DIGITAL DELIVERY
After PayPal confirms payment on dyasse.com, download your PDF from the secure link shown after checkout or from your Dyasse Shop account under Orders. Need help? Contact Dyasse Shop support.'),
  ('crochet-micro-bag-pattern-pdf-mini-tote-earbud-pouch-tutorial','2f67f8cf2b9dc8f36923b4ffc0fa064d','Create your own structured micro-bag with this premium crochet masterclass by dyasse shop.

The Micro-Tote Archive is designed for makers who love modern, minimal, boutique-style accessories. This pattern teaches you how to build a seamless miniature crochet pouch with a structured oval base, crisp body walls, a fold-over flap, and elegant hardware details.

This is not a floppy little pouch.
It is a polished, high-tension crochet design created to hold its shape beautifully and look clean, neat, and elevated.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF tutorial in English
• High-tension oval base construction
• Seamless continuous-round body method
• Sharp BLO wall transition
• Flap architecture worked from the back rim
• Snap fastener placement guidance
• Side D-ring anchoring method
• Dense strap instructions for a polished finish
• Clean technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Skill Level: Advanced Beginner to Intermediate
• Style: Micro bag / AirPods pouch / mini tote
• Design Focus: Structure, seamless shaping, and luxury finishing

MATERIALS NEEDED:
• 2 mm or 3 mm braided cotton cord
• 1 metallic snap fastener
• 2 mini metal D-rings
• 2 mini lobster clasps (optional)
• 2.5 mm or 3.0 mm crochet hook
• Stitch markers
• Tapestry needle
• Small pliers if using rivet snaps

PERFECT FOR:
• AirPods or earbud case storage
• Cards and tiny essentials
• Mini crossbody accessory lovers
• Handmade gifts
• Trendy crochet accessory sellers and makers

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished bag, no yarn, no hardware, and no physical materials are included.

Because this is a digital product, please review the listing carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('crochet-sandals-pattern-pdf-adult-mandala-t-strap-boho-shoes-for-pre-made-sole','fb7aa16c1eb7ce993604d069edafbe27','Create your own deep red mandala T-strap crochet sandals with this premium PDF pattern by dyasse shop.

The Deep Red Mandala T-Strap Crochet Sandal is designed for makers who love feminine boho footwear, structured crochet construction, and polished handmade details. This pattern teaches you how to build a beautiful crochet sandal on a pre-made rubber or EVA sole with punched perimeter holes.

The finished design features a circular mandala toe motif, a slim vertical T-strap, a shaped heel cup, an ankle strap, and a single flat button closure placed on the outer ankle for a clean, wearable finish.

Unlike basic crochet slippers, this pattern focuses on sandal architecture, toe motif shaping, sole preparation, left/right mirroring, button placement, and professional finishing.

WHAT THIS PATTERN INCLUDES:
• Step-by-step crochet PDF tutorial in English
• Pre-punched rubber/EVA sole construction
• Base anchor round instructions
• Flat circular mandala toe motif
• Mandala attachment method for the toe area
• Vertical T-strap construction
• Heel cup and ankle strap guidance
• Buttonhole and button placement instructions
• Left and right sandal mirroring notes
• Size adjustment guide
• Technical diagrams and construction maps

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Crochet terms: US terminology
• Skill level: Intermediate
• Main sample size: Adult EU 38 / US 7.5
• Style: Mandala sandal / boho crochet footwear
• Design focus: Toe motif shaping, sole anchoring, T-strap structure, and button closure

SIZES INCLUDED:
• EU 36–37
• EU 38–39
• EU 40–41

MATERIALS NEEDED:
• Pre-made rubber or EVA sandal soles
• Deep red cotton yarn, DK to worsted weight
• 3.0 mm or 3.5 mm crochet hook
• Leather punch or awl for sole holes
• 2 flat buttons, approx. 15 mm
• Tapestry needle
• Stitch markers
• Scissors

PERFECT FOR:
• Crocheters who love handmade footwear patterns
• Makers looking for a boho summer sandal project
• DIY crafters who enjoy mandala crochet details
• Handmade sellers creating boutique-style crochet sandals
• Anyone wanting a clear digital pattern with structure and diagrams

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.

No finished sandals, no yarn, no soles, no buttons, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished pieces feel as beautiful as they look.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('crochet-soccer-ball-keychain-pattern-football-charm-pdf','8a170397354bf48203b0d3d3d3abb6fd','Crochet a classic black-and-white soccer ball keychain from individual pentagon and hexagon motifs. This detailed English PDF gives exact motif counts, a repeatable two-hemisphere assembly map, stuffing guidance, a reinforced attachment loop and secure keyring installation.

YOU WILL RECEIVE
- 1 English PDF pattern written in US crochet terms
- Instructions for exactly 12 black pentagons and 20 white hexagons
- Step-by-step two-hemisphere joining map
- Stuffing, closure, attachment-loop and hardware instructions
- Gauge, measurements, troubleshooting and final count audit

FINISHED SIZE
Approx. 8 cm diameter, excluding chain and keyring.

SKILL LEVEL
Intermediate. You should know the magic ring, half double crochet, slip stitch, joining and basic hand sewing.

MATERIALS
Sport-weight black and white cotton, 2.25 mm hook, fiberfill, yarn needle, exactly three oval chain links and one split keyring.

IMPORTANT
This is a digital crochet pattern, not a finished soccer-ball keychain. Please contact Dyasse Shop if you need pattern support.

SAFETY
Contains small metal parts and is not a toy. Keep away from young children and pets.'),
  ('crochet-sunflower-pattern-pdf-potted-plant-amigurumi-easy-floral-desk-decor-gift','ef12c3510cda68f8d55fb97cd9e6881f','Make your own potted crochet sunflower with a folded-rim plant pot, flat dark-brown soil, a slim green stem, one green leaf, and a bright yellow sunflower head with a textured brown center.

This PDF pattern is designed for makers who love crochet flowers, amigurumi plants, cozy desk decor, handmade room accents, and thoughtful DIY gift projects. The finished sunflower is decorative, cheerful, and easy to style on a desk, shelf, bedside table, craft room, or home office.

WHAT YOU WILL RECEIVE:
• 1 digital PDF crochet pattern
• Written instructions in US crochet terms
• Step-by-step pattern sections
• Materials and tools list
• Abbreviations guide
• Construction map
• Plant pot instructions
• Soil disk instructions
• Stem and leaf instructions
• Sunflower head instructions
• Assembly guide
• Printable quick reference
• Photo-match checklist

FINISHED SIZE:
Approx. 23 cm / 9 in tall, depending on your yarn, hook size, tension, stuffing, and final shaping.

MATERIALS NEEDED:
• Medium / worsted weight cotton yarn, size 4
• Light brown / tan yarn for the pot
• Dark brown yarn for the soil and flower center
• Bright yellow yarn for the petals
• Green yarn for the stem and leaf
• 2.5 mm or 3.0 mm crochet hook
• Craft wire, approx. 20 cm / 8 in
• Polyester fiberfill
• Yarn needle
• Stitch marker
• Scissors

SKILL LEVEL:
Easy / confident beginner.

You should know basic crochet stitches such as magic ring, chain, slip stitch, single crochet, half double crochet, double crochet, treble crochet, increase, invisible decrease, BLO, FLO, and simple sewing for assembly.

THIS PATTERN IS GREAT FOR:
• Crochet flower lovers
• Potted plant decor
• Desk and shelf styling
• Teacher appreciation gifts
• Mother’s Day handmade gifts
• Spring and summer decor
• Botanical crochet projects
• Cute no-maintenance plant decor
• Small handmade gift ideas

IMPORTANT NOTE:
This listing is for a DIGITAL PDF CROCHET PATTERN ONLY. You will not receive a finished physical sunflower.

Because the finished piece uses craft wire for structure, it is intended as decorative room decor and is not designed as a toy for babies or small children.

DIGITAL DOWNLOAD:
After PayPal confirms payment on dyasse.com, download your PDF from your Dyasse Shop account under Orders.

RETURNS:
Due to the digital nature of this product, digital downloads cannot be returned or exchanged. For file or pattern support, contact Dyasse Shop via dyasse.com/contact.

TERMS OF USE:
This pattern and its images are the property of Dyasse Shop. You may sell finished physical sunflowers made from this pattern in small quantities, but you may not copy, share, translate, resell, alter, or redistribute the digital pattern or its images.

Thank you for supporting Dyasse Shop.'),
  ('crochet-swing-doll-ornament-pdf-pattern-amigurumi-hanging-car-charm','58859bfa7957d30e4e6c4551a6b77bd5','Create an adorable crochet swing doll ornament featuring an oatmeal-beige amigurumi doll, a layered sky-blue bow, Mary Jane shoes, pearl hand details, and a reinforced hanging swing.

This detailed English PDF pattern guides you through every component, from crocheting the doll and accessories to assembling the swing so the finished ornament hangs evenly.

WHAT YOU WILL RECEIVE

• 1 downloadable PDF crochet pattern
• 16 professionally designed pages
• Clear round-by-round and row-by-row instructions
• Complete stitch counts and measurements
• Materials, gauge, and abbreviations
• Face and bow placement guidance
• Arm, leg, and shoe construction
• Reinforced swing-seat instructions
• Suspension-cord and hanging-loop assembly
• Placement diagrams
• Troubleshooting and final quality checklist

FINISHED SIZE

• Doll: approximately 13 × 9 cm
• Swing seat: approximately 15 × 9 × 1 cm
• Seat-to-hanging-loop height: approximately 35 cm

SKILL LEVEL

Intermediate. The pattern uses continuous rounds, increases, invisible decreases, surface details, embroidery, shaping, stuffing, and assembly.

MATERIALS NEEDED

• Sport/DK cotton or cotton-blend yarn in beige
• Sport/DK cotton yarn in sky blue
• Small amount of blush-pink yarn
• Black embroidery yarn
• 3.0 mm crochet hook
• 2.5 mm crochet hook for details
• Two 16 mm black safety eyes
• Polyester stuffing
• Plastic canvas for reinforcing the seat
• Two 8 mm pearl-style beads
• Yarn needle, embroidery needle, stitch markers, scissors, and tape measure

PATTERN DETAILS

• Written in English
• Uses standard US crochet terminology
• Instant digital download
• Designed by Dyasse Shop

IMPORTANT

This listing is for a DIGITAL CROCHET PATTERN only. The finished doll ornament, yarn, tools, and physical materials are not included.

Because this is a digital product, downloaded files cannot normally be returned or exchanged. If you have any questions about the instructions, please contact Dyasse Shop through the contact page on Dyasse Shop.

SAFETY

The finished ornament is intended for decorative use only and is not a toy. It contains safety eyes, beads, cords, and a reinforced insert. Keep it away from babies, young children, and pets. When displayed in a vehicle, position it where it cannot block the driver’s view or interfere with controls.

COPYRIGHT

Copyright Dyasse Shop. You may sell finished physical ornaments handmade by you in small quantities. The PDF pattern, text, diagrams, and images may not be copied, shared, translated, redistributed, or resold.

AI-assisted tools were used in preparing parts of the listing presentation and digital pattern layout. The original crochet design and final creative direction are by Dyasse Shop.'),
  ('crying-duck-crochet-pattern-pdf-chunky-chenille-amigurumi-plush-easy-duck-toy-tutorial','b998539659008fc12fb7dbbe9782c02d','Make your own chubby Crying Duck amigurumi using soft chunky chenille yarn. This cute crochet duck pattern is designed with a round head, a bottom-heavy plush body, small flat wings, a chunky orange beak, glossy black eyes, and two white yarn tears for a funny, expressive look.

This PDF is a clear step-by-step crochet pattern for makers who enjoy cute amigurumi, chunky yarn plushies, kawaii room decor, handmade gifts, and cozy weekend crochet projects.

WHAT YOU WILL RECEIVE:
• 1 digital PDF crochet pattern
• Written instructions in US crochet terms
• Step-by-step rounds for the head and body
• Instructions for the orange beak, flat wings, tear pads, and white tear strands
• Stitch count charts
• Placement guide
• Assembly sequence
• Finishing and quality checklist
• Photo-reference styling page

FINISHED SIZE:
Approx. 16 cm / 6.3 in tall, depending on your yarn, hook size, tension, and stuffing.

MATERIALS NEEDED:
• Super bulky / chunky chenille yarn in mustard yellow
• Chunky chenille yarn in orange
• White chenille yarn or doubled white yarn for the tears
• 4.5 mm or 5.0 mm crochet hook
• 10–12 mm black safety eyes
• Polyester fiberfill
• Yarn needle
• Stitch marker
• Scissors

SKILL LEVEL:
Beginner-friendly / confident beginner.

You should know basic amigurumi stitches such as magic ring, single crochet, increase, invisible decrease, chain, slip stitch, and simple sewing for assembly.

THIS PATTERN IS GREAT FOR:
• Cute crochet plush lovers
• Chunky chenille yarn projects
• Kawaii duck decor
• Handmade gift ideas
• Desk, shelf, or room decor
• Amigurumi makers who want a quick and fun plush project

IMPORTANT NOTE:
This listing is for a DIGITAL PDF CROCHET PATTERN ONLY. You will not receive a finished physical duck.

Because the finished plush may use plastic safety eyes, it is not intended for babies or unsupervised small children. For a safer version, embroider the eyes instead of using plastic safety eyes.

DIGITAL DOWNLOAD:
After PayPal confirms payment on dyasse.com, download your PDF from your Dyasse Shop account under Orders.

RETURNS:
Due to the digital nature of this item, digital downloads cannot be returned or exchanged. For file or pattern support, contact Dyasse Shop via dyasse.com/contact.

TERMS OF USE:
This pattern and its images are the property of Dyasse Shop. You may sell finished physical ducks made from this pattern in small quantities, but you may not copy, share, translate, resell, or redistribute the digital pattern or its images.

Thank you for supporting Dyasse Shop.'),
  ('kawaii-crochet-pencil-case-pattern-zipper-pouch-pdf','7661ddb6e399aadb51279db9bf4753b7','Make a cheerful crochet pencil case with a structured oval base, rose-pink and mustard color blocking, cream upper body, secure zipper and sweet kawaii face. The detailed PDF includes exact round counts, face placement, optional lining, zipper installation and professional finishing checks.

YOU WILL RECEIVE
- 1 English PDF pattern written in US crochet terms
- Exact oval-base increases and 100-stitch wall instructions
- Fixed rose, mustard and cream color map
- Safety-eye, cheek and smile placement
- Optional fabric lining and zipper installation
- Measurements, troubleshooting and final count audit

FINISHED SIZE
Approx. 20 cm wide x 9 cm high x 6 cm deep.

SKILL LEVEL
Intermediate. You should know chains, single crochet, increases, BLO, color changes and basic hand sewing.

MATERIALS
DK cotton in deep rose, warm cream, mustard, blush pink and black; 3.0 mm hook; two 12 mm safety eyes; one 35 cm pink nylon zipper; optional cotton lining.

IMPORTANT
This is a digital crochet pattern, not a finished pencil case. Please contact Dyasse Shop if you need pattern support.

SAFETY
Safety eyes are small parts. The finished case is not intended for children under three.'),
  ('mini-crochet-backpack-keychain-pattern-tiny-bag-charm-pdf','73b6fc89dfa99551911164647269ce82','Crochet a tiny backpack keychain with an olive-green structured body, tan open-top front pocket, matching shoulder straps, top carry loop and silver keyring hardware. This detailed PDF guides you through the shaped panels, narrow gusset and clean miniature assembly.

YOU WILL RECEIVE
• 1 English PDF crochet pattern written in US terms
• Row-by-row body panel and gusset instructions
• Front pocket, shoulder strap and carry-loop instructions
• Exact placement, hardware and assembly guidance
• Gauge, measurements, stitch audit, troubleshooting and final checklist

FINISHED SIZE
• Body: approx. 5.8-6 cm high x 4.8-5 cm wide
• Depth: approx. 0.9-1 cm
• Pocket: approx. 3.4 x 2.2 cm

SKILL LEVEL
Intermediate. You should be comfortable with chains, single crochet, decreases, turned rows, back-loop crochet, edging and sewing small components.

MATERIALS
Sport-weight cotton yarn in olive-sage and tan-beige; 1.75 mm hook; yarn needle; optional light filling; 1 anchor jump ring; a 3-link connector chain; 1 split keyring; basic crochet tools.

IMPORTANT
This listing is for a digital crochet pattern, not a finished backpack keychain. After purchase, download your PDF using the link provided by Gumroad. Please contact Dyasse Shop if you need pattern support.

SAFETY
The finished keychain contains small metal parts and is not a toy. Keep away from babies, young children and pets.

SELLING FINISHED ITEMS
You may sell finished items made from this pattern in small quantities. Do not copy, resell, share, translate or redistribute the PDF or its images.'),
  ('mini-crochet-baseball-cap-keychain-pattern-tiny-hat-charm-pdf','15493457452b7e7a66dbef52cf96a220','Crochet a tiny baseball cap keychain with a smooth navy crown, firm cream visor, coral top button and silver keyring hardware. This compact PDF project is designed for crocheters who enjoy miniature accessories, quick makes and polished bag charms.

YOU WILL RECEIVE
• 1 English PDF crochet pattern written in US terms
• Round-by-round crown instructions
• Row-by-row double-layer visor instructions
• Assembly, hardware placement and finishing guidance
• Gauge, measurements, stitch audit and troubleshooting

FINISHED SIZE
• Crown: approx. 5.4–5.6 cm wide × 3.7–3.9 cm high
• Visor: approx. 4.8–5 cm wide × 1.8–2 cm deep
• Overall front-to-back length: approx. 5.8–6.2 cm

SKILL LEVEL
Advanced beginner. You should be comfortable with a magic ring, single crochet, increases, continuous rounds, turned rows and basic sewing.

MATERIALS
Sport-weight cotton yarn in navy, cream and coral; 1.75 mm hook; yarn needle; 1 small anchor jump ring; a 3-link connector chain; 1 split keyring; basic crochet tools.

IMPORTANT
This listing is for a digital crochet pattern, not a finished keychain. After purchase, download your PDF using the link provided by Gumroad. Because this is a digital product, returns or exchanges are not accepted after download; please contact Dyasse Shop if you need pattern support.

SAFETY
The finished keychain contains small metal parts and is not a toy. Keep away from babies, young children and pets.

SELLING FINISHED ITEMS
You may sell finished items made from this pattern in small quantities. Do not copy, resell, share, translate or redistribute the PDF or its images.'),
  ('mini-crochet-paint-bucket-keychain-pattern-artist-charm-pdf','c08daa55ebb5174c5049ec84b0180535','Crochet a tiny artist paint bucket keychain with a structured open top, colorful paint drips, a movable gray handle and miniature paintbrush. This detailed PDF includes exact round counts, fixed drip colors, accessory placement and hardware assembly.

YOU WILL RECEIVE
• 1 English PDF pattern written in US crochet terms
• Round-by-round bucket instructions
• Six color-coded paint-drip instructions
• Handle, paintbrush loop and hardware assembly
• Gauge, measurements, count audit and final checklist

FINISHED SIZE
Approx. 5 cm high x 4 cm diameter, excluding handle and keyring.

SKILL LEVEL
Intermediate. You should know the magic ring, single crochet, increases, BLO, slip stitch, reverse single crochet and basic sewing.

MATERIALS
Sport-weight cotton yarn in light gray, dark gray, teal, mustard, coral, blue, golden yellow and sage; 1.75 mm hook; yarn needle; one miniature paintbrush; one anchor jump ring; three-link chain; one split keyring.

IMPORTANT
This is a digital crochet pattern, not a finished keychain. Please contact Dyasse Shop if you need pattern support.

SAFETY
The finished item contains small metal parts and a miniature brush and is not a toy. Keep away from children and pets.'),
  ('mint-crochet-baby-booties-pattern-t-strap-newborn-shoes-tutorial-pdf-download','9211e9dbf4d89ec91e76f34937430dd6','Mint Bow T-Strap crochet baby booties are the focus of this digital pattern. These Mint Bow T-Strap Baby Booties are designed with a soft rounded baby shoe shape, a delicate T-strap front, a buttoned ankle closure, a satin bow on the vamp, and a small gold bead cluster for a polished boutique-style finish.

This pattern is perfect for makers who love elegant handmade baby shoes, newborn photo props, baby shower gifts, and soft decorative crochet booties with a premium handmade look.

WHAT THIS PATTERN INCLUDES

• Step-by-step written crochet pattern
• US crochet terms
• Newborn / 0–3 months size
• Materials, tools, gauge, and finished size details
• Clear construction overview
• Oval sole instructions
• Side wall shaping
• Toe cupping instructions
• Back ankle collar
• T-strap and buttonhole ankle strap
• Bow and bead placement guidance
• Baby safety and care notes
• Separate diagram pack with 4 visual diagrams

PATTERN DETAILS

• Format: Digital PDF download
• Language: English
• Skill Level: Confident Beginner
• Size: Newborn / 0–3 months
• Style: Mint baby booties / T-strap baby shoes
• Terms: US crochet terms
• Delivery: Instant download after purchase

MATERIALS NEEDED

• Fine / sport-weight cotton yarn in sage mint
• 3.0 mm crochet hook
• Mint satin bows
• Small gold beads
• White round buttons
• Sewing thread
• Tapestry needle
• Sewing needle
• Stitch markers
• Scissors

PERFECT FOR

• Crochet baby booties lovers
• Handmade baby shower gifts
• Newborn photo props
• Boutique-style baby shoes
• Baby girl crochet projects
• Makers who enjoy soft, delicate, elegant baby patterns

IMPORTANT NOTE

This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished booties, yarn, buttons, beads, bows, tools, or physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

For baby safety, buttons and beads must be sewn securely and checked before every use. These booties are decorative soft baby shoes, not walking shoes.

dyasse shop

At dyasse shop, we create elegant crochet patterns with clear instructions, beautiful structure, and a polished handmade finish.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, resell, or redistribute this pattern file.'),
  ('mint-crochet-bucket-hat-pattern-pdf-lace-sun-hat-with-scalloped-brim-flower','dee56eedac493023a7ae4b9cca8b4a73','The Mint Blossom Bucket Hat Crochet Pattern by dyasse shop is a detailed summer hat pattern designed for adult sizes Small, Medium, and Large. The design combines a structured top-down crown, breathable square-grid mesh, a fan-lace brim, rounded scallops, and a beautiful layered crochet flower.
Perfect for creating a lightweight handmade accessory for summer days, beach outfits, garden looks, holidays, or cottagecore-inspired styling.
🌿 PATTERN FEATURES
• Adult sizes S / M / L
• Small: fits approximately 53–55 cm
• Medium: fits approximately 56–58 cm
• Large: fits approximately 59–61 cm
• Top-down crochet construction
• Solid center with openwork crown shaping
• Breathable square-grid mesh sidewall
• Decorative fan-lace brim
• Rounded scalloped edge
• Layered crochet flower
• 8-petal cream outer flower
• 5-petal mint inner flower
• Removable faux-suede cord trim
• Wooden bead accents
• Standard US crochet terminology
🧶 MATERIALS
• Fine matte cotton tape or raffia-style cotton yarn that meets gauge
• Approximately Sport #2 in worked thickness
• Mint main color
• Cream yarn for flower
• 2.50 mm crochet hook
• Beige 2 mm faux-suede cord
• Three 12 mm wooden beads
• Tapestry needle
• Sewing needle and strong matching thread
• Stitch markers
• Measuring tape
• Scissors
• Blocking form
📐 SKILL LEVEL
Intermediate
You should be comfortable working joined rounds, increases, chain spaces, openwork crochet, and sewing small components.
📖 INSIDE THE PDF
The pattern includes detailed written instructions plus technical references to help you follow the construction confidently from beginning to end.
You’ll find guidance for:
• Crown shaping and stitch counts
• Square-grid mesh construction
• Small, Medium, and Large sizing
• Fan-lace brim construction
• Scalloped edging
• Cream outer flower
• Mint inner flower
• Layered flower assembly
• Cord and bead placement
• Blocking and finishing
• Size adjustments
• Final stitch-count checkpoints
Technical charts and diagrams are also included for the crown, mesh structure, fan-lace brim, scallops, flower construction, and final placement.
🌸 THE FINISHED DESIGN
The finished Mint Blossom hat features a fresh mint-green crochet body with an airy mesh crown and feminine scalloped brim.
A cream and mint layered flower is finished with a natural wooden center bead, while a beige cord wraps around the crown and finishes in a bow with two wooden bead tails.
The cord trim is removable for washing.
⚠️ PLEASE READ BEFORE PURCHASING
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
You are purchasing instructions to crochet the hat shown in the listing photos.
You will NOT receive:
• A finished hat
• Yarn
• Crochet hook
• Flower
• Cord
• Wooden beads
• Any physical item
📥 INSTANT DIGITAL DOWNLOAD
💚 NEED HELP?
© dyasse shop
This PDF and its diagrams may not be copied, shared, redistributed, translated, uploaded, or resold.
Finished physical hats made from this pattern may be sold in small quantities. Credit to dyasse shop is appreciated.

SECURE DIGITAL DELIVERY
After PayPal confirms payment on dyasse.com, download your PDF from the secure link shown after checkout or from your Dyasse Shop account under Orders. Need help? Contact Dyasse Shop support.'),
  ('pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-right-angle-weave-evening-bag-tutorial','399ed7140421c53fd72793447214b2c4','Learn how to create a structured beaded clutch bag using Right Angle Weave beadwork, ivory pearls, and gold crystal accents. This luxury bridal purse pattern is designed for makers who want a firm, architectural evening bag with a premium couture finish.

Master the architecture of luxury. Build your own Pearl Cloud Clutch.

This is not just a simple pattern. It is a technical masterclass designed to help you create a beaded bag with real structure, clean tension, and a polished luxury silhouette.

Why this listing is strong
Architectural structure: built to help makers avoid soft, floppy beaded bags
Right Angle Weave focus: clear RAW construction logic for a strong foundation
Luxury finish: ideal for bridal, evening, and statement accessory projects
Digital PDF: download your pattern from your account after confirmed payment
High-end design language: created for makers who want professional-looking results
What you receive
Digital PDF pattern
Step-by-step beading masterclass
RAW construction guidance
Structural base and wall logic
Arc handle reinforcement method
Couture finishing guidance
Diagram support for cleaner assembly
Materials used
10mm ivory pearls
12mm ivory pearls
8mm gold / amber crystals
0.6mm high-tensile monofilament
Champagne satin for interior pouch
Ribbon and finishing hardware
Skill level

Intermediate
Ambitious beginners can complete it too if they are patient and comfortable with precision beadwork.

Finished style

A structured trapeze silhouette designed for modern evening essentials, with a couture-inspired luxury look.

Important note

This listing is for a digital PDF pattern only.
No physical bag, beads, tools, or finished materials will be shipped.

© 2026 dyasse shop — Architecture you can carry.'),
  ('penguin-coin-purse-crochet-pattern-pdf-navy-kiss-clasp-pouch','c4e91f6b90e2f34b5d7fd93bea0dbf74','Create a navy penguin coin purse with this detailed crochet pattern PDF. The design combines a structured oval pouch, joined-round penguin colorwork, mirrored wings, rosy cheeks, a shallow three-dimensional beak, and a fitted metal kiss-clasp frame.

The eight-page English PDF provides carefully checked, row-by-row instructions in standard US crochet terms. It also includes an exact stitch-to-hole mapping table and a reinforced two-pass method for sewing the crocheted opening into the metal frame.

WHAT YOU WILL RECEIVE

• One eight-page PDF crochet pattern• Standard US crochet terminology• Complete materials and gauge information• Mathematically checked stitch counts• Oval base and structured pouch instructions• Joined-round penguin face colorwork matrix• Separate mirrored instructions for the right and left wings• Beak and rosy-cheek patterns• Safety-eye and facial-feature placement• Detailed kiss-clasp assembly instructions• A 29-stitch to 25-hole frame-mapping table

PATTERN DETAILS

• Skill level: Intermediate• Yarn: DK / Light Worsted Weight #3 matte cotton• Hook: 2.5 mm• Safety eyes: Two 10 mm black eyes• Finished size: Approximately 12.5 cm wide × 9 cm tall, excluding the clasp knobs• Construction: Oval base, joined rounds, colorwork, sewn appendages, and metal-frame installation

REQUIRED KISS-CLASP FRAME

For the intended fit, use an approximately 12 cm arch-shaped sew-in metal frame with:

• 25 sewing holes on each half• A usable curved channel measuring approximately 12.3–12.8 cm per half• A hole 1-to-25 center path measuring approximately 12.0–12.4 cm

Frame width alone does not guarantee compatibility. Check the sewing-hole count and curved-channel measurements before beginning.

IMPORTANT INFORMATION

• This listing contains a written crochet pattern, not a finished product.• The PDF includes written instructions, tables, and stitch mapping; it is not a step-by-step photo or video tutorial.• Basic knowledge of single crochet, increases, decreases, joined rounds, color changes, and sewing is required.• Finished appearance may vary depending on yarn, tension, gauge, and hardware.• The finished purse contains small parts and is not suitable for children under three years old.

HOW TO DOWNLOAD


DIGITAL ITEM POLICY


USAGE RIGHTS

You may sell finished physical purses made from this pattern in small quantities. Credit to Dyasse Shop is appreciated.

The PDF, written instructions, charts, tables, and listing images may not be copied, shared, translated, redistributed, uploaded, or resold in whole or in part.

Create a charming handmade penguin purse for yourself, a fellow crochet fan, or a penguin lover.

SECURE DIGITAL DELIVERY
After PayPal confirms payment on dyasse.com, download your PDF from the secure link shown after checkout or from your Dyasse Shop account under Orders. Need help? Contact Dyasse Shop support.'),
  ('purple-crochet-sun-visor-pattern-pdf-adjustable-double-brim-with-flower-us-terms','7f278456867972fadd92657fcc20601f','The Amethyst Sun Visor is an intermediate crochet pattern designed for makers who enjoy detailed, carefully structured projects. The finished visor features an open top, wide curved brim, three mesh rows, antique-bronze slider and pearl-and-star flower decoration.
YOU WILL RECEIVE
One 22-page PDF crochet pattern
Detailed row-by-row instructions
US crochet terminology
Exact stitch counts and measurements
Professional crochet symbol charts
Headband and mesh construction
Two matching shaped brim panels
Double-brim joining instructions
Clear nylon support-cord placement
Reinforced adjustable strap attachments
25 mm tri-glide slider threading diagram
Three-layer six-petal flower instructions
Pearl and star charm placement
Measurement template and 5 cm print test square
Assembly, finishing and troubleshooting guidance
FINISHED SIZE
Adjustable adult head circumference: 53-61 cm / 20 7/8-24 in
Maximum brim width: approximately 40.4 cm / 15 7/8 in
Centre brim depth: approximately 10.7 cm / 4 1/4 in
Flower diameter: approximately 10-11 cm / 4-4 3/8 in
Correct gauge is essential for the intended fit.
SKILL LEVEL
Intermediate.
You should be comfortable with:
Single crochet
Double crochet mesh
Increases and decreases
Working flat rows
Joined flower rounds
Reading crochet charts
Hand sewing and basic hardware assembly
MATERIALS REQUIRED
Sport / Light DK cotton yarn
Approximately 300-375 m / 328-410 yd
2.5 mm crochet hook
25 mm antique-bronze tri-glide slider
1.2-1.5 mm clear nylon monofilament cord
14 mm sew-on pearl
Two bronze star charms
Stitch markers
Tapestry and sewing needles
Strong matching sewing thread
Measuring tape
Emery board
Small amount of flexible fabric glue
LANGUAGE & FORMAT
Written in English
US crochet terminology
A4 PDF format
Digital download
No video tutorial included
Colours shown in the listing photographs are styling references. Yarn, hook, hardware and finished visor are not included.
DIGITAL DOWNLOAD
If you experience a download problem or need help with a specific row, please contact Dyasse Shop with the row number, yarn, hook size, gauge and a clear photograph.
PATTERN USE
This pattern is for personal use. You may sell finished physical visors handmade by you in small quantities.
The PDF, written instructions, charts and diagrams may not be copied, translated, shared, reposted or resold.
© 2026 Dyasse Shop

SECURE DIGITAL DELIVERY
After PayPal confirms payment on dyasse.com, download your PDF from the secure link shown after checkout or from your Dyasse Shop account under Orders. Need help? Contact Dyasse Shop support.'),
  ('red-crystal-kiss-lock-bag-pattern-pdf-vintage-beaded-evening-frame-purse-tutorial','e2f0df0702e8573ba0917b2a34803d8e','A red crystal kiss-lock evening purse with a framed closure is the central project in this PDF. Learn how to make a structured crystal evening bag using Right Angle Weave beadwork, a sew-in metal frame, and a velvet lining.

Create a couture-inspired red crystal frame bag with a polished vintage silhouette and a professional interior finish. This masterclass is designed for makers who want a luxury result with clean structure, precise frame installation, and clear technical guidance from start to finish.

What you’ll learn inside the PDF:

Right Angle Weave foundation and flat matrix construction
Hinge cut-out shaping for the vintage frame
3D structural fold and side seam closure
Deep red velvet lining preparation
Surgical frame integration technique
Hardware finishing and final luxury polish
Diagram-based construction support

Why buyers will love this pattern:

Elegant vintage evening bag design
Structured, couture-style finish
Clear technical logic
Digital instant download
Luxury handmade result

Skill level:
Intermediate
Ambitious beginners can also complete it with patience, accurate counting, and careful tension control.

Materials used:

8mm ruby red faceted crystal beads
0.6mm clear nylon monofilament
Silver-tone sew-in kiss-lock frame
Silver vintage top handle
Deep red velvet lining
Sewing needle and matching thread

Important note:
This listing is for a digital PDF pattern only.
No physical bag, frame, beads, velvet, or tools will be shipped.

© 2026 dyasse shop. All rights reserved.'),
  ('ribbed-knit-hat-pattern-pdf-beginner-adult-folded-brim-beanie','9e6ef9786387a47a9edd96cdef9d7d60','This Ribbed Hat Pattern PDF by dyasse is a beginner-friendly knitting pattern designed for adult size.
It features a classic folded brim with a stretchy ribbed texture, perfect for everyday wear.

The pattern is written clearly with step-by-step instructions, making it ideal for beginners who want a simple and relaxing project.

📦 WHAT YOU WILL RECEIVE

• 1 PDF knitting pattern
• Adult size instructions
• Clear layout and easy formatting
• Instant digital download

⚠️ This is a digital product. No physical item will be shipped.

🧵 MATERIALS NEEDED

• Worsted weight yarn (approx. 110–130 yards)
• US 8 (5 mm) circular needles (16”)
• US 8 (5 mm) double pointed needles
• Stitch marker
• Tapestry needle

📏 SIZE

• Adult – fits head circumference 21–23 inches (53–58 cm)
• Folded brim for a snug and comfortable fit

📐 SKILL LEVEL

Beginner / Easy

Basic knitting knowledge required (knit, purl, knitting in the round).

📥 DOWNLOAD

Your files will be available for instant download once payment is confirmed.

© COPYRIGHT

This pattern is for personal use only.
You may sell finished items made from this pattern with credit to dyasse.
The pattern itself may not be copied, shared, or resold.'),
  ('round-crochet-bag-pattern-pdf-structured-tambourine-crossbody-purse-chunky-cord-handbag-tutorial','aed6203ca311fae24a8a473de851c0e7','Create your own structured round crochet crossbody bag with this premium PDF masterclass by dyasse shop.

The Obsidian Eclipse Tambourine Bag is designed for makers who want a polished, boutique-style result. This pattern teaches you how to build a firm circular handbag with flat round panels, a ribbed gusset, a fold-over flap, gold clasp hardware, and a thick crochet strap.

Unlike soft crochet bags that lose their shape, this design focuses on structure, circular geometry, hardware integration, and clean finishing so your finished bag looks elegant, modern, and professionally made.

WHAT THIS PATTERN INCLUDES:
• Step-by-step PDF tutorial in English
• Front and back circular panel construction
• Semi-circle flap instructions
• Ribbed gusset construction for 3D depth
• Hardware mounting guidance for clasp and side rings
• Anti-stretch strap construction
• Luxury technical layout designed for easy reading

PATTERN DETAILS:
• Format: Digital PDF download
• Language: English
• Skill Level: Intermediate to Advanced
• Style: Structured round crossbody / tambourine bag
• Design Focus: Circular crochet architecture and couture finishing

MATERIALS NEEDED:
• 5 mm chunky braided cord or high-quality T-shirt yarn
• Gold-tone tuck-lock clasp
• Gold-tone O-rings
• Gold-tone swivel clasps
• Gold rectangular logo plate
• 6.0 mm or 7.0 mm crochet hook
• Stitch markers
• Tapestry needle
• Precision pliers

PERFECT FOR:
• Makers who love structured bag patterns
• Crocheters looking for a high-end handbag project
• Buyers who want a digital DIY tutorial with a premium finish
• Handmade fashion lovers who prefer polished results

IMPORTANT NOTE:
This listing is for a DIGITAL CROCHET PATTERN PDF ONLY.
No finished bag, no yarn, no clasp, and no physical materials are included.

Because this is a digital product, please review the listing details carefully before purchasing.

dyasse shop
At dyasse shop, we create crochet patterns with structure, clarity, and elevated design — so your finished piece feels as beautiful as it looks.

© 2026 dyasse shop. All rights reserved. Please do not copy, share, or resell this pattern.'),
  ('striped-crochet-hobo-bag-pattern-pdf-origami-fold-geometric-tote','cd74081bfccc096f338bfe1e85ecd71f','Elevate your accessory collection with The Riviera Striped Hobo—an architectural masterpiece designed for the sophisticated maker. This isn’t just a crochet pattern; it’s a journey into high-end craftsmanship, blending the art of the Origami Fold with the crisp aesthetics of Quiet Luxury.

✨ WHAT MAKES THIS DESIGN DISTINCTIVE:
While most crochet bags lose their shape, The Riviera Hobo is engineered for structure and durability. Using our signature 3:1 Geometric Ratio, you will transform a simple flat rectangle into a sculptural, 3D silhouette that rivals designer leather boutiques.

The dyasse shop Standard:

Zero-Question Clarity: A 15-page exhaustive PDF guide with no room for confusion.

Mathematically Verified: Instructions tailored for 3 sizes (Small, Medium, Large).

Couture Finishing: Master the Waistcoat Stitch for a dense, woven texture and the Invisible Mattress Stitch for seamless joinery.

Padded Luxury Handle: Learn our pro technique for reinforced, soft-grip handles that never stretch.

📂 WHAT YOU WILL RECEIVE:
Row-by-Row Blueprint: Every single row written out with exact stitch counts in BOLD.

Stripe Architecture: A precise guide to managing the Warm Ivory and Charcoal color transitions invisibly.

Geometric Map: Clear, text-based schematics showing exactly where to fold and seam at a 45-degree angle.

Finishing Masterclass: Detailed steps for custom silk lining and hidden magnetic snap installation.

📏 TECHNICAL SPECS:
Skill Level: Advanced (or Ambitious Intermediate).

Yarn: Premium 2mm Cotton Cord or Raffia.

Hook: 4.0mm / 4.5mm.

Gauge: 18 sts x 20 rows = 10cm (Essential for the perfect fold).

⚖️ TERMS & COPYRIGHT:
Digital Product: This is an instant download PDF pattern. No physical item will be shipped.

Usage: Intellectual property of dyasse shop. For personal use only.

Artisan License: You ARE permitted to sell finished bags made from this pattern in small quantities, provided you credit dyasse shop as the designer.'),
  ('terracotta-crochet-sun-hat-pdf-pattern-lace-brim-summer-hat','42eee821e26b70c1c23f1bc22b325812','Create an elegant terracotta crochet sun hat with a softly rounded crown, two openwork lace-fan bands, a wide scalloped brim, a layered flower and a delicate double-cord detail.

This detailed English PDF pattern guides you through the complete hat construction with clear round-by-round instructions, exact stitch counts, measurement checkpoints, assembly guidance and visual construction maps.

WHAT YOU WILL RECEIVE

- 1 downloadable PDF crochet pattern
- 16 professionally designed pages
- Complete round-by-round crown instructions
- Two lace-fan brim sections
- Scalloped outer-edge construction
- Three-layer crochet flower pattern
- Double cord band, loops and tails
- Stitch-count and measurement audit
- Construction diagrams
- Blocking, assembly and troubleshooting guidance
- Final quality checklist

FINISHED SIZE

- Adult medium: approximately 56-58 cm head circumference
- Crown depth: approximately 17.5 cm
- Brim width: approximately 8 cm
- Overall diameter laid flat: approximately 72-74 cm
- Flower diameter: approximately 7 cm

SKILL LEVEL

Intermediate. You should be comfortable working in continuous and joined rounds, counting repeated lace motifs, making increases and decreases, working into chain spaces, and blocking crochet lace.

MATERIALS

- DK / light-worsted mercerized cotton yarn in terracotta
- Approximately 240 g / 520 m yarn
- 3.0 mm crochet hook
- 3.5 mm crochet hook
- Yarn needle
- Locking stitch markers
- Scissors
- Flexible measuring tape
- Blocking mat and pins

PATTERN INFORMATION

- Written in English
- Uses standard US crochet terminology
- Designed for an adult medium 56-58 cm fit
- Instant digital download
- Designed by Dyasse Shop

IMPORTANT

This listing is for a DIGITAL CROCHET PATTERN only. Yarn, hooks, tools and the finished physical hat are not included.

Because this is a digital product, downloaded files cannot normally be returned or exchanged. If you need help with the instructions, please contact Dyasse Shop through the contact page on Dyasse Shop.

CARE AND SAFETY

The finished cotton hat should be hand washed in cool water, reshaped and dried flat. This handmade hat provides shade but is not certified sun-protective equipment. Use appropriate sun protection.

COPYRIGHT

Copyright Dyasse Shop. You may sell finished physical hats handmade by you in small quantities. The PDF pattern, written instructions, diagrams and listing images may not be copied, shared, translated, redistributed or resold.

AI-assisted tools were used to help prepare the listing presentation and digital pattern layout. The crochet design and final creative direction are by Dyasse Shop.'),
  ('watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf','4911a5d18f0b43e74bc20d506bc3841a','Create an adorable pair of watermelon-inspired baby Mary Jane shoes featuring a coral upper, white rind stripe, green sole, black seed embroidery and classic button straps.
This clearly structured PDF crochet pattern includes round-by-round instructions, stitch counts, diagrams and detailed assembly guidance for making one matching pair of 0–3 month prewalker shoes.
WHAT YOU WILL RECEIVE
• One 12-page PDF crochet pattern
• US crochet terminology
• Complete materials and gauge information
• Fully counted oval sole instructions
• Round-by-round upper shaping
• Row-by-row Mary Jane strap instructions
• Left and right mirrored strap-placement diagrams
• Five-seed embroidery placement guide
• Button attachment and assembly instructions
• Finished measurements and quality checklist
• Troubleshooting and sizing guidance
FINISHED SIZE
• Recommended age: 0–3 months
• Target sole length: approximately 9.5 cm / 3.75 in
• Target sole width: approximately 5 cm / 2 in
• Approximate heel height: 4.5 cm / 1.75 in
Actual measurements may vary slightly depending on yarn, hook size and individual crochet tension.
SKILL LEVEL
Confident beginner.
You should be comfortable with:
• Chain stitches
• Single crochet
• Slip stitches
• Working around both sides of a foundation chain
• Back-loop-only crochet
• Single crochet decreases
• Basic sewing and embroidery
MATERIALS NEEDED
• DK cotton or cotton-blend yarn
• 30 g coral yarn
• 15 g moss-green yarn
• 5 g white yarn
• Small amount of black yarn
• 2.5 mm crochet hook, or size needed to match gauge
• Two 15 mm four-hole wooden buttons
• Tapestry needle
• Sewing needle and strong matching thread
• Stitch markers and ruler
IMPORTANT SAFETY NOTE
These shoes are intended for prewalkers only. They are not designed for standing or walking and do not include non-slip soles.
Buttons can present a choking hazard. Attach them securely through all four holes and inspect them before every use. For babies who frequently place their feet in their mouths, use a sewn strap or crocheted tie instead.
DIGITAL DOWNLOAD
This is an instant digital PDF download. No physical product, printed pattern, yarn, hook or finished shoes will be mailed.
The pattern is written in English using US crochet terminology. You will need a PDF reader to open the file.
PATTERN USE
You may sell finished shoes handmade from this pattern in small quantities. Please credit Dyasse Shop as the pattern designer.
The PDF, written instructions, diagrams and page design may not be copied, shared, translated for redistribution, uploaded or resold.
AI DISCLOSURE
The listing images were created and enhanced using AI-assisted tools to visually present the original Dyasse Shop design. The crochet pattern and underlying design are by Dyasse Shop.
If you need help with a round, stitch count or assembly step, please contact Dyasse Shop and include the relevant page number and a clear photo of your work.');
DO $verify$
DECLARE intended integer;matched integer;short_count integer;bad_copies integer;
BEGIN
  SELECT count(*) INTO intended FROM staged_copy;
  SELECT count(*) INTO matched
  FROM staged_copy s JOIN public.products p ON p.slug=s.slug
  WHERE md5(p.description)=s.expected_md5 AND p.is_published AND p.qa_verified;
  IF matched<>intended OR intended<>54 THEN
    RAISE EXCEPTION 'Catalog changed: verified % of % expected; refusing UPDATE',matched,intended;
  END IF;
  SELECT count(*) INTO short_count FROM staged_copy
  WHERE cardinality(regexp_split_to_array(btrim(regexp_replace(revised_description,'<[^>]+>',' ','g')),'[[:space:]]+'))<150;
  IF short_count>0 THEN RAISE EXCEPTION 'New copy contains % descriptions under 150 words',short_count; END IF;
  SELECT count(*) INTO bad_copies FROM staged_copy
  WHERE revised_description ~* 'etsy|best-seller|guaranteed';
  IF bad_copies>0 THEN RAISE EXCEPTION 'Unverified claims detected in % new descriptions',bad_copies; END IF;
END
$verify$;
-- Preserve immutable, private-schema before-state records before changing the catalog.
INSERT INTO dyasse_ops.product_copy_before_20261205(slug,original_description,original_md5)
SELECT p.slug,p.description,md5(p.description)
FROM public.products p JOIN staged_copy s ON s.slug=p.slug
ON CONFLICT (slug) DO NOTHING;
UPDATE public.products p
SET description=s.revised_description, updated_at=now()
FROM staged_copy s WHERE p.slug=s.slug AND md5(p.description)=s.expected_md5;
DO $check$
DECLARE leftover integer;unmodified integer;
BEGIN
 SELECT count(*) INTO unmodified FROM staged_copy s JOIN public.products p ON p.slug=s.slug
 WHERE p.description IS DISTINCT FROM s.revised_description;
 IF unmodified<>0 THEN RAISE EXCEPTION 'Copy update incomplete: % rows',unmodified; END IF;
 SELECT count(*) INTO leftover FROM (
   SELECT array_to_string((regexp_split_to_array(lower(btrim(regexp_replace(description,'<[^>]+>',' ','g'))),'[[:space:]]+'))[1:5],' ') as words
   FROM public.products WHERE is_published AND qa_verified
 ) x GROUP BY words HAVING count(*)>1 LIMIT 1;
 -- A null leftover means zero duplicate openings, as desired. If not null it is the duplicate group size.
 IF leftover IS NOT NULL THEN RAISE EXCEPTION 'Duplicate five-word product opening remains (% duplicate items in one group)',leftover; END IF;
END $check$;
COMMIT;
-- Reversibility: to restore, use dyasse_ops.product_copy_before_20261205
-- after checking current version and obtaining a fresh catalog backup.
