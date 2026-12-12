/* ==========================================================================
   Chironjit Das Swassa — Portfolio Data (js/data.js)
   No fetch() required; edit this file directly to update your portfolio.

   HOW TO ADD WORK (Reference line format):
   "Title | Category | Tools | Year | link"

   NOTE: All 6 items in each section below are SAMPLE placeholders.
   Replace "https://drive.google.com/ REPLACE ME" with your real Google Drive
   file link (for "Quick preview" + "Watch on Google Drive") or folder link.
   ========================================================================== */

window.PORTFOLIO = {
  profile: {
    name: "Chironjit Das Swassa",
    initials: "CDS",
    location: "Dhaka, Bangladesh",
    title: "Video Editor | Motion Graphics | Graphic Design | 3D",
    pitch: "I cut footage into stories that keep people watching.",
    bio: "I'm Chironjit Das Swassa, a video editor and Multimedia and Creative Technology student at Daffodil International University, Dhaka. I specialize in Premiere Pro and After Effects, turning raw footage into clean, well-paced stories with motion, sound, and color that hold attention. Alongside editing, I design graphics and build 3D work with Photoshop, Illustrator, 3ds Max, and Maya.",
    portrait: "images/profile/portrait-placeholder.svg",
    cvPath: "docs/chironjit-das-swassa-cv.txt",
    availability: "Available for freelance video editing, motion graphics, and remote collaborations."
  },

  social: {
    email: "chrnjtds23@gmail.com",
    phoneDisplay: "01751924229",
    phoneTel: "tel:+8801751924229",
    whatsapp: "https://wa.me/8801751924229",
    instagramHandle: "puredesign23",
    instagramUrl: "https://www.instagram.com/puredesign23/"
  },

  /* SAMPLE Showreel — replace driveLink with your real Google Drive file link */
  showreel: {
    id: "showreel-2026",
    title: "2026 Video Editing & Motion Showreel",
    category: "Showreel",
    tools: "Premiere Pro, After Effects",
    year: "2026",
    description: "A fast-paced montage of commercial cuts, narrative edits, kinetic typography, and sound design.",
    thumbnail: "images/video/showreel-cover.svg",
    driveLink: "https://drive.google.com/ REPLACE ME"
  },

  /* ------------------------------------------------------------------------
     VIDEO EDITING — 6 SAMPLE ITEMS (first 3 featured)
     Format: "Title | Category | Tools | Year | link"
     ------------------------------------------------------------------------ */
  videos: [
    // SAMPLE: "Urban Rhythm — Brand Commercial | Commercial | Premiere Pro, After Effects | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "vid-01",
      title: "Urban Rhythm — Brand Commercial",
      category: "Commercial",
      tools: "Premiere Pro, After Effects",
      year: "2026",
      description: "High-energy 45-second commercial edit built around percussive match cuts, custom speed ramps, and clean color grading.",
      thumbnail: "images/video/video-01.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: true
    },
    // SAMPLE: "Voices of Dhaka — Mini Documentary | Documentary | Premiere Pro, Audition | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "vid-02",
      title: "Voices of Dhaka — Mini Documentary",
      category: "Documentary",
      tools: "Premiere Pro, After Effects",
      year: "2026",
      description: "Three-minute street documentary weaving interview dialogue, layered ambient sound design, and measured narrative pacing.",
      thumbnail: "images/video/video-02.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: true
    },
    // SAMPLE: "Creator Deep Dive — YouTube Essay | YouTube | Premiere Pro, After Effects | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "vid-03",
      title: "Creator Deep Dive — YouTube Essay",
      category: "YouTube",
      tools: "Premiere Pro, After Effects",
      year: "2025",
      description: "Retention-focused long-form edit featuring chapter cards, visual callouts, and tight J/L cuts to maintain viewer flow.",
      thumbnail: "images/video/video-03.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: true
    },
    // SAMPLE: "Midnight Pulse — Music Video Cut | Music Video | Premiere Pro | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "vid-04",
      title: "Midnight Pulse — Music Video Cut",
      category: "Music Video",
      tools: "Premiere Pro",
      year: "2025",
      description: "Beat-synced multi-camera music video edit with rhythmic transitions and atmospheric night color look.",
      thumbnail: "images/video/video-04.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: false
    },
    // SAMPLE: "Tech Summit — Event Aftermovie | Event | Premiere Pro, After Effects | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "vid-05",
      title: "Tech Summit — Event Aftermovie",
      category: "Event",
      tools: "Premiere Pro, After Effects",
      year: "2025",
      description: "Two-day campus tech festival recap condensing keynote moments, crowd energy, and speaker highlights into 90 seconds.",
      thumbnail: "images/video/video-05.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: false
    },
    // SAMPLE: "Vertical Hook Pack — Short-Form Reels | Short-Form | Premiere Pro, After Effects | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "vid-06",
      title: "Vertical Hook Pack — Short-Form Reels",
      category: "Short-Form",
      tools: "Premiere Pro, After Effects",
      year: "2026",
      description: "Series of punchy 9:16 social reels engineered for the first 3-second hook with dynamic captions and sound risers.",
      thumbnail: "images/video/video-06.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: false
    }
  ],

  /* ------------------------------------------------------------------------
     MOTION GRAPHICS — 6 SAMPLE ITEMS (first 3 featured)
     Format: "Title | Category | Tools | Year | link"
     ------------------------------------------------------------------------ */
  motion: [
    // SAMPLE: "Kinetic Launch — Product Promo | Kinetic Type | After Effects, Illustrator | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "mot-01",
      title: "Kinetic Launch — Product Promo",
      category: "Kinetic Type",
      tools: "After Effects, Illustrator",
      year: "2026",
      description: "Crisp typographic launch spot driven by custom speed-graph easing, snappy masks, and rhythmic sound effects.",
      thumbnail: "images/motion/motion-01.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: true
    },
    // SAMPLE: "Studio Identity — Logo Reveal Suite | Logo Animation | After Effects | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "mot-02",
      title: "Studio Identity — Logo Reveal Suite",
      category: "Logo Animation",
      tools: "After Effects, Illustrator",
      year: "2026",
      description: "Minimal geometric logo stings designed for YouTube intros, broadcast bumpers, and brand reels.",
      thumbnail: "images/motion/motion-02.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: true
    },
    // SAMPLE: "App Walkthrough — UI Motion Explainer | Explainer | After Effects, Photoshop | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "mot-03",
      title: "App Walkthrough — UI Motion Explainer",
      category: "Explainer",
      tools: "After Effects, Illustrator",
      year: "2025",
      description: "60-second animated software walkthrough translating complex mobile screens into clear, smooth micro-interactions.",
      thumbnail: "images/motion/motion-03.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: true
    },
    // SAMPLE: "Broadcast Lower-Thirds Pack | Broadcast | After Effects, Premiere Pro | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "mot-04",
      title: "Broadcast Lower-Thirds Pack",
      category: "Broadcast",
      tools: "After Effects, Premiere Pro",
      year: "2025",
      description: "Modular MOGRT graphics package built for interviews, podcasts, and documentary title cards.",
      thumbnail: "images/motion/motion-04.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: false
    },
    // SAMPLE: "Title Sequence — Short Film Opener | Title Sequence | After Effects, Photoshop | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "mot-05",
      title: "Title Sequence — Short Film Opener",
      category: "Title Sequence",
      tools: "After Effects, Photoshop",
      year: "2025",
      description: "Atmospheric opening credits combining textured plates, subtle camera drift, and minimalist typography.",
      thumbnail: "images/motion/motion-05.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: false
    },
    // SAMPLE: "Social Loop — Event Countdown Teaser | Social Motion | After Effects | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "mot-06",
      title: "Social Loop — Event Countdown Teaser",
      category: "Social Motion",
      tools: "After Effects",
      year: "2026",
      description: "Seamless 10-second motion loop created for Instagram story promos and stage display backdrops.",
      thumbnail: "images/motion/motion-06.svg",
      driveLink: "https://drive.google.com/ REPLACE ME",
      featured: false
    }
  ],

  /* ------------------------------------------------------------------------
     GRAPHIC DESIGN — 6 SAMPLE ITEMS (uses `image`, optional `driveLink`)
     Format: "Title | Category | Tools | Year | link"
     ------------------------------------------------------------------------ */
  graphics: [
    // SAMPLE: "Soundwave Fest — Event Poster | Poster | Photoshop, Illustrator | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "gfx-01",
      title: "Soundwave Fest — Event Poster",
      category: "Poster",
      tools: "Photoshop, Illustrator",
      year: "2026",
      description: "High-contrast concert poster built on a strict modular grid with custom vector wave forms.",
      image: "images/graphics/graphic-01.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "High-CTR YouTube Thumbnail Series | Thumbnails | Photoshop | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "gfx-02",
      title: "High-CTR YouTube Thumbnail Series",
      category: "Thumbnails",
      tools: "Photoshop",
      year: "2026",
      description: "Clean, expressive thumbnail compositions designed for instant readability at small mobile sizes.",
      image: "images/graphics/graphic-02.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Monochrome Brand Kit — Identity System | Branding | Illustrator | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "gfx-03",
      title: "Monochrome Brand Kit — Identity System",
      category: "Branding",
      tools: "Illustrator, Photoshop",
      year: "2025",
      description: "Logo mark, typography rules, and social templates for a Dhaka independent creative studio.",
      image: "images/graphics/graphic-03.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Editorial Social Carousel Set | Social Media | Illustrator, Photoshop | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "gfx-04",
      title: "Editorial Social Carousel Set",
      category: "Social Media",
      tools: "Illustrator, Photoshop",
      year: "2025",
      description: "Cohesive multi-slide Instagram visual storytelling templates focused on crisp hierarchy.",
      image: "images/graphics/graphic-04.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Indie Short Film Key Art | Poster | Photoshop | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "gfx-05",
      title: "Indie Short Film Key Art",
      category: "Poster",
      tools: "Photoshop",
      year: "2025",
      description: "Composite film poster blending moody photographic lighting with balanced billing-block typography.",
      image: "images/graphics/graphic-05.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Minimalist Packaging Mockup | Branding | Illustrator, Photoshop | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "gfx-06",
      title: "Minimalist Packaging Mockup",
      category: "Branding",
      tools: "Illustrator, Photoshop",
      year: "2026",
      description: "Clean label system and studio product presentation mockup for a specialty coffee roaster.",
      image: "images/graphics/graphic-06.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    }
  ],

  /* ------------------------------------------------------------------------
     3D WORK — 6 SAMPLE ITEMS (uses `image`, `notes`, optional `driveLink`)
     Format: "Title | Category | Tools | Year | link"
     ------------------------------------------------------------------------ */
  threeD: [
    // SAMPLE: "Cinema Camera Rig — Hard-Surface Study | Hard Surface | 3ds Max | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "3d-01",
      title: "Cinema Camera Rig — Hard-Surface Study",
      category: "Hard Surface",
      tools: "3ds Max",
      year: "2026",
      description: "Detailed subdivision model of a matte-box cinema camera rig with studio key-light render.",
      notes: "Clean quad topology, 3-point studio lighting setup, matte anodized metal shader.",
      image: "images/3d/model-01.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Minimalist Editing Desk — Interior Scene | Environment | 3ds Max, Photoshop | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "3d-02",
      title: "Minimalist Editing Desk — Interior Scene",
      category: "Environment",
      tools: "3ds Max, Photoshop",
      year: "2026",
      description: "Moody night-time post-production suite modeled and lit with practical monitor glow.",
      notes: "Interior lighting study focusing on soft area fills and subtle post-color grading.",
      image: "images/3d/model-02.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Stylized Character Bust — Sculpt & Lookdev | Character | Maya | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "3d-03",
      title: "Stylized Character Bust — Sculpt & Lookdev",
      category: "Character",
      tools: "Maya",
      year: "2025",
      description: "Expressive character portrait modeled in Maya with clean edge loops ready for facial rigging.",
      notes: "Animation-friendly edge flow around eyes and mouth; Arnold studio turntable render.",
      image: "images/3d/model-03.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Wireless Studio Headphones — Product Render | Product | 3ds Max, Photoshop | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "3d-04",
      title: "Wireless Studio Headphones — Product Render",
      category: "Product",
      tools: "3ds Max, Photoshop",
      year: "2025",
      description: "Commercial product visualization highlighting brushed metal hinges and soft ear-cushion materials.",
      notes: "High-poly bevels, HDRI reflection pass, composited in Photoshop.",
      image: "images/3d/model-04.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Sci-Fi Corridor — Lighting & Fog Pass | Environment | Maya, After Effects | 2025 | https://drive.google.com/ REPLACE ME"
    {
      id: "3d-05",
      title: "Sci-Fi Corridor — Lighting & Fog Pass",
      category: "Environment",
      tools: "Maya, After Effects",
      year: "2025",
      description: "Modular architectural hallway crafted for atmospheric volumetric lighting and camera flythrough.",
      notes: "Modular trim sheets, depth pass exported for After Effects atmospheric composite.",
      image: "images/3d/model-05.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    },
    // SAMPLE: "Geometric Abstract Loop — Motion Still | Abstract | Maya, After Effects | 2026 | https://drive.google.com/ REPLACE ME"
    {
      id: "3d-06",
      title: "Geometric Abstract Loop — Motion Still",
      category: "Abstract",
      tools: "Maya, After Effects",
      year: "2026",
      description: "Dark metallic and glass geometric forms designed as a background plate for broadcast titles.",
      notes: "Procedural array animation, glossy dark refraction shader, graded in After Effects.",
      image: "images/3d/model-06.svg",
      driveLink: "https://drive.google.com/ REPLACE ME"
    }
  ]
};
