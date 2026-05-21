export interface FAQItem {
  question: string;
  answer: string;
}

export interface BeforeAfterImage {
  before: string;
  after: string;
  caption: string;
}

export interface Service {
  title: string;
  slug: string;
  category: 'Injectables' | 'Skin Rejuvenation' | 'Body Contouring' | 'Wellness & Therapy';
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  seoTitle: string;
  seoDescription: string;
  benefits: string[];
  faq: FAQItem[];
  beforeAfterImages: BeforeAfterImage[];
  treatmentAreas: string[];
  processSteps: string[];
  whoItIsFor: string[];
  duration: string;
  downtime: string;
  resultsDuration: string;
  costRange: string;
}

export const services: Service[] = [
  {
    title: "Botox Cosmetic",
    slug: "botox",
    category: "Injectables",
    shortDescription: "Smooth fine lines and prevent aging with the gold-standard wrinkle relaxer, administered by top-tier medical specialists.",
    fullDescription: "Botox Cosmetic is an FDA-approved prescription injection that temporarily reduces muscle activity to smooth out moderate-to-severe frown lines, crow's feet, and forehead lines in adults. At Vive, our expert providers utilize high-precision micro-dosing techniques to deliver natural, beautifully refreshed, and highly expressive results that look completely like you—only smoother.",
    heroImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Botox Cosmetic Treatments in Marlton, NJ | Vive Aesthetics",
    seoDescription: "Discover premium Botox Cosmetic treatments at Vive Aesthetics & Wellness in Marlton, NJ. Achieve natural, smooth, age-defying results with South Jersey's top injectors.",
    benefits: [
      "Visibly softens forehead lines, frown lines (11s), and crow's feet",
      "FDA-approved, highly researched, and clinically proven safe",
      "Quick 10-15 minute session fit for active schedules",
      "Zero downtime with results appearing in 3 to 7 days",
      "Prevents the formation of new static wrinkles over time"
    ],
    faq: [
      {
        question: "How long does a Botox treatment take, and when will I see results?",
        answer: "The injection process itself takes only 10 to 15 minutes. Results begin to appear within 3 to 5 days, with full clinical smoothing achieved by day 14."
      },
      {
        question: "Does the Botox injection hurt?",
        answer: "Most patients describe the sensation as a tiny pinch. We utilize ultra-fine, medical-grade cosmetic needles and can apply a topical numbing cream or cooling device to maximize comfort."
      },
      {
        question: "How long do Botox results typically last?",
        answer: "Results generally last between 3 to 4 months. Dynamic muscle activity gradually returns, at which point a maintenance treatment is recommended to preserve your smooth look."
      }
    ],
    beforeAfterImages: [
      {
        before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
        caption: "Smoothing of dynamic forehead lines after 14 days"
      }
    ],
    treatmentAreas: ["Forehead lines", "Glabellar lines (between brows)", "Crow's feet (outer eyes)", "Bunny lines (nose)", "Lip flip", "Masseter muscles (jaw contouring/TMJ)"],
    processSteps: [
      "Detailed facial anatomy assessment and custom dosing plan",
      "Skin sanitization and precise markings of target injection points",
      "Gentle micro-injections using premium ultra-thin needles",
      "Post-treatment cooling application and customized aftercare briefing"
    ],
    whoItIsFor: [
      "Individuals looking to smooth existing dynamic expression lines",
      "Patients seeking preventative anti-aging treatments to avoid static lines",
      "Those wanting a non-surgical facial refresh with absolute zero recovery time"
    ],
    duration: "15 mins",
    downtime: "None (avoid lying down or intense exercise for 4 hours)",
    resultsDuration: "3 - 4 months",
    costRange: "$13 - $16 per unit"
  },
  {
    title: "Dysport Injections",
    slug: "dysport",
    category: "Injectables",
    shortDescription: "Achieve rapid, seamless smoothing of moderate-to-severe frown lines with a fast-acting, highly-spreadable neuromodulator.",
    fullDescription: "Dysport is a highly specialized FDA-approved prescription injection designed to temporarily smooth moderate-to-severe glabellar lines (frown lines between the eyebrows). With a unique formulation that spreads slightly more evenly across larger muscle groups, Dysport delivers a remarkably soft, natural, and highly polished aesthetic that begins showing visible refinement even faster than traditional options.",
    heroImage: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Dysport Wrinkle Treatments in Marlton, NJ | Vive Aesthetics",
    seoDescription: "Achieve smooth, natural-looking skin with fast-acting Dysport injections at Vive Aesthetics & Wellness in Marlton, NJ. Schedule your consult today.",
    benefits: [
      "Starts working rapidly, with visible softening in just 24-48 hours",
      "Spreads naturally for a soft, seamlessly integrated editorial look",
      "Ideal for larger treatment zones such as the forehead and glabellar area",
      "Quick in-office procedure with zero disruption to your daily routine",
      "Preserves natural facial dynamics without a 'frozen' look"
    ],
    faq: [
      {
        question: "What is the difference between Botox and Dysport?",
        answer: "Both are premium neuromodulators that relax muscles. However, Dysport uses a slightly smaller molecular structure, which allows it to diffuse more evenly and show visible smoothing 1-2 days sooner than Botox."
      },
      {
        question: "How long does Dysport last?",
        answer: "Typically, Dysport results last 3 to 4 months, comparable to other high-end neuromodulators, depending on individual metabolism and muscle strength."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Frown lines between brows", "Forehead creases", "Crow's feet"],
    processSteps: [
      "Anatomical evaluation of dynamic facial movement",
      "Skin clearing and target validation",
      "Precision injection of Dysport",
      "Aftercare instruction review"
    ],
    whoItIsFor: [
      "Patients desiring rapid results before a major event",
      "Those who prefer a softer, highly spreadable smoothing effect",
      "Individuals experiencing stubborn moderate-to-severe frown lines"
    ],
    duration: "15 mins",
    downtime: "None",
    resultsDuration: "3 - 4 months",
    costRange: "$4.50 - $5.50 per unit"
  },
  {
    title: "Dermal Fillers",
    slug: "dermal-fillers",
    category: "Injectables",
    shortDescription: "Restore lost volume, sculpt strong contours, and smooth deep creases with advanced Juvéderm and Restylane formulations.",
    fullDescription: "Our premium Dermal Filler collection—featuring world-class brands like Juvéderm, Restylane, and RHA—restores youthful fullness, lifts sagging tissues, and enhances natural bone structure. Formulated with hyaluronic acid (a naturally occurring sugar in the skin that holds moisture), our clinical experts artistically restore structural support to cheeks, jawlines, chin, and nasolabial folds with absolute harmony and balance.",
    heroImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Premium Dermal Fillers Marlton, NJ | Restylane & Juvéderm | Vive",
    seoDescription: "Lift, sculpt, and restore youthful facial volume with custom dermal fillers at Vive Aesthetics & Wellness in Marlton, NJ. Expert artistry for natural beauty.",
    benefits: [
      "Instantly restores volume to hollow cheeks, temples, and under-eyes",
      "Sculpts and defines jawlines, chin profiles, and facial contours",
      "Smooths moderate-to-severe folds, including nasolabial and marionette lines",
      "Hyaluronic acid base naturally hydrates skin from within",
      "Long-lasting results that maintain natural facial movement"
    ],
    faq: [
      {
        question: "Is there any swelling or bruising after dermal fillers?",
        answer: "Mild swelling, redness, and bruising at the injection site are normal and typical. These minor effects generally resolve within 3 to 7 days. We provide comprehensive pre-and-post care guidelines to minimize bruising."
      },
      {
        question: "Are dermal filler results reversible?",
        answer: "Yes, because we use premium hyaluronic acid (HA) fillers, they can be completely and safely dissolved using a specialized enzyme called hyaluronidase if needed."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Cheeks", "Jawline", "Chin", "Nasolabial folds", "Temples", "Smile lines"],
    processSteps: [
      "Comprehensive structural profile assessment and aesthetic mapping",
      "Numbing cream application or nerve block for absolute comfort",
      "Artistic, deep structural placement of hyaluronic acid filler",
      "Sculpting massage and ice application to ensure symmetry and smoothness"
    ],
    whoItIsFor: [
      "Individuals experiencing age-related volume loss or hollow contours",
      "Anyone desiring stronger jawline definition, chin projection, or higher cheekbones",
      "Patients looking for immediate, long-lasting non-surgical rejuvenation"
    ],
    duration: "45 mins",
    downtime: "24-48 hours of mild swelling/bruising",
    resultsDuration: "12 - 24 months (depending on product used)",
    costRange: "$650 - $850 per syringe"
  },
  {
    title: "Lip Fillers",
    slug: "lip-fillers",
    category: "Injectables",
    shortDescription: "Plump, shape, and balance your lips with tailored hyaluronic acid fillers designed for soft, natural volume.",
    fullDescription: "Vive's signature Lip Filler treatments are designed for those seeking natural hydration, definition, symmetry, and volume. Using ultra-smooth hyaluronic acid formulations (such as Restylane Kysse or Juvéderm Volbella), our medical artists construct beautiful proportions and crisp borders while avoiding the 'overfilled' look, keeping your lips soft, pillowy, and beautiful.",
    heroImage: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Natural Lip Fillers in Marlton, NJ | Restylane Kysse | Vive",
    seoDescription: "Get soft, beautiful, and perfectly proportioned lips at Vive Aesthetics in Marlton, NJ. Specializing in natural lip augmentations and correction.",
    benefits: [
      "Adds soft, natural volume and corrects structural asymmetry",
      "Defines the Cupid's bow and border for enhanced lip shape",
      "Smooths fine vertical lip lines (smoker's lines)",
      "Uses specialized flexible formulas that feel soft to the touch",
      "Tailored treatment plans matching your unique facial geometry"
    ],
    faq: [
      {
        question: "Will my lips feel hard or unnatural?",
        answer: "No. We utilize advanced, flexible fillers specifically engineered for dynamic areas like the mouth. Once the initial swelling settles (typically in 3-5 days), your lips will feel incredibly soft and natural."
      },
      {
        question: "How should I prepare to avoid bruising?",
        answer: "We recommend avoiding blood thinners, aspirin, ibuprofen, fish oil, and alcohol for 3-5 days prior to treatment. Arnica supplements can also help reduce bruising."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Lip body", "Vermilion border", "Cupid's bow", "Vertical lip lines"],
    processSteps: [
      "Detailed lip proportion evaluation",
      "Application of medical-grade topical anesthetic for comfort",
      "Precision micro-droplet injection to define and plump",
      "Cool compress application and post-care routine review"
    ],
    whoItIsFor: [
      "Anyone with naturally thin lips or age-related lip thinning",
      "Patients looking to balance asymmetrical lips",
      "Individuals desiring hydrated, smooth, and defined lips"
    ],
    duration: "30 mins",
    downtime: "2 - 3 days of swelling",
    resultsDuration: "6 - 12 months",
    costRange: "$650 - $750 per syringe"
  },
  {
    title: "Morpheus8 RF Microneedling",
    slug: "morpheus8",
    category: "Skin Rejuvenation",
    shortDescription: "Sculpt and tighten skin on the face and body using advanced radiofrequency microneedling that targets deep subdermal layers.",
    fullDescription: "Morpheus8 is a cutting-edge fractional skin treatment that stimulates collagen production in the underlying layers of the dermis. By combining microneedling with advanced radiofrequency (RF) energy, Morpheus8 penetrates up to 4mm deep to remodel fat, tighten collagen fibers, smooth texture, and contour the jawline, neck, and body for a dramatically youthful aesthetic without surgery.",
    heroImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Morpheus8 RF Microneedling in Marlton, NJ | Vive Aesthetics",
    seoDescription: "Remodel, tighten, and sculpt your skin with Morpheus8 at Vive Aesthetics & Wellness in Marlton, NJ. The ultimate non-surgical RF microneedling facelift.",
    benefits: [
      "Remodels deep subdermal fat to contour jawline and double chin",
      "Stimulates massive new collagen production to tighten loose skin",
      "Reduces the appearance of deep acne scars, stretch marks, and pores",
      "Improves overall skin texture, fine lines, and skin laxity",
      "Safe and highly effective on all skin types and tones"
    ],
    faq: [
      {
        question: "Is Morpheus8 painful?",
        answer: "Morpheus8 is a deep treatment, so we apply a powerful, custom-formulated medical-grade numbing cream for 45-60 minutes before the session to ensure you remain comfortable throughout."
      },
      {
        question: "How many sessions are recommended?",
        answer: "While visible improvements can be seen after one session, a series of 3 treatments spaced 4-6 weeks apart is highly recommended for optimal structural remodeling and tightening."
      }
    ],
    beforeAfterImages: [
      {
        before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
        caption: "Jawline contouring and skin tightening after 3 Morpheus8 sessions"
      }
    ],
    treatmentAreas: ["Full face", "Neck & Jawline", "Abdomen", "Thighs & Above knees", "Decolletage"],
    processSteps: [
      "Medical history review and application of heavy numbing cream",
      "Sanitizing skin and calibration of Morpheus8 RF parameters",
      "Precision stamp treatment covering all targeted grid zones",
      "Application of soothing recovery serum and broad-spectrum SPF"
    ],
    whoItIsFor: [
      "Individuals experiencing early signs of jowling or skin laxity",
      "Those with stubborn acne scarring or uneven skin texture",
      "Anyone wanting to contour their face or tighten skin without surgical downtime"
    ],
    duration: "60 mins (plus 60 mins numbing)",
    downtime: "2 - 4 days of redness and mild swelling",
    resultsDuration: "Up to 1 - 2 years (with maintenance)",
    costRange: "$850 - $1,200 per session"
  },
  {
    title: "Microneedling (SkinPen)",
    slug: "microneedling",
    category: "Skin Rejuvenation",
    shortDescription: "Revitalize skin tone and sweep away acne scars with the FDA-approved SkinPen microneedling system.",
    fullDescription: "Microneedling with SkinPen (the world's first FDA-cleared microneedling device) triggers the skin's natural healing process to stimulate collagen and elastin production. By creating thousands of precise, microscopic micro-channels in the dermis, it breaks up old scar tissue, reduces pores, and allows high-potency serums to absorb deeply, leaving your skin plump, radiant, and incredibly smooth.",
    heroImage: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "SkinPen Microneedling Marlton, NJ | Acne Scar Repair | Vive",
    seoDescription: "Smooth acne scars, refine pores, and boost collagen with FDA-approved SkinPen Microneedling at Vive in Marlton, NJ. Natural skin rejuvenation.",
    benefits: [
      "Significantly fades acne scars, hyperpigmentation, and sun spots",
      "Minimizes enlarged pores and refines coarse skin texture",
      "Smooths out surface fine lines and light wrinkles",
      "100% natural rejuvenation—no chemicals, heat, or foreign injectables",
      "Excellent option for sensitive skin and safe for all skin tones"
    ],
    faq: [
      {
        question: "What will my skin look like immediately after microneedling?",
        answer: "Your skin will look and feel like a moderate sunburn—red and slightly tight. This redness typically fades by 50% on day two and resolves completely by day three."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Full face", "Neck", "Chest / Decolletage", "Stretch marks on body"],
    processSteps: [
      "Face cleansing and application of light topical anesthetic",
      "Application of hydrating hyaluronic acid glide serum",
      "Systematic SkinPen microneedling across face/neck",
      "Post-treatment calming barrier cream application"
    ],
    whoItIsFor: [
      "Individuals seeking to smooth post-acne pitting and scars",
      "Patients trying to minimize pore size and improve dull skin tone",
      "Those wanting a natural collagen booster with minimal downtime"
    ],
    duration: "45 mins",
    downtime: "24 - 48 hours of mild redness",
    resultsDuration: "Long-lasting scar reduction and texture improvements",
    costRange: "$350 - $450 per session"
  },
  {
    title: "Hydrafacial MD",
    slug: "hydrafacial",
    category: "Skin Rejuvenation",
    shortDescription: "Experience the ultimate 3-in-1 skin treatment that deeply cleanses, extracts impurities, and hydrates with specialized nourishing serums.",
    fullDescription: "Hydrafacial is a non-invasive, multi-step treatment that combines the benefits of next-level hydradermabrasion, an automated chemical peel, painless extractions, and a special delivery of Antioxidants, Hyaluronic Acid, and Peptides. Using patented vortex-fusion technology, Hydrafacial painlessly sweeps away dead skin cells, clears clogged pores, and infuses customized boosters to leave your skin instantly glowing, hydrated, and completely refreshed.",
    heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Deluxe Hydrafacial Treatments in Marlton, NJ | Vive Spa",
    seoDescription: "Get the signature red-carpet glow with Hydrafacial MD at Vive Aesthetics in Marlton, NJ. Deep pore extraction, intense hydration, and targeted skin boosters.",
    benefits: [
      "Instantly extracts blackheads and clears congested pores without pinching",
      "Deeply hydrates and plumps skin, delivering an immediate radiant glow",
      "Customizable boosters address dark spots, fine lines, or redness",
      "Completely painless, soothing, and relaxing experience",
      "The perfect, zero-downtime glow treatment before any major event"
    ],
    faq: [
      {
        question: "Can I apply makeup after a Hydrafacial?",
        answer: "We recommend letting your skin breathe and absorb the nutrient-rich serums for the rest of the day, but you are completely free to apply makeup the following morning."
      },
      {
        question: "How often should I get a Hydrafacial?",
        answer: "For optimal, long-term skin health and a continuous glow, we recommend one Hydrafacial per month."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Full face", "Lips (Perk)", "Eyes (Perk)", "Neck & Decolletage", "Back (clarifying)"],
    processSteps: [
      "Cleanse & Peel: Gentle exfoliation and active skin resurfacing",
      "Extract & Hydrate: Painless vortex-suction extraction followed by intense hydration",
      "Fuse & Protect: Nourishing serums and targeted boosters infused into the skin"
    ],
    whoItIsFor: [
      "All skin types, including highly sensitive, dry, or oily skin",
      "Anyone experiencing congested pores, blackheads, or dullness",
      "Those wanting an immediate skin refresh with zero recovery period"
    ],
    duration: "45 mins",
    downtime: "None (immediate red-carpet glow)",
    resultsDuration: "5 - 7 days of intense glow & hydration",
    costRange: "$199 - $325 per session"
  },
  {
    title: "Chemical Peels",
    slug: "chemical-peels",
    category: "Skin Rejuvenation",
    shortDescription: "Reveal fresh, flawless skin and clear pigmentation with our collection of medical-grade chemical peels.",
    fullDescription: "Our range of clinical Chemical Peels—ranging from gentle enzyme formulas to deep, transformative chemical solutions like the VI Peel—exfoliates dead surface layers to stimulate cell turnover. This customized treatment lifts stubborn hyperpigmentation, smooths moderate wrinkles, dries active acne, and refines the skin's surface texture for a bright, unified tone.",
    heroImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Medical Chemical Peels Marlton, NJ | VI Peel | Vive Aesthetics",
    seoDescription: "Transform your skin texture and clear stubborn hyperpigmentation with medical-grade Chemical Peels at Vive in Marlton, NJ. Custom peels for all concerns.",
    benefits: [
      "Fades stubborn sun damage, melasma, and dark acne marks",
      "Dries active acne and helps prevent future breakouts",
      "Exfoliates dead cells to reveal a luminous, glowing skin layer",
      "Smooths surface texture and minimizes fine lines",
      "Tailored levels (light, medium, deep) to match your lifestyle and schedule"
    ],
    faq: [
      {
        question: "When will my skin start peeling and for how long?",
        answer: "Peeling typically begins on day 3 and continues for 3 to 5 days. It is critical not to pull, pick, or scratch the peeling skin to avoid scarring."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Face", "Neck & Chest", "Hands", "Back (for acne)"],
    processSteps: [
      "Double skin cleansing and priming with acetone prep",
      "Precise, layered application of active peel solution",
      "Application of soothing barrier repair cream",
      "Detailed post-care kit and home instruction delivery"
    ],
    whoItIsFor: [
      "Patients dealing with hyperpigmentation, sun spots, or melasma",
      "Individuals with active acne or superficial acne scarring",
      "Those wanting to sweep away dull, dry skin layers"
    ],
    duration: "30 mins",
    downtime: "3 - 5 days of active peeling (for medium peels)",
    resultsDuration: "Progressive, long-lasting skin clarifying",
    costRange: "$150 - $350 per session"
  },
  {
    title: "Laser Hair Removal",
    slug: "laser-hair-removal",
    category: "Body Contouring",
    shortDescription: "Ditch the razor and achieve permanent hair reduction with our state-of-the-art, pain-free cooling lasers.",
    fullDescription: "Vive's Laser Hair Removal treatments utilize advanced medical-grade lasers equipped with contact cooling technologies to provide maximum comfort. The laser targets the pigment in the hair follicle, heating it to disable future growth. Safe on all skin tones, our system delivers permanently smooth, hair-free skin across any face or body area.",
    heroImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Laser Hair Removal Marlton, NJ | Permanent Smooth Skin | Vive",
    seoDescription: "Say goodbye to shaving and painful waxing. Get permanent, comfortable Laser Hair Removal at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "Permanently reduces hair growth up to 90% in treated areas",
      "Prevents painful ingrown hairs and razor bumps permanently",
      "Features advanced skin-cooling tips for a virtually pain-free session",
      "Saves hours of shaving and cost of waxing over your lifetime",
      "Safe and highly effective on all skin types and tones"
    ],
    faq: [
      {
        question: "How many laser hair removal sessions do I need?",
        answer: "Hair grows in cycles, so a series of 6 to 8 sessions spaced 4 to 6 weeks apart is required to target all follicles in their active growth phase."
      },
      {
        question: "Can I shave between laser sessions?",
        answer: "Yes, you should shave 12-24 hours before your session and are free to shave between treatments. However, you must avoid waxing, plucking, or threading as the root must remain intact for the laser to target it."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Underarms", "Bikini line & Brazilian", "Full legs & Arms", "Face & Chin", "Back & Chest"],
    processSteps: [
      "Area preparation and setting calibration based on skin type",
      "Eye safety goggle placement",
      "Systematic laser treatment with integrated cooling tip",
      "Application of soothing aloe vera or hydrocortisone lotion"
    ],
    whoItIsFor: [
      "Anyone tired of shaving, waxing, and dealing with painful ingrown hairs",
      "Patients looking for a fast, long-term solution to smooth skin",
      "Active individuals desiring hassle-free, hair-free skin"
    ],
    duration: "15 - 45 mins",
    downtime: "None (mild redness resolves in a few hours)",
    resultsDuration: "Permanent reduction",
    costRange: "$99 - $299 per session (packages available)"
  },
  {
    title: "Body Contouring",
    slug: "body-contouring",
    category: "Body Contouring",
    shortDescription: "Sculpt a leaner, tighter silhouette with non-surgical fat reduction and skin tightening treatments tailored to your body.",
    fullDescription: "Our comprehensive Body Contouring treatments combine clinical fat reduction and skin tightening technologies to sculpt, lift, and smooth stubborn areas. Designed to target pockets of fat resistant to diet and exercise (like the love handles, bra bulge, or lower belly), we construct a personalized plan to redefine your silhouette without surgical scars or recovery.",
    heroImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Non-Surgical Body Contouring Marlton, NJ | Sculpt & Lift | Vive",
    seoDescription: "Reshape your silhouette and tighten stubborn skin. Experience customized non-surgical body contouring at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "Selectively targets and destroys stubborn, exercise-resistant fat cells",
      "Smooths skin laxity, cellulite, and uneven contours",
      "Non-surgical with absolutely zero downtime or compression garments",
      "Creates natural, beautifully contoured silhouette proportions",
      "Highly customized plans targeting your specific problem areas"
    ],
    faq: [
      {
        question: "Is non-surgical body contouring a weight loss solution?",
        answer: "No, body contouring is designed for sculpting and spot-reducing pockets of stubborn fat. It is ideal for patients near their goal weight who want to refine their shape."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Abdomen", "Flanks / Love handles", "Thighs & Buttocks", "Upper arms", "Bra fat"],
    processSteps: [
      "Detailed body composition and target zone analysis",
      "Symmetry mapping and device preparation",
      "Comfortable contouring session targeting deep tissue layers",
      "Hydration protocol and post-care guideline review"
    ],
    whoItIsFor: [
      "Individuals near their target weight with pockets of stubborn fat",
      "Patients seeking to smooth skin and reduce mild skin laxity on the body",
      "Anyone wanting non-invasive body sculpting instead of liposuction"
    ],
    duration: "45 - 60 mins",
    downtime: "None",
    resultsDuration: "Long-lasting fat reduction and skin toning",
    costRange: "Custom quotes based on treatment plan"
  },
  {
    title: "Emsculpt Neo",
    slug: "emsculpt-neo",
    category: "Body Contouring",
    shortDescription: "Build muscle and burn fat simultaneously with the revolutionary high-intensity electromagnetic body sculpting therapy.",
    fullDescription: "Emsculpt Neo is the first and only non-invasive body shaping procedure that provides simultaneous fat elimination and muscle building in a single 30-minute session. By emitting synchronized Radiofrequency (RF) and High-Intensity Focused Electromagnetic (HIFEM+) energies, it heats fat cells to destroy them while triggering thousands of supramaximal muscle contractions, resulting in more muscle and less fat.",
    heroImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Emsculpt Neo in Marlton, NJ | Build Muscle, Burn Fat | Vive",
    seoDescription: "Build up to 25% more muscle and burn 30% more fat. Experience revolutionary Emsculpt Neo body sculpting at Vive in Marlton, NJ.",
    benefits: [
      "Builds up to 25% more muscle and strength in the target area",
      "Burns up to 30% of subcutaneous fat through active RF heating",
      "Equivalent to performing 20,000 manual crunches or squats in 30 minutes",
      "Completely non-invasive with no pain, sweat, or downtime",
      "FDA-approved for abdomen, buttocks, arms, calves, and thighs"
    ],
    faq: [
      {
        question: "What does an Emsculpt Neo session feel like?",
        answer: "It feels like an intense muscle workout coupled with a warm heating sensation, similar to a hot stone massage. While intense, the procedure is not painful, and you can lay down and relax."
      },
      {
        question: "How many Emsculpt Neo sessions are needed?",
        answer: "A standard protocol consists of 4 sessions scheduled once a week for 4 consecutive weeks."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Abdomen (for core strength & flat stomach)", "Buttocks (non-surgical lift)", "Arms (biceps & triceps definition)", "Calves & Thighs"],
    processSteps: [
      "Applicator placement on the target muscle group",
      "Gradual ramp-up of HIFEM+ contractions and RF heat levels",
      "30-minute active treatment session",
      "Immediate return to normal activities (mild muscle soreness may follow)"
    ],
    whoItIsFor: [
      "Fitness enthusiasts looking to define muscles and break plateaus",
      "Post-pregnancy moms looking to rebuild abdominal core strength (diastasis recti)",
      "Anyone desiring visible muscle tone and fat reduction without hours in the gym"
    ],
    duration: "30 mins",
    downtime: "None (feels like a workout the next day)",
    resultsDuration: "Long-lasting muscle tone and permanent fat reduction",
    costRange: "$750 - $1,000 per session"
  },
  {
    title: "CoolSculpting Elite",
    slug: "coolsculpting",
    category: "Body Contouring",
    shortDescription: "Freeze away stubborn fat cells permanently with the advanced FDA-approved CoolSculpting Elite cryolipolysis technology.",
    fullDescription: "CoolSculpting Elite is the next generation of non-surgical fat freezing, designed to safely target and eliminate stubborn fat cells. The system utilizes advanced cooling applicators that freeze fat cells beneath the skin without damaging surrounding tissue. Once frozen, the fat cells crystallize, die, and are naturally eliminated by your body's lymphatic system over 1 to 3 months, leaving you with a beautifully sculpted figure.",
    heroImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "CoolSculpting Elite in Marlton, NJ | Fat Freezing | Vive Spa",
    seoDescription: "Freeze away stubborn fat permanently. Experience advanced CoolSculpting Elite treatments at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "Permanently eliminates up to 20-25% of treated fat cells",
      "Elite dual-applicators allow us to treat two areas at once, saving time",
      "FDA-cleared to treat 9 distinct body zones",
      "Completely non-surgical—no needles, anesthesia, or recovery time",
      "Natural-looking, gradual fat reduction that lasts"
    ],
    faq: [
      {
        question: "Where does the frozen fat go?",
        answer: "Once the fat cells are frozen and die, your body's immune system naturally processes them and flushes them out through your lymphatic system over the course of 4 to 12 weeks. The fat cells are gone permanently."
      },
      {
        question: "Is CoolSculpting painful?",
        answer: "You will feel intense cold and mild pulling for the first 5-10 minutes of the session. The area then numbs, and you can read, watch a movie, or nap during the remainder of the session."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Abdomen", "Flanks / Love handles", "Under the chin (double chin)", "Underneath the buttocks (banana roll)", "Thighs & Bra fat"],
    processSteps: [
      "Target area marking and placement of protective gel pad",
      "Elite applicator vacuum placement and active cooling activation",
      "Treatment session (approx. 35-45 minutes per area)",
      "Essential 2-minute post-treatment massage to break up frozen fat cells"
    ],
    whoItIsFor: [
      "Individuals with localized pockets of stubborn fat that resist diet/exercise",
      "Those who want a permanent, non-surgical alternative to liposuction",
      "Patients looking to contour specific areas of their body"
    ],
    duration: "45 mins per cycle",
    downtime: "None (mild tenderness/numbness for 1-2 weeks)",
    resultsDuration: "Permanent fat cell destruction",
    costRange: "$600 - $800 per cycle"
  },
  {
    title: "Medical Weight Loss",
    slug: "medical-weight-loss",
    category: "Wellness & Therapy",
    shortDescription: "Achieve lasting, healthy weight loss with a comprehensive, medically-supervised program custom-designed for your body.",
    fullDescription: "Our signature Medical Weight Loss program combines expert medical supervision, custom nutrition guidelines, and advanced metabolic evaluations. Designed to treat the root causes of weight gain, this fully comprehensive clinical program helps you shed excess weight safely, increase daily energy, and establish lasting lifestyle habits for lifelong health.",
    heroImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Medically Supervised Weight Loss in Marlton, NJ | Vive Clinic",
    seoDescription: "Lose weight safely and keep it off. Explore customized, medically supervised weight loss programs at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "Medically-supervised program ensuring absolute safety and monitoring",
      "Comprehensive blood panel, metabolic analysis, and health reviews",
      "Customized nutritional planning and lifestyle coaching",
      "Improves key health metrics including blood pressure, cholesterol, and energy",
      "Addresses hormonal imbalances and underlying metabolic obstacles"
    ],
    faq: [
      {
        question: "What is included in the medical weight loss program?",
        answer: "The program includes an initial comprehensive medical consultation, full lab work, body composition analysis, personalized dietary plans, weekly or bi-weekly check-ins, and medical support/prescription therapies if qualified."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Full body health", "Metabolic function", "Lifestyle habits"],
    processSteps: [
      "Comprehensive initial medical history and blood panel analysis",
      "Body composition scan and custom goal setting",
      "Personalized plan design (nutrition, tracking, and prescription support if eligible)",
      "Frequent follow-ups to track progress, adjust protocols, and maintain accountability"
    ],
    whoItIsFor: [
      "Individuals struggling with weight loss despite dieting and exercise",
      "Patients dealing with slow metabolism, insulin resistance, or hormone imbalances",
      "Anyone seeking professional medical structure and absolute accountability"
    ],
    duration: "Ongoing monthly program",
    downtime: "None",
    resultsDuration: "Sustainable long-term weight management",
    costRange: "Tailored monthly program pricing"
  },
  {
    title: "Semaglutide Therapy",
    slug: "semaglutide",
    category: "Wellness & Therapy",
    shortDescription: "Curb cravings and jumpstart your weight loss journey with revolutionary, once-weekly GLP-1 Semaglutide injections.",
    fullDescription: "Semaglutide is a highly effective, FDA-approved once-weekly injection that mimics the natural GLP-1 hormone. It slows stomach emptying and acts on the brain's satiety centers to make you feel fuller faster and curb intense food cravings. Combined with expert medical supervision, Semaglutide acts as a powerful catalyst for significant and sustainable weight loss.",
    heroImage: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Semaglutide Weight Loss Injections in Marlton, NJ | Vive",
    seoDescription: "Curb cravings and lose weight sustainably. Learn about weekly Semaglutide GLP-1 injections at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "Significantly reduces appetite, portion sizes, and food noise/cravings",
      "Clinical studies show patients lose an average of 15% of their body weight",
      "Simple, once-weekly self-administered or in-office injection",
      "Improves blood sugar regulation and metabolic health markers",
      "Full medical supervision with tailored dose adjustments for safety"
    ],
    faq: [
      {
        question: "What are the common side effects of Semaglutide?",
        answer: "The most common side effects are mild nausea, bloating, indigestion, or constipation. These effects typically subside within a few weeks as your body adjusts, and we start you on a low dose to minimize them."
      },
      {
        question: "How long do I need to take Semaglutide?",
        answer: "Duration varies based on your individual weight loss goals. Many patients stay on the therapy for 6 to 12 months, followed by a transition plan to maintain their weight."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Metabolic weight loss", "Appetite suppression"],
    processSteps: [
      "Required initial medical evaluation, lab work, and screening",
      "Hands-on injection training (or schedule quick in-office weekly injections)",
      "Weekly dosing monitoring and gradual escalation to target therapeutic levels",
      "Continuous lifestyle support and metabolic coaching"
    ],
    whoItIsFor: [
      "Adults with a BMI of 30+ (or 27+ with weight-related health conditions)",
      "Individuals seeking medical assistance to curb intense food cravings and appetite",
      "Those committed to incorporating healthy lifestyle changes alongside medical support"
    ],
    duration: "Weekly quick visits (or home delivery)",
    downtime: "None",
    resultsDuration: "Lasting weight management when paired with habit shifts",
    costRange: "$350 - $499 per month (including clinical support & medication)"
  },
  {
    title: "Hormone Replacement Therapy (BHRT)",
    slug: "hormone-therapy",
    category: "Wellness & Therapy",
    shortDescription: "Restore vitality, energy, and mental clarity with personalized Bioidentical Hormone Replacement Therapy (BHRT).",
    fullDescription: "Bioidentical Hormone Replacement Therapy (BHRT) is a natural way to restore optimal hormone balance as we age. Using hormones that are structurally identical to those produced by the human body, we address deficiencies in estrogen, progesterone, and testosterone to alleviate fatigue, brain fog, night sweats, muscle loss, and low libido, helping you regain your youthful energy and wellness.",
    heroImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Bioidentical Hormone Therapy Marlton, NJ | BHRT | Vive",
    seoDescription: "Relieve fatigue, brain fog, and low libido. Experience customized Bioidentical Hormone Replacement Therapy (BHRT) in Marlton, NJ.",
    benefits: [
      "Restores baseline daily energy levels and eliminates afternoon fatigue",
      "Clears brain fog, sharpens focus, and stabilizes mood swings",
      "Relieves hot flashes, night sweats, and sleep issues",
      "Supports healthy metabolism, lean muscle mass, and bone density",
      "Improves mental wellness, drive, and overall vitality"
    ],
    faq: [
      {
        question: "What makes BHRT different from synthetic hormone therapy?",
        answer: "Bioidentical hormones are derived from plant sources and chemically engineered to exactly match the molecular structure of the hormones naturally made by your own body, making them easier to metabolize with fewer side effects."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Hormonal balance", "Overall systemic health", "Energy & Vitality"],
    processSteps: [
      "Comprehensive hormonal and metabolic blood analysis",
      "In-depth discussion of symptoms and lifestyle assessment",
      "Custom BHRT compound formulation (pellets, creams, or capsules)",
      "Routine blood work monitoring to maintain optimal hormonal ranges"
    ],
    whoItIsFor: [
      "Men and women experiencing symptoms of menopause, andropause, or aging",
      "Anyone dealing with unexplained chronic fatigue, sleep loss, or cognitive fog",
      "Patients looking to optimize their metabolic vitality and longevity"
    ],
    duration: "Initial 45-min consult (ongoing follow-ups)",
    downtime: "None (pellet insertion requires 3 days of no heavy lifting)",
    resultsDuration: "Continuous improvement with maintained therapy",
    costRange: "Customized compound pricing"
  },
  {
    title: "Hair Restoration (PRP/PRF)",
    slug: "hair-restoration",
    category: "Wellness & Therapy",
    shortDescription: "Stimulate natural hair regrowth and reverse thinning using your body's own growth factors with PRP/PRF scalp therapy.",
    fullDescription: "Our advanced Hair Restoration therapy utilizes Platelet-Rich Plasma (PRP) or Platelet-Rich Fibrin (PRF) drawn from your own blood to stimulate dormant hair follicles. By injecting these super-concentrated growth factors directly into the scalp, we increase blood supply to the hair follicle, stimulate active hair shaft thickening, and kickstart natural regrowth for a fuller, thicker head of hair.",
    heroImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "PRP Hair Restoration in Marlton, NJ | Thinning Hair Repair | Vive",
    seoDescription: "Reverse hair thinning naturally. Learn about PRP/PRF Hair Restoration injections at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "Triggers natural, healthy hair regrowth in thinning scalp areas",
      "Thickens the diameter of existing hair shafts for immediate fullness",
      "100% natural treatment using your own blood's platelet growth factors",
      "Non-surgical with zero recovery period or scars",
      "Excellent treatment for male and female pattern baldness (androgenetic alopecia)"
    ],
    faq: [
      {
        question: "How many PRP scalp treatments are needed?",
        answer: "A standard protocol consists of 3 to 4 initial sessions spaced 4 weeks apart, followed by single maintenance treatments every 6 to 12 months to sustain hair density."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Scalp (hairline, crown, thinning areas)"],
    processSteps: [
      "Simple, standard blood draw from the arm",
      "Centrifuging the blood sample to isolate concentrated platelets (PRP/PRF)",
      "Numbing the scalp using cooling devices and topical agents",
      "Precise micro-injections of growth factors into targeted thinning zones"
    ],
    whoItIsFor: [
      "Men and women experiencing early-stage hair thinning or a receding hairline",
      "Patients dealing with androgenetic alopecia (pattern baldness)",
      "Anyone wanting a natural hair restoration option without transplant surgery"
    ],
    duration: "45 mins",
    downtime: "None (avoid washing hair until the following day)",
    resultsDuration: "Long-lasting regrowth (requires annual maintenance)",
    costRange: "$600 - $800 per session"
  },
  {
    title: "Kybella Fat Reduction",
    slug: "kybella",
    category: "Injectables",
    shortDescription: "Permanently dissolve submental fullness (double chin) with Kybella, the only FDA-approved injectable for chin fat.",
    fullDescription: "Kybella is the first and only FDA-approved injectable treatment that destroys fat cells under the chin (submental fat). Formulated with deoxycholic acid (a naturally occurring molecule that helps break down fat in the diet), Kybella injections permanently destroy the localized fat cells. Once destroyed, these cells can no longer store or accumulate fat, leaving you with a sleek, contoured profile.",
    heroImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Kybella Double Chin Treatment Marlton, NJ | Vive Aesthetics",
    seoDescription: "Permanently dissolve your double chin. Experience FDA-approved Kybella injectables at Vive Aesthetics & Wellness in Marlton, NJ.",
    benefits: [
      "FDA-approved to permanently destroy chin fat cells",
      "Sculpts a sharper, more defined jawline and side profile",
      "Completely non-surgical—no incisions, scars, or liposuction",
      "Results are permanent once your aesthetic goals are reached",
      "Quick 20-minute in-office treatment session"
    ],
    faq: [
      {
        question: "How long does Kybella swelling last?",
        answer: "Kybella causes moderate-to-significant swelling under the chin, which is a sign that the medication is actively destroying the fat cells. This swelling peaks within 48 hours and gradually resolves over 1 to 2 weeks."
      },
      {
        question: "How many Kybella treatments will I need?",
        answer: "Most patients require a series of 2 to 4 treatments spaced at least 6 weeks apart to achieve their desired jawline contour."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Submental area (under the chin)"],
    processSteps: [
      "Detailed anatomy evaluation and custom grid marking under the chin",
      "Application of ice packs and topical numbing for comfort",
      "Series of precise micro-injections across the customized grid",
      "Ice application to minimize immediate post-injection swelling"
    ],
    whoItIsFor: [
      "Individuals unhappy with stubborn submental fat (double chin) that doesn't disappear with diet",
      "Patients seeking a non-surgical alternative to liposuction",
      "Anyone desiring a sharper, more defined jawline contour"
    ],
    duration: "30 mins",
    downtime: "3 - 7 days of visible swelling",
    resultsDuration: "Permanent fat destruction",
    costRange: "$600 - $1,200 per session"
  },
  {
    title: "Broadband Light (BBL) Therapy",
    slug: "broadband-light",
    category: "Skin Rejuvenation",
    shortDescription: "Clear sun spots, redness, and active acne with the world's most powerful IPL technology for youthful, luminous skin.",
    fullDescription: "Broadband Light (BBL) is the gold standard in photorejuvenation. Using advanced intense pulsed light technology, BBL targets pigment, sun spots, broken capillaries, and redness deep in the skin. The treatment stimulates new collagen and effectively turns back the clock on cellular aging, leaving your skin brighter, clearer, and structurally more youthful.",
    heroImage: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "BBL Hero Photofacial in Marlton, NJ | Clear Skin | Vive",
    seoDescription: "Erase sun damage, age spots, and rosacea. Experience state-of-the-art Broadband Light (BBL) therapy at Vive Aesthetics in Marlton, NJ.",
    benefits: [
      "Erases stubborn sun spots, age spots, and freckles from face & body",
      "Significantly reduces facial redness, broken capillaries, and rosacea",
      "Stimulates genetic skin renewal for a smoother, firmer look",
      "Features advanced cooling technology for a comfortable treatment",
      "Minimal to zero downtime—makeup can be applied immediately"
    ],
    faq: [
      {
        question: "What will my sun spots look like after BBL?",
        answer: "Directly after treatment, your sun spots will darken (looking like coffee grounds). Over the next 5 to 7 days, they will naturally flake off, revealing beautifully clear skin underneath."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Face", "Neck & Chest", "Hands", "Shoulders & Back"],
    processSteps: [
      "Thorough skin cleaning and protective eyewear placement",
      "Application of clear cooling gel to the skin",
      "Precise pulses of light delivered across the treatment zones",
      "Post-treatment cooling and application of soothing moisturizer and sunscreen"
    ],
    whoItIsFor: [
      "Anyone with visible sun damage, age spots, or uneven skin tone",
      "Patients dealing with persistent redness, flushing, or rosacea",
      "Individuals looking to maintain clear, youthful skin with a fast light facial"
    ],
    duration: "30 mins",
    downtime: "None (sun spots darken and flake off in 5-7 days)",
    resultsDuration: "Long-lasting clarity (requires seasonal maintenance)",
    costRange: "$350 - $450 per session"
  },
  {
    title: "Signature Facials",
    slug: "facials",
    category: "Skin Rejuvenation",
    shortDescription: "Treat your skin to an elegant, clinical-grade facial custom-tailored to cleanse, hydrate, and refresh your complexion.",
    fullDescription: "Our Signature Clinical Facials are deeply customized experiences designed by our expert medical aestheticians. Blending medical-grade ingredients with relaxing, high-end spa techniques, each facial is tailored to address your specific skin concerns—such as dehydration, active acne, sensitivity, or aging—leaving you deeply relaxed and glowing.",
    heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Custom Signature Facials Marlton, NJ | Vive Aesthetics",
    seoDescription: "Indulge in a premium, customized clinical facial at Vive Aesthetics & Wellness in Marlton, NJ. Relax, hydrate, and brighten your skin.",
    benefits: [
      "Deeply cleanses, exfoliates, and removes stubborn skin impurities",
      "Restores intense, long-lasting hydration and plumps the skin barrier",
      "Custom-tailored masks and serums match your exact skin condition",
      "Promotes lymphatic drainage and relaxes tense facial muscles",
      "A soothing, luxurious experience with immediate visible glow"
    ],
    faq: [
      {
        question: "Can I get a facial if I have active acne?",
        answer: "Yes! In fact, we can customize a clarifying facial specifically for acne, utilizing gentle extractions, calming ingredients, and high-frequency light to kill acne bacteria."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Face", "Neck & Decolletage"],
    processSteps: [
      "Double clinical cleanse and comprehensive skin analysis",
      "Gentle steam exfoliation and customized extraction if needed",
      "Soothing facial massage and custom recovery mask",
      "Infusion of tailored medical-grade serums, moisturizer, and SPF"
    ],
    whoItIsFor: [
      "Anyone looking to restore skin hydration and clarity",
      "Individuals wanting professional skin care analysis and product advice",
      "Those looking to unwind and relax with an elegant spa treatment"
    ],
    duration: "60 mins",
    downtime: "None (immediate relaxation and glow)",
    resultsDuration: "5 - 7 days of soft, hydrated skin",
    costRange: "$125 - $175 per session"
  },
  {
    title: "Dermaplaning",
    slug: "dermaplaning",
    category: "Skin Rejuvenation",
    shortDescription: "Exfoliate dead surface skin and sweep away fine peach fuzz for an incredibly smooth texture and flawless makeup canvas.",
    fullDescription: "Dermaplaning is a safe, highly effective physical exfoliation treatment. Using a sterile, medical-grade surgical blade, our expert aestheticians gently scrape the surface of the skin at a precise 45-degree angle. This removes the outer layer of dead skin cells along with fine vellus hair ('peach fuzz'), revealing an instantly smooth, bright, and glowing complexion.",
    heroImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    seoTitle: "Dermaplaning Treatments in Marlton, NJ | Flawless Skin | Vive",
    seoDescription: "Exfoliate dead skin cells and remove fine peach fuzz. Get silky, flawless skin with Dermaplaning at Vive in Marlton, NJ.",
    benefits: [
      "Instantly sweeps away weeks of dead skin cells and vellus hair",
      "Allows skincare products to absorb significantly deeper and faster",
      "Creates an incredibly smooth, flawless canvas for makeup application",
      "Brightens the skin instantly, giving a beautiful glowing reflection",
      "100% safe, non-invasive, and completely pain-free"
    ],
    faq: [
      {
        question: "Will my peach fuzz grow back thicker or darker?",
        answer: "No. This is a common myth. Vellus hair (peach fuzz) is physiologically different from terminal hair. It will grow back with the exact same soft texture and light color as before."
      }
    ],
    beforeAfterImages: [],
    treatmentAreas: ["Full face"],
    processSteps: [
      "Cleansing and degreasing of the skin",
      "Delicate dermaplaning exfoliation using a sterile surgical scalpel",
      "Infusion of deeply hydrating hyaluronic acid serum",
      "Application of protective nourishing moisturizer and SPF"
    ],
    whoItIsFor: [
      "Anyone desiring a super-smooth texture and bright skin tone",
      "Patients preparing for a wedding or event for flawless makeup",
      "Those who cannot receive chemical peels due to sensitive skin or pregnancy"
    ],
    duration: "30 mins",
    downtime: "None",
    resultsDuration: "3 - 4 weeks (matches natural skin cell cycle)",
    costRange: "$95 - $125 (or add-on for $50)"
  }
];
