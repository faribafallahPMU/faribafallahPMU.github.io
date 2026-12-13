/* =====================================================================================================
   FARIBA FALLAH · CONTENT OF THE WEBSITE
   Every text, price, photo count, FAQ answer and WhatsApp message of the page lives in this one file.
   The design (assets/css/style.css) and the animations (assets/js/main.js) read from here.

   Photos: each service points to one or more folders in photos/services/. A folder holds 1.jpg, 2.jpg, 3.jpg ...
   and `count` says how many there are. To add a photo: put the next number in the folder (8.jpg after 7.jpg)
   and change the count. Every photo is shown in the same 4:5 portrait frame, cropped from the centre.
   ===================================================================================================== */
window.SITE = {
  whatsapp: "971506482550",                       // international format, no + and no spaces
  phoneDisplay: "+971 50 648 2550",
  whatsappDefault: "Hi Fariba! I'd like to book an appointment ✨",
  whatsappQuestion: "Hi Fariba! I have a question about permanent makeup ✨",
  instagram: "fariba.fallahpmu",
  studio: "Dubai Media City",
  parking: "Free parking",
  hours: "Mon – Sat · 10:00 – 19:00",

  // Visits and WhatsApp clicks (only counted on the real site, never when the page is opened from the Mac).
  // umami: the "Website ID" from cloud.umami.is · ga4: a Google Analytics ID like "G-XXXXXXXXXX" (leave "" if unused)
  analytics: { umami: "278d686d-1370-49c8-b882-20dd65930c88", ga4: "" },

  // SPECIAL OFFER. on: true shows one line above the big title, a "Special offer" tag on each listed service,
  // the old price struck through and the new price. on: false removes all of it and the normal prices come back.
  offer: {
    on: false,
    label: "Special offer",
    line: "for <a href=\"#lip-blush\">lip blush</a> and <a href=\"#cover-up\">brow cover-up</a>",
    items: [
      { id: "lip-blush", row: "Lip blush", was: "AED 2,100", now: "AED 1,500" },
      { id: "cover-up", row: "Microblading cover-up", was: "AED 2,100", now: "AED 1,500" } ]
  },

  // BEFORE / AFTER slider (photos/before-after/). `book` = the service the green button offers while it is shown.
  results: [
    { tab: "Lips", before: "photos/before-after/lip-blush-before.jpg", after: "photos/before-after/lip-blush-after.jpg",
      caption: "Lip blush, before and after.", book: "lip-blush" },
    { tab: "Cover-up", before: "photos/before-after/cover-up-before.jpg", after: "photos/before-after/cover-up-after.jpg",
      caption: "Brow cover-up: old red pigment covered with soft, natural hair strokes.", book: "cover-up" },
    { tab: "Brows", before: "photos/before-after/brows-before.jpg", after: "photos/before-after/brows-after.jpg",
      caption: "Brow cover-up: faded old work turned into fuller, natural brows.", book: "cover-up" } ],

  // ABOUT
  about: {
    title: "Hi, I'm <em>Fariba.</em>",
    text: [ "I'm a permanent makeup artist with 7 years of experience. I started my career with microblading, completed my full professional training, and I have always worked with mineral pigments." ],
    quote: "Giving you a <em>natural, beautiful look</em> is what makes me happy.",
    values: [
      { t: "Natural results", d: "A natural look matters most to me. My work should enhance your features, never look heavy or overdone." },
      { t: "Always honest with you", d: "I'll always be honest with you, and I'll recommend the technique that truly suits you." },
      { t: "Hygiene comes first", d: "It's the most important part of permanent makeup. Needles are strictly single-use, and tweezers and scissors are sterilised." },
      { t: "Your happiness", d: "Your happiness, and your feedback after every session, mean a lot to me." } ],
    thanks: "Thank you for your trust."
  },

  // The names that scroll in the band under the big photo
  ticker: [ "Lip blush", "Brow cover-up", "Microblading", "Nanoblading", "Powder brows", "Lash line", "Lash lift", "Brow lamination", "Beauty spot" ],

  // TREATMENTS, in the order of the page. size "full" = a large chapter with its photo carousel; "compact" = a small card.
  categories: [ { id: "lips", title: "Lips" }, { id: "brows", title: "Brows" }, { id: "eyes", title: "Eyes" }, { id: "other", title: "Other" } ],
  services: [
    { id: "lip-blush", cat: "lips", size: "full", name: "Lip blush",
      lead: "Fresh, healthy, beautifully coloured lips every day.",
      photos: [ { folder: "lip-blush", count: 7 } ],
      caption: "Lip blush results from my studio",
      facts: [ "Lasts about 1.5 years", "No swelling", "Mineral pigments" ],
      text: [ "Lip blush is a delicate tint for the lips that looks very soft and natural. It's made especially for women who don't enjoy wearing makeup, but want their lips to look fresh, healthy and beautifully coloured every day." ],
      points: [
        { t: "Natural tint", d: "The colour is matched to your skin tone and natural lip colour, so it never looks done." },
        { t: "Lasts about 1.5 years", d: "Mineral pigments for soft, long-lasting colour." },
        { t: "Painless", d: "A calm, comfortable session from start to finish." },
        { t: "No swelling", d: "Your lips keep their natural size and shape." } ],
      price: { amount: "AED 2,100", note: "Mineral pigments" },
      book: { label: "Book lip blush", msg: "Hi Fariba! I want to book lip blush 💋" } },

    { id: "cover-up", cat: "brows", size: "full", name: "Brow cover-up",
      lead: "Free yourself from drawing on your brows for a long time, with fuller brows that look completely natural.",
      photos: [ { folder: "cover-up", count: 7 } ],
      caption: "Real cover-up results from my studio. In each photo: before on top, after below.",
      facts: [ "About 1 hour", "No laser", "Lasts 1 to 1.5 years" ],
      sub: "Old brows turned blue, red or grey?",
      swatches: [ { t: "Blue", c: "#56708c" }, { t: "Red", c: "#a4574c" }, { t: "Grey", c: "#807d78" } ],
      text: [ "Laser removal is a long and difficult process, and many people would rather not go through it.",
              "When old brow work has faded over time, I can cover it with the microblading technique: drawing new hair strokes and choosing the right colour to blend over the old pigment." ],
      points: [
        { t: "No laser, no removal", d: "Your old work is covered with fine, natural hair strokes." },
        { t: "Lasts 1 to 1.5 years", d: "Thanks to mineral pigments, depending on your skin type." },
        { t: "Soft, never dark", d: "Mineral pigments fade gradually after some months, so you won't need removal in the future." },
        { t: "About one hour", d: "for a cover-up session." } ],
      price: { amount: "AED 2,100", note: "Old or discoloured brows · about 1 hour" },
      notice: { title: "Please send a photo before booking", text: "A cover-up isn't possible for everyone, so a clear photo of your brows is needed first. I'll check it personally and tell you what we can do." },
      book: { label: "Send a photo on WhatsApp", dock: "Send a photo for a cover-up", msg: "Hi Fariba! I want to book a brow cover-up. Here is a photo of my brows 📸" } },

    { id: "microblading", cat: "brows", size: "full", name: "Microblading",
      lead: "The most natural way to fuller, defined brows.",
      photos: [ { folder: "microblading", count: 4 } ],
      caption: "My work, photographed in the studio",
      facts: [ "Brow mapping", "Hair-like strokes", "Lasts 1 to 1.5 years" ],
      text: [ "Microblading is a delicate technique that adds fine, hair-like strokes only where your brows need them. Your own hairs stay exactly as they are: I simply fill the sparse areas, so the new strokes blend in and look like your natural brows." ],
      points: [
        { t: "Measured before we begin", d: "Every session starts with precise brow mapping. I measure your brows and face, design the shape with you, and fill the gaps following those measurements." },
        { t: "Only the gaps are filled", d: "Strokes are placed only in the empty areas, in the direction your hair grows, so the result looks completely natural." },
        { t: "Gentle on your skin", d: "Every stroke is made with great precision and care. In most cases, depending on your skin type, there is no bleeding." },
        { t: "Lasts 1 to 1.5 years", d: "Mineral pigments keep the colour true; how long it lasts depends on your skin." } ],
      price: { amount: "AED 1,800" },
      book: { label: "Book microblading", msg: "Hi Fariba! I want to book new microblading ✨" } },

    { id: "nanoblading", cat: "brows", size: "full", name: "Nanoblading",
      lead: "Ultra-fine strokes for soft, natural brows: a gentle first step into permanent brows.",
      photos: [ { folder: "nanoblading", count: 3 } ],
      caption: "Nanoblading results from my studio",
      facts: [ "Ultra-fine needle", "Ideal for first-timers", "No-makeup look" ],
      text: [ "Nanoblading uses a very fine needle to add delicate, hair-like strokes that blend with your own brow hairs, for a soft, natural, no-makeup look." ],
      points: [
        { t: "Ultra-fine needle", d: "Very delicate strokes that blend with your natural hairs." },
        { t: "Fewer strokes", d: "Fewer strokes are added than with microblading, just enough to define your brows." },
        { t: "Very superficial", d: "The work stays close to the surface of the skin, so it lasts a shorter time than microblading." },
        { t: "Ideal for first-timers", d: "Perfect if it's your first time, or if your brows have only a few gaps." } ],
      price: { amount: "AED 1,800" },
      book: { label: "Book nanoblading", msg: "Hi Fariba! I want to book nanoblading 🪶" } },

    { id: "powder-brows", cat: "brows", size: "compact", name: "Powder brows",
      lead: "A soft, shaded finish for fuller, defined brows.",
      photos: [ { folder: "powder-brows", count: 1 } ],
      text: [ "Powder brows give a soft, powdered look, like a light brow makeup, fuller than hair strokes. A good choice for oily skin, very sparse brows, or if you like a defined, filled-in shape." ],
      price: { amount: "AED 2,000" },
      book: { label: "Book powder brows", msg: "Hi Fariba! I want to book powder brows 🤎" } },

    { id: "lamination", cat: "brows", size: "compact", name: "Brow lamination & shaping",
      lead: "Lifted, wider-looking brows, beautifully groomed for about two months.",
      photos: [ { folder: "lamination", count: 2 } ],
      text: [ "Lamination lifts and sets your brow hairs in place, so your brows look wider, fuller and beautifully groomed. Shaping finishes the look with a clean, balanced line." ],
      points: [
        { t: "Lifted, wider-looking brows" },
        { t: "Lasts about 2 months" },
        { t: "Easy to keep", d: "After each wash, while your brows are still damp, comb them into shape and let them dry. They'll set that way." } ],
      price: { amount: "AED 350", note: "Brow shaping AED 100 · Brow tint AED 100" },
      book: { label: "Book brow lamination", msg: "Hi Fariba! I want to book brow lamination 💫" } },

    { id: "lash-line", cat: "eyes", size: "full", name: "Lash line",
      lead: "Fuller-looking lashes and beautifully defined eyes, with no need to draw eyeliner every morning. Upper line, lower line, or both.",
      // three folders: each photo shows the label of its folder
      photos: [ { folder: "lash-line-upper", count: 3, label: "Upper lash line" },
                { folder: "lash-line-lower", count: 1, label: "Lower lash line" },
                { folder: "lash-line-both", count: 1, label: "Upper & lower" } ],
      caption: "Upper and lower lash line, photographed in my studio",
      facts: [ "About 1 hour", "Upper, lower or both", "Up to 1.5 years" ],
      text: [ "Lash line enhancement places fine pigment within your lash line, so it looks completely natural: like fuller lashes, not makeup. I do both lines: the upper lash line is the classic choice for fuller-looking lashes, the lower lash line defines the eye underneath, and together they frame the whole eye." ],
      points: [
        { t: "Upper, lower or both", d: "Each line is AED 1,200. Choose the upper line, the lower line, or the two together." },
        { t: "Safe and gentle", d: "Many people are nervous about it, but it's a safe, gentle procedure. Most of my clients tell me they felt no pain at all." },
        { t: "Fuller lashes, defined eyes", d: "The fine line drawn within your lashes gives your eyes a beautiful shape and makes your lashes look fuller." },
        { t: "About one hour", d: "for a lash line session." },
        { t: "Lasts up to 1.5 years", d: "Mineral pigments fade gradually over time, so there's no need for removal or a yearly top-up." } ],
      price: { amount: "AED 1,200", note: "Per line: upper AED 1,200 · lower AED 1,200" },
      book: { label: "Book lash line", msg: "Hi Fariba! I want to book lash line enhancement (upper / lower / both) 🖤" } },

    { id: "lash-lift", cat: "eyes", size: "compact", name: "Lash lift",
      lead: "Your own lashes, curled and lifted from the root.",
      photos: [ { folder: "lash-lift", count: 2 } ],
      text: [ "A lash lift curls and lifts your own lashes from the root, so they look longer, open up your eyes and really show, without extensions." ],
      price: { amount: "AED 350", note: "Lash lift & lamination" },
      book: { label: "Book lash lift", msg: "Hi Fariba! I want to book lash lift and lamination 🦋" } },

    { id: "beauty-spot", cat: "other", size: "compact", name: "Beauty spot",
      lead: "A small, natural-looking beauty spot.",
      photos: [ { folder: "beauty-spot", count: 1 } ],
      text: [ "A small, natural-looking beauty spot, placed exactly where you'd like it. For everyone who loves the look." ],
      price: { amount: "AED 100" },
      book: { label: "Book a beauty spot", msg: "Hi Fariba! I want to book a beauty spot 🌟" } }
  ],

  // YOUR APPOINTMENT, STEP BY STEP
  process: [
    { t: "Message me", d: "On WhatsApp, tell me which treatment you'd like. For a cover-up, add a photo of your brows." },
    { t: "Choose your time", d: "Monday to Saturday, between 10:00 and 19:00. Free parking at the studio." },
    { t: "Design together", d: "We measure and design the shape together first, so it suits your face." },
    { t: "Your session", d: "Then I take my time, with single-use needles and mineral pigments." },
    { t: "Heal & touch up", d: "I give you an aftercare cream and the steps to follow. Your touch-up is 2 to 3 weeks later." } ],

  // PRICE LIST (each row opens WhatsApp with its message)
  priceList: [
    { group: "Lips", items: [
      { name: "Lip blush", price: "2,100", msg: "Hi Fariba! I want to book lip blush 💋" } ] },
    { group: "Brows", items: [
      { name: "Microblading cover-up", price: "2,100", msg: "Hi Fariba! I want to book a brow cover-up 🪄" },
      { name: "New microblading", price: "1,800", msg: "Hi Fariba! I want to book new microblading ✨" },
      { name: "Nanoblading", price: "1,800", msg: "Hi Fariba! I want to book nanoblading 🪶" },
      { name: "Powder brows", price: "2,000", msg: "Hi Fariba! I want to book powder brows 🤎" },
      { name: "Brow lamination", price: "350", msg: "Hi Fariba! I want to book brow lamination 💫" },
      { name: "Brow shaping", price: "100", msg: "Hi Fariba! I want to book brow shaping ✂️" },
      { name: "Brow tint", price: "100", msg: "Hi Fariba! I want to book brow tint 🎨" } ] },
    { group: "Eyes", items: [
      { name: "Upper lash line enhancement", price: "1,200", msg: "Hi Fariba! I want to book upper lash line enhancement 🖤" },
      { name: "Lower lash line enhancement", price: "1,200", msg: "Hi Fariba! I want to book lower lash line enhancement 🖤" },
      { name: "Lash lift & lamination", price: "350", msg: "Hi Fariba! I want to book lash lift and lamination 🦋" } ] },
    { group: "Other", items: [
      { name: "Beauty spot", price: "100", msg: "Hi Fariba! I want to book a beauty spot 🌟" } ] }
  ],
  priceNote: "All prices in AED.",

  // AFTERCARE (the page keeps the #aftercare link, handy to send to clients after a session)
  aftercare: [
    { title: "Brow aftercare", items: [
      { t: "First 2 days", d: "Don't wash or shower your brows." },
      { t: "For 5 days", d: "Apply the aftercare cream I give you once a day." },
      { t: "For 1 week, please avoid", d: "Sauna, swimming, sun tanning or direct sun, and facial treatments." },
      { t: "After around 2 to 3 weeks", d: "Come back for your touch-up session." } ] },
    { title: "Lip blush aftercare", items: [
      { t: "If you smoke", d: "Avoid smoking for at least 3 hours after the procedure. When you smoke, avoid pressing your lips together, to protect the pigment." },
      { t: "Drinks on the first day", d: "During the first 24 hours, please drink only with a straw." },
      { t: "Hot food and drinks", d: "Avoid them for the first 24 hours." },
      { t: "History of cold sores", d: "Please start taking cold sore medication before the procedure or on the same day." },
      { t: "Aftercare cream", d: "Apply the cream I give you whenever your lips feel dry. Depending on your skin, your lips may become dry or slightly flaky while healing; if they feel very dry, you may also use a colourless lip balm." } ] },
    { title: "Brow lamination aftercare", items: [
      { t: "After each wash", d: "While your brows are still damp, comb them into shape and let them dry, so they set in place." },
      { t: "How long it lasts", d: "About 2 months." } ] },
    { title: "Lash line aftercare", items: [
      { t: "First 2 days", d: "Don't wash or shower your eyes." },
      { t: "Hands off", d: "Please avoid touching or rubbing your eyes." },
      { t: "For 4 days", d: "Avoid mascara and any eye makeup." } ] }
  ],

  // FAQ (the review copy is a-relire/FAQ.txt: change both, or ask Claude to copy your corrections here)
  faq: [
    { q: "How much does it cost?",
      a: "Lip blush and brow cover-up are AED 2,100. New microblading and nanoblading are AED 1,800, powder brows AED 2,000, and lash line AED 1,200 per line. Every price is listed in the <a href=\"#prices\">Prices</a> section." },
    { q: "Does it hurt?",
      a: "Most of my clients tell me they felt little to no pain. I work gently and take my time, so the session stays calm and comfortable from start to finish." },
    { q: "How long does it last?",
      a: "Microblading and brow cover-ups last 1 to 1.5 years, lip blush about 1.5 years, and lash line up to 1.5 years. Nanoblading stays closer to the surface of the skin, so it lasts a little less. It always depends on your skin type." },
    { q: "Do I need a touch-up?",
      a: "Yes, it's part of a perfect result. Come back about 2 to 3 weeks after your session, once your skin has healed, so we can perfect the shape and colour." },
    { q: "Will it look natural?",
      a: "That's what matters most to me. Strokes are added only where your brows need them, in the direction your hair grows, and every colour is matched to your skin tone. Your features are enhanced, never heavy or overdone." },
    { q: "Microblading, nanoblading or powder brows: which one is right for me?",
      a: "Microblading draws fine, hair-like strokes for fuller, natural brows. Nanoblading uses an even finer needle and fewer strokes, perfect for a first time or small gaps. Powder brows give a soft, shaded finish, like light brow makeup, ideal for oily skin or very sparse brows. I'll always tell you honestly which technique suits you." },
    { q: "My old brows turned blue, red or grey. Can you fix them?",
      a: "Very often, yes, and without laser. I cover the old work with new microblading strokes and choose the right colour to blend over the old pigment. A cover-up isn't possible for everyone, so please send me a clear photo of your brows on WhatsApp first. I'll check it personally and tell you what we can do." },
    { q: "Will the colour turn blue or grey over time?",
      a: "I only use mineral pigments. They keep a soft, true colour and fade gradually over the months, so you won't need removal in the future." },
    { q: "Will my lips swell after lip blush?",
      a: "No, your lips keep their natural size and shape. While they heal they may feel dry or slightly flaky; the aftercare cream I give you keeps them comfortable." },
    { q: "I get cold sores. Can I still have lip blush?",
      a: "Yes. Just start your cold sore medication before the procedure or on the same day." },
    { q: "Is it safe and hygienic?",
      a: "Hygiene is the most important part of permanent makeup. My needles are strictly single-use, and tweezers and scissors are sterilised." },
    { q: "How do I book?",
      a: "Send me a message on WhatsApp with the treatment you'd like. I reply to every message personally, and we choose your time together: Monday to Saturday, from 10:00 to 19:00." },
    { q: "Where is your studio? Is there parking?",
      a: "My studio is in Dubai Media City, with free parking." } ],

  // Real client reviews. Empty = the reviews section stays hidden. Format: { name: "Sarah M.", text: "…", source: "Instagram" }
  reviews: []
};
