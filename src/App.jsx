// App.js
import React, { useState, useEffect } from "react";
import "./App.css";

// ==================== DRAMAS - Korean Drama Related Images ====================
const crashLandingImage =
  "https://i.pinimg.com/736x/4a/2c/c1/4a2cc1fe15cf7343d14f9a527938b46e.jpg";
const squidGameImage =
  "https://i.pinimg.com/736x/69/24/d4/6924d4d4a7fab170daeda8a36eab5030.jpg";
const goblinImage =
  "https://i.pinimg.com/736x/71/77/17/717717aef9e4575139adffedb366251b.jpg";
const itaewonImage =
  "https://i.pinimg.com/1200x/20/e5/f6/20e5f6c0b510b78346ee5a3ec1c17588.jpg";
const hospitalImage =
  "https://i.pinimg.com/1200x/5c/1a/06/5c1a06ac31d66d89d5a7202910b2dbaa.jpg";

// ==================== MUSIC - K-Pop Related Images ====================
const btsImage =
  "https://i.pinimg.com/1200x/02/c2/1d/02c21df13bb094b68add6fc07f373a2b.jpg";
const blackpinkImage =
  "https://i.pinimg.com/736x/80/38/7b/80387bfb83dc54c9cfc04dcd276e3391.jpg";
const iuImage =
  "https://i.pinimg.com/736x/d4/0d/01/d40d01dc0afe2f019474fcdc4f83a4d7.jpg";
const newjeansImage =
  "https://i.pinimg.com/736x/e9/6d/85/e96d856abf7f277581476bcb5cb722dc.jpg";
const seventeenImage =
  "https://i.pinimg.com/1200x/e0/36/f5/e036f50fbd5f0a5a2ac041a24ce1aaa6.jpg";

// ==================== FOOD - Korean Food Images ====================
const kimchiImage =
  "https://i.pinimg.com/1200x/ff/94/40/ff944099cfa3072a27f2ed9b913545c3.jpg";
const bibimbapImage =
  "https://i.pinimg.com/1200x/0f/02/23/0f02235e0a8ceb2ec5253431fe84c43a.jpg";
const tteokbokkiImage =
  "https://i.pinimg.com/1200x/35/1f/d2/351fd20ec19d6b7bc957c4bd6d70c807.jpg";
const bulgogiImage =
  "https://i.pinimg.com/1200x/a5/b9/1d/a5b91ddde3649440363d5fde753085f6.jpg";
const japchaeImage =
  "https://i.pinimg.com/1200x/80/f6/e1/80f6e10f6709249534ce376523469081.jpg";
const samgyeopsalImage =
  "https://i.pinimg.com/1200x/ef/d0/01/efd001ea73facb9d6d4ff0e4013e069f.jpg";

// ==================== TRADITIONS - Korean Tradition Images ====================
const hanbokImage =
  "https://i.pinimg.com/736x/44/e2/9e/44e29eab8c92c2ee509a6bfc2c7208cf.jpg";
const seollalImage =
  "https://i.pinimg.com/736x/7f/73/aa/7f73aae10f31d8ca92d37779e904fa18.jpg";
const chuseokImage =
  "https://i.pinimg.com/1200x/68/0c/3b/680c3b26cbfccb2a013d260923f74151.jpg";
const doljanchiImage =
  "https://i.pinimg.com/736x/3d/ef/4e/3def4e5ffd13b012483932d42e158b61.jpg";
const taekwondoImage =
  "https://i.pinimg.com/1200x/9e/05/dc/9e05dc36374cc6fdb511e588bbb24d37.jpg";

// ==================== PLACES - Korean Places Images ====================
const gyeongbokgungImage =
  "https://i.pinimg.com/1200x/e0/d0/a1/e0d0a13e934b3e5bb68379b20f313cc5.jpg";
const bukchonImage =
  "https://i.pinimg.com/1200x/1e/3b/83/1e3b838280ae953e88f5bc83a4dda142.jpg";
const jejuImage =
  "https://i.pinimg.com/1200x/88/a0/21/88a021468056292b9838f10def7754ea.jpg";
const busanImage =
  "https://i.pinimg.com/1200x/28/a8/b6/28a8b6753c59762686c80da6eaa1b03b.jpg";

// ==================== HISTORY - Korean History Images ====================
const kingSejongImage =
  "https://i.pinimg.com/736x/19/76/fb/1976fbdfcaa7bbdaef87ade71b8ce275.jpg";
const joseonImage =
  "https://i.pinimg.com/1200x/09/a7/c1/09a7c125bbfee4d8a289e75c9d94e4a8.jpg";
const koreanWarImage =
  "https://i.pinimg.com/736x/04/cb/7e/04cb7ece41818c5f6a376a4dcfb61980.jpg";
const economicMiracleImage =
  "https://i.pinimg.com/1200x/a8/55/ba/a855bad3803f0e7b81ccc627d3fadaf2.jpg";

// ==================== EDUCATION - Korean Education Images ====================
const snuImage =
  "https://i.pinimg.com/1200x/c4/da/dd/c4dadd63c4be0eb84bfb13cb76db913a.jpg";
const kaistImage = 
  "https://uploaded.kcampus.kr/img_Sub53110_01_ba894ddada.jpg";
const hagwonImage =
  "https://i.pinimg.com/736x/ca/82/21/ca82217b949766575df4406b8f33901b.jpg";
const suneungImage =
  "https://i.pinimg.com/736x/f2/1d/5a/f21d5a82e0e8c46c62b07de463dfa857.jpg";

// ==================== JOBS - Korean Jobs Images ====================
const samsungImage =
  "https://i.pinimg.com/736x/07/31/75/073175aed91c79cb3d6d272ef1cecc3c.jpg";
const hyundaiImage =
  "https://i.pinimg.com/1200x/11/4b/33/114b333fc2c3c1c83982099fdeb02edd.jpg";
const startupImage =
  "https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=600";
const teachingImage =
  "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600";

// ==================== HOSPITALITY - Korean Hospitality Images ====================
const hanokStayImage =
  "https://i.pinimg.com/1200x/4f/56/18/4f56182d923dbbfef957159329dccd92.jpg";
const jjimjilbangImage =
  "https://i.pinimg.com/736x/60/1d/f5/601df53fb1fcf338eec315fe28e0cc7e.jpg";
const pojangmachaImage =
  "https://i.pinimg.com/736x/68/75/1c/68751cf1409cf8b611724d83c04256b3.jpg";
const noraebangImage =
  "https://i.pinimg.com/736x/fe/51/bf/fe51bf95b06e5ef19316b13cfc1a9c90.jpg";

// ==================== DATA ====================

