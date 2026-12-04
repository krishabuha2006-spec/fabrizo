import { pathToFileURL } from 'url';
import { connectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Faq } from '../models/Faq.js';
import { Blog } from '../models/Blog.js';
import { Testimonial } from '../models/Testimonial.js';

export async function runSeed({ closeAfter = false } = {}) {
  await connectDB();

  // 1. Admin User
  const existingAdmin = await User.findOne({ email: env.adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: 'Administrator',
      email: env.adminEmail,
      password: env.adminPassword,
      role: 'admin',
    });
    console.log(`[Seed] Created admin user: ${env.adminEmail}`);
  }

  // 2. Category: Materials
  let materialsCat = await Category.findOne({ slug: 'materials' });
  if (!materialsCat) {
    materialsCat = await Category.create({
      name: 'Materials',
      slug: 'materials',
      description:
        'Mill-grade Grey Material and Dyed Material engineered for saree weavers, digital printers, and dress manufacturers across India.',
      image: '/images/hero-fabrics.jpg',
      order: 1,
      isActive: true,
      seo: {
        title: `Textile Raw Materials - Grey & Dyed Fabric | ${env.company.name}`,
        description: `Wholesale Grey Material and Dyed Material for saree and dress manufacturers from ${env.company.city}. Consistent GSM, bulk MOQ, pan-India dispatch.`,
      },
    });
    console.log('[Seed] Created category: Materials');
  }

  // 3. Products: Grey Material, Dyed Material, RFD Georgette & Crepe, Silk-Blend & Satin Base
  const seedProducts = [
    {
      name: 'Grey Material',
      slug: 'grey-material',
      category: materialsCat._id,
      shortDescription:
        'Unbleached, loom-state grey fabric ready for dyeing, bleaching, and digital or rotary printing for sarees and ethnic dresses.',
      description:
        'Our Grey Material is sourced from high-speed air-jet and rapier looms with strict warp-weft tension control. Ideal for saree processors, job-work dyeing houses, and dress material manufacturers seeking uniform shrinkage, clean selvedges, and zero-oil-stain lots.',
      images: ['/images/grey-material.jpg', '/images/quality-inspection.jpg'],
      specs: [
        { label: 'Fabric Type', value: 'Grey (Unbleached / Loom-State)' },
        { label: 'Composition', value: '100% Polyester / Viscose / Cotton Blends' },
        { label: 'Yarn Count', value: '50D / 75D / 30s - 60s (Customisable)' },
        { label: 'GSM', value: '65 - 120 GSM' },
        { label: 'Width', value: '44" / 58" (112 cm / 147 cm)' },
        { label: 'Weave', value: 'Plain / Georgette / Crepe / Satin' },
        { label: 'Finish', value: 'Raw Loom-State (RFD Ready)' },
        { label: 'Shrinkage', value: 'Controlled (< 3% after processing)' },
      ],
      shades: [
        { name: 'Natural Loom Ivory', hex: '#F3EFE6', code: 'GRY-01' },
        { name: 'Raw Ecru', hex: '#E6DEC8', code: 'GRY-02' },
      ],
      unit: 'meter',
      moq: '500 meters (or 10 thaans)',
      packaging: 'Folded thaans or jumbo rolls wrapped in HDPE moisture-barrier film',
      applications: ['Saree Base', 'Digital Printing', 'Dress Material', 'Dupattas & Kurtis'],
      exportDetails: {
        hsCode: '540710',
        incoterms: 'EXW / FOB / CIF',
        currency: 'USD',
        port: 'Hazira / Nhava Sheva (JNPT)',
      },
      seo: {
        title: `Grey Material Wholesaler for Saree Manufacturers | ${env.company.name}`,
        description: `Buy mill-grade Grey Material in bulk from ${env.company.city}. Uniform GSM, 44" & 58" width, RFD-ready for saree dyeing & printing.`,
        keywords: 'grey fabric supplier for saree manufacturers, grey material wholesaler, loom state grey cloth',
      },
      status: 'published',
      featured: true,
      order: 1,
    },
    {
      name: 'Dyed Material',
      slug: 'dyed-material',
      category: materialsCat._id,
      shortDescription:
        'Rich, colour-fast dyed fabric with high wash & rub fastness, tailored for boutique sarees, bridal wear, and designer dresses.',
      description:
        'Processed in soft-flow jet dyeing machines using AZO-free reactive and disperse dyes, our Dyed Material delivers consistent batch-to-batch shade matching. Available in over 120 curated shades with custom Pantone lab-dipping for bulk garment and saree houses.',
      images: ['/images/dyed-material.jpg', '/images/hero-fabrics.jpg'],
      specs: [
        { label: 'Fabric Type', value: 'Solid Dyed (Soft-Flow Jet Dyed)' },
        { label: 'Composition', value: 'Polyester / Viscose / Silk-Blend / Rayon' },
        { label: 'Yarn Count', value: '50D x 50D / 75D x 75D / 40s' },
        { label: 'GSM', value: '75 - 140 GSM' },
        { label: 'Width', value: '44" / 58" (112 cm / 147 cm)' },
        { label: 'Weave', value: 'Plain / Crepe / Chiffon / Satin' },
        { label: 'Finish', value: 'Silicone Softener / Peach / Lustre Finish' },
        { label: 'Colour Fastness', value: 'Grade 4-5 (ISO 105-C06 Wash & Rub)' },
      ],
      shades: [
        { name: 'Royal Maroon', hex: '#5E0B1D', code: 'DYD-101' },
        { name: 'Imperial Gold', hex: '#D4AF37', code: 'DYD-104' },
        { name: 'Crimson Sindoor', hex: '#9E1B2B', code: 'DYD-108' },
        { name: 'Emerald Peacock', hex: '#0F5247', code: 'DYD-112' },
        { name: 'Ivory Silk', hex: '#F6F1E7', code: 'DYD-115' },
        { name: 'Deep Wine', hex: '#3D0612', code: 'DYD-119' },
      ],
      unit: 'meter',
      moq: '300 meters per shade (or 6 thaans)',
      packaging: '20m / 25m standard thaans or 50m/100m paper-tube rolls in polybags',
      applications: ['Dyed Sarees', 'Festive Kurtis & Lehengas', 'Western & Ethnic Dresses', 'Lining & Trims'],
      exportDetails: {
        hsCode: '540752',
        incoterms: 'EXW / FOB / CIF',
        currency: 'USD',
        port: 'Hazira / Nhava Sheva (JNPT)',
      },
      seo: {
        title: `Dyed Material Wholesaler for Sarees & Dresses | ${env.company.name}`,
        description: `Bulk Dyed Material supplier in ${env.company.city}. 120+ colourfast shades, soft-flow finish, 300m MOQ per shade for saree & dress makers.`,
        keywords: 'dyed fabric wholesaler, dyed material for saree manufacturers, textile raw material trader',
      },
      status: 'published',
      featured: true,
      order: 2,
    },
    {
      name: 'RFD Georgette & Crepe',
      slug: 'rfd-georgette-crepe',
      category: materialsCat._id,
      shortDescription:
        'Ready-for-dyeing high-twist georgette and moss crepe base engineered for digital saree printing and flowing dresses.',
      description:
        'Scoured and heat-set for dimensional stability, our RFD Georgette & Crepe absorbs sublimation and reactive digital inks with crisp edge definition. Preferred by Surat digital print houses, boutique saree makers, and western dress manufacturers.',
      images: ['/images/hero-fabrics.jpg', '/images/grey-material.jpg'],
      specs: [
        { label: 'Fabric Type', value: 'RFD (Ready For Dyeing / Digital Print)' },
        { label: 'Composition', value: 'Viscose Georgette / High-Twist Poly Crepe' },
        { label: 'GSM', value: '70 - 105 GSM' },
        { label: 'Width', value: '44" / 58" (112 cm / 147 cm)' },
        { label: 'Weave', value: 'High-Twist Georgette / Moss Crepe' },
        { label: 'Finish', value: 'Heat-Set & Pre-Shrunk' },
      ],
      shades: [
        { name: 'Optic RFD White', hex: '#FAF8F5', code: 'RFD-201' },
        { name: 'Natural Pearl', hex: '#EFECE6', code: 'RFD-202' },
      ],
      unit: 'meter',
      moq: '400 meters (or 8 thaans)',
      packaging: '50m / 100m paper-tube rolls wrapped in moisture-barrier HDPE film',
      applications: ['Digital Print Sarees', 'Flowy Maxi Dresses', 'Designer Dupattas', 'Kurtis'],
      exportDetails: {
        hsCode: '540741',
        incoterms: 'EXW / FOB / CIF',
        currency: 'USD',
        port: 'Hazira / Nhava Sheva (JNPT)',
      },
      seo: {
        title: `RFD Georgette & Crepe Fabric Supplier | ${env.company.name}`,
        description: `Pre-shrunk RFD Georgette and Crepe raw material in 44" & 58" widths for digital saree printing and dress manufacturing.`,
        keywords: 'rfd georgette fabric, crepe saree base, digital print base fabric surat',
      },
      status: 'published',
      featured: true,
      order: 3,
    },
    {
      name: 'Silk-Blend & Satin Base',
      slug: 'silk-blend-satin-base',
      category: materialsCat._id,
      shortDescription:
        'Lustrous viscose-silk and satin weave raw material crafted for bridal sarees, ethnic gowns, and festive dress collections.',
      description:
        'Woven with fine filament warp and smooth viscose weft, our Silk-Blend & Satin Base offers rich drape, subtle sheen, and clean embroidery support. Available in both loom-state grey and custom soft-flow dyed lots.',
      images: ['/images/quality-inspection.jpg', '/images/dyed-material.jpg'],
      specs: [
        { label: 'Fabric Type', value: 'Grey & Dyed Silk-Blend / Satin' },
        { label: 'Composition', value: 'Viscose Silk Blend / Filament Satin' },
        { label: 'GSM', value: '85 - 130 GSM' },
        { label: 'Width', value: '44" / 58" (112 cm / 147 cm)' },
        { label: 'Weave', value: '5-Harness Satin / Silk Plain' },
        { label: 'Finish', value: 'Lustre Calendered / Soft-Flow' },
      ],
      shades: [
        { name: 'Royal Maroon', hex: '#4F1020', code: 'SLK-301' },
        { name: 'Champagne Gold', hex: '#E6C674', code: 'SLK-302' },
        { name: 'Ivory Silk', hex: '#F6F1E7', code: 'SLK-303' },
        { name: 'Wine Velvet', hex: '#390B17', code: 'SLK-304' },
      ],
      unit: 'meter',
      moq: '300 meters (or 6 thaans)',
      packaging: 'Roll-packed on hard paper cores with protective polythene sleeve',
      applications: ['Bridal Sarees', 'Evening Gowns', 'Festive Lehengas', 'Embroidery Base'],
      exportDetails: {
        hsCode: '540752',
        incoterms: 'EXW / FOB / CIF',
        currency: 'USD',
        port: 'Hazira / Nhava Sheva (JNPT)',
      },
      seo: {
        title: `Silk-Blend & Satin Base Fabric Wholesaler | ${env.company.name}`,
        description: `Bulk Silk-Blend and Satin raw material for bridal sarees and designer dresses from ${env.company.city}.`,
        keywords: 'silk blend fabric supplier, satin saree base material, bridal dress raw fabric',
      },
      status: 'published',
      featured: true,
      order: 4,
    },
  ];

  for (const prod of seedProducts) {
    const exists = await Product.findOne({ slug: prod.slug });
    if (!exists) {
      await Product.create(prod);
      console.log(`[Seed] Created product: ${prod.name}`);
    }
  }

  // 4. FAQs (including AEO 40-60 word direct-answer blocks)
  const existingFaqs = await Faq.countDocuments();
  if (existingFaqs === 0) {
    await Faq.insertMany([
      {
        question: 'What is grey fabric?',
        answer:
          'Grey fabric (also called greige or loom-state cloth) is unbleached, undyed woven textile straight from the weaving loom. It retains its natural ivory-ecru tone and sizing agents, making it the primary raw material for saree processors, rotary printers, and dyeing mills who require custom finishing, bleaching, or colouration.',
        category: 'Products',
        order: 1,
        isAeoFeatured: true,
      },
      {
        question: 'What is the difference between grey fabric and dyed fabric?',
        answer:
          'Grey fabric is raw, unprocessed cloth directly off the loom, ideal when you plan to dye, bleach, or print in-house. Dyed fabric has already undergone scouring, heat-setting, soft-flow dyeing, and silicone finishing, arriving colour-fast and ready to cut and stitch into sarees or dresses.',
        category: 'Products',
        order: 2,
        isAeoFeatured: true,
      },
      {
        question: 'What is the MOQ for grey material and dyed material?',
        answer:
          'Our standard Minimum Order Quantity (MOQ) for Grey Material is 500 meters (or 10 thaans) per quality. For Dyed Material, the MOQ is 300 meters per shade from our ready shade card, or 1,000 meters for custom Pantone lab-dip dyeing.',
        category: 'Ordering & MOQ',
        order: 3,
        isAeoFeatured: true,
      },
      {
        question: 'Can I request a fabric sample or shade card before placing a bulk order?',
        answer:
          'Yes. We dispatch 1-meter swatch cuttings and physical shade cards within 24–48 hours via BlueDart or DTDC to verified saree and dress manufacturers across India so you can test GSM, drape, and colour fastness.',
        category: 'Samples',
        order: 4,
        isAeoFeatured: true,
      },
      {
        question: 'How are orders packed and dispatched across India?',
        answer:
          'Goods are packed in standard 20m/25m folded thaans or paper-tube rolls wrapped in moisture-proof HDPE film. We dispatch within 48–72 hours for ready stock via reliable textile transport networks to Surat, Mumbai, Ahmedabad, Delhi, Kolkata, Jaipur, and pan-India hubs.',
        category: 'Delivery & Payment',
        order: 5,
        isAeoFeatured: false,
      },
    ]);
    console.log('[Seed] Created FAQs');
  }

  // 5. Testimonials
  const existingTestimonials = await Testimonial.countDocuments();
  if (existingTestimonials === 0) {
    await Testimonial.insertMany([
      {
        name: 'Rajeshbhai Patel',
        company: 'Shree Laxmi Saree Prints',
        city: 'Surat',
        role: 'Director',
        quote:
          'Their Grey Material lots have zero reed marks and consistent shrinkage across 10,000-meter runs. Our digital printing rejection rate dropped noticeably after switching.',
        rating: 5,
      },
      {
        name: 'Ananya Deshmukh',
        company: 'Vastraa Ethnic Studio',
        city: 'Mumbai',
        role: 'Head of Sourcing',
        quote:
          'Shade continuity across repeat orders of Dyed Material is remarkable. We get exact colour matching for our festive kurti and dress collections on time.',
        rating: 5,
      },
      {
        name: 'Vikramaditya Agarwal',
        company: 'Kaveri Texfab Pvt. Ltd.',
        city: 'Jaipur',
        role: 'Procurement Lead',
        quote:
          'Transparent GSM specs, honest billing, and prompt transport LR sharing. A dependable B2B raw material partner.',
        rating: 5,
      },
    ]);
    console.log('[Seed] Created Testimonials');
  }

  // 6. Blog Posts
  const existingBlogs = await Blog.countDocuments();
  if (existingBlogs === 0) {
    await Blog.insertMany([
      {
        title: 'How to Inspect Grey Fabric Quality Before Dyeing & Saree Printing',
        slug: 'how-to-inspect-grey-fabric-quality-before-dyeing',
        excerpt:
          'A practical 5-point checklist for saree manufacturers and job-work processors to evaluate GSM, reed-pick density, and oil stains in loom-state grey cloth.',
        content: `Sourcing reliable grey material is the foundation of defect-free saree manufacturing. Even minor inconsistencies in warp tension or yarn count amplify after scouring and heat-setting.\n\n### 1. Check EPI & PPI Consistency\nVerify Ends Per Inch (EPI) and Picks Per Inch (PPI) with a pick glass across the left, centre, and right selvedges.\n\n### 2. Inspect Selvedge & Oil Stains\nClean, uniform selvedges prevent curling on stenter frames. Reject lots with heavy loom oil spots that resist desizing.\n\n### 3. Verify GSM & Shrinkage Allowance\nAlways test a 1-meter swatch through your actual dyeing bath to confirm post-process GSM and width recovery.`,
        coverImage:
          'https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=1200&q=80',
        author: 'Quality Assurance Desk',
        tags: ['Grey Fabric', 'Quality Control', 'Saree Manufacturing'],
        seo: {
          title: 'How to Inspect Grey Fabric Quality Before Dyeing',
          description: '5-point quality inspection guide for grey material buyers in the saree and dress industry.',
        },
        status: 'published',
      },
      {
        title: 'Soft-Flow Jet Dyeing vs. Jigger Dyeing for Dress Materials',
        slug: 'soft-flow-jet-dyeing-vs-jigger-dyeing-dress-materials',
        excerpt:
          'Understanding which dyeing route preserves drape, lustre, and colour fastness for polyester, viscose, and blended dress fabrics.',
        content: `When procuring dyed material for dresses and sarees, the dyeing machine directly affects fabric hand-feel and crease recovery.\n\n### Soft-Flow Jet Dyeing\nIdeal for delicate georgettes, crepes, and silk blends. The fabric floats in dye liquor with minimal tension, giving superior drape and zero crease marks.\n\n### Jigger Dyeing\nSuited for heavier plain-weave cottons or structured dress bases where flat tension prevents edge curling.`,
        coverImage:
          'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80',
        author: 'Technical Textile Team',
        tags: ['Dyed Fabric', 'Dyeing Process', 'Dress Material'],
        seo: {
          title: 'Soft-Flow Jet Dyeing vs. Jigger Dyeing for Dress Materials',
          description: 'Compare soft-flow and jigger dyeing for saree and dress raw materials.',
        },
        status: 'published',
      },
    ]);
    console.log('[Seed] Created Blog posts');
  }

  if (closeAfter) {
    process.exit(0);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runSeed({ closeAfter: true }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

