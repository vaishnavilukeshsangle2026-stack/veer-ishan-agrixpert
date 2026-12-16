// Content ported verbatim from the imported AGRIXPERT project (app.js).
export type Lang = "en" | "hi" | "mr";

/** [name, description, icon, tag, key] */
export const features: readonly (readonly [string, string, string, string, string])[] = [
["AI Plant Doctor","Checks plant symptoms and suggests next steps.","✚","AI","doctor"],
["AI Plant Scanner","Upload a leaf photo for a guided plant health scan.","⌕","AI","scanner"],
["AI Plant Price Finder","Explore indicative crop price information and market links.","₹","TOOLS","price"],
["AI Soil Recogniser","Learn about soil appearance and likely soil groups.","▤","AI","soil"],
["AI Crop Information","Browse crop growing conditions and care basics.","♧","LIBRARY","crops"],
["Disease Library","Explore common plant diseases, signs and prevention.","✿","LIBRARY","diseases"],
["AI Farming Assistant","Get practical, context-aware farming suggestions.","◌","AI","assistant"],
["Weather Section","View a sample local weather dashboard and forecast.","☼","LIVE","weather"],
["My Reports","Review reports saved during this browser session.","▧","TOOLS","reports"],
["Smart Farming Tips","Discover practical water- and soil-saving ideas.","☘","GUIDE","tips"],
["AI Disease Explanation","Understand disease terms in simple language.","ⓘ","AI","explain"],
["AI Farming Chatbot","Ask questions about crops, soil and plant care.","◌","AI","assistant"],
["AI Voice Assistant","Use your browser's speech tools to speak a question.","♫","VOICE","voice"],
["AI Weed Identifier","Learn how to distinguish weeds from crop plants.","♧","AI","weed"],
["AI Pest Recognition","Explore common pest clues and safe first steps.","🐞","AI","pest"],
["AI Plant Comparison","Compare light, water and growing needs of plants.","⇄","TOOLS","compare"],
["Smart Irrigation Guide","Estimate a sensible watering approach.","💧","TOOLS","irrigation"],
["Crop Calendar","See a sample seasonal crop planning calendar.","▦","PLANNER","calendar"],
["Fertiliser Information","Understand nutrients and responsible fertiliser use.","✚","GUIDE","fertiliser"],
["Organic Farming Guide","Learn composting, rotation and natural practices.","🌿","GUIDE","organic"],
["Crop Rotation Planner","Plan crop families across growing seasons.","↻","PLANNER","rotation"],
["Water Management Guide","Reduce water waste with practical methods.","💧","GUIDE","water"],
["5-Day Weather Forecast","Review an illustrative five-day forecast.","☁","LIVE","weather"],
["Temperature Monitoring","Understand temperature effects on crops.","🌡","MONITOR","monitor"],
["Humidity Monitoring","Learn why humidity matters for plant health.","◉","MONITOR","monitor"],
["Soil Moisture Monitoring","Track moisture using a sensor or manual check.","▥","MONITOR","monitor"],
["Rainfall Alerts","Learn how rain changes irrigation planning.","☂","ALERT","alerts"],
["Smart Irrigation Alerts","Review example reminders for checking soil moisture.","🔔","ALERT","alerts"],
["Plant Health History","Keep a record of observations and scan dates.","▤","REPORTS","reports"],
["Treatment Tracker","Record care steps and follow-up dates.","✓","REPORTS","reports"],
["Plant Recovery Percentage","Track a simple self-reported progress score.","↗","REPORTS","reports"],
["Farming Expense Calculator","Estimate input costs for a small plot.","₹","CALCULATOR","calculator"],
["Fertiliser Calculator","Practice a calculation using a label rate.","＋","CALCULATOR","calculator"],
["Downloadable Reports","Export saved observations as a text report.","⇩","REPORTS","reports"],
["English Language","Use AGRIXPERT in English.","EN","LANGUAGE","language"],
["Hindi Language","हिन्दी में AGRIXPERT का उपयोग करें।","हि","LANGUAGE","language"],
["Marathi Language","AGRIXPERT मराठीत वापरा.","म","LANGUAGE","language"],
["Voice-Based Navigation","Speak supported questions using your browser.","♫","ACCESS","voice"],
["Farmer-Friendly Interface","Simple labels and clear, practical explanations.","♡","ACCESS","tips"],
["Local Crop Price Notes","Save your own market price observations.","₹","TOOLS","price"],
["Plant Care Journal","Record watering, feeding and plant observations.","✎","REPORTS","reports"],
["Pest Prevention Planner","Plan field hygiene and regular crop checks.","🛡","GUIDE","pest"]
];

