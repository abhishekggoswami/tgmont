"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeImage } from "@/components/fade-image";
import { ProductModal } from "@/components/product-modal";
import { useCart, type Product } from "@/context/cart-context";

const products: Product[] = [
  {
    id: 1,
    name: "Counting Bars Set",
    description: "Red & blue number rods for early maths. A foundational Montessori material that teaches children to count and compare quantities through hands-on exploration.",
    price: "₹1,899",
    priceNum: 1899,
    image: "/images/gallery-counting-bars.png",
    ageRange: "3 – 6 years",
    material: "Solid hardwood, non-toxic paint",
    skills: ["Number sense", "Counting", "Comparison", "Fine motor"],
  },
  {
    id: 2,
    name: "Bead Cabinet",
    description: "Colorful bead chains for skip counting. Contains short and long chains for each number, helping children visualise multiplication and squaring.",
    price: "₹3,499",
    priceNum: 3499,
    image: "/images/gallery-bead-cabinet.png",
    ageRange: "4 – 9 years",
    material: "Wooden cabinet, glass beads",
    skills: ["Skip counting", "Multiplication", "Pattern recognition"],
  },
  {
    id: 3,
    name: "Spindle Box",
    description: "Wooden spindle box with counting sticks. Introduces the concept of zero and quantities 1–9 through a tactile, self-correcting activity.",
    price: "₹2,199",
    priceNum: 2199,
    image: "/images/gallery-spindle-box.png",
    ageRange: "3 – 5 years",
    material: "Solid wood, natural spindles",
    skills: ["Zero concept", "Counting", "Sorting", "Hand-eye coordination"],
  },
  {
    id: 4,
    name: "Geometric Solids",
    description: "Blue solid shapes in hinged wooden box. Introduces three-dimensional geometry — sphere, cube, cylinder, cone, and more — through touch and sight.",
    price: "₹2,799",
    priceNum: 2799,
    image: "/images/gallery-geometric-solids.png",
    ageRange: "3 – 6 years",
    material: "Painted hardwood, hinged wooden box",
    skills: ["Geometry", "Shape recognition", "Sensorial exploration"],
  },
  {
    id: 5,
    name: "Constructive Triangles",
    description: "Coloured triangles for shape exploration. Children construct polygons and explore how all plane geometric figures can be constructed from triangles.",
    price: "₹1,599",
    priceNum: 1599,
    image: "/images/gallery-triangles.png",
    ageRange: "4 – 7 years",
    material: "Solid wood, non-toxic paint",
    skills: ["Geometry", "Visual discrimination", "Creative thinking"],
  },
  {
    id: 6,
    name: "Pink Tower",
    description: "Classic 10-cube sensorial tower. One of the most iconic Montessori materials — ten wooden cubes graduated in size teach visual discrimination and order.",
    price: "₹3,299",
    priceNum: 3299,
    image: "/images/gallery-pink-tower.png",
    ageRange: "2.5 – 6 years",
    material: "Solid hardwood, natural pink paint",
    skills: ["Visual discrimination", "Order", "Concentration", "Coordination"],
  },
  {
    id: 7,
    name: "Brown Stair",
    description: "Graduated wooden prism staircase. Ten rectangular prisms of the same length but varying thickness and width develop the visual sense of dimension.",
    price: "₹3,099",
    priceNum: 3099,
    image: "/images/gallery-brown-stair.png",
    ageRange: "2.5 – 6 years",
    material: "Solid hardwood, natural brown stain",
    skills: ["Visual discrimination", "Sequencing", "Sensorial development"],
  },
  {
    id: 8,
    name: "Movable Alphabet",
    description: "Red & blue letters in sectioned tray. Allows children to compose words and sentences independently, building phonetic awareness before formal writing.",
    price: "₹2,499",
    priceNum: 2499,
    image: "/images/gallery-movable-alphabet.png",
    ageRange: "4 – 7 years",
    material: "Solid wood tray, painted wooden letters",
    skills: ["Phonetics", "Spelling", "Pre-writing", "Language"],
  },
  {
    id: 9,
    name: "Number Cards",
    description: "Wooden number card & counter set. Pairs printed number cards with loose wooden counters to connect numerals to quantities in a concrete way.",
    price: "₹1,999",
    priceNum: 1999,
    image: "/images/gallery-number-cards.png",
    ageRange: "3 – 6 years",
    material: "Printed wooden cards, beechwood counters",
    skills: ["Number recognition", "Counting", "Odd & even", "One-to-one correspondence"],
  },
  {
    id: 10,
    name: "Color Tablets Box",
    description: "Graded colour matching tablets. Three boxes introduce primary colours, then pairs of shades, then graded colour tablets for refined colour discrimination.",
    price: "₹2,299",
    priceNum: 2299,
    image: "/images/gallery-color-tablets.png",
    ageRange: "2.5 – 6 years",
    material: "Wooden box, painted papered tablets",
    skills: ["Colour discrimination", "Matching", "Grading", "Visual sense"],
  },
  {
    id: 11,
    name: "Cylinder Blocks",
    description: "Four sets of graduated cylinder knobs. Each block contains 10 cylinders that vary in one or two dimensions, refining the child's visual-tactile sense.",
    price: "₹4,199",
    priceNum: 4199,
    image: "/images/gallery-cylinder-blocks.png",
    ageRange: "2.5 – 5 years",
    material: "Solid hardwood with knobbed cylinders",
    skills: ["Size discrimination", "Fine motor", "Problem solving", "Self-correction"],
  },
  {
    id: 12,
    name: "Bead Chain Set",
    description: "Short & long bead chains for multiplication. Counting along the chains forwards and backwards lays the foundation for multiplication and skip-counting.",
    price: "₹2,699",
    priceNum: 2699,
    image: "/images/gallery-bead-chains.png",
    ageRange: "5 – 9 years",
    material: "Glass beads on wire, arrow cards",
    skills: ["Multiplication", "Skip counting", "Linear counting"],
  },
  {
    id: 13,
    name: "Binomial Cube",
    description: "A three-dimensional puzzle that represents the algebraic binomial formula (a+b)³. Eight colour-coded wooden blocks fit precisely inside a hinged box, preparing children for abstract algebra through sensorial experience.",
    price: "₹3,799",
    priceNum: 3799,
    image: "/images/gallery-binomial-cube.png",
    ageRange: "4 – 9 years",
    material: "Solid hardwood, non-toxic paint, hinged box",
    skills: ["Spatial reasoning", "Algebra readiness", "Problem solving", "Sensorial exploration"],
  },
  {
    id: 14,
    name: "Triangle Box",
    description: "A triangular wooden frame containing colour-coded triangles that open like a book. Children explore how triangles combine to form other shapes, building a deep geometric intuition through hands-on manipulation.",
    price: "₹1,799",
    priceNum: 1799,
    image: "/images/gallery-triangle-box.png",
    ageRange: "4 – 7 years",
    material: "Solid wood, non-toxic lacquer finish",
    skills: ["Geometry", "Shape composition", "Visual discrimination", "Creative thinking"],
  },
  {
    id: 15,
    name: "Alphabet Card Box",
    description: "Large pink letter cards in a wooden storage box. Each card displays a bold uppercase letter for clear visual recognition, helping children associate sounds with symbols as a bridge to reading and writing.",
    price: "₹1,699",
    priceNum: 1699,
    image: "/images/gallery-alphabet-cards.png",
    ageRange: "3 – 6 years",
    material: "Printed cardstock cards, solid wood box",
    skills: ["Letter recognition", "Phonics", "Language", "Pre-reading"],
  },
  {
    id: 16,
    name: "Golden Bead Decimal Tray",
    description: "Yellow bead cubes, squares, and chains in a compartmented wooden tray representing units, tens, hundreds, and thousands. The foundation of Montessori's decimal system — children hold quantity in their hands before writing a single digit.",
    price: "₹4,499",
    priceNum: 4499,
    image: "/images/gallery-golden-bead.png",
    ageRange: "5 – 9 years",
    material: "Solid wood tray, glass beads on wire",
    skills: ["Decimal system", "Place value", "Arithmetic", "Abstract thinking"],
  },
  {
    id: 17,
    name: "Color Tablet Box III",
    description: "A staircase-style wooden box holding 63 colour tablets in 9 hues graded from darkest to lightest. Children arrange shades in sequence, developing the finest level of colour discrimination in the Montessori colour series.",
    price: "₹2,999",
    priceNum: 2999,
    image: "/images/gallery-color-tablet-box3.png",
    ageRange: "4 – 7 years",
    material: "Solid wood box, painted papered tablets",
    skills: ["Colour grading", "Visual refinement", "Concentration", "Sensorial development"],
  },
  {
    id: 18,
    name: "Color Pencil Tablet Box",
    description: "A walnut-finished hinged box with six compartments holding sets of coloured pencil tablets. Children sort and match colours by shade, developing fine discrimination and introducing early colour theory through hands-on exploration.",
    price: "₹2,499",
    priceNum: 2499,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_eak6kteak6kteak6-TeLkl3GRQfwr512Js5Il04J0T0blO9.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut box, colour-graded pencil tablets",
    skills: ["Colour discrimination", "Sorting", "Fine motor", "Visual sense"],
  },
  {
    id: 19,
    name: "Number Rods & Spindle Tray",
    description: "A dark wooden tray combining carved spindle counters with large number tiles 1–3. Children match physical quantity to numeral, building a concrete understanding of counting and the concept of number through tactile play.",
    price: "₹1,999",
    priceNum: 1999,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b56lzsb56lzsb56l-1gLe4x1omjnvQsrtys8UbJ2RgT1dg4.png",
    ageRange: "3 – 5 years",
    material: "Solid hardwood tray, natural wood spindles, printed number tiles",
    skills: ["Counting", "Numeral recognition", "One-to-one correspondence", "Fine motor"],
  },
  {
    id: 20,
    name: "Constructive Triangles — Blue Box",
    description: "A hinged walnut box containing teal geometric triangle pieces. Children combine the triangles to construct larger shapes, discovering that all geometric figures are made of triangles and developing spatial reasoning through direct manipulation.",
    price: "₹1,799",
    priceNum: 1799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4w64134w64134w64-iTN6zIr11QIe3wmGIQ5H8VV7bo816H.png",
    ageRange: "4 – 7 years",
    material: "Solid walnut box, painted wooden triangles",
    skills: ["Geometry", "Shape composition", "Spatial reasoning", "Creative thinking"],
  },
  {
    id: 21,
    name: "Leaf Cabinet — 3 Drawer Set",
    description: "A three-drawer walnut chest with yellow leaf-shaped wooden insets in each drawer. Children trace and match the leaf shapes, building botanical vocabulary and refining the pincer grip essential for writing readiness.",
    price: "₹3,299",
    priceNum: 3299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_1poi0o1poi0o1poi-w80ptRIG6YyHd5vuurV9ReUtkHNmit.png",
    ageRange: "4 – 8 years",
    material: "Solid walnut, painted wooden leaf insets",
    skills: ["Botany", "Fine motor", "Shape recognition", "Pre-writing"],
  },
  {
    id: 22,
    name: "Golden Bead Hundred Square Tray",
    description: "A blue-rimmed tray holding golden bead hundred-squares representing the decimal place value of 100. Part of the Montessori Golden Bead material — children hold one hundred in their hands before it ever becomes an abstract figure on paper.",
    price: "₹3,899",
    priceNum: 3899,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b3qsz5b3qsz5b3qs-VHtFi97BD0cXpWdsZgmgSPDo2PMvQt.png",
    ageRange: "5 – 9 years",
    material: "Plastic tray, gold-coloured bead squares on wire",
    skills: ["Decimal system", "Place value", "Arithmetic", "Abstract thinking"],
  },
  {
    id: 23,
    name: "Movable Alphabet — Oak Tray",
    description: "A light oak tray holding pink and blue letter tiles — consonants in pink, vowels in blue. Children compose words and sentences before formal writing begins, building phonetic awareness and spelling confidence through independent exploration.",
    price: "₹2,599",
    priceNum: 2599,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_66lz8m66lz8m66lz-JZXLPS2lkYCSYlnBtYCDpjecpwNJ48.png",
    ageRange: "4 – 7 years",
    material: "Solid oak tray, painted wooden letter tiles",
    skills: ["Phonics", "Spelling", "Pre-writing", "Language development"],
  },
  {
    id: 24,
    name: "Montessori Brass Bell",
    description: "A polished brass bell with a red lacquered wooden handle used in Montessori music and silence activities. Children ring the bell to explore sound, pitch, and vibration — or place it in a silence game to practise self-regulation and mindful listening.",
    price: "₹1,299",
    priceNum: 1299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_9x14ko9x14ko9x14-M4cWFx20BXtrDeoABqKHvC3RD2Huer.png",
    ageRange: "3 – 8 years",
    material: "Polished brass bell, lacquered hardwood handle",
    skills: ["Sound discrimination", "Music awareness", "Self-regulation", "Sensorial exploration"],
  },
  {
    id: 25,
    name: "Montessori Learning Clock",
    description: "A large-format clock with a blue face, dual-ring hour and minute numbers, and movable red and black hands mounted on a wooden stand. Children set the hands and read time in both 12- and 24-hour formats, making abstract time concrete and self-correcting.",
    price: "₹1,799",
    priceNum: 1799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4yk6w34yk6w34yk6-8J4OycVEQQtuYLMd9zRj58DhmMXsIi.png",
    ageRange: "4 – 8 years",
    material: "Printed card face, wooden stand, metal hands",
    skills: ["Telling time", "Number recognition", "Logical thinking", "Independence"],
  },
  {
    id: 26,
    name: "Bead Chain Storage Box",
    description: "A dark walnut lidded box holding a full set of coloured glass bead chains. Keeps the chains organised and tangle-free on the shelf while doubling as a sensorial object — children open, handle, and return the chains independently as part of the cycle of activity.",
    price: "₹2,199",
    priceNum: 2199,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_e19k7we19k7we19k-46PG5uW8XEOKw0z3qd27r0n5ORbeOD.png",
    ageRange: "4 – 9 years",
    material: "Solid walnut box with lid, glass bead chains on wire",
    skills: ["Organisation", "Skip counting", "Fine motor", "Independence"],
  },
  {
    id: 27,
    name: "World Puzzle Map",
    description: "A large blue wooden puzzle board featuring colour-coded continent pieces fitted with wooden pin knobs for easy lifting. Children name and replace each continent, building world geography awareness and map-reading skills through direct hands-on exploration.",
    price: "₹3,499",
    priceNum: 3499,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_cm0vq8cm0vq8cm0v-DTHKq9fU43KJ5jDUFhixCExO7I3JDt.png",
    ageRange: "4 – 9 years",
    material: "Solid wood board, painted wooden continent pieces, pin knobs",
    skills: ["Geography", "Map reading", "Fine motor", "Cultural awareness"],
  },
  {
    id: 28,
    name: "Knobless Cylinders — Red & Purple Set",
    description: "Two matching walnut boxes each holding a set of graduated wooden cylinders — one in deep red, one in purple. Children stack, order, and combine both sets to build visual discrimination of size while exploring abstract patterns that bridge sensorial and mathematical thinking.",
    price: "₹3,799",
    priceNum: 3799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_o4tnqlo4tnqlo4tn-nwYgkKW7xvEixvHi0CFv0rPj27XgDi.png",
    ageRange: "3 – 7 years",
    material: "Solid walnut boxes, lacquered hardwood cylinders",
    skills: ["Size grading", "Visual discrimination", "Pattern making", "Sensorial development"],
  },
  {
    id: 29,
    name: "Practical Life Pouring Set",
    description: "A clear lidded plastic tray holding three white ceramic bowls and a small ceramic pitcher. Children practise controlled pouring from pitcher to bowl, developing hand-eye coordination, concentration, and the independence that comes from mastering a real-life skill.",
    price: "₹1,599",
    priceNum: 1599,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mvj199mvj199mvj1-P9xPsrkpDzX0kh0uFAQK2EUS57Ag6F.png",
    ageRange: "2.5 – 5 years",
    material: "Polypropylene tray with lid, white ceramic bowls and pitcher",
    skills: ["Pouring control", "Hand-eye coordination", "Concentration", "Independence"],
  },
  {
    id: 30,
    name: "Geometric Shape Strip Board",
    description: "A long pink painted wooden strip holding five blue inset shapes — oval, triangle, square, rhombus, and rectangle — each slotted into its matching recess. Children remove, name, and replace each shape, learning form recognition and geometric vocabulary through direct tactile experience.",
    price: "₹1,299",
    priceNum: 1299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_nwfrtmnwfrtmnwfr-E4EUMu9mdNhHedgGK9QCWHJEgUkVXz.png",
    ageRange: "3 – 6 years",
    material: "Painted hardwood board, painted wooden inset pieces",
    skills: ["Shape recognition", "Geometry", "Fine motor", "Vocabulary"],
  },
  {
    id: 31,
    name: "Red & Blue Addition Strip Board",
    description: "A walnut-framed tray holding alternating red and sky-blue painted graduated wooden strips. Children lay strips end-to-end to perform addition concretely, seeing sums as physical lengths before transitioning to written equations — a cornerstone of the Montessori mathematics sequence.",
    price: "₹2,299",
    priceNum: 2299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mwtfdzmwtfdzmwtf-zj8F618wkfqAwzRFzmWtLtsVS5VBtd.png",
    ageRange: "4 – 7 years",
    material: "Solid walnut tray, painted hardwood strips",
    skills: ["Addition", "Arithmetic", "Concrete maths", "Sequential thinking"],
  },
  {
    id: 32,
    name: "Smelling Bottles",
    description: "A solid walnut open-top box holding six cobalt blue glass bottles with gold-capped lids, each containing a distinct natural scent. Children match pairs by smell alone, sharpening olfactory discrimination and building focused, silent concentration through this classic Montessori sensorial activity.",
    price: "₹2,099",
    priceNum: 2099,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_jxjnltjxjnltjxjn-ChgqQibaRDQEGNlvLTTsfJv7LjvIU3.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut box, cobalt glass bottles with gold caps",
    skills: ["Olfactory sense", "Matching", "Concentration", "Sensorial refinement"],
  },
  {
    id: 33,
    name: "Hexagonal Constructive Triangles",
    description: "A walnut hexagonal bowl containing red and yellow wooden triangle pieces. Children combine the triangles to form hexagons, parallelograms, and other polygons, discovering that complex shapes are built from simpler ones and developing geometric intuition through open-ended exploration.",
    price: "₹1,899",
    priceNum: 1899,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_s1s5tfs1s5tfs1s5-HWeJIgPh99lVxXoyt9aqzKgmzrxcBk.png",
    ageRange: "4 – 7 years",
    material: "Solid walnut bowl, painted hardwood triangles",
    skills: ["Geometry", "Shape composition", "Creative thinking", "Spatial reasoning"],
  },
  {
    id: 34,
    name: "Rough & Smooth Boards Box",
    description: "A three-compartment walnut hinged box with graduated natural wood texture samples — light pine, mid-tone oak, and dark walnut — alongside loose sample tiles. Children order boards from roughest to smoothest, developing tactile discrimination and the precise vocabulary of texture.",
    price: "₹1,799",
    priceNum: 1799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_thcx49thcx49thcx-nezysJzIPig7IcN7RhvaTxRbfHAtDQ.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut box, natural wood texture boards in pine, oak, and walnut",
    skills: ["Tactile sense", "Grading", "Sensorial vocabulary", "Concentration"],
  },
  {
    id: 35,
    name: "Small Movable Alphabet Tray",
    description: "A walnut grid tray with 24 individual compartments each holding yellow plastic letter tiles for the full alphabet. Children compose words and short sentences at their own pace, separating the mechanical effort of writing from the intellectual work of spelling and building early literacy.",
    price: "₹2,799",
    priceNum: 2799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_sflzn1sflzn1sflz-BhBOWKGL8xa8HcSYhxnCrHc0hb4K0y.png",
    ageRange: "4 – 7 years",
    material: "Solid walnut tray, yellow plastic letter tiles",
    skills: ["Phonics", "Spelling", "Word building", "Pre-writing"],
  },
  {
    id: 36,
    name: "Touch Tablets Box",
    description: "A red walnut hinged box holding five texture cards — glass, yellow card, cork, brown sandpaper, and smooth dark board — arranged in graduated order from smooth to rough. Children explore tactile contrast with fingertips or blindfolded, training the sense of touch to its finest level of discrimination.",
    price: "₹1,499",
    priceNum: 1499,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_k7ro8qk7ro8qk7ro-CB9eNKhkMGXs7b7Q6ClXYFR61FiVem.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut hinged box, glass, card, cork, sandpaper, and smooth boards",
    skills: ["Tactile sense", "Texture grading", "Sensorial refinement", "Concentration"],
  },
  {
    id: 37,
    name: "Geometry Cabinet Demo Tray",
    description: "A six-compartment walnut tray with a yellow background holding blue wooden inset shapes — circle, rectangle, and triangle — each fitted with a small wooden knob. Used to introduce the Geometry Cabinet, children lift and replace each shape, learning precise names and form recognition through hands-on geometric exploration.",
    price: "₹1,999",
    priceNum: 1999,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ke95h6ke95h6ke95-WGPX4G5i0D86kl3yXoEuV9VVGQzdE3.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut tray, painted yellow background, painted hardwood insets with knobs",
    skills: ["Shape recognition", "Geometry", "Fine motor", "Vocabulary"],
  },
  {
    id: 38,
    name: "Chalkboard Writing Box",
    description: "A solid walnut hinged box opening to reveal a dark slate chalkboard panel alongside an open storage well. Children trace letters and numbers directly onto the slate surface, practising pre-writing strokes without the pressure of permanence — building confidence and muscle memory before transitioning to paper.",
    price: "₹1,699",
    priceNum: 1699,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_xwvo26xwvo26xwvo-BhQPgph5CgPFsxgK28rtlkdILSZ3BT.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut hinged box, dark slate chalkboard panel",
    skills: ["Pre-writing", "Letter tracing", "Fine motor", "Hand control"],
  },
];

