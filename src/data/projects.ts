export interface Project {
  title: string;
  subtitle: string;
  category?: string;
  problem: string;
  solution: string;
  impact: string;
  description: string;
  tags: string[];
  features: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  year: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Blockchain-Based Carbon Credit Tokenization and Carbon Off-Set Platform',
    subtitle: 'Blockchain · Full-Stack · ERC-1155 · Solidity · IPFS · Web3',
    category: 'Blockchain Platform',
    problem: 'Traditional carbon markets lack verifiable ownership, transparent credit retirement, and protection against double counting.',
    solution: 'Engineered a full-stack tokenization platform with 2 ERC-1155 smart contracts, IPFS metadata storage, 10+ RESTful APIs, and automated NFT certificate generation.',
    impact: 'Enables end-to-end verifiable carbon credit ownership, retirement tracking, and QR-based public verification without double counting.',
    description: 'A full-stack blockchain platform supporting 3 user roles and end-to-end carbon credit tokenization workflows. Engineered 2 ERC-1155 smart contracts for token issuance, transfer, and retirement with IPFS metadata storage and QR-based public verification.',
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Solidity', 'Hardhat', 'IPFS', 'JWT Authentication', 'Material UI'],
    features: [
      'Developed a full-stack blockchain platform supporting 3 user roles and end-to-end carbon credit tokenization workflows',
      'Implemented secure 10+ RESTful APIs and NoSQL database operations supporting complex business workflows, data analysis requirements, and secure communication between frontend and backend systems',
      'Engineered 2 ERC-1155 smart contracts for token issuance, transfer, and retirement, preventing double counting and ensuring verifiable carbon credit ownership',
      'Integrated IPFS-based decentralized metadata storage, automated NFT certificate generation, and QR-based public verification linked to retired carbon credits',
    ],
    github: 'https://github.com/harshvardhan2709',
    featured: true,
    year: '2025 - 2026',
  },
  {
    title: 'FotoOwl Gallery — Cross-Platform Mobile Photo Discovery App',
    subtitle: 'Mobile · React Native · Expo SDK 57 · NativeWind · Zustand',
    category: 'Mobile Application',
    problem: 'Mobile gallery applications often face performance bottlenecks with infinite scroll pagination, image state management, multi-user local data isolation, and UI latency during rapid search and filtering.',
    solution: 'Built a high-performance cross-platform mobile gallery app with React Native, Expo SDK 57, and Zustand. Integrated Lorem Picsum REST API with 300ms debounced search, initial-range author filters, alphabetical sorting, per-user scoped favorites persistence via AsyncStorage, high-res lightbox viewer, and native gallery downloading/social sharing.',
    impact: 'Engineered zero-lag search filtering, seamless multi-user session & favorites isolation, infinite scroll batch deduplication, and direct native device media library & social sheet integration.',
    description: 'A production-ready cross-platform mobile image gallery app built with React Native, Expo SDK 57, Expo Router, NativeWind, and Zustand. Features gated session authentication, 2-column grid infinite scrolling using Lorem Picsum REST API, debounced search, author initial filters (A-M, N-Z), per-user scoped favorites persistence, full-screen lightbox, native photo saving, and native social sharing.',
    tags: ['React Native', 'Expo SDK 57', 'Expo Router', 'TypeScript', 'NativeWind', 'Zustand', 'AsyncStorage', 'REST API', 'React Native Reanimated'],
    features: [
      'Implemented persistent session authentication with RFC email validation, multi-user directory storage, and gated tab routing',
      'Engineered a 2-column grid gallery with infinite scrolling, 20-image batch fetch concurrency guards, and Set deduplication',
      'Designed multi-faceted search & filtering: 300ms debounced search, author initial range filters (A-M, N-Z), and A-Z/Z-A sorting',
      'Built a per-user scoped favorites system (@fotowl/favorites_<email>) with instant cross-screen optimistic UI synchronization',
      'Integrated native media library downloads via Expo FileSystem & MediaLibrary and native share sheet via Expo Sharing',
    ],
    github: 'https://github.com/harshvardhan2709/FotoOwlGallery',
    featured: true,
    year: '2026',
  },
  {
    title: 'Cross-Platform Offline Music Player and Audio Application',
    subtitle: 'Mobile · React Native · Expo · SQLite · NativeWind · Groq AI',
    category: 'Mobile Application',
    problem: 'Mobile music audio applications struggle with offline metadata performance, smart offline recommendations, and fast local file sharing.',
    solution: 'Built a local-first React Native app with SQLite metadata indexing for 4000+ songs, Groq API (Llama 3.3 70B) AI genre classification, and TCP socket P2P file transfer.',
    impact: 'Delivered zero-latency offline playback, AI playlist auto-generation with local caching fallback, and high-speed offline peer-to-peer song transfer.',
    description: 'A local-first cross-platform music player supporting offline playback and playlist management for 2000+ song libraries, indexed SQLite metadata storage for 4000+ songs, AI playlist generation via Llama 3.3 70B (Groq API), and TCP socket P2P transfer.',
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'NativeWind', 'Groq API', 'Llama 3.3 70B', 'Virtualization', 'TCP Sockets', 'P2P Sharing'],
    features: [
      'Developed a local-first cross-platform music player supporting offline playback, playlist management, and media indexing for libraries containing 2000+ songs',
      'Designed a SQLite-based metadata management system with indexed storage, caching, and streamlined query execution for large music libraries containing 4000+ songs',
      'Integrated AI-based genre classification using the Llama 3.3 70B model (Groq API) to auto-generate playlists, with local fallback and caching for offline reliability',
      'Optimized large music-library rendering using React Native FlatList with virtualization, pagination, and efficient item rendering, reducing UI lag and improving scrolling performance for libraries containing 4000+ songs',
      'Built a peer-to-peer music sharing system using TCP sockets and QR-based device pairing for secure high-speed offline file transfer',
    ],
    github: 'https://github.com/harshvardhan2709/msick',
    featured: true,
    year: '2025',
  },
  {
    title: 'Movies Website',
    subtitle: 'Full-Stack · MERN · API Integration',
    category: 'Full-Stack Web',
    problem: 'Users needed a streamlined way to discover, search, and save movies with personalized watchlists.',
    solution: 'Built a full-stack movie discovery platform with TMDB API integration, user authentication, and a persistent watchlist system backed by MongoDB.',
    impact: 'Handled API rate limiting, implemented caching strategies, and delivered a responsive, performant UI.',
    description: 'A full-stack movie discovery application integrating the TMDB API with a custom Node.js backend for authentication and user data persistence. Features include search, filtering, and a personalized watchlist system.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'TMDB API'],
    features: [
      'TMDB API integration with smart caching',
      'User authentication and authorization',
      'Persistent watchlist with MongoDB',
      'Responsive search and filtering',
    ],
    github: 'https://github.com/harshvardhan2709/Movies-Website',
    demo: 'https://github.com/harshvardhan2709/Movies-Website',
    year: '2025',
  },
  {
    title: 'Getlancer',
    subtitle: 'Marketplace · Role-Based · Team Project',
    category: 'Web Marketplace',
    problem: 'Freelancers and clients needed a platform with clear role separation and streamlined workflows.',
    solution: 'Developed a freelance marketplace with role-based dashboards for clients and freelancers, complete with authentication and project management flows.',
    impact: 'Designed the client-side dashboard architecture and authentication system, managing state across multiple user roles.',
    description: 'A freelance marketplace platform featuring role-based dashboards, secure authentication, and project management capabilities. Built collaboratively with a team — led frontend development for the client dashboard and auth flows.',
    tags: ['React', 'Tailwind CSS', 'MongoDB', 'Express', 'Auth'],
    features: [
      'Role-based dashboards (client/freelancer)',
      'Secure authentication flow',
      'Project management interface',
      'Responsive Tailwind CSS design',
    ],
    github: 'https://github.com/prathmesh796/getlancer',
    year: '2024',
  },
  {
    title: 'IoT Gate Control App',
    subtitle: 'Mobile · React Native · IoT',
    category: 'Mobile · IoT',
    problem: 'Managing physical access control for IoT-connected gates required a mobile solution with multi-level permissions.',
    solution: 'Built a React Native mobile application with three-tier role-based access (Super Admin, Admin, User) and REST API integration for real-time gate control.',
    impact: 'Implemented secure token-based authentication with AsyncStorage and role-based permission handling across the mobile app.',
    description: 'A React Native mobile application for controlling IoT-connected gates with three-tier access control. Features include real-time gate status, role-based permissions, and secure API token management.',
    tags: ['React Native', 'IoT', 'REST API', 'AsyncStorage'],
    features: [
      'Three-tier role-based access control',
      'Real-time IoT gate status monitoring',
      'Secure token-based authentication',
      'Cross-platform mobile deployment',
    ],
    github: 'https://github.com/vishu-2004/IoT-Gate-Control-and-Access-management-app',
    year: '2024',
  },
  {
    title: 'Monopoly Ultimate Banking — Virtual Companion Unit',
    subtitle: 'Mobile · React Native · Expo SDK 57 · TypeScript · AsyncStorage',
    category: 'Mobile Application',
    problem: 'The physical Monopoly Ultimate Banking electronic unit is prone to battery failures, input friction, and lacks intuitive transaction tracking, undo capabilities, or visual board auditing.',
    solution: 'Engineered an offline-first mobile banking companion mapped to the authoritative 36-space UK physical board. Features 2–8 player registration, dynamic 5-level rent meters, automated colour-set completion bonuses, interactive £20-increment auctions, 23 Event Cards engine, debt liquidation, and transaction-aware undo.',
    impact: 'Replaces the electronic physical unit with an interactive digital console supporting full state persistence via AsyncStorage, bankruptcy/winner calculations, and zero-latency board tracking.',
    description: 'A modern, offline-first digital banking companion app for physical Monopoly Ultimate Banking (UK Edition). Tracks digital balances, property deeds, dynamic 5-level rent escalation, auctions, event card draws, location space flights, debt liquidation, and transaction histories while players use their physical board, dice, and tokens.',
    tags: ['React Native', 'Expo SDK 57', 'Expo Router', 'TypeScript', 'AsyncStorage', 'State Machine', 'Offline-First'],
    features: [
      'Authoritative 36-space UK physical board map with interactive deed details and live player token tracking',
      'Dynamic 5-level rent escalation engine with colour-set completion bonuses and automated transfers',
      'Interactive £20-increment auction engine with bid validation and jailed player exclusion',
      'Deterministic 23-card Ultimate Banking Event engine with top-draw and bottom-recycle deck mechanics',
      'Automated debt resolution, property liquidation at purchase value, and transaction-aware undo support',
      'Full game session state persistence via AsyncStorage after every turn and mutation',
    ],
    github: 'https://github.com/harshvardhan2709/monopoly-bank',
    year: '2026',
  },
  {
    title: 'Urban Plate – Restaurant Billing & POS System',
    subtitle: 'Full-Stack · Restaurant POS · React.js · Node.js · Express.js · MongoDB',
    category: 'Full-Stack Web',
    problem: 'Restaurants need a streamlined, commercial-grade billing and POS system to manage dining tables, orders, split payments, and compliant GST invoicing.',
    solution: 'Built a commercial-grade Restaurant Billing and Point of Sale (POS) application with dual-role authentication, dining table and order management, automated 5% GST calculations, thermal receipt printing, and financial analytics.',
    impact: 'Streamlines end-to-end restaurant operations from order processing and flexible payment settlement to CSV sales report exports and role-based access control.',
    description: 'A commercial-grade Restaurant Billing and Point of Sale (POS) application designed for restaurant operations. It provides streamlined billing, dining table management, order processing, flexible payment settlement, and automated Indian GST calculations.',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Authentication', 'Axios', 'Recharts'],
    features: [
      'Dual-role authentication (Admin and Cashier)',
      'Restaurant floor and table management',
      'Dine-in and takeaway order management',
      'Dynamic menu and item management',
      'Automated 5% GST calculation (2.5% CGST + 2.5% SGST)',
      'Multiple payment methods: Cash, UPI, Card, and Split Payment',
      'Thermal invoice printing (80mm receipts)',
      'Bill history and invoice management',
      'Financial analytics and sales reporting',
      'CSV sales report export',
      'Role-based access control and backend security',
    ],
    demo: 'https://restaurant-billing-self.vercel.app/login',
    year: '2026',
  },
];