export const translations: Record<Lang, Record<string, string>> = {
en:{signIn:"Sign in",signOut:"Sign out",signedIn:"Signed in",workspace:"WORKSPACE",overview:"Overview",plantScanner:"AI Plant Scanner",plantDoctor:"Plant Doctor",assistant:"Farming Assistant",weather:"Weather",discover:"DISCOVER",cropLibrary:"Crop Library",diseaseLibrary:"Disease Library",soilInsights:"Soil Insights",allTools:"All smart tools",yourFarm:"YOUR FARM",myReports:"My reports",farmingTips:"Farming tips",smallSteps:"Small steps, healthier harvests.",ecoText:"Grow with knowledge. Save water. Protect nature.",farmerProfile:"Farmer profile",demoAccount:"Science exhibition demo",searchPlaceholder:"Search tools, crops, tips...",greeting:"Good morning, farmer!",subGreeting:"Your farm knowledge hub is ready. What would you like to explore today?",heroTitle:"Grow better with a little more insight.",heroText:"Explore plant health, soil, weather and crop guidance — all in one nature-inspired farming companion.",scanNow:"Start a plant scan",tools:"Explore smart tools",quickTools:"Your smart farming toolkit",quickText:"A few helpful tools to get started.",viewAll:"View all tools →",weatherTitle:"Weather snapshot",weatherSub:"Sample forecast · connect a weather API for live data",weatherSubLive:"Live weather for Nashik · data from Open-Meteo",tipsTitle:"Today's green tips",footer:"A student science exhibition project. AI outputs are educational guidance, not a substitute for local agricultural experts."},
hi:{signIn:"साइन इन करें",signOut:"साइन आउट",signedIn:"साइन इन है",workspace:"कार्यस्थल",overview:"अवलोकन",plantScanner:"AI पौधा स्कैनर",plantDoctor:"पौधा डॉक्टर",assistant:"खेती सहायक",weather:"मौसम",discover:"जानकारी",cropLibrary:"फसल पुस्तकालय",diseaseLibrary:"रोग पुस्तकालय",soilInsights:"मिट्टी की जानकारी",allTools:"सभी स्मार्ट टूल",yourFarm:"आपका खेत",myReports:"मेरी रिपोर्ट",farmingTips:"खेती के सुझाव",smallSteps:"छोटे कदम, बेहतर फसल।",ecoText:"ज्ञान से उगाएँ। पानी बचाएँ। प्रकृति बचाएँ।",farmerProfile:"किसान प्रोफ़ाइल",demoAccount:"विज्ञान प्रदर्शनी डेमो",searchPlaceholder:"टूल, फसल, सुझाव खोजें...",greeting:"सुप्रभात, किसान!",subGreeting:"आपका खेती ज्ञान केंद्र तैयार है। आज आप क्या जानना चाहेंगे?",heroTitle:"बेहतर जानकारी के साथ बेहतर खेती करें।",heroText:"पौधों के स्वास्थ्य, मिट्टी, मौसम और फसल की जानकारी एक ही जगह पाएँ।",scanNow:"पौधा स्कैन शुरू करें",tools:"स्मार्ट टूल देखें",quickTools:"आपके स्मार्ट खेती टूल",quickText:"शुरुआत के लिए कुछ उपयोगी टूल।",viewAll:"सभी टूल देखें →",weatherTitle:"मौसम की झलक",weatherSub:"नमूना पूर्वानुमान · लाइव डेटा के लिए मौसम API जोड़ें",weatherSubLive:"नाशिक का लाइव मौसम · डेटा: Open-Meteo",tipsTitle:"आज के हरित सुझाव",footer:"विद्यार्थी विज्ञान प्रदर्शनी परियोजना। AI सुझाव शैक्षिक जानकारी हैं, स्थानीय कृषि विशेषज्ञों का विकल्प नहीं।"},
mr:{signIn:"साइन इन करा",signOut:"साइन आउट",signedIn:"साइन इन केले आहे",workspace:"कार्यस्थळ",overview:"आढावा",plantScanner:"AI वनस्पती स्कॅनर",plantDoctor:"वनस्पती डॉक्टर",assistant:"शेती सहाय्यक",weather:"हवामान",discover:"शोधा",cropLibrary:"पीक संग्रह",diseaseLibrary:"रोग संग्रह",soilInsights:"मातीची माहिती",allTools:"सर्व स्मार्ट साधने",yourFarm:"तुमचे शेत",myReports:"माझे अहवाल",farmingTips:"शेती टिप्स",smallSteps:"छोटी पावले, निरोगी पीक.",ecoText:"ज्ञानाने पिकवा. पाणी वाचवा. निसर्ग जपा.",farmerProfile:"शेतकरी प्रोफाइल",demoAccount:"विज्ञान प्रदर्शन डेमो",searchPlaceholder:"साधने, पिके, टिप्स शोधा...",greeting:"शुभ सकाळ, शेतकरी!",subGreeting:"तुमचे शेती ज्ञानकेंद्र तयार आहे. आज काय पाहायचे आहे?",heroTitle:"अधिक माहितीने अधिक चांगली शेती करा.",heroText:"वनस्पती आरोग्य, माती, हवामान आणि पिकांची माहिती एकाच ठिकाणी.",scanNow:"वनस्पती स्कॅन सुरू करा",tools:"स्मार्ट साधने पाहा",quickTools:"तुमची स्मार्ट शेती साधने",quickText:"सुरुवात करण्यासाठी काही उपयुक्त साधने.",viewAll:"सर्व साधने पहा →",weatherTitle:"हवामानाची झलक",weatherSub:"नमुना अंदाज · थेट माहितीसाठी हवामान API जोडा",weatherSubLive:"नाशिकचे थेट हवामान · माहिती: Open-Meteo",tipsTitle:"आजच्या हरित टिप्स",footer:"विद्यार्थ्यांचा विज्ञान प्रदर्शन प्रकल्प. AI सूचना शैक्षणिक मार्गदर्शन आहे; स्थानिक कृषी तज्ज्ञांचा पर्याय नाही."}
};

