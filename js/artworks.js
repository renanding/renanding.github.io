/* ------------------------------------------------------------------
   RENA'S ARTWORK: this is the only file to edit when adding work.

   - Put image files in images/artworks/ and list them here.
   - Gallery order = order in this list, reading left to right, top to
     bottom. Move an entry up or down to reorder it.
   - Copy an entry to add a piece; delete an entry to remove one.

   id           Used in the page address. Lowercase, no spaces, unique.
   description  Text shown under the dimensions. Nothing shows while it is "".
   image        Path to the main image.
   width/height Pixel size of the image. Optional (it is measured on
                load) but including it stops the page shifting.
   alt          One sentence describing the image for screen readers.
   details      Optional detail or process images, like this:
                details: [{ image: "images/artworks/x.jpg", alt: "...", caption: "..." }],

   Works 06-09 are combined into one image, Theatre Publication.
------------------------------------------------------------------- */

const ARTWORKS = [
  {
    id: "dreaming-away-my-life",
    title: "Dreaming Away My Life",
    year: "2026",
    medium: "Mixed Media Collage",
    dimensions: "15 × 12 in",
    description: "This self-portrait collage brings a central image of my face with layered shapes, colours, and drawn details. It transforms separate, often surprising or contradictory elements into a cohesive reflection of my identity. Purple, one of my favourite colours, evokes a sense of calmness and individuality that is used for the shadows across my face. The purples juxtapose the warm yellows and oranges to create a distinction between the self and its surroundings. I encircled the portrait with a swirling, starry nightscape, which captures the stillness and tranquility I appreciate about nighttime. I incorporate seemingly unrelated fragments from magazines and personal photographs that hold personal significance, including a tower from a garden I visited in China, spicy noodles I like, and a deconstructed image of a dock near my childhood home. Together, they reflect how identity is formed through the accumulation of disconnected pieces, all coexisting within one person.",
    image: "images/artworks/01-dreaming-away-my-life.jpg",
    width: 2000, height: 1587,
    alt: "Self-portrait collage of the artist resting chin on hand, in purple and pink, surrounded by collaged words, stars and objects on blue",
  },
  {
    id: "unfolding",
    title: "Unfolding",
    year: "2026",
    medium: "Gouache and coloured pencil",
    dimensions: "13.5 × 6.5 in each; 2 pieces",
    description: "Designed as an abstract mural for a local bookstore, this piece examines the brain structure and the process of acquiring knowledge. It is composed of two separate pieces, the first with feathers to resemble the pages of a book spreading outward like an arrow, while the second is presented as a clean, polished mirror surface with a reddish interior. The two compositions show a comparison, with one being more fragmented and expressive and the other more refined and contained. Inspired by the vivid colours and intricate forms of MRI scans, I aspired to showcase the brain through repeated sections and contrasting colours to indicate how it continuously expands and unfolds as it takes in new information. Although a scan can reveal the physical structures inside a head, the memories and experiences held within remain far more difficult to visualize. My goal was to transform a process ordinarily examined through a clinical lens into an imaginative interpretation of the mind.",
    image: "images/artworks/02-unfolding.jpg",
    width: 2000, height: 1913,
    alt: "Two horizontal paintings, each with three brain cross-sections in bright colours joined by a line ending in a heart",
  },
  {
    id: "above-the-underworld",
    title: "Above the Underworld",
    year: "2026",
    medium: "Chalk pastel",
    dimensions: "24 × 36 in",
    description: "The goat is a seemingly innocent domestic animal with historically contrasting symbolism, representing both vitality and sustenance as well as darker associations with the devil and rebellion. I wanted to delve into how human perceptions of an animal can be shaped by the stories and cultural meanings assigned to it. I positioned the goat against a light backdrop to draw on a visual quality usually associated with a sacred or divine figure. The ring of light around the goat’s head presents as a halo, while its downward gaze maintains a connection to the darker space below. Vivid purples and blues contrast with the warmth of the sunrise, creating an unexpected correlation between the goat and its surroundings. This reversal challenges the familiar ideals attached to the goat. Given the large scale of the piece, the application of the colour dust presented challenges. I chose chalk pastels for their soft, powdery properties, which enabled me to showcase the goat’s fluffy coat.",
    image: "images/artworks/03-above-the-underworld.jpg",
    width: 1289, height: 1994,
    alt: "Blue and violet goat with curved horns standing on a rooftop above a row of dark windows",
  },
  {
    id: "oscitation",
    title: "Oscitation",
    year: "2026",
    medium: "Coloured pencils",
    dimensions: "9 × 12 in",
    description: "Yawning was the subject of this drawing because I felt emotionally drawn to this unexpectedly expressive and comforting moment. I used my own dog as the subject to highlight the connection, trust, and affection that a simple yawn can suggest between humans and animals. I left the background blank to illustrate the haziness of waking up and not yet having one’s awareness come fully into focus. My dog’s unrestrained posture conveys a sense of letting go of control and surrendering completely to the physical sensation. A yawn is a small action that we recognize across species, yet within it exists a temporary freedom from restraint and vigilance. It's often even contagious! Through the warm colours and resting pose, I wanted to bring to life the intimacy of sharing a quiet room at ease. While working with coloured pencils presented technical obstacles, the medium emboldened me to experiment with layering and blending of colours to establish depth without relying on a more detailed setting.",
    image: "images/artworks/04-oscitation.jpg",
    width: 1190, height: 814,
    alt: "Golden-brown dog yawning widely while lying on a blue blanket patterned with stars",
  },
  {
    id: "a-spring-scene",
    title: "A Spring Scene",
    year: "2026",
    medium: "Gouache and acrylic paint",
    dimensions: "9 × 12 in",
    description: "In an idyllic spring setting, domestic ducks play and rest peacefully in a pond. Pekin ducks are commonly raised for meat, so placing them in this serene environment introduces a silent tension between the lives they are given and the freedom I imagine for them. Knowing more about the ducks’ place in human consumption complicates the initial impression of their carefree presence. For this reason, their tranquility becomes less a reflection of reality and more a dream of what I wish they could experience. Nonetheless, the pond holds a wish for the ducks to live happy, simple lives defined by the pleasures of swimming, resting, and moving freely through the water. The lily pads symbolize peace and quiet persistence in the scene. Through the cotton candy palette and playful depiction of the ducks, an inviting spring atmosphere emerges, while a more contemplative and unsettling undertone lingers beneath the sweetness.",
    image: "images/artworks/05-a-spring-scene.jpg",
    width: 2000, height: 1545,
    alt: "Three white ducks on a lavender and pink pond with lily pads",
  },
  {
    id: "theatre-publication",
    title: "Theatre Publication",
    year: "2026",
    medium: "Gouache and coloured pencil; digital style guide",
    dimensions: "Poster 11 × 17 in; flyer 8.5 × 11 in; ticket 5.5 × 2 in; brochure 11 × 4 in; style guide 8.5 × 11 in",
    description: "This publication set for William Shakespeare’s The Taming of the Shrew includes a flyer, poster, style guide, brochure, and ticket. Presented in purples, pinks, and yellows to unify the various formats through a shared colour palette, I used decorative borders and expressive lettering to establish a theatrical atmosphere and sense of ornate playfulness. A recurring image of a large hand controlling a smaller figure anchors the composition and translates the play's themes of power and control into a visual metaphor. The word “taming” prompted me to consider who holds authority and gets to decide how another person should behave. Repeated across each piece, the imagery reinforces how power and control are constantly negotiated while maintaining a connection to the bright, vivid energy of theatre.",
    image: "images/artworks/06-theatre-publication.jpg",
    width: 2820, height: 1601,
    alt: "Purple, pink and gold designs for The Taming of the Shrew: a poster, a flyer shown open and closed, a ticket, a style guide and a fold-out brochure shaped like a birdcage",
  },
  {
    id: "beyond-the-facade",
    title: "Beyond the Facade",
    year: "2026",
    medium: "Gouache and India ink",
    dimensions: "9 × 12 in each; 3 pieces",
    description: "Using an investigative lens to explore how much of a building's character could endure after its architectural details were reduced, this series of three graphic studies interprets the Federal Building and U.S. Courthouse at Kennedy Plaza. It focuses on features that distinguish its facade: the rhythm of its windows, the unique texture of its bricks, and the shadows cast across its surface. I distilled its Beaux-Arts architecture into simplified geometric forms and contrasting areas of light and shadow with hopes of preserving its recognizable structure while removing much of its intricacy. Colour became the primary element I changed; each palette shifts the building’s visual weight and atmosphere. Although the architectural forms remain familiar and consistent, each composition reveals how abstraction can preserve the essence of a subject yet alter the way it is experienced.",
    image: "images/artworks/10-beyond-the-facade.jpg",
    width: 2000, height: 1129,
    alt: "A stone building facade shown in black and white, in purple, and in yellow, beside a panel of painted colour squares",
  },
  {
    id: "under-examination",
    title: "Under Examination",
    year: "2026",
    medium: "Graphite",
    dimensions: "9 × 12 in",
    description: "I often feel as though I am being X-rayed and examined by those around me, with every expression and feature subject to interpretation; however, there lies a disconnect between how others interpret my expressions and what I am actually thinking. As such, these interpretations may reveal aspects of my supposed identity that do not necessarily reflect what I truly feel. The face becomes a point of intersection between one’s internal dialogue, anatomy, and physical identity, and the perceptions of others. I fragmented and rearranged my facial features to disrupt the familiarity of my appearance and challenge the face as a reliable representation of a person. The distorted anatomy reflects the dissonance of feeling confined within one's own thoughts and body, while the exposed sections suggest a desire for recognition beyond what is immediately visible. These elements therefore convey the contradiction of wanting to be understood while simultaneously feeling uneasy about being seen.",
    image: "images/artworks/11-under-examination.jpg",
    width: 1534, height: 2000,
    alt: "Graphite portrait of a face with enlarged eyes and mouths collaged over its features",
  },
  {
    id: "overexposed",
    title: "Overexposed",
    year: "2026",
    medium: "Graphite and charcoal",
    dimensions: "24 × 30 in",
    description: "Unwarranted wakefulness? I depicted my former roommate using her laptop in the bedroom, a scene I witnessed almost every night. She often left her laptop open as she drifted to sleep, its glowing screen casting a familiar source of light in an otherwise dark room. I found myself wondering what held her attention so late into the night; that curiosity and the endless possibilities became central to what I intended to capture. The laptop dominates the foreground, separating and obscuring the viewer from whatever occupies her screen while inviting us to imagine it. Its light falls and illuminates her face, making an ordinary moment feel unexpectedly intimate, yet distant. While the bedroom evokes rest and the familiar, the glowing screen suggests a mind absorbed in a world elsewhere. It ultimately speaks to the inner worlds people are immersed in, worlds we may never know about, even when they are right beside us.",
    image: "images/artworks/12-overexposed.jpg",
    width: 2000, height: 1440,
    alt: "Person with curly hair lying on a checked pillow behind an open laptop",
  },
  {
    id: "still-hours",
    title: "Still Hours",
    year: "2026",
    medium: "Graphite and charcoal",
    dimensions: "18 × 24 in",
    description: "This graphite still life combines a Turkish lamp, a brandy warmer, a white mother-of-pearl rosary, a stainless steel brush cleaner, and a vintage pocket watch, arranged across a white tablecloth. I was interested in the interactions between light and shadow, and how they can make a form feel solid, reflective, or delicate. Before beginning, I gathered a collection of vintage objects that shared visual similarities despite their function and origin. Most of the items are metallic, with dark surfaces that reflect and absorb one another to create a cohesive visual connection. On the contrary, the delicate folds of the tablecloth introduce a sense of fragility and softness, and their lighter tones and gentle contours offset the solid weightiness of the other objects. Through this arrangement, I studied how graphite could show the interplay of reflective surfaces, contrasting textures, and various degrees of light.",
    image: "images/artworks/13-still-hours.jpg",
    width: 2000, height: 1533,
    alt: "Still life of a mosaic lamp, a metal canister, a pocket watch and a small glass bottle on a stand",
  },
  {
    id: "camera-study",
    title: "Camera Study",
    year: "2026",
    medium: "Charcoal",
    dimensions: "18 × 24 in",
    description: "My desk is occupied by a random assortment of items that are constantly changing: from a glow-in-the-dark ball to a snake-skin patterned metal ring, rarely does anything sit in the same place for more than a day. The ball appears poised to roll off, while the ring awaits the moment it will adorn my finger again. This charcoal still life studies how the objects sharing space on my desk collectively represent the temporary and fleeting nature of time. By arranging the scene in a way that contrasts with what I consider ordinary, I draw attention to how objects that may not typically belong on a desk can occupy greater significance and a stronger sense of place. Their arrangement and relationship to one another record a moment in time and transform the desk into a space for reflection and accumulation that emphasizes the passage of time and impermanence of everyday life. Among them, drawing a camera provided me with an opportunity to spend time with an object that is usually used to capture images quickly. This was particularly interesting to observe, as I chose to view it as a physical form, paying attention to its proportions, dark openings, and the way it commands space among other objects.",
    image: "images/artworks/14-camera-study.jpg",
    width: 2000, height: 1431,
    alt: "Charcoal still life of a disposable camera, a sphere, bottles and measuring scoops",
  },
  {
    id: "lily-pads",
    title: "Lily Pads",
    year: "2026",
    medium: "Watercolour, cut-paper collage, acrylic pens and coloured pencils on Chinese rice paper",
    dimensions: "8 × 12 in each; triptych",
    description: "I was inspired by traditional Chinese ink painting, especially its use of negative space and the balance between what is shown and what is left unpainted. These omissions allow viewers to complete the scene through their imaginations. I challenged myself to follow the natural flow and fluidity of ink, while rendering tiny figures at a scale that encourages gradual discovery. The paper edges, lifts, and visible connections show the physical process of construction. Lilypads reference a period of great transition in my life. I sought to preserve summer's levity while acknowledging the fleeting nature and the inescapable arrival of a new season. Much like the lilypads that drift alongside one another, occasionally touching before separating again, we inevitably move through periods of closeness and distance with aspects of our lives.",
    image: "images/artworks/15-lily-pads.jpg",
    width: 2000, height: 1933,
    alt: "Collaged lily pads and red leaves on dark water, above three pale panels of tiny figures on lily pads",
  },
  {
    id: "come-on-you",
    title: "Come On, You",
    year: "2026",
    medium: "Collage and gouache",
    dimensions: "13 × 10 in",
    description: "This piece explores the passage of time through the image of a child floating in a pool floatie. Painting water presented a great challenge. I used gouache paint for its versatility as transparent and opaque. I gathered from vintage magazines, whose delicate and fragile qualities further emphasize the brevity of lived experiences. The layered text, headlines, and images bring together multiple voices and histories, each meant to carry traces of another time. Collage is a lengthy process that allows intense reflection and the making of selections that emerge from conscious decisions and subconscious associations. Only the figure is collaged, to emphasize the ephemeral quality of human presence against the enduring natural world. Facing away from the sun and toward the shaded side of the lake, she swims toward the unknown, implying an openness to the uncertainties that lie ahead. Although time cannot be suspended, life always moves forward, even in moments of stillness.",
    image: "images/artworks/16-come-on-you.jpg",
    width: 2000, height: 1543,
    alt: "Collage of a child in a pink swimsuit, seen in profile, leaning on a swim ring in rippling blue-green painted water",
  },
];