const PRODUCTS_PER_PAGE = 8;

export function CollectionSection() {
  const { setIsCartOpen, totalItems } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  // Search state
  const [query, setQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = products.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const suggestions = query.trim().length > 0
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 6)
    : [];

  function openProduct(product: Product) {
    setSelectedProduct(product);
    setModalOpen(true);
  }

  function selectSuggestion(product: Product) {
    setQuery("");
    setSuggestionsOpen(false);
    setActiveIndex(-1);
    openProduct(product);
  }

  function goToPage(page: number) {
    setCurrentPage(page);
    // Scroll back to section top smoothly
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!suggestionsOpen || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = activeIndex >= 0 ? suggestions[activeIndex] : suggestions[0];
      if (target) selectSuggestion(target);
    } else if (e.key === "Escape") {
      setSuggestionsOpen(false);
      setActiveIndex(-1);
    }
  }

  const handleOutsideClick = useCallback((e: MouseEvent) => {
    if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
      setSuggestionsOpen(false);
      setActiveIndex(-1);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [handleOutsideClick]);

  return (
    <section ref={sectionRef} id="accessories" className="bg-background/88 px-6 py-20 md:px-12 lg:px-20">
      {/* Section header */}
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Featured Collections
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/75 font-serif">
            Handcrafted Montessori materials — built for discovery, designed for little hands.
          </p>
        </div>

        {/* Cart button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-secondary"
          aria-label="Open cart"
        >
          <ShoppingCart size={16} />
          <span className="hidden sm:inline">Cart</span>
          {totalItems > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Search bar */}
      <div ref={searchRef} className="relative mb-10 w-full max-w-xl">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-sm transition-all focus-within:border-foreground/30 focus-within:ring-2 focus-within:ring-foreground/10">
          <Search size={16} className="shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Search products, skills…"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            onChange={(e) => {
              setQuery(e.target.value);
              setSuggestionsOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => query.trim().length > 0 && setSuggestionsOpen(true)}
            onKeyDown={handleKeyDown}
            aria-label="Search products"
            aria-autocomplete="list"
            aria-expanded={suggestionsOpen && suggestions.length > 0}
          />
          {query.length > 0 && (
            <button
              onClick={() => { setQuery(""); setSuggestionsOpen(false); inputRef.current?.focus(); }}
              className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Suggestions dropdown */}
        {suggestionsOpen && suggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-border bg-background shadow-xl">
            <ul role="listbox" className="divide-y divide-border">
              {suggestions.map((product, i) => (
                <li
                  key={product.id}
                  role="option"
                  aria-selected={i === activeIndex}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => selectSuggestion(product)}
                  className={`flex cursor-pointer items-center gap-4 px-4 py-3 transition-colors ${
                    i === activeIndex ? "bg-secondary" : "hover:bg-secondary/60"
                  }`}
                >
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-secondary">
                    <FadeImage src={product.image} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-foreground/70 font-serif">{product.ageRange}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-foreground">{product.price}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border bg-secondary/40 px-4 py-2">
              <p className="text-sm text-foreground/70 font-serif">
                Press{" "}
                <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px]">Enter</kbd>
                {" "}to open first result &nbsp;·&nbsp;{" "}
                <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px]">↑↓</kbd>
                {" "}to navigate
              </p>
            </div>
          </div>
        )}

        {suggestionsOpen && query.trim().length > 0 && suggestions.length === 0 && (
          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-2xl border border-border bg-background px-4 py-5 text-center shadow-xl">
            <p className="text-sm text-foreground/70 font-serif">No products found for &ldquo;{query}&rdquo;</p>
          </div>
        )}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
        {paginatedProducts.map((product) => (
          <button
            key={product.id}
            onClick={() => openProduct(product)}
            className="group flex flex-col text-left"
            aria-label={`View details for ${product.name}`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-secondary">
              <FadeImage
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle dark veil on hover */}
              <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/15" />

              {/* Plus button — bottom-right corner, covers watermark */}
              <div
                className="absolute bottom-2.5 right-2.5 flex size-12 items-center justify-center rounded-full border-2 border-white/90 bg-black/25 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#c8873a] group-hover:bg-[#c8873a] group-hover:shadow-[0_6px_24px_rgba(200,135,58,0.55)]"
                aria-hidden="true"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:rotate-90"
                >
                  <line x1="8" y1="1" x2="8" y2="15" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="1" y1="8" x2="15" y2="8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold leading-snug text-foreground">
                  {product.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-foreground/65 font-serif">
                  {product.description}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-foreground">{product.price}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-8">
        {/* Left: count info */}
        <p className="text-xs text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}–{Math.min(currentPage * PRODUCTS_PER_PAGE, products.length)}
          </span>{" "}
          of{" "}
          <span className="font-medium text-foreground">{products.length}</span> products
        </p>

        {/* Right: prev / page numbers / next */}
        <div className="flex items-center gap-1">
          {/* Prev */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex size-9 items-center justify-center rounded-full border border-border text-sm text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Previous page"
          >
            <ChevronLeft size={15} />
          </button>

          {/* Page numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`flex size-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                page === currentPage
                  ? "bg-foreground text-background"
                  : "border border-border text-foreground hover:bg-secondary"
              }`}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          ))}

          {/* Next */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex size-9 items-center justify-center rounded-full border border-border text-sm text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Next page"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Product detail modal */}
      <ProductModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