export const featureInfo: Record<string, readonly [string, string]> = {price:["AI Plant Price Finder","Enter a crop and market to record a price you have checked. Prices vary by market and date."],weed:["AI Weed Identifier","Upload or describe a weed for learning. This demo does not identify species from images. Avoid touching unknown plants."],pest:["AI Pest Recognition","Describe the pest or visible damage. Inspect the whole plant and use integrated pest management; avoid unverified pesticide advice."],compare:["AI Plant Comparison","Compare plants using light, water and spacing needs. Select two crops from the crop library for a guided comparison."],irrigation:["Smart Irrigation Guide","Check soil moisture, crop stage and forecast before watering. Drip irrigation can reduce water loss when properly maintained."],calendar:["Crop Calendar","Plan sowing, growth checks and harvest using local seasonal guidance. Confirm dates with your regional agriculture department."],fertiliser:["Fertiliser Information","Plants need nutrients such as nitrogen, phosphorus and potassium. Use soil-test results and label directions; more fertiliser is not always better."],organic:["Organic Farming Guide","Explore composting, mulching, crop rotation, biodiversity and integrated pest management."],rotation:["Crop Rotation Planner","Rotate crop families where practical. Example: cereal → legume → vegetable, adapted to local climate and season."],water:["Water Management Guide","Use mulch, repair leaks, water near roots and check soil before irrigating."],monitor:["Farm Monitoring","Observe temperature, humidity and soil moisture. Connect compatible sensors for live readings."],alerts:["Farm Alerts","Set reminders to check weather, field conditions and crop observations."],calculator:["Farm Expense Calculator","Add your own input costs to estimate a small farm budget."],voice:["AI Voice Assistant","Use the microphone button in the Farming Assistant. Browser speech support varies."],language:["Language Support","Choose English, हिन्दी or मराठी from the language selector in the top bar."],explain:["AI Disease Explanation","Disease symptoms can overlap. Describe the symptom and plant type to learn possible explanations, not a definitive diagnosis."]};

