// Default resume content, extracted from Shubham_Resume_2026.pptx.
// Use **double asterisks** for bold and [text](url) for links.
// The page's "Save to GitHub" button rewrites this file; edits not yet saved live only in the browser.
window.DEFAULT_RESUME = {
  lastUpdated: (() => { const now = new Date(); return `${String(now.getDate()).padStart(2, "0")} ${now.toLocaleString("en-GB", { month: "short" })}, ${now.getFullYear()}`; })(),
  page1Jobs: 5,
  fontSize: 7.6,
  name: "Shubham Singhal",
  summary:
    "**Mobile Engineering Specialist** with 8+ years of experience building high-impact cross-platform mobile applications and mobile SDKs using Flutter, iOS (UIKit & SwiftUI), and Android (Jetpack Compose & XML) - with proven success in fintech and enterprise domains.",
  contact: [
    { label: "Mobile", value: "+91-9254715136", href: "tel:+919254715136" },
    { label: "Email", value: "shubham61722@gmail.com", href: "mailto:shubham61722@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/shubhamsinghal06", href: "https://linkedin.com/in/shubhamsinghal06" },
    { label: "Location", value: "Sonipat, Haryana, India | Open to Remote Work or Relocation to Delhi, Noida, Gurgaon", href: "" }
  ],
  domains: [
    "FinTech & Banking",
    "Insurance",
    "E-commerce & Retail",
    "Logistics & Supply Chain",
    "Healthcare & Healthtech"
  ],
  skills: [
    { label: "Languages & Platforms", value: "Dart, Kotlin, Swift, Java, XML" },
    { label: "Mobile Frameworks", value: "Flutter, SwiftUI, UIKit, Jetpack Compose" },
    { label: "Architecture & Principles", value: "OOP, SOLID, MVVM, Clean Architecture, TDD" },
    { label: "State Management", value: "Bloc, Provider" },
    { label: "Testing", value: "Unit Tests, Bloc Tests, Repository Tests, Widget Tests, TDD" },
    { label: "CI/CD & DevOps", value: "Fastlane, Jenkins, GitHub Actions, TestFlight, Azure DevOps" },
    { label: "SDK Distribution", value: "CocoaPods, Swift Package Manager, Maven Central, pub.dev" },
    { label: "APIs & Backend Integration", value: "REST, GraphQL, WooCommerce Serverless" },
    { label: "Databases & Storage", value: "SQLite, Hive, Firestore" },
    { label: "Cloud & Analytics", value: "Firebase, Adobe Target, Adobe Analytics, Decibel SDK" },
    { label: "Version Control", value: "GitHub, Bitbucket, Azure Repos" },
    { label: "UI/UX & Accessibility", value: "Pixel-perfect Design, Adaptive Layouts, VoiceOver, TalkBack, Figma, Zeplin" },
    { label: "Device Features", value: "Video/Audio Playback, Image Processing, BLE, Haptic Feedback" },
    { label: "Real-Time Communication", value: "Sockets, Firestore Listeners, ConnectyCube, Quickblox" },
    { label: "Payment Integration", value: "Razorpay, Paytm, Stripe, Ubiz" },
    { label: "Maps & Location", value: "Google Maps, Polylines" },
    { label: "File Handling", value: "CSV Export, PDF Generation" },
    { label: "Multithreading", value: "Isolate (Dart), Coroutines (Kotlin), DispatchQueue (Swift)" },
    { label: "Dev Tools", value: "Dart DevTools, Flutter Inspector" },
    { label: "AI & Developer Tools", value: "Claude Code, Cursor, GitHub Copilot, AI-Assisted Software Development, AI-Driven SDLC, Prompt Engineering" },
    { label: "Conversational UI", value: "Dialogflow, Chatbot" }
  ],
  education: [
    {
      school: "Deenbandhu Chhotu Ram University",
      period: "2019 - 2021",
      lines: ["Course: Master of Business Administration", "Specialisation: International Business", "CGPA: 5.95"]
    },
    {
      school: "Deenbandhu Chhotu Ram University",
      period: "2014 - 2018",
      lines: ["Course: B.Tech", "Specialisation: Computer Science Engineering", "Result: 7.41"]
    },
    {
      school: "Bright Scholar Senior Secondary School",
      period: "",
      lines: ["12th (CBSE): 86.2% | Year: 2014", "10th (CBSE): 9.2 CGPA | Year: 2012"]
    }
  ],
  experience: [
    {
      company: "Tide",
      period: "01/09/2025 - 06/02/2027",
      designation: "Engineer, Mobile - 3",
      achievements: [
        "Led the implementation and rollout of **UPI Payments** across all billing flows, expanding payment capabilities.",
        "Built & Deployed the **Multi-Payment Page**, enabling a seamless billing experience with multiple payment options.",
        "Delivered **Business Phone Number (eSIM)** capabilities, including provisioning, number porting, and Data Boost.",
        "Worked on **Subscription** features, including **Plan Upgrades & Downgrades**, enhancing subscription management.",
        "Leveraged **Backend-for-Frontend (BFF)** services to deliver dynamic **Server-Driven UI (SDUI)** and remotely configurable content.",
        "Contributed to **BFF and MPO** implementation, supporting scalable backend integration and flexible payment experiences.",
        "Adopted an **AI-driven SDLC** approach, integrating AI-assisted workflows into day-to-day software development.",
        "Leveraged **Claude Code** and **Cursor** to accelerate development, streamline refactoring, and improve engineering productivity.",
        "Collaborated with cross-functional teams to deliver **scalable, high-quality** mobile billing solutions."
      ],
      location: "Delhi (Remote)"
    },
    {
      company: "Bread Financial",
      period: "01/07/2025 - 31/08/2025",
      designation: "Engineer 3",
      achievements: [
        "Provided **Technical Leadership** and **Architectural Oversight** across multiple iOS and Android mobile teams.",
        "Acted as the **Gatekeeper for the Mobile Codebase**, ensuring engineering quality, consistency, and scalability.",
        "Served as the **Escalation Point** for **High-Priority Issues** that required deeper technical investigation beyond individual team engineers.",
        "Led **Mentoring** and **Onboarding** of engineers, serving as a **Go-to Expert** for **System Architecture**, **Application Flows**, and **Integration Patterns**.",
        "Addressed critical **Technical Debt** to improve the **CI/CD Process** and enhance **Development Efficiency**."
      ],
      location: "Bangalore (Remote)"
    },
    {
      company: "Bread Financial",
      period: "25/09/2023 - 30/06/2025",
      designation: "Engineer 2",
      achievements: [
        "Solely **Developed** and **Delivered** a **High-Impact Mobile SDK** across iOS and Android, enabling new revenue streams. Built the iOS SDK using **Swift**, **UIKit**, and **SwiftUI**, distributed through **CocoaPods** and **Swift Package Manager**; built the Android SDK using **Kotlin**, **Jetpack Compose**, and **XML-based UI**, distributed through **Maven Central**.",
        "**Received the Hall of Fame Award (2025)** for exceptional contributions throughout 2024, along with the **Q3 Department Award (2024)** and **7 Consecutive Monthly Associate Recognitions** for consistent performance and dedication.",
        "**Spearheaded Solution Documentation and Feature Requirements**, translating functional needs into technical solutions and supporting seamless integration of new mobile application features.",
        "**Established Comprehensive Mobile Development Guidelines** covering **Engineer Onboarding**, **Coding Standards**, **Git Pre-PR Checklists**, **Deployment Workflows**, and **Team Collaboration Processes**, ensuring consistency across development teams.",
        "**Led and Supervised Mobile Releases** across iOS and Android, ensuring streamlined deployments and consistent delivery.",
        "**Fostered Cross-Team Collaboration** to maintain operational excellence, coordinate engineering efforts, and meet project timelines.",
        "**Contributed to Mobile Developer Hiring** and earned certification in **Targeted Selection Interview** techniques."
      
      ],
      location: "Bangalore (Remote)"
    },
    {
      company: "Cognizant",
      period: "22/10/2021 - 22/09/2023",
      designation: "Associate Project",
      achievements: [
        "Received **CEO Ravi Kumar's Recognition** for designing and developing a **Native-Backed Okta Flutter Plugin**, which was subsequently adopted across multiple Flutter projects at Cognizant.",
        "**Trained 50+ Associates** in Flutter development, ranging from **Entry-Level Engineers to Senior Architects**, strengthening Flutter expertise across the organization.",
        "**Led the Release of Multiple Mobile Applications** for a single client across iOS and Android, ensuring smooth deployments and compliance with platform guidelines.",
        "**Authored High-Level Design (HLD) and Low-Level Design (LLD) Documents** to define technical solutions and streamline the integration of new features.",
        "**Contributed to Mobile Developer Hiring** by participating in recruitment processes."
      ],
      location: "Noida"
    },
    {
      company: "Algoworks",
      period: "25/02/2019 - 20/10/2021",
      designation: "Software Developer",
      achievements: [
        "**Trusted to Revive Delayed Projects**, successfully bringing them back on track through strategic planning, execution, and effective coordination to achieve timely delivery.",
        "**Led and Managed Teams of Junior Flutter Developers** across multiple projects, ensuring smooth execution, team coordination, and timely completion.",
        "**Delivered Multiple iOS and Android Applications** to their respective app stores, ensuring platform compliance and seamless release cycles.",
        "**Provided Accurate Project Estimates** for hybrid and native mobile applications, supporting effective resource allocation and realistic project timelines.",
        "**Contributed to Technical Recruitment** by conducting interviews for mobile engineering candidates and assisting in backend engineer hiring."
      ],
      location: "Noida"
    },
    {
      company: "iWebServices",
      period: "11/06/2018 - 15/02/2019",
      designation: "Software Engineer",
      achievements: [
        "Specialized in **Native Android Application Development** across multiple projects, implementing **Bluetooth Low Energy (BLE) Integrations** for connected-device functionality.",
        "Developed **Image Processing Solutions** to enhance application capabilities and improve user experience.",
        "Built a **Chatbot using Dialogflow**, improving user interactions and engagement."
      ],
      location: "Noida"
    }
  ],
  projects: [
    {
      name: "Bread Partners SDK",
      url: "https://github.com/getbread/breadfinancial-brand-partners-ios",
      points: [
        "Designed UI components and WebView-based flows to facilitate in-app credit applications and purchases.",
        "Android SDK: [GitHub Link](https://github.com/getbread/breadfinancial-brand-partners-android)",
        "CocoaPods SDK: [GitHub Link](https://github.com/getbread/breadfinancial-brand-partners-ios)",
        "Swift Package Manager SDK: [GitHub Link](https://github.com/getbread/breadfinancial-brand-partners-ios-swift)"
      ]
    },
    {
      name: "Bread Financial",
      url: "https://apps.apple.com/us/app/bread-financial/id1600495551",
      points: [
        "Banking application that provides payment solutions and credit cards for over 400 brands. It includes functionalities such as FraudNet SDK, screen recordings, Crashlytics, and brand-specific colors/images."
      ]
    },
    {
      name: "HTH GeoBlue",
      url: "https://apps.apple.com/us/app/geoblue/id500753535",
      points: [
        "Optimized the app for smooth and inclusive use, from finding doctors to submitting claims.",
        "Created a native Okta Flutter plugin for the HTH GeoBlue app, enabling secure global healthcare services.",
        "Integrated TalkBack and VoiceOver support for accessibility to visually impaired users."
      ]
    },
    {
      name: "Flowly App",
      url: "https://apps.apple.com/us/app/flowly-relaxation-training/id1485955236",
      points: [
        "Built Flowly Relaxation Training app with Unity modules for immersive experiences.",
        "Integrated GraphQL APIs for real-time data flow."
      ]
    },
    {
      name: "SkWids",
      url: "https://play.google.com/store/apps/details?id=com.skwids&hl=en_NZ&pli=1",
      points: [
        "Maintained and enhanced the Android application, including a custom bundle library with local assets, MP3 files, background images, and SQLite tables.",
        "Contributed to the integration of haptic feedback for improved user interactions."
      ]
    },
    {
      name: "Shadow Book App",
      url: "https://apps.apple.com/tr/app/shadow-book-enterprise/id1536476052?platform=iphone",
      points: [
        "Developed Rifle Inventory App for Army personnel",
        "Features CSV file creator, PDF generator, and custom theme for personalized aesthetics.",
        "Supports local database migration for seamless data management.",
        "Supports light and dark theme modes."
      ]
    },
    {
      name: "Republic of Chicken",
      url: "https://fisheyedesign.in/republic-of-chicken/",
      points: [
        "Integrated Google Maps with polylines for smooth and real-time delivery tracking.",
        "Implemented Razorpay and Paytm for seamless payment processing and transactions.",
        "Powered by a WooCommerce serverless backend, ensuring fast and scalable performance."
      ]
    },
    {
      name: "Base Classes Package",
      url: "https://pub.dev/packages/base_classes",
      points: [
        "Developed and published a package on pub.dev.",
        "Contains various reusable widgets for easy integration in widget creation."
      ]
    }
  ],
  certifications: [
    "Certification in Targeted Selection Interview Techniques (04/01/2024)",
    "Flutter 101 issued by Cognizant (29/05/2023)",
    "iOS 101 issued by Cognizant (18/11/2022)",
    "Native Android Application Development issued by APSMiND (01/07/2016)",
    "Certified in C/C++ programming by MexCom Computer Education (01/06//2010)."
  ],
  awards: [
    "Honored with the prestigious **Hall of Fame Award, 2025**, in recognition of impactful contributions and exceptional performance throughout the entire year of 2024.",
    "Honored with **Q3 Department Award, 2024**, for outstanding contributions and impactful performance throughout the third quarter.",
    "Achieved **7 consecutive monthly Associate Recognitions** for consistent exceptional performance and dedication.",
    "Recognition from **CEO Ravi Kumar** for designing and developing a native-based Okta Flutter Plugin, now widely adopted across multiple Flutter projects at Cognizant."
  ]
};