const koreanContent = {
  dramas: [
    {
      id: 1,
      title: "Crash Landing on You",
      year: 2019,
      image: crashLandingImage,
      description:
        "A South Korean heiress accidentally paraglides into North Korea.",
      watchOn: "Netflix",
      rating: 4.8,
      genre: ["Romance", "Comedy", "Drama"],
      cast: ["Hyun Bin", "Son Ye-jin"],
    },
    {
      id: 2,
      title: "Squid Game",
      year: 2021,
      image: squidGameImage,
      description: "Contestants compete in deadly children's games for money.",
      watchOn: "Netflix",
      rating: 4.7,
      genre: ["Thriller", "Drama", "Action"],
      cast: ["Lee Jung-jae", "Park Hae-soo"],
    },
    {
      id: 3,
      title: "Goblin",
      year: 2016,
      image: goblinImage,
      description:
        "An immortal goblin searches for his bride to end his curse.",
      watchOn: "Viki",
      rating: 4.9,
      genre: ["Fantasy", "Romance", "Drama"],
      cast: ["Gong Yoo", "Kim Go-eun"],
    },
    {
      id: 4,
      title: "Itaewon Class",
      year: 2020,
      image: itaewonImage,
      description: "An ex-con opens a bar and seeks revenge.",
      watchOn: "Netflix",
      rating: 4.6,
      genre: ["Drama", "Business"],
      cast: ["Park Seo-joon", "Kim Da-mi"],
    },
    {
      id: 5,
      title: "Hospital Playlist",
      year: 2020,
      image: hospitalImage,
      description: "Five doctor friends share life, love, and music.",
      watchOn: "Netflix",
      rating: 4.8,
      genre: ["Medical", "Drama", "Comedy"],
      cast: ["Jo Jung-suk", "Yoo Yeon-seok"],
    },
  ],

  music: [
    {
      id: 1,
      artist: "BTS",
      song: "Dynamite",
      image: btsImage,
      debut: 2013,
      albums: 9,
      awards: 45,
    },
    {
      id: 2,
      artist: "BLACKPINK",
      song: "How You Like That",
      image: blackpinkImage,
      debut: 2016,
      albums: 4,
      awards: 30,
    },
    {
      id: 3,
      artist: "IU",
      song: "Love Poem",
      image: iuImage,
      debut: 2008,
      albums: 5,
      awards: 50,
    },
    {
      id: 4,
      artist: "NewJeans",
      song: "Super Shy",
      image: newjeansImage,
      debut: 2022,
      albums: 2,
      awards: 15,
    },
    {
      id: 5,
      artist: "SEVENTEEN",
      song: "Super",
      image: seventeenImage,
      debut: 2015,
      albums: 10,
      awards: 35,
    },
  ],

  food: [
    {
      id: 1,
      name: "Kimchi",
      image: kimchiImage,
      koreanName: "김치",
      spiceLevel: "Medium",
      description: "Fermented vegetables with Korean spices",
      ingredients: [
        "Napa cabbage",
        "Korean radish",
        "Gochugaru",
        "Garlic",
        "Ginger",
        "Fish sauce",
      ],
    },
    {
      id: 2,
      name: "Bibimbap",
      image: bibimbapImage,
      koreanName: "비빔밥",
      spiceLevel: "Mild to Medium",
      description: "Mixed rice with vegetables and meat",
      ingredients: [
        "Rice",
        "Vegetables",
        "Beef",
        "Egg",
        "Gochujang",
        "Sesame oil",
      ],
    },
    {
      id: 3,
      name: "Tteokbokki",
      image: tteokbokkiImage,
      koreanName: "떡볶이",
      spiceLevel: "Spicy",
      description: "Spicy rice cakes in gochujang sauce",
      ingredients: [
        "Rice cakes",
        "Fish cakes",
        "Gochujang",
        "Gochugaru",
        "Garlic",
        "Soy sauce",
      ],
    },
    {
      id: 4,
      name: "Bulgogi",
      image: bulgogiImage,
      koreanName: "불고기",
      spiceLevel: "Mild",
      description: "Marinated grilled beef",
      ingredients: [
        "Beef",
        "Soy sauce",
        "Sugar",
        "Garlic",
        "Sesame oil",
        "Pear",
      ],
    },
    {
      id: 5,
      name: "Japchae",
      image: japchaeImage,
      koreanName: "잡채",
      spiceLevel: "Mild",
      description: "Stir-fried glass noodles with vegetables",
      ingredients: [
        "Sweet potato noodles",
        "Spinach",
        "Carrots",
        "Onions",
        "Mushrooms",
        "Beef",
      ],
    },
    {
      id: 6,
      name: "Samgyeopsal",
      image: samgyeopsalImage,
      koreanName: "삼겹살",
      spiceLevel: "Mild",
      description: "Grilled pork belly served with ssam",
      ingredients: [
        "Pork belly",
        "Lettuce",
        "Garlic",
        "Ssamjang",
        "Green onions",
      ],
    },
  ],

  language: [
    {
      id: 1,
      phrase: "안녕하세요",
      romanization: "Annyeonghaseyo",
      meaning: "Hello",
      usage: "Formal greeting",
      difficulty: "Easy",
    },
    {
      id: 2,
      phrase: "감사합니다",
      romanization: "Gamsahamnida",
      meaning: "Thank you",
      usage: "Formal thanks",
      difficulty: "Easy",
    },
    {
      id: 3,
      phrase: "사랑해요",
      romanization: "Saranghaeyo",
      meaning: "I love you",
      usage: "Romantic expression",
      difficulty: "Medium",
    },
    {
      id: 4,
      phrase: "맛있게 드세요",
      romanization: "Masitge deuseyo",
      meaning: "Enjoy your meal",
      usage: "Before eating",
      difficulty: "Hard",
    },
    {
      id: 5,
      phrase: "축하합니다",
      romanization: "Chukahamnida",
      meaning: "Congratulations",
      usage: "Celebrations",
      difficulty: "Medium",
    },
    {
      id: 6,
      phrase: "괜찮아요",
      romanization: "Gwaenchanayo",
      meaning: "It's okay / I'm fine",
      usage: "Reassurance",
      difficulty: "Medium",
    },
    {
      id: 7,
      phrase: "진짜요?",
      romanization: "Jinjayo?",
      meaning: "Really?",
      usage: "Question",
      difficulty: "Easy",
    },
  ],

  traditions: [
    {
      id: 1,
      name: "Hanbok",
      image: hanbokImage,
      description: "Traditional Korean clothing",
      significance: "Worn during festivals and celebrations",
      occasions: ["Weddings", "Lunar New Year", "Chuseok", "Birthdays"],
    },
    {
      id: 2,
      name: "Seollal",
      image: seollalImage,
      description: "Lunar New Year celebration",
      significance: "Honoring ancestors and family gatherings",
      traditions: [
        "Ancestral rites",
        "Eating tteokguk",
        "Playing yutnori",
        "Wearing hanbok",
      ],
    },
    {
      id: 3,
      name: "Chuseok",
      image: chuseokImage,
      description: "Korean Thanksgiving harvest festival",
      significance: "Harvest celebration and ancestor worship",
      traditions: [
        "Ancestral rites",
        "Making songpyeon",
        "Ganggangsullae dance",
      ],
    },
    {
      id: 4,
      name: "Doljanchi",
      image: doljanchiImage,
      description: "First birthday celebration",
      significance: "Celebrating baby's first year",
      traditions: ["Doljabi ceremony", "Special foods", "Family gathering"],
    },
    {
      id: 5,
      name: "Taekwondo",
      image: taekwondoImage,
      description: "Korean martial art",
      significance: "Self-defense and discipline",
      traditions: ["Forms", "Sparring", "Breaking techniques", "Meditation"],
    },
  ],

  places: [
    {
      id: 1,
      name: "Gyeongbokgung Palace",
      image: gyeongbokgungImage,
      location: "Seoul",
      description: "The largest royal palace from the Joseon dynasty",
      built: "1395",
      significance: "Main royal palace of Joseon dynasty",
      features: [
        "Gwanghwamun Gate",
        "Gyeonghoeru Pavilion",
        "National Palace Museum",
      ],
    },
    {
      id: 2,
      name: "Bukchon Hanok Village",
      image: bukchonImage,
      location: "Seoul",
      description: "Traditional Korean village with hanok houses",
      built: "Traditional period",
      significance: "Preserves traditional Korean architecture",
      attractions: ["Hanok stays", "Cultural centers", "Craft workshops"],
    },
    {
      id: 3,
      name: "Jeju Island",
      image: jejuImage,
      location: "Jeju Province",
      description: "Volcanic island with beautiful landscapes",
      built: "Natural formation",
      significance: "UNESCO World Heritage site",
      attractions: [
        "Hallasan Mountain",
        "Manjanggul Cave",
        "Seongsan Ilchulbong",
      ],
    },
    {
      id: 4,
      name: "Busan",
      image: busanImage,
      location: "South Gyeongsang Province",
      description: "South Korea's second-largest city and port",
      built: "Historical port city",
      significance: "Major port and beach destination",
      attractions: ["Haeundae Beach", "Gamcheon Village", "Jagalchi Market"],
    },
  ],

  // NEW SECTION: Korean History
  history: [
    {
      id: 1,
      title: "King Sejong the Great",
      image: kingSejongImage,
      period: "Joseon Dynasty (1418-1450)",
      description: "Created Hangul, the Korean alphabet",
      achievements: [
        "Invented Hangul to increase literacy",
        "Advanced science and technology",
        "Improved agricultural techniques",
        "Created medical texts for common people",
      ],
      funFact: "King Sejong is the only Korean ruler with 'Great' in his title",
    },
    {
      id: 2,
      title: "Joseon Dynasty",
      image: joseonImage,
      period: "1392-1897",
      description: "Korea's longest-ruling Confucian dynasty",
      achievements: [
        "Created Korean alphabet",
        "Built magnificent palaces",
        "Developed Confucian society",
        "Created scientific instruments like the rain gauge",
      ],
      funFact: "The dynasty lasted over 500 years with 27 kings",
    },
    {
      id: 3,
      title: "Korean War",
      image: koreanWarImage,
      period: "1950-1953",
      description: "Conflict that divided Korea into North and South",
      achievements: [
        "Rapid reconstruction after war",
        "Economic miracle following devastation",
        "Strong US-South Korea alliance formed",
      ],
      funFact:
        "Technically, the war never ended - only an armistice was signed",
    },
    {
      id: 4,
      title: "Economic Miracle",
      image: economicMiracleImage,
      period: "1960s-1990s",
      description: "Rapid industrialization and economic growth",
      achievements: [
        "Transformed from poorest to 12th largest economy",
        "Home to global brands like Samsung, Hyundai",
        "Hosted 1988 Olympics",
        "Joined OECD in 1996",
      ],
      funFact: "Called the 'Miracle on the Han River'",
    },
  ],

  // NEW SECTION: Education
  education: [
    {
      id: 1,
      name: "Seoul National University",
      image: snuImage,
      type: "University",
      ranking: "#1 in South Korea",
      description: "Korea's most prestigious national university",
      facts: [
        "Founded in 1946",
        "Produces most Korean politicians and CEOs",
        "Has 3 campuses in Seoul",
        "16 Nobel laureates affiliated",
      ],
      motto: "Veritas lux mea (Truth is my light)",
    },
    {
      id: 2,
      name: "KAIST",
      image: kaistImage,
      type: "University",
      ranking: "Top technical university",
      description: "Korea Advanced Institute of Science and Technology",
      facts: [
        "Korea's first research-oriented university",
        "Instruction primarily in English",
        "Known as 'MIT of Asia'",
        "Strong focus on innovation",
      ],
      motto: "Highest honor to serve the nation",
    },
    {
      id: 3,
      name: "Hagwon Culture",
      image: hagwonImage,
      type: "Private Academies",
      ranking: "Ubiquitous",
      description: "Private cram schools for after-school education",
      facts: [
        "90% of Korean students attend hagwons",
        "Industry worth over $20 billion",
        "Subjects include academics, arts, sports",
        "Students study average 2-3 hours after school",
      ],
      funFact:
        "The 'hagwon curfew' was introduced to limit late-night studying",
    },
    {
      id: 4,
      name: "Suneung",
      image: suneungImage,
      type: "National Exam",
      ranking: "Life-determining",
      description: "College Scholastic Ability Test",
      facts: [
        "8-hour exam determines university admission",
        "Nation stops for listening sections",
        "Flights grounded during exam",
        "Latecomers not allowed - police escort provided",
      ],
      funFact: "Stock market opens late, buses rerouted on exam day",
    },
  ],

  // NEW SECTION: Jobs & Careers
  jobs: [
    {
      id: 1,
      company: "Samsung",
      image: samsungImage,
      industry: "Technology",
      description: "Largest chaebol (conglomerate) in South Korea",
      opportunities: [
        "Electronics division",
        "Semiconductor manufacturing",
        "Research & Development",
        "Global marketing",
      ],
      benefits: [
        "Competitive salary",
        "Housing support",
        "Education for children",
        "Global rotation programs",
      ],
      funFact: "Samsung makes up 20% of South Korea's GDP",
    },
    {
      id: 2,
      company: "Hyundai",
      image: hyundaiImage,
      industry: "Automotive & Construction",
      description: "Global automotive and construction giant",
      opportunities: [
        "Automotive engineering",
        "Shipbuilding",
        "Construction projects",
        "Design centers",
      ],
      benefits: [
        "Car lease programs",
        "Global assignments",
        "Technical training",
        "Health benefits",
      ],
      funFact: "Hyundai built the world's largest shipyard",
    },
    {
      id: 3,
      company: "Startup Ecosystem",
      image: startupImage,
      industry: "Technology & Innovation",
      description: "Thriving startup scene in Pangyo and Gangnam",
      opportunities: [
        "Tech startups",
        "Fintech companies",
        "Game development",
        "AI research",
      ],
      benefits: [
        "Stock options",
        "Flexible culture",
        "Rapid growth",
        "International exposure",
      ],
      funFact: "Seoul has one of the fastest internet speeds globally",
    },
    {
      id: 4,
      company: "Teaching English",
      image: teachingImage,
      industry: "Education",
      description: "Popular career for foreigners in Korea",
      opportunities: [
        "Public schools (EPIK program)",
        "Private academies (hagwons)",
        "Universities",
        "Corporate teaching",
      ],
      benefits: [
        "Free housing provided",
        "Flight reimbursement",
        "Severance pay",
        "Health insurance",
      ],
      funFact: "Over 20,000 native English teachers work in Korea",
    },
  ],

  // NEW SECTION: Hospitality & Entertainment
  hospitality: [
    {
      id: 1,
      name: "Hanok Stays",
      image: hanokStayImage,
      type: "Traditional Accommodation",
      description: "Stay in traditional Korean houses",
      experiences: [
        "Sleep on ondol (heated floors)",
        "Wear hanbok",
        "Tea ceremonies",
        "Traditional breakfast",
      ],
      locations: ["Bukchon", "Jeonju Hanok Village", "Andong"],
      funFact: "Some hanoks are over 100 years old",
    },
    {
      id: 2,
      name: "Jjimjilbang",
      image: jjimjilbangImage,
      type: "Korean Spa",
      description: "Public bathhouse and sauna experience",
      experiences: [
        "Hot and cold baths",
        "Saunas with various temperatures",
        "Scrub services (seshin)",
        "Rest areas with TV and food",
      ],
      amenities: [
        "Sleeping quarters",
        "Restaurant",
        "PC room",
        "Fitness center",
      ],
      funFact: "You can sleep overnight for around $10-15",
    },
    {
      id: 3,
      name: "Pojangmacha",
      image: pojangmachaImage,
      type: "Street Food Tents",
      description: "Covered street food stalls",
      experiences: [
        "Late-night snacking",
        "Soju with anju (snacks)",
        "Tteokbokki and sundae",
        "Meeting locals",
      ],
      popularFoods: ["Odeng (fish cake)", "Twigim (fried foods)", "Ramyeon"],
      funFact: "Open late until 2-4 AM in busy areas",
    },
    {
      id: 4,
      name: "Noraebang",
      image: noraebangImage,
      type: "Karaoke Rooms",
      description: "Singing room entertainment",
      experiences: [
        "Private room with friends",
        "Huge song selection",
        "Tambourines provided",
        "Food and drink service",
      ],
      features: ["Sound system", "Disco lights", "Recording options"],
      funFact: "Some noraebangs have costume rentals",
    },
  ],

  // NEW SECTION: Fun Facts
  funFacts: [
    {
      id: 1,
      category: "Technology",
      fact: "South Korea has the world's fastest average internet speed",
      details: "Average speed over 200 Mbps, 5G covers 90% of population",
    },
    {
      id: 2,
      category: "Food",
      fact: "Kimchi has over 200 variations",
      details: "Made with different vegetables and regional variations",
    },
    {
      id: 3,
      category: "Culture",
      fact: "Blood types are important in relationships",
      details: "Koreans believe blood type determines personality",
    },
    {
      id: 4,
      category: "Work",
      fact: "Korea has 'ppeong' culture",
      details: "Drinking shots turning head away from elders shows respect",
    },
    {
      id: 5,
      category: "Technology",
      fact: "South Korea has robotic prison guards",
      details: "Robots patrol prisons to monitor inmates",
    },
    {
      id: 6,
      category: "Daily Life",
      fact: "Tipping is not customary",
      details: "Tipping can be considered rude in most situations",
    },
    {
      id: 7,
      category: "Transportation",
      fact: "Seoul subway is one of world's longest",
      details: "Over 300 stations with free WiFi and phone charging",
    },
    {
      id: 8,
      category: "Demographics",
      fact: "Almost everyone has the same last names",
      details: "Kim, Lee, and Park make up 45% of population",
    },
  ],
};

