/** Copy for /villa-lifts, from the "EISA Lifts - Villa Lifts" content brief. */

const img = (name: string) => `/img/residential/${name}.jpg`;

export const villaLiftTypes = [
  {
    name: "Luxury Glass Villa Lifts",
    text: "Add a distinctive architectural element to your villa with glass lift designs. Transparent panels create an open visual experience while allowing the lift to complement contemporary interiors.",
    image: img("glass-atrium-lift"),
    alt: "Glass lift shafts rising through a sunlit atrium",
  },
  {
    name: "Panoramic Villa Lifts",
    text: "Bring a wider view into your everyday journey. These lifts can become a striking feature in villas with open spaces, scenic surroundings or distinctive architectural layouts.",
    image: "/img/capsule.jpg",
    alt: "Two gold and white capsule lifts with curved glass windows rising through an atrium",
  },
  {
    name: "Compact Villa Lifts",
    text: "Make vertical movement convenient without giving up valuable floor space. Planned around the available dimensions and the specific requirements of your property.",
    image: img("home-lift-lobby"),
    alt: "A compact lift landing with stainless steel doors beside a timber-slatted wall",
    position: "object-left",
  },
  {
    name: "Custom-Designed Villa Lifts",
    text: "When standard dimensions or designs do not meet your expectations, we manufacture villa lifts to your preferred dimensions, finishes and functional requirements.",
    image: img("onyx-cabin"),
    alt: "An open lift cabin with mirrored steel walls, framed in backlit onyx",
  },
  {
    name: "Indoor and Outdoor Villa Lifts",
    text: "Integrated into your interiors or positioned outside your villa, we explore configurations based on the building structure, available space and installation conditions.",
    image: img("apartment-glass-lifts"),
    alt: "Glass lift cars running up the atrium of a residential building",
  },
];

export const complements = [
  { title: "Custom Cabin Sizes and Dimensions", text: "We plan cabin dimensions around the available space, intended usage and structural conditions of your villa." },
  { title: "Elegant Cabin Interiors", text: "From contemporary aesthetics to understated luxury, cabin interiors are planned around your preferences and your home’s overall design." },
  { title: "Glass, Metal and Premium Finishes", text: "Explore different material combinations and surface finishes to create a lift that fits your villa’s interior theme." },
  { title: "Customised Doors and Entrance Designs", text: "Door styles, finishes and entrance configurations can be selected for a consistent appearance across every floor." },
  { title: "Lift Designs for Unique Villa Layouts", text: "Sloping layouts, limited installation areas and architectural restrictions need careful planning. We work around them to develop a suitable solution." },
];

export const villaFeatures = [
  { title: "Smooth and Silent Operation", text: "Lift systems selected and configured to support smooth, controlled movement for a more comfortable ride." },
  { title: "Space-Efficient Engineering", text: "Configurations planned around your property’s dimensions and structural requirements make better use of available space." },
  { title: "Energy-Efficient Performance", text: "Lift systems designed with energy consumption in mind, helping support efficient everyday operation." },
  { title: "Smart Lift Controls", text: "User-friendly controls make selecting floors and using your villa lift straightforward." },
  { title: "Comfortable and Convenient Access", text: "Thoughtful cabin layouts, accessible controls and suitable entrances make everyday use easier." },
];

export const villaMaterials = [
  { name: "Premium Stainless Steel", text: "A clean, contemporary appearance, available in different finishes to complement modern villa interiors.", image: "/img/mrl.jpg", alt: "Brushed stainless steel lift doors set into wood panelling" },
  { name: "Toughened Glass Panels", text: "Glass elements create an open, elegant effect, suited to designs where transparency and visibility matter.", image: img("glass-atrium-lift"), alt: "Glass lift shafts rising through a sunlit atrium" },
  { name: "Luxury Cabin Flooring", text: "Flooring finishes that complement your cabin interiors while considering durability, maintenance and everyday use.", image: img("cabin-interior"), alt: "A warmly lit lift cabin with a polished stone floor" },
  { name: "Custom Lighting and Interior Finishes", text: "Lighting, ceiling details and decorative finishes bring the cabin design together for a more refined appearance.", image: img("cabin-handrail"), alt: "A lift cabin with a backlit perforated ceiling, glass walls and a steel handrail" },
  { name: "Durable Doors and Fixtures", text: "Door finishes, cabin fixtures and other components selected to balance visual appeal with practical everyday use.", image: img("lift-doors-pair"), alt: "Two dark steel lift doors set into a red wall" },
];

export const villaSafety = [
  { title: "Automatic Rescue Device", text: "Where included in the selected configuration, it helps facilitate passenger evacuation during a power interruption." },
  { title: "Emergency Alarm System", text: "Gives passengers a way to alert others if assistance is required inside the lift." },
  { title: "Door Safety Sensors", text: "Help detect obstructions and support safer door operation." },
  { title: "Overload Protection", text: "Helps prevent the lift from operating when the permitted carrying capacity is exceeded." },
  { title: "Emergency Communication System", text: "Allows passengers to seek assistance if an unexpected situation occurs." },
];

