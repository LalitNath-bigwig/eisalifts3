/** Copy for /home-lifts, from the "EISA Lifts - Home Lifts" content brief. */

const img = (name: string) => `/img/residential/${name}.jpg`;

export const homeLiftTypes = [
  {
    name: "Compact Home Lifts",
    text: "A small lift for home use where every square foot counts. It works well as a 2 person small lift beside a staircase, in a corner or in a duplex.",
    image: img("home-lift-lobby"),
    alt: "A compact lift landing with stainless steel doors beside a timber-slatted wall",
    position: "object-left",
  },
  {
    name: "Luxury Home Lifts",
    text: "Refined finishes, elegant lighting and detailed cabin design for villas and premium residences.",
    image: img("onyx-cabin"),
    alt: "An open lift cabin with mirrored steel walls, framed in backlit onyx",
  },
  {
    name: "Glass Home Lifts",
    text: "A glass home elevator brings in light and opens up your interiors. A glass lift for home is ideal near staircases, atriums and double-height spaces.",
    image: img("glass-atrium-lift"),
    alt: "Glass lift shafts rising through a sunlit atrium",
  },
  {
    name: "Hydraulic Home Lifts",
    text: "A hydraulic lift for home offers smooth, steady travel and suits low-rise houses. We will advise whether hydraulic or electric drive is better for your site.",
    image: img("lift-core-spiral"),
    alt: "Looking up a lift core at the cars, rails and machinery",
  },
  {
    name: "Custom-Designed Home Lifts",
    text: "Cabin size, shape, doors and finishes planned around your home and taste.",
    image: img("villa-lift-gold"),
    alt: "Gold-finished lift doors beside a marble staircase and potted palms",
  },
];

export const designedAround = [
  { title: "Lifts for Small Spaces", text: "Small elevators for homes make use of tight areas. A shaftless home elevator may suit sites where building a full shaft is not practical." },
  { title: "Solutions for Multi-Storey Homes", text: "Connect basement, living floors and terrace with residential home elevators planned for your number of stops." },
  { title: "New Home Lift Installations", text: "Building a new house? Plan the lift early so the shaft, power and finishes come together neatly." },
  { title: "Home Lifts for Existing Buildings", text: "Indoor lifts for homes can often be added to finished houses after a site survey checks structure and space." },
];

export const homeFeatures = [
  { title: "Space-Efficient Design", text: "A slim footprint leaves more room for living." },
  { title: "Smooth and Quiet Operation", text: "Gentle starts and stops, without disturbing the household." },
  { title: "User-Friendly Controls", text: "Clear, easy buttons that children and elders can understand." },
  { title: "Energy-Efficient Performance", text: "An electric home lift or electric home elevator designed for sensible power use. A single phase lift for home runs on a household connection, subject to model and load." },
  { title: "Customisable Interiors", text: "Choose walls, lighting, flooring and handrails to match your decor." },
];

export const materials = [
  { name: "Premium Stainless Steel Finishes", text: "Hairline, mirror or coloured stainless steel for a clean, lasting look.", image: "/img/mrl.jpg", alt: "Brushed stainless steel lift doors set into wood panelling" },
  { name: "Glass and Transparent Panels", text: "Safety glass panels for open views and a lighter feel.", image: img("apartment-glass-lifts"), alt: "Glass lift cars running up the atrium of a residential building" },
  { name: "Durable Flooring Options", text: "Hard-wearing, slip-resistant choices for daily use.", image: img("cabin-interior"), alt: "A warmly lit lift cabin with a polished stone floor" },
  { name: "Custom Cabin Interiors", text: "Wood textures, laminates, designer ceilings and more.", image: img("wood-panel-buttons"), alt: "Lit lift buttons set into a dark wood-finished panel" },
  { name: "Built for Long-Term Performance", text: "Components selected for reliability and supported by regular servicing.", image: "/img/welding.jpg", alt: "A welder fabricating a steel part" },
];