export const defaultFeatureInfo: readonly [string, string] = [
  "AGRIXPERT Tool",
  "This tool is part of the AGRIXPERT science exhibition prototype.",
];

export const crops: readonly (readonly [string, string, string])[] = [["Tomato","Warm conditions, well-drained soil, steady moisture.","🍅"],["Rice","Typically needs reliable water and warm growing conditions.","🌾"],["Wheat","Cooler growing season and well-drained soil.","🌾"],["Cotton","Warm conditions and a long frost-free season.","☁"],["Chilli","Warm weather, sunlight and well-drained soil.","🌶"],["Onion","Loose soil and careful irrigation management.","🧅"],["Turmeric","Warm, humid conditions and organic-rich soil.","🫚"],["Grapes","Sunlight, canopy management and careful disease monitoring.","🍇"],["Soybean","Warm season legume; rotate with non-legume crops.","🫘"]];

export const diseases: readonly (readonly [string, string, string])[] = [["Powdery mildew","White powder-like patches; improve airflow and avoid excess leaf wetness.","🍃"],["Leaf spot","Small dark or brown lesions; remove badly affected leaves and keep foliage dry.","🍂"],["Rust","Orange or brown powdery pustules on leaves; monitor spread and seek local advice.","🌿"],["Root rot","Wilting with persistently wet soil; review drainage and watering.","🌱"],["Mosaic virus","Mottled leaf patterns and stunted growth; isolate suspicious plants and seek diagnosis.","🌿"],["Nutrient deficiency","Yellowing or unusual leaf colour; check soil and nutrient history before adding fertiliser.","🪴"]];

export const tips: readonly (readonly [string, string, string])[] = [["Mulching","Use suitable organic mulch to reduce evaporation and suppress weeds.","🍂"],["Drip irrigation","Deliver water near plant roots and check for leaks regularly.","💧"],["Composting","Compost suitable plant residues to recycle organic matter.","♻"],["Crop rotation","Rotate crop families where practical to help manage pests and soil nutrients.","↻"],["Field scouting","Inspect plants regularly and record changes early.","🔎"],["Soil testing","Use a soil test before making major fertiliser decisions.","🧪"]];

export const soilMessages: Record<string, string> = {
  sand: "Sandy soil drains quickly. Add suitable organic matter and use smaller, well-timed irrigation amounts.",
  clay: "Clay soil can hold water. Improve structure gradually with organic matter and avoid working it when very wet.",
  loam: "Loamy soil often balances drainage and water retention. Maintain organic matter and avoid compaction.",
  unknown: "Try a simple texture test and consider a laboratory soil test for reliable results.",
};

export const sampleForecast = { temps: [28, 29, 30, 27, 28], icons: ["☀", "🌤", "☁", "🌦", "☀"] } as const;

/** Tool keys that open a full page instead of the quick-tool dialog. */
export const pageForFeature = {
  doctor: "/doctor",
  scanner: "/scanner",
  soil: "/soil",
  crops: "/crops",
  diseases: "/diseases",
  assistant: "/assistant",
  weather: "/weather",
  reports: "/reports",
  tips: "/tips",
} as const;

export const demoChatAnswer =
  "Start by identifying the crop and growth stage. Check soil moisture before watering, inspect both sides of leaves, and note recent weather. For disease or pest treatment, confirm the cause with a local agricultural expert before applying any product.";