export const spaces = [
  { title: "Villa Lifts for New Construction", text: "Planning a lift during construction gives more flexibility over shaft dimensions, entrances, structural provisions and lift placement." },
  { title: "Lift Installation in Existing Villas", text: "A lift can also be explored for an existing property, once the installation area, structural feasibility and required modifications are assessed." },
  { title: "Lifts for Limited Shaft Spaces", text: "Where space is restricted, suitable configurations can be evaluated to make better use of the available area." },
  { title: "Multi-Floor Villa Lift Solutions", text: "Connect every level of your villa with a lift planned for the number of floors, travel requirements and building layout." },
  { title: "Indoor and Outdoor Installation Options", text: "Choose a location based on your property’s architecture, accessibility requirements and environmental conditions." },
];

export const engineeringSteps = [
  { title: "Understanding Your Villa’s Requirements", text: "Layout, number of floors, available space, design preferences and intended lift usage." },
  { title: "Design and Engineering", text: "We work out the configuration, dimensions and technical requirements for your villa." },
  { title: "Material and Component Selection", text: "Materials, finishes and components chosen to suit the design and operational requirements." },
  { title: "Precision Manufacturing", text: "Focused on component accuracy, assembly requirements and the specifications set at the design stage." },
  { title: "Assembly and Finishing", text: "Components are assembled and finished to the planned configuration, with attention to cabin appearance and detail." },
  { title: "Quality and Safety Testing", text: "Applicable inspections and testing verify operation and safety requirements before handover." },
];

export const projectSteps = [
  { title: "Site Inspection and Measurements", text: "We assess the available installation space, building structure and site conditions to understand the project’s requirements." },
  { title: "Lift Planning and Design", text: "Based on the site assessment, we work on a suitable configuration, cabin dimensions, finishes and technical specifications." },
  { title: "Manufacturing and Customisation", text: "Once the design is finalised, manufacturing and customisation are carried out to the approved requirements." },
  { title: "Professional Installation", text: "Our installation team positions, assembles and integrates the lift system at your property." },
  { title: "Testing and Commissioning", text: "The installed lift is inspected and tested against applicable operational and safety requirements before handover." },
  { title: "Maintenance and After-Sales Support", text: "Regular maintenance and technical support help maintain the lift’s performance and reliability over time." },
];

export const villaWhyChoose = [
  { title: "Lifts Manufactured Around Your Requirements", text: "We consider your layout, preferred dimensions and functional needs rather than relying on a single standard configuration." },
  { title: "Custom Solutions for Every Space", text: "From compact installation areas to spacious architectural layouts, we explore configurations suited to different building conditions." },
  { title: "Premium Design and Finishing Options", text: "Choose from different cabin styles, materials and finishes to create a lift that complements your villa." },
  { title: "Safety-Focused Engineering", text: "Appropriate safety provisions, component specifications and operational requirements are considered throughout planning." },
  { title: "Complete Installation and Support", text: "From consultation and site assessment to installation and maintenance, we support every stage of your project." },
];

export const villaFaqs = [
  {
    q: "Which type of lift is best for a luxury villa?",
    a: "The right villa lift depends on your available space, number of floors, architectural design and personal preferences. Glass, panoramic and customised residential lifts are some options worth exploring.",
  },
  {
    q: "Can a villa lift be customised to match the interior?",
    a: "Yes. Cabin dimensions, materials, colours, lighting and interior finishes can be planned according to the selected lift configuration and your villa’s design.",
  },
  {
    q: "How much space is required for a villa lift?",
    a: "Space requirements depend on the lift type, cabin dimensions, capacity, technology and installation configuration. A site assessment helps determine the space required.",
  },
  {
    q: "Can a lift be installed in an existing villa?",
    a: "Yes, a lift may be installed in an existing villa, subject to structural feasibility, available space and any necessary building modifications.",
  },
  {
    q: "How many floors can a villa lift serve?",
    a: "The number of floors depends on the selected lift system, travel height, technical specifications and building requirements.",
  },
  {
    q: "Are glass lifts suitable for villas?",
    a: "Glass lifts can be a suitable option where aesthetics, visibility and architectural integration are important. The glass specification and lift design must meet the applicable safety requirements.",
  },
  {
    q: "How much does a villa lift cost?",
    a: "Villa lift costs vary according to the lift type, number of floors, capacity, cabin dimensions, materials, customisation and installation conditions. Contact our team for a project-specific quotation.",
  },
  {
    q: "How long does it take to manufacture and install a villa lift?",
    a: "The timeline depends on the design complexity, customisation, site readiness, manufacturing requirements and installation conditions. A more accurate timeline can be shared after assessing your project.",
  },
];