// ==================== COMPONENT ====================
function App() {
  // ... (keep all the component logic exactly the same as before)
  const [activeTab, setActiveTab] = useState("dramas");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [quizActive, setQuizActive] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [languageQuiz, setLanguageQuiz] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [learningMode, setLearningMode] = useState(false);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showDailyFact, setShowDailyFact] = useState(true);
  const [currentFactIndex, setCurrentFactIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("koreanFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    // Check for dark mode preference
    const darkModePref = localStorage.getItem("darkMode");
    if (darkModePref) {
      setIsDarkMode(JSON.parse(darkModePref));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("koreanFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  // Initialize language quiz
  useEffect(() => {
    if (activeTab === "language" && languageQuiz.length === 0) {
      generateQuiz();
    }
  }, [activeTab, languageQuiz.length]);

  // Rotate daily fact
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFactIndex((prev) =>
        prev === koreanContent.funFacts.length - 1 ? 0 : prev + 1,
      );
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const generateQuiz = () => {
    const quiz = koreanContent.language.map((item) => ({
      id: item.id,
      question: `What does "${item.phrase}" (${item.romanization}) mean?`,
      options: generateOptions(item.meaning),
      correct: item.meaning,
    }));
    setLanguageQuiz(quiz);
  };

  const generateOptions = (correctAnswer) => {
    const allMeanings = koreanContent.language.map((item) => item.meaning);
    const options = [correctAnswer];
    while (options.length < 4) {
      const random =
        allMeanings[Math.floor(Math.random() * allMeanings.length)];
      if (!options.includes(random)) {
        options.push(random);
      }
    }
    return shuffleArray(options);
  };

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const handleFavorite = (item) => {
    const exists = favorites.some(
      (fav) => fav.id === item.id && fav.type === activeTab,
    );
    if (exists) {
      setFavorites(
        favorites.filter(
          (fav) => !(fav.id === item.id && fav.type === activeTab),
        ),
      );
      showNotificationMessage("Removed from favorites");
    } else {
      setFavorites([...favorites, { ...item, type: activeTab }]);
      showNotificationMessage("Added to favorites");
    }
  };

  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleQuizAnswer = (questionId, answer) => {
    setQuizAnswers({
      ...quizAnswers,
      [questionId]: answer,
    });
  };

  const submitQuiz = () => {
    let score = 0;
    languageQuiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correct) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
    showNotificationMessage(
      `Quiz completed! Score: ${score}/${languageQuiz.length}`,
    );
  };

  const resetQuiz = () => {
    generateQuiz();
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const shareContent = (item) => {
    if (navigator.share) {
      navigator
        .share({
          title: item.name || item.title || item.artist,
          text: `Check out this Korean culture item: ${item.name || item.title || item.artist}`,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(
        `Check out this Korean culture item: ${item.name || item.title || item.artist}`,
      );
      showNotificationMessage("Link copied to clipboard!");
    }
  };

  // Welcome Modal
  const WelcomeModal = () => {
    if (!showWelcomeModal) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowWelcomeModal(false)}>
        <div
          className="modal-content welcome-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={() => setShowWelcomeModal(false)}
          >
            ×
          </button>
          <div className="welcome-content">
            <h1>🇰🇷 Welcome to Korean Culture Explorer!</h1>
            <p>
              Discover the rich and vibrant culture of South Korea through our
              interactive platform.
            </p>
            <div className="welcome-features">
              <div className="feature">
                <span className="feature-icon">🎬</span>
                <h3>Korean Dramas</h3>
                <p>Explore popular K-dramas</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🎵</span>
                <h3>K-Pop Music</h3>
                <p>Learn about your favorite artists</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🍜</span>
                <h3>Korean Food</h3>
                <p>Discover delicious cuisine</p>
              </div>
              <div className="feature">
                <span className="feature-icon">📚</span>
                <h3>History & Education</h3>
                <p>Deep dive into Korean culture</p>
              </div>
            </div>
            <button
              className="get-started-btn"
              onClick={() => setShowWelcomeModal(false)}
            >
              Start Exploring
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Daily Fact Banner
  const DailyFactBanner = () => {
    if (!showDailyFact) return null;

    const fact = koreanContent.funFacts[currentFactIndex];
    return (
      <div className="daily-fact-banner">
        <div className="fact-content">
          <span className="fact-icon">💡</span>
          <div className="fact-text">
            <strong>Did you know?</strong> {fact.fact} - {fact.details}
          </div>
          <button
            className="close-fact"
            onClick={() => setShowDailyFact(false)}
          >
            ×
          </button>
        </div>
      </div>
    );
  };

  // Render functions for different tabs
  const renderDramas = () => {
    const filtered = koreanContent.dramas.filter(
      (drama) =>
        drama.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (drama.cast &&
          drama.cast.some((actor) =>
            actor.toLowerCase().includes(searchTerm.toLowerCase()),
          )),
    );

    return (
      <div className="content-grid">
        {filtered.map((drama) => (
          <div key={drama.id} className="content-card drama-card">
            <div className="card-image">
              <img src={drama.image} alt={drama.title} />
              <div className="card-rating-badge">⭐ {drama.rating}</div>
            </div>
            <div className="card-content">
              <h3>{drama.title}</h3>
              <div className="card-meta">
                <span>{drama.year}</span>
                <span>📺 {drama.watchOn}</span>
              </div>
              <p className="card-description">{drama.description}</p>
              <div className="card-tags">
                {drama.genre &&
                  drama.genre.map((g, i) => (
                    <span key={i} className="tag">
                      {g}
                    </span>
                  ))}
              </div>
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(drama)}
                  className="details-btn"
                >
                  Details
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(drama)}
                    className={`favorite-btn ${favorites.some((f) => f.id === drama.id && f.type === "dramas") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === drama.id && f.type === "dramas",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(drama)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderMusic = () => {
    const filtered = koreanContent.music.filter(
      (music) =>
        music.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        music.song.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="content-grid">
        {filtered.map((artist) => (
          <div key={artist.id} className="content-card music-card">
            <div className="card-image">
              <img src={artist.image} alt={artist.artist} />
            </div>
            <div className="card-content">
              <h3>{artist.artist}</h3>
              <p className="song-title">🎵 {artist.song}</p>
              <div className="artist-stats">
                <span>📅 {artist.debut}</span>
                <span>💿 {artist.albums}</span>
                <span>🏆 {artist.awards}</span>
              </div>
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(artist)}
                  className="details-btn"
                >
                  Details
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(artist)}
                    className={`favorite-btn ${favorites.some((f) => f.id === artist.id && f.type === "music") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === artist.id && f.type === "music",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(artist)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderFood = () => {
    const filtered = koreanContent.food.filter(
      (food) =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (food.koreanName && food.koreanName.includes(searchTerm)),
    );

    return (
      <div className="content-grid food-grid">
        {filtered.map((food) => (
          <div key={food.id} className="content-card food-card">
            <div className="card-image">
              <img src={food.image} alt={food.name} />
              <div className="spice-indicator" data-spice={food.spiceLevel}>
                🌶️ {food.spiceLevel}
              </div>
            </div>
            <div className="card-content">
              <h3>{food.name}</h3>
              <p className="korean-name">{food.koreanName}</p>
              <p className="food-description">{food.description}</p>
              <div className="ingredients">
                <div className="ingredient-tags">
                  {food.ingredients &&
                    food.ingredients.slice(0, 3).map((ing, i) => (
                      <span key={i} className="ingredient-tag">
                        {ing}
                      </span>
                    ))}
                  {food.ingredients.length > 3 && (
                    <span className="ingredient-tag more">
                      +{food.ingredients.length - 3}
                    </span>
                  )}
                </div>
              </div>
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(food)}
                  className="details-btn"
                >
                  Recipe
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(food)}
                    className={`favorite-btn ${favorites.some((f) => f.id === food.id && f.type === "food") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === food.id && f.type === "food",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(food)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderLanguage = () => {
    if (learningMode) {
      const phrase = koreanContent.language[currentPhraseIndex];
      return (
        <div className="learning-mode">
          <h2>Learn Korean Phrases</h2>
          <div className="phrase-card learning-card">
            <div className="phrase-display">
              <div className="hangul">{phrase.phrase}</div>
              <div className="romanization">{phrase.romanization}</div>
              {showAnswer && (
                <div className="meaning">
                  <strong>Meaning:</strong> {phrase.meaning}
                  <br />
                  <strong>Usage:</strong> {phrase.usage}
                </div>
              )}
              <div
                className="difficulty-badge"
                data-difficulty={phrase.difficulty}
              >
                {phrase.difficulty}
              </div>
            </div>
            <div className="phrase-controls">
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className={showAnswer ? "hide-btn" : "show-btn"}
              >
                {showAnswer ? "Hide Answer" : "Show Answer"}
              </button>
              <div className="nav-controls">
                <button
                  onClick={() => {
                    if (currentPhraseIndex > 0) {
                      setCurrentPhraseIndex(currentPhraseIndex - 1);
                      setShowAnswer(false);
                    }
                  }}
                  disabled={currentPhraseIndex === 0}
                >
                  ← Previous
                </button>
                <span className="progress">
                  {currentPhraseIndex + 1} / {koreanContent.language.length}
                </span>
                <button
                  onClick={() => {
                    if (
                      currentPhraseIndex <
                      koreanContent.language.length - 1
                    ) {
                      setCurrentPhraseIndex(currentPhraseIndex + 1);
                      setShowAnswer(false);
                    }
                  }}
                  disabled={
                    currentPhraseIndex === koreanContent.language.length - 1
                  }
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={() => setLearningMode(false)}
            className="exit-learning"
          >
            Exit Learning Mode
          </button>
        </div>
      );
    }

    if (quizActive) {
      return (
        <div className="quiz-mode">
          <h2>Korean Language Quiz</h2>
          {quizSubmitted ? (
            <div className="quiz-results">
              <div className="score-circle">
                <span className="score-number">{quizScore}</span>
                <span className="score-total">/{languageQuiz.length}</span>
              </div>
              <h3>
                {quizScore === languageQuiz.length
                  ? "Perfect! 🎉"
                  : quizScore >= languageQuiz.length / 2
                    ? "Good job! 📚"
                    : "Keep practicing! 💪"}
              </h3>
              <div className="quiz-result-actions">
                <button onClick={resetQuiz} className="retake-quiz">
                  Retake Quiz
                </button>
                <button
                  onClick={() => setQuizActive(false)}
                  className="exit-quiz"
                >
                  Exit Quiz
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="quiz-progress">
                Question {Object.keys(quizAnswers).length + 1} /{" "}
                {languageQuiz.length}
              </div>
              {languageQuiz.map((q, index) => (
                <div key={q.id} className="quiz-question">
                  <p>
                    <strong>Question {index + 1}:</strong> {q.question}
                  </p>
                  <div className="quiz-options">
                    {q.options.map((option, i) => (
                      <label
                        key={i}
                        className={`quiz-option ${quizAnswers[q.id] === option ? "selected" : ""}`}
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={option}
                          checked={quizAnswers[q.id] === option}
                          onChange={() => handleQuizAnswer(q.id, option)}
                        />
                        <span className="option-text">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <button
                onClick={submitQuiz}
                className="submit-quiz"
                disabled={
                  Object.keys(quizAnswers).length !== languageQuiz.length
                }
              >
                Submit Quiz
              </button>
            </>
          )}
        </div>
      );
    }

    return (
      <div className="language-section">
        <div className="language-controls">
          <button onClick={() => setLearningMode(true)} className="learn-btn">
            📚 Learning Mode
          </button>
          <button onClick={() => setQuizActive(true)} className="quiz-btn">
            ✍️ Take Quiz
          </button>
        </div>
        <div className="phrases-grid">
          {koreanContent.language.map((phrase) => (
            <div key={phrase.id} className="phrase-item">
              <div className="phrase-header">
                <span className="hangul-small">{phrase.phrase}</span>
                <span
                  className={`difficulty-badge ${phrase.difficulty.toLowerCase()}`}
                >
                  {phrase.difficulty}
                </span>
              </div>
              <div className="phrase-body">
                <p className="romanization-small">{phrase.romanization}</p>
                <p className="meaning-small">
                  <strong>{phrase.meaning}</strong>
                </p>
                <p className="usage-small">{phrase.usage}</p>
              </div>
              <button
                onClick={() => handleFavorite(phrase)}
                className={`favorite-small ${favorites.some((f) => f.id === phrase.id && f.type === "language") ? "active" : ""}`}
              >
                {favorites.some(
                  (f) => f.id === phrase.id && f.type === "language",
                )
                  ? "❤️"
                  : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTraditions = () => {
    const filtered = koreanContent.traditions.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="content-grid">
        {filtered.map((item) => (
          <div key={item.id} className="content-card tradition-card">
            <div className="card-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="card-content">
              <h3>{item.name}</h3>
              <p className="tradition-description">{item.description}</p>
              <p className="significance">
                <strong>Significance:</strong> {item.significance}
              </p>
              {item.occasions && (
                <div className="occasions">
                  <div className="occasion-tags">
                    {item.occasions.slice(0, 2).map((occ, i) => (
                      <span key={i} className="occasion-tag">
                        {occ}
                      </span>
                    ))}
                    {item.occasions.length > 2 && (
                      <span className="occasion-tag more">
                        +{item.occasions.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              )}
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="details-btn"
                >
                  Learn More
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(item)}
                    className={`favorite-btn ${favorites.some((f) => f.id === item.id && f.type === "traditions") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === item.id && f.type === "traditions",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(item)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderPlaces = () => {
    const filtered = koreanContent.places.filter(
      (place) =>
        place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.location.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="places-container">
        {filtered.map((place) => (
          <div key={place.id} className="place-card">
            <div className="place-image">
              <img src={place.image} alt={place.name} />
              <div className="place-location-badge">📍 {place.location}</div>
            </div>
            <div className="place-content">
              <h3>{place.name}</h3>
              <p className="place-description">{place.description}</p>
              <div className="place-details">
                <span>🏛️ {place.built}</span>
              </div>
              {place.attractions && (
                <div className="attractions">
                  <strong>Top attractions:</strong>
                  <ul>
                    {place.attractions.slice(0, 2).map((att, i) => (
                      <li key={i}>{att}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(place)}
                  className="details-btn"
                >
                  Explore
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(place)}
                    className={`favorite-btn ${favorites.some((f) => f.id === place.id && f.type === "places") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === place.id && f.type === "places",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(place)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderHistory = () => {
    const filtered = koreanContent.history.filter(
      (item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.period.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="content-grid">
        {filtered.map((item) => (
          <div key={item.id} className="content-card history-card">
            <div className="card-image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="card-content">
              <h3>{item.title}</h3>
              <p className="period">{item.period}</p>
              <p className="description">{item.description}</p>
              {item.funFact && (
                <div className="fun-fact">
                  <strong>Fun Fact:</strong> {item.funFact}
                </div>
              )}
              <div className="achievements">
                <strong>Key Achievements:</strong>
                <ul>
                  {item.achievements.slice(0, 2).map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="details-btn"
                >
                  Read More
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(item)}
                    className={`favorite-btn ${favorites.some((f) => f.id === item.id && f.type === "history") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === item.id && f.type === "history",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(item)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderEducation = () => {
    const filtered = koreanContent.education.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="content-grid">
        {filtered.map((item) => (
          <div key={item.id} className="content-card education-card">
            <div className="card-image">
              <img src={item.image} alt={item.name} />
              <div className="ranking-badge">{item.ranking}</div>
            </div>
            <div className="card-content">
              <h3>{item.name}</h3>
              <p className="type">{item.type}</p>
              <p className="description">{item.description}</p>
              <div className="facts">
                <ul>
                  {item.facts &&
                    item.facts
                      .slice(0, 2)
                      .map((fact, i) => <li key={i}>{fact}</li>)}
                  {item.motto && (
                    <li>
                      <strong>Motto:</strong> {item.motto}
                    </li>
                  )}
                  {item.funFact && (
                    <li>
                      <strong>Fun Fact:</strong> {item.funFact}
                    </li>
                  )}
                </ul>
              </div>
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="details-btn"
                >
                  Learn More
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(item)}
                    className={`favorite-btn ${favorites.some((f) => f.id === item.id && f.type === "education") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === item.id && f.type === "education",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(item)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderJobs = () => {
    const filtered = koreanContent.jobs.filter(
      (item) =>
        item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.industry.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="content-grid">
        {filtered.map((item) => (
          <div key={item.id} className="content-card job-card">
            <div className="card-image">
              <img src={item.image} alt={item.company} />
            </div>
            <div className="card-content">
              <h3>{item.company}</h3>
              <p className="industry">{item.industry}</p>
              <p className="description">{item.description}</p>
              <div className="opportunities">
                <strong>Opportunities:</strong>
                <ul>
                  {item.opportunities.slice(0, 2).map((opp, i) => (
                    <li key={i}>{opp}</li>
                  ))}
                </ul>
              </div>
              <div className="benefits">
                <strong>Benefits:</strong>
                <ul>
                  {item.benefits.slice(0, 2).map((ben, i) => (
                    <li key={i}>{ben}</li>
                  ))}
                </ul>
              </div>
              {item.funFact && (
                <div className="fun-fact">
                  <strong>Fun Fact:</strong> {item.funFact}
                </div>
              )}
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="details-btn"
                >
                  View Careers
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(item)}
                    className={`favorite-btn ${favorites.some((f) => f.id === item.id && f.type === "jobs") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === item.id && f.type === "jobs",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(item)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderHospitality = () => {
    const filtered = koreanContent.hospitality.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
      <div className="content-grid">
        {filtered.map((item) => (
          <div key={item.id} className="content-card hospitality-card">
            <div className="card-image">
              <img src={item.image} alt={item.name} />
              <div className="type-badge">{item.type}</div>
            </div>
            <div className="card-content">
              <h3>{item.name}</h3>
              <p className="description">{item.description}</p>
              <div className="experiences">
                <strong>Experiences:</strong>
                <ul>
                  {item.experiences.slice(0, 3).map((exp, i) => (
                    <li key={i}>{exp}</li>
                  ))}
                </ul>
              </div>
              {item.locations && (
                <div className="locations">
                  <strong>📍 Locations:</strong> {item.locations.join(" • ")}
                </div>
              )}
              {item.funFact && (
                <div className="fun-fact">
                  <strong>Fun Fact:</strong> {item.funFact}
                </div>
              )}
              <div className="card-footer">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="details-btn"
                >
                  Experience
                </button>
                <div className="card-actions">
                  <button
                    onClick={() => handleFavorite(item)}
                    className={`favorite-btn ${favorites.some((f) => f.id === item.id && f.type === "hospitality") ? "active" : ""}`}
                  >
                    {favorites.some(
                      (f) => f.id === item.id && f.type === "hospitality",
                    )
                      ? "❤️"
                      : "🤍"}
                  </button>
                  <button
                    onClick={() => shareContent(item)}
                    className="share-btn"
                  >
                    📤
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderFunFacts = () => {
    const categories = [
      ...new Set(koreanContent.funFacts.map((f) => f.category)),
    ];

    return (
      <div className="fun-facts-section">
        <h2>Interesting Facts About Korea</h2>
        <div className="category-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-tab ${searchTerm === category ? "active" : ""}`}
              onClick={() => setSearchTerm(category)}
            >
              {category}
            </button>
          ))}
          <button
            className="category-tab reset"
            onClick={() => setSearchTerm("")}
          >
            All Facts
          </button>
        </div>
        <div className="facts-grid">
          {koreanContent.funFacts
            .filter((f) => !searchTerm || f.category === searchTerm)
            .map((fact) => (
              <div key={fact.id} className="fact-card">
                <div className="fact-category">{fact.category}</div>
                <p className="fact-main">{fact.fact}</p>
                <p className="fact-details">{fact.details}</p>
                <button
                  onClick={() => handleFavorite(fact)}
                  className={`favorite-small ${favorites.some((f) => f.id === fact.id && f.type === "funFacts") ? "active" : ""}`}
                >
                  {favorites.some(
                    (f) => f.id === fact.id && f.type === "funFacts",
                  )
                    ? "❤️"
                    : "🤍"}
                </button>
              </div>
            ))}
        </div>
      </div>
    );
  };

  const renderFavorites = () => {
    if (favorites.length === 0) {
      return (
        <div className="empty-favorites">
          <div className="empty-state">
            <span className="empty-emoji">❤️</span>
            <h2>No favorites yet</h2>
            <p>
              Start exploring Korean culture and add items to your favorites!
            </p>
            <button
              className="explore-btn"
              onClick={() => setActiveTab("dramas")}
            >
              Start Exploring
            </button>
          </div>
        </div>
      );
    }

    const groupedFavorites = favorites.reduce((acc, item) => {
      if (!acc[item.type]) acc[item.type] = [];
      acc[item.type].push(item);
      return acc;
    }, {});

    return (
      <div className="favorites-section">
        <h2>My Favorites</h2>
        {Object.entries(groupedFavorites).map(([type, items]) => (
          <div key={type} className="favorite-category">
            <h3>{type.charAt(0).toUpperCase() + type.slice(1)}</h3>
            <div className="favorites-grid">
              {items.map((item, index) => (
                <div key={index} className="favorite-item">
                  <div className="favorite-image">
                    <img
                      src={item.image}
                      alt={
                        item.name || item.title || item.artist || item.phrase
                      }
                    />
                  </div>
                  <div className="favorite-info">
                    <h4>
                      {item.name || item.title || item.artist || item.phrase}
                    </h4>
                    <button
                      onClick={() => {
                        setSelectedItem(item);
                      }}
                      className="view-btn"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleFavorite(item)}
                      className="remove-favorite"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const ItemDetailModal = ({ item, onClose }) => {
    if (!item) return null;

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content detail-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            ×
          </button>

          <div className="detail-header">
            <div className="detail-image">
              <img
                src={item.image}
                alt={item.name || item.title || item.artist || item.phrase}
              />
            </div>
            <div className="detail-title">
              <h2>{item.name || item.title || item.artist || item.phrase}</h2>
              {item.koreanName && (
                <p className="korean-title">{item.koreanName}</p>
              )}
              {item.period && <p className="period">{item.period}</p>}
              {item.industry && <p className="industry">{item.industry}</p>}
            </div>
          </div>

          <div className="detail-body">
            {Object.entries(item).map(([key, value]) => {
              if (
                key === "id" ||
                key === "image" ||
                key === "name" ||
                key === "title" ||
                key === "artist" ||
                key === "phrase" ||
                key === "koreanName" ||
                key === "type"
              )
                return null;

              return (
                <div key={key} className="detail-row">
                  <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>
                  <div className="detail-value">
                    {Array.isArray(value) ? (
                      <ul>
                        {value.map((v, i) => (
                          <li key={i}>{v}</li>
                        ))}
                      </ul>
                    ) : (
                      <span>{value}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="detail-actions">
            <button
              onClick={() => {
                handleFavorite(item);
                showNotificationMessage(
                  favorites.some(
                    (f) => f.id === item.id && f.type === activeTab,
                  )
                    ? "Removed from favorites"
                    : "Added to favorites",
                );
              }}
              className={`detail-favorite-btn ${favorites.some((f) => f.id === item.id && f.type === activeTab) ? "active" : ""}`}
            >
              {favorites.some((f) => f.id === item.id && f.type === activeTab)
                ? "❤️ Remove from Favorites"
                : "🤍 Add to Favorites"}
            </button>
            <button
              onClick={() => shareContent(item)}
              className="detail-share-btn"
            >
              📤 Share
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`App ${isDarkMode ? "dark-mode" : ""}`}>
      <WelcomeModal />
      <DailyFactBanner />

      <nav className="navbar">
        <div className="nav-brand">
          <h1>🇰🇷 Korean Culture Explorer</h1>
        </div>

        <div className="nav-search">
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm("")}>
              ×
            </button>
          )}
        </div>

        <div className="nav-controls">
          <button onClick={toggleDarkMode} className="theme-toggle">
            {isDarkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="nav-links">
          <button
            className={activeTab === "dramas" ? "active" : ""}
            onClick={() => setActiveTab("dramas")}
          >
            🎬 Dramas
          </button>
          <button
            className={activeTab === "music" ? "active" : ""}
            onClick={() => setActiveTab("music")}
          >
            🎵 K-Pop
          </button>
          <button
            className={activeTab === "food" ? "active" : ""}
            onClick={() => setActiveTab("food")}
          >
            🍜 Food
          </button>
          <button
            className={activeTab === "language" ? "active" : ""}
            onClick={() => setActiveTab("language")}
          >
            📖 Language
          </button>
          <button
            className={activeTab === "traditions" ? "active" : ""}
            onClick={() => setActiveTab("traditions")}
          >
            🏮 Traditions
          </button>
          <button
            className={activeTab === "places" ? "active" : ""}
            onClick={() => setActiveTab("places")}
          >
            🗺️ Places
          </button>
          <button
            className={activeTab === "history" ? "active" : ""}
            onClick={() => setActiveTab("history")}
          >
            📜 History
          </button>
          <button
            className={activeTab === "education" ? "active" : ""}
            onClick={() => setActiveTab("education")}
          >
            🎓 Education
          </button>
          <button
            className={activeTab === "jobs" ? "active" : ""}
            onClick={() => setActiveTab("jobs")}
          >
            💼 Jobs
          </button>
          <button
            className={activeTab === "hospitality" ? "active" : ""}
            onClick={() => setActiveTab("hospitality")}
          >
            🏨 Hospitality
          </button>
          <button
            className={activeTab === "funFacts" ? "active" : ""}
            onClick={() => setActiveTab("funFacts")}
          >
            💡 Fun Facts
          </button>
          <button
            className={activeTab === "favorites" ? "active" : ""}
            onClick={() => setActiveTab("favorites")}
          >
            ❤️ Favorites ({favorites.length})
          </button>
        </div>
      </nav>

      <main className="main-content">
        <h1 className="page-title">
          {activeTab === "dramas" && "Korean Dramas"}
          {activeTab === "music" && "K-Pop Artists"}
          {activeTab === "food" && "Korean Cuisine"}
          {activeTab === "language" && "Learn Korean"}
          {activeTab === "traditions" && "Korean Traditions"}
          {activeTab === "places" && "Must-Visit Places"}
          {activeTab === "history" && "Korean History"}
          {activeTab === "education" && "Education in Korea"}
          {activeTab === "jobs" && "Jobs & Careers"}
          {activeTab === "hospitality" && "Hospitality & Entertainment"}
          {activeTab === "funFacts" && "Interesting Facts"}
          {activeTab === "favorites" && "My Favorites"}
        </h1>

        {activeTab === "dramas" && renderDramas()}
        {activeTab === "music" && renderMusic()}
        {activeTab === "food" && renderFood()}
        {activeTab === "language" && renderLanguage()}
        {activeTab === "traditions" && renderTraditions()}
        {activeTab === "places" && renderPlaces()}
        {activeTab === "history" && renderHistory()}
        {activeTab === "education" && renderEducation()}
        {activeTab === "jobs" && renderJobs()}
        {activeTab === "hospitality" && renderHospitality()}
        {activeTab === "funFacts" && renderFunFacts()}
        {activeTab === "favorites" && renderFavorites()}
      </main>

      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}

      {showNotification && (
        <div className="notification">{notificationMessage}</div>
      )}

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Korean Culture Hub</h3>
            <p>
              Discover the beauty and richness of Korean culture through
              K-dramas, K-pop, food, language, traditions, and places.
            </p>
            <div className="stats">
              <span>📊 {favorites.length} favorites</span>
              <span>📚 {Object.keys(koreanContent).length} categories</span>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <button onClick={() => setActiveTab("dramas")}>Dramas</button>
              </li>
              <li>
                <button onClick={() => setActiveTab("music")}>K-Pop</button>
              </li>
              <li>
                <button onClick={() => setActiveTab("food")}>Food</button>
              </li>
              <li>
                <button onClick={() => setActiveTab("language")}>
                  Language
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("history")}>History</button>
              </li>
              <li>
                <button onClick={() => setActiveTab("jobs")}>Jobs</button>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect With Us</h4>
            <div className="social-links">
              <span>📱</span>
              <span>💬</span>
              <span>📧</span>
              <span>🌐</span>
            </div>
            <div className="newsletter">
              <p>Subscribe for Korean culture updates!</p>
              <input type="email" placeholder="Enter email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Korean Culture Hub. All rights reserved. 🇰🇷</p>
          <p className="made-with">
            Made with ❤️ for Korean culture enthusiasts
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
