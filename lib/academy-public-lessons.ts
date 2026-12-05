import type { Craft } from '@/lib/academy-course'

export type PublicStudy = {
  heading: string
  intro: string
  sections: { title: string; paragraphs: string[] }[]
  table: { heading: string; columns: string[]; rows: string[][] }
  related: {href:string;label:string}[]
}
export const PUBLIC_LESSONS: Record<Craft, string[]> = {
 crochet: ['tools-and-yarn','slip-knot-and-chain','single-crochet-rows'],
 knitting: ['needles-yarn-and-tension','cast-on-basics','knit-stitch-garter'],
}
export function isPublicAcademyLesson(craft:Craft,slug:string){return PUBLIC_LESSONS[craft].includes(slug)}

export const PUBLIC_STUDY:Record<string,PublicStudy>={
 'crochet/tools-and-yarn':{
  heading:'Understanding the materials before your first stitch',
  intro:'The simplest beginner exercise is more useful when the yarn is easy to see, the hook can turn without catching and you can explain what each strand is doing. These notes teach observation and consistency before a particular project.',
  sections:[
   {title:'Read a yarn label with purpose',paragraphs:[
    'A yarn label typically identifies fibre content, care instructions, approximate weight or length and an indicative hook size. The recommendation is not a promise that every crocheter will achieve the same result. Two people using the same yarn can make markedly different loop sizes because they pull the working strand with different tension. For a first sample, choose a smooth yarn whose individual strands and stitches remain visible; a pale or medium shade often helps you see the top of each stitch. Very fuzzy chenille, slippery thread or dense novelty yarn can disguise where the hook should be inserted.',
    'Find the strand connected to the ball: that is the working yarn, which supplies every new stitch. The other end near the starting knot is the tail. Keep the tail long enough to secure at the finish, rather than working with two strands by accident. Check the yarn for splitting: if the hook repeatedly enters only some plies, you can unintentionally make a damaged or uneven loop. Watch how the yarn slides over your fingers and move the skein so it can feed without snagging.',
   ]},
   {title:'Choose hook size without assuming a universal standard',paragraphs:[
    'Hooks are measured by their diameter, commonly in millimetres. A 4 mm hook and a 5 mm hook normally produce different fabric widths and firmness with otherwise similar yarn and technique. Letter and number labels vary across markets; use the actual millimetre marking rather than guessing from a chart when precision is important. Begin with the label suggestion and assess whether the resulting loops are easy to work. A stiff, dense fabric may require a larger hook for comfort; a stuffed toy often needs a firm fabric to reduce gaps, but that is a project-specific choice.',
    'Some hooks have an inline throat and some have a more rounded or tapered head. Neither style is the single correct choice. Try the motion slowly: insert, catch the yarn, rotate the tip slightly and pull the new loop through. If the loop catches or forces you to pull hard, loosen tension or choose a compatible hook. A practical beginner kit needs yarn, a suitable hook, scissors, a stitch marker and a blunt tapestry needle. Expensive equipment is not necessary to learn the movements.',
   ]},
   {title:'Find a comfortable grip and build regular loops',paragraphs:[
    'A pencil grip holds the hook between fingers much like a pen; a knife grip holds it with the handle resting in the palm. Either works. The hook should move without an exaggerated wrist twist. Hold the work with the other hand, guide the working yarn over a finger and try wrapping from back to front. Keep shoulders relaxed and practise in short sessions. If a movement causes persistent pain, stop and adjust your technique rather than forcing repetition.',
    'When you form a loop, draw it up to the full working diameter of the hook shaft before tightening. Beginners often pull a loop against the narrow throat, then struggle to insert the hook for the next stitch. The correct target is consistency, not how fast you can finish a chain. Lay two practice loops beside each other and compare their size. A small variation is normal; regularity improves with repetitions and checking the way the yarn is held.',
   ]},
   {title:'Gauge, safety and first project decisions',paragraphs:[
    'Gauge describes how many stitches and rows appear within a measured length or area. It matters in fitted headbands, baby booties and bags with specified dimensions. You cannot copy the finished measurement from another pattern without confirming yarn, tension and hook size. For a sample, make fabric larger than the measurement window, rest it flat and measure the centre. The free gauge guide explains how to compare your result with a specific pattern. Do not stretch a swatch in an effort to make an inaccurate count seem correct.',
    'Yarn labels also include wash and care information. Cotton, wool, acrylic and novelty fibres respond differently to heat and moisture. When the object will be worn by a baby or used by a child, inspect finished dimensions and avoid loose decorative components. At this stage your task is only a practice sample, not a finished baby product. Keeping a notebook of yarn name, hook size, stitch count and mistakes makes your next attempt more repeatable.',
   ]}
  ],
  table:{heading:'Beginner kit: what each tool does',columns:['Item','Why it helps','What to check'],rows:[['Smooth yarn','Clearly visible loops','Readable fibre and care label'],['Marked hook','Forms and draws loops','Correct millimetre size and comfortable grip'],['Stitch marker','Identifies a position','Removable without damaging yarn'],['Tapestry needle','Secures tails','Blunt tip and opening for yarn'],['Ruler','Measures finished practice fabric','Use consistent metric units']]},
  related:[{href:'/guides/crochet-patterns-for-beginners',label:'How to read a crochet PDF'},{href:'/collections/crochet-patterns',label:'Browse crochet PDF patterns'}],
 },
 'crochet/slip-knot-and-chain':{
  heading:'A reliable foundation for rows, motifs and samples',
  intro:'A slip knot makes an adjustable starting loop. A chain makes linked loops that form an edge or the foundation of many flat crochet projects. The skills are separate, and counting them correctly prevents errors later.',
  sections:[
   {title:'Understand the knot before tightening',paragraphs:[
    'Place the working yarn across the tail to create a loop. Pull a section of the working yarn through, producing an adjustable loop rather than tying the end permanently. Insert your hook, then pull the tail only enough to close the knot around the shaft. You should still be able to slide the loop without forcing it. A knot that locks tightly onto the narrow throat can make the next yarn-over almost impossible; loosen and restart if necessary.',
    'The working strand connects to the skein and is the strand you move during each stitch. If you pull only the tail through the starting loop, the knot may loosen rather than form the adjustable start you need. Practise opening and closing the loop several times without making a chain. Once you can intentionally adjust it, move the loop to the full shaft and check that the hook rotates freely.',
   ]},
   {title:'Make the chain motion reproducible',paragraphs:[
    'Hold the base knot between thumb and middle finger of your supporting hand. With the other hand, yarn over the hook from back to front and pull the new strand through the loop already on the hook. At the end there is again exactly one active loop on the hook. The V-shaped link below it is a completed chain. Repeat deliberately: yarn over, rotate the hook tip toward the loop, draw through, then reset your fingers so you can support the latest chain.',
    'It is useful to watch the short distance between the hook and the hand holding the chain. If it is too long, the emerging links sway and vary in size. If the supporting fingers grip directly against the hook tip, movement may become cramped. Move your fingers along the chain every few stitches, keeping the same gentle tension. A steady rhythm is not the same as pulling the yarn tight. The chain should bend easily without looking stretched.',
   ]},
   {title:'Count the correct loops',paragraphs:[
    'To count a foundation chain, lay the work down and locate each completed V. Ignore the active loop on the hook and the slip knot. If the instruction says chain 11 and single crochet in the second chain from the hook, you will normally create 10 single-crochet stitches across the remaining foundation chains. This does not mean you made ten chains: you made eleven, skipped the closest link and worked into ten. Keeping those quantities separate is essential to following written patterns.',
    'Turn the chain over and look for the small back bumps. Many patterns specify working into the back bumps for a particular look or a more distinct edge; other patterns instruct insertion under one or both visible loops. Neither choice should be assumed for every PDF. Read the specific first-row directions before inserting the hook. Recount after completing the foundation, then mark the tenth or twentieth link to keep track of where the first row will end.',
   ]},
   {title:'Control tension and diagnose a twisted edge',paragraphs:[
    'Make a trial length of 20 chains, then compare the first five with the last five. They should be similarly sized. If the first links are tiny, you were probably pulling more strongly while learning the initial motion. If the last few are very large, you may be letting the strand slide too freely. Unravel the chain slowly and try again with attention to the moment each new loop reaches the hook shaft.',
    'A chain can twist as you work, especially when it becomes long. For a flat first row, gently straighten the links and identify the intended insertion loop in each one. Do not twist a chain into a ring unless a pattern specifically asks you to join it. If a project calls for a foundation ring, check the full length before joining; a twisted join is difficult to correct later. Begin with short flat chains until the movement is consistent.',
   ]}
  ],
  table:{heading:'What counts in a foundation',columns:['Element','Count as a chain?','Reason'],rows:[['Slip knot','No','Starting adjustable loop'],['Completed V-shaped link','Yes','One chain made by yarn over + pull through'],['Active loop on hook','No','Working loop, not completed link'],['Turning chain','Depends on row instructions','Read the pattern-specific stitch-count rule']]},
  related:[{href:'/guides/crochet-patterns-for-beginners',label:'Understand pattern abbreviations'},{href:'/academy/crochet',label:'Crochet learning syllabus'}],
 },
 'crochet/single-crochet-rows':{
  heading:'Turn a chain into straight-edged crochet fabric',
  intro:'US single crochet is a compact basic stitch used in many small accessories, bags and amigurumi projects. The challenge is not the movement alone: it is locating the correct first and last stitch after turning.',
  sections:[
   {title:'Make your first row with the stitch anatomy visible',paragraphs:[
    'Begin by making 11 foundation chains. Find the second completed link from the hook; the active loop is not counted. Insert the hook as directed through that chain. Yarn over and draw a loop up through the chain: two loops should now be visible on the hook. Yarn over again and pull that strand through both loops. You now have one finished US single crochet (abbreviated sc). Its top looks like a small V when viewed from above.',
    'Repeat in each of the remaining foundation chains. The count at the end is 10 finished sc stitches. Check after every second or third stitch rather than trying to repair the entire first row from memory. A stitch that is very hard to enter may indicate a foundation chain that was too tight. Do not split the yarn or force the hook through the edge; if necessary, restart with a looser foundation.',
   ]},
   {title:'Turn the work without increasing the width',paragraphs:[
    'At the end of the first row, chain one to give the next row working height and turn the fabric. In this exercise the turning chain does not count as one of the ten stitches. The first new sc goes in the first actual stitch at the edge, under its top two loops. Work to the opposite side using each visible V once. You should still count ten sc at the end of Row 2. A turning chain can look like a stitch; that is why it helps to mark the first actual stitch.',
    'Not all patterns use the same turning-chain convention, especially when the stitch height changes. Some count a turning chain as a stitch; others do not. Never copy an assumption from a single-crochet swatch into a taller-stitch project. For this specific swatch, write a note “ch 1 does not count” next to the exercise and count the ten actual sc before turning again. This prevents accidental edge increases.',
   ]},
   {title:'Learn to read fabric columns and edge mistakes',paragraphs:[
    'Examine the top V of one finished sc. The loop closest to you is often called the front loop; the one farther away is the back loop in the current orientation. Most standard rows are worked through both loops, creating a stable fabric. Working only one loop is a separate technique that changes texture and often creates a ridge. For now, aim for consistent insertion beneath both loops so your sample does not unintentionally acquire a ribbed pattern.',
    'When a swatch narrows, look for the missing final stitch of a previous row. It can hide close to a turning chain or along a slightly slanted side. When the swatch widens, check whether you worked an sc into the turning chain or entered the same edge stitch twice. Count before moving on rather than hiding errors with an extra stitch: “correcting” the total in the wrong location can distort the edge.',
   ]},
   {title:'Gauge, terminology and practical applications',paragraphs:[
    'In US terminology, sc means single crochet. In UK terminology, the comparable stitch is commonly called double crochet. This vocabulary difference matters when reading a purchased PDF; the same label dc can refer to a taller stitch in US instructions. Check the designer’s key and the number of loops involved before starting. One of the easiest ways to avoid a whole swatch of wrong-height stitches is to put the abbreviation convention at the top of your notes.',
    'After five rows, lay the swatch flat and compare its corners. Count the row stitches: 10 every time. Check that there are no accidental holes, dropped stitches or unexpected increases. Record the hook size and yarn you used and take a photo of the completed practice sample. A small square is enough to learn an important habit: count the fabric, inspect edge symmetry, and repeat a technique until its result is predictable before making a larger accessory.',
   ]}
  ],
  table:{heading:'A worked 10-stitch US-sc sample',columns:['Step','Starting links or stitches','Result'],rows:[['Foundation chain','11 chains','11 complete chain links'],['Row 1','Work into 2nd chain then each remaining','10 sc'],['Turn','Chain 1, do not count it as sc','10 sc positions remain'],['Row 2','One sc in each top V','10 sc'],['Rows 3–5','Repeat turning rule','10 sc per row']]},
  related:[{href:'/guides/crochet-patterns-for-beginners',label:'US crochet notation'},{href:'/collections/keychains',label:'Crochet keychain PDF designs'}],
 },
 'knitting/needles-yarn-and-tension':{
  heading:'The essential vocabulary of knitted fabric',
  intro:'Knitting holds live loops on a needle until they are worked into the next row. Knowing which strand is active and which leg of each loop should be worked prevents twisted stitches later.',
  sections:[
   {title:'Understand needle measurements and materials',paragraphs:[
    'Knitting needles are normally identified by their diameter in millimetres, although US and UK sizes also appear on labels. A needle size recommendation is a starting point, not a guarantee of gauge. The same yarn can produce different fabric densities on wood, metal or plastic needles because the stitches slide differently. Choose a pair with smooth, undamaged tips and a length that can comfortably hold your practice stitches. Circular needles can also be used for flat knitting by turning after each row.',
    'For your first project, use a smooth, light-coloured yarn with visible stitch structure. Very dark, fluffy or highly textured yarn makes it difficult to see which loop belongs to the current row. Check the fibre content and care symbols before beginning, particularly if you later intend to make washable baby items or a fitted hat. Keep your setup simple: yarn, needles, scissors, tapestry needle, ruler and a stitch counter or marker are enough to practice.',
   ]},
   {title:'Identify live stitches, working yarn and the tail',paragraphs:[
    'A live stitch is a loop currently resting on a needle that can unravel if it slips off without being secured. The working yarn connects to the ball and provides the next loop. The cast-on tail is usually shorter and becomes a strand to weave in after finishing. Before starting a row, look at which side holds the live stitches and from which side the working yarn should emerge for your chosen knitting style. This simple pause often prevents knitting accidentally with the tail.',
    'Every live stitch has two legs around the needle. For a conventional untwisted mount, the leading leg is normally in front, but this varies with the technique and whether a stitch has been slipped or turned. Rather than memorising one illustration as universal, learn to observe the orientation as you insert your needle. A stitch that sits differently from its neighbours may have been twisted, dropped or picked up incorrectly.',
   ]},
   {title:'Choose a grip that does not fight the yarn',paragraphs:[
    'In English-style knitting the working yarn is usually tensioned in the right hand; in Continental-style knitting it is usually tensioned in the left. Both can produce the same basic fabric. It is not important to choose the fastest style at the beginning. Try holding your needles gently while moving an empty practice loop from one needle to the other. The tip should enter the intended leg without stabbing or splitting the yarn. Keep your fingers and shoulders relaxed.',
    'If the loops are so tight they will not slide onto the working needle, consciously loosen the strand during the stitch formation. Conversely, if they are slipping off the point, move them farther down the shaft. Avoid squeezing a whole row between finger and needle tip. Move the stitches toward the tip in a controlled way only when you are ready to knit them; that is safer than keeping the entire row on the narrowest point.',
   ]},
   {title:'Observe fabric, gauge and safety before speed',paragraphs:[
    'Gauge measures stitches and rows across a specified distance, usually a 10 cm or 4 inch central swatch. Yarn weight, needle diameter, stitch pattern and your tension all affect the resulting number. A beginner can start by making a small flat sample; a proper gauge check for a garment will require a larger sample made with the project’s exact stitch pattern. If your swatch differs, you may need to change needles, yarn or tension before starting a fitted item.',
    'For comfort, practise in short sessions, move your hands between rows and rest if pain develops. When selecting an eventual project, distinguish a decorative scarf from fitted footwear or a hat that requires an accurate circumference. A successful first learning session is not a finished garment; it is being able to identify every live stitch and make the next loop without catching strands or losing track of the working yarn.',
   ]}
  ],
  table:{heading:'Common choices for a first knitting sample',columns:['Choice','Beginner-friendly option','What to avoid initially'],rows:[['Yarn surface','Smooth and clearly visible','Fluffy yarn that hides stitch legs'],['Needle size','Diameter suggested on yarn label','Unmarked mismatched needle pair'],['Needle material','Comfortable controlled glide','A surface that repeatedly snags'],['Practice goal','Even live stitches and relaxed grip','Trying to knit for speed']]},
  related:[{href:'/guides/knitting-patterns-for-beginners',label:'Read a knitting PDF pattern'},{href:'/collections/knitting-patterns',label:'Explore knitting patterns'}],
 },
 'knitting/cast-on-basics':{
  heading:'Build a stable edge with a known number of live stitches',
  intro:'Casting on prepares the stitches for the first knitted row. This introduction uses the knitted cast-on method, rather than presenting all cast-ons as interchangeable.',
  sections:[
   {title:'Set up the adjustable starting loop',paragraphs:[
    'Form a slip knot with the working yarn, leaving a tail that can be woven in later. Put the knot on the left needle and tighten it until the loop is secure but moves easily on the needle shaft. For this exercise, the knot is counted as the first cast-on stitch. Other cast-on methods count their initial loops differently; follow the specific technique being taught and do not mix instructions mid-row. Place the ball where yarn can feed without becoming tangled.',
    'Hold the needle with the loop in your left hand if working in the usual right-handed orientation. Put the second needle in your right hand. Practise entering the front of the first loop from left to right, the same entry used for a basic knit stitch in this method. Do not knit it off the left needle yet: a cast-on requires keeping the existing loop while creating an additional one.',
   ]},
   {title:'Make each new stitch without losing the old one',paragraphs:[
    'Insert the right needle through the first live stitch as though to knit, wrap the working yarn and pull a new loop through. Instead of dropping the old stitch, transfer the newly made loop onto the left needle so that the row has increased by one live stitch. Move the two loops slightly apart and make room for the next cast-on. Repeat by entering the new nearest stitch, drawing up a loop and placing it back on the holding needle.',
    'The direction in which you place the new loop on the left needle matters: if it is turned, it may sit twisted. Watch the stitch legs and compare the new loop with its neighbours. If it does not look similar, remove the newest stitch and try again rather than twisting it further. With steady tension, every loop can slide slightly along the needle. If the entire edge is painfully tight, loosen the yarn each time you form the new stitch.',
   ]},
   {title:'Count twenty stitches confidently',paragraphs:[
    'Count the live stitches sitting on the left needle one by one from the tip toward the base. The adjustable starting knot counts as stitch one in this particular exercise, so add nineteen knitted cast-on loops to obtain twenty. Do not count yarn bumps between loops or the trailing tail. A marker placed after every five stitches can help you learn counting without losing track, but remove any marker that is not meant to remain in the fabric.',
    'When you reach twenty, gently slide the stitches along the needle to check that none are trapped by excessive tension. Look for a row of loops resting in the same orientation. If you lose one off the tip, stop instead of continuing to cast on with an uncertain count. It is easier to undo a short practice edge than repair a distorted first row after many more stitches have been worked.',
   ]},
   {title:'Different cast-on methods serve different purposes',paragraphs:[
    'The knitted cast-on is useful for learning because its movements resemble knit stitches. Long-tail cast-on, cable cast-on and tubular or stretchier techniques produce different finished edges. For a loose scarf, a standard edge may be adequate. For a fitted cuff or a headband that must stretch, the chosen bind-off and cast-on method can affect comfort. The instructions of a purchased knitting pattern take priority over this introductory sample.',
    'After casting on twenty, knit one small practice row if you already understand the knit movement. Compare the width of the cast-on edge with the rest of the fabric; if it is tighter, try the exercise again with less tension. Keep a record of the method used so that you can repeat it on the second side of a project if required. Uniform loops and an accurate count matter more than making the edge quickly.',
   ]}
  ],
  table:{heading:'Counting the knitted cast-on',columns:['Action','New stitch count','Common pitfall'],rows:[['Slip knot on holding needle','1','Not counting it in this exercise'],['Make a new knitted cast-on loop','2','Dropping the old loop'],['Repeat 8 more times','10','Mounting a loop backwards'],['Repeat 10 more times','20','Counting bumps rather than live loops']]},
  related:[{href:'/guides/knitting-patterns-for-beginners',label:'Knitting abbreviation guide'},{href:'/academy/knitting',label:'Full knitting syllabus'}],
 },
 'knitting/knit-stitch-garter':{
  heading:'Turn live loops into recognisable garter ridges',
  intro:'The knit stitch forms a fresh loop through a live stitch, transferring it from the left needle to the right needle. When every row of a flat sample is knitted, the alternating sides produce garter stitch.',
  sections:[
   {title:'Learn the knit movement in slow motion',paragraphs:[
    'With twenty stitches cast on, hold the needle containing live loops in your left hand for a standard right-handed knit method. Insert the right needle through the front leg of the first loop from left to right. Wrap the working yarn around the right needle in the direction appropriate to the method, then guide it through the old loop to form a fresh one. The old stitch can now slide off the left needle. At the end, one new loop rests on the right needle.',
    'Continue one stitch at a time. Each completed knit stitch uses one old loop and produces one new loop, so the stitch count stays the same. If you started with twenty and the row is plain knit, it should finish with twenty stitches on the right needle. Do not pull an old loop off before the new loop is secured; that can drop a stitch and create a ladder. You can stop mid-row to verify the number of stitches already transferred.',
   ]},
   {title:'Turn a flat sample and work the second row',paragraphs:[
    'When all twenty stitches have moved to the right needle, turn the work. The needle with stitches is now held in the left hand again, and the previously right-side fabric is facing the opposite direction. Knit across the entire row just as before. Repeating this process on every flat row creates garter stitch, with horizontal ridges visible on both faces. This is different from stockinette, which generally requires knit rows alternating with purl rows when worked flat.',
    'Keep track of whether you are counting a row or a ridge. In a typical flat garter swatch, one complete ridge on one face corresponds to two worked rows. Beginners often confuse ridges with rows when estimating length. For a project, follow the stated row count or measured length instead of making the assumption that every visible ridge is one row. Counting with a marker or short tally marks is more reliable during practice.',
   ]},
   {title:'Recognise extra stitches and edge holes',paragraphs:[
    'At the start of a row, the first stitch can loosen and its two legs may spread apart, making it look like two different loops. Check whether you are seeing one stitch wrapped around the needle rather than two true live stitches. If you knit into both legs as though they were independent, the count increases accidentally. Another common error is letting the yarn cross over the needle while moving between stitches, creating an unintended yarn over and an extra hole.',
    'If the work becomes narrower, a stitch may have slipped off unnoticed or been worked together with its neighbour. Stop, recount and identify the latest intact row. Fixing mistakes early avoids a slanted edge in a scarf or headband. You can use a removable marker at the start of each row to help locate the boundaries. A stable count of twenty after every full row is the best indicator that your stitch control is improving.',
   ]},
   {title:'Measure your sample and plan the next technique',paragraphs:[
    'After eight rows, lay the sample flat and compare the two edges. Slight unevenness is expected while learning. Instead of stretching the fabric into shape, measure its relaxed width and note the needle size and yarn used. Garter fabric generally has a more stable, ridged texture than plain stockinette and is frequently chosen for beginner practice or borders. That does not guarantee that every design will resist curling or stretch equally with different fibres.',
    'Practise moving the stitches smoothly and use a mirror or phone photo to inspect the front of the fabric if you cannot see the structure clearly. The next skills—purling, binding off, ribbing and gauge—each change how the fabric behaves. Learning them one at a time helps you identify a mistake’s cause rather than blaming the yarn. Save this sample as a reference and compare it with a second one after more practice.',
   ]}
  ],
  table:{heading:'Garter practice rows: stitch count should stay constant',columns:['Work','Rows completed','Live stitches'],rows:[['Cast-on','0','20'],['Knit across once','1','20'],['Turn and knit again','2','20'],['Repeat knit row to eight rows','8','20']]},
  related:[{href:'/guides/knitting-patterns-for-beginners',label:'How to read knitting PDF rows'},{href:'/collections/knitting-patterns',label:'Explore knitting projects'}],
 }
}

export function publicLessonKey(craft:Craft,slug:string){return craft+'/'+slug}
