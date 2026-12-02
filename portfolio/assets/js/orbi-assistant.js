(() => {
  "use strict";

  const PROFILE = {
    name: "Dipesh Girase",
    email: "dipesh.girase12@gmail.com",
    college: "SVKM's College of Engineering, Shirpur",
    degree: "B.Tech in Computer Science and Engineering",
    batch: "2024–2028",
    location: "Surat, Gujarat, India",
    github: "https://github.com/dipeshgirase12-ai",
    linkedin: "https://www.linkedin.com/in/dipesh-girase-4598b52b2",
    instagram: "https://www.instagram.com/rajput_dipesh_46",
    portfolio: "https://dipesh-portfolio-eosin.vercel.app/"
  };

  const LINKS = {
    email: { label: "Email Dipesh", href: `mailto:${PROFILE.email}` },
    github: { label: "GitHub", href: PROFILE.github },
    linkedin: { label: "LinkedIn", href: PROFILE.linkedin },
    instagram: { label: "Instagram", href: PROFILE.instagram },
    portfolio: { label: "Portfolio", href: PROFILE.portfolio },
    resume: { label: "View resume", href: "assets/documents/Dipesh_Girase_Resume.pdf" },
    salaryDemo: { label: "Salary Manager Pro", href: "https://salary-management-pro.vercel.app/#/login" },
    salaryCode: { label: "Source code", href: "https://github.com/dipeshgirase12-ai/Salary-Management-pro-" },
    weatherDemo: { label: "Weather Genius AI", href: "https://weather-genius-ai.vercel.app/" },
    weatherCode: { label: "Source code", href: "https://github.com/dipeshgirase12-ai/WeatherGenius-AI" },
    bioDemo: { label: "AI Bio Generator", href: "https://bio-generator-3zppew9p2-dipeshgirase12-ais-projects.vercel.app/" },
    bioCode: { label: "Source code", href: "https://github.com/dipeshgirase12-ai/bio-generator" },
    neuroDemo: { label: "NeuroCalc Pro", href: "https://neuro-calc-pro.vercel.app/" },
    neuroCode: { label: "Source code", href: "https://github.com/dipeshgirase12-ai/NeuroCalc-Pro" },
    gamesDemo: { label: "Mini Game Arena", href: "https://pixel-arena-rho.vercel.app/" },
    gamesCode: { label: "Source code", href: "https://github.com/dipeshgirase12-ai/MINI-GAME-ARENA-PLAY-COMPETE-MASTER" }
  };

  const PROJECTS = [
    {
      name: "Salary Manager Pro",
      summary: "A salary-management web app for organizing salary information and records.",
      links: [LINKS.salaryDemo, LINKS.salaryCode]
    },
    {
      name: "Weather Genius AI",
      summary: "A weather application that presents current conditions and forecasts using live weather data.",
      links: [LINKS.weatherDemo, LINKS.weatherCode]
    },
    {
      name: "Bio Generator",
      summary: "An AI-powered tool that generates professional bios from a few prompts.",
      links: [LINKS.bioDemo, LINKS.bioCode]
    },
    {
      name: "NeuroCalc Pro",
      summary: "A smart calculator web app with a clean UI and advanced calculation logic.",
      status: "In development",
      links: [LINKS.neuroDemo, LINKS.neuroCode]
    },
    {
      name: "Mini Game Arena",
      summary: "A four-game arcade with Dots & Boxes, Tic-Tac-Toe, Connect Four, and Rock Paper Scissors, including AI opponents.",
      links: [LINKS.gamesDemo, LINKS.gamesCode]
    }
  ];

  const SKILLS =
    "Frontend: HTML, CSS, JavaScript, React, Vue, and TypeScript. Backend: Node.js, Express.js, REST APIs, GraphQL, and Firebase. " +
    "Databases: MongoDB and SQL. Programming: Python basics. Tools: Git, GitHub, and VS Code. " +
    "Additional interests include AI tools, AI basics, machine learning, NLP, prompt engineering, and problem-solving.";

  const CERTIFICATIONS = [
    "Full Stack Development Certificate — Full Stack Development, June 2026",
    "Prompt Engineering Certification — LaunchEd Global / Accelerey, March 2026",
    "Product Management Certification — LaunchEd Global / Accelerey, March 2026",
    "AI for All — Intel / Skill India, June 2025",
    "AI Tools Workshop — ULSA, August 2025",
    "Foundational Skills Program – Retail — Intel / Skill India, June 2025",
    "Deloitte Australia – Technology Job Simulation — Deloitte / Forage, June 2026",
    "Foundations for Machine Learning — Dartmouth College / Coursera, October 2026",
    "EY Techathon 6.0 – Round 1 Participation — EY, June 2026"
  ];

  const QUICK_QUESTIONS = [
    { label: { en: "About Dipesh", hi: "परिचय", mr: "परिचय" }, question: { en: "Who is Dipesh?", hi: "डिपेश कौन हैं?", mr: "Dipesh बद्दल सांगा" } },
    { label: { en: "Skills", hi: "कौशल", mr: "कौशल्ये" }, question: { en: "What technical skills does Dipesh have?", hi: "डिपेश के पास कौन-सी तकनीकी skills हैं?", mr: "Dipesh कडे कोणती कौशल्ये आहेत?" } },
    { label: { en: "Projects", hi: "प्रोजेक्ट", mr: "प्रकल्प" }, question: { en: "What projects has Dipesh built?", hi: "डिपेश के projects कौन-से हैं?", mr: "Dipesh चे projects कोणते आहेत?" } },
    { label: { en: "Education", hi: "शिक्षा", mr: "शिक्षण" }, question: { en: "Tell me about Dipesh's education", hi: "डिपेश की शिक्षा क्या है?", mr: "Dipesh चे शिक्षण काय आहे?" } },
    { label: { en: "Contact", hi: "संपर्क", mr: "संपर्क" }, question: { en: "How can I contact Dipesh?", hi: "डिपेश से संपर्क कैसे करें?", mr: "Dipesh शी संपर्क कसा करायचा?" } },
    { label: { en: "How's your day?", hi: "दिन कैसा रहा?", mr: "दिवस कसा गेला?" }, question: { en: "How was your day?", hi: "आपका दिन कैसा रहा?", mr: "तुमचा दिवस कसा गेला?" } }
  ];

  const WELCOME = {
    en: "Hi! I'm Orbi, Dipesh Girase's portfolio assistant. Tap a topic, type or speak a question, and choose English, Hindi, or Marathi in Settings. I can help with his projects, skills, education, experience, and contact links.",
    hi: "नमस्ते! मैं Orbi, Dipesh Girase का portfolio assistant हूँ। कोई topic चुनें, सवाल type करें या बोलें, और Settings में English, Hindi या Marathi चुनें। मैं उनके projects, skills, शिक्षा, अनुभव और contact links के बारे में मदद कर सकता हूँ।",
    mr: "नमस्कार! मी Orbi, Dipesh Girase यांचा portfolio assistant आहे. एखादा topic निवडा, प्रश्न type करा किंवा बोला, आणि Settings मध्ये English, Hindi किंवा Marathi निवडा. मी त्यांचे projects, skills, शिक्षण, अनुभव आणि contact links याबद्दल मदत करू शकतो."
  };
  const BUBBLE_GREETING = {
    en: "Hi! I'm Orbi. Ask me about Dipesh.",
    hi: "नमस्ते! मैं Orbi हूँ। Dipesh के बारे में पूछें।",
    mr: "नमस्कार! मी Orbi आहे. Dipesh यांच्याबद्दल विचारा."
  };
  const SCROLL_GREETING = {
    en: "Hi! Exploring Dipesh's portfolio? Ask me about a project, his skills, or how to connect.",
    hi: "नमस्ते! Dipesh का portfolio देख रहे हैं? किसी project, उनकी skills या उनसे जुड़ने के बारे में पूछें।",
    mr: "नमस्कार! Dipesh यांचे portfolio पाहत आहात? एखाद्या project, त्यांच्या skills किंवा संपर्काबद्दल मला विचारा."
  };
  const STORAGE_KEY = "orbi:v2";

  const root = document.getElementById("orbiRoot");
  const robot = document.getElementById("orbiRobot");
  const panel = document.getElementById("assistantPanel");
  const list = document.getElementById("orbiList");
  const form = document.getElementById("orbiForm");
  const input = document.getElementById("orbiInput");
  const quickQuestions = document.getElementById("orbiQuickQuestions");
  const bubble = document.getElementById("orbiBubble");
  const hearts = document.getElementById("orbiHearts");
  const status = document.getElementById("orbiStatus");
  const micButton = document.getElementById("orbiMic");
  const voiceToggle = document.getElementById("orbiVoiceToggle");
  const settingsToggle = document.getElementById("orbiSettingsToggle");
  const settingsPanel = document.getElementById("orbiSettings");
  const voiceSelect = document.getElementById("orbiVoiceSelect");
  const rateSelect = document.getElementById("orbiRateSelect");
  const languageSelect = document.getElementById("orbiLanguageSelect");
  const languageLabel = document.getElementById("orbiLanguageLabel");
  const voiceLabel = document.getElementById("orbiVoiceLabel");
  const speedLabel = document.getElementById("orbiSpeedLabel");
  const languageAutoOption = document.getElementById("orbiLanguageAuto");
  const rateOptions = [
    document.getElementById("orbiRateSlow"),
    document.getElementById("orbiRateNormal"),
    document.getElementById("orbiRateFast")
  ];
  const closeButton = document.getElementById("orbiClose");
  const sendButton = form.querySelector('button[type="submit"]');
  const speechNotice = document.getElementById("orbiSpeechNotice");
  const dragHandle = document.getElementById("orbiDragHandle");

  if (!root || !robot || !panel || !list || !form || !input || !quickQuestions) return;

  function readSettings() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch (error) {
      console.warn("Orbi settings could not be read.", error);
      return {};
    }
  }

  const saved = readSettings();
  let muted = saved.muted === true;
  let currentVoiceId = typeof saved.voiceId === "string" ? saved.voiceId : "";
  const savedRate = Number(saved.speed);
  let speakingRate = [0.8, 0.95, 1.1].includes(savedRate) ? savedRate : 0.95;
  let responseLanguage = ["auto", "en", "hi", "mr"].includes(saved.language) ? saved.language : "auto";
  let lastDetectedLanguage = responseLanguage === "auto" ? "en" : responseLanguage;
  let anchor = saved.anchor && Number.isFinite(saved.anchor.fx) && Number.isFinite(saved.anchor.fy)
    ? { fx: saved.anchor.fx, fy: saved.anchor.fy }
    : null;

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        anchor,
        voiceId: currentVoiceId,
        speed: speakingRate,
        muted,
        language: responseLanguage
      }));
    } catch (error) {
      console.warn("Orbi settings could not be saved.", error);
    }
  }

  function response(text, links, mood) {
    return { text, links: links || [], mood: mood || "happy" };
  }

  const intents = [
    {
      id: "greeting",
      keys: ["hello", "hi", "hey", "namaste", "नमस्ते", "नमस्कार", "good morning", "good evening", "kaise ho"],
      reply: (hinglish) => response(
        hinglish
          ? "Namaste! Main Orbi hoon, Dipesh Girase ka personal AI assistant. Main Dipesh ke projects, skills, education aur career goals ke baare mein bata sakta hoon."
          : "Hi! I'm Orbi, Dipesh Girase's personal AI assistant. I can tell you about his projects, skills, education, and career goals.",
        [], "wave"
      )
    },
    {
      id: "smalltalk",
      keys: ["how was your day", "how is your day", "how's your day", "how are you", "how are you doing", "how's it going", "how is it going", "आपका दिन", "दिन कैसा", "कैसा रहा", "तुमचा दिवस", "दिवस कसा", "कसा गेला", "तुझा दिवस"],
      reply: (hinglish) => response(
        hinglish
          ? "Mera insaanon jaisa din nahi hota, lekin aapse baat karke achha laga! Aapka din kaisa ja raha hai? Main Dipesh ke projects, skills ya education explore karne mein bhi madad kar sakta hoon."
          : "I don't have days like a person, but I'm glad you're here! How's yours going? I can also help you explore Dipesh's projects, skills, or education.",
        [], "wave"
      )
    },
    {
      id: "assistant",
      keys: ["who are you", "what can you do", "help", "assistant", "tum kaun", "आप कौन", "तुम कौन"],
      reply: (hinglish) => response(
        hinglish
          ? "Main Orbi hoon. Main Dipesh ke portfolio par di gayi jaankari ke aadhar par unki education, skills, projects aur contact links ke baare mein jawab deta hoon."
          : "I'm Orbi, Dipesh's personal AI assistant. I answer questions using the information in his portfolio.",
        [], "wave"
      )
    },
    {
      id: "about",
      keys: ["who is dipesh", "about dipesh", "tell me about dipesh", "dipesh girase", "dipesh ke baare", "dipesh ke bare", "dipesh kon", "dipesh baddal", "dipesh vishayi", "baddal sanga", "डिपेश कौन", "डिपेश के बारे", "डिपेश बद्दल", "डिपेश विषयी", "डिपेशचे", "डिपेशचा", "परिचय", "बद्दल सांगा", "विषयी सांगा"],
      reply: (hinglish) => response(
        hinglish
          ? `${PROFILE.name} ${PROFILE.college} mein ${PROFILE.degree} ke student hain (${PROFILE.batch}). Unhe AI, full-stack development, software engineering aur emerging technologies mein interest hai. Unka goal real-world projects banana aur technology mein internship ya entry-level opportunity paana hai.`
          : `${PROFILE.name} is a ${PROFILE.degree} student at ${PROFILE.college} (${PROFILE.batch}). He is interested in AI, full-stack development, software engineering, and emerging technologies. His goal is to build real-world software and pursue technology internships or entry-level opportunities.`,
        [LINKS.portfolio, LINKS.github, LINKS.linkedin]
      )
    },
    {
      id: "skills",
      keys: ["skills", "skill", "कौशल", "कौशलें", "कौशल्ये", "तकनीकी कौशल", "तंत्रज्ञान", "technology", "technologies used", "tech", "tech stack", "programming languages", "coding languages", "what can he code", "technical", "frameworks", "kaunsi skill", "skills kya"],
      reply: (hinglish) => response(
        hinglish
          ? `Dipesh ke skills mein HTML, CSS, JavaScript, React, Vue, TypeScript, Node.js, Express.js, REST APIs, GraphQL, Firebase, MongoDB, SQL aur Python basics shamil hain. Woh Git, GitHub aur VS Code bhi use karte hain, aur AI, ML, NLP, prompt engineering aur problem-solving mein interested hain.`
          : SKILLS
      )
    },
    {
      id: "projects",
      keys: ["projects", "project", "परियोजना", "परियोजनाएँ", "प्रोजेक्ट", "प्रकल्प", "what has he built", "portfolio projects", "project batao", "kaun se project"],
      reply: (hinglish) => response(
        hinglish
          ? "Dipesh ke featured projects hain Salary Manager Pro, Weather Genius AI, Bio Generator, NeuroCalc Pro aur Mini Game Arena. NeuroCalc Pro abhi development mein hai; baaki projects ke live links yahan hain."
          : `Dipesh's featured projects are ${PROJECTS.map((project) => project.name).join(", ")}. NeuroCalc Pro is marked in development; the other projects have live links here.`,
        PROJECTS.map((project) => ({ label: project.name, href: project.links[0].href }))
      )
    },
    {
      id: "salary",
      keys: ["salary manager pro", "salary management pro", "salary project", "payroll", "पगार", "वेतन"],
      reply: (hinglish) => response(
        hinglish
          ? `${PROJECTS[0].name} salary information aur records ko organize karne ke liye ek web app hai.`
          : `${PROJECTS[0].name} is a web app for organizing salary information and records.`,
        PROJECTS[0].links
      )
    },
    {
      id: "weather",
      keys: ["weather genius", "weather project", "weather app", "weather", "मौसम", "हवामान"],
      reply: (hinglish) => response(
        hinglish
          ? `${PROJECTS[1].name} current weather conditions aur forecast ko live weather data ke saath dikhata hai.`
          : `${PROJECTS[1].name} presents current weather conditions and forecasts using live weather data.`,
        PROJECTS[1].links
      )
    },
    {
      id: "bio",
      keys: ["instagram bio", "bio generator", "bio project", "इंस्टाग्राम", "बायो"],
      reply: (hinglish) => response(
        hinglish
          ? `${PROJECTS[2].name} AI ki madad se Instagram bio ideas generate karta hai.`
          : `${PROJECTS[2].name} is an AI-powered tool that generates professional bios from a few prompts.`,
        PROJECTS[2].links
      )
    },
    {
      id: "neurocalc",
      keys: ["neurocalc", "neuro calc", "calculator project", "calculator app", "कैलकुलेटर", "कॅल्क्युलेटर"],
      reply: (hinglish) => response(
        hinglish
          ? `${PROJECTS[3].name} ek smart calculator web app hai jisme clean UI aur advanced calculation logic hai. Portfolio par yeh abhi development mein listed hai.`
          : `${PROJECTS[3].name} is a smart calculator web app with a clean UI and advanced calculation logic. The portfolio lists it as in development.`,
        PROJECTS[3].links
      )
    },
    {
      id: "games",
      keys: ["mini game arena", "game arena", "mini games", "game project", "खेल", "खेळ"],
      reply: (hinglish) => response(
        hinglish
          ? `${PROJECTS[4].name} ek four-game arcade hai jisme Dots & Boxes, Tic-Tac-Toe, Connect Four aur Rock Paper Scissors ke saath AI opponents hain.`
          : `${PROJECTS[4].name} is a four-game arcade with Dots & Boxes, Tic-Tac-Toe, Connect Four, and Rock Paper Scissors, including AI opponents.`,
        PROJECTS[4].links
      )
    },
    {
      id: "education",
      keys: ["education", "college", "कॉलेज", "शिक्षा", "शिक्षण", "पढ़ाई", "डिग्री", "अभ्यास", "degree", "study", "university", "padhai", "shikshan", "abhyas", "college mein"],
      reply: (hinglish) => response(
        hinglish
          ? `Dipesh ${PROFILE.college} mein ${PROFILE.degree} kar rahe hain. Unka batch ${PROFILE.batch} hai.`
          : `Dipesh is pursuing a ${PROFILE.degree} at ${PROFILE.college}. His batch is ${PROFILE.batch}.`,
        [], "happy"
      )
    },
    {
      id: "certifications",
      keys: ["certification", "certificate", "certificates", "प्रमाणपत्र", "प्रमाणपत्रे", "deloitte", "launched", "skill india", "forage", "ey techathon"],
      reply: (hinglish) => response(
        hinglish
          ? `Portfolio mein listed certifications hain: ${CERTIFICATIONS.join("; ")}.`
          : `The portfolio lists these certifications: ${CERTIFICATIONS.join("; ")}.`
      )
    },
    {
      id: "experience",
      keys: ["experience", "अनुभव", "इंटर्नशिप", "internship", "skillcraft", "work experience"],
      reply: (hinglish) => response(
        hinglish
          ? "Dipesh ne August 2025 mein Skillcraft Web Developer Internship ki. Unke portfolio mein Deloitte Australia Technology Simulation aur EY Techathon 6.0 participation bhi listed hai."
          : "Dipesh completed a Skillcraft Web Developer Internship in August 2025. His portfolio also lists the Deloitte Australia Technology Simulation and EY Techathon 6.0 participation."
      )
    },
    {
      id: "goals",
      keys: ["career goal", "career", "करियर", "goal", "लक्ष्य", "ध्येय", "संधी", "opportunity", "job", "hire", "hiring", "internship opportunity"],
      reply: (hinglish) => response(
        hinglish
          ? "Dipesh ka goal real-world software projects banana aur technology mein internship ya entry-level opportunity paana hai. Portfolio par woh opportunities ke liye open listed hain."
          : "Dipesh's goal is to build real-world software projects and pursue technology internships or entry-level roles. His portfolio lists him as open to opportunities.",
        [LINKS.resume, LINKS.linkedin]
      )
    },
    {
      id: "contact",
      keys: ["contact", "संपर्क", "email", "ईमेल", "reach", "connect", "linkedin", "github", "instagram", "contact kaise"],
      reply: (hinglish) => response(
        hinglish
          ? `Aap Dipesh ko ${PROFILE.email} par email kar sakte hain, ya unke LinkedIn aur GitHub profiles par connect kar sakte hain.`
          : `You can email Dipesh at ${PROFILE.email}, or connect through his LinkedIn and GitHub profiles.`,
        [LINKS.email, LINKS.linkedin, LINKS.github, LINKS.instagram]
      )
    },
    {
      id: "resume",
      keys: ["resume", "cv", "curriculum vitae", "रिज़्यूमे", "रिझ्युमे"],
      reply: (hinglish) => response(
        hinglish
          ? "Dipesh ka resume yahan dekhein."
          : "You can view Dipesh's resume here.",
        [LINKS.resume]
      )
    },
    {
      id: "location",
      keys: ["location", "where is dipesh", "city", "where does he live", "स्थान", "जगता", "कुठे", "kuthe", "kuth"],
      reply: (hinglish) => response(
        hinglish ? `Dipesh ${PROFILE.location} mein hain.` : `Dipesh is based in ${PROFILE.location}.`
      )
    },
    {
      id: "joke",
      keys: ["joke", "make me laugh", "funny"],
      reply: () => response("Why did the developer go broke? Because they used up all their cache. 😄", [], "excited")
    },
    {
      id: "thanks",
      keys: ["thank", "thanks", "great", "awesome", "shukriya", "dhanyavaad", "धन्यवाद"],
      reply: (hinglish) => response(
        hinglish ? "Aapka swagat hai! Dipesh ke baare mein kuch aur poochhna ho to poochhiye." : "You're welcome! Feel free to ask me anything else about Dipesh.",
        [], "wave"
      )
    },
    {
      id: "bye",
      keys: ["bye", "goodbye", "see you", "alvida", "अलविदा", "पुन्हा भेटू", "phir milenge"],
      reply: (hinglish) => response(
        hinglish ? "Alvida! Dipesh ka portfolio dekhne ke liye shukriya." : "Goodbye! Thanks for visiting Dipesh's portfolio.",
        [LINKS.portfolio], "wave"
      )
    }
  ];

  const TRANSLATIONS = {
    greeting: {
      hi: "नमस्ते! मैं Orbi हूँ, Dipesh Girase का personal AI assistant। आप Dipesh के projects, skills, शिक्षा और career goals के बारे में पूछ सकते हैं।",
      mr: "नमस्कार! मी Orbi आहे, Dipesh Girase यांचा personal AI assistant. Dipesh यांचे projects, skills, शिक्षण आणि career goals याबद्दल विचारा."
    },
    smalltalk: {
      hi: "मेरा इंसानों जैसा दिन नहीं होता, लेकिन आपसे बात करके खुशी हुई! आपका दिन कैसा जा रहा है? चाहें तो मैं Dipesh के projects, skills या शिक्षा के बारे में बता सकता हूँ।",
      mr: "माझा माणसांसारखा दिवस नसतो, पण तुमच्याशी बोलून आनंद झाला! तुमचा दिवस कसा चालला आहे? हवे असल्यास Dipesh यांचे projects, skills किंवा शिक्षण याबद्दल सांगू शकतो."
    },
    assistant: {
      hi: "मैं Orbi हूँ। मैं Dipesh के portfolio में दी गई जानकारी के आधार पर उनकी शिक्षा, skills, projects और contact links के बारे में जवाब देता हूँ।",
      mr: "मी Orbi आहे. Dipesh यांच्या portfolio मधील माहितीच्या आधारे त्यांचे शिक्षण, skills, projects आणि contact links याबद्दल उत्तर देतो."
    },
    about: {
      hi: () => `${PROFILE.name}, ${PROFILE.college} में ${PROFILE.degree} के विद्यार्थी हैं (${PROFILE.batch})। उनकी रुचि AI, full-stack development, software engineering और emerging technologies में है। उनका लक्ष्य real-world software projects बनाना और technology में internship या entry-level अवसर पाना है।`,
      mr: () => `${PROFILE.name} हे ${PROFILE.college} येथे ${PROFILE.degree} चे विद्यार्थी आहेत (${PROFILE.batch})। त्यांना AI, full-stack development, software engineering आणि emerging technologies मध्ये रस आहे. त्यांचे ध्येय real-world software projects तयार करणे आणि technology क्षेत्रात internship किंवा entry-level संधी मिळवणे आहे.`
    },
    skills: {
      hi: "Dipesh के skills में HTML, CSS, JavaScript, React, Vue, TypeScript, Node.js, Express.js, REST APIs, GraphQL, Firebase, MongoDB, SQL और Python basics शामिल हैं। वे Git, GitHub और VS Code का उपयोग करते हैं; उनकी रुचि AI, machine learning, NLP और prompt engineering में भी है।",
      mr: "Dipesh यांच्या skills मध्ये HTML, CSS, JavaScript, React, Vue, TypeScript, Node.js, Express.js, REST APIs, GraphQL, Firebase, MongoDB, SQL आणि Python basics यांचा समावेश आहे. ते Git, GitHub आणि VS Code वापरतात; AI, machine learning, NLP आणि prompt engineering मध्येही त्यांना रस आहे."
    },
    projects: {
      hi: () => `Dipesh के प्रमुख projects हैं: ${PROJECTS.map((project) => project.name).join(", ")}। NeuroCalc Pro अभी development में है; बाकी projects के live links नीचे हैं।`,
      mr: () => `Dipesh यांचे प्रमुख projects आहेत: ${PROJECTS.map((project) => project.name).join(", ")}। NeuroCalc Pro सध्या development मध्ये आहे; इतर projects चे live links खाली आहेत.`
    },
    salary: {
      hi: `${PROJECTS[0].name} salary की जानकारी और records को व्यवस्थित करने वाला web app है।`,
      mr: `${PROJECTS[0].name} हे salary ची माहिती आणि records व्यवस्थित ठेवण्यासाठीचे web app आहे.`
    },
    weather: {
      hi: `${PROJECTS[1].name} live weather data की मदद से वर्तमान मौसम और forecast दिखाता है।`,
      mr: `${PROJECTS[1].name} live weather data वापरून सध्याचे हवामान आणि forecast दाखवतो.`
    },
    bio: {
      hi: `${PROJECTS[2].name} कुछ prompts से professional bios बनाने वाला AI-powered tool है।`,
      mr: `${PROJECTS[2].name} काही prompts वापरून professional bios तयार करणारे AI-powered tool आहे.`
    },
    neurocalc: {
      hi: `${PROJECTS[3].name} एक smart calculator web app है, जिसमें clean UI और advanced calculation logic है। Portfolio में यह अभी development में listed है।`,
      mr: `${PROJECTS[3].name} हे clean UI आणि advanced calculation logic असलेले smart calculator web app आहे. Portfolio मध्ये ते सध्या development मध्ये आहे.`
    },
    games: {
      hi: `${PROJECTS[4].name} में Dots & Boxes, Tic-Tac-Toe, Connect Four और Rock Paper Scissors सहित चार games और AI opponents हैं।`,
      mr: `${PROJECTS[4].name} मध्ये Dots & Boxes, Tic-Tac-Toe, Connect Four आणि Rock Paper Scissors असे चार games व AI opponents आहेत.`
    },
    education: {
      hi: `Dipesh, ${PROFILE.college} में ${PROFILE.degree} कर रहे हैं। उनका batch ${PROFILE.batch} है।`,
      mr: `Dipesh ${PROFILE.college} येथे ${PROFILE.degree} करत आहेत. त्यांचा batch ${PROFILE.batch} आहे.`
    },
    certifications: {
      hi: `Portfolio में listed certifications और programs हैं: ${CERTIFICATIONS.join("; ")}।`,
      mr: `Portfolio मध्ये नमूद certifications आणि programs आहेत: ${CERTIFICATIONS.join("; ")}.`
    },
    experience: {
      hi: "Dipesh ने अगस्त 2025 में Skillcraft Web Developer Internship की। उनके portfolio में Deloitte Australia Technology Simulation और EY Techathon 6.0 participation भी listed हैं।",
      mr: "Dipesh यांनी ऑगस्ट 2025 मध्ये Skillcraft Web Developer Internship केली. त्यांच्या portfolio मध्ये Deloitte Australia Technology Simulation आणि EY Techathon 6.0 participation देखील नमूद आहेत."
    },
    goals: {
      hi: "Dipesh का लक्ष्य real-world software projects बनाना और technology में internship या entry-level अवसर पाना है। उनके portfolio में वे opportunities के लिए open listed हैं।",
      mr: "Dipesh यांचे ध्येय real-world software projects तयार करणे आणि technology क्षेत्रात internship किंवा entry-level संधी मिळवणे आहे. त्यांच्या portfolio मध्ये ते opportunities साठी open असल्याचे नमूद आहे."
    },
    contact: {
      hi: `आप Dipesh को ${PROFILE.email} पर email कर सकते हैं या उनके LinkedIn और GitHub profiles से जुड़ सकते हैं।`,
      mr: `${PROFILE.email} येथे email करून किंवा त्यांच्या LinkedIn आणि GitHub profiles वरून Dipesh यांच्याशी संपर्क साधू शकता.`
    },
    resume: {
      hi: "Dipesh का resume यहाँ देखें।",
      mr: "Dipesh यांचा resume येथे पाहा."
    },
    location: {
      hi: `Dipesh ${PROFILE.location} में रहते हैं।`,
      mr: `Dipesh ${PROFILE.location} येथे राहतात.`
    },
    joke: {
      hi: "Developer के पास पैसे क्यों नहीं बचे? क्योंकि उसने सारा cache खर्च कर दिया! 😄",
      mr: "Developer कडे पैसे का उरले नाहीत? कारण त्याने सगळा cache खर्च केला! 😄"
    },
    thanks: {
      hi: "आपका स्वागत है! Dipesh के बारे में कुछ और पूछना हो तो पूछें।",
      mr: "आपले स्वागत आहे! Dipesh यांच्याबद्दल आणखी काही विचारायचे असल्यास विचारा."
    },
    bye: {
      hi: "अलविदा! Dipesh का portfolio देखने के लिए धन्यवाद।",
      mr: "पुन्हा भेटू! Dipesh यांचे portfolio पाहिल्याबद्दल धन्यवाद."
    },
    fallback: {
      hi: "इस बारे में Dipesh के portfolio में पक्की जानकारी नहीं है। अधिक जानकारी के लिए उन्हें email करें या LinkedIn पर संपर्क करें।",
      mr: "याबद्दल Dipesh यांच्या portfolio मध्ये खात्रीशीर माहिती नाही. अधिक माहितीसाठी त्यांना email करा किंवा LinkedIn वर संपर्क साधा."
    }
  };

  const UI_COPY = {
    en: {
      language: "Language", voice: "Voice", speed: "Speed", autoVoice: "Auto (best available)",
      placeholder: "Ask about skills, projects...", mic: "Speak to Orbi", send: "Send", close: "Close chat",
      settings: "Voice settings", speechNotice: "Your browser has no speech output.",
      listening: "Listening...", speaking: "Speaking...", assistant: "Dipesh Girase's assistant",
      unsupported: "Voice input isn't supported by this browser. You can type your question instead.",
      voiceError: "Voice input stopped. Please check microphone permission or type your question.",
      micError: "The microphone couldn't be started. Please check browser permission or type your question.",
      quick: ["About Dipesh", "Skills", "Projects", "Education", "Contact", "How's your day?"],
      rates: ["Slow", "Normal", "Fast"]
    },
    hi: {
      language: "भाषा", voice: "आवाज़", speed: "बोलने की गति", autoVoice: "स्वचालित (उपलब्ध आवाज़)",
      placeholder: "Dipesh के skills या projects पूछें...", mic: "बोलकर सवाल पूछें", send: "भेजें", close: "चैट बंद करें",
      settings: "आवाज़ की सेटिंग", speechNotice: "आपके browser में speech output उपलब्ध नहीं है।",
      listening: "सुन रहा हूँ...", speaking: "बोल रहा हूँ...", assistant: "Dipesh का assistant",
      unsupported: "इस browser में voice input उपलब्ध नहीं है। आप अपना सवाल टाइप कर सकते हैं।",
      voiceError: "Voice input बंद हो गया। Microphone permission जाँचें या सवाल टाइप करें।",
      micError: "Microphone शुरू नहीं हो सका। Browser permission जाँचें या सवाल टाइप करें।",
      quick: ["परिचय", "कौशल", "प्रोजेक्ट", "शिक्षा", "संपर्क", "दिन कैसा रहा?"],
      rates: ["धीमा", "सामान्य", "तेज़"]
    },
    mr: {
      language: "भाषा", voice: "आवाज", speed: "बोलण्याचा वेग", autoVoice: "आपोआप (उपलब्ध आवाज)",
      placeholder: "Dipesh यांचे skills किंवा projects विचारा...", mic: "बोलून प्रश्न विचारा", send: "पाठवा", close: "चॅट बंद करा",
      settings: "आवाजाच्या सेटिंग्ज", speechNotice: "तुमच्या browser मध्ये speech output उपलब्ध नाही.",
      listening: "ऐकत आहे...", speaking: "बोलत आहे...", assistant: "Dipesh यांचे assistant",
      unsupported: "या browser मध्ये voice input उपलब्ध नाही. तुम्ही प्रश्न type करू शकता.",
      voiceError: "Voice input थांबले. Microphone permission तपासा किंवा प्रश्न type करा.",
      micError: "Microphone सुरू करता आला नाही. Browser permission तपासा किंवा प्रश्न type करा.",
      quick: ["परिचय", "कौशल्ये", "प्रकल्प", "शिक्षण", "संपर्क", "दिवस कसा गेला?"],
      rates: ["हळू", "सामान्य", "जलद"]
    }
  };

  const LINK_LABELS = {
    en: {},
    hi: { "Email Dipesh": "ईमेल करें", "View resume": "रिज़्यूमे देखें", "Source code": "सोर्स कोड" },
    mr: { "Email Dipesh": "ईमेल करा", "View resume": "रिझ्युमे पाहा", "Source code": "सोर्स कोड" }
  };

  function normalize(value) {
    return String(value || "")
      .toLocaleLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
      .trim();
  }

  function getUiLanguage() {
    return responseLanguage === "auto" ? lastDetectedLanguage : responseLanguage;
  }

  function detectLanguage(question) {
    if (responseLanguage !== "auto") return responseLanguage;
    const words = new Set(normalize(question).split(/\s+/));
    const marathiWords = [
      "आहे", "आहेत", "काय", "कुठे", "कसे", "मला", "सांगा", "बद्दल", "माझा", "माझे", "तुम्ही", "ध्येय", "प्रकल्प", "कोणते", "शिक्षण", "हवामान",
      "ahe", "aahe", "aahet", "kay", "kaay", "kuth", "kasa", "kashi", "che", "cha", "chi", "konte", "konti", "konthe", "mala", "sanga", "baddal", "majha", "majhe", "tumhi", "avdate", "karaycha", "karaychi"
    ];
    const hindiWords = [
      "क्या", "है", "हैं", "कैसे", "कहाँ", "मुझे", "बताओ", "कौन", "मेरी", "मेरा", "नमस्ते",
      "kya", "kaise", "hai", "hain", "kahan", "mujhe", "batao", "btao", "kaun", "meri", "mera", "namaste"
    ];
    if (marathiWords.some((word) => words.has(word))) return "mr";
    if (hindiWords.some((word) => words.has(word))) return "hi";
    if (/[\u0900-\u097f]/.test(question)) return "hi";
    return "en";
  }

  function localizedText(intentId, language) {
    const translation = TRANSLATIONS[intentId] && TRANSLATIONS[intentId][language];
    return typeof translation === "function" ? translation() : translation;
  }

  function findAnswer(question, language) {
    const query = normalize(question);
    const replyLanguage = language || detectLanguage(question);
    const isNonEnglish = replyLanguage !== "en";
    let bestIntent = null;
    let bestScore = 0;

    for (const intent of intents) {
      const score = intent.keys.reduce((total, key) => {
        const normalizedKey = normalize(key);
        return query.includes(normalizedKey) ? total + normalizedKey.length : total;
      }, 0);
      if (score > bestScore) {
        bestScore = score;
        bestIntent = intent;
      }
    }

    if (bestIntent) {
      const result = bestIntent.reply(isNonEnglish);
      result.text = localizedText(bestIntent.id, replyLanguage) || result.text;
      result.language = replyLanguage;
      return result;
    }

    const fallback = response(
      localizedText("fallback", replyLanguage) ||
        "I don't have confirmed information about that in Dipesh's portfolio. You can contact him for more details.",
      [LINKS.email, LINKS.linkedin]
    );
    fallback.language = replyLanguage;
    return fallback;
  }

  function addMessage(text, sender, links, language) {
    const messageLanguage = language || getUiLanguage();
    const message = document.createElement("div");
    message.className = `orbi-msg ${sender}`;
    message.lang = messageLanguage;
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    message.appendChild(paragraph);

    if (links && links.length) {
      const linkRow = document.createElement("div");
      linkRow.className = "orbi-links";
      for (const link of links) {
        const anchorLink = document.createElement("a");
        anchorLink.textContent = LINK_LABELS[messageLanguage][link.label] || link.label;
        anchorLink.href = link.href;
        if (/^https?:/i.test(link.href)) {
          anchorLink.target = "_blank";
          anchorLink.rel = "noopener noreferrer";
        }
        linkRow.appendChild(anchorLink);
      }
      message.appendChild(linkRow);
    }

    list.appendChild(message);
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
    return message;
  }

  function showTyping() {
    const typing = document.createElement("div");
    typing.className = "orbi-msg bot orbi-typing";
    typing.setAttribute("aria-label", "Orbi is thinking");
    const dots = document.createElement("div");
    dots.className = "orbi-dots";
    for (let index = 0; index < 3; index += 1) dots.appendChild(document.createElement("i"));
    typing.appendChild(dots);
    list.appendChild(typing);
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
    return typing;
  }

  function renderQuickQuestions(language) {
    quickQuestions.replaceChildren();
    const copy = UI_COPY[language || getUiLanguage()];
    QUICK_QUESTIONS.forEach((question, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = question.label[language || getUiLanguage()] || copy.quick[index];
      button.dataset.question = question.question[language || getUiLanguage()] || question.question.en;
      quickQuestions.appendChild(button);
    });
  }

  function updateLocaleUi(language) {
    const copy = UI_COPY[language];
    panel.lang = language;
    list.lang = language;
    input.lang = speechLocale(language);
    languageLabel.textContent = copy.language;
    voiceLabel.textContent = copy.voice;
    speedLabel.textContent = copy.speed;
    languageAutoOption.textContent = language === "hi" ? "स्वचालित" : language === "mr" ? "आपोआप" : "Auto-detect";
    languageSelect.value = responseLanguage;
    voiceSelect.setAttribute("aria-label", copy.voice);
    rateSelect.setAttribute("aria-label", copy.speed);
    rateOptions.forEach((option, index) => {
      option.textContent = copy.rates[index];
    });
    const autoVoiceOption = voiceSelect.querySelector('option[value=""]');
    if (autoVoiceOption) autoVoiceOption.textContent = copy.autoVoice;
    input.placeholder = copy.placeholder;
    input.setAttribute("aria-label", copy.placeholder);
    micButton.setAttribute("aria-label", copy.mic);
    micButton.title = copy.mic;
    sendButton.setAttribute("aria-label", copy.send);
    closeButton.setAttribute("aria-label", copy.close);
    settingsToggle.setAttribute("aria-label", copy.settings);
    settingsToggle.title = copy.settings;
    voiceToggle.setAttribute("aria-label", muted ? (language === "hi" ? "Orbi की आवाज़ चालू करें" : language === "mr" ? "Orbi चा आवाज सुरू करा" : "Unmute Orbi") : (language === "hi" ? "Orbi को mute करें" : language === "mr" ? "Orbi ला mute करा" : "Mute Orbi"));
    speechNotice.textContent = copy.speechNotice;
    panel.setAttribute("aria-label", language === "hi" ? "Orbi से चैट करें" : language === "mr" ? "Orbi शी गप्पा मारा" : "Chat with Orbi");
    robot.setAttribute("aria-label", open
      ? (language === "hi" ? "Orbi की चैट बंद करें। खींचकर स्थान बदलें।" : language === "mr" ? "Orbi चॅट बंद करा. Drag करून जागा बदला." : "Close chat with Orbi. Drag to move, or use arrow keys.")
      : (language === "hi" ? "Orbi से चैट खोलें। खींचकर स्थान बदलें।" : language === "mr" ? "Orbi शी गप्पा सुरू करा. Drag करून जागा बदला." : "Open chat with Orbi. Drag to move, or use arrow keys."));
    robot.title = language === "hi" ? "चैट खोलने के लिए क्लिक करें - खींचकर स्थान बदलें" : language === "mr" ? "चॅट उघडण्यासाठी क्लिक करा - drag करून जागा बदला" : "Click to chat - drag to move";
    voiceToggle.title = muted ? (language === "hi" ? "आवाज़ बंद" : language === "mr" ? "आवाज बंद" : "Voice off") : (language === "hi" ? "आवाज़ चालू" : language === "mr" ? "आवाज सुरू" : "Voice on");
    if (welcomeMessage && !list.querySelector(".orbi-msg.user")) {
      welcomeMessage.querySelector("p").textContent = WELCOME[language];
      welcomeMessage.lang = language;
    }
    renderQuickQuestions(language);
    setStatus();
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function getSize() {
    const width = window.innerWidth < 600 ? 84 : 104;
    return { width, height: Math.round(width * 170 / 140) };
  }

  const position = { x: 0, y: 0 };
  let size = getSize();
  let open = false;
  let dragging = null;
  let suppressClick = false;
  let activeRecognition = null;
  let listening = false;
  let talking = false;
  let nearRobot = false;
  let moodTimer = 0;
  let bubbleTimer = 0;
  let speechSequence = 0;
  let hasSpokenWelcome = false;
  let hasGreetedOnScroll = false;
  let welcomeMessage = null;

  function setStatus() {
    const copy = UI_COPY[getUiLanguage()];
    if (status) {
      status.textContent = listening ? copy.listening : talking ? copy.speaking : copy.assistant;
    }
    robot.dataset.state = listening ? "listening" : talking ? "talking" : "idle";
    micButton.classList.toggle("on", listening);
    micButton.setAttribute("aria-pressed", String(listening));
  }

  function setMood(mood, duration) {
    window.clearTimeout(moodTimer);
    robot.dataset.mood = mood;
    hearts.hidden = mood !== "excited";
    if (duration) {
      moodTimer = window.setTimeout(() => {
        robot.dataset.mood = "idle";
        hearts.hidden = true;
      }, duration);
    }
  }

  function savePosition() {
    const maxX = Math.max(1, window.innerWidth - size.width);
    const maxY = Math.max(1, window.innerHeight - size.height);
    anchor = { fx: position.x / maxX, fy: position.y / maxY };
    saveSettings();
  }

  function applyPosition(x, y, persist) {
    size = getSize();
    position.x = clamp(x, 8, Math.max(8, window.innerWidth - size.width - 8));
    position.y = clamp(y, 8, Math.max(8, window.innerHeight - size.height - 8));
    root.style.width = `${size.width}px`;
    root.style.height = `${size.height}px`;
    root.style.transform = `translate3d(${position.x}px,${position.y}px,0)`;
    if (persist) savePosition();
    if (open) placePanel();
    if (!bubble.hidden) placeBubble();
  }

  function restorePosition() {
    if (anchor) {
      applyPosition(
        anchor.fx * Math.max(0, window.innerWidth - size.width),
        anchor.fy * Math.max(0, window.innerHeight - size.height),
        false
      );
    } else {
      applyPosition(window.innerWidth - size.width - 22, window.innerHeight - size.height - 16, false);
    }
  }

  function placePanel() {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const width = Math.max(0, Math.min(360, viewportWidth - 24));
    const height = Math.max(0, Math.min(520, viewportHeight - 24));
    const above = position.y - 12;
    const below = viewportHeight - (position.y + size.height) - 12;
    const openBelow = below >= height || below > above;
    let globalTop = openBelow ? position.y + size.height + 12 : position.y - height - 12;
    globalTop = clamp(globalTop, 12, Math.max(12, viewportHeight - height - 12));
    const globalLeft = clamp(position.x + size.width / 2 - width / 2, 12, Math.max(12, viewportWidth - width - 12));

    panel.style.width = `${width}px`;
    panel.style.height = `${height}px`;
    panel.style.left = `${globalLeft - position.x}px`;
    panel.style.top = `${globalTop - position.y}px`;
    panel.style.transformOrigin = openBelow ? "top center" : "bottom center";
  }

  function placeBubble() {
    const onRight = position.x + size.width / 2 > window.innerWidth / 2;
    bubble.style.left = onRight ? "auto" : `${size.width + 12}px`;
    bubble.style.right = onRight ? `${size.width + 12}px` : "auto";
    bubble.style.top = "4px";
    const bubbleSpace = onRight
      ? position.x - size.width - 24
      : window.innerWidth - position.x - size.width - 24;
    bubble.style.maxWidth = `${Math.max(0, Math.min(260, bubbleSpace))}px`;
    bubble.style.borderRadius = onRight ? "16px 16px 4px 16px" : "16px 16px 16px 4px";
  }

  function showBubble(text, duration) {
    if (open || dragging) return;
    bubble.textContent = text;
    bubble.hidden = false;
    placeBubble();
    window.clearTimeout(bubbleTimer);
    if (duration) {
      bubbleTimer = window.setTimeout(() => {
        bubble.hidden = true;
      }, duration);
    }
  }

  function openChat() {
    open = true;
    bubble.hidden = true;
    window.clearTimeout(bubbleTimer);
    panel.hidden = false;
    robot.setAttribute("aria-expanded", "true");
    updateLocaleUi(getUiLanguage());
    placePanel();
    if (!hasSpokenWelcome) {
      hasSpokenWelcome = true;
      speak(WELCOME[getUiLanguage()], getUiLanguage());
    }
    setMood("wave", 2200);
    input.focus({ preventScroll: true });
  }

  function closeChat() {
    open = false;
    panel.hidden = true;
    settingsPanel.hidden = true;
    settingsToggle.setAttribute("aria-expanded", "false");
    robot.setAttribute("aria-expanded", "false");
    updateLocaleUi(getUiLanguage());
    stopSpeaking();
  }

  function toggleChat() {
    if (open) closeChat();
    else openChat();
  }

  function sendMessage(question) {
    const text = String(question || "").trim();
    if (!text) return;
    const language = detectLanguage(text);
    if (responseLanguage === "auto") lastDetectedLanguage = language;
    updateLocaleUi(getUiLanguage());
    addMessage(text, "user");
    input.value = "";
    const typing = showTyping();
    window.setTimeout(() => {
      typing.remove();
      const result = findAnswer(text, language);
      result.language = result.language || language;
      addMessage(result.text, "bot", result.links, result.language);
      setMood(result.mood, 1900);
      speak(result.text, result.language);
    }, 420);
  }

  function availableSpeech() {
    return "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
  }

  function speechLocale(language) {
    return language === "hi" ? "hi-IN" : language === "mr" ? "mr-IN" : "en-IN";
  }

  function rankVoice(voice, language) {
    const lang = String(voice.lang || "").toLowerCase();
    const name = String(voice.name || "").toLowerCase();
    const target = speechLocale(language).toLowerCase();
    let score = 0;
    if (lang === target) score += 20;
    else if (lang.startsWith(target.slice(0, 2))) score += 10;
    if (lang === "en-in") score += 12;
    else if (lang.startsWith("en-us")) score += 10;
    else if (lang.startsWith("en-gb")) score += 8;
    else if (lang.startsWith("en")) score += 6;
    if (/google|natural|neural|wavenet/.test(name)) score += 4;
    if (voice.default) score += 2;
    return score;
  }

  function getVoices(language) {
    if (!availableSpeech()) return [];
    const voiceLanguage = language || getUiLanguage();
    return window.speechSynthesis.getVoices().slice().sort((a, b) => rankVoice(b, voiceLanguage) - rankVoice(a, voiceLanguage));
  }

  function populateVoices() {
    if (!voiceSelect) return;
    const voices = getVoices();
    voiceSelect.replaceChildren();
    const autoOption = document.createElement("option");
    autoOption.value = "";
    autoOption.textContent = UI_COPY[getUiLanguage()].autoVoice;
    voiceSelect.appendChild(autoOption);
    for (const voice of voices.slice(0, 20)) {
      const option = document.createElement("option");
      option.value = voice.voiceURI;
      option.textContent = `${voice.name} (${voice.lang})`;
      voiceSelect.appendChild(option);
    }
    voiceSelect.value = currentVoiceId;
    if (voices.length && voiceSelect.value !== currentVoiceId) {
      currentVoiceId = "";
      voiceSelect.value = "";
      saveSettings();
    }
  }

  function getSelectedVoice(language) {
    const voices = getVoices(language);
    const manualVoice = voices.find((voice) => voice.voiceURI === currentVoiceId);
    if (manualVoice) return manualVoice;
    const localVoice = voices.find((voice) => String(voice.lang || "").toLowerCase().startsWith(speechLocale(language).slice(0, 2).toLowerCase()));
    return localVoice || (language === "hi" || language === "mr" ? null : voices[0] || null);
  }

  function speechText(text) {
    return String(text)
      .replace(/https?:\/\/\S+/gi, "")
      .replace(/[^\x00-\uffff]/g, "")
      .replace(/\bDipesh\b/gi, "Deepesh")
      .replace(/\bAI\b/g, "A.I.")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stopSpeaking() {
    speechSequence += 1;
    if (availableSpeech()) window.speechSynthesis.cancel();
    talking = false;
    setStatus();
  }

  function speak(text, language) {
    if (!availableSpeech() || muted || !text) return;
    const spoken = speechText(text);
    if (!spoken) return;
    const currentSequence = ++speechSequence;
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(spoken);
    const spokenLanguage = language || getUiLanguage();
    const voice = getSelectedVoice(spokenLanguage);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = speechLocale(spokenLanguage);
    }
    utterance.rate = speakingRate;
    utterance.pitch = 1.05;
    utterance.onstart = () => {
      if (currentSequence !== speechSequence) return;
      talking = true;
      setStatus();
    };
    utterance.onend = () => {
      if (currentSequence !== speechSequence) return;
      talking = false;
      setStatus();
    };
    utterance.onerror = (event) => {
      if (currentSequence !== speechSequence) return;
      talking = false;
      setStatus();
      if (event.error !== "interrupted" && event.error !== "canceled") {
        console.warn("Orbi speech playback failed.", event.error);
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  function toggleMute() {
    muted = !muted;
    voiceToggle.textContent = muted ? "🔇" : "🔊";
    saveSettings();
    updateLocaleUi(getUiLanguage());
    if (muted) stopSpeaking();
  }

  function toggleSettings() {
    settingsPanel.hidden = !settingsPanel.hidden;
    settingsToggle.setAttribute("aria-expanded", String(!settingsPanel.hidden));
    if (!settingsPanel.hidden) populateVoices();
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      addMessage(UI_COPY[getUiLanguage()].unsupported, "bot");
      return;
    }
    if (activeRecognition) {
      activeRecognition.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    activeRecognition = recognition;
    recognition.lang = speechLocale(getUiLanguage());
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onstart = () => {
      listening = true;
      setStatus();
      setMood("excited");
    };
    recognition.onresult = (event) => {
      let transcript = "";
      let finalTranscript = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        transcript += result[0].transcript;
        if (result.isFinal) finalTranscript += result[0].transcript;
      }
      input.value = transcript;
      if (finalTranscript.trim()) sendMessage(finalTranscript);
    };
    recognition.onerror = (event) => {
      if (event.error !== "no-speech" && event.error !== "aborted") {
        addMessage(UI_COPY[getUiLanguage()].voiceError, "bot");
      }
    };
    recognition.onend = () => {
      if (activeRecognition === recognition) activeRecognition = null;
      listening = false;
      setStatus();
      if (robot.dataset.mood === "excited") setMood("idle");
    };
    try {
      recognition.start();
    } catch (error) {
      activeRecognition = null;
      listening = false;
      setStatus();
      addMessage(UI_COPY[getUiLanguage()].micError, "bot");
      console.warn("Orbi microphone could not start.", error);
    }
  }

  function beginDrag(event, element) {
    if (event.button !== undefined && event.button !== 0) return;
    if (event.target.closest("button:not(#orbiRobot),input,select,a")) return;
    dragging = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
      moved: false,
      element
    };
    try {
      element.setPointerCapture(event.pointerId);
    } catch (error) {
      console.warn("Orbi pointer capture is unavailable.", error);
    }
  }

  function onPointerMove(event) {
    if (dragging && event.pointerId === dragging.pointerId) {
      const deltaX = event.clientX - dragging.startX;
      const deltaY = event.clientY - dragging.startY;
      if (!dragging.moved && Math.hypot(deltaX, deltaY) > 5) {
        dragging.moved = true;
        suppressClick = true;
        bubble.hidden = true;
        robot.dataset.drag = "1";
        setMood("excited");
      }
      if (dragging.moved) {
        event.preventDefault();
        applyPosition(dragging.originX + deltaX, dragging.originY + deltaY, false);
      }
      return;
    }

    if (event.pointerType === "touch") return;
    const centerX = position.x + size.width / 2;
    const centerY = position.y + size.height / 2;
    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;
    const distance = Math.hypot(dx, dy);
    if (distance < 135) {
      robot.style.setProperty("--px", `${clamp(dx / 12, -3, 3)}px`);
      robot.style.setProperty("--py", `${clamp(dy / 15, -2.5, 2.5)}px`);
      robot.style.setProperty("--tilt", `${clamp(dx / 18, -8, 8)}deg`);
      if (!nearRobot && !open) {
        nearRobot = true;
        setMood("excited", 1200);
      }
    } else if (nearRobot) {
      nearRobot = false;
      robot.style.setProperty("--px", "0px");
      robot.style.setProperty("--py", "0px");
      robot.style.setProperty("--tilt", "0deg");
      setMood("idle");
    }
  }

  function endDrag(event) {
    if (!dragging || event.pointerId !== dragging.pointerId) return;
    const wasMoved = dragging.moved;
    if (wasMoved) {
      savePosition();
      robot.dataset.drag = "0";
      setMood("idle");
      window.setTimeout(() => {
        suppressClick = false;
      }, 80);
    }
    dragging = null;
  }

  function onRobotKeyDown(event) {
    const step = event.shiftKey ? 60 : 24;
    let x = position.x;
    let y = position.y;
    if (event.key === "ArrowLeft") x -= step;
    else if (event.key === "ArrowRight") x += step;
    else if (event.key === "ArrowUp") y -= step;
    else if (event.key === "ArrowDown") y += step;
    else return;
    event.preventDefault();
    applyPosition(x, y, true);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });
  quickQuestions.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-question]");
    if (button) sendMessage(button.dataset.question);
  });
  robot.addEventListener("click", () => {
    if (suppressClick) return;
    toggleChat();
  });
  robot.addEventListener("keydown", onRobotKeyDown);
  robot.addEventListener("pointerdown", (event) => beginDrag(event, robot));
  dragHandle.addEventListener("pointerdown", (event) => beginDrag(event, dragHandle));
  window.addEventListener("pointermove", onPointerMove, { passive: false });
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  document.getElementById("orbiClose").addEventListener("click", closeChat);
  voiceToggle.addEventListener("click", toggleMute);
  settingsToggle.addEventListener("click", toggleSettings);
  micButton.addEventListener("click", startListening);
  languageSelect.addEventListener("change", () => {
    if (!["auto", "en", "hi", "mr"].includes(languageSelect.value)) return;
    responseLanguage = languageSelect.value;
    lastDetectedLanguage = responseLanguage === "auto" ? "en" : responseLanguage;
    saveSettings();
    updateLocaleUi(getUiLanguage());
    if (!settingsPanel.hidden) populateVoices();
  });
  voiceSelect.addEventListener("change", () => {
    currentVoiceId = voiceSelect.value;
    saveSettings();
  });
  rateSelect.addEventListener("change", () => {
    speakingRate = Number(rateSelect.value) || 0.95;
    saveSettings();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && open) closeChat();
  });
  robot.addEventListener("pointerenter", () => {
    if (!open && !dragging) setMood("wave", 1800);
  });
  window.addEventListener("scroll", () => {
    if (hasGreetedOnScroll || open || dragging || window.scrollY < 140) return;
    hasGreetedOnScroll = true;
    setMood("wave", 2400);
    showBubble(SCROLL_GREETING[getUiLanguage()], 6500);
  }, { passive: true });
  window.addEventListener("resize", () => {
    const nextSize = getSize();
    const maxX = Math.max(1, window.innerWidth - size.width);
    const maxY = Math.max(1, window.innerHeight - size.height);
    const fx = position.x / maxX;
    const fy = position.y / maxY;
    size = nextSize;
    applyPosition(fx * Math.max(0, window.innerWidth - size.width), fy * Math.max(0, window.innerHeight - size.height), false);
  });

  languageSelect.value = responseLanguage;
  welcomeMessage = addMessage(WELCOME[getUiLanguage()], "bot");
  updateLocaleUi(getUiLanguage());
  populateVoices();
  if (availableSpeech()) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
    speechNotice.hidden = true;
  } else {
    voiceSelect.disabled = true;
    rateSelect.disabled = true;
    speechNotice.hidden = false;
  }
  voiceToggle.textContent = muted ? "🔇" : "🔊";
  rateSelect.value = String(speakingRate);
  updateLocaleUi(getUiLanguage());
  restorePosition();
  setStatus();
  window.setTimeout(() => {
    if (!open && !hasGreetedOnScroll) {
      setMood("wave", 2200);
      showBubble(BUBBLE_GREETING[getUiLanguage()], 5200);
    }
  }, 900);
})();
