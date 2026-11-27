/* ===========================================================
   SIRF YEH FILE BADLO: apni details aur project info yahan hai.
   Images: public/projects/<folder>/1.webp, 2.webp, 3.webp
   (naam same rakho, bas file replace kar do)
   =========================================================== */

export const CONFIG = {
  whatsapp: "917859815617", // country code ke saath, + ke bina
  phone: "+91 78598 15617",
  email: "autocraftweb.in@gmail.com",
  city: "Surat, Gujarat, India",
  instagram: "#",
  linkedin: "#",
};

// imgs("folder", 3) -> /projects/folder/1.webp, 2.webp, 3.webp
// Agar sirf 2 screenshot hain to imgs("folder", 2) likho
const imgs = (slug, n = 3) =>
  Array.from({ length: n }, (_, i) => `/projects/${slug}/${i + 1}.webp`);

export const PROJECTS = [
  {
    n: "AAROHI SAREES",
    k: "Saree e-commerce store",
    img: imgs("AAROHI-SAREES"),
    d: "A premium online saree store with collections, product cards, offers and a cart.",
    p: "A saree brand needed an online store that feels as rich as the fabrics it sells.",
    s: "A full-screen hero banner, collection cards for Banarasi, Kanjeevaram, Chanderi and Georgette, and product cards with ratings, prices, discounts and colour options.",
    r: "A complete shopping experience with search, wishlist and cart, live on the web.",
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    url: "https://saree-ecommerce-website.netlify.app", // live link
  },
  {
    n: "NEXT ZODI",
    k: "Clothing e-commerce website",
    img: imgs("NEXT-ZODI"),
    d: "A modern clothing store website with product collections, product details, cart and a smooth shopping experience.",
    p: "Customers had difficulty exploring clothing collections, viewing product details and shopping conveniently online.",
    s: "A responsive e-commerce website with stylish product galleries, category filters, detailed product pages and a simple shopping cart.",
    r: "A better online shopping experience, easier product discovery and increased potential for online sales.",
    tech: ["React", "CSS", "JavaScript", "E-commerce"],
    url: "https://nextzodi.netlify.app/", // "#" ho to button par "Live link coming soon" dikhega
  },
  {
    n: "ROYAL GLOW",
    k: "Jewellery e-commerce website",
    img: imgs("ROYAL-GLOW"),
    concept: true, // real project ho to is line ko hata do
    d: "A premium jewellery website showcasing elegant collections, product details and a refined shopping experience.",
    p: "Customers needed an elegant and easy way to explore jewellery collections, view product details and discover designs online.",
    s: "A modern jewellery website with premium visuals, organised collections, product showcases and a responsive design.",
    r: "A premium digital presence that helps customers explore jewellery collections and builds brand trust.",
    tech: ["HTML", "CSS", "JavaScript"],
    url: "https://jewellery-ecommerce-website.netlify.app/",
  },
  {
    n: "OM BEARY CARE",
    k: "Baby care product website",
    img: imgs("OM-BEARY-CARE"),
    d: "A gentle and welcoming baby care website showcasing products, product details and a parent-friendly shopping experience.",
    p: "Parents needed a simple way to explore baby care products, understand product details and find suitable care essentials.",
    s: "A clean, responsive website with product collections, product details, soft visuals and easy navigation for parents.",
    r: "A trustworthy online presence that makes baby care products easier to discover and builds customer confidence.",
    tech: ["React", "CSS", "JavaScript", "E-commerce"],
    url: "https://om-beauty-care.netlify.app/",
  },
  {
    n: "NAYAN PORTFOLIO",
    k: "Personal portfolio website",
    img: imgs("NAYAN-PORTFOLIO"),
    d: "A modern personal portfolio showcasing skills, projects, services and a professional digital presence.",
    p: "A simple and professional way to showcase work, skills and projects to potential clients and employers.",
    s: "A responsive portfolio website featuring a modern design, project showcase, skills section, about section and contact details.",
    r: "A stronger personal brand, better project presentation and an easy way for clients to connect.",
    tech: ["React", "CSS", "JavaScript"],
    url: "https://nayann-portfolio.netlify.app/",
  },
];