export const safety = [
  { title: "Emergency Alarm System", text: "Alerts others in the home at the press of a button." },
  { title: "Automatic Rescue Device", text: "During a power cut, it brings the cabin to a landing so passengers can step out." },
  { title: "Door Safety Sensors", text: "Detect obstructions and help prevent doors closing on people or objects." },
  { title: "Emergency Communication System", text: "Lets a passenger call for help from inside the cabin." },
  { title: "Overload Protection", text: "Stops the lift from running when the weight limit is exceeded." },
];

export const planningSteps = [
  { title: "Understanding Your Space and Requirements", text: "We visit, measure and discuss who will use the lift." },
  { title: "Lift Design and Customisation", text: "You approve the home lift size, layout and finishes before production." },
  { title: "Manufacturing Your Home Lift", text: "Your lift is built to the approved drawing." },
  { title: "Professional Installation", text: "Trained technicians install it with care for your home." },
  { title: "Testing and Quality Checks", text: "Safety devices, levelling and load are checked before handover." },
  { title: "After-Sales Support and Maintenance", text: "Scheduled servicing and support keep your lift in good condition." },
];

export const buildSteps = [
  { title: "Engineering and Design", text: "Site measurements become detailed technical drawings." },
  { title: "Precision Manufacturing", text: "The cabin, frame and doors are fabricated to those drawings." },
  { title: "Component Selection", text: "Drive, controls and safety parts are matched to your load and travel height." },
  { title: "Assembly and Finishing", text: "Parts are assembled, finished and inspected." },
  { title: "Quality and Safety Testing", text: "Operation and safety functions are tested before and after installation." },
];

export const whyChoose = [
  { title: "Solutions for Every Home Layout", text: "From a personal lift for home to a multi-floor family elevator." },
  { title: "Custom Manufacturing Capabilities", text: "Lifts built to suit different sizes, situations and locations." },
  { title: "Focus on Safety and Quality", text: "Safety checks are part of every stage." },
  { title: "Space-Saving Lift Designs", text: "More convenience from less floor area." },
  { title: "Complete Service and Support", text: "One team for design, installation and maintenance." },
];

/**
 * The brief leaves five figures as placeholders: [minimum footprint], [starting price],
 * [number] floors, [timeframe] and [service interval]. Those sentences are left out
 * below until EISA confirms the figures. Add them back here when they are known.
 */
export const homeFaqs = [
  {
    q: "How much space is required for a home lift?",
    a: "It depends on the model, capacity and drive type. A site survey confirms the exact space, pit and headroom.",
  },
  {
    q: "How much does a home lift cost?",
    a: "The cost of lift for home in India depends on capacity, floors, drive type, finishes and civil work. If you are comparing the 2 person lift for home price in India, the 2 person small lift for home price in India or the small lift for home price in India, ask for a written quote that lists installation, taxes and maintenance. When looking for the cheapest home lift price in India, compare safety features and service too.",
  },
  {
    q: "Can a lift be installed in an existing house?",
    a: "Often, yes. We check the structure, available space and power supply first.",
  },
  {
    q: "How many floors can a home lift serve?",
    a: "It depends on the model. Tell us how many floors your home has and we will recommend a lift that serves them.",
  },
  {
    q: "Which type of home lift is best for a small house?",
    a: "A compact or shaftless model is usually worth considering. The right choice follows the site survey.",
  },
  {
    q: "How long does home lift installation take?",
    a: "Installation starts once the site is ready, and we confirm the timeline after the site survey. Manufacturing time is separate.",
  },
  {
    q: "What safety features are included in home lifts?",
    a: "An emergency alarm, automatic rescue device, door sensors, communication system and overload protection.",
  },
  {
    q: "What maintenance does a home lift require?",
    a: "Regular servicing by trained technicians, covering doors, controls, drive and safety devices.",
  },
];
