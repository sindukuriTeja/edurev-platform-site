// ===== Comprehensive NCERT/CBSE Class 1-12 Syllabus Database =====
// Latest syllabus with chapter-wise topics AND concepts for all subjects

const fullSyllabus = {
    // ==================== CLASS 1 ====================
    math: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Maths Magic (Class 1)",
        chapters: [
            { no: 1, title: "Shapes and Space", topics: ["2D shapes - circle, square, triangle, rectangle", "3D shapes - sphere, cube, cylinder, cone", "Sorting shapes", "Patterns with shapes"], concepts: ["A shape is the outline of an object", "2D shapes are flat; 3D shapes are solid", "Objects around us have different shapes", "Sorting groups similar objects together", "Patterns repeat in a rule"] },
            { no: 2, title: "Numbers 1-9", topics: ["Counting 1 to 9", "Number names and numerals", "Comparing quantities", "More than, less than, equal to"], concepts: ["Numbers tell us how many", "Counting is matching objects to numbers", "Comparing helps decide which is more or fewer", "Symbols >, <, = compare quantities", "One-to-one correspondence"] },
            { no: 3, title: "Addition", topics: ["Adding 1, 2, 3 to a number", "Addition using objects", "Addition facts up to 9", "Word problems"], concepts: ["Addition means putting together", "The plus sign (+) means add", "Addition can be shown with pictures", "Order does not change the sum", "Word problems need careful reading"] },
            { no: 4, title: "Subtraction", topics: ["Taking away", "Subtraction facts up to 9", "Relationship between addition and subtraction", "Simple word problems"], concepts: ["Subtraction means taking away", "The minus sign (−) means subtract", "Subtraction is the opposite of addition", "We can check subtraction with addition", "Word problems show what to subtract"] },
            { no: 5, title: "Numbers 10-20", topics: ["Counting 10 to 20", "Number names", "Before, after, between", "Ordering numbers"], concepts: ["Numbers after 9 continue the counting sequence", "Each number comes after the previous one", "Between means in the middle of two numbers", "Ordering arranges numbers from small to large", "Number line helps count forward and backward"] },
            { no: 6, title: "Days, Months, Seasons", topics: ["7 days of the week", "12 months of the year", "4 seasons", "Reading a calendar"], concepts: ["Time is measured in days, weeks, months, years", "A week has 7 days in a fixed order", "A year has 12 months", "Seasons change with weather", "Calendars help track dates"] },
            { no: 7, title: "Measurement", topics: ["Long and short", "Heavy and light", "Tall and small", "Comparing lengths"], concepts: ["Measurement compares sizes and weights", "Longer objects have more length", "Heavier objects weigh more", "We compare directly by placing together", "Everyday objects help estimate size"] },
            { no: 8, title: "Time", topics: ["Reading o'clock", "Morning, afternoon, evening", "Sequence of daily activities"], concepts: ["A day has 24 hours", "Clock has hour and minute hands", "Activities happen in a daily order", "Time tells us when things happen", "Morning, afternoon, evening divide the day"] },
            { no: 9, title: "Money", topics: ["Coins and notes", "Counting money", "Simple transactions"], concepts: ["Money is used to buy things", "Coins and notes have different values", "We count money to know total value", "Buying and selling are money transactions", "Saving money is important"] },
            { no: 10, title: "Patterns", topics: ["Number patterns", "Shape patterns", "Color patterns", "Creating patterns"], concepts: ["A pattern follows a rule", "Patterns repeat or grow", "We can find the next item in a pattern", "Creating patterns builds logic", "Patterns appear in nature and daily life"] },
            { no: 11, title: "Numbers 21-50", topics: ["Counting 21 to 50", "Tens and ones", "Place value introduction", "Comparing 2-digit numbers"], concepts: ["Two-digit numbers have tens and ones", "Place value tells the value of a digit", "10 ones make 1 ten", "Comparing starts from the tens place", "Number line extends to larger numbers"] },
            { no: 12, title: "Data Handling", topics: ["Tally marks", "Simple pictographs", "Sorting and organizing"], concepts: ["Data is collected information", "Tally marks count in groups of 5", "Pictographs use pictures to show data", "Sorting groups similar items", "Charts help read data easily"] }
        ]
    },
    english: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Rimjh (Class 1)",
        chapters: [
            { no: 1, title: "The Root and the Seed", topics: ["Reading simple sentences", "New vocabulary", "Story comprehension", "Speaking practice"], concepts: ["Stories have a beginning, middle, and end", "Vocabulary grows with new words", "Reading aloud improves fluency", "Comprehension means understanding", "Speaking builds confidence"] },
            { no: 2, title: "I Love My India", topics: ["National flag", "Vocabulary - country, map", "Reading rhymes", "Speaking - My country"], concepts: ["India is our country", "The flag represents our nation", "Rhymes make learning fun", "Maps show places", "Patriotism is love for one's country"] },
            { no: 3, title: "My Body", topics: ["Body parts vocabulary", "Functions of body parts", "Singing rhymes", "Writing sentences"], concepts: ["Our body has many parts", "Each part has a function", "We should keep our body clean", "Sentences describe ideas", "Writing practices hand-eye coordination"] },
            { no: 4, title: "My Family", topics: ["Family members", "Relationships", "Reading passages", "Family tree"], concepts: ["Family is our first support system", "Relationships connect family members", "Passages give information", "A family tree shows connections", "Respecting family is important"] },
            { no: 5, title: "Numbers", topics: ["Number words 1-20", "Counting objects", "Number rhymes", "Writing numbers in words and figures"], concepts: ["Numbers can be written as words or figures", "Counting links numbers to objects", "Rhymes aid memory", "Writing numbers builds numeracy", "Numbers are used everywhere"] },
            { no: 6, title: "Days and Months", topics: ["Days of week", "Months of year", "Reading calendar", "My birthday"], concepts: ["Time is organized into days and months", "A calendar tracks dates", "Birthdays mark our birth date", "Sequencing helps remember order", "Knowing dates is useful"] },
            { no: 7, title: "Animals", topics: ["Farm and wild animals", "Animal sounds", "What animals eat", "Reading and matching"], concepts: ["Animals live in different places", "Animals make different sounds", "Animals eat different food", "Matching links related items", "Animals are part of nature"] },
            { no: 8, title: "Birds", topics: ["Common birds", "Birds' nests", "Parts of a bird", "Poems about birds"], concepts: ["Birds have feathers and wings", "Birds build nests for their young", "Birds fly, sing, and lay eggs", "Poems express feelings", "Observation builds knowledge"] },
            { no: 9, title: "Food", topics: ["Fruits and vegetables", "Healthy food", "Where food comes from", "Table manners"], concepts: ["Food gives us energy", "Fruits and vegetables are healthy", "Food comes from plants and animals", "Manners show respect at the table", "Balanced diet keeps us healthy"] },
            { no: 10, title: "Transport", topics: ["Land, water, air transport", "Vehicles", "Traffic rules", "How I come to school"], concepts: ["Transport moves us from place to place", "Vehicles differ by land, water, air", "Traffic rules keep us safe", "Different vehicles serve different needs", "Safety first while traveling"] }
        ],
        grammarTopics: ["Nouns (naming words)", "Pronouns (I, you, he, she, it)", "Verbs (action words)", "Adjectives (describing words)", "Articles (a, an, the)", "Prepositions (in, on, under)", "Singular and Plural", "Male and Female", "Opposites", "Capital letters and full stop"]
    },
    hindi: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "सिंह और मछली / आस-पास (Class 1)",
        chapters: [
            { no: 1, title: "मेरा पारिवार", topics: ["परिवार के सदस्य", "संबंध", "पढ़न और लखन"], concepts: ["परिवार हमारा सहारा ह", "संबंध प्यार स बनते ह", "पढ़न स ज्ञान मिलता ह", "लखन स अभिव्यक्ति होती ह", "सभी सदस्य एक-दूसरे की मदद करते ह"] },
            { no: 2, title: "हमार शरीर", topics: ["शरीर के अंग", "अंगों के काम", "स्वच्छता"], concepts: ["शरीर के अंग अलग-अलग काम करते ह", "आंख स देखते ह, कान स सुनते ह", "स्वच्छता सार्वजनिक स्वास्थ्य ह", "शरीर की संरक्षण ज़रूरी ह", "संतुलित आहार स्वास्थ्य के लिए ज़रूरी ह"] },
            { no: 3, title: "खान-पान", topics: ["खाने की वस्तुएँ", "फल और सब्जियाँ", "स्वस्थ खाना"], concepts: ["खाना हमें ऊर्जा देता ह", "फल और सब्जियाँ स्वस्थ ह", "संतुलित आहार ज़रूरी ह", "खाने स पहले हाथ धोन चाहिए", "पानी शरीर के लिए ज़रूरी ह"] },
            { no: 4, title: "पक्षी", topics: ["आम पक्षी", "पक्षियों का घोंसला", "पक्षी और उनका भोजन"], concepts: ["पक्षी उड़ते ह", "पक्षी घोंसला बनाते ह", "पक्षी अलग-अलग भोजन खाते ह", "पक्षी पर्यावरण का हिस्सा हैं", "पक्षियों की रक्षा करनी चाहिए"] },
            { no: 5, title: "जानवर", topics: ["खेत के जानवर", "जंगल के जानवर", "जानवरों की आवाज"], concepts: ["जानवरों के दो प्रकार हैं", "घरेलू जानवर हमें उपयोग देते हैं", "जंगली जानवर खतरनाक हो सकते हैं", "हर जानवर की आवाज अलग ह", "जानवरों की देखभाल करनी चाहिए"] },
            { no: 6, title: "रंग", topics: ["मुख्य रंग", "विभिन्न वस्तुओं के रंग"], concepts: ["रंग वस्तुओं को सुन्दर बनाते हैं", "मुख्य रंग लाल, पीला, नीला हैं", "हरी वस्तु हरे रंग की होती ह", "रंगों का मिलन नए रंग देता ह", "रंग हमें वस्तुओं को पहचानने में मदद करते हैं"] },
            { no: 7, title: "गिनती", topics: ["1 से 20 तक गिनती", "संख्याएँ और शब्द"], concepts: ["गिनती संख्याओं स की जाती ह", "हर संख्या का शब्द होता ह", "गिनती स मान जानते ह", "संख्याएँ दैनिक जीवन में उपयोगी हैं", "गिनती स गणित की नींव रखती ह"] },
            { no: 8, title: "मौसम", topics: ["गरमी, सरदी, बरसात", "मौसम और कपड़े"], concepts: ["मौसम बदलते रहते हैं", "गरमी में पतलून और शर्टर", "सरदी में गरम कपड़े पहनते हैं", "बरसात में छत्री लेते हैं", "मौसम के अनुसार जीवन चलता ह"] }
        ],
        grammarTopics: ["व्यंजन और स्वर", "वर्णमाला (44 अक्षर)", "शब्द और वाक्य", "एकवचन और बहुवचन", "पुल्लिंग और स्त्रीलिंग", "समर्थ और विलोम", "सहज पठन"]
    },
    evs: {
        title: "Environmental Studies", icon: "🌱", board: "NCERT",
        textbook: "Marra Gyaan (Class 1)",
        chapters: [
            { no: 1, title: "Family Members and Relationships", topics: ["Members of family", "Relationships", "Family tree", "Respecting elders"], concepts: ["Family is our primary social unit", "Relationships define family roles", "Elders deserve respect and care", "Family tree maps generations", "Love and cooperation bind families"] },
            { no: 2, title: "The Human Body", topics: ["External body parts", "Five senses", "Functions of body parts", "Personal hygiene"], concepts: ["The body has external and internal parts", "Five senses help us perceive the world", "Each organ performs a specific function", "Hygiene prevents disease", "Body needs care and exercise"] },
            { no: 3, title: "Food We Eat", topics: ["Types of food", "Where food comes from", "Healthy food", "Water sources"], concepts: ["Food provides energy and nutrients", "Food comes from plants and animals", "Balanced diet includes all food groups", "Clean water is essential for life", "Wasting food is wrong"] },
            { no: 4, title: "Shelter", topics: ["Types of houses", "Rooms in a house", "Keeping house clean", "Safety at home"], concepts: ["Shelter protects from weather and danger", "Houses are made of different materials", "Different rooms serve different purposes", "Cleanliness prevents germs", "Home safety rules prevent accidents"] },
            { no: 5, title: "Water", topics: ["Sources of water", "Uses of water", "Saving water", "Water safety"], concepts: ["Water is essential for all living things", "Water comes from rivers, wells, taps", "We must save water", "Clean water prevents water-borne diseases", "Water is used for drinking, washing, farming"] },
            { no: 6, title: "Travel", topics: ["Modes of transport", "Road safety", "Traffic signals", "Public transport"], concepts: ["Transport helps us move places", "Land, water, and air transport exist", "Traffic signals control movement", "Road safety rules save lives", "Public transport reduces pollution"] },
            { no: 7, title: "Things We Do", topics: ["Daily activities", "Days of week", "Seasons", "Festivals"], concepts: ["Daily routine structures our day", "Days and seasons follow a cycle", "Festivals bring joy and togetherness", "Activities vary with time and place", "Time management is important"] },
            { no: 8, title: "Plants Around Us", topics: ["Parts of a plant", "Trees, shrubs, herbs", "Growing a plant", "Caring for plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants give us oxygen and food", "Plants need water, sunlight, and soil", "Trees provide shade and fruit", "We must protect plants"] },
            { no: 9, title: "Animals Around Us", topics: ["Domestic animals", "Wild animals", "Animal products", "Caring for animals"], concepts: ["Domestic animals live with humans", "Wild animals live in forests", "Animals give milk, wool, eggs", "Animals need food, water, shelter", "We should treat animals kindly"] },
            { no: 10, title: "Safety and Good Habits", topics: ["Safety rules", "Do's and Don'ts", "Politeness", "Helping others"], concepts: ["Safety rules prevent accidents", "Good habits lead to a healthy life", "Politeness shows good character", "Helping others is a virtue", "Following rules keeps society orderly"] }
        ]
    },
    science: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 1)",
        chapters: [
            { no: 1, title: "Living and Non-Living Things", topics: ["Difference between living and non-living", "Living things grow, eat, and move", "Plants and animals are living", "Stones, chairs are non-living"], concepts: ["Living things grow, eat, and reproduce", "Plants and animals are living", "Non-living things do not grow or move", "Living things need air, water, and food", "Science studies the natural world"] },
            { no: 2, title: "Plants", topics: ["Parts of a plant", "Plants need water, air, sunlight", "Big trees and small plants", "Fruits and vegetables come from plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants need water, sunlight, and soil", "Plants produce oxygen and food", "Trees provide shade and fruit", "We must protect plants"] },
            { no: 3, title: "Animals", topics: ["Domestic and wild animals", "What animals eat", "Where animals live", "Animal sounds", "Baby animals"], concepts: ["Domestic animals live with humans", "Wild animals live in forests", "Animals have different food habits", "Animal sounds are species-specific", "We should care for animals"] },
            { no: 4, title: "The Weather", topics: ["Sunny, rainy, cloudy, windy days", "Hot and cold", "Seasons (summer, winter, rainy)", "What we wear in different weather"], concepts: ["Weather changes daily", "Seasons follow a cycle", "Clothing depends on weather", "Weather affects daily life", "Climate is long-term weather pattern"] },
            { no: 5, title: "The Sun and the Moon", topics: ["The Sun gives us light and heat", "Day and night", "The Moon changes shape", "Stars in the sky"], concepts: ["The Sun is a star that gives light and heat", "Day and night are caused by Earth's rotation", "The Moon reflects sunlight", "Stars are distant suns", "The solar system has the Sun and planets"] },
            { no: 6, title: "Materials Around Us", topics: ["Things are made of different materials (wood, plastic, metal, cloth)", "Hard and soft things", "Things that float and sink", "Transparent and opaque"], concepts: ["Materials have different properties", "Hardness, transparency, and texture vary", "Materials come from nature or are made", "Some materials float, some sink", "Properties determine use"] }
        ]
    },
    social: {
        title: "Social Science", icon: "🌍", board: "CBSE",
        textbook: "Social Science (Class 1)",
        chapters: [
            { no: 1, title: "Myself and My Family", topics: ["My name, age, address", "Family members and relationships", "Types of family (nuclear and joint)", "Family functions"], concepts: ["Family is the primary social unit", "Relationships define family roles", "Nuclear families have parents and children", "Joint families have multiple generations", "Family provides love and support"] },
            { no: 2, title: "My School", topics: ["Parts of school (classroom, playground, library, office)", "People in school (principal, teachers, staff)", "Rules in school", "Things I do at school"], concepts: ["School is a place of learning", "Teachers guide students", "School has different areas", "Rules maintain order", "School builds knowledge and skills"] },
            { no: 3, title: "My Neighbourhood", topics: ["Places near my home (market, hospital, post office, park)", "People who help us (doctor, policeman, postman, driver)", "Community helpers"], concepts: ["Neighbourhood is where we live", "Community helpers serve society", "Places serve different purposes", "Helping others is important", "Community builds support"] },
            { no: 4, title: "India - My Country", topics: ["National flag (Tiranga) and its colors", "National symbols (emblem, anthem, bird - peacock, animal - tiger)", "Capital - New Delhi", "Languages of India", "Festivals of India"], concepts: ["India is our country", "The flag represents our nation", "National symbols unite us", "India is diverse in language and culture", "Festivals celebrate culture"] },
            { no: 5, title: "Directions and Map", topics: ["Basic directions (North, South, East, West)", "What is a map (simple idea)", "Symbols on a map", "Map of India (basic)"], concepts: ["Directions help us navigate", "Maps represent places", "Symbols show features on maps", "Maps are useful tools", "Geography studies places"] },
            { no: 6, title: "Good Manners and Values", topics: ["Respecting elders and teachers", "Helping others", "Truthfulness and honesty", "Cleanliness", "Saving energy and water"], concepts: ["Good manners show respect", "Helping others builds community", "Honesty is a virtue", "Cleanliness prevents disease", "Saving resources is important"] }
        ]
    },
    computer: {
        title: "Computer Science", icon: "🤖", board: "NCERT/CBSE",
        textbook: "Computer Science (Class 1)",
        chapters: [
            { no: 1, title: "Introduction to Computer", topics: ["What is a computer", "Uses of computer in daily life", "Input and output devices", "Computer is a smart machine"], concepts: ["A computer is an electronic device", "Computers process information", "Input devices send data", "Output devices show results", "Computers are used everywhere"] },
            { no: 2, title: "Parts of a Computer", topics: ["Monitor, keyboard, mouse, CPU", "Input devices", "Output devices", "System unit"], concepts: ["A computer has hardware components", "Monitor displays information", "Keyboard and mouse are input devices", "CPU is the brain of the computer", "Hardware works together"] },
            { no: 3, title: "The Keyboard", topics: ["Types of keys", "Alphabetic keys, number keys", "Space bar, Enter, Shift", "Function keys"], concepts: ["The keyboard is an input device", "Keys have specific functions", "Alphabetic keys type letters", "Number keys type digits", "Special keys perform actions"] },
            { no: 4, title: "The Mouse", topics: ["Parts of mouse", "Click, double-click, drag", "Using mouse in games"], concepts: ["The mouse is an input device", "Clicking selects items", "Double-clicking opens items", "Dragging moves items", "Mouse controls the cursor"] },
            { no: 5, title: "Introduction to MS Paint", topics: ["Opening MS Paint", "Drawing tools", "Shapes and colors", "Saving drawings"], concepts: ["MS Paint is a drawing program", "Tools create images", "Shapes and colors make pictures", "Saving preserves work", "Art and technology combine"] },
            { no: 6, title: "Introduction to Robotics", topics: ["What is a robot", "Types of robots", "Robot parts", "Robot commands"], concepts: ["A robot is a machine that performs tasks", "Robots can be programmed", "Robots have sensors and actuators", "Commands tell robots what to do", "Robotics combines technology and engineering"] }
        ]
    },

    // ==================== CLASS 2 ====================
    math2: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Maths Magic (Class 2)",
        chapters: [
            { no: 1, title: "Numbers Up to 99", topics: ["Counting 1-99", "Number names", "Comparing numbers", "Ordering numbers", "Before/after/between"], concepts: ["Two-digit numbers have tens and ones", "Place value determines a digit's worth", "Comparing uses >, <, = symbols", "Ordering arranges numbers sequentially", "Number patterns help count efficiently"] },
            { no: 2, title: "Addition", topics: ["Adding 2-digit numbers", "Addition with carry-over", "Word problems", "Adding three numbers"], concepts: ["Addition combines quantities", "Carry-over occurs when ones exceed 9", "Column addition aligns place values", "Word problems apply addition to real life", "Order does not affect the sum"] },
            { no: 3, title: "Subtraction", topics: ["Subtracting 2-digit numbers", "Subtraction with borrowing", "Word problems", "Missing numbers"], concepts: ["Subtraction finds the difference", "Borrowing is needed when ones are insufficient", "Addition checks subtraction accuracy", "Missing number problems use inverse operations", "Real-life situations require subtraction"] },
            { no: 4, title: "Time", topics: ["Days, weeks, months", "Reading clock (hour hand)", "Morning/afternoon/night", "Sequence of events"], concepts: ["Time is measured in standard units", "Clock has 12 hours and 60 minutes", "Day divides into morning, afternoon, night", "Events follow a chronological order", "Calendars track dates and days"] },
            { no: 5, title: "Measurement", topics: ["Length - long/short", "Weight - heavy/light", "Capacity - full/empty", "Comparing quantities"], concepts: ["Measurement compares physical quantities", "Length is measured in standard units", "Weight indicates heaviness", "Capacity measures how much a container holds", "Comparison helps estimate and order"] },
            { no: 6, title: "Money", topics: ["Coins and notes up to 100", "Adding money", "Subtracting money", "Simple shopping"], concepts: ["Money facilitates buying and selling", "Coins and notes have denominations", "Adding money gives total cost", "Subtracting money calculates change", "Budgeting teaches financial responsibility"] },
            { no: 7, title: "Shapes", topics: ["2D shapes", "3D shapes", "Sides and corners", "Patterns with shapes"], concepts: ["2D shapes are flat with sides and corners", "3D shapes have faces, edges, and vertices", "Shapes are classified by properties", "Patterns repeat using shapes", "Geometry studies shapes and their properties"] },
            { no: 8, title: "Data Handling", topics: ["Tally marks", "Pictographs", "Reading charts", "Sorting data"], concepts: ["Data is organized information", "Tally marks count in groups of five", "Pictographs represent data visually", "Charts help interpret information", "Sorting groups similar data together"] }
        ]
    },
    english2: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Rimjh (Class 2)",
        chapters: [
            { no: 1, title: "The Magic Pot", topics: ["Reading story", "New vocabulary", "Comprehension", "Retelling"], concepts: ["Stories teach moral lessons", "Vocabulary expands reading ability", "Comprehension means understanding text", "Retelling improves memory and expression", "Folktales entertain and educate"] },
            { no: 2, title: "I Am Going to See the Sea", topics: ["Vocabulary - sea, beach", "Reading passage", "Speaking practice"], concepts: ["Nature inspires wonder and curiosity", "New places broaden our experience", "Reading builds vocabulary", "Speaking develops communication", "Descriptive language creates imagery"] },
            { no: 3, title: "My First School", topics: ["School vocabulary", "Reading about school", "Writing sentences"], concepts: ["School is a place of learning", "Teachers guide students", "Friendship begins at school", "Writing expresses thoughts", "Routine builds discipline"] },
            { no: 4, title: "The Magic Glasses", topics: ["Story reading", "New vocabulary", "Comprehension questions"], concepts: ["Perspective changes how we see things", "Stories use imagination", "Questions check understanding", "Vocabulary aids comprehension", "Reading improves critical thinking"] },
            { no: 5, title: "The Magic Paintbrush", topics: ["Reading story", "Character description", "Speaking"], concepts: ["Creativity is a valuable skill", "Characters drive a story", "Speaking builds confidence", "Art and language connect", "Kindness is rewarded in stories"] },
            { no: 6, title: "Chhau Dance", topics: ["Indian culture", "Vocabulary", "Reading and understanding"], concepts: ["India has rich cultural diversity", "Dance is a form of expression", "Cultural practices preserve heritage", "Reading introduces new traditions", "Respect for culture unites people"] },
            { no: 7, title: "The Magic of Bells", topics: ["Temple bells", "Reading passage", "Vocabulary building"], concepts: ["Bells have cultural and religious significance", "Sound travels through vibrations", "Reading builds knowledge", "Vocabulary enhances expression", "Traditions connect generations"] },
            { no: 8, title: "The Magic of Numbers", topics: ["Number stories", "Reading and counting"], concepts: ["Numbers are everywhere in life", "Math makes stories interesting", "Counting is a fundamental skill", "Reading combines literacy and numeracy", "Patterns exist in numbers"] }
        ],
        grammarTopics: ["Nouns - common/proper", "Pronouns", "Verbs", "Adjectives", "Articles", "Prepositions", "Singular/Plural (add s, es, ies)", "Gender", "Opposites", "Days and months"]
    },
    hindi2: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "आस-पास (Class 2)",
        chapters: [
            { no: 1, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "पठन और रचन"], concepts: ["परिवार सार्वजनिक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "सामूहिक जीवन सहयोग स चलता ह"] },
            { no: 2, title: "हमारा शरीर", topics: ["शरीर के अंग", "काम", "स्वच्छता"], concepts: ["शरीर के अंग विशेष कार्य करते ह", "स्वस्थ शरीर स्वस्थ मन का आधार ह", "स्वच्छता स रोग निवारण होता ह", "शरीर की देखभाल ज़रूरी ह", "अभ्यास स शरीर मजबूत होता ह"] },
            { no: 3, title: "खान-पान", topics: ["भोजन", "फल-सब्जियाँ", "स्वस्थ भोजन"], concepts: ["भोजन ऊर्जा का स्रोत ह", "संतुलित आहार स्वस्थता देता ह", "फल और सब्जियाँ पोषण स भरपूर ह", "समय पर खाना सेहत के लिए अहम ह", "पानी शरीर के लिए आवश्यक ह"] },
            { no: 4, title: "पशु-पंछी", topics: ["घरेलू पशु", "पंछी", "आवाज"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "घरेलू पशु मानव की सेवा करते हैं", "हर पशु की आवाज अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को कई उपयोग मिलते हैं"] },
            { no: 5, title: "खेल-कूद", topics: ["खेल", "खेल के उपकरण", "शारीरिक गतिविधि"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिखती ह", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह", "खेल में मज़ा और सिकहन दोनों होते हैं"] },
            { no: 6, title: "मौसम", topics: ["गरमी, सरदी, बरसात", "मौसम के कपड़े"], concepts: ["मौसम बदलते रहते हैं", "हर ऋतु की खूबी अलग होती ह", "मौसम के अनुरूप कपड़े पहनने चाहिए", "मौसम कृषि और जीवन पर प्रभाव डालता ह", "प्रकृति की सुन्दरता मौसम स दिखती ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "एकवचन/बहुवचन", "लिंग"]
    },
    evs2: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 2)",
        chapters: [
            { no: 1, title: "Family and Friends", topics: ["Family members", "Relationships", "Joint vs nuclear family"], concepts: ["Family is the basic social unit", "Relationships define roles and responsibilities", "Joint families have multiple generations", "Nuclear families have parents and children", "Friendship builds social skills"] },
            { no: 2, title: "My Body", topics: ["Body parts", "Five senses", "Keeping clean"], concepts: ["Body parts perform specific functions", "Five senses help perceive the environment", "Cleanliness prevents germs and disease", "Exercise keeps the body strong", "Health is wealth"] },
            { no: 3, title: "Food", topics: ["Types of food", "Healthy eating", "Water sources"], concepts: ["Food provides energy and nutrients", "Balanced diet includes all food groups", "Clean water is essential for survival", "Wasting food is disrespectful", "Healthy eating prevents disease"] },
            { no: 4, title: "Our Home", topics: ["Types of houses", "Rooms", "Furniture"], concepts: ["Houses protect from weather and danger", "Different rooms serve different purposes", "Furniture makes homes comfortable", "Clean homes prevent disease", "Homes are made of various materials"] },
            { no: 5, title: "Animals", topics: ["Domestic and wild", "Animal homes", "What they eat"], concepts: ["Domestic animals live with humans", "Wild animals live in natural habitats", "Animals have different food habits", "Animal homes vary by species", "We should care for animals"] },
            { no: 6, title: "Plants", topics: ["Parts of plants", "Trees and flowers", "Uses of plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants produce oxygen and food", "Trees provide shade and fruit", "Flowers attract pollinators", "Plants are essential for life"] },
            { no: 7, title: "Transport", topics: ["Land, water, air transport", "Road safety"], concepts: ["Transport connects places", "Different vehicles serve different needs", "Road safety rules prevent accidents", "Public transport reduces pollution", "Transport enables trade and travel"] },
            { no: 8, title: "Good Habits", topics: ["Personal hygiene", "Politeness", "Helping others"], concepts: ["Good habits lead to a healthy life", "Politeness shows good character", "Helping others builds community", "Following rules maintains order", "Positive habits shape personality"] }
        ]
    },

    // ==================== CLASS 3 ====================
    math3: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 3)",
        chapters: [
            { no: 1, title: "Numbers Up to 999", topics: ["Counting 1-999", "Place value (hundreds, tens, ones)", "Comparing numbers", "Ordering numbers"], concepts: ["Three-digit numbers have hundreds, tens, ones", "Place value determines digit worth", "Comparing starts from the highest place", "Expanded form shows place value", "Number patterns build logic"] },
            { no: 2, title: "Addition", topics: ["3-digit addition", "Addition with carry", "Word problems", "Estimation"], concepts: ["Addition combines quantities", "Carry-over occurs when sum exceeds 9", "Estimation gives approximate answers", "Word problems apply math to real life", "Column method aligns place values"] },
            { no: 3, title: "Subtraction", topics: ["3-digit subtraction", "Subtraction with borrowing", "Word problems"], concepts: ["Subtraction finds the difference", "Borrowing is needed when digit is smaller", "Addition verifies subtraction", "Word problems require careful reading", "Regrouping changes place values"] },
            { no: 4, title: "Multiplication", topics: ["Introduction to multiplication", "Tables 2-5", "Multiplying 2-digit by 1-digit", "Word problems"], concepts: ["Multiplication is repeated addition", "Tables speed up calculation", "Multiplying by 10 adds a zero", "Word problems apply multiplication", "Order does not change the product"] },
            { no: 5, title: "Division", topics: ["Introduction to division", "Division as sharing", "Division tables", "Simple division"], concepts: ["Division is sharing equally", "Division is the inverse of multiplication", "Remainder is what is left over", "Tables help divide quickly", "Division distributes quantities"] },
            { no: 6, title: "Time", topics: ["Reading clock (hours and minutes)", "AM and PM", "Days, weeks, months, years", "Calendar"], concepts: ["Clock measures hours and minutes", "AM is before noon, PM after", "Time units are standardized", "Calendar tracks dates and events", "Duration measures time elapsed"] },
            { no: 7, title: "Money", topics: ["Adding and subtracting money", "Making bills", "Shopping word problems"], concepts: ["Money facilitates transactions", "Bills record purchases", "Adding money gives total cost", "Subtracting money calculates change", "Budgeting teaches financial planning"] },
            { no: 8, title: "Measurement", topics: ["Length (cm, m)", "Weight (kg, g)", "Capacity (L, mL)", "Converting units"], concepts: ["Standard units ensure accurate measurement", "1 m = 100 cm, 1 kg = 1000 g", "Converting units requires multiplication/division", "Measurement is used in daily life", "Tools measure different quantities"] },
            { no: 9, title: "Shapes and Space", topics: ["2D and 3D shapes", "Sides and corners", "Symmetry", "Patterns"], concepts: ["2D shapes are flat, 3D shapes are solid", "Symmetry means matching halves", "Patterns repeat in a rule", "Shapes are classified by properties", "Space is the area objects occupy"] },
            { no: 10, title: "Data Handling", topics: ["Tally marks", "Pictographs", "Bar graphs", "Reading charts"], concepts: ["Data is organized information", "Tally marks count in groups of five", "Graphs represent data visually", "Charts help interpret information", "Data analysis reveals patterns"] }
        ]
    },
    english3: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Marigold (Class 3)",
        chapters: [
            { no: 1, title: "The Titi Bird", topics: ["Reading story", "New vocabulary", "Comprehension", "Speaking"], concepts: ["Stories have a plot and characters", "Vocabulary enhances understanding", "Comprehension checks reading ability", "Speaking builds communication skills", "Nature inspires storytelling"] },
            { no: 2, title: "Our First School", topics: ["Family as first school", "Reading passage", "Writing"], concepts: ["Family is the first learning environment", "Parents are first teachers", "Reading develops literacy", "Writing expresses thoughts", "Learning happens everywhere"] },
            { no: 3, title: "A Day with Nandu", topics: ["Elephant story", "Vocabulary", "Comprehension"], concepts: ["Elephants are intelligent animals", "Stories teach about animals", "Vocabulary expands knowledge", "Comprehension ensures understanding", "Animals deserve respect and care"] },
            { no: 4, title: "A Trip to Bhopal", topics: ["Travel story", "Reading and understanding", "Writing"], concepts: ["Travel broadens horizons", "Reading builds knowledge", "Writing records experiences", "Places have historical significance", "Observation enhances learning"] },
            { no: 5, title: "The Best Christmas", topics: ["Christmas story", "Vocabulary", "Comprehension"], concepts: ["Festivals bring joy and togetherness", "Stories convey values", "Vocabulary aids comprehension", "Cultural awareness builds respect", "Reading improves language skills"] },
            { no: 6, title: "A Talk with Dad", topics: ["Conversation", "Reading dialogue", "Writing"], concepts: ["Dialogue shows character interaction", "Conversations build relationships", "Reading dialogue improves fluency", "Writing captures spoken words", "Family communication is important"] },
            { no: 7, title: "Golu Grows a Nose", topics: ["Elephant story", "Reading", "Retelling"], concepts: ["Curiosity leads to discovery", "Stories teach lessons", "Retelling improves memory", "Reading builds vocabulary", "Imagination enriches stories"] },
            { no: 8, title: "The Panchayat", topics: ["Village story", "Reading", "Understanding"], concepts: ["Panchayat is a village governing body", "Democracy starts at the grassroots", "Reading introduces civic concepts", "Understanding society is important", "Community decision-making matters"] }
        ],
        grammarTopics: ["Nouns - common, proper, collective", "Pronouns", "Verbs - present, past, future", "Adjectives", "Articles (a, an, the)", "Prepositions", "Plurals (irregular)", "Gender", "Degrees of comparison", "Punctuation"]
    },
    hindi3: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasanta Bhag 1 (Class 3)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य", "पठन", "रचन"], concepts: ["जानपद संस्कृति का हिस्सा ह", "गद्य स संचार होता ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी", "पठन", "समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह"] },
            { no: 3, title: "खेल-कूद", topics: ["खेल", "शारीरिक गतिविधि"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिखती ह", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह", "खेल में मज़ा और सिकहन दोनों होते हैं"] },
            { no: 4, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "उनके गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 5, title: "खान-पान", topics: ["भोजन", "स्वस्थ आहार"], concepts: ["भोजन ऊर्जा का स्रोत ह", "संतुलित आहार स्वस्थता देता ह", "समय पर खाना सेहत के लिए अहम ह", "पानी शरीर के लिए आवश्यक ह", "भोजन बर्बाद न करना चाहिए"] },
            { no: 6, title: "मौसम", topics: ["मौसम", "ऋतुएँ"], concepts: ["मौसम बदलते रहते हैं", "हर ऋतु की खूबी अलग होती ह", "मौसम कृषि और जीवन पर प्रभाव डालता ह", "प्रकृति की सुन्दरता मौसम स दिखती ह", "मौसम के अनुरूप जीवन चलता ह"] },
            { no: 7, title: "यातायात", topics: ["विभिन्न वाहन", "सड़क सुरक्षा"], concepts: ["यातायात स्थानों को जोड़ती ह", "विभिन्न वाहन अलग-अलग आवश्यकताओँ को पूरा करते हैं", "सड़क सुरक्षा जान बचाती ह", "नियमों का पालन करना चाहिए", "सार्वजनिक यातायात पर्यटन कम करती ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "सामान्य और विशेष", "लिंग", "वचन", "समसामयिकी"]
    },
    evs3: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 3)",
        chapters: [
            { no: 1, title: "Family and Friends", topics: ["Family relationships", "Joint family", "Family changes"], concepts: ["Family is the primary social unit", "Relationships define roles and responsibilities", "Joint families have multiple generations", "Families change over time", "Love and cooperation bind families"] },
            { no: 2, title: "Food We Eat", topics: ["Food from plants and animals", "Regional food", "Food waste"], concepts: ["Food provides energy and nutrients", "Different regions have different cuisines", "Food comes from plants and animals", "Wasting food is wrong", "Balanced diet ensures health"] },
            { no: 3, title: "Shelter", topics: ["Types of houses", "Materials used", "Furniture"], concepts: ["Shelter protects from weather and danger", "Houses are made of different materials", "Furniture makes homes comfortable", "Clean homes prevent disease", "Homes reflect culture and climate"] },
            { no: 4, title: "Water", topics: ["Sources of water", "Water cycle (basic)", "Saving water"], concepts: ["Water is essential for all living things", "Water comes from rivers, wells, rain", "Water cycle circulates water on Earth", "We must save water", "Clean water prevents disease"] },
            { no: 5, title: "Plants", topics: ["Parts of plants", "Uses of plants", "Growing plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants give us oxygen, food, and shelter", "Plants need water, sunlight, and soil", "Growing plants teaches responsibility", "We must protect plants"] },
            { no: 6, title: "Animals", topics: ["Domestic and wild", "Animal care", "Endangered animals"], concepts: ["Domestic animals live with humans", "Wild animals live in natural habitats", "Animals need food, water, and shelter", "Endangered animals need protection", "We should treat animals kindly"] },
            { no: 7, title: "Transport and Communication", topics: ["Modes of transport", "Communication methods", "Mail and telephone"], concepts: ["Transport connects places", "Communication shares information", "Technology has improved transport and communication", "Different modes serve different needs", "Communication builds relationships"] },
            { no: 8, title: "Work We Do", topics: ["Different professions", "Community helpers", "Respecting work"], concepts: ["Different jobs serve society", "Community helpers make life easier", "All work is important and respectable", "Hard work leads to success", "Cooperation builds community"] }
        ]
    },
    science3: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 3)",
        chapters: [
            { no: 1, title: "Living and Non-Living", topics: ["Characteristics of living things", "Plants and animals", "Non-living things"], concepts: ["Living things grow, eat, and reproduce", "Plants and animals are living", "Non-living things do not grow or move", "Living things need air, water, and food", "Science studies the natural world"] },
            { no: 2, title: "The Human Body", topics: ["Body systems (basic)", "Five senses", "Health and hygiene"], concepts: ["The body has different systems", "Five senses help us perceive the world", "Health depends on diet and hygiene", "Exercise keeps the body strong", "Cleanliness prevents disease"] },
            { no: 3, title: "Food", topics: ["Sources of food", "Nutrients", "Balanced diet"], concepts: ["Food comes from plants and animals", "Nutrients keep us healthy", "Balanced diet includes all food groups", "Water is essential for life", "Healthy eating prevents disease"] },
            { no: 4, title: "Plants", topics: ["Parts of plants", "Plant growth", "Uses of plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants need water, sunlight, and soil", "Plants produce oxygen and food", "Trees provide shade and fruit", "We must protect plants"] },
            { no: 5, title: "Animals", topics: ["Classification of animals", "Habitat", "Food chain (basic)"], concepts: ["Animals are classified by characteristics", "Habitat is where animals live", "Animals eat plants or other animals", "Food chain shows energy flow", "Animals are part of the ecosystem"] },
            { no: 6, title: "Water", topics: ["States of water", "Water cycle", "Water conservation"], concepts: ["Water exists in three states", "Water cycle circulates water on Earth", "Water is essential for life", "We must conserve water", "Clean water prevents disease"] },
            { no: 7, title: "Weather and Seasons", topics: ["Weather elements", "Seasons", "Clothing and weather"], concepts: ["Weather changes daily", "Seasons follow a cycle", "Clothing depends on weather", "Weather affects daily life", "Climate is long-term weather pattern"] },
            { no: 8, title: "Materials", topics: ["Types of materials", "Properties", "Uses of materials"], concepts: ["Materials have different properties", "Materials are used for different purposes", "Hardness, transparency, and texture vary", "Materials come from nature or are made", "Choosing materials depends on use"] }
        ]
    },

    // ==================== CLASS 4 ====================
    math4: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 4)",
        chapters: [
            { no: 1, title: "Numbers Up to 99999", topics: ["Place value (ten thousands)", "Reading and writing large numbers", "Comparing numbers", "Expanded form"], concepts: ["Five-digit numbers have ten thousands place", "Place value determines digit worth", "Comparing starts from highest place value", "Expanded form breaks down numbers", "Large numbers are used in real life"] },
            { no: 2, title: "Addition and Subtraction", topics: ["4 and 5 digit addition", "Subtraction with borrowing", "Word problems", "Estimation"], concepts: ["Addition combines quantities", "Subtraction finds the difference", "Borrowing is needed when digit is smaller", "Estimation gives approximate answers", "Word problems apply math to real life"] },
            { no: 3, title: "Multiplication", topics: ["Tables 2-20", "Multiplying 3 and 4 digit numbers", "Word problems", "Properties of multiplication"], concepts: ["Multiplication is repeated addition", "Tables speed up calculation", "Properties: commutative, associative, distributive", "Multiplying by 10, 100 adds zeros", "Word problems apply multiplication"] },
            { no: 4, title: "Division", topics: ["Division of large numbers", "Division with remainder", "Word problems", "Relationship between multiplication and division"], concepts: ["Division is sharing equally", "Remainder is what is left over", "Division is the inverse of multiplication", "Dividend = divisor × quotient + remainder", "Word problems apply division"] },
            { no: 5, title: "Fractions", topics: ["Introduction to fractions", "Types of fractions", "Equivalent fractions", "Adding and subtracting fractions"], concepts: ["A fraction represents a part of a whole", "Numerator is the top, denominator is the bottom", "Equivalent fractions represent the same value", "Like fractions have the same denominator", "Fractions are used in daily life"] },
            { no: 6, title: "Decimals", topics: ["Introduction to decimals", "Reading and writing decimals", "Converting fractions to decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Tenths and hundredths are decimal places", "Decimals are used in money and measurement", "Converting fractions to decimals uses division"] },
            { no: 7, title: "Money", topics: ["Adding and subtracting money", "Bills and invoices", "Budgeting"], concepts: ["Money facilitates transactions", "Bills record purchases", "Adding money gives total cost", "Budgeting teaches financial planning", "Saving money is important"] },
            { no: 8, title: "Measurement", topics: ["Length, weight, capacity conversions", "Perimeter of shapes", "Area (basic)"], concepts: ["Standard units ensure accurate measurement", "Perimeter is the distance around a shape", "Area is the space inside a shape", "Converting units requires multiplication/division", "Measurement is used in construction and daily life"] },
            { no: 9, title: "Time", topics: ["24-hour clock", "Duration", "Calendar calculations"], concepts: ["24-hour clock runs from 00:00 to 23:59", "Duration is the time between two events", "Calendar tracks dates and events", "Time zones exist for different regions", "Time management is important"] },
            { no: 10, title: "Data Handling", topics: ["Pictographs", "Bar graphs", "Reading and interpreting data"], concepts: ["Data is organized information", "Graphs represent data visually", "Bar graphs compare quantities", "Reading charts reveals patterns", "Data analysis supports decision-making"] }
        ]
    },
    english4: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Marigold (Class 4)",
        chapters: [
            { no: 1, title: "A Tale of Two Birds", topics: ["Reading story", "Moral of the story", "Vocabulary", "Comprehension"], concepts: ["Stories teach moral lessons", "Character determines behavior", "Vocabulary enhances understanding", "Comprehension checks reading ability", "Folktales entertain and educate"] },
            { no: 2, title: "The Story of Amrita", topics: ["Environmental story", "Reading", "Discussion"], concepts: ["Environment needs protection", "Stories convey values", "Reading builds knowledge", "Discussion deepens understanding", "Conservation is everyone's responsibility"] },
            { no: 3, title: "An Indian-American Woman in Space", topics: ["Kalpana Chawla", "Biography", "Reading passage"], concepts: ["Biographies inspire and educate", "Kalpana Chawla broke barriers", "Dreams can be achieved with hard work", "Reading builds knowledge", "Women contribute to science"] },
            { no: 4, title: "The Day I Saved Dad", topics: ["Story reading", "New words", "Comprehension"], concepts: ["Courage helps in difficult situations", "Stories teach problem-solving", "Vocabulary aids comprehension", "Family bonds are important", "Quick thinking saves lives"] },
            { no: 5, title: "Home", topics: ["Poem reading", "Understanding poetry", "Vocabulary"], concepts: ["Poetry expresses emotions", "Home is a place of comfort", "Imagery creates mental pictures", "Rhyme and rhythm make poems musical", "Reading poetry improves language skills"] },
            { no: 6, title: "The Story of Rohit", topics: ["Story", "Reading and writing", "Character analysis"], concepts: ["Characters drive a story", "Reading builds literacy", "Writing expresses thoughts", "Character analysis develops critical thinking", "Stories reflect real life"] },
            { no: 7, title: "The Big Bell", topics: ["Story reading", "Vocabulary building", "Comprehension"], concepts: ["Sound travels through vibrations", "Stories convey messages", "Vocabulary enhances expression", "Comprehension ensures understanding", "Reading improves language skills"] },
            { no: 8, title: "Our First School", topics: ["Family and learning", "Reading passage"], concepts: ["Family is the first learning environment", "Parents are first teachers", "Reading develops literacy", "Learning happens everywhere", "Education shapes the future"] }
        ],
        grammarTopics: ["Nouns - types", "Pronouns - types", "Verbs - tenses (present, past, future)", "Adjectives - degrees", "Adverbs", "Articles", "Prepositions", "Conjunctions", "Interjections", "Voice (active/passive)", "Direct/Indirect speech"]
    },
    hindi4: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasanta Bhag 1 (Class 4)",
        chapters: [
            { no: 1, title: "चिड़िया का डेरा", topics: ["कहानी", "पठन", "रचन"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "पक्षी प्रकृति का हिस्सा हैं", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "अकबर और बीरबल", topics: ["कहानी", "समझ", "लखन"], concepts: ["अकबर न्यायी शासक थे", "बीरबल चतुर और विद्वान थे", "कहानियाँ समस्या सामान हल सिक्हाती हैं", "पठन स ज्ञान वृद्धि होती ह", "बुद्धि स कठिन समस्याएँ हल होती हैं"] },
            { no: 3, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "रचन"], concepts: ["परिवार सार्वजनिक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "रचन स अभिव्यक्ति होती ह", "परिवार में सहयोग ज़रूरी ह", "सभी सदस्य एक-दूसरे की मदद करते हैं"] },
            { no: 4, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 5, title: "खेल-कूद", topics: ["खेल", "ओलंपिक", "भारतीय खेल"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिक्हती ह", "ओलंपिक विश्व का बड़ा खेल है", "भारतीय खेल अलग-अलग हैं", "नियमित व्यायाम सेहत के लिए अहम ह"] },
            { no: 6, title: "विज्ञान", topics: ["विज्ञान की खोजें", "आविष्कार"], concepts: ["विज्ञान जीवन को आसान बनाता ह", "आविष्कार सुविधा देते हैं", "खोजें ज्ञान वृद्धि करती हैं", "विज्ञान का उपयोग सभी क्षेत्रों में होता ह", "नवीनता स विकास होता ह"] },
            { no: 7, title: "संस्कृति", topics: ["भारतीय संस्कृति", "त्योहार"], concepts: ["भारतीय संस्कृति समृद्ध है", "त्योहार आनंद और एकता लाते हैं", "संस्कृति परंपरा को जीवित रखती ह", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "साधन"]
    },
    evs4: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 4)",
        chapters: [
            { no: 1, title: "Going to School", topics: ["Types of schools", "School life", "Importance of education"], concepts: ["Schools provide formal education", "Education empowers individuals", "Different schools have different facilities", "Teachers guide students", "Education leads to a better future"] },
            { no: 2, title: "Food and Health", topics: ["Balanced diet", "Food hygiene", "Diseases"], concepts: ["Balanced diet includes all nutrients", "Food hygiene prevents disease", "Diseases can be prevented", "Health is wealth", "Clean food and water are essential"] },
            { no: 3, title: "Water", topics: ["Water sources", "Water purification", "Water conservation"], concepts: ["Water is essential for life", "Water comes from various sources", "Water must be purified before use", "We must conserve water", "Water scarcity is a global issue"] },
            { no: 4, title: "Shelter", topics: ["Types of houses", "Building materials", "Home safety"], concepts: ["Houses protect from weather and danger", "Building materials vary by region", "Home safety prevents accidents", "Clean homes prevent disease", "Homes reflect culture and climate"] },
            { no: 5, title: "Travel", topics: ["Modes of transport", "Road safety", "Maps and directions"], concepts: ["Transport connects places", "Road safety rules prevent accidents", "Maps help navigate", "Different transport serves different needs", "Travel broadens horizons"] },
            { no: 6, title: "Plants and Animals", topics: ["Plant diversity", "Animal habitats", "Ecosystem (basic)"], concepts: ["Plants and animals are part of the ecosystem", "Habitat is where organisms live", "Biodiversity is important", "We must protect plants and animals", "Ecosystems are interconnected"] },
            { no: 7, title: "Our Country", topics: ["States of India", "Flags and symbols", "National festivals"], concepts: ["India is a diverse country", "States have their own identity", "National symbols unite us", "Festivals celebrate culture", "Patriotism is love for one's country"] },
            { no: 8, title: "Community", topics: ["Community helpers", "Local government", "Citizenship"], concepts: ["Community helpers serve society", "Local government manages communities", "Citizenship involves rights and duties", "Cooperation builds community", "Respecting others is important"] }
        ]
    },
    science4: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 4)",
        chapters: [
            { no: 1, title: "Living Things and Environment", topics: ["Characteristics of living things", "Habitat", "Ecosystem basics"], concepts: ["Living things grow, eat, and reproduce", "Habitat is where organisms live", "Ecosystem includes living and non-living", "Organisms depend on each other", "Environment affects all life"] },
            { no: 2, title: "Human Body and Health", topics: ["Body systems", "Nutrition", "Diseases and prevention"], concepts: ["Body has different systems", "Nutrition keeps us healthy", "Diseases can be prevented", "Exercise and rest are important", "Hygiene prevents disease"] },
            { no: 3, title: "Food", topics: ["Sources of food", "Nutrients", "Food preservation"], concepts: ["Food comes from plants and animals", "Nutrients keep us healthy", "Food preservation prevents spoilage", "Balanced diet ensures health", "Food waste should be avoided"] },
            { no: 4, title: "Plants", topics: ["Plant parts and functions", "Photosynthesis (basic)", "Plant reproduction"], concepts: ["Plants have roots, stem, leaves, flowers", "Photosynthesis makes food", "Plants reproduce through seeds", "Plants need water, sunlight, and soil", "Plants are essential for life"] },
            { no: 5, title: "Animals", topics: ["Animal classification", "Life cycle", "Adaptation"], concepts: ["Animals are classified by characteristics", "Life cycle shows growth stages", "Adaptation helps survival", "Animals have different habitats", "Biodiversity is important"] },
            { no: 6, title: "Water and Air", topics: ["Properties of water and air", "Water cycle", "Air pollution"], concepts: ["Water exists in three states", "Air is a mixture of gases", "Water cycle circulates water", "Pollution harms the environment", "We must conserve water and air"] },
            { no: 7, title: "Matter and Materials", topics: ["States of matter", "Properties of materials", "Changes in matter"], concepts: ["Matter exists in three states", "Materials have different properties", "Changes can be physical or chemical", "Matter is made of particles", "Properties determine use"] },
            { no: 8, title: "Force and Motion", topics: ["Types of force", "Push and pull", "Simple machines"], concepts: ["Force causes motion", "Push and pull are types of force", "Simple machines make work easier", "Friction opposes motion", "Force and motion are related"] }
        ]
    },

    // ==================== CLASS 5 ====================
    math5: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 5)",
        chapters: [
            { no: 1, title: "Numbers", topics: ["Numbers up to 9999999", "Place value", "Roman numerals", "Estimation and rounding"], concepts: ["Large numbers have multiple place values", "Place value determines digit worth", "Roman numerals use letters for numbers", "Estimation gives approximate answers", "Rounding simplifies numbers"] },
            { no: 2, title: "Operations on Whole Numbers", topics: ["Addition, subtraction, multiplication, division", "Word problems", "Properties of operations"], concepts: ["Four operations work with whole numbers", "Properties: commutative, associative, distributive", "Word problems apply operations", "Order of operations matters", "Operations are interconnected"] },
            { no: 3, title: "Fractions", topics: ["Types of fractions", "Equivalent fractions", "Comparing fractions", "Operations on fractions"], concepts: ["Fractions represent parts of a whole", "Equivalent fractions have the same value", "Comparing uses common denominators", "Operations on fractions follow rules", "Fractions are used in daily life"] },
            { no: 4, title: "Decimals", topics: ["Decimal notation", "Converting fractions to decimals", "Operations on decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Operations on decimals follow place value", "Converting uses division", "Decimals are used in money and measurement"] },
            { no: 5, title: "Algebra", topics: ["Introduction to variables", "Simple expressions", "Patterns and sequences"], concepts: ["Variables represent unknown values", "Expressions combine numbers and variables", "Patterns follow a rule", "Algebra generalizes arithmetic", "Patterns appear in nature and math"] },
            { no: 6, title: "Ratio and Proportion", topics: ["Understanding ratio", "Proportion", "Unitary method"], concepts: ["Ratio compares two quantities", "Proportion states two ratios are equal", "Unitary method finds value of one unit", "Ratios are used in recipes and maps", "Proportion helps solve problems"] },
            { no: 7, title: "Percentage", topics: ["Introduction to percentage", "Converting fractions to percentage", "Word problems"], concepts: ["Percentage means per hundred", "Converting uses multiplication by 100", "Percentages compare parts to whole", "Percentages are used in discounts and interest", "Word problems apply percentages"] },
            { no: 8, title: "Geometry", topics: ["Lines, angles, shapes", "Perimeter and area", "Symmetry", "3D shapes"], concepts: ["Lines and angles form shapes", "Perimeter is the distance around", "Area is the space inside", "Symmetry means matching halves", "3D shapes have faces, edges, vertices"] },
            { no: 9, title: "Measurement", topics: ["Length, mass, capacity", "Time and money", "Unit conversions"], concepts: ["Standard units ensure accuracy", "Converting units requires multiplication/division", "Measurement is used in daily life", "Time and money are measured differently", "Tools measure different quantities"] },
            { no: 10, title: "Data Handling", topics: ["Collection of data", "Pictographs, bar graphs", "Interpretation"], concepts: ["Data is organized information", "Graphs represent data visually", "Interpretation reveals patterns", "Data supports decision-making", "Statistics studies data"] }
        ]
    },
    english5: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Marigold (Class 5)",
        chapters: [
            { no: 1, title: "The Magic of Mirrors", topics: ["Reading story", "Vocabulary", "Comprehension"], concepts: ["Mirrors reflect light", "Stories teach lessons", "Vocabulary enhances understanding", "Comprehension checks reading ability", "Science and stories connect"] },
            { no: 2, title: "A Shadow", topics: ["Poem reading", "Understanding poetry", "Vocabulary"], concepts: ["Shadows are formed by blocking light", "Poetry expresses emotions", "Imagery creates mental pictures", "Rhyme and rhythm make poems musical", "Reading poetry improves language skills"] },
            { no: 3, title: "A Child's Garden", topics: ["Poem", "Imagery", "Appreciation"], concepts: ["Gardens represent nature and beauty", "Poetry uses imagery", "Appreciation develops aesthetic sense", "Reading improves language skills", "Nature inspires creativity"] },
            { no: 4, title: "The Little Crayfish", topics: ["Story reading", "Moral", "Comprehension"], concepts: ["Stories teach moral lessons", "Crayfish are aquatic animals", "Vocabulary aids comprehension", "Moral lessons guide behavior", "Reading builds knowledge"] },
            { no: 5, title: "A Game of Catch", topics: ["Story", "Character analysis", "Discussion"], concepts: ["Stories reflect real life", "Character analysis develops critical thinking", "Discussion deepens understanding", "Games teach teamwork", "Reading builds literacy"] },
            { no: 6, title: "The Little Big Man", topics: ["Story reading", "New words", "Retelling"], concepts: ["Stories entertain and educate", "Retelling improves memory", "Vocabulary enhances expression", "Reading builds knowledge", "Imagination enriches stories"] },
            { no: 7, title: "Bholu the Bear", topics: ["Story", "Animal care", "Reading"], concepts: ["Animals deserve care and respect", "Stories convey values", "Reading builds literacy", "Vocabulary aids comprehension", "Nature and animals are connected"] },
            { no: 8, title: "The Magic Pot", topics: ["Folktale", "Reading and understanding"], concepts: ["Folktales are traditional stories", "Magic represents imagination", "Reading builds knowledge", "Stories convey moral lessons", "Culture is preserved through stories"] }
        ],
        grammarTopics: ["Nouns - all types", "Pronouns - all types", "Verbs - all tenses", "Adjectives and adverbs", "Articles", "Prepositions", "Conjunctions", "Interjections", "Active and Passive voice", "Direct and Indirect speech", "Punctuation and capitalization"]
    },
    hindi5: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasanta Bhag 1 (Class 5)",
        chapters: [
            { no: 1, title: "चिड़िया का डेरा", topics: ["कहानी", "पठन", "रचन"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "पक्षी प्रकृति का हिस्सा हैं", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "रचन"], concepts: ["परिवार सार्वजनिक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "रचन स अभिव्यक्ति होती ह", "परिवार में सहयोग ज़रूरी ह", "सभी सदस्य एक-दूसरे की मदद करते हैं"] },
            { no: 3, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 4, title: "खेल-कूद", topics: ["खेल", "ओलंपिक"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिक्हती ह", "ओलंपिक विश्व का बड़ा खेल है", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह"] },
            { no: 5, title: "विज्ञान", topics: ["विज्ञान की खोजें"], concepts: ["विज्ञान जीवन को आसान बनाता ह", "आविष्कार सुविधा देते हैं", "खोजें ज्ञान वृद्धि करती हैं", "विज्ञान का उपयोग सभी क्षेत्रों में होता ह", "नवीनता स विकास होता ह"] },
            { no: 6, title: "संस्कृति", topics: ["भारतीय संस्कृति"], concepts: ["भारतीय संस्कृति समृद्ध है", "संस्कृति परंपरा को जीवित रखती ह", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए", "सांस्कृतिक विविधता भारत की पहचान ह"] },
            { no: 7, title: "प्रकृति", topics: ["प्रकृति", "पर्यावरण"], concepts: ["प्रकृति जीवन का स्रोत है", "पर्यावरण की संरक्षण ज़रूरी ह", "प्रदूषण प्रकृति को नुकसान पहुँचाता ह", "पेड़ लगाने स पर्यावरण सुधरता ह", "प्रकृति और मानव आपस में जुड़े हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "साधन"]
    },
    evs5: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 5)",
        chapters: [
            { no: 1, title: "Super Senses", topics: ["Animal senses", "How animals perceive the world", "Human senses"], concepts: ["Animals have different senses", "Senses help perceive the environment", "Human senses are five", "Some animals have superior senses", "Senses are essential for survival"] },
            { no: 2, title: "All About Animals", topics: ["Animal classification", "Diet habits", "Animal care"], concepts: ["Animals are classified by characteristics", "Animals have different diet habits", "Animal care is important", "Biodiversity is valuable", "We must protect animals"] },
            { no: 3, title: "From Tasting to Digestion", topics: ["Taste and smell", "Digestive system", "Healthy eating"], concepts: ["Taste and smell are senses", "Digestion breaks down food", "Healthy eating ensures good health", "The digestive system has many parts", "Nutrition is essential for growth"] },
            { no: 4, title: "Mangoes Round the Year", topics: ["Food preservation", "Seasonal food", "Food spoilage"], concepts: ["Food preservation prevents spoilage", "Seasonal food is fresh and healthy", "Different methods preserve food", "Food waste should be avoided", "Traditional methods preserve food"] },
            { no: 5, title: "Seeds and Water", topics: ["Seed dispersal", "Water transport in plants", "Germination"], concepts: ["Seeds disperse in different ways", "Water is transported in plants", "Germination is seed growth", "Plants need water and sunlight", "Seeds grow into new plants"] },
            { no: 6, title: "Every Drop Counts", topics: ["Water sources", "Water conservation", "Rainwater harvesting"], concepts: ["Water is essential for life", "We must conserve water", "Rainwater harvesting collects rain", "Water scarcity is a global issue", "Clean water prevents disease"] },
            { no: 7, title: "Experiments with Water", topics: ["Floating and sinking", "Dissolving", "Water properties"], concepts: ["Objects float or sink based on density", "Some substances dissolve in water", "Water has unique properties", "Experiments reveal scientific principles", "Observation is key to learning"] },
            { no: 8, title: "Oceans", topics: ["Ocean life", "Ocean resources", "Marine conservation"], concepts: ["Oceans cover most of Earth", "Oceans have diverse life", "Oceans provide resources", "Marine conservation is important", "Oceans affect climate"] }
        ]
    },
    science5: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 5)",
        chapters: [
            { no: 1, title: "Food and Nutrition", topics: ["Nutrients", "Balanced diet", "Deficiency diseases"], concepts: ["Nutrients keep us healthy", "Balanced diet includes all food groups", "Deficiency diseases occur from lack of nutrients", "Food provides energy", "Healthy eating prevents disease"] },
            { no: 2, title: "Human Body and Health", topics: ["Digestive system", "Respiratory system", "Circulatory system", "Health and hygiene"], concepts: ["Body has different systems", "Each system performs a function", "Health depends on diet and hygiene", "Exercise keeps the body strong", "Cleanliness prevents disease"] },
            { no: 3, title: "Plants", topics: ["Plant reproduction", "Photosynthesis", "Plant adaptations"], concepts: ["Plants reproduce through seeds", "Photosynthesis makes food", "Plants adapt to their environment", "Plants need water, sunlight, and soil", "Plants are essential for life"] },
            { no: 4, title: "Animals", topics: ["Animal classification", "Life cycles", "Adaptation", "Endangered species"], concepts: ["Animals are classified by characteristics", "Life cycles show growth stages", "Adaptation helps survival", "Endangered species need protection", "Biodiversity is important"] },
            { no: 5, title: "Water", topics: ["Water cycle", "States of water", "Water conservation", "Water pollution"], concepts: ["Water exists in three states", "Water cycle circulates water", "We must conserve water", "Pollution harms water sources", "Clean water is essential for life"] },
            { no: 6, title: "Air and Atmosphere", topics: ["Composition of air", "Air pollution", "Importance of air"], concepts: ["Air is a mixture of gases", "Oxygen is essential for life", "Air pollution harms health", "Atmosphere protects Earth", "We must reduce pollution"] },
            { no: 7, title: "Matter and Materials", topics: ["States of matter", "Mixtures and solutions", "Separation techniques"], concepts: ["Matter exists in three states", "Mixtures combine substances", "Solutions are homogeneous mixtures", "Separation techniques isolate components", "Properties determine use"] },
            { no: 8, title: "Force, Energy and Motion", topics: ["Types of force", "Energy forms", "Simple machines", "Speed and motion"], concepts: ["Force causes motion", "Energy has different forms", "Simple machines make work easier", "Speed measures how fast something moves", "Force and energy are related"] }
        ]
    },

    // ==================== CLASS 6 ====================
    math6: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 6)",
        chapters: [
            { no: 1, title: "Knowing Our Numbers", topics: ["Large numbers", "Place value", "Estimation", "BODMAS", "Roman numerals"], concepts: ["Numbers help count and measure", "Place value determines digit worth", "Estimation gives approximate values", "BODMAS defines order of operations", "Roman numerals use letters for numbers"] },
            { no: 2, title: "Whole Numbers", topics: ["Natural and whole numbers", "Properties", "Patterns"], concepts: ["Natural numbers start from 1", "Whole numbers include 0", "Properties: commutative, associative, distributive", "Patterns follow rules", "Number lines show order"] },
            { no: 3, title: "Playing with Numbers", topics: ["Factors and multiples", "Prime and composite", "Divisibility rules", "LCM and HCF"], concepts: ["Factors divide a number exactly", "Multiples are products of a number", "Prime numbers have only 2 factors", "LCM is the least common multiple", "HCF is the highest common factor"] },
            { no: 4, title: "Basic Geometrical Ideas", topics: ["Point, line, ray, segment", "Angles", "Triangles, quadrilaterals, circles"], concepts: ["A point has no dimension", "A line extends infinitely", "An angle is formed by two rays", "Shapes are classified by sides and angles", "Geometry studies shapes and space"] },
            { no: 5, title: "Understanding Elementary Shapes", topics: ["Measuring angles", "Types of triangles", "Polygons", "3D shapes"], concepts: ["Angles are measured in degrees", "Triangles have 3 sides", "Polygons have many sides", "3D shapes have faces, edges, vertices", "Shapes are classified by properties"] },
            { no: 6, title: "Integers", topics: ["Positive and negative integers", "Number line", "Addition and subtraction of integers"], concepts: ["Integers include positive, negative, and zero", "Number line shows integer order", "Adding negatives moves left", "Subtracting a negative is adding", "Integers are used in real life"] },
            { no: 7, title: "Fractions", topics: ["Types of fractions", "Equivalent fractions", "Comparing fractions", "Operations on fractions"], concepts: ["Fractions represent parts of a whole", "Equivalent fractions have the same value", "Comparing uses common denominators", "Operations follow fraction rules", "Fractions are used in daily life"] },
            { no: 8, title: "Decimals", topics: ["Decimal notation", "Comparing decimals", "Operations on decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Comparing uses place value", "Operations follow decimal rules", "Decimals are used in money and measurement"] },
            { no: 9, title: "Data Handling", topics: ["Recording data", "Pictographs", "Bar graphs", "Interpretation"], concepts: ["Data is organized information", "Pictographs use pictures", "Bar graphs compare quantities", "Interpretation reveals patterns", "Data supports decision-making"] },
            { no: 10, title: "Mensuration", topics: ["Perimeter", "Area of rectangle and square"], concepts: ["Perimeter is the distance around a shape", "Area is the space inside a shape", "Formulas calculate perimeter and area", "Units measure length and area", "Mensuration applies to real objects"] },
            { no: 11, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Solving simple equations"], concepts: ["Variables represent unknown values", "Expressions combine numbers and variables", "Equations have an equal sign", "Solving finds the value of the variable", "Algebra generalizes arithmetic"] }
        ]
    },
    science6: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 6)",
        chapters: [
            { no: 1, title: "Food: Where Does It Come From?", topics: ["Sources of food", "Plant and animal products", "Ingredients"], concepts: ["Food comes from plants and animals", "Plants provide grains, fruits, vegetables", "Animals provide milk, eggs, meat", "Ingredients combine to make food", "Food is essential for life"] },
            { no: 2, title: "Components of Food", topics: ["Nutrients - carbohydrates, proteins, fats, vitamins, minerals", "Balanced diet", "Deficiency diseases"], concepts: ["Nutrients keep us healthy", "Balanced diet includes all nutrients", "Deficiency diseases occur from lack of nutrients", "Carbohydrates give energy", "Proteins build and repair tissues"] },
            { no: 3, title: "Fibre to Fabric", topics: ["Natural and synthetic fibres", "Spinning and weaving", "Cotton and wool"], concepts: ["Fibres are used to make fabric", "Natural fibres come from plants and animals", "Synthetic fibres are man-made", "Spinning converts fibre to yarn", "Weaving converts yarn to fabric"] },
            { no: 4, title: "Sorting Materials into Groups", topics: ["Properties of materials", "Classification", "Transparency, hardness, solubility"], concepts: ["Materials have different properties", "Classification groups similar materials", "Transparency lets light pass", "Hardness resists scratching", "Solubility is dissolving in a solvent"] },
            { no: 5, title: "Separation of Substances", topics: ["Methods of separation", "Handpicking, winnowing, filtration, evaporation"], concepts: ["Mixtures can be separated", "Different methods suit different mixtures", "Handpicking separates large particles", "Filtration separates solids from liquids", "Evaporation recovers dissolved solids"] },
            { no: 6, title: "Changes Around Us", topics: ["Reversible and irreversible changes", "Physical and chemical changes"], concepts: ["Changes occur in nature", "Reversible changes can be undone", "Irreversible changes cannot be undone", "Physical changes alter form only", "Chemical changes form new substances"] },
            { no: 7, title: "Getting to Know Plants", topics: ["Parts of plants", "Types of plants", "Photosynthesis, transpiration"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants make food through photosynthesis", "Transpiration releases water vapor", "Plants are classified by size", "Plants are essential for life"] },
            { no: 8, title: "Body Movements", topics: ["Skeleton, bones, joints", "Movements in animals"], concepts: ["Skeleton supports the body", "Bones protect internal organs", "Joints allow movement", "Muscles pull bones to move", "Different animals move differently"] },
            { no: 9, title: "The Living Organisms and Their Surroundings", topics: ["Habitat, adaptation", "Characteristics of living things"], concepts: ["Habitat is where organisms live", "Adaptation helps survival", "Living things grow, eat, and reproduce", "Organisms depend on their environment", "Biodiversity is valuable"] },
            { no: 10, title: "Motion and Measurement of Distances", topics: ["Types of motion", "Units of measurement", "Measuring length"], concepts: ["Motion is change in position", "Types: linear, circular, periodic", "Standard units ensure accuracy", "Length is measured in meters", "Measurement is used in daily life"] },
            { no: 11, title: "Light, Shadows and Reflections", topics: ["Sources of light, opaque, transparent, translucent", "Formation of shadows, pinhole camera", "Reflection"], concepts: ["Light travels in straight lines", "Shadows form when light is blocked", "Opaque objects block light", "Transparent objects let light pass", "Reflection bounces light off surfaces"] },
            { no: 12, title: "Electricity and Circuits", topics: ["Electric cell, bulb, switch", "Circuit diagram, conductors and insulators"], concepts: ["Electricity flows in a circuit", "A cell provides electric energy", "Conductors allow current to flow", "Insulators block current", "Circuits power devices"] },
            { no: 13, title: "Fun with Magnets", topics: ["Types of magnets, magnetic and non-magnetic materials", "Properties of magnets, making a magnet", "Compass"], concepts: ["Magnets attract magnetic materials", "Magnets have north and south poles", "Like poles repel, unlike attract", "Compass uses a magnet to find direction", "Magnets have many uses"] },
            { no: 14, title: "Water", topics: ["Sources of water, water cycle", "States of water, evaporation, condensation", "Conservation of water"], concepts: ["Water exists in three states", "Water cycle circulates water", "Evaporation turns water to vapor", "Condensation forms clouds", "We must conserve water"] },
            { no: 15, title: "Air Around Us", topics: ["Composition of air, properties of air", "Importance of air, oxygen cycle", "Air pollution"], concepts: ["Air is a mixture of gases", "Oxygen is essential for respiration", "Air supports combustion", "Air pollution harms health", "We must reduce pollution"] }
        ]
    },
    social6: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "Our Past I / The Earth Our Habitat / Diksha (Class 6)",
        chapters: [
            { no: 1, title: "History - From the Beginning of Time", topics: ["Early humans, Stone Age", "Development of agriculture, first cities"], concepts: ["Humans evolved over millions of years", "Stone Age is divided into three periods", "Agriculture led to settled life", "First cities developed in river valleys", "History studies the past"] },
            { no: 2, title: "History - What, Where, How and When", topics: ["Sources of history, archaeology", "Reading the past"], concepts: ["History is studied through sources", "Archaeology studies ancient remains", "Written and oral sources exist", "Historians interpret evidence", "The past shapes the present"] },
            { no: 3, title: "Geography - The Earth in the Solar System", topics: ["Solar system, planets, moon, asteroid, meteoroid, galaxy"], concepts: ["Earth is part of the solar system", "The Sun is the center of the solar system", "Planets orbit the Sun", "The Moon orbits Earth", "Galaxies contain billions of stars"] },
            { no: 4, title: "Geography - Globe: Latitudes and Longitudes", topics: ["Globe, latitudes, longitudes, heat zones, time zones"], concepts: ["Globe is a model of Earth", "Latitudes measure distance from the equator", "Longitudes measure distance from the prime meridian", "Heat zones depend on latitude", "Time zones exist for different longitudes"] },
            { no: 5, title: "Geography - Major Domains of the Earth", topics: ["Lithosphere, atmosphere, hydrosphere, biosphere", "Continents, oceans"], concepts: ["Earth has four major domains", "Lithosphere is the solid part", "Atmosphere is the air layer", "Hydrosphere is the water layer", "Biosphere is where life exists"] },
            { no: 6, title: "Geography - Major Landforms", topics: ["Mountains, plateaus, plains, river, wind, glacier actions"], concepts: ["Landforms are shaped by natural forces", "Mountains are high landforms", "Plains are flat areas", "Rivers, wind, and glaciers erode land", "Landforms affect human life"] },
            { no: 7, title: "Geography - Our Country India", topics: ["India's location, states, physical divisions, rivers"], concepts: ["India is a large country", "India has 28 states and 8 UTs", "Physical divisions include mountains, plains, plateaus", "Rivers support agriculture and life", "India is diverse in culture and geography"] },
            { no: 8, title: "Geography - India: Climate, Vegetation and Wildlife", topics: ["Climate, seasons, natural vegetation, wildlife"], concepts: ["India has a monsoon climate", "Seasons are summer, winter, rainy", "Vegetation varies by climate", "Wildlife is diverse", "Conservation protects biodiversity"] },
            { no: 9, title: "Civics - What is Society", topics: ["Society and community, diversity, unity in diversity"], concepts: ["Society is a group of people", "Community shares common interests", "Diversity makes society rich", "Unity in diversity is India's strength", "Cooperation builds society"] },
            { no: 10, title: "Civics - The Constitution", topics: ["Constitution of India, fundamental rights, democratic values"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Democratic values guide governance", "Constitution ensures justice and equality", "Citizens have rights and duties"] }
        ]
    },
    english6: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Honeycomb (Class 6)",
        chapters: [
            { no: 1, title: "Who I Am", topics: ["Poem reading, self-identity, vocabulary"], concepts: ["Poetry expresses emotions", "Self-identity is knowing oneself", "Vocabulary enhances expression", "Reading improves language skills", "Identity shapes personality"] },
            { no: 2, title: "The Kite", topics: ["Story reading, vocabulary, comprehension"], concepts: ["Stories entertain and educate", "Kites are a form of play", "Vocabulary aids comprehension", "Comprehension checks understanding", "Reading builds literacy"] },
            { no: 3, title: "A Tale of Two Birds", topics: ["Story, moral, comprehension"], concepts: ["Stories teach moral lessons", "Character determines behavior", "Moral lessons guide conduct", "Reading builds knowledge", "Folktales preserve culture"] },
            { no: 4, title: "The Wonder called Sleep", topics: ["Sleep and dreams, reading passage, discussion"], concepts: ["Sleep is essential for health", "Dreams occur during sleep", "Reading builds knowledge", "Discussion deepens understanding", "Health depends on rest"] },
            { no: 5, title: "The Tiny Seed", topics: ["Story, life lesson, vocabulary"], concepts: ["Stories convey life lessons", "Seeds grow into plants", "Patience leads to growth", "Vocabulary enhances expression", "Nature inspires learning"] },
            { no: 6, title: "A Different Kind of School", topics: ["Story reading, character analysis, writing"], concepts: ["Schools have different approaches", "Character analysis develops critical thinking", "Writing expresses thoughts", "Education shapes the future", "Reading builds literacy"] },
            { no: 7, title: "A Shadow", topics: ["Poem, imagery, appreciation"], concepts: ["Shadows are formed by blocking light", "Poetry uses imagery", "Appreciation develops aesthetic sense", "Reading improves language skills", "Nature inspires creativity"] },
            { no: 8, title: "A Little Princess", topics: ["Story reading, new words, comprehension"], concepts: ["Stories entertain and educate", "Vocabulary aids comprehension", "Comprehension checks understanding", "Reading builds knowledge", "Character traits matter"] }
        ],
        grammarTopics: ["Nouns", "Pronouns", "Verbs and tenses", "Adjectives", "Adverbs", "Prepositions", "Conjunctions", "Articles", "Voice", "Speech", "Punctuation"]
    },
    hindi6: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasant Bhag 1 (Class 6)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य, पठन, रचन"], concepts: ["जानपद संस्कृति का हिस्सा ह", "गद्य स संचार होता ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी, पठन, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह"] },
            { no: 3, title: "पोछतान", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] },
            { no: 4, title: "पैर", topics: ["कहानी, व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 5, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 6, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 7, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "सामान्य और विशेष", "लिंग", "वचन", "समसामयिकी"]
    },

    // ==================== CLASS 7 ====================
    math7: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 7)",
        chapters: [
            { no: 1, title: "Integers", topics: ["Positive and negative integers, addition, subtraction, multiplication, division", "Properties"], concepts: ["Integers include positive, negative, and zero", "Operations on integers follow rules", "Multiplying two negatives gives a positive", "Properties: commutative, associative, distributive", "Integers are used in real life"] },
            { no: 2, title: "Fractions and Decimals", topics: ["Operations on fractions and decimals, mixed fractions, word problems"], concepts: ["Fractions represent parts of a whole", "Decimals are another way to write fractions", "Operations follow specific rules", "Mixed fractions combine whole and fraction", "Word problems apply concepts"] },
            { no: 3, title: "Data Handling", topics: ["Arithmetic mean, range, bar graphs, probability basics"], concepts: ["Mean is the average of data", "Range is the difference between max and min", "Bar graphs compare quantities", "Probability measures likelihood", "Data analysis reveals patterns"] },
            { no: 4, title: "Simple Equations", topics: ["Forming equations, solving equations, applications"], concepts: ["Equations have an equal sign", "Solving finds the value of the variable", "Equations model real situations", "Balance method solves equations", "Algebra generalizes arithmetic"] },
            { no: 5, title: "Lines and Angles", topics: ["Types of angles, pairs of angles, parallel lines, transversal"], concepts: ["Angles are measured in degrees", "Complementary angles sum to 90°", "Supplementary angles sum to 180°", "Parallel lines never meet", "Transversal creates angle pairs"] },
            { no: 6, title: "The Triangle and its Properties", topics: ["Types of triangles, angle sum property, Pythagoras theorem, medians and altitudes"], concepts: ["Triangles have 3 sides and 3 angles", "Angle sum is always 180°", "Pythagoras theorem relates sides of right triangle", "Medians connect vertex to midpoint", "Altitudes are perpendicular to sides"] },
            { no: 7, title: "Congruence of Triangles", topics: ["Congruent figures, criteria for congruence, SSS, SAS, ASA, RHS"], concepts: ["Congruent figures are identical in shape and size", "SSS: three sides equal", "SAS: two sides and included angle equal", "ASA: two angles and included side equal", "RHS: right angle, hypotenuse, side"] },
            { no: 8, title: "Comparing Quantities", topics: ["Ratios and percentages, profit and loss, simple interest, tax"], concepts: ["Ratio compares two quantities", "Percentage means per hundred", "Profit = SP − CP", "Simple interest = P×R×T/100", "Tax is added to the price"] },
            { no: 9, title: "Rational Numbers", topics: ["Introduction to rational numbers, operations, comparison, number line"], concepts: ["Rational numbers can be written as p/q", "Operations follow fraction rules", "Comparison uses common denominators", "Number line shows rational numbers", "Rational numbers include integers and fractions"] },
            { no: 10, title: "Practical Geometry", topics: ["Constructing parallel lines, constructing triangles"], concepts: ["Geometry uses tools for construction", "Parallel lines are equidistant", "Triangles are constructed with given measurements", "Ruler and compass are used", "Accuracy is important in construction"] },
            { no: 11, title: "Perimeter and Area", topics: ["Perimeter of various shapes, area of rectangle, square, triangle, circle"], concepts: ["Perimeter is the distance around a shape", "Area is the space inside a shape", "Formulas calculate perimeter and area", "Circle area = πr²", "Units measure length and area"] },
            { no: 12, title: "Algebraic Expressions", topics: ["Terms, factors, coefficients, types of expressions, addition and subtraction"], concepts: ["Expressions combine numbers and variables", "Terms are separated by + or −", "Coefficients are numerical factors", "Like terms can be combined", "Algebra generalizes arithmetic"] },
            { no: 13, title: "Exponents and Powers", topics: ["Laws of exponents, powers of 10, standard form"], concepts: ["Exponents show repeated multiplication", "Laws: am × an = am+n", "Powers of 10 are used for large numbers", "Standard form writes very large/small numbers", "Exponents simplify calculations"] },
            { no: 14, title: "Symmetry", topics: ["Line symmetry, rotational symmetry, order of symmetry"], concepts: ["Line symmetry divides a shape into matching halves", "Rotational symmetry occurs when a shape looks the same after rotation", "Order is the number of times it matches", "Many natural objects have symmetry", "Symmetry is aesthetically pleasing"] },
            { no: 15, title: "Visualising Solid Shapes", topics: ["2D and 3D shapes, faces, edges, vertices, nets"], concepts: ["3D shapes have length, width, and height", "Faces, edges, and vertices define 3D shapes", "Nets are 2D patterns that fold into 3D", "Views show different perspectives", "Visualization helps understand shapes"] }
        ]
    },
    science7: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 7)",
        chapters: [
            { no: 1, title: "Nutrition in Plants", topics: ["Autotrophic and heterotrophic nutrition, photosynthesis, factors affecting, nutrients"], concepts: ["Plants make their own food (autotrophs)", "Photosynthesis uses sunlight, water, CO2", "Chlorophyll captures light energy", "Factors: light, water, temperature", "Plants are the base of food chains"] },
            { no: 2, title: "Nutrition in Animals", topics: ["Modes of nutrition, feeding in amoeba, digestive system in humans, digestion in ruminants"], concepts: ["Animals are heterotrophs", "Digestion breaks down food", "Human digestive system has many organs", "Ruminants have complex stomachs", "Nutrients are absorbed in the intestine"] },
            { no: 3, title: "Fibre to Fabric", topics: ["Wool and silk, rearing of sheep and silkworm, processing of fibres to fabric"], concepts: ["Wool comes from sheep", "Silk comes from silkworms", "Rearing involves caring for animals", "Processing converts fibre to fabric", "Fabric is used for clothing"] },
            { no: 4, title: "Heat", topics: ["Hot and cold, temperature, thermometer, conduction, convection, radiation"], concepts: ["Heat is a form of energy", "Temperature measures hotness", "Conduction transfers heat through solids", "Convection transfers heat through fluids", "Radiation transfers heat without a medium"] },
            { no: 5, title: "Acids, Bases and Salts", topics: ["Types of acids and bases, indicators, neutralization"], concepts: ["Acids are sour and turn litmus red", "Bases are bitter and turn litmus blue", "Indicators show acidity or basicity", "Neutralization forms salt and water", "pH scale measures acidity/basicity"] },
            { no: 6, title: "Physical and Chemical Changes", topics: ["Physical changes, chemical changes, rusting, crystallization"], concepts: ["Physical changes alter form only", "Chemical changes form new substances", "Rusting is a chemical change", "Crystallization forms pure crystals", "Changes are part of daily life"] },
            { no: 7, title: "Weather, Climate and Adaptations", topics: ["Elements of weather, climate, adaptations of animals in different climates"], concepts: ["Weather is day-to-day atmospheric condition", "Climate is long-term weather pattern", "Adaptations help survival", "Animals adapt to their climate", "Climate affects ecosystems"] },
            { no: 8, title: "Winds, Storms and Cyclones", topics: ["Wind formation, thunderstorms, cyclones, safety measures"], concepts: ["Wind is moving air", "Uneven heating causes wind", "Cyclones are violent storms", "Thunderstorms involve lightning and rain", "Safety measures protect during storms"] },
            { no: 9, title: "Soil", topics: ["Types of soil, soil profile, properties of soil"], concepts: ["Soil supports plant growth", "Types: sandy, clay, loamy", "Soil profile has horizons", "Properties affect water retention", "Soil is a vital natural resource"] },
            { no: 10, title: "Respiration in Organisms", topics: ["Types of respiration, breathing mechanism, cellular respiration, anaerobic respiration"], concepts: ["Respiration releases energy from food", "Aerobic respiration uses oxygen", "Anaerobic respiration occurs without oxygen", "Breathing exchanges gases", "Energy is used for life processes"] },
            { no: 11, title: "Transportation in Plants and Animals", topics: ["Transport in plants, circulatory system, excretion"], concepts: ["Plants transport water and food", "Xylem and phloem are transport tissues", "Blood transports substances in animals", "Heart pumps blood", "Excretion removes waste"] },
            { no: 12, title: "Reproduction in Plants", topics: ["Vegetative propagation, sexual reproduction, pollination, fertilization, seed dispersal"], concepts: ["Plants reproduce sexually and asexually", "Pollination transfers pollen", "Fertilization forms a zygote", "Seeds disperse in various ways", "Reproduction ensures species survival"] },
            { no: 13, title: "Motion and Time", topics: ["Types of motion, speed, time, distance-time graph, measurement of time"], concepts: ["Motion is change in position", "Speed = distance/time", "Distance-time graphs show motion", "Time is measured with clocks", "Uniform and non-uniform motion exist"] },
            { no: 14, title: "Electric Current and its Effects", topics: ["Heating effect, magnetic effect, electromagnets, electric circuits, fuses"], concepts: ["Current produces heat and magnetism", "Heating effect powers appliances", "Magnetic effect creates electromagnets", "Fuses protect circuits", "Circuits power devices"] },
            { no: 15, title: "Light", topics: ["Reflection, mirrors (plane, concave, convex), lenses (convex, concave), rainbow, white light"], concepts: ["Light travels in straight lines", "Reflection bounces light", "Mirrors form images", "Lenses refract light", "White light splits into colors"] },
            { no: 16, title: "Water: A Precious Resource", topics: ["Water resources, water scarcity, water conservation, rainwater harvesting"], concepts: ["Water is essential for life", "Fresh water is limited", "Scarcity affects many regions", "Conservation ensures availability", "Rainwater harvesting collects rain"] }
        ]
    },
    social7: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "Our Past II / Our Environment / Social and Political Life II (Class 7)",
        chapters: [
            { no: 1, title: "History - Tracing Changes Through a Thousand Years", topics: ["Medieval India, periodization, dynasties, cultural developments"], concepts: ["Medieval period spans 8th-18th century", "Dynasties ruled different regions", "Cultural developments enriched society", "Periodization divides history", "History studies change over time"] },
            { no: 2, title: "History - New Kings and Kingdoms", topics: ["Gupta Empire, regional kingdoms, administration, Samudragupta, Harshavardhana"], concepts: ["Gupta Empire was a golden age", "Regional kingdoms emerged after", "Administration maintained order", "Kings patronized art and learning", "Empires shaped Indian history"] },
            { no: 3, title: "History - The Delhi Sultans", topics: ["Delhi Sultanate, Slave dynasty, Khilji, Tughlaq, Sayyid, Lodi"], concepts: ["Delhi Sultanate ruled from 1206-1526", "Five dynasties ruled the Sultanate", "Administration was centralized", "Culture flourished under Sultans", "Sultanate influenced Indian politics"] },
            { no: 4, title: "History - The Mughal Empire", topics: ["Babur, Akbar, administration, religion, art and architecture"], concepts: ["Mughal Empire ruled from 1526-1857", "Akbar was a great administrator", "Religious tolerance was practiced", "Art and architecture flourished", "Mughals shaped Indian culture"] },
            { no: 5, title: "Geography - Environment", topics: ["Natural and human environment, ecosystem, biosphere"], concepts: ["Environment includes natural and human elements", "Ecosystem is a community of organisms", "Biosphere is the zone of life", "Human activity affects the environment", "Conservation protects the environment"] },
            { no: 6, title: "Geography - Inside the Earth", topics: ["Layers of the Earth, rocks, minerals, rock cycle"], concepts: ["Earth has crust, mantle, and core", "Rocks are made of minerals", "Three types of rocks exist", "Rock cycle transforms rocks", "Earth's interior is studied indirectly"] },
            { no: 7, title: "Geography - Major Landforms of the Earth", topics: ["Mountains, plateaus, plains, internal and external processes"], concepts: ["Landforms are shaped by internal and external forces", "Mountains are high landforms", "Plateaus are elevated flatlands", "Plains are low and flat", "Processes: folding, faulting, erosion"] },
            { no: 8, title: "Geography - Inside Our Earth", topics: ["Crust, mantle, core, types of rocks"], concepts: ["Crust is the outermost layer", "Mantle is beneath the crust", "Core is the innermost layer", "Rocks are classified by formation", "Minerals are building blocks of rocks"] },
            { no: 9, title: "Geography - Our Changing Earth", topics: ["Endogenic and exogenic forces, earthquakes, volcanoes"], concepts: ["Endogenic forces act inside Earth", "Exogenic forces act on the surface", "Earthquakes are sudden movements", "Volcanoes release magma", "Forces shape the landscape"] },
            { no: 10, title: "Civics - Equality in India", topics: ["Equality, government schemes, discrimination, reservation"], concepts: ["Equality is a fundamental right", "Government schemes promote equality", "Discrimination is unjust", "Reservation provides opportunities", "Social justice is a goal"] },
            { no: 11, title: "Civics - Understanding Media", topics: ["Media types, role of media, media and society, advertising"], concepts: ["Media informs and educates", "Types: print, broadcast, digital", "Media shapes public opinion", "Advertising promotes products", "Media literacy is important"] }
        ]
    },
    english7: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Honeycomb (Class 7)",
        chapters: [
            { no: 1, title: "The Tiny Teacher", topics: ["Ants, reading passage, vocabulary"], concepts: ["Ants are social insects", "Stories teach lessons through nature", "Vocabulary enhances understanding", "Reading builds knowledge", "Observation reveals details"] },
            { no: 2, title: "The Little Girl", topics: ["Story reading, character analysis, comprehension"], concepts: ["Characters drive a story", "Character analysis develops critical thinking", "Comprehension checks understanding", "Reading builds literacy", "Stories reflect real life"] },
            { no: 3, title: "A Truly Beautiful Mind", topics: ["Einstein, biography, reading passage"], concepts: ["Biographies inspire and educate", "Einstein was a great scientist", "Reading builds knowledge", "Hard work leads to success", "Science changes the world"] },
            { no: 4, title: "The Comet", topics: ["Story, science and fiction, discussion"], concepts: ["Science fiction combines science and imagination", "Comets are celestial objects", "Discussion deepens understanding", "Reading builds knowledge", "Science inspires stories"] },
            { no: 5, title: "The Bear and the Travellers", topics: ["Fable, moral, reading"], concepts: ["Fables teach moral lessons", "Moral: true friends are tested in trouble", "Reading builds literacy", "Stories convey values", "Character reveals truth"] },
            { no: 6, title: "A Game of Chance", topics: ["Story reading, new words, comprehension"], concepts: ["Stories entertain and educate", "Vocabulary aids comprehension", "Comprehension checks understanding", "Reading builds knowledge", "Luck and skill matter"] },
            { no: 7, title: "The Sunita Williams Story", topics: ["Biography, space travel, reading"], concepts: ["Biographies inspire and educate", "Sunita Williams is a space explorer", "Space travel is challenging", "Reading builds knowledge", "Women contribute to science"] },
            { no: 8, title: "The Invention of Video Telephone", topics: ["Story, technology, discussion"], concepts: ["Technology connects people", "Inventions improve life", "Discussion deepens understanding", "Reading builds knowledge", "Communication evolves"] }
        ],
        grammarTopics: ["Nouns and pronouns", "Verbs and tenses", "Adjectives and adverbs", "Prepositions", "Conjunctions", "Voice", "Speech", "Punctuation and capitalization"]
    },
    hindi7: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasant Bhag 2 (Class 7)",
        chapters: [
            { no: 1, title: "कामायनी", topics: ["पठन, समझ, रचन"], concepts: ["कामायनी महाकाव्य ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं", "काव्य स सौन्दर्यबोध विकसित होता ह"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 3, title: "पैर", topics: ["कहानी, व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 5, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 6, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] },
            { no: 7, title: "अंधापन", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन"]
    },

    // ==================== CLASS 8 ====================
    math8: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 8)",
        chapters: [
            { no: 1, title: "Rational Numbers", topics: ["Properties of rational numbers, number line, operations, finding rational numbers between two numbers"], concepts: ["Rational numbers can be written as p/q", "Properties: commutative, associative, distributive", "Number line shows rational numbers", "Operations follow fraction rules", "Infinite rational numbers exist between two numbers"] },
            { no: 2, title: "Linear Equations in One Variable", topics: ["Solving linear equations, applications, equations reducible to linear form"], concepts: ["Linear equations have degree 1", "Solving isolates the variable", "Applications model real situations", "Equations can be simplified", "Balance method solves equations"] },
            { no: 3, title: "Understanding Quadrilaterals", topics: ["Types of quadrilaterals, properties, angle sum property, special quadrilaterals"], concepts: ["Quadrilaterals have 4 sides", "Angle sum is 360°", "Types: parallelogram, rectangle, square, rhombus, trapezium", "Properties define each type", "Diagonals have special properties"] },
            { no: 4, title: "Practical Geometry", topics: ["Constructing quadrilaterals, steps of construction"], concepts: ["Geometry uses tools for construction", "Quadrilaterals are constructed with given measurements", "Steps ensure accuracy", "Ruler and compass are used", "Construction follows a sequence"] },
            { no: 5, title: "Data Handling", topics: ["Organizing data, histograms, pie charts, probability"], concepts: ["Data is organized for analysis", "Histograms show frequency distribution", "Pie charts show proportions", "Probability measures likelihood", "Data supports decision-making"] },
            { no: 6, title: "Squares and Square Roots", topics: ["Properties of squares, finding square roots, Pythagorean triples"], concepts: ["A square is a number multiplied by itself", "Square root is the inverse operation", "Perfect squares have integer roots", "Pythagorean triples satisfy a²+b²=c²", "Square roots are used in geometry"] },
            { no: 7, title: "Cubes and Cube Roots", topics: ["Properties of cubes, finding cube roots, cubes of negative numbers"], concepts: ["A cube is a number multiplied three times", "Cube root is the inverse operation", "Perfect cubes have integer roots", "Cubes of negative numbers are negative", "Cubes are used in volume calculations"] },
            { no: 8, title: "Comparing Quantities", topics: ["Ratios and percentages, profit, loss, discount, simple and compound interest, tax"], concepts: ["Ratio compares two quantities", "Percentage means per hundred", "Profit = SP − CP, Loss = CP − SP", "Compound interest earns interest on interest", "Tax is added to the price"] },
            { no: 9, title: "Algebraic Expressions and Identities", topics: ["Terms, factors, coefficients, operations on expressions, standard identities"], concepts: ["Expressions combine numbers and variables", "Terms are separated by + or −", "Standard identities simplify calculations", "Operations follow algebraic rules", "Algebra generalizes arithmetic"] },
            { no: 10, title: "Visualising Solid Shapes", topics: ["2D and 3D shapes, faces, edges, vertices, nets, viewing different parts"], concepts: ["3D shapes have length, width, and height", "Faces, edges, and vertices define 3D shapes", "Nets are 2D patterns that fold into 3D", "Views show different perspectives", "Visualization helps understand shapes"] },
            { no: 11, title: "Mensuration", topics: ["Area of trapezium, polygon, surface area and volume of cube, cuboid, cylinder"], concepts: ["Mensuration calculates area and volume", "Formulas apply to different shapes", "Surface area is the total outer area", "Volume is the space inside", "Units measure area and volume"] },
            { no: 12, title: "Exponents and Powers", topics: ["Laws of exponents, negative exponents, standard form"], concepts: ["Exponents show repeated multiplication", "Laws: am × an = am+n, am/an = am−n", "Negative exponents indicate reciprocals", "Standard form writes very large/small numbers", "Exponents simplify calculations"] },
            { no: 13, title: "Direct and Inverse Proportions", topics: ["Direct proportion, inverse proportion, word problems"], concepts: ["Direct proportion: as one increases, the other increases", "Inverse proportion: as one increases, the other decreases", "Proportions model real situations", "Word problems apply concepts", "Constant of proportionality relates variables"] },
            { no: 14, title: "Factorisation", topics: ["Factorising expressions, division of polynomials, finding errors"], concepts: ["Factorisation breaks expressions into factors", "Common factors are extracted", "Identities help factorise", "Division of polynomials uses factorisation", "Checking prevents errors"] },
            { no: 15, title: "Introduction to Graphs", topics: ["Line graphs, bar graphs, Cartesian system, plotting points"], concepts: ["Graphs represent data visually", "Cartesian system has x and y axes", "Points are plotted using coordinates", "Line graphs show trends", "Graphs support data analysis"] },
            { no: 16, title: "Playing with Numbers", topics: ["Games with numbers, divisibility rules, cryptarithms"], concepts: ["Numbers have interesting properties", "Divisibility rules simplify checks", "Cryptarithms use letters for digits", "Games make math fun", "Patterns reveal number properties"] }
        ]
    },
    science8: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 8)",
        chapters: [
            { no: 1, title: "Crop Production and Management", topics: ["Agricultural practices, crop varieties, irrigation, soil management"], concepts: ["Agriculture produces food", "Crop varieties affect yield", "Irrigation provides water", "Soil management maintains fertility", "Technology improves agriculture"] },
            { no: 2, title: "Microorganisms: Friend and Foe", topics: ["Types of microorganisms, beneficial and harmful, diseases, fermentation"], concepts: ["Microorganisms are microscopic", "Some are beneficial (yeast, bacteria)", "Some cause diseases", "Fermentation uses microorganisms", "Microorganisms are everywhere"] },
            { no: 3, title: "Synthetic Fibres and Plastics", topics: ["Types of fibres, plastics and their uses, environmental impact"], concepts: ["Synthetic fibres are man-made", "Plastics are versatile materials", "Plastics are non-biodegradable", "Environmental impact is significant", "Recycling reduces waste"] },
            { no: 4, title: "Materials: Metals and Non-Metals", topics: ["Physical and chemical properties, reactivity, uses, alloys"], concepts: ["Metals are shiny and conductive", "Non-metals are dull and insulating", "Reactivity series ranks metals", "Alloys are mixtures of metals", "Properties determine use"] },
            { no: 5, title: "Coal and Petroleum", topics: ["Formation of coal and petroleum, fossil fuels, refining, products, conservation"], concepts: ["Coal and petroleum are fossil fuels", "They formed over millions of years", "Refining separates petroleum components", "Fossil fuels are non-renewable", "Conservation is essential"] },
            { no: 6, title: "Combustion and Flame", topics: ["Combustion, types of flames, fuel efficiency, pollution"], concepts: ["Combustion is burning with oxygen", "Flames have different zones", "Fuel efficiency maximizes energy", "Combustion produces pollutants", "Clean fuels reduce pollution"] },
            { no: 7, title: "Conservation of Plants and Animals", topics: ["Deforestation, wildlife conservation, biosphere reserves, Red Data Book, endemic species"], concepts: ["Deforestation destroys habitats", "Wildlife conservation protects species", "Biosphere reserves protect ecosystems", "Red Data Book lists endangered species", "Endemic species are unique to a region"] },
            { no: 8, title: "Cell - Structure and Functions", topics: ["Plant and animal cells, cell organelles, tissues, unicellular and multicellular"], concepts: ["Cell is the basic unit of life", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions", "Tissues are groups of cells"] },
            { no: 9, title: "Reproduction in Animals", topics: ["Modes of reproduction, binary fission, budding, fertilization (internal, external), development"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Fertilization forms a zygote", "Development leads to a new organism"] },
            { no: 10, title: "Reaching the Age of Adolescence", topics: ["Puberty, hormonal changes, reproductive health, adolescent diet, addiction"], concepts: ["Adolescence is a transition period", "Puberty brings physical changes", "Hormones regulate development", "Reproductive health is important", "Healthy habits prevent addiction"] },
            { no: 11, title: "Force and Pressure", topics: ["Types of force, pressure, atmospheric pressure, applications"], concepts: ["Force causes motion or change", "Pressure is force per unit area", "Atmospheric pressure is air weight", "Pressure increases with depth", "Force and pressure have many applications"] },
            { no: 12, title: "Friction", topics: ["Types of friction, advantages and disadvantages, increasing and decreasing friction"], concepts: ["Friction opposes motion", "Types: static, sliding, rolling", "Friction has advantages and disadvantages", "Methods increase or decrease friction", "Friction is essential for movement"] },
            { no: 13, title: "Sound", topics: ["Production and propagation of sound, vibrating bodies, loudness, pitch, range of hearing, noise pollution"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Loudness depends on amplitude", "Pitch depends on frequency", "Noise pollution harms health"] },
            { no: 14, title: "Chemical Effects of Electric Current", topics: ["Conductivity of liquids, electroplating, applications"], concepts: ["Some liquids conduct electricity", "Electrolytes conduct current", "Electroplating coats metals", "Chemical effects have applications", "Current causes chemical changes"] },
            { no: 15, title: "Some Natural Phenomena", topics: ["Lightning, earthquakes, seismic waves, safety measures, earthquake-resistant structures"], concepts: ["Lightning is an electric discharge", "Earthquakes are sudden movements", "Seismographs record earthquakes", "Safety measures protect during disasters", "Earthquake-resistant structures reduce damage"] },
            { no: 16, title: "Light", topics: ["Reflection of light, laws of reflection, mirrors, images, regular and diffuse reflection"], concepts: ["Light travels in straight lines", "Laws of reflection: angle of incidence = angle of reflection", "Mirrors form images", "Regular reflection occurs on smooth surfaces", "Diffuse reflection occurs on rough surfaces"] }
        ]
    },
    social8: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "Our Past III / Resources and Development / Social and Political Life III (Class 8)",
        chapters: [
            { no: 1, title: "History - How, When and Where", topics: ["Historical periods, colonial records, sources of history, archives"], concepts: ["History is studied through sources", "Colonial records provide information", "Archives preserve documents", "Periodization divides history", "Sources are classified as primary and secondary"] },
            { no: 2, title: "History - From Trade to Territory", topics: ["East India Company, Company rule, administrative changes, Diwani"], concepts: ["East India Company started as traders", "Company gained political power", "Diwani gave revenue rights", "Administrative changes consolidated power", "Colonialism affected India"] },
            { no: 3, title: "History - Ruling the Cities", topics: ["Urban administration, municipal corporations, governance"], concepts: ["Cities need administration", "Municipal corporations manage cities", "Governance provides services", "Urbanization increased during colonial rule", "City planning is important"] },
            { no: 4, title: "History - When People Rebel", topics: ["Revolt of 1857, causes, events, consequences"], concepts: ["Revolt of 1857 was a major uprising", "Causes: political, economic, social, religious", "Events spread across India", "Consequences: end of Company rule", "The revolt shaped Indian nationalism"] },
            { no: 5, title: "Geography - Resources", topics: ["Types of resources, resource development, sustainable development"], concepts: ["Resources are useful materials", "Types: natural, human, human-made", "Resource development meets needs", "Sustainable development protects future", "Conservation ensures availability"] },
            { no: 6, title: "Geography - Agriculture", topics: ["Types of farming, major crops, agricultural development, Green Revolution"], concepts: ["Agriculture produces food", "Types: subsistence, commercial", "Major crops: rice, wheat, cotton", "Green Revolution increased production", "Technology improves agriculture"] },
            { no: 7, title: "Geography - Industries", topics: ["Types of industries, industrial location, impact of industries"], concepts: ["Industries process raw materials", "Types: primary, secondary, tertiary", "Location depends on factors", "Industries impact economy and environment", "Industrialization drives development"] },
            { no: 8, title: "Geography - Population", topics: ["Population distribution, density, growth, composition, migration"], concepts: ["Population is the number of people", "Distribution varies by region", "Density is people per unit area", "Growth depends on birth and death rates", "Migration affects population"] },
            { no: 9, title: "Civics - The Indian Constitution", topics: ["Constitution making, fundamental rights and duties, secularism, democracy"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Fundamental duties guide behavior", "Secularism treats all religions equally", "Democracy ensures people's rule"] },
            { no: 10, title: "Civics - Understanding Laws", topics: ["Making laws, law and justice, legal system, role of MLAs"], concepts: ["Laws are made by the legislature", "Laws maintain order and justice", "Legal system interprets and enforces laws", "MLAs represent people", "Rule of law applies to all"] }
        ]
    },
    english8: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Honeycomb (Class 8)",
        chapters: [
            { no: 1, title: "The Best Christmas Present in the World", topics: ["Story reading, war and peace, vocabulary"], concepts: ["Stories convey values", "War and peace are contrasting themes", "Vocabulary enhances understanding", "Compassion transcends conflict", "Reading builds knowledge"] },
            { no: 2, title: "The Tsunami", topics: ["Tsunami story, natural disaster, reading passage"], concepts: ["Tsunamis are large ocean waves", "Natural disasters cause destruction", "Stories document real events", "Reading builds knowledge", "Preparedness saves lives"] },
            { no: 3, title: "Glimpses of the Past", topics: ["History, reading passage, vocabulary"], concepts: ["History studies the past", "Reading builds knowledge", "Vocabulary enhances understanding", "The past shapes the present", "Historical awareness is important"] },
            { no: 4, title: "Bepin Choudhury's Lapse of Memory", topics: ["Story, character analysis, comprehension"], concepts: ["Stories explore human psychology", "Character analysis develops critical thinking", "Memory is a cognitive function", "Comprehension checks understanding", "Reading builds literacy"] },
            { no: 5, title: "The Summit Within", topics: ["Mountaineering, reading passage, discussion"], concepts: ["Mountaineering is a challenging sport", "The summit represents achievement", "Reading builds knowledge", "Discussion deepens understanding", "Perseverance leads to success"] },
            { no: 6, title: "This is Jody's Fawn", topics: ["Story, animal care, reading"], concepts: ["Stories convey values", "Animal care is a responsibility", "Reading builds literacy", "Compassion is a virtue", "Nature and humans are connected"] },
            { no: 7, title: "A Short Monsoon Diary", topics: ["Diary entry, monsoon, descriptive writing"], concepts: ["Diaries record personal experiences", "Monsoon is a seasonal phenomenon", "Descriptive writing creates imagery", "Reading builds knowledge", "Observation enhances writing"] },
            { no: 8, title: "The Great Stone Face", topics: ["Story, moral, reading comprehension"], concepts: ["Stories teach moral lessons", "The moral: true greatness is inner", "Reading builds literacy", "Character reveals truth", "Virtue is rewarded"] }
        ],
        grammarTopics: ["Tenses", "Modals", "Subject-verb concord", "Determiners", "Prepositions", "Conjunctions", "Reported speech", "Voice", "Punctuation"]
    },
    hindi8: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasant Bhag 3 (Class 8)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य, पठन, रचन"], concepts: ["जानपद संस्कृति का हिस्सा ह", "गध्य स संचार होता ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "कामायनी", topics: ["पठन, समझ"], concepts: ["कामायनी महाकाव्य ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "काव्य स सौन्दर्यबोध विकसित होता ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 3, title: "बालगोबिन भगत", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 4, title: "पैर", topics: ["कहानी, व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 5, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 6, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 7, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "साधन"]
    },

    // ==================== CLASS 9 ====================
    math9: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 9)",
        chapters: [
            { no: 1, title: "Number Systems", topics: ["Real numbers, rational and irrational numbers, decimal expansions, laws of exponents"], concepts: ["Real numbers include rational and irrational", "Rational numbers have terminating/repeating decimals", "Irrational numbers have non-repeating decimals", "Laws of exponents apply to real numbers", "Number line represents all real numbers"] },
            { no: 2, title: "Polynomials", topics: ["Types of polynomials, zeros of polynomials, algebraic identities, factorisation"], concepts: ["Polynomials have variables with whole number exponents", "Zeros are values that make polynomial zero", "Identities: (a+b)², (a−b)², a²−b²", "Factorisation breaks polynomials into factors", "Remainder and factor theorems apply"] },
            { no: 3, title: "Coordinate Geometry", topics: ["Cartesian plane, coordinates, plotting points"], concepts: ["Cartesian plane has x and y axes", "Coordinates (x, y) locate points", "Quadrants divide the plane", "Plotting visualizes relationships", "Origin is (0, 0)"] },
            { no: 4, title: "Linear Equations in Two Variables", topics: ["Equation of a line, graphs, solutions"], concepts: ["Linear equations have two variables", "Graph is a straight line", "Solutions are points on the line", "Infinite solutions exist", "Equation: ax + by + c = 0"] },
            { no: 5, title: "Introduction to Euclid's Geometry", topics: ["Euclid's geometry, axioms and postulates, theorems"], concepts: ["Euclid systematized geometry", "Axioms are self-evident truths", "Postulates are geometric assumptions", "Theorems are proved statements", "Geometry is logically structured"] },
            { no: 6, title: "Lines and Angles", topics: ["Types of angles, parallel lines and transversal, angle sum property"], concepts: ["Angles are measured in degrees", "Parallel lines never meet", "Transversal creates angle pairs", "Corresponding and alternate angles are equal", "Angle properties solve problems"] },
            { no: 7, title: "Triangles", topics: ["Congruence of triangles, criteria (SAS, ASA, SSS, RHS), inequalities in a triangle"], concepts: ["Congruent triangles are identical", "Criteria: SAS, ASA, SSS, RHS", "Inequalities relate sides and angles", "Triangle angle sum is 180°", "Congruence proves geometric properties"] },
            { no: 8, title: "Quadrilaterals", topics: ["Types of quadrilaterals, properties, mid-point theorem"], concepts: ["Quadrilaterals have 4 sides", "Parallelogram has opposite sides equal", "Diagonals bisect each other", "Mid-point theorem relates to triangles", "Properties define each type"] },
            { no: 9, title: "Areas of Parallelograms and Triangles", topics: ["Area formulas, figures on same base and between same parallels"], concepts: ["Area measures the space inside", "Parallelogram and triangle areas are related", "Figures on same base and between parallels have equal areas", "Formulas calculate area", "Area is used in real life"] },
            { no: 10, title: "Circles", topics: ["Parts of a circle, chords, arcs, sectors, angles in a circle, cyclic quadrilaterals"], concepts: ["A circle is a set of equidistant points", "Chords, arcs, and sectors are parts", "Angles subtended by arcs are related", "Cyclic quadrilaterals have opposite angles summing to 180°", "Circle theorems solve problems"] },
            { no: 11, title: "Constructions", topics: ["Bisecting angles, constructing triangles, perpendicular bisectors"], concepts: ["Constructions use ruler and compass", "Angle bisector divides angle equally", "Perpendicular bisector is at 90°", "Triangles are constructed with given measurements", "Accuracy is important"] },
            { no: 12, title: "Heron's Formula", topics: ["Area of triangle using Heron's formula, area of quadrilaterals"], concepts: ["Heron's formula finds area from sides", "Semi-perimeter is half the perimeter", "Formula works for any triangle", "Quadrilaterals are split into triangles", "Area is used in real life"] },
            { no: 13, title: "Surface Areas and Volumes", topics: ["Cube, cuboid, cylinder, cone, sphere, surface area and volume"], concepts: ["Surface area is the total outer area", "Volume is the space inside", "Formulas apply to 3D shapes", "Units measure area and volume", "Shapes are used in real life"] },
            { no: 14, title: "Statistics", topics: ["Data collection, frequency distribution, mean, median, mode"], concepts: ["Statistics studies data", "Frequency distribution organizes data", "Mean is the average", "Median is the middle value", "Mode is the most frequent value"] },
            { no: 15, title: "Probability", topics: ["Experimental probability, events and outcomes"], concepts: ["Probability measures likelihood", "Experimental probability uses trials", "Probability ranges from 0 to 1", "Events and outcomes are related", "Probability is used in decision-making"] }
        ]
    },
    science9: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 9)",
        chapters: [
            { no: 1, title: "Matter in Our Surroundings", topics: ["States of matter, change of state, evaporation, boiling, melting, kinetic theory"], concepts: ["Matter exists in three states", "Particles are in constant motion", "Change of state depends on temperature and pressure", "Evaporation causes cooling", "Kinetic theory explains behavior of matter"] },
            { no: 2, title: "Is Matter Around Us Pure", topics: ["Pure substances, mixtures, types of mixtures, separation techniques, solutions"], concepts: ["Pure substances have fixed composition", "Mixtures combine substances physically", "Types: homogeneous and heterogeneous", "Separation techniques isolate components", "Solutions are homogeneous mixtures"] },
            { no: 3, title: "Atoms and Molecules", topics: ["Law of conservation of mass, atomic and molecular masses, mole concept"], concepts: ["Atoms are the building blocks of matter", "Law of conservation of mass: mass is neither created nor destroyed", "Atomic mass is the mass of an atom", "Mole connects macro and micro scales", "Chemical formulas represent molecules"] },
            { no: 4, title: "Structure of the Atom", topics: ["Subatomic particles, models of atom (Thomson, Rutherford, Bohr), electronic configuration"], concepts: ["Atoms have protons, neutrons, and electrons", "Thomson proposed the plum pudding model", "Rutherford discovered the nucleus", "Bohr proposed fixed energy levels", "Electronic configuration determines properties"] },
            { no: 5, title: "The Fundamental Unit of Life", topics: ["Cell structure, plant and animal cells, cell organelles"], concepts: ["Cell is the basic unit of life", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions", "Cells combine to form tissues"] },
            { no: 6, title: "Tissues", topics: ["Plant tissues, animal tissues, types and functions"], concepts: ["Tissues are groups of similar cells", "Plant tissues: meristematic and permanent", "Animal tissues: epithelial, connective, muscular, nervous", "Tissues perform specific functions", "Tissues combine to form organs"] },
            { no: 7, title: "Diversity in Living Organisms", topics: ["Classification of organisms, five kingdom classification, plant and animal groups"], concepts: ["Classification organizes living things", "Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia", "Plants and animals are classified by features", "Diversity reflects evolution", "Classification aids study"] },
            { no: 8, title: "Motion", topics: ["Distance and displacement, speed and velocity, acceleration, equations of motion"], concepts: ["Motion is change in position", "Distance is total path, displacement is shortest", "Speed is distance/time, velocity is displacement/time", "Acceleration is change in velocity", "Equations describe motion"] },
            { no: 9, title: "Force and Laws of Motion", topics: ["Newton's laws, momentum, conservation of momentum, friction"], concepts: ["Force causes motion or change", "Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action-reaction", "Momentum is conserved in isolated systems"] },
            { no: 10, title: "Gravitation", topics: ["Universal law of gravitation, free fall, mass and weight, thrust and pressure"], concepts: ["Every mass attracts every other mass", "Gravitational force depends on mass and distance", "Free fall is motion under gravity", "Mass is constant, weight varies", "Pressure is force per unit area"] },
            { no: 11, title: "Work and Energy", topics: ["Work, energy, power, kinetic and potential energy, law of conservation of energy"], concepts: ["Work is done when force moves an object", "Energy is the capacity to do work", "Kinetic energy is energy of motion", "Potential energy is stored energy", "Energy is conserved"] },
            { no: 12, title: "Sound", topics: ["Production and propagation, reflection of sound, echo, reverberation, ultrasound"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Reflection produces echo", "Reverberation is prolonged sound", "Ultrasound has high frequency"] },
            { no: 13, title: "Why Do We Fall Ill", topics: ["Health and diseases, types of diseases, prevention and treatment"], concepts: ["Health is physical, mental, and social well-being", "Diseases are infectious or non-infectious", "Prevention is better than cure", "Vaccination prevents diseases", "Treatment cures diseases"] },
            { no: 14, title: "Natural Resources", topics: ["Air, water, soil, biogeochemical cycles, pollution"], concepts: ["Natural resources are essential for life", "Biogeochemical cycles circulate elements", "Air, water, and soil are interconnected", "Pollution harms resources", "Conservation ensures sustainability"] },
            { no: 15, title: "Improvement in Food Resources", topics: ["Crop production, animal husbandry, plant and animal breeding, food processing"], concepts: ["Food resources are improved through science", "Crop production uses better varieties", "Animal husbandry improves livestock", "Breeding enhances yield and quality", "Food processing preserves food"] }
        ]
    },
    social9: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "India and the Contemporary World II / Contemporary India II / Democratic Politics II (Class 9)",
        chapters: [
            { no: 1, title: "History - The French Revolution", topics: ["Causes of revolution, events, impact"], concepts: ["French Revolution overthrew monarchy", "Causes: social inequality, financial crisis, Enlightenment ideas", "Events: Storming of Bastille, Reign of Terror", "Impact: democracy, human rights", "Revolution inspired global change"] },
            { no: 2, title: "History - Socialism in Europe and the Russian Revolution", topics: ["Socialism, Russian Revolution, Soviet Union"], concepts: ["Socialism advocates collective ownership", "Russian Revolution overthrew the Tsar", "Bolsheviks led the revolution", "Soviet Union was a socialist state", "Revolution shaped global politics"] },
            { no: 3, title: "Geography - India: Size and Location", topics: ["India's location, neighbouring countries, states and UTs, time standard"], concepts: ["India is a large country", "India has 28 states and 8 UTs", "Neighbouring countries: Pakistan, China, etc.", "Indian Standard Time is based on 82.5°E", "Location affects climate and trade"] },
            { no: 4, title: "Geography - Physical Features of India", topics: ["Himalayas, Northern Plains, Peninsular Plateau, coasts, islands"], concepts: ["India has diverse physical features", "Himalayas are young fold mountains", "Northern Plains are fertile", "Peninsular Plateau is old and stable", "Coasts and islands have unique features"] },
            { no: 5, title: "Geography - Drainage", topics: ["River systems (Indus, Ganga, Brahmaputra), lakes, importance of rivers"], concepts: ["Rivers are vital water sources", "Indus, Ganga, and Brahmaputra are major rivers", "Rivers support agriculture and life", "Lakes store water", "Drainage systems shape the landscape"] },
            { no: 6, title: "Geography - Climate", topics: ["Climate controls, monsoon, seasons, climatic regions"], concepts: ["Climate is long-term weather pattern", "Monsoon is the dominant climate feature", "Seasons: winter, summer, rainy", "Climate controls: latitude, altitude, distance from sea", "Climate affects life and agriculture"] },
            { no: 7, title: "Civics - What is Democracy", topics: ["Democracy, features of democracy, importance, challenges"], concepts: ["Democracy is rule by the people", "Features: free elections, rule of law, fundamental rights", "Democracy ensures accountability", "Challenges: inequality, corruption", "Democracy is the best form of government"] },
            { no: 8, title: "Civics - Constitutional Design", topics: ["Constitution making, values in constitution, fundamental rights, directive principles"], concepts: ["Constitution is the supreme law", "Constitution making involved deliberation", "Values: justice, liberty, equality, fraternity", "Fundamental rights protect citizens", "Directive principles guide governance"] }
        ]
    },
    english9: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Beehive (Class 9)",
        chapters: [
            { no: 1, title: "The Fun They Had", topics: ["Story reading, future of education, vocabulary"], concepts: ["Stories explore future possibilities", "Education evolves with technology", "Vocabulary enhances understanding", "Human interaction is valuable", "Reading builds knowledge"] },
            { no: 2, title: "The Sound of Music", topics: ["Poem reading, nature and music, appreciation"], concepts: ["Poetry expresses emotions", "Nature and music inspire creativity", "Appreciation develops aesthetic sense", "Reading improves language skills", "Art enriches life"] },
            { no: 3, title: "The Little Girl", topics: ["Story, character analysis, comprehension"], concepts: ["Characters drive a story", "Character analysis develops critical thinking", "Comprehension checks understanding", "Reading builds literacy", "Stories reflect real life"] },
            { no: 4, title: "A Truly Beautiful Mind", topics: ["Einstein biography, reading passage"], concepts: ["Biographies inspire and educate", "Einstein was a great scientist", "Reading builds knowledge", "Hard work leads to success", "Science changes the world"] },
            { no: 5, title: "The Snake and the Mirror", topics: ["Story, humour, reading"], concepts: ["Stories entertain and educate", "Humour makes stories engaging", "Reading builds literacy", "Vocabulary aids comprehension", "Stories convey values"] },
            { no: 6, title: "My Childhood", topics: ["APJ Abdul Kalam, biography, reading"], concepts: ["Biographies inspire and educate", "Kalam was a great leader", "Reading builds knowledge", "Hard work leads to success", "Dreams can be achieved"] },
            { no: 7, title: "Playing with Numbers", topics: ["Story, mathematics and fun, reading"], concepts: ["Mathematics can be fun", "Stories make learning engaging", "Reading builds literacy", "Patterns exist in numbers", "Curiosity drives learning"] },
            { no: 8, title: "The Little Girl's Big Adventure", topics: ["Story reading, comprehension"], concepts: ["Stories entertain and educate", "Adventure builds character", "Reading builds literacy", "Comprehension checks understanding", "Courage overcomes fear"] }
        ],
        grammarTopics: ["Tenses", "Modals", "Subject-verb agreement", "Determiners", "Prepositions", "Conjunctions", "Reported speech", "Voice", "Punctuation"]
    },
    hindi9: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Kshitij Bhag 1 (Class 9)",
        chapters: [
            { no: 1, title: "बालपन", topics: ["कहानी, पठन, रचन"], concepts: ["बचपन ज़िंदगी का अनमोल समय ह", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 2, title: "दो बैठक", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 3, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "कहानियाँ नैतिक संदेश देती हैं"] },
            { no: 5, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] },
            { no: 6, title: "अंधापन", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] },
            { no: 7, title: "कामायनी", topics: ["पठन, समझ"], concepts: ["कामायनी महाकाव्य ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "काव्य स सौन्दर्यबोध विकसित होता ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "संधि", "समास"]
    },

    // ==================== CLASS 10 ====================
    math10: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 10)",
        chapters: [
            { no: 1, title: "Real Numbers", topics: ["Euclid's division lemma, fundamental theorem of arithmetic, irrational numbers, decimal expansions"], concepts: ["Euclid's lemma finds HCF", "Fundamental theorem: every number has unique prime factorization", "Irrational numbers cannot be expressed as p/q", "Decimal expansions are terminating or repeating for rationals", "Real numbers include all rational and irrational"] },
            { no: 2, title: "Polynomials", topics: ["Zeros of polynomials, relationship between zeros and coefficients, division algorithm"], concepts: ["Zeros are values that make polynomial zero", "Sum and product of zeros relate to coefficients", "Division algorithm: p(x) = g(x)·q(x) + r(x)", "Quadratic and cubic polynomials have 2 and 3 zeros", "Factorisation finds zeros"] },
            { no: 3, title: "Pair of Linear Equations in Two Variables", topics: ["Algebraic methods (substitution, elimination, cross-multiplication), graphical method, equations reducible to linear form"], concepts: ["Linear equations have two variables", "Solutions are points where lines meet", "Methods: substitution, elimination, cross-multiplication", "Graphical method shows intersection", "Equations can be reducible to linear form"] },
            { no: 4, title: "Quadratic Equations", topics: ["Standard form, solving by factorisation, completing the square, quadratic formula, nature of roots"], concepts: ["Quadratic equations have degree 2", "Standard form: ax² + bx + c = 0", "Methods: factorisation, completing the square, formula", "Discriminant determines nature of roots", "Roots are real or complex"] },
            { no: 5, title: "Arithmetic Progressions", topics: ["AP and its terms, n-th term, sum of first n terms"], concepts: ["AP has a constant common difference", "n-th term: aₙ = a + (n−1)d", "Sum: Sₙ = n/2[2a + (n−1)d]", "AP appears in daily life", "Formulas calculate terms and sums"] },
            { no: 6, title: "Triangles", topics: ["Similarity, criteria for similarity, Pythagoras theorem and its converse"], concepts: ["Similar triangles have same shape", "Criteria: AA, SSS, SAS", "Pythagoras: a² + b² = c² in right triangle", "Converse also holds", "Similarity proves geometric properties"] },
            { no: 7, title: "Coordinate Geometry", topics: ["Distance formula, section formula, area of triangle"], concepts: ["Distance formula finds distance between points", "Section formula divides a line segment", "Area of triangle uses coordinates", "Coordinate geometry links algebra and geometry", "Formulas solve problems"] },
            { no: 8, title: "Introduction to Trigonometry", topics: ["Trigonometric ratios, ratios of specific angles, trigonometric identities"], concepts: ["Trigonometry studies triangles", "Ratios: sin, cos, tan, cosec, sec, cot", "Specific angles: 0°, 30°, 45°, 60°, 90°", "Identities: sin²θ + cos²θ = 1", "Trigonometry has many applications"] },
            { no: 9, title: "Some Applications of Trigonometry", topics: ["Height and distance, angle of elevation and depression"], concepts: ["Trigonometry measures heights and distances", "Angle of elevation is above horizontal", "Angle of depression is below horizontal", "Real-life applications: towers, buildings", "Formulas solve problems"] },
            { no: 10, title: "Circles", topics: ["Tangent to a circle, number of tangents from a point"], concepts: ["Tangent touches circle at one point", "Tangent is perpendicular to radius", "Number of tangents from a point varies", "Circle theorems solve problems", "Circles have many properties"] },
            { no: 11, title: "Constructions", topics: ["Division of line segment, constructing tangents to a circle"], concepts: ["Constructions use ruler and compass", "Line segments are divided in ratios", "Tangents are constructed to circles", "Accuracy is important", "Constructions follow a sequence"] },
            { no: 12, title: "Areas Related to Circles", topics: ["Perimeter and area of a circle, areas of sector and segment"], concepts: ["Circle area = πr², perimeter = 2πr", "Sector is a part of a circle", "Segment is between a chord and arc", "Formulas calculate areas", "Areas are used in real life"] },
            { no: 13, title: "Surface Areas and Volumes", topics: ["Combination of solids, conversion of solids, frustum of a cone"], concepts: ["Surface area is the total outer area", "Volume is the space inside", "Solids can be combined and converted", "Frustum is a part of a cone", "Formulas calculate areas and volumes"] },
            { no: 14, title: "Statistics", topics: ["Mean, median, mode of grouped data, cumulative frequency graph (ogive)"], concepts: ["Statistics studies data", "Mean, median, mode measure central tendency", "Grouped data uses class intervals", "Ogive shows cumulative frequency", "Data analysis reveals patterns"] },
            { no: 15, title: "Probability", topics: ["Theoretical probability, complementary events"], concepts: ["Probability measures likelihood", "Theoretical probability uses equally likely outcomes", "Complementary events sum to 1", "Probability ranges from 0 to 1", "Probability is used in decision-making"] }
        ]
    },
    science10: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 10)",
        chapters: [
            { no: 1, title: "Chemical Reactions and Equations", topics: ["Types of chemical reactions, balancing equations, effects of oxidation reactions"], concepts: ["Chemical reactions form new substances", "Equations represent reactions", "Balancing conserves mass", "Types: combination, decomposition, displacement, double displacement", "Oxidation and reduction occur together"] },
            { no: 2, title: "Acids, Bases and Salts", topics: ["Chemical properties, pH scale, salts and their uses"], concepts: ["Acids are sour and turn litmus red", "Bases are bitter and turn litmus blue", "pH scale measures acidity/basicity", "Salts are formed by neutralization", "Acids, bases, and salts have many uses"] },
            { no: 3, title: "Metals and Non-metals", topics: ["Physical and chemical properties, reactivity series, extraction of metals, corrosion"], concepts: ["Metals are shiny and conductive", "Non-metals are dull and insulating", "Reactivity series ranks metals", "Extraction involves reduction", "Corrosion damages metals"] },
            { no: 4, title: "Carbon and its Compounds", topics: ["Bonding in carbon, versatile nature, chemical properties, soaps and detergents"], concepts: ["Carbon forms four covalent bonds", "Carbon compounds are diverse", "Catenation allows long chains", "Soaps and detergents clean", "Organic chemistry studies carbon"] },
            { no: 5, title: "Life Processes", topics: ["Nutrition, respiration, transportation, excretion, in plants and animals"], concepts: ["Life processes maintain life", "Nutrition provides energy", "Respiration releases energy", "Transportation moves substances", "Excretion removes waste"] },
            { no: 6, title: "Control and Coordination", topics: ["Nervous system, reflex action, hormones in animals and plants"], concepts: ["Control and coordination maintain homeostasis", "Nervous system transmits signals", "Reflex action is involuntary", "Hormones regulate functions", "Plants use hormones for growth"] },
            { no: 7, title: "How Do Organisms Reproduce", topics: ["Asexual and sexual reproduction, reproduction in plants and humans, reproductive health"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Reproductive health is important", "Contraception prevents pregnancy"] },
            { no: 8, title: "Heredity and Evolution", topics: ["Mendel's laws, sex determination, evolution and classification"], concepts: ["Heredity passes traits to offspring", "Mendel's laws explain inheritance", "Sex is determined by chromosomes", "Evolution explains diversity", "Classification organizes life"] },
            { no: 9, title: "Light - Reflection and Refraction", topics: ["Reflection by spherical mirrors, refraction, lenses, lens formula and magnification"], concepts: ["Light reflects off surfaces", "Spherical mirrors form images", "Refraction bends light", "Lenses refract light", "Formulas calculate image properties"] },
            { no: 10, title: "The Human Eye and the Colourful World", topics: ["Structure of eye, defects of vision, dispersion, scattering of light"], concepts: ["The eye forms images on the retina", "Defects: myopia, hypermetropia, presbyopia", "Dispersion splits white light", "Scattering causes sky color", "Vision is essential"] },
            { no: 11, title: "Electricity", topics: ["Ohm's law, resistance, resistivity, series and parallel circuits, heating effect"], concepts: ["Ohm's law: V = IR", "Resistance opposes current", "Series and parallel circuits differ", "Heating effect powers appliances", "Electricity has many uses"] },
            { no: 12, title: "Magnetic Effects of Electric Current", topics: ["Magnetic field, field lines, electromagnetic induction, electric motor, generator"], concepts: ["Current produces magnetic field", "Field lines show field direction", "Electromagnetic induction generates current", "Motors convert electrical to mechanical energy", "Generators convert mechanical to electrical energy"] },
            { no: 13, title: "Sources of Energy", topics: ["Conventional and non-conventional sources, environmental consequences, energy crisis"], concepts: ["Energy sources power life", "Conventional: coal, petroleum, gas", "Non-conventional: solar, wind, hydro", "Energy use has environmental impact", "Conservation is essential"] },
            { no: 14, title: "Our Environment", topics: ["Ecosystem, trophic levels, ozone depletion, waste management"], concepts: ["Ecosystem includes living and non-living", "Trophic levels show energy flow", "Ozone protects from UV radiation", "Waste management reduces pollution", "Conservation protects the environment"] },
            { no: 15, title: "Management of Natural Resources", topics: ["Conservation of resources, sustainable development, Chipko movement"], concepts: ["Natural resources are limited", "Conservation ensures sustainability", "Sustainable development meets present needs without compromising future", "Chipko movement protected forests", "Community participation is important"] }
        ]
    },
    social10: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "India and the Contemporary World II / Contemporary India II / Democratic Politics II (Class 10)",
        chapters: [
            { no: 1, title: "History - The Rise of Nationalism in Europe", topics: ["French Revolution, nationalism, unification of Germany and Italy, Greece"], concepts: ["Nationalism emerged in 19th century Europe", "French Revolution spread nationalist ideas", "Germany and Italy were unified", "Greece fought for independence", "Nationalism shaped modern Europe"] },
            { no: 2, title: "History - Nationalism in India", topics: ["Non-cooperation, Civil Disobedience, Salt March, Quit India"], concepts: ["Nationalism grew in India under British rule", "Non-cooperation movement boycotted British", "Civil Disobedience included Salt March", "Quit India demanded British exit", "Nationalism led to independence"] },
            { no: 3, title: "History - The Making of a Global World", topics: ["World economy, trade, migration, Great Depression, colonialism"], concepts: ["Globalization connects the world", "Trade and migration link economies", "Great Depression affected globally", "Colonialism exploited colonies", "Global economy is interconnected"] },
            { no: 4, title: "History - Age of Industrialisation", topics: ["Industrial Revolution, proto-industrialization, factory system, workers"], concepts: ["Industrial Revolution transformed production", "Proto-industrialization preceded factories", "Factory system centralized production", "Workers faced difficult conditions", "Industrialization changed society"] },
            { no: 5, title: "Geography - Resources and Development", topics: ["Types of resources, land use, soil types, conservation"], concepts: ["Resources are useful materials", "Land use varies by region", "Soil types affect agriculture", "Conservation ensures sustainability", "Development balances needs and conservation"] },
            { no: 6, title: "Geography - Agriculture", topics: ["Types of farming, major crops, food security, Green Revolution"], concepts: ["Agriculture produces food", "Types: subsistence, commercial", "Major crops: rice, wheat, cotton", "Food security ensures availability", "Green Revolution increased production"] },
            { no: 7, title: "Geography - Minerals and Energy Resources", topics: ["Types of minerals, energy resources, conservation, non-conventional energy"], concepts: ["Minerals are essential for industry", "Energy resources power life", "Conservation ensures sustainability", "Non-conventional energy is clean", "Resources are limited"] },
            { no: 8, title: "Geography - Life Lines of National Economy", topics: ["Transport, communication, trade, tourism"], concepts: ["Transport connects places", "Communication shares information", "Trade exchanges goods and services", "Tourism boosts economy", "Life lines support development"] },
            { no: 9, title: "Civics - Power Sharing", topics: ["Power sharing in Belgium and Sri Lanka, importance of power sharing"], concepts: ["Power sharing distributes authority", "Belgium shares power among communities", "Sri Lanka centralized power", "Power sharing prevents conflict", "Democracy requires power sharing"] },
            { no: 10, title: "Civics - Federalism", topics: ["Federalism in India, decentralisation, Panchayati Raj, women's representation"], concepts: ["Federalism divides power between levels", "India has a federal structure", "Decentralisation empowers local bodies", "Panchayati Raj governs villages", "Women's representation promotes equality"] }
        ]
    },
    english10: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "First Flight (Class 10)",
        chapters: [
            { no: 1, title: "A Letter to God", topics: ["Story reading, faith and hope, vocabulary"], concepts: ["Stories convey values", "Faith and hope sustain people", "Vocabulary enhances understanding", "Compassion is a virtue", "Reading builds knowledge"] },
            { no: 2, title: "Nelson Mandela: Long Walk to Freedom", topics: ["Biography, struggle for freedom, reading passage"], concepts: ["Biographies inspire and educate", "Mandela fought against apartheid", "Freedom is a fundamental right", "Reading builds knowledge", "Courage overcomes oppression"] },
            { no: 3, title: "Two Stories about Flying", topics: ["Stories, courage and determination, reading"], concepts: ["Stories teach lessons", "Courage and determination lead to success", "Reading builds literacy", "Vocabulary aids comprehension", "Perseverance overcomes challenges"] },
            { no: 4, title: "From the Diary of Anne Frank", topics: ["Diary, WWII, reading passage"], concepts: ["Diaries record personal experiences", "WWII was a global conflict", "Anne Frank documented her life", "Reading builds knowledge", "History teaches lessons"] },
            { no: 5, title: "The Hundred Dresses", topics: ["Story, bullying and empathy, reading"], concepts: ["Bullying harms others", "Empathy understands others' feelings", "Stories convey values", "Reading builds literacy", "Kindness matters"] },
            { no: 6, title: "Misunderstanding", topics: ["Story, communication, reading"], concepts: ["Misunderstandings arise from poor communication", "Clear communication prevents conflict", "Stories convey values", "Reading builds literacy", "Understanding is important"] },
            { no: 7, title: "Glimpses of India", topics: ["Stories about India, culture, reading"], concepts: ["India has diverse culture", "Stories document life", "Reading builds knowledge", "Culture enriches life", "Diversity is India's strength"] },
            { no: 8, title: "Mijbil the Otter", topics: ["Story, animals and humans, reading"], concepts: ["Animals and humans can bond", "Stories convey values", "Reading builds literacy", "Nature inspires", "Compassion matters"] }
        ],
        grammarTopics: ["Tenses", "Modals", "Subject-verb agreement", "Determiners", "Prepositions", "Conjunctions", "Reported speech", "Voice", "Clauses", "Punctuation"]
    },
    hindi10: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Kshitij Bhag 2 (Class 10)",
        chapters: [
            { no: 1, title: "बालपन", topics: ["कहानी, पठन, रचन"], concepts: ["बचपन ज़िंदगी का अनमोल समय ह", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 2, title: "दो बैठक", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 3, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "कहानियाँ नैतिक संदेश देती हैं"] },
            { no: 5, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] },
            { no: 6, title: "अंधापन", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "संधि", "समास", "अलंकार"]
    },

    // ==================== CLASS 11 ====================
    math11: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 11)",
        chapters: [
            { no: 1, title: "Sets", topics: ["Types of sets, operations on sets, Venn diagrams, Cartesian product"], concepts: ["A set is a collection of well-defined objects", "Types: empty, finite, infinite, singleton", "Operations: union, intersection, difference, complement", "Venn diagrams visualize set operations", "Cartesian product forms ordered pairs"] },
            { no: 2, title: "Relations and Functions", topics: ["Types of relations, functions, domain, range, algebra of functions"], concepts: ["A relation links elements of two sets", "A function assigns each input to one output", "Domain is the set of inputs", "Range is the set of outputs", "Functions can be combined algebraically"] },
            { no: 3, title: "Trigonometric Functions", topics: ["Angles, radians, trigonometric functions and identities, equations"], concepts: ["Angles are measured in degrees or radians", "Trigonometric ratios relate sides of a right triangle", "Identities: sin²x + cos²x = 1", "Trigonometric equations have multiple solutions", "Trigonometry has many applications"] },
            { no: 4, title: "Principle of Mathematical Induction", topics: ["Motivation, process of induction, applications"], concepts: ["Induction proves statements for all natural numbers", "Base case verifies the first statement", "Inductive step proves the next", "Induction is a powerful proof technique", "Applications include sums and divisibility"] },
            { no: 5, title: "Complex Numbers and Quadratic Equations", topics: ["Complex numbers, algebra, Argand plane, quadratic equations"], concepts: ["Complex numbers have real and imaginary parts", "i² = −1", "Argand plane represents complex numbers", "Quadratic equations may have complex roots", "Complex numbers extend the real number system"] },
            { no: 6, title: "Linear Inequalities", topics: ["Algebraic and graphical solutions, linear inequalities in two variables"], concepts: ["Inequalities compare expressions", "Algebraic solutions find ranges", "Graphical solutions show regions", "Linear inequalities in two variables form half-planes", "Inequalities model constraints"] },
            { no: 7, title: "Permutations and Combinations", topics: ["Fundamental principle of counting, permutations, combinations, applications"], concepts: ["Permutations arrange objects in order", "Combinations select objects without order", "Fundamental principle: multiply choices", "nPr and nCr formulas count arrangements", "Applications include probability and counting"] },
            { no: 8, title: "Binomial Theorem", topics: ["Binomial theorem for positive integral index, general and middle terms"], concepts: ["Binomial theorem expands (a+b)ⁿ", "Coefficients follow Pascal's triangle", "General term finds specific terms", "Middle term is the central term", "Applications include approximations"] },
            { no: 9, title: "Sequences and Series", topics: ["Arithmetic and geometric progressions, sum to n terms, special series"], concepts: ["Sequence is an ordered list", "AP has constant difference, GP has constant ratio", "Sum formulas calculate totals", "Special series: sum of squares, cubes", "Series appear in many contexts"] },
            { no: 10, title: "Straight Lines", topics: ["Slope, angle between lines, various forms of equations, distance"], concepts: ["Slope measures steepness", "Lines can be parallel or perpendicular", "Equations: point-slope, slope-intercept, general", "Distance formula finds distance from a point", "Lines are fundamental in geometry"] },
            { no: 11, title: "Conic Sections", topics: ["Circle, parabola, ellipse, hyperbola, standard equations"], concepts: ["Conic sections are formed by cutting a cone", "Circle: all points equidistant from center", "Parabola: set of points equidistant from focus and directrix", "Ellipse and hyperbola have two foci", "Standard equations define each conic"] },
            { no: 12, title: "Introduction to Three Dimensional Geometry", topics: ["Coordinates in space, distance formula, section formula"], concepts: ["3D space has x, y, z axes", "Coordinates locate points in space", "Distance formula extends to 3D", "Section formula divides line segments", "3D geometry models real objects"] },
            { no: 13, title: "Limits and Derivatives", topics: ["Limits of functions, derivatives, algebra of derivatives"], concepts: ["Limit is the value a function approaches", "Derivative is the rate of change", "Derivative is the slope of the tangent", "Algebra of derivatives simplifies calculation", "Calculus studies change"] },
            { no: 14, title: "Mathematical Reasoning", topics: ["Statements, logical connectives, validating statements"], concepts: ["A statement is a declarative sentence", "Connectives: and, or, if-then, if and only if", "Validating checks logical correctness", "Reasoning underpins mathematics", "Logic is essential for proofs"] },
            { no: 15, title: "Statistics", topics: ["Measures of dispersion, mean deviation, variance, standard deviation"], concepts: ["Statistics studies data", "Measures of dispersion show spread", "Mean deviation is average distance from mean", "Variance and standard deviation measure variability", "Statistics supports decision-making"] },
            { no: 16, title: "Probability", topics: ["Random experiments, events, axiomatic probability"], concepts: ["Probability measures likelihood", "Random experiments have uncertain outcomes", "Events are subsets of sample space", "Axiomatic approach defines probability", "Probability is used in many fields"] }
        ]
    },
    physics: {
        title: "Physics", icon: "🔬", board: "NCERT",
        textbook: "Physics Part I & II (Class 11)",
        chapters: [
            { no: 1, title: "Physical World", topics: ["Physics scope, excitement, physics, technology and society, fundamental forces"], concepts: ["Physics studies nature and its laws", "Physics drives technology", "Four fundamental forces: gravity, electromagnetism, strong, weak", "Physics explains the universe", "Physics connects to other sciences"] },
            { no: 2, title: "Units and Measurements", topics: ["SI units, measurement of length, mass, time, errors in measurement, significant figures"], concepts: ["Units standardize measurement", "SI is the international system", "Errors arise in measurement", "Significant figures indicate precision", "Accurate measurement is essential"] },
            { no: 3, title: "Motion in a Straight Line", topics: ["Position, path length, displacement, velocity, speed, acceleration, kinematic equations"], concepts: ["Motion is change in position", "Displacement is vector, distance is scalar", "Velocity is rate of change of position", "Acceleration is rate of change of velocity", "Kinematic equations describe motion"] },
            { no: 4, title: "Motion in a Plane", topics: ["Vectors, scalar quantities, projectile motion, uniform circular motion"], concepts: ["Vectors have magnitude and direction", "Scalars have only magnitude", "Projectile motion follows a parabolic path", "Uniform circular motion has constant speed", "Vector addition combines motions"] },
            { no: 5, title: "Laws of Motion", topics: ["Newton's laws, inertia, momentum, friction, circular motion"], concepts: ["Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action-reaction", "Momentum is conserved", "Friction opposes motion"] },
            { no: 6, title: "Work, Energy and Power", topics: ["Work-energy theorem, kinetic and potential energy, conservation of energy, power"], concepts: ["Work is done when force moves an object", "Energy is the capacity to do work", "Kinetic and potential energy interconvert", "Energy is conserved", "Power is the rate of doing work"] },
            { no: 7, title: "Systems of Particles and Rotational Motion", topics: ["Centre of mass, torque, angular momentum, moment of inertia, rotational dynamics"], concepts: ["Centre of mass is the average position", "Torque causes rotation", "Angular momentum is conserved", "Moment of inertia resists rotation", "Rotational motion parallels linear motion"] },
            { no: 8, title: "Gravitation", topics: ["Kepler's laws, universal law of gravitation, gravitational potential energy, escape speed"], concepts: ["Kepler's laws describe planetary motion", "Every mass attracts every other mass", "Gravitational potential energy depends on position", "Escape speed is the minimum to leave a planet", "Gravitation governs celestial motion"] },
            { no: 9, title: "Mechanical Properties of Solids", topics: ["Elastic behaviour, stress, strain, stress-strain curve, elastic moduli"], concepts: ["Solids deform under stress", "Stress is force per unit area", "Strain is the deformation", "Hooke's law: stress ∝ strain", "Elastic moduli measure stiffness"] },
            { no: 10, title: "Mechanical Properties of Fluids", topics: ["Pressure, streamline flow, Bernoulli's principle, viscosity, surface tension"], concepts: ["Fluids flow and take container shape", "Pressure is force per unit area", "Bernoulli's principle relates pressure and speed", "Viscosity resists flow", "Surface tension makes surfaces contract"] },
            { no: 11, title: "Thermal Properties of Matter", topics: ["Temperature, heat, thermal expansion, specific heat, calorimetry, heat transfer"], concepts: ["Temperature measures hotness", "Heat is energy transfer", "Thermal expansion changes size", "Specific heat is heat capacity per unit mass", "Heat transfers by conduction, convection, radiation"] },
            { no: 12, title: "Thermodynamics", topics: ["Thermodynamic variables, state equations, laws of thermodynamics, heat engines"], concepts: ["Thermodynamics studies heat and work", "State variables describe a system", "First law: energy is conserved", "Second law: entropy increases", "Heat engines convert heat to work"] },
            { no: 13, title: "Kinetic Theory", topics: ["Kinetic theory of gases, ideal gas equation, degrees of freedom, equipartition of energy"], concepts: ["Gases consist of moving particles", "Ideal gas: PV = nRT", "Degrees of freedom count independent motions", "Energy is equally distributed", "Kinetic theory explains gas behavior"] },
            { no: 14, title: "Oscillations", topics: ["Periodic motion, simple harmonic motion, energy in SHM, damped and forced oscillations"], concepts: ["Periodic motion repeats at intervals", "SHM is motion under restoring force", "Energy oscillates between kinetic and potential", "Damping reduces amplitude over time", "Forced oscillations occur under external force"] },
            { no: 15, title: "Waves", topics: ["Transverse and longitudinal waves, wave speed, superposition, standing waves, beats, Doppler effect"], concepts: ["Waves transfer energy without matter transfer", "Transverse waves oscillate perpendicular to motion", "Longitudinal waves oscillate parallel to motion", "Superposition combines waves", "Doppler effect changes frequency with motion"] }
        ]
    },
    chemistry: {
        title: "Chemistry", icon: "🧪", board: "NCERT",
        textbook: "Chemistry Part I & II (Class 11)",
        chapters: [
            { no: 1, title: "Some Basic Concepts of Chemistry", topics: ["Importance of chemistry, atomic and molecular masses, mole concept, stoichiometry"], concepts: ["Chemistry studies matter and its changes", "Atomic and molecular masses are relative", "Mole connects macro and micro scales", "Stoichiometry calculates amounts in reactions", "Chemistry underpins many fields"] },
            { no: 2, title: "Structure of Atom", topics: ["Subatomic particles, atomic models, quantum mechanical model, electronic configuration"], concepts: ["Atoms have protons, neutrons, and electrons", "Quantum model describes electron behavior", "Orbitals are regions of electron probability", "Electronic configuration determines properties", "Atomic structure explains the periodic table"] },
            { no: 3, title: "Classification of Elements and Periodicity", topics: ["Modern periodic law, periodic trends, electronic configuration and elements"], concepts: ["Elements are arranged by atomic number", "Periodic trends: atomic size, ionization energy, electronegativity", "Electronic configuration determines position", "Groups and periods organize elements", "Periodicity predicts properties"] },
            { no: 4, title: "Chemical Bonding and Molecular Structure", topics: ["Ionic and covalent bonds, VSEPR theory, hybridisation, molecular orbital theory"], concepts: ["Bonds hold atoms together", "Ionic bonds transfer electrons", "Covalent bonds share electrons", "VSEPR predicts molecular shape", "Hybridisation explains bonding geometry"] },
            { no: 5, title: "Thermodynamics", topics: ["Thermodynamic terms, first law, enthalpy, Hess's law, entropy, Gibbs energy"], concepts: ["Thermodynamics studies energy changes", "First law: energy is conserved", "Enthalpy is heat content", "Hess's law: total enthalpy is path-independent", "Gibbs energy predicts spontaneity"] },
            { no: 6, title: "Equilibrium", topics: ["Equilibrium in physical and chemical processes, ionic equilibrium, acids and bases, buffers"], concepts: ["Equilibrium is a dynamic balance", "Equilibrium constant quantifies balance", "Le Chatelier's principle predicts shifts", "Acids and bases ionize in water", "Buffers resist pH change"] },
            { no: 7, title: "Redox Reactions", topics: ["Oxidation and reduction, oxidation number, balancing redox reactions, electrochemical cells"], concepts: ["Oxidation is loss of electrons", "Reduction is gain of electrons", "Oxidation number tracks electron transfer", "Redox reactions power cells", "Balancing ensures conservation"] },
            { no: 8, title: "Organic Chemistry - Some Basic Principles", topics: ["IUPAC nomenclature, isomerism, mechanisms of organic reactions"], concepts: ["Organic chemistry studies carbon compounds", "IUPAC names follow rules", "Isomers have same formula, different structure", "Mechanisms show reaction steps", "Functional groups determine reactivity"] },
            { no: 9, title: "Hydrocarbons", topics: ["Alkanes, alkenes, alkynes, aromatic hydrocarbons, properties and reactions"], concepts: ["Hydrocarbons contain only carbon and hydrogen", "Alkanes are saturated, alkenes and alkynes are unsaturated", "Aromatic hydrocarbons have benzene rings", "Reactions depend on bond type", "Hydrocarbons are fuels and feedstocks"] },
            { no: 10, title: "Environmental Chemistry", topics: ["Atmospheric pollution, water pollution, green chemistry"], concepts: ["Pollution harms the environment", "Atmospheric pollution affects health and climate", "Water pollution harms ecosystems", "Green chemistry designs safer processes", "Sustainability is essential"] }
        ]
    },
    biology: {
        title: "Biology", icon: "🔬", board: "NCERT",
        textbook: "Biology (Class 11)",
        chapters: [
            { no: 1, title: "The Living World", topics: ["What is living, biodiversity, taxonomy, taxonomic categories"], concepts: ["Living things have specific characteristics", "Biodiversity is the variety of life", "Taxonomy classifies organisms", "Taxonomic categories: kingdom to species", "Classification aids study"] },
            { no: 2, title: "Biological Classification", topics: ["Five kingdom classification, Monera, Protista, Fungi, Plantae, Animalia"], concepts: ["Five kingdoms organize life", "Monera: bacteria and archaea", "Protista: single-celled eukaryotes", "Fungi: decomposers", "Plantae and Animalia: multicellular"] },
            { no: 3, title: "Plant Kingdom", topics: ["Classification of plants, algae, bryophytes, pteridophytes, gymnosperms, angiosperms"], concepts: ["Plants are classified by complexity", "Algae are simple plants", "Bryophytes are non-vascular", "Pteridophytes are vascular without seeds", "Gymnosperms and angiosperms have seeds"] },
            { no: 4, title: "Animal Kingdom", topics: ["Classification of animals, phyla, chordates and non-chordates"], concepts: ["Animals are classified by features", "Phyla group related animals", "Chordates have a notochord", "Non-chordates lack a notochord", "Classification reflects evolution"] },
            { no: 5, title: "Morphology of Flowering Plants", topics: ["Root, stem, leaf, inflorescence, flower, fruit and seed"], concepts: ["Flowering plants have specialized organs", "Root absorbs water and minerals", "Stem supports and transports", "Leaf is the site of photosynthesis", "Flower, fruit, and seed aid reproduction"] },
            { no: 6, title: "Anatomy of Flowering Plants", topics: ["Tissues, tissue systems, anatomy of root, stem, leaf"], concepts: ["Tissues are groups of similar cells", "Tissue systems: dermal, vascular, ground", "Root, stem, and leaf have specific anatomy", "Xylem and phloem transport", "Anatomy reveals function"] },
            { no: 7, title: "Structural Organisation in Animals", topics: ["Tissues, organ systems, cockroach, frog anatomy"], concepts: ["Animals have organized structures", "Tissues combine to form organs", "Organs form organ systems", "Cockroach and frog show animal anatomy", "Structure supports function"] },
            { no: 8, title: "Cell: The Unit of Life", topics: ["Cell theory, plant and animal cells, cell organelles, structures"], concepts: ["Cell is the basic unit of life", "Cell theory: all living things are made of cells", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions"] },
            { no: 9, title: "Biomolecules", topics: ["Carbohydrates, proteins, lipids, nucleic acids, enzymes"], concepts: ["Biomolecules are the building blocks of life", "Carbohydrates provide energy", "Proteins perform many functions", "Lipids store energy and form membranes", "Nucleic acids store genetic information"] },
            { no: 10, title: "Cell Cycle and Cell Division", topics: ["Cell cycle, mitosis, meiosis"], concepts: ["Cell cycle is the life of a cell", "Mitosis produces identical cells", "Meiosis produces gametes", "Cell division enables growth and reproduction", "Division is regulated"] },
            { no: 11, title: "Transport in Plants", topics: ["Diffusion, osmosis, plasmolysis, long distance transport, transpiration"], concepts: ["Plants transport water and nutrients", "Diffusion and osmosis move substances", "Transpiration pulls water up", "Xylem and phloem transport", "Transport supports growth"] },
            { no: 12, title: "Mineral Nutrition", topics: ["Essential minerals, macro and micronutrients, nitrogen metabolism"], concepts: ["Minerals are essential for plant growth", "Macronutrients are needed in large amounts", "Micronutrients are needed in small amounts", "Nitrogen is crucial for proteins", "Deficiency causes disorders"] },
            { no: 13, title: "Photosynthesis in Higher Plants", topics: ["Photosynthetic pigments, light and dark reactions, C3 and C4 pathways, photorespiration"], concepts: ["Photosynthesis converts light to chemical energy", "Pigments capture light", "Light reactions produce ATP and NADPH", "Dark reactions fix CO2", "C3 and C4 plants differ in efficiency"] },
            { no: 14, title: "Respiration in Plants", topics: ["Glycolysis, fermentation, aerobic respiration, respiratory quotient"], concepts: ["Respiration releases energy from glucose", "Glycolysis breaks down glucose", "Aerobic respiration uses oxygen", "Fermentation occurs without oxygen", "RQ indicates fuel type"] },
            { no: 15, title: "Plant Growth and Development", topics: ["Plant growth regulators, photoperiodism, vernalisation"], concepts: ["Growth is irreversible increase in size", "Plant growth regulators control growth", "Photoperiodism responds to day length", "Vernalisation induces flowering", "Growth is regulated by hormones"] },
            { no: 16, title: "Digestion and Absorption", topics: ["Digestive system, digestion of food, absorption and assimilation"], concepts: ["Digestion breaks down food", "Enzymes catalyze digestion", "Absorption takes nutrients into blood", "Assimilation uses nutrients", "Digestive system is organized"] },
            { no: 17, title: "Breathing and Exchange of Gases", topics: ["Respiratory organs, mechanism of breathing, transport of gases"], concepts: ["Breathing exchanges gases", "Lungs are the respiratory organs", "Oxygen is transported to cells", "CO2 is removed from cells", "Breathing is regulated"] },
            { no: 18, title: "Body Fluids and Circulation", topics: ["Blood, lymph, circulatory systems, cardiac cycle, ECG"], concepts: ["Blood transports substances", "Lymph is part of the immune system", "Circulatory systems move blood", "Cardiac cycle pumps blood", "ECG records heart activity"] },
            { no: 19, title: "Excretory Products and their Elimination", topics: ["Excretory products, osmoregulation, human excretory system, urine formation"], concepts: ["Excretion removes waste", "Kidneys filter blood", "Urine formation involves filtration, reabsorption, secretion", "Osmoregulation maintains water balance", "Excretion maintains homeostasis"] },
            { no: 20, title: "Locomotion and Movement", topics: ["Types of movement, muscle contraction, skeletal system, joints"], concepts: ["Locomotion moves the body", "Muscles contract to produce movement", "Skeletal system supports the body", "Joints allow movement", "Movement is coordinated"] },
            { no: 21, title: "Neural Control and Coordination", topics: ["Neuron, nervous system, reflex action, sensory reception"], concepts: ["Neurons transmit signals", "Nervous system coordinates functions", "Reflex action is involuntary", "Sensory reception detects stimuli", "Coordination maintains homeostasis"] },
            { no: 22, title: "Chemical Coordination and Integration", topics: ["Endocrine glands, hormones, mechanism of hormone action"], concepts: ["Endocrine glands secrete hormones", "Hormones regulate body functions", "Hormones act on target organs", "Feedback regulates hormone levels", "Chemical coordination maintains balance"] }
        ]
    },
    business: {
        title: "Business Studies", icon: "💼", board: "NCERT",
        textbook: "Business Studies (Class 11)",
        chapters: [
            { no: 1, title: "Nature and Purpose of Business", topics: ["Business, profession, employment, economic and non-economic activities"], concepts: ["Business produces goods and services", "Profession requires specialized knowledge", "Employment provides income", "Economic activities generate value", "Business drives the economy"] },
            { no: 2, title: "Forms of Business Organisations", topics: ["Sole proprietorship, partnership, joint stock company, co-operative societies"], concepts: ["Sole proprietorship is owned by one", "Partnership has two or more owners", "Joint stock company has shareholders", "Co-operatives are member-owned", "Forms differ in liability and control"] },
            { no: 3, title: "Private, Public and Global Enterprises", topics: ["Public sector, private sector, multinational corporations"], concepts: ["Public sector is government-owned", "Private sector is privately owned", "MNCs operate in multiple countries", "Enterprise type affects operations", "Globalization connects economies"] },
            { no: 4, title: "Business Services", topics: ["Banking, insurance, transportation, communication"], concepts: ["Services support business", "Banking manages money", "Insurance protects against risk", "Transportation moves goods", "Communication shares information"] },
            { no: 5, title: "Emerging Modes of Business", topics: ["E-business, outsourcing, B2B, B2C"], concepts: ["E-business uses technology", "Outsourcing delegates tasks", "B2B is business-to-business", "B2C is business-to-consumer", "Technology transforms business"] },
            { no: 6, title: "Social Responsibility of Business", topics: ["Business and society, environmental responsibility, consumer protection"], concepts: ["Business has social responsibilities", "Environmental responsibility protects nature", "Consumer protection ensures fair treatment", "Ethics guide business conduct", "Sustainability is important"] },
            { no: 7, title: "Formation of a Company", topics: ["Promotion, incorporation, capital subscription"], concepts: ["Promotion initiates a company", "Incorporation makes it legal", "Capital subscription raises funds", "Documents are required", "Formation follows legal procedures"] },
            { no: 8, title: "Sources of Business Finance", topics: ["Owner's funds, borrowed funds, shares, debentures, loans"], concepts: ["Finance funds business", "Owner's funds: equity", "Borrowed funds: debt", "Shares represent ownership", "Debentures are debt instruments"] },
            { no: 9, title: "Small Business and Entrepreneurship", topics: ["Small scale industries, self-employment, entrepreneurial skills"], concepts: ["Small business drives employment", "Entrepreneurship creates ventures", "Self-employment provides independence", "Entrepreneurial skills are learnable", "Small business supports economy"] },
            { no: 10, title: "Retail Business", topics: ["Types of retail, online retail, franchise"], concepts: ["Retail sells to consumers", "Types: store and online", "Online retail grows rapidly", "Franchise licenses a brand", "Retail meets consumer needs"] }
        ]
    },
    accountancy: {
        title: "Accountancy", icon: "📊", board: "NCERT",
        textbook: "Accountancy (Class 11)",
        chapters: [
            { no: 1, title: "Theory Base of Accounting", topics: ["Accounting concepts, conventions, principles"], concepts: ["Accounting records financial transactions", "Concepts guide accounting practice", "Conventions ensure consistency", "Principles standardize reporting", "Accounting provides information"] },
            { no: 2, title: "Accounting Process", topics: ["Journal, ledger, posting, trial balance"], concepts: ["Journal records transactions", "Ledger classifies transactions", "Posting transfers to ledger", "Trial balance checks accuracy", "Process ensures accuracy"] },
            { no: 3, title: "Business Documents", topics: ["Source documents, vouchers, invoices"], concepts: ["Source documents evidence transactions", "Vouchers authorize transactions", "Invoices record sales", "Documents support records", "Documentation ensures accountability"] },
            { no: 4, title: "Depreciation", topics: ["Methods of depreciation, accounting for depreciation"], concepts: ["Depreciation allocates asset cost", "Methods: straight line, diminishing balance", "Depreciation reflects wear and tear", "Accounting records depreciation", "Depreciation affects profit"] },
            { no: 5, title: "Banks and Bank Reconciliation Statement", topics: ["Bank pass book, BRS preparation"], concepts: ["Bank pass book records transactions", "BRS reconciles bank and book balances", "Differences arise from timing", "BRS ensures accuracy", "Reconciliation prevents errors"] },
            { no: 6, title: "Rectification of Errors", topics: ["Types of errors, detection and rectification"], concepts: ["Errors affect accuracy", "Types: errors of principle, omission, commission", "Detection finds errors", "Rectification corrects errors", "Accuracy is essential"] },
            { no: 7, title: "Financial Statements of Sole Proprietorship", topics: ["Trading, P&L account, balance sheet"], concepts: ["Financial statements report performance", "Trading account calculates gross profit", "P&L account calculates net profit", "Balance sheet shows financial position", "Statements inform decisions"] }
        ]
    },

    // ==================== CLASS 12 ====================
    math12: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 12)",
        chapters: [
            { no: 1, title: "Relations and Functions", topics: ["Types of relations, functions, inverse trigonometric functions"], concepts: ["Relations link elements of sets", "Functions assign one output per input", "Inverse trigonometric functions reverse trig functions", "Domain and range define functions", "Functions model relationships"] },
            { no: 2, title: "Inverse Trigonometric Functions", topics: ["Definition, range, domain, properties"], concepts: ["Inverse trig functions reverse trig functions", "Domain and range are restricted", "Properties simplify calculations", "Inverse functions are used in calculus", "Graphs are reflections"] },
            { no: 3, title: "Matrices", topics: ["Types of matrices, operations, transpose, symmetric, skew-symmetric"], concepts: ["Matrices are rectangular arrays", "Operations: addition, multiplication, scalar", "Transpose swaps rows and columns", "Symmetric and skew-symmetric have special properties", "Matrices solve systems of equations"] },
            { no: 4, title: "Determinants", topics: ["Determinant of a matrix, properties, area of triangle, adjoint, inverse"], concepts: ["Determinant is a scalar value", "Properties simplify calculation", "Area of triangle uses determinant", "Adjoint and inverse are related", "Determinants solve systems"] },
            { no: 5, title: "Continuity and Differentiability", topics: ["Continuity, differentiability, chain rule, derivatives of inverse trigonometric functions"], concepts: ["Continuity means no breaks", "Differentiability means smooth", "Chain rule differentiates composite functions", "Derivatives of inverse trig functions exist", "Calculus studies change"] },
            { no: 6, title: "Application of Derivatives", topics: ["Rate of change, increasing/decreasing functions, tangents and normals, maxima and minima"], concepts: ["Derivatives measure rate of change", "Functions increase or decrease", "Tangents and normals are lines", "Maxima and minima are extrema", "Derivatives optimize"] },
            { no: 7, title: "Integrals", topics: ["Integration as inverse of differentiation, methods of integration, definite integrals"], concepts: ["Integration is the inverse of differentiation", "Methods: substitution, by parts, partial fractions", "Definite integrals calculate area", "Indefinite integrals find antiderivatives", "Calculus studies accumulation"] },
            { no: 8, title: "Application of Integrals", topics: ["Area under curves, area between curves"], concepts: ["Integrals calculate area", "Area under a curve is a definite integral", "Area between curves uses subtraction", "Integration solves geometric problems", "Applications are widespread"] },
            { no: 9, title: "Differential Equations", topics: ["Order and degree, general and particular solutions, methods of solving"], concepts: ["Differential equations involve derivatives", "Order is the highest derivative", "Degree is the power of the highest derivative", "General solution has constants", "Particular solution satisfies conditions"] },
            { no: 10, title: "Vector Algebra", topics: ["Types of vectors, operations, dot and cross product, scalar triple product"], concepts: ["Vectors have magnitude and direction", "Operations: addition, scalar multiplication", "Dot product is a scalar", "Cross product is a vector", "Scalar triple product finds volume"] },
            { no: 11, title: "Three Dimensional Geometry", topics: ["Direction cosines, equations of line and plane, angle between lines, planes, distance"], concepts: ["Direction cosines describe direction", "Lines and planes have equations", "Angles between lines and planes are calculated", "Distance formulas find distances", "3D geometry models space"] },
            { no: 12, title: "Linear Programming", topics: ["Introduction, optimization, graphical method"], concepts: ["Linear programming optimizes", "Objective function is maximized or minimized", "Constraints limit solutions", "Graphical method finds optimal solution", "Optimization is used in decision-making"] },
            { no: 13, title: "Probability", topics: ["Conditional probability, Bayes' theorem, random variables, probability distributions, binomial distribution"], concepts: ["Conditional probability depends on an event", "Bayes' theorem updates probabilities", "Random variables assign numbers to outcomes", "Distributions describe probabilities", "Binomial distribution models repeated trials"] }
        ]
    },
    physics12: {
        title: "Physics", icon: "🔬", board: "NCERT",
        textbook: "Physics Part I & II (Class 12)",
        chapters: [
            { no: 1, title: "Electric Charges and Fields", topics: ["Electric charge, Coulomb's law, electric field, field lines, flux, Gauss's law"], concepts: ["Charge is a fundamental property", "Coulomb's law describes force between charges", "Electric field is force per unit charge", "Field lines show field direction", "Gauss's law relates flux and charge"] },
            { no: 2, title: "Electrostatic Potential and Capacitance", topics: ["Electric potential, potential difference, capacitors, energy stored"], concepts: ["Potential is work per unit charge", "Potential difference drives current", "Capacitors store charge", "Energy is stored in capacitors", "Capacitance depends on geometry"] },
            { no: 3, title: "Current Electricity", topics: ["Electric current, Ohm's law, resistance, Kirchhoff's laws, Wheatstone bridge, potentiometer"], concepts: ["Current is flow of charge", "Ohm's law: V = IR", "Resistance opposes current", "Kirchhoff's laws analyze circuits", "Wheatstone bridge measures resistance"] },
            { no: 4, title: "Moving Charges and Magnetism", topics: ["Magnetic field, Biot-Savart law, Ampere's law, force on moving charge, current loop"], concepts: ["Moving charges create magnetic fields", "Biot-Savart law calculates field", "Ampere's law relates field and current", "Force acts on moving charges in fields", "Current loops create magnetic moments"] },
            { no: 5, title: "Magnetism and Matter", topics: ["Magnetic dipole, Earth's magnetism, magnetic properties of materials"], concepts: ["Magnetic dipoles have north and south poles", "Earth has a magnetic field", "Materials respond to magnetic fields", "Diamagnetic, paramagnetic, ferromagnetic", "Magnetism has many applications"] },
            { no: 6, title: "Electromagnetic Induction", topics: ["Faraday's law, Lenz's law, self and mutual induction, eddy currents"], concepts: ["Changing magnetic field induces emf", "Faraday's law quantifies induction", "Lenz's law opposes change", "Self and mutual induction exist", "Eddy currents are induced in bulk"] },
            { no: 7, title: "Alternating Current", topics: ["AC voltage, RMS value, reactance, LCR circuit, resonance, transformers"], concepts: ["AC varies with time", "RMS value is effective value", "Reactance opposes AC", "LCR circuits resonate at a frequency", "Transformers change voltage"] },
            { no: 8, title: "Electromagnetic Waves", topics: ["Displacement current, EM spectrum"], concepts: ["Changing electric and magnetic fields propagate", "EM waves travel at the speed of light", "Displacement current completes circuits", "EM spectrum ranges from radio to gamma", "EM waves carry energy"] },
            { no: 9, title: "Ray Optics and Optical Instruments", topics: ["Reflection, refraction, total internal reflection, lenses, optical instruments"], concepts: ["Light reflects and refracts", "Total internal reflection occurs at critical angle", "Lenses form images", "Optical instruments use lenses and mirrors", "Optics enables vision and imaging"] },
            { no: 10, title: "Wave Optics", topics: ["Huygens' principle, interference, diffraction, polarisation"], concepts: ["Light behaves as a wave", "Huygens' principle explains wave propagation", "Interference combines waves", "Diffraction bends waves around obstacles", "Polarisation filters wave orientation"] },
            { no: 11, title: "Dual Nature of Radiation and Matter", topics: ["Photoelectric effect, matter waves, de Broglie wavelength"], concepts: ["Radiation has wave and particle nature", "Photoelectric effect shows particle nature", "Matter has wave nature", "de Broglie wavelength relates to momentum", "Quantum mechanics unifies wave and particle"] },
            { no: 12, title: "Atoms", topics: ["Atomic models, Rutherford model, Bohr model, line spectra, hydrogen atom"], concepts: ["Atoms have a nucleus and electrons", "Rutherford model discovered the nucleus", "Bohr model quantized energy levels", "Line spectra are characteristic of elements", "Hydrogen atom is the simplest"] },
            { no: 13, title: "Nuclei", topics: ["Composition of nucleus, size, mass, nuclear energy, fission, fusion"], concepts: ["Nucleus contains protons and neutrons", "Nuclear size is tiny", "Nuclear energy is released in fission and fusion", "Fission splits nuclei", "Fusion combines nuclei"] },
            { no: 14, title: "Semiconductor Electronics", topics: ["Energy bands, semiconductors, diodes, transistors, logic gates"], concepts: ["Semiconductors have intermediate conductivity", "Energy bands determine conductivity", "Diodes allow current in one direction", "Transistors amplify and switch", "Logic gates form digital circuits"] },
            { no: 15, title: "Communication Systems", topics: ["Elements of communication system, bandwidth, modulation"], concepts: ["Communication transmits information", "Elements: transmitter, channel, receiver", "Bandwidth is the range of frequencies", "Modulation encodes information", "Communication connects the world"] }
        ]
    },
    chemistry12: {
        title: "Chemistry", icon: "🧪", board: "NCERT",
        textbook: "Chemistry Part I & II (Class 12)",
        chapters: [
            { no: 1, title: "The Solid State", topics: ["Classification of solids, crystal lattices, packing, defects, electrical and magnetic properties"], concepts: ["Solids have fixed shape and volume", "Crystalline solids have ordered arrangement", "Crystal lattices define structure", "Packing efficiency varies", "Defects affect properties"] },
            { no: 2, title: "Solutions", topics: ["Types of solutions, concentration, colligative properties, Raoult's law"], concepts: ["Solutions are homogeneous mixtures", "Concentration expresses amount of solute", "Colligative properties depend on number of particles", "Raoult's law relates vapor pressure and composition", "Solutions are important in chemistry"] },
            { no: 3, title: "Electrochemistry", topics: ["Electrochemical cells, Nernst equation, conductance, batteries, corrosion"], concepts: ["Electrochemical cells convert chemical to electrical energy", "Nernst equation relates potential and concentration", "Conductance measures ability to conduct", "Batteries store energy", "Corrosion degrades metals"] },
            { no: 4, title: "Chemical Kinetics", topics: ["Rate of reaction, order, molecularity, integrated rate equations, collision theory"], concepts: ["Rate is change in concentration per time", "Order is the sum of exponents", "Molecularity is the number of reacting species", "Integrated equations relate concentration and time", "Collision theory explains reaction rates"] },
            { no: 5, title: "Surface Chemistry", topics: ["Adsorption, catalysis, colloids, emulsions"], concepts: ["Adsorption accumulates substances on surfaces", "Catalysis speeds up reactions", "Colloids have intermediate particle size", "Emulsions are liquid-liquid colloids", "Surface chemistry has applications"] },
            { no: 6, title: "General Principles and Processes of Isolation of Elements", topics: ["Occurrence of metals, concentration, extraction, refining, thermodynamic and electrochemical principles"], concepts: ["Metals occur in ores", "Concentration removes impurities", "Extraction reduces ores", "Refining purifies metals", "Thermodynamics and electrochemistry guide extraction"] },
            { no: 7, title: "The p-Block Elements", topics: ["Group 15, 16, 17, 18 elements, properties and compounds"], concepts: ["p-block elements have valence electrons in p orbitals", "Group 15: nitrogen family", "Group 16: oxygen family", "Group 17: halogens", "Group 18: noble gases"] },
            { no: 8, title: "The d- and f-Block Elements", topics: ["Transition elements, lanthanoids, actinoids, properties and compounds"], concepts: ["d-block elements are transition metals", "f-block elements are inner transition metals", "Transition metals have variable oxidation states", "Lanthanoids and actinoids have f electrons", "Properties vary across blocks"] },
            { no: 9, title: "Coordination Compounds", topics: ["Werner's theory, nomenclature, isomerism, bonding in coordination compounds"], concepts: ["Coordination compounds have a central metal and ligands", "Werner's theory explains bonding", "Nomenclature follows IUPAC rules", "Isomerism occurs in coordination compounds", "Bonding involves d orbitals"] },
            { no: 10, title: "Haloalkanes and Haloarenes", topics: ["Preparation, properties, mechanisms, environmental effects"], concepts: ["Haloalkanes have halogen on aliphatic carbon", "Haloarenes have halogen on aromatic ring", "Preparation involves substitution", "Mechanisms: SN1 and SN2", "Environmental effects include ozone depletion"] },
            { no: 11, title: "Alcohols, Phenols and Ethers", topics: ["Preparation, properties, uses"], concepts: ["Alcohols have −OH group", "Phenols have −OH on aromatic ring", "Ethers have −O− between carbons", "Preparation involves various methods", "Properties depend on functional group"] },
            { no: 12, title: "Aldehydes, Ketones and Carboxylic Acids", topics: ["Preparation, properties, mechanisms"], concepts: ["Aldehydes have −CHO group", "Ketones have C=O between carbons", "Carboxylic acids have −COOH group", "Preparation involves oxidation", "Properties depend on functional group"] },
            { no: 13, title: "Amines", topics: ["Classification, preparation, properties"], concepts: ["Amines have −NH2, −NHR, or −NR2 groups", "Classification: primary, secondary, tertiary", "Preparation involves substitution", "Properties depend on structure", "Amines are basic"] },
            { no: 14, title: "Biomolecules", topics: ["Carbohydrates, proteins, vitamins, nucleic acids"], concepts: ["Biomolecules are essential for life", "Carbohydrates provide energy", "Proteins perform many functions", "Vitamins regulate metabolism", "Nucleic acids store genetic information"] },
            { no: 15, title: "Polymers", topics: ["Classification, polymerisation, important polymers"], concepts: ["Polymers are large molecules", "Classification: natural and synthetic", "Polymerisation builds polymers", "Important polymers: nylon, polyester, rubber", "Polymers have many applications"] },
            { no: 16, title: "Chemistry in Everyday Life", topics: ["Drugs, medicines, food additives, cleaning agents"], concepts: ["Chemistry improves life", "Drugs treat diseases", "Food additives preserve and enhance food", "Cleaning agents remove dirt", "Chemistry is everywhere"] }
        ]
    },
    biology12: {
        title: "Biology", icon: "🔬", board: "NCERT",
        textbook: "Biology (Class 12)",
        chapters: [
            { no: 1, title: "Reproduction in Organisms", topics: ["Asexual and sexual reproduction, life span, reproduction phases"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Life span varies among organisms", "Reproduction phases: juvenile, reproductive, senescent"] },
            { no: 2, title: "Sexual Reproduction in Flowering Plants", topics: ["Flower structure, pollination, double fertilisation, seed and fruit development"], concepts: ["Flowers are reproductive organs", "Pollination transfers pollen", "Double fertilisation is unique to angiosperms", "Seeds and fruits develop after fertilisation", "Reproduction ensures propagation"] },
            { no: 3, title: "Human Reproduction", topics: ["Male and female reproductive systems, gametogenesis, menstrual cycle, fertilisation"], concepts: ["Reproductive systems produce gametes", "Gametogenesis forms sperm and eggs", "Menstrual cycle regulates reproduction", "Fertilisation forms a zygote", "Reproduction is regulated by hormones"] },
            { no: 4, title: "Reproductive Health", topics: ["Reproductive health problems, STDs, contraception, MTP, infertility"], concepts: ["Reproductive health is important", "STDs are transmitted sexually", "Contraception prevents pregnancy", "MTP is medical termination of pregnancy", "Infertility can be treated"] },
            { no: 5, title: "Principles of Inheritance and Variation", topics: ["Mendel's laws, deviations, sex determination, genetic disorders"], concepts: ["Mendel's laws explain inheritance", "Deviations: incomplete dominance, codominance", "Sex is determined by chromosomes", "Genetic disorders are inherited", "Variation drives evolution"] },
            { no: 6, title: "Molecular Basis of Inheritance", topics: ["DNA structure, replication, transcription, translation, genetic code"], concepts: ["DNA stores genetic information", "Replication copies DNA", "Transcription makes RNA", "Translation makes proteins", "Genetic code is universal"] },
            { no: 7, title: "Evolution", topics: ["Origin of life, evidence of evolution, mechanism of evolution, human evolution"], concepts: ["Evolution explains diversity", "Evidence: fossils, comparative anatomy, molecular", "Mechanism: natural selection, genetic drift", "Human evolution traces ancestry", "Evolution is ongoing"] },
            { no: 8, title: "Human Health and Disease", topics: ["Common diseases, immunity, AIDS, cancer, drugs and alcohol abuse"], concepts: ["Health is physical, mental, and social well-being", "Diseases are infectious or non-infectious", "Immunity defends against pathogens", "AIDS is caused by HIV", "Drugs and alcohol harm health"] },
            { no: 9, title: "Strategies for Enhancement in Food Production", topics: ["Animal husbandry, plant breeding, single cell protein"], concepts: ["Food production is enhanced by science", "Animal husbandry improves livestock", "Plant breeding enhances crops", "Single cell protein is a protein source", "Technology improves production"] },
            { no: 10, title: "Microbes in Human Welfare", topics: ["Microbes in household, industrial products, wastewater treatment, biogas"], concepts: ["Microbes are useful in many ways", "Household: curd, cheese, bread", "Industrial: antibiotics, enzymes", "Wastewater treatment uses microbes", "Biogas is produced by microbes"] },
            { no: 11, title: "Biotechnology: Principles and Processes", topics: ["Genetic engineering, restriction enzymes, cloning"], concepts: ["Biotechnology uses living systems", "Genetic engineering modifies DNA", "Restriction enzymes cut DNA", "Cloning produces identical copies", "Biotechnology has applications"] },
            { no: 12, title: "Biotechnology and its Applications", topics: ["Biotech in agriculture, medicine, ethics"], concepts: ["Biotechnology improves agriculture and medicine", "Bt crops are pest-resistant", "Insulin is produced by biotechnology", "Ethics guide biotechnology", "Applications are widespread"] },
            { no: 13, title: "Organisms and Populations", topics: ["Organism and environment, populations, interactions"], concepts: ["Organisms interact with environment", "Populations are groups of same species", "Interactions: competition, predation, symbiosis", "Adaptation helps survival", "Populations grow and decline"] },
            { no: 14, title: "Ecosystem", topics: ["Structure and function, productivity, decomposition, energy flow, ecological pyramids"], concepts: ["Ecosystems have structure and function", "Productivity is the rate of energy capture", "Decomposition recycles nutrients", "Energy flows through trophic levels", "Ecological pyramids show structure"] },
            { no: 15, title: "Biodiversity and Conservation", topics: ["Levels of biodiversity, importance, loss, conservation strategies"], concepts: ["Biodiversity is the variety of life", "Levels: genetic, species, ecosystem", "Biodiversity is important for ecosystem services", "Loss is due to human activity", "Conservation protects biodiversity"] }
        ]
    },
    business12: {
        title: "Business Studies", icon: "💼", board: "NCERT",
        textbook: "Business Studies (Class 12)",
        chapters: [
            { no: 1, title: "Nature and Significance of Management", topics: ["Management, functions, levels, skills"], concepts: ["Management coordinates activities", "Functions: planning, organizing, staffing, directing, controlling", "Levels: top, middle, lower", "Skills: technical, human, conceptual", "Management achieves goals"] },
            { no: 2, title: "Principles of Management", topics: ["Taylor's scientific management, Fayol's principles"], concepts: ["Principles guide management", "Taylor: scientific methods improve efficiency", "Fayol: 14 principles of management", "Principles are flexible", "Management is both art and science"] },
            { no: 3, title: "Business Environment", topics: ["Dimensions of business environment, importance"], concepts: ["Business environment affects operations", "Dimensions: economic, social, political, legal, technological", "Environment is dynamic", "Understanding environment aids decisions", "Adaptation is essential"] },
            { no: 4, title: "Planning", topics: ["Types of plans, planning steps, limitations"], concepts: ["Planning sets objectives and methods", "Types: strategic, tactical, operational", "Steps: define objectives, develop premises, select alternatives", "Planning has limitations", "Planning guides action"] },
            { no: 5, title: "Organising", topics: ["Organisation structure, departmentation, delegation"], concepts: ["Organising arranges resources", "Structure defines relationships", "Departmentation groups activities", "Delegation assigns authority", "Organising enables efficiency"] },
            { no: 6, title: "Staffing", topics: ["Human resource management, recruitment, selection, training"], concepts: ["Staffing provides personnel", "Recruitment attracts candidates", "Selection chooses the best", "Training develops skills", "HRM manages people"] },
            { no: 7, title: "Directing", topics: ["Motivation, leadership, communication"], concepts: ["Directing guides employees", "Motivation inspires action", "Leadership influences others", "Communication shares information", "Directing achieves goals"] },
            { no: 8, title: "Controlling", topics: ["Steps in controlling, techniques"], concepts: ["Controlling ensures goals are met", "Steps: set standards, measure performance, correct deviations", "Techniques: budgetary, ratio, audit", "Controlling improves performance", "Control is essential"] },
            { no: 9, title: "Financial Management", topics: ["Financial decisions, capital budgeting, working capital"], concepts: ["Financial management manages money", "Decisions: investment, financing, dividend", "Capital budgeting evaluates long-term investments", "Working capital manages short-term", "Finance supports operations"] },
            { no: 10, title: "Financial Markets", topics: ["Money market, capital market, stock exchange, SEBI"], concepts: ["Financial markets connect savers and investors", "Money market: short-term", "Capital market: long-term", "Stock exchange trades securities", "SEBI regulates markets"] },
            { no: 11, title: "Marketing Management", topics: ["Marketing mix, product, pricing, distribution, promotion"], concepts: ["Marketing satisfies customer needs", "Marketing mix: product, price, place, promotion", "Product meets needs", "Pricing determines value", "Promotion communicates"] },
            { no: 12, title: "Consumer Protection", topics: ["Consumer rights, REDRESSAL machinery, consumer awareness"], concepts: ["Consumers need protection", "Rights: safety, information, choice, redressal", "REDRESSAL machinery resolves disputes", "Awareness empowers consumers", "Protection ensures fairness"] }
        ]
    },
    accountancy12: {
        title: "Accountancy", icon: "📊", board: "NCERT",
        textbook: "Accountancy (Class 12)",
        chapters: [
            { no: 1, title: "Accounting for Partnership Firms - Fundamentals", topics: ["Partnership deed, profit sharing ratio, guarantees"], concepts: ["Partnership firms have multiple owners", "Partnership deed defines terms", "Profit is shared according to ratio", "Guarantees protect partners", "Accounting follows partnership rules"] },
            { no: 2, title: "Reconstitution of Partnership - Admission of Partner", topics: ["Goodwill, profit sharing ratio change, accounts"], concepts: ["Admission changes the partnership", "Goodwill represents reputation", "Profit sharing ratio changes", "Accounts are adjusted", "Reconstitution follows legal procedures"] },
            { no: 3, title: "Reconstitution of Partnership - Retirement/Death", topics: ["Settlement of account, gaining ratio"], concepts: ["Retirement or death reconstitutes the firm", "Settlement pays the outgoing partner", "Gaining ratio determines share", "Accounts are adjusted", "Reconstitution follows legal procedures"] },
            { no: 4, title: "Dissolution of Partnership Firm", topics: ["Realisation account, settlement of accounts"], concepts: ["Dissolution ends the firm", "Realisation account sells assets", "Settlement pays liabilities", "Accounts are closed", "Dissolution follows legal procedures"] },
            { no: 5, title: "Accounting for Share Capital", topics: ["Shares, issue, allotment, calls, forfeiture"], concepts: ["Shares represent ownership", "Issue offers shares to public", "Allotment allocates shares", "Calls demand payment", "Forfeiture cancels unpaid shares"] },
            { no: 6, title: "Issue and Redemption of Debentures", topics: ["Debentures, issue, redemption"], concepts: ["Debentures are debt instruments", "Issue offers debentures to public", "Redemption repays debentures", "Interest is paid periodically", "Debentures are secured"] },
            { no: 7, title: "Financial Statements of a Company", topics: ["Balance sheet, profit and loss account, notes"], concepts: ["Financial statements report performance", "Balance sheet shows financial position", "P&L account shows profit or loss", "Notes provide details", "Statements inform decisions"] },
            { no: 8, title: "Analysis of Financial Statements", topics: ["Ratio analysis, trend analysis"], concepts: ["Analysis interprets financial statements", "Ratio analysis compares relationships", "Trend analysis shows changes over time", "Analysis aids decision-making", "Interpretation reveals performance"] },
            { no: 9, title: "Cash Flow Statement", topics: ["Operating, investing, financing activities"], concepts: ["Cash flow tracks cash movements", "Operating activities are core business", "Investing activities involve assets", "Financing activities involve capital", "Cash flow assesses liquidity"] },
            { no: 10, title: "Accounting for Not-for-Profit Organisations", topics: ["Receipts and payments, income and expenditure account"], concepts: ["Not-for-profit organisations serve a cause", "Receipts and payments record cash", "Income and expenditure account shows surplus/deficit", "Balance sheet shows financial position", "Accounting follows specific rules"] }
        ]
    },
    geography: {
        title: "Geography", icon: "🌍", board: "NCERT",
        textbook: "Fundamentals of Physical Geography / India Physical Environment (Class 11)",
        chapters: [
            { no: 1, title: "Geography as a Discipline", topics: ["Scope of geography, branches"], concepts: ["Geography studies the Earth and its features", "Physical geography studies natural features", "Human geography studies human activities", "Geography integrates physical and human", "Geography has many branches"] },
            { no: 2, title: "Origin and Evolution of the Earth", topics: ["Big Bang theory, formation of earth"], concepts: ["The universe began with the Big Bang", "Earth formed from solar nebula", "Earth evolved over billions of years", "Geological processes shaped Earth", "Earth's history is recorded in rocks"] },
            { no: 3, title: "Interior of the Earth", topics: ["Earthquakes, volcanic activity, earth's layers"], concepts: ["Earth has crust, mantle, and core", "Earthquakes release energy", "Volcanic activity releases magma", "Layers are identified by seismic waves", "Interior is studied indirectly"] },
            { no: 4, title: "Minerals and Rocks", topics: ["Types of minerals, rocks, rock cycle"], concepts: ["Minerals are naturally occurring solids", "Rocks are aggregates of minerals", "Three types: igneous, sedimentary, metamorphic", "Rock cycle transforms rocks", "Minerals and rocks are resources"] },
            { no: 5, title: "Minerals and Human Life", topics: ["Distribution, uses, conservation"], concepts: ["Minerals are essential for industry", "Distribution varies by region", "Uses: construction, technology, agriculture", "Conservation ensures sustainability", "Minerals are non-renewable"] },
            { no: 6, title: "Geomorphological Processes", topics: ["Endogenic and exogenic forces, weathering, erosion"], concepts: ["Endogenic forces act inside Earth", "Exogenic forces act on the surface", "Weathering breaks down rocks", "Erosion transports material", "Processes shape the landscape"] },
            { no: 7, title: "Landforms and their Evolution", topics: ["River, wind, glacier landforms"], concepts: ["Landforms are shaped by agents", "Rivers create valleys and deltas", "Wind creates dunes and loess", "Glaciers create U-shaped valleys", "Landforms evolve over time"] },
            { no: 8, title: "Atmospheric Circulation", topics: ["Structure of atmosphere, temperature, pressure, winds"], concepts: ["Atmosphere has layers", "Temperature varies with altitude", "Pressure differences drive winds", "Circulation distributes heat", "Atmosphere protects Earth"] },
            { no: 9, title: "Water in the Atmosphere", topics: ["Humidity, clouds, precipitation"], concepts: ["Water exists in the atmosphere", "Humidity is water vapor content", "Clouds form by condensation", "Precipitation returns water to Earth", "Water cycle circulates water"] },
            { no: 10, title: "World Climate and Climate Change", topics: ["Climate classification, climate change"], concepts: ["Climate is long-term weather pattern", "Climate classification groups regions", "Climate change is occurring", "Human activity affects climate", "Mitigation and adaptation are needed"] },
            { no: 11, title: "Natural Vegetation and Soils", topics: ["Types of vegetation, soil types"], concepts: ["Vegetation varies by climate", "Types: tropical, temperate, tundra", "Soil types: alluvial, black, red, laterite", "Vegetation and soil are interconnected", "Conservation is essential"] },
            { no: 12, title: "Natural Hazards and Disasters", topics: ["Types of hazards, disaster management"], concepts: ["Hazards are potential threats", "Disasters cause damage", "Types: earthquakes, floods, droughts, cyclones", "Disaster management reduces impact", "Preparedness saves lives"] }
        ]
    },

    // ===================== OLYMPIAD SYLLABUS (CLASSES 1-12) =====================
    imoClass1: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Spatial Understanding", "Grouping of Figures", "Analogy", "Ranking Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (2-digit numbers)", "Addition", "Subtraction", "Lengths", "Weights and Comparisons", "Time"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (2-digit numbers)", "Addition", "Subtraction", "Lengths", "Weights and Comparisons", "Time"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Number Patterns", "Sequences and Series", "Ratio and Proportion", "Percentage Calculations", "Average and Weighted Average", "Speed-Distance-Time"], concepts: ["Advanced number patterns build algebraic thinking", "Sequences follow predictable rules", "Ratio and proportion solve real problems", "Percentages apply to daily life", "Averages summarize data", "Speed-distance-time relates motion"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Number Patterns", "Sequences and Series", "Ratio and Proportion", "Percentage Calculations", "Average and Weighted Average", "Speed-Distance-Time"], concepts: ["Advanced number patterns build algebraic thinking", "Sequences follow predictable rules", "Ratio and proportion solve real problems", "Percentages apply to daily life", "Averages summarize data", "Speed-distance-time relates motion"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Number Patterns", "Sequences and Series", "Ratio and Proportion", "Percentage Calculations", "Average and Weighted Average", "Speed-Distance-Time"], concepts: ["Advanced number patterns build algebraic thinking", "Sequences follow predictable rules", "Ratio and proportion solve real problems", "Percentages apply to daily life", "Averages summarize data", "Speed-distance-time relates motion"] }
        ]
    },
    imoClass2: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Analogy", "Ranking Test", "Grouping of Figures", "Embedded Figures"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (3-digit numbers)", "Computation Operations", "Length", "Weight", "Capacity", "Time"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (3-digit numbers)", "Computation Operations", "Length", "Weight", "Capacity", "Time"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Number Patterns", "Sequences and Series", "Ratio and Proportion", "Percentage Calculations", "Average and Weighted Average", "Speed-Distance-Time"], concepts: ["Advanced number patterns build algebraic thinking", "Sequences follow predictable rules", "Ratio and proportion solve real problems", "Percentages apply to daily life", "Averages summarize data", "Speed-distance-time relates motion"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Number Patterns", "Sequences and Series", "Ratio and Proportion", "Percentage Calculations", "Average and Weighted Average", "Speed-Distance-Time"], concepts: ["Advanced number patterns build algebraic thinking", "Sequences follow predictable rules", "Ratio and proportion solve real problems", "Percentages apply to daily life", "Averages summarize data", "Speed-distance-time relates motion"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Number Patterns", "Sequences and Series", "Ratio and Proportion", "Percentage Calculations", "Average and Weighted Average", "Speed-Distance-Time"], concepts: ["Advanced number patterns build algebraic thinking", "Sequences follow predictable rules", "Ratio and proportion solve real problems", "Percentages apply to daily life", "Averages summarize data", "Speed-distance-time relates motion"] }
        ]
    },
    imoClass3: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy and Classification", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Grouping of Figures and Figure Matrix", "Mirror Images", "Geometrical Shapes"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] }
        ]
    },
    imoClass4: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes and Solids", "Embedded Figures", "Direction Sense Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (more than 4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (more than 4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] }
        ]
    },
    imoClass5: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy", "Classification", "Geometrical Shapes", "Mirror and Water Images", "Direction Sense Test", "Ranking Test", "Alphabet Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (7 and 8 digit numbers)", "Computation Operations", "Fractions and Decimals", "Measurement of Length, Weight, Capacity, Time, Temperature and Money", "Conversions", "Angles"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (7 and 8 digit numbers)", "Computation Operations", "Fractions and Decimals", "Measurement of Length, Weight, Capacity, Time, Temperature and Money", "Conversions", "Angles"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Number Theory Basics", "Divisibility Rules", "LCM and HCF", "Prime Factorization", "Remainder Theorem", "Number Puzzles"], concepts: ["Number theory reveals properties of integers", "Divisibility rules speed calculations", "LCM and HCF solve grouping problems", "Prime factorization breaks down numbers", "Remainder theorem predicts outcomes", "Puzzles develop logical thinking"] }
        ]
    },
    imoClass6: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Patterns in Mathematics", "Lines and Angles", "Number Play", "Data Handling and Presentation", "Prime Time", "Perimeter and Area", "Fractions", "Playing with Constructions"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Patterns in Mathematics", "Lines and Angles", "Number Play", "Data Handling and Presentation", "Prime Time", "Perimeter and Area", "Fractions", "Playing with Constructions"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] }
        ]
    },
    imoClass7: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Large Numbers Around Us", "Arithmetic Expressions", "Expressions using Letter-Numbers", "Lines and Angles", "Number Play", "Triangular Numbers", "Congruence of Triangles", "Fractions"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Large Numbers Around Us", "Arithmetic Expressions", "Expressions using Letter-Numbers", "Lines and Angles", "Number Play", "Triangular Numbers", "Congruence of Triangles", "Fractions"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] }
        ]
    },
    imoClass8: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["A Square and A Cube", "Exponents and Powers", "A Story of Numbers", "Quadrilaterals", "Number Play", "We Distribute, Yet Things Multiply", "Proportional Reasoning", "Fractions in Disguise"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["A Square and A Cube", "Exponents and Powers", "A Story of Numbers", "Quadrilaterals", "Number Play", "We Distribute, Yet Things Multiply", "Proportional Reasoning", "Fractions in Disguise"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Permutations and Combinations", "Probability Basics", "Algebraic Expressions", "Linear Equations", "Geometry Proofs", "Mensuration"], concepts: ["Permutations count arrangements", "Combinations count selections", "Probability measures likelihood", "Algebraic expressions generalize", "Geometry proofs build rigor", "Mensuration measures shapes"] }
        ]
    },
    imoClass9: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Number Systems", "Polynomials", "Algebraic Identities", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid's Geometry", "Lines and Angles", "Sequences and Progressions"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Number Systems", "Polynomials", "Algebraic Identities", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid's Geometry", "Lines and Angles", "Sequences and Progressions"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Quadratic Equations", "Coordinate Geometry", "Trigonometry", "Geometry Theorems", "Mensuration", "Polynomials"], concepts: ["Quadratics model parabolic motion", "Coordinate geometry links algebra and geometry", "Trigonometry solves triangles", "Theorems establish truth", "Mensuration computes area and volume", "Polynomials generalize expressions"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Quadratic Equations", "Coordinate Geometry", "Trigonometry", "Geometry Theorems", "Mensuration", "Polynomials"], concepts: ["Quadratics model parabolic motion", "Coordinate geometry links algebra and geometry", "Trigonometry solves triangles", "Theorems establish truth", "Mensuration computes area and volume", "Polynomials generalize expressions"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Quadratic Equations", "Coordinate Geometry", "Trigonometry", "Geometry Theorems", "Mensuration", "Polynomials"], concepts: ["Quadratics model parabolic motion", "Coordinate geometry links algebra and geometry", "Trigonometry solves triangles", "Theorems establish truth", "Mensuration computes area and volume", "Polynomials generalize expressions"] }
        ]
    },
    imoClass10: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Introduction to Trigonometry"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Introduction to Trigonometry"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Quadratic Equations", "Coordinate Geometry", "Trigonometry", "Geometry Theorems", "Mensuration", "Polynomials"], concepts: ["Quadratics model parabolic motion", "Coordinate geometry links algebra and geometry", "Trigonometry solves triangles", "Theorems establish truth", "Mensuration computes area and volume", "Polynomials generalize expressions"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Quadratic Equations", "Coordinate Geometry", "Trigonometry", "Geometry Theorems", "Mensuration", "Polynomials"], concepts: ["Quadratics model parabolic motion", "Coordinate geometry links algebra and geometry", "Trigonometry solves triangles", "Theorems establish truth", "Mensuration computes area and volume", "Polynomials generalize expressions"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Quadratic Equations", "Coordinate Geometry", "Trigonometry", "Geometry Theorems", "Mensuration", "Polynomials"], concepts: ["Quadratics model parabolic motion", "Coordinate geometry links algebra and geometry", "Trigonometry solves triangles", "Theorems establish truth", "Mensuration computes area and volume", "Polynomials generalize expressions"] }
        ]
    },
    imoClass11: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 11)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Sets", "Relations and Functions", "Logarithms", "Complex Numbers", "Linear Inequalities", "Sequences and Series", "Trigonometry", "Straight Lines"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Sets", "Relations and Functions", "Logarithms", "Complex Numbers", "Linear Inequalities", "Sequences and Series", "Trigonometry", "Straight Lines"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Set Theory Advanced", "Functions and Graphs", "Complex Numbers", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"], concepts: ["Sets organize mathematical objects", "Functions map inputs to outputs", "Complex numbers extend reals", "Permutations count arrangements", "Binomial theorem expands powers", "Series sum sequences"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Set Theory Advanced", "Functions and Graphs", "Complex Numbers", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"], concepts: ["Sets organize mathematical objects", "Functions map inputs to outputs", "Complex numbers extend reals", "Permutations count arrangements", "Binomial theorem expands powers", "Series sum sequences"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Set Theory Advanced", "Functions and Graphs", "Complex Numbers", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"], concepts: ["Sets organize mathematical objects", "Functions map inputs to outputs", "Complex numbers extend reals", "Permutations count arrangements", "Binomial theorem expands powers", "Series sum sequences"] }
        ]
    },
    imoClass12: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 12)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices and Determinants", "Continuity and Differentiability", "Application of Derivatives", "Integrals", "Application of Integrals", "Differential Equations"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices and Determinants", "Continuity and Differentiability", "Application of Derivatives", "Integrals", "Application of Integrals", "Differential Equations"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
            { no: 6, title: "Advanced Mathematics 1", topics: ["Set Theory Advanced", "Functions and Graphs", "Complex Numbers", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"], concepts: ["Sets organize mathematical objects", "Functions map inputs to outputs", "Complex numbers extend reals", "Permutations count arrangements", "Binomial theorem expands powers", "Series sum sequences"] },
            { no: 7, title: "Advanced Mathematics 2", topics: ["Set Theory Advanced", "Functions and Graphs", "Complex Numbers", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"], concepts: ["Sets organize mathematical objects", "Functions map inputs to outputs", "Complex numbers extend reals", "Permutations count arrangements", "Binomial theorem expands powers", "Series sum sequences"] },
            { no: 8, title: "Advanced Mathematics 3", topics: ["Set Theory Advanced", "Functions and Graphs", "Complex Numbers", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"], concepts: ["Sets organize mathematical objects", "Functions map inputs to outputs", "Complex numbers extend reals", "Permutations count arrangements", "Binomial theorem expands powers", "Series sum sequences"] }
        ]
    },
    isoClass1: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Spatial Understanding", "Grouping of Figures", "Analogy", "Ranking Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Living and Non-living Things", "Plants", "Animals", "Human Beings and Their Needs", "Good Habits and Safety Rules", "Air and Water", "Weather and The Sky"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Living and Non-living Things", "Plants and Animals", "Human Body Basics", "Materials Around Us", "Weather and Seasons", "Earth and Sky"], concepts: ["Science explores the natural world", "Living things share characteristics", "Materials have observable properties", "Weather affects daily life", "Earth is part of the solar system", "Observation builds knowledge"] },
            { no: 6, title: "Advanced Science 2", topics: ["Living and Non-living Things", "Plants and Animals", "Human Body Basics", "Materials Around Us", "Weather and Seasons", "Earth and Sky"], concepts: ["Science explores the natural world", "Living things share characteristics", "Materials have observable properties", "Weather affects daily life", "Earth is part of the solar system", "Observation builds knowledge"] },
            { no: 7, title: "Advanced Science 3", topics: ["Living and Non-living Things", "Plants and Animals", "Human Body Basics", "Materials Around Us", "Weather and Seasons", "Earth and Sky"], concepts: ["Science explores the natural world", "Living things share characteristics", "Materials have observable properties", "Weather affects daily life", "Earth is part of the solar system", "Observation builds knowledge"] },
            { no: 8, title: "Advanced Science 4", topics: ["Living and Non-living Things", "Plants and Animals", "Human Body Basics", "Materials Around Us", "Weather and Seasons", "Earth and Sky"], concepts: ["Science explores the natural world", "Living things share characteristics", "Materials have observable properties", "Weather affects daily life", "Earth is part of the solar system", "Observation builds knowledge"] }
        ]
    },
    isoClass2: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Analogy", "Ranking Test", "Grouping of Figures", "Embedded Figures"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Plants", "Animals", "Human Body", "Food", "Housing and Clothing", "Family and Festivals", "Good Habits and Safety Rules", "Transport and Communication"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Plants and Animals", "Human Body Systems", "Food and Nutrition", "Housing and Clothing", "Transport and Communication", "Good Habits and Safety"], concepts: ["Science explores the natural world", "Body systems work together", "Nutrition fuels the body", "Technology connects people", "Safety prevents accidents", "Experiments validate ideas"] },
            { no: 6, title: "Advanced Science 2", topics: ["Plants and Animals", "Human Body Systems", "Food and Nutrition", "Housing and Clothing", "Transport and Communication", "Good Habits and Safety"], concepts: ["Science explores the natural world", "Body systems work together", "Nutrition fuels the body", "Technology connects people", "Safety prevents accidents", "Experiments validate ideas"] },
            { no: 7, title: "Advanced Science 3", topics: ["Plants and Animals", "Human Body Systems", "Food and Nutrition", "Housing and Clothing", "Transport and Communication", "Good Habits and Safety"], concepts: ["Science explores the natural world", "Body systems work together", "Nutrition fuels the body", "Technology connects people", "Safety prevents accidents", "Experiments validate ideas"] },
            { no: 8, title: "Advanced Science 4", topics: ["Plants and Animals", "Human Body Systems", "Food and Nutrition", "Housing and Clothing", "Transport and Communication", "Good Habits and Safety"], concepts: ["Science explores the natural world", "Body systems work together", "Nutrition fuels the body", "Technology connects people", "Safety prevents accidents", "Experiments validate ideas"] }
        ]
    },
    isoClass3: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy and Classification", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Grouping of Figures and Figure Matrix", "Mirror Images", "Geometrical Shapes"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Plants and Animals", "Birds", "Food", "Housing, Clothing and Occupation", "Transport, Communication and Safety Rules", "Human Body", "Earth and Universe", "Matter and Materials"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Materials and Their Properties", "Force and Motion Basics", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Materials have distinct properties", "Force causes motion", "Earth systems interact"] },
            { no: 6, title: "Advanced Science 2", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Materials and Their Properties", "Force and Motion Basics", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Materials have distinct properties", "Force causes motion", "Earth systems interact"] },
            { no: 7, title: "Advanced Science 3", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Materials and Their Properties", "Force and Motion Basics", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Materials have distinct properties", "Force causes motion", "Earth systems interact"] },
            { no: 8, title: "Advanced Science 4", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Materials and Their Properties", "Force and Motion Basics", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Materials have distinct properties", "Force causes motion", "Earth systems interact"] }
        ]
    },
    isoClass4: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes and Solids", "Embedded Figures", "Direction Sense Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Plants", "Animals", "Food and Digestion", "Human Needs", "Matter and Materials", "Force, Work and Energy", "Our Environment", "Earth and Universe"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Matter and Materials", "Force, Work and Energy", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Matter exists in states", "Energy enables work", "Universe is vast and structured"] },
            { no: 6, title: "Advanced Science 2", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Matter and Materials", "Force, Work and Energy", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Matter exists in states", "Energy enables work", "Universe is vast and structured"] },
            { no: 7, title: "Advanced Science 3", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Matter and Materials", "Force, Work and Energy", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Matter exists in states", "Energy enables work", "Universe is vast and structured"] },
            { no: 8, title: "Advanced Science 4", topics: ["Diversity in Living World", "Human Body and Health", "Food Production", "Matter and Materials", "Force, Work and Energy", "Earth and Universe"], concepts: ["Biodiversity shows life's variety", "Body systems maintain health", "Food production feeds populations", "Matter exists in states", "Energy enables work", "Universe is vast and structured"] }
        ]
    },
    isoClass5: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy and Classification", "Geometrical Shapes", "Mirror and Water Images", "Direction Sense Test", "Ranking Test", "Alphabet Test", "Logical Sequence of Words"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Animals", "Human Body and Health", "Plants", "Natural Resources and Indian Heritage", "Pollution and Calamities", "Earth and Universe", "Matter and Materials", "Force and Energy"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Animal Kingdom", "Human Body and Health", "Plant Kingdom", "Natural Resources", "Pollution and Calamities", "Force and Energy"], concepts: ["Animals adapt to environments", "Health requires balanced living", "Plants produce food and oxygen", "Resources need conservation", "Pollution harms ecosystems", "Energy transforms and transfers"] },
            { no: 6, title: "Advanced Science 2", topics: ["Animal Kingdom", "Human Body and Health", "Plant Kingdom", "Natural Resources", "Pollution and Calamities", "Force and Energy"], concepts: ["Animals adapt to environments", "Health requires balanced living", "Plants produce food and oxygen", "Resources need conservation", "Pollution harms ecosystems", "Energy transforms and transfers"] },
            { no: 7, title: "Advanced Science 3", topics: ["Animal Kingdom", "Human Body and Health", "Plant Kingdom", "Natural Resources", "Pollution and Calamities", "Force and Energy"], concepts: ["Animals adapt to environments", "Health requires balanced living", "Plants produce food and oxygen", "Resources need conservation", "Pollution harms ecosystems", "Energy transforms and transfers"] },
            { no: 8, title: "Advanced Science 4", topics: ["Animal Kingdom", "Human Body and Health", "Plant Kingdom", "Natural Resources", "Pollution and Calamities", "Force and Energy"], concepts: ["Animals adapt to environments", "Health requires balanced living", "Plants produce food and oxygen", "Resources need conservation", "Pollution harms ecosystems", "Energy transforms and transfers"] }
        ]
    },
    isoClass6: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Food and its Components", "Materials Around Us", "States of Water", "Methods of Separation", "The World of Living", "Parts of Plants", "Grouping of Plants and Animals", "Adaptations in Plants and Animals"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Food Components and Nutrition", "Materials and Separation", "Living World and Classification", "Plant and Animal Adaptations", "Motion and Forces", "Light and Sound"], concepts: ["Nutrition provides essential nutrients", "Materials can be separated", "Classification organizes life", "Adaptations aid survival", "Forces govern motion", "Waves carry energy"] },
            { no: 6, title: "Advanced Science 2", topics: ["Food Components and Nutrition", "Materials and Separation", "Living World and Classification", "Plant and Animal Adaptations", "Motion and Forces", "Light and Sound"], concepts: ["Nutrition provides essential nutrients", "Materials can be separated", "Classification organizes life", "Adaptations aid survival", "Forces govern motion", "Waves carry energy"] },
            { no: 7, title: "Advanced Science 3", topics: ["Food Components and Nutrition", "Materials and Separation", "Living World and Classification", "Plant and Animal Adaptations", "Motion and Forces", "Light and Sound"], concepts: ["Nutrition provides essential nutrients", "Materials can be separated", "Classification organizes life", "Adaptations aid survival", "Forces govern motion", "Waves carry energy"] },
            { no: 8, title: "Advanced Science 4", topics: ["Food Components and Nutrition", "Materials and Separation", "Living World and Classification", "Plant and Animal Adaptations", "Motion and Forces", "Light and Sound"], concepts: ["Nutrition provides essential nutrients", "Materials can be separated", "Classification organizes life", "Adaptations aid survival", "Forces govern motion", "Waves carry energy"] }
        ]
    },
    isoClass7: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Heat", "Motion and Time", "Electric Current and its Effects", "Light", "Acids, Bases and Salts", "Physical and Chemical Changes", "Nutrition in Plants and Animals", "Respiration in Organisms"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Heat and Temperature", "Motion and Time", "Electric Current", "Light and Optics", "Acids Bases and Salts", "Physical and Chemical Changes"], concepts: ["Heat transfers between objects", "Motion follows laws", "Electric current powers devices", "Light enables vision", "pH indicates acidity", "Changes alter substances"] },
            { no: 6, title: "Advanced Science 2", topics: ["Heat and Temperature", "Motion and Time", "Electric Current", "Light and Optics", "Acids Bases and Salts", "Physical and Chemical Changes"], concepts: ["Heat transfers between objects", "Motion follows laws", "Electric current powers devices", "Light enables vision", "pH indicates acidity", "Changes alter substances"] },
            { no: 7, title: "Advanced Science 3", topics: ["Heat and Temperature", "Motion and Time", "Electric Current", "Light and Optics", "Acids Bases and Salts", "Physical and Chemical Changes"], concepts: ["Heat transfers between objects", "Motion follows laws", "Electric current powers devices", "Light enables vision", "pH indicates acidity", "Changes alter substances"] },
            { no: 8, title: "Advanced Science 4", topics: ["Heat and Temperature", "Motion and Time", "Electric Current", "Light and Optics", "Acids Bases and Salts", "Physical and Chemical Changes"], concepts: ["Heat transfers between objects", "Motion follows laws", "Electric current powers devices", "Light enables vision", "pH indicates acidity", "Changes alter substances"] }
        ]
    },
    isoClass8: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Crop Production and Management", "Microorganisms", "Coal and Petroleum", "Combustion and Flame", "Conservation of Plants and Animals", "Reproduction and Endocrine System", "Force and Pressure", "Friction"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Crop Production", "Microorganisms", "Coal and Petroleum", "Combustion and Flame", "Conservation of Nature", "Reproduction and Endocrine"], concepts: ["Agriculture feeds humanity", "Microorganisms help and harm", "Fossil fuels are non-renewable", "Combustion releases energy", "Conservation protects nature", "Reproduction ensures continuity"] },
            { no: 6, title: "Advanced Science 2", topics: ["Crop Production", "Microorganisms", "Coal and Petroleum", "Combustion and Flame", "Conservation of Nature", "Reproduction and Endocrine"], concepts: ["Agriculture feeds humanity", "Microorganisms help and harm", "Fossil fuels are non-renewable", "Combustion releases energy", "Conservation protects nature", "Reproduction ensures continuity"] },
            { no: 7, title: "Advanced Science 3", topics: ["Crop Production", "Microorganisms", "Coal and Petroleum", "Combustion and Flame", "Conservation of Nature", "Reproduction and Endocrine"], concepts: ["Agriculture feeds humanity", "Microorganisms help and harm", "Fossil fuels are non-renewable", "Combustion releases energy", "Conservation protects nature", "Reproduction ensures continuity"] },
            { no: 8, title: "Advanced Science 4", topics: ["Crop Production", "Microorganisms", "Coal and Petroleum", "Combustion and Flame", "Conservation of Nature", "Reproduction and Endocrine"], concepts: ["Agriculture feeds humanity", "Microorganisms help and harm", "Fossil fuels are non-renewable", "Combustion releases energy", "Conservation protects nature", "Reproduction ensures continuity"] }
        ]
    },
    isoClass9: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Motion", "Force and Laws of Motion", "Gravitation", "Work and Energy", "Sound", "Matter in Our Surroundings", "Is Matter Around Us Pure", "Atoms and Molecules"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Motion and Force", "Gravitation", "Work and Energy", "Sound and Waves", "Matter and Its States", "Atoms and Molecules"], concepts: ["Motion is described by equations", "Force changes motion", "Gravity attracts masses", "Energy is conserved", "Sound travels as waves", "Matter is made of atoms"] },
            { no: 6, title: "Advanced Science 2", topics: ["Motion and Force", "Gravitation", "Work and Energy", "Sound and Waves", "Matter and Its States", "Atoms and Molecules"], concepts: ["Motion is described by equations", "Force changes motion", "Gravity attracts masses", "Energy is conserved", "Sound travels as waves", "Matter is made of atoms"] },
            { no: 7, title: "Advanced Science 3", topics: ["Motion and Force", "Gravitation", "Work and Energy", "Sound and Waves", "Matter and Its States", "Atoms and Molecules"], concepts: ["Motion is described by equations", "Force changes motion", "Gravity attracts masses", "Energy is conserved", "Sound travels as waves", "Matter is made of atoms"] },
            { no: 8, title: "Advanced Science 4", topics: ["Motion and Force", "Gravitation", "Work and Energy", "Sound and Waves", "Matter and Its States", "Atoms and Molecules"], concepts: ["Motion is described by equations", "Force changes motion", "Gravity attracts masses", "Energy is conserved", "Sound travels as waves", "Matter is made of atoms"] }
        ]
    },
    isoClass10: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Chemical Reactions and Equations", "Acids, Bases and Salts", "Metals and Non-metals", "Carbon and Its Compounds", "Life Processes", "Control and Coordination", "Reproduction in Organisms", "Heredity"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Chemical Reactions", "Acids Bases and Salts", "Metals and Non-metals", "Carbon Compounds", "Life Processes", "Heredity and Evolution"], concepts: ["Reactions transform matter", "pH affects reactions", "Metals react differently", "Carbon forms many compounds", "Life processes sustain organisms", "Heredity passes traits"] },
            { no: 6, title: "Advanced Science 2", topics: ["Chemical Reactions", "Acids Bases and Salts", "Metals and Non-metals", "Carbon Compounds", "Life Processes", "Heredity and Evolution"], concepts: ["Reactions transform matter", "pH affects reactions", "Metals react differently", "Carbon forms many compounds", "Life processes sustain organisms", "Heredity passes traits"] },
            { no: 7, title: "Advanced Science 3", topics: ["Chemical Reactions", "Acids Bases and Salts", "Metals and Non-metals", "Carbon Compounds", "Life Processes", "Heredity and Evolution"], concepts: ["Reactions transform matter", "pH affects reactions", "Metals react differently", "Carbon forms many compounds", "Life processes sustain organisms", "Heredity passes traits"] },
            { no: 8, title: "Advanced Science 4", topics: ["Chemical Reactions", "Acids Bases and Salts", "Metals and Non-metals", "Carbon Compounds", "Life Processes", "Heredity and Evolution"], concepts: ["Reactions transform matter", "pH affects reactions", "Metals react differently", "Carbon forms many compounds", "Life processes sustain organisms", "Heredity passes traits"] }
        ]
    },
    isoClass11: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 11)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Physics Reasoning", "Chemistry Reasoning"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Units and Measurements", "Mechanics", "Properties of Matter", "Heat and Thermodynamics", "Oscillations", "Waves", "Some Basic Concepts of Chemistry", "Structure of Atom"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Physics: Mechanics and Thermodynamics", "Chemistry: Atomic Structure", "Physics: Waves and Optics", "Chemistry: Bonding", "Biology: Cell and Genetics", "Environmental Science"], concepts: ["Mechanics studies motion and forces", "Atoms build all matter", "Waves transfer energy", "Bonding determines properties", "Cells are life's units", "Environment supports life"] },
            { no: 6, title: "Advanced Science 2", topics: ["Physics: Mechanics and Thermodynamics", "Chemistry: Atomic Structure", "Physics: Waves and Optics", "Chemistry: Bonding", "Biology: Cell and Genetics", "Environmental Science"], concepts: ["Mechanics studies motion and forces", "Atoms build all matter", "Waves transfer energy", "Bonding determines properties", "Cells are life's units", "Environment supports life"] },
            { no: 7, title: "Advanced Science 3", topics: ["Physics: Mechanics and Thermodynamics", "Chemistry: Atomic Structure", "Physics: Waves and Optics", "Chemistry: Bonding", "Biology: Cell and Genetics", "Environmental Science"], concepts: ["Mechanics studies motion and forces", "Atoms build all matter", "Waves transfer energy", "Bonding determines properties", "Cells are life's units", "Environment supports life"] },
            { no: 8, title: "Advanced Science 4", topics: ["Physics: Mechanics and Thermodynamics", "Chemistry: Atomic Structure", "Physics: Waves and Optics", "Chemistry: Bonding", "Biology: Cell and Genetics", "Environmental Science"], concepts: ["Mechanics studies motion and forces", "Atoms build all matter", "Waves transfer energy", "Bonding determines properties", "Cells are life's units", "Environment supports life"] }
        ]
    },
    isoClass12: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 12)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Physics Reasoning", "Chemistry Reasoning"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Electricity and Magnetism", "Electromagnetic Induction", "Alternating Current", "Electromagnetic Waves", "Optics", "Modern Physics", "Semiconductor Electronics", "Solutions"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
            { no: 5, title: "Advanced Science 1", topics: ["Physics: Electrostatics", "Physics: Current Electricity", "Chemistry: Solutions", "Chemistry: Electrochemistry", "Biology: Reproduction", "Biology: Genetics and Evolution"], concepts: ["Electrostatics studies charges", "Current flows in circuits", "Solutions have concentrations", "Electrochemistry links reactions", "Reproduction creates offspring", "Evolution explains diversity"] },
            { no: 6, title: "Advanced Science 2", topics: ["Physics: Electrostatics", "Physics: Current Electricity", "Chemistry: Solutions", "Chemistry: Electrochemistry", "Biology: Reproduction", "Biology: Genetics and Evolution"], concepts: ["Electrostatics studies charges", "Current flows in circuits", "Solutions have concentrations", "Electrochemistry links reactions", "Reproduction creates offspring", "Evolution explains diversity"] },
            { no: 7, title: "Advanced Science 3", topics: ["Physics: Electrostatics", "Physics: Current Electricity", "Chemistry: Solutions", "Chemistry: Electrochemistry", "Biology: Reproduction", "Biology: Genetics and Evolution"], concepts: ["Electrostatics studies charges", "Current flows in circuits", "Solutions have concentrations", "Electrochemistry links reactions", "Reproduction creates offspring", "Evolution explains diversity"] },
            { no: 8, title: "Advanced Science 4", topics: ["Physics: Electrostatics", "Physics: Current Electricity", "Chemistry: Solutions", "Chemistry: Electrochemistry", "Biology: Reproduction", "Biology: Genetics and Evolution"], concepts: ["Electrostatics studies charges", "Current flows in circuits", "Solutions have concentrations", "Electrochemistry links reactions", "Reproduction creates offspring", "Evolution explains diversity"] }
        ]
    },
    ieoClass1: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Opposites", "Rhyming Words", "Naming Words", "Word Association", "Picture Vocabulary", "Animals and Their Young", "Fruits and Vegetables", "Colours and Shapes"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Articles", "Prepositions", "Sentence Formation", "Punctuation"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Picture Reading", "Rhymes and Poems", "Short Passages", "Comprehension", "Sequencing"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Letter Formation", "Word Building", "Sentence Building", "Creative Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 7, title: "Advanced English 2", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 8, title: "Advanced English 3", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] }
        ]
    },
    ieoClass2: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Opposites", "Rhyming Words", "Synonyms", "Animals", "Fruits and Vegetables", "Professions", "Places", "Emotions"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Articles", "Prepositions", "Tenses (Basic)", "Conjunctions"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Short Passages", "Poems", "Comprehension", "Sequencing", "Picture-based Reading"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Sentence Building", "Paragraph Writing", "Creative Writing", "Letter Writing (Basic)"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 7, title: "Advanced English 2", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 8, title: "Advanced English 3", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] }
        ]
    },
    ieoClass3: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Compound Words", "Word Formation", "Animals", "Professions", "Places"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Articles", "Prepositions", "Tenses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Sequencing", "Main Idea"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 7, title: "Advanced English 2", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 8, title: "Advanced English 3", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] }
        ]
    },
    ieoClass4: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "One Word Substitution", "Idioms", "Compound Words", "Word Formation", "Prefixes and Suffixes"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Articles", "Prepositions", "Tenses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 7, title: "Advanced English 2", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 8, title: "Advanced English 3", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] }
        ]
    },
    ieoClass5: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Articles", "Prepositions", "Tenses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Main Idea", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Poster Making"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 7, title: "Advanced English 2", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] },
            { no: 8, title: "Advanced English 3", topics: ["Reading Comprehension (Advanced)", "Creative Writing", "Spelling and Vocabulary", "Sentence Correction", "Story Sequencing", "Poetry Appreciation"], concepts: ["Reading builds comprehension", "Writing expresses ideas", "Spelling aids clarity", "Correct sentences communicate", "Sequencing tells stories", "Poetry evokes emotion"] }
        ]
    },
    ieoClass6: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Main Idea", "Summary", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Announcements"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] },
            { no: 7, title: "Advanced English 2", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] },
            { no: 8, title: "Advanced English 3", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] }
        ]
    },
    ieoClass7: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Critical Reading", "Summary", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Report Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] },
            { no: 7, title: "Advanced English 2", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] },
            { no: 8, title: "Advanced English 3", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] }
        ]
    },
    ieoClass8: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Critical Reading", "Summary", "Vocabulary in Context", "Tone and Attitude"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Report Writing", "Article Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] },
            { no: 7, title: "Advanced English 2", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] },
            { no: 8, title: "Advanced English 3", topics: ["Advanced Comprehension", "Essay Writing", "Grammar Mastery", "Vocabulary Expansion", "Letter and Email Writing", "Summary Writing"], concepts: ["Comprehension requires inference", "Essays present arguments", "Grammar ensures correctness", "Vocabulary enriches expression", "Formats suit purpose", "Summaries condense ideas"] }
        ]
    },
    ieoClass9: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Essay Writing", "Story Writing", "Report Writing", "Article Writing", "Speech Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Literary Analysis", "Argumentative Writing", "Advanced Grammar", "Idioms and Phrasal Verbs", "Speech and Debate", "Note-making and Summarizing"], concepts: ["Analysis reveals meaning", "Arguments persuade", "Grammar refines writing", "Idioms add flavor", "Debate develops reasoning", "Note-making aids memory"] },
            { no: 7, title: "Advanced English 2", topics: ["Literary Analysis", "Argumentative Writing", "Advanced Grammar", "Idioms and Phrasal Verbs", "Speech and Debate", "Note-making and Summarizing"], concepts: ["Analysis reveals meaning", "Arguments persuade", "Grammar refines writing", "Idioms add flavor", "Debate develops reasoning", "Note-making aids memory"] },
            { no: 8, title: "Advanced English 3", topics: ["Literary Analysis", "Argumentative Writing", "Advanced Grammar", "Idioms and Phrasal Verbs", "Speech and Debate", "Note-making and Summarizing"], concepts: ["Analysis reveals meaning", "Arguments persuade", "Grammar refines writing", "Idioms add flavor", "Debate develops reasoning", "Note-making aids memory"] }
        ]
    },
    ieoClass10: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Essay Writing", "Story Writing", "Report Writing", "Article Writing", "Speech Writing", "Debate"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Literary Analysis", "Argumentative Writing", "Advanced Grammar", "Idioms and Phrasal Verbs", "Speech and Debate", "Note-making and Summarizing"], concepts: ["Analysis reveals meaning", "Arguments persuade", "Grammar refines writing", "Idioms add flavor", "Debate develops reasoning", "Note-making aids memory"] },
            { no: 7, title: "Advanced English 2", topics: ["Literary Analysis", "Argumentative Writing", "Advanced Grammar", "Idioms and Phrasal Verbs", "Speech and Debate", "Note-making and Summarizing"], concepts: ["Analysis reveals meaning", "Arguments persuade", "Grammar refines writing", "Idioms add flavor", "Debate develops reasoning", "Note-making aids memory"] },
            { no: 8, title: "Advanced English 3", topics: ["Literary Analysis", "Argumentative Writing", "Advanced Grammar", "Idioms and Phrasal Verbs", "Speech and Debate", "Note-making and Summarizing"], concepts: ["Analysis reveals meaning", "Arguments persuade", "Grammar refines writing", "Idioms add flavor", "Debate develops reasoning", "Note-making aids memory"] }
        ]
    },
    ieoClass11: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 11)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Advanced Synonyms", "Advanced Antonyms", "One Word Substitution", "Idioms and Phrases", "Word Formation", "Spelling", "Phrasal Verbs", "Collocations"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Advanced Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Essay Writing", "Letter Writing", "Article Writing", "Report Writing", "Speech Writing", "Debate", "Creative Writing", "Formal Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Critical Reading", "Academic Writing", "Advanced Syntax", "Collocations and Phrasal Verbs", "Presentation Skills", "Research Writing"], concepts: ["Critical reading evaluates", "Academic writing is formal", "Syntax structures meaning", "Collocations sound natural", "Presentation engages", "Research supports claims"] },
            { no: 7, title: "Advanced English 2", topics: ["Critical Reading", "Academic Writing", "Advanced Syntax", "Collocations and Phrasal Verbs", "Presentation Skills", "Research Writing"], concepts: ["Critical reading evaluates", "Academic writing is formal", "Syntax structures meaning", "Collocations sound natural", "Presentation engages", "Research supports claims"] },
            { no: 8, title: "Advanced English 3", topics: ["Critical Reading", "Academic Writing", "Advanced Syntax", "Collocations and Phrasal Verbs", "Presentation Skills", "Research Writing"], concepts: ["Critical reading evaluates", "Academic writing is formal", "Syntax structures meaning", "Collocations sound natural", "Presentation engages", "Research supports claims"] }
        ]
    },
    ieoClass12: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 12)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Advanced Synonyms", "Advanced Antonyms", "One Word Substitution", "Idioms and Phrases", "Word Formation", "Spelling", "Phrasal Verbs", "Collocations"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Advanced Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Essay Writing", "Letter Writing", "Article Writing", "Report Writing", "Speech Writing", "Debate", "Creative Writing", "Formal Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 6, title: "Advanced English 1", topics: ["Critical Reading", "Academic Writing", "Advanced Syntax", "Collocations and Phrasal Verbs", "Presentation Skills", "Research Writing"], concepts: ["Critical reading evaluates", "Academic writing is formal", "Syntax structures meaning", "Collocations sound natural", "Presentation engages", "Research supports claims"] },
            { no: 7, title: "Advanced English 2", topics: ["Critical Reading", "Academic Writing", "Advanced Syntax", "Collocations and Phrasal Verbs", "Presentation Skills", "Research Writing"], concepts: ["Critical reading evaluates", "Academic writing is formal", "Syntax structures meaning", "Collocations sound natural", "Presentation engages", "Research supports claims"] },
            { no: 8, title: "Advanced English 3", topics: ["Critical Reading", "Academic Writing", "Advanced Syntax", "Collocations and Phrasal Verbs", "Presentation Skills", "Research Writing"], concepts: ["Critical reading evaluates", "Academic writing is formal", "Syntax structures meaning", "Collocations sound natural", "Presentation engages", "Research supports claims"] }
        ]
    },
    igkoClass1: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Capital, National Symbols", "World Countries", "Continents and Oceans", "Animals and Their Habitats", "Plants and Trees", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals and Celebrations"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Myself and Family", "School and Friends", "Animals and Plants", "Colors and Shapes", "Numbers and Counting", "Daily Routine"], concepts: ["Self-awareness builds identity", "Family provides support", "Nature is diverse", "Colors and shapes organize", "Numbers quantify", "Routine structures life"] },
            { no: 6, title: "General Knowledge 2", topics: ["Myself and Family", "School and Friends", "Animals and Plants", "Colors and Shapes", "Numbers and Counting", "Daily Routine"], concepts: ["Self-awareness builds identity", "Family provides support", "Nature is diverse", "Colors and shapes organize", "Numbers quantify", "Routine structures life"] },
            { no: 7, title: "General Knowledge 3", topics: ["Myself and Family", "School and Friends", "Animals and Plants", "Colors and Shapes", "Numbers and Counting", "Daily Routine"], concepts: ["Self-awareness builds identity", "Family provides support", "Nature is diverse", "Colors and shapes organize", "Numbers quantify", "Routine structures life"] },
            { no: 8, title: "General Knowledge 4", topics: ["Myself and Family", "School and Friends", "Animals and Plants", "Colors and Shapes", "Numbers and Counting", "Daily Routine"], concepts: ["Self-awareness builds identity", "Family provides support", "Nature is diverse", "Colors and shapes organize", "Numbers quantify", "Routine structures life"] }
        ]
    },
    igkoClass2: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Capital, National Symbols", "World Countries", "Continents and Oceans", "Animals and Their Habitats", "Plants and Trees", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals and Celebrations"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Family and Friends", "Community Helpers", "Animals and Plants", "Festivals", "Transport", "Healthy Living"], concepts: ["Family provides support", "Helpers serve community", "Nature is diverse", "Festivals celebrate culture", "Transport connects", "Health matters"] },
            { no: 6, title: "General Knowledge 2", topics: ["Family and Friends", "Community Helpers", "Animals and Plants", "Festivals", "Transport", "Healthy Living"], concepts: ["Family provides support", "Helpers serve community", "Nature is diverse", "Festivals celebrate culture", "Transport connects", "Health matters"] },
            { no: 7, title: "General Knowledge 3", topics: ["Family and Friends", "Community Helpers", "Animals and Plants", "Festivals", "Transport", "Healthy Living"], concepts: ["Family provides support", "Helpers serve community", "Nature is diverse", "Festivals celebrate culture", "Transport connects", "Health matters"] },
            { no: 8, title: "General Knowledge 4", topics: ["Family and Friends", "Community Helpers", "Animals and Plants", "Festivals", "Transport", "Healthy Living"], concepts: ["Family provides support", "Helpers serve community", "Nature is diverse", "Festivals celebrate culture", "Transport connects", "Health matters"] }
        ]
    },
    igkoClass3: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - States and Capitals", "World Countries", "Continents and Oceans", "Animals", "Plants", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness", "Financial Literacy (Basic)"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 6, title: "General Knowledge 2", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 7, title: "General Knowledge 3", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 8, title: "General Knowledge 4", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] }
        ]
    },
    igkoClass4: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - States and Capitals", "World Countries", "Continents and Oceans", "Animals", "Plants", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness", "Financial Literacy", "Digital Safety"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 6, title: "General Knowledge 2", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 7, title: "General Knowledge 3", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 8, title: "General Knowledge 4", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] }
        ]
    },
    igkoClass5: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - States and Capitals", "World Countries", "Continents and Oceans", "Animals", "Plants", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness", "Financial Literacy", "Digital Safety"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 6, title: "General Knowledge 2", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 7, title: "General Knowledge 3", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] },
            { no: 8, title: "General Knowledge 4", topics: ["India and Its States", "World Geography", "Science and Technology", "Sports and Games", "Art and Culture", "Environment"], concepts: ["India is diverse", "Geography shapes nations", "Technology advances society", "Sports build character", "Culture enriches life", "Environment needs care"] }
        ]
    },
    igkoClass6: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "Continents and Oceans", "Historical Places", "Famous Personalities", "Sports", "Festivals", "Science and Technology"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Sports", "Awards", "Science Developments"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 6, title: "General Knowledge 2", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 7, title: "General Knowledge 3", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 8, title: "General Knowledge 4", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] }
        ]
    },
    igkoClass7: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "Continents and Oceans", "History", "Famous Personalities", "Sports", "Festivals", "Science and Technology"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Sports", "Awards", "Science Developments"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 6, title: "General Knowledge 2", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 7, title: "General Knowledge 3", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 8, title: "General Knowledge 4", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] }
        ]
    },
    igkoClass8: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "Continents and Oceans", "History", "Famous Personalities", "Sports", "Festivals", "Science and Technology"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Sports", "Awards", "Science Developments", "Environment"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership", "Teamwork"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 6, title: "General Knowledge 2", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 7, title: "General Knowledge 3", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] },
            { no: 8, title: "General Knowledge 4", topics: ["Indian Polity", "World Geography", "History and Heritage", "Science and Technology", "Sports", "Economy Basics"], concepts: ["Polity governs citizens", "Geography connects world", "History teaches lessons", "Technology transforms", "Sports inspire", "Economy drives growth"] }
        ]
    },
    igkoClass9: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "History", "Famous Personalities", "Sports", "Science and Technology", "Art and Culture", "Economy"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Politics", "Economy", "Science and Tech", "Sports"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership", "Social Responsibility"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] },
            { no: 6, title: "General Knowledge 2", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] },
            { no: 7, title: "General Knowledge 3", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] },
            { no: 8, title: "General Knowledge 4", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] }
        ]
    },
    igkoClass10: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "History", "Famous Personalities", "Sports", "Science and Technology", "Art and Culture", "Economy"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Politics", "Economy", "Science and Tech", "Sports", "Environment"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership", "Social Responsibility"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "General Knowledge 1", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] },
            { no: 6, title: "General Knowledge 2", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] },
            { no: 7, title: "General Knowledge 3", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] },
            { no: 8, title: "General Knowledge 4", topics: ["Indian Constitution", "Global Affairs", "History", "Science and Tech", "Economics", "Environmental Issues"], concepts: ["Constitution guarantees rights", "Global affairs interconnect", "History informs present", "Technology innovates", "Economics allocates", "Environment sustains"] }
        ]
    },
    icoClass1: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Spatial Understanding", "Grouping of Figures", "Analogy", "Ranking Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Introduction to Computers", "Parts of a Computer", "Input and Output Devices", "Computer Uses", "Computer Safety"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Keyboard and Mouse", "Drawing and Painting", "Typing Basics", "Digital Citizenship (Basic)"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Parts and Functions", "Input Output Devices", "Software Basics", "Digital Safety", "Drawing Tools", "Keyboard Skills"], concepts: ["Computers process information", "Devices input and output", "Software runs on hardware", "Safety protects users", "Tools aid creation", "Keyboarding builds speed"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Parts and Functions", "Input Output Devices", "Software Basics", "Digital Safety", "Drawing Tools", "Keyboard Skills"], concepts: ["Computers process information", "Devices input and output", "Software runs on hardware", "Safety protects users", "Tools aid creation", "Keyboarding builds speed"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Parts and Functions", "Input Output Devices", "Software Basics", "Digital Safety", "Drawing Tools", "Keyboard Skills"], concepts: ["Computers process information", "Devices input and output", "Software runs on hardware", "Safety protects users", "Tools aid creation", "Keyboarding builds speed"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Parts and Functions", "Input Output Devices", "Software Basics", "Digital Safety", "Drawing Tools", "Keyboard Skills"], concepts: ["Computers process information", "Devices input and output", "Software runs on hardware", "Safety protects users", "Tools aid creation", "Keyboarding builds speed"] }
        ]
    },
    icoClass2: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Geometrical Shapes", "Analogy", "Ranking Test", "Grouping of Figures", "Embedded Figures", "Coding-Decoding"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Introduction to Computers", "Parts of a Computer", "Input and Output Devices", "Storage Devices", "Computer Software", "Operating System"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Keyboard and Mouse", "Drawing and Painting", "Typing", "Word Processing (Basic)", "Digital Citizenship"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Hardware", "Operating Systems", "Software Applications", "File Management", "Internet Basics", "Digital Citizenship"], concepts: ["Hardware is physical", "OS manages resources", "Applications perform tasks", "Files organize data", "Internet connects world", "Citizenship guides behavior"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Hardware", "Operating Systems", "Software Applications", "File Management", "Internet Basics", "Digital Citizenship"], concepts: ["Hardware is physical", "OS manages resources", "Applications perform tasks", "Files organize data", "Internet connects world", "Citizenship guides behavior"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Hardware", "Operating Systems", "Software Applications", "File Management", "Internet Basics", "Digital Citizenship"], concepts: ["Hardware is physical", "OS manages resources", "Applications perform tasks", "Files organize data", "Internet connects world", "Citizenship guides behavior"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Hardware", "Operating Systems", "Software Applications", "File Management", "Internet Basics", "Digital Citizenship"], concepts: ["Hardware is physical", "OS manages resources", "Applications perform tasks", "Files organize data", "Internet connects world", "Citizenship guides behavior"] }
        ]
    },
    icoClass3: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes", "Embedded Figures", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Hardware", "Computer Software", "Operating System", "File Management", "Number Systems (Basic)", "Data and Information"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Drawing and Painting", "Internet Basics", "Email (Basic)", "Digital Citizenship", "Cyber Safety"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Systems", "Number Systems", "Data Representation", "File Management", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Files store information", "Web provides information", "Safety prevents harm"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Systems", "Number Systems", "Data Representation", "File Management", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Files store information", "Web provides information", "Safety prevents harm"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Systems", "Number Systems", "Data Representation", "File Management", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Files store information", "Web provides information", "Safety prevents harm"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Systems", "Number Systems", "Data Representation", "File Management", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Files store information", "Web provides information", "Safety prevents harm"] }
        ]
    },
    icoClass4: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes", "Embedded Figures", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Hardware", "Computer Software", "Operating System", "File Management", "Number Systems", "Data Representation", "Logic Gates (Basic)"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet (Basic)", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Systems", "Number Systems", "Data Representation", "Logic Gates Basics", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Gates process logic", "Web provides information", "Safety prevents harm"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Systems", "Number Systems", "Data Representation", "Logic Gates Basics", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Gates process logic", "Web provides information", "Safety prevents harm"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Systems", "Number Systems", "Data Representation", "Logic Gates Basics", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Gates process logic", "Web provides information", "Safety prevents harm"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Systems", "Number Systems", "Data Representation", "Logic Gates Basics", "Internet and Web", "Cyber Safety"], concepts: ["Systems work together", "Numbers have bases", "Data is binary", "Gates process logic", "Web provides information", "Safety prevents harm"] }
        ]
    },
    icoClass5: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy", "Classification", "Geometrical Shapes", "Mirror and Water Images", "Direction Sense", "Ranking Test", "Alphabet Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Hardware and Software", "Operating Systems", "Number Systems", "Data Representation", "Logic Gates", "Programming Basics"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database (Basic)"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Fundamentals", "Number Systems", "Logic Gates", "Programming Basics", "Internet and Web", "Database Basics"], concepts: ["Fundamentals underpin computing", "Numbers have bases", "Gates process logic", "Programming automates", "Web connects people", "Databases store data"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Fundamentals", "Number Systems", "Logic Gates", "Programming Basics", "Internet and Web", "Database Basics"], concepts: ["Fundamentals underpin computing", "Numbers have bases", "Gates process logic", "Programming automates", "Web connects people", "Databases store data"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Fundamentals", "Number Systems", "Logic Gates", "Programming Basics", "Internet and Web", "Database Basics"], concepts: ["Fundamentals underpin computing", "Numbers have bases", "Gates process logic", "Programming automates", "Web connects people", "Databases store data"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Fundamentals", "Number Systems", "Logic Gates", "Programming Basics", "Internet and Web", "Database Basics"], concepts: ["Fundamentals underpin computing", "Numbers have bases", "Gates process logic", "Programming automates", "Web connects people", "Databases store data"] }
        ]
    },
    icoClass6: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Number Systems", "Data Representation", "Boolean Algebra", "Logic Gates", "Computer Networks (Basic)", "Programming Concepts"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing (Advanced)", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Architecture", "Boolean Algebra", "Networks Basics", "Programming Concepts", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming solves problems", "Technologies evolve", "Databases organize"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Architecture", "Boolean Algebra", "Networks Basics", "Programming Concepts", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming solves problems", "Technologies evolve", "Databases organize"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Architecture", "Boolean Algebra", "Networks Basics", "Programming Concepts", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming solves problems", "Technologies evolve", "Databases organize"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Architecture", "Boolean Algebra", "Networks Basics", "Programming Concepts", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming solves problems", "Technologies evolve", "Databases organize"] }
        ]
    },
    icoClass7: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Number Systems", "Data Representation", "Boolean Algebra", "Logic Gates", "Computer Networks", "Programming Concepts", "Algorithms"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Algorithms solve problems", "Technologies evolve", "Databases organize"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Algorithms solve problems", "Technologies evolve", "Databases organize"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Algorithms solve problems", "Technologies evolve", "Databases organize"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Algorithms solve problems", "Technologies evolve", "Databases organize"] }
        ]
    },
    icoClass8: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Number Systems", "Data Representation", "Boolean Algebra", "Logic Gates", "Computer Networks", "Programming", "Algorithms"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Programming and Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming automates", "Technologies evolve", "Databases organize"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Programming and Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming automates", "Technologies evolve", "Databases organize"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Programming and Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming automates", "Technologies evolve", "Databases organize"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Computer Architecture", "Boolean Algebra", "Computer Networks", "Programming and Algorithms", "Internet Technologies", "Database Systems"], concepts: ["Architecture defines structure", "Boolean logic is binary", "Networks connect devices", "Programming automates", "Technologies evolve", "Databases organize"] }
        ]
    },
    icoClass9: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Data Representation", "Boolean Algebra and Logic Gates", "Computer Architecture", "Computer Networks", "Programming", "Algorithms", "Data Structures", "Database Systems"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Security", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Data Representation", "Boolean Algebra and Logic", "Computer Architecture", "Networks and Protocols", "Programming and Data Structures", "Database and Web"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Protocols enable communication", "Data structures organize", "Web and DB integrate"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Data Representation", "Boolean Algebra and Logic", "Computer Architecture", "Networks and Protocols", "Programming and Data Structures", "Database and Web"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Protocols enable communication", "Data structures organize", "Web and DB integrate"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Data Representation", "Boolean Algebra and Logic", "Computer Architecture", "Networks and Protocols", "Programming and Data Structures", "Database and Web"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Protocols enable communication", "Data structures organize", "Web and DB integrate"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Data Representation", "Boolean Algebra and Logic", "Computer Architecture", "Networks and Protocols", "Programming and Data Structures", "Database and Web"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Protocols enable communication", "Data structures organize", "Web and DB integrate"] }
        ]
    },
    icoClass10: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Data Representation", "Boolean Algebra", "Computer Architecture", "Computer Networks", "Programming", "Algorithms", "Data Structures", "Database Systems"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Cyber Security", "Presentation Software", "Database", "Web Development"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 5, title: "Advanced Computing 1", topics: ["Data Representation", "Boolean Algebra", "Computer Architecture", "Networks and Security", "Programming and Algorithms", "Web Development"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Security protects data", "Algorithms solve problems", "Web development builds sites"] },
            { no: 6, title: "Advanced Computing 2", topics: ["Data Representation", "Boolean Algebra", "Computer Architecture", "Networks and Security", "Programming and Algorithms", "Web Development"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Security protects data", "Algorithms solve problems", "Web development builds sites"] },
            { no: 7, title: "Advanced Computing 3", topics: ["Data Representation", "Boolean Algebra", "Computer Architecture", "Networks and Security", "Programming and Algorithms", "Web Development"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Security protects data", "Algorithms solve problems", "Web development builds sites"] },
            { no: 8, title: "Advanced Computing 4", topics: ["Data Representation", "Boolean Algebra", "Computer Architecture", "Networks and Security", "Programming and Algorithms", "Web Development"], concepts: ["Data is represented digitally", "Logic gates compute", "Architecture processes", "Security protects data", "Algorithms solve problems", "Web development builds sites"] }
        ]
    },

    // ===================== IB CURRICULUM (PYP, MYP, DP) =====================
    pyplanguageClass1: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass1: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass1: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass1: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass1: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass1: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
            { no: 4, title: "Well-being Exploration 1", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 5, title: "Well-being Exploration 2", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 6, title: "Well-being Exploration 3", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] }
        ]
    },
    pyptechnologyClass1: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
            { no: 3, title: "Technology Exploration 1", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 4, title: "Technology Exploration 2", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 5, title: "Technology Exploration 3", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 6, title: "Technology Exploration 4", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] }
        ]
    },
    pyplanguageClass2: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass2: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass2: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass2: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass2: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass2: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
            { no: 4, title: "Well-being Exploration 1", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 5, title: "Well-being Exploration 2", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 6, title: "Well-being Exploration 3", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] }
        ]
    },
    pyptechnologyClass2: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
            { no: 3, title: "Technology Exploration 1", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 4, title: "Technology Exploration 2", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 5, title: "Technology Exploration 3", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 6, title: "Technology Exploration 4", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] }
        ]
    },
    pyplanguageClass3: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass3: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass3: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass3: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass3: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass3: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
            { no: 4, title: "Well-being Exploration 1", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 5, title: "Well-being Exploration 2", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 6, title: "Well-being Exploration 3", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] }
        ]
    },
    pyptechnologyClass3: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
            { no: 3, title: "Technology Exploration 1", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 4, title: "Technology Exploration 2", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 5, title: "Technology Exploration 3", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 6, title: "Technology Exploration 4", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] }
        ]
    },
    pyplanguageClass4: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass4: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass4: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass4: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass4: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass4: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
            { no: 4, title: "Well-being Exploration 1", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 5, title: "Well-being Exploration 2", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 6, title: "Well-being Exploration 3", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] }
        ]
    },
    pyptechnologyClass4: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
            { no: 3, title: "Technology Exploration 1", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 4, title: "Technology Exploration 2", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 5, title: "Technology Exploration 3", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 6, title: "Technology Exploration 4", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] }
        ]
    },
    pyplanguageClass5: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass5: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass5: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass5: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass5: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass5: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
            { no: 4, title: "Well-being Exploration 1", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 5, title: "Well-being Exploration 2", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] },
            { no: 6, title: "Well-being Exploration 3", topics: ["Identity and Self-awareness", "Emotional Health", "Physical Activity", "Healthy Relationships", "Safety and Protection", "Lifestyle Choices"], concepts: ["Identity shapes who we are", "Emotions affect well-being", "Activity maintains health", "Relationships need care", "Safety prevents harm", "Choices shape future"] }
        ]
    },
    pyptechnologyClass5: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
            { no: 3, title: "Technology Exploration 1", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 4, title: "Technology Exploration 2", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 5, title: "Technology Exploration 3", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] },
            { no: 6, title: "Technology Exploration 4", topics: ["Technology in Daily Life", "Tools and Materials", "Design Process", "Digital Citizenship", "Communication Tools", "Problem Solving"], concepts: ["Technology shapes daily life", "Tools extend abilities", "Design solves problems", "Citizenship guides online behavior", "Communication connects", "Problem solving is key"] }
        ]
    },
    myplanguageLiteratureClass6: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass6: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass6: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass6: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass6: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass6: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass6: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
            { no: 4, title: "Health and Fitness 1", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 5, title: "Health and Fitness 2", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 6, title: "Health and Fitness 3", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] }
        ]
    },
    mypdesignClass6: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass7: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass7: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass7: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass7: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass7: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass7: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass7: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
            { no: 4, title: "Health and Fitness 1", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 5, title: "Health and Fitness 2", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 6, title: "Health and Fitness 3", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] }
        ]
    },
    mypdesignClass7: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass8: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass8: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass8: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass8: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass8: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass8: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass8: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
            { no: 4, title: "Health and Fitness 1", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 5, title: "Health and Fitness 2", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 6, title: "Health and Fitness 3", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] }
        ]
    },
    mypdesignClass8: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass9: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass9: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass9: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass9: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass9: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass9: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass9: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
            { no: 4, title: "Health and Fitness 1", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 5, title: "Health and Fitness 2", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 6, title: "Health and Fitness 3", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] }
        ]
    },
    mypdesignClass9: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass10: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass10: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass10: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass10: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass10: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass10: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass10: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
            { no: 4, title: "Health and Fitness 1", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 5, title: "Health and Fitness 2", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] },
            { no: 6, title: "Health and Fitness 3", topics: ["Fitness and Training", "Mental and Emotional Health", "Nutrition and Diet", "Relationships and Sexuality", "Substance Use and Abuse", "First Aid and Safety"], concepts: ["Fitness improves health", "Mental health matters", "Nutrition fuels body", "Relationships need communication", "Substances harm health", "First aid saves lives"] }
        ]
    },
    mypdesignClass10: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    dpLangLitClass11: {
        title: "Language A: Literature", icon: "📖", board: "IB DP",
        textbook: "IB Diploma Programme - Group 1 (Class 11)",
        chapters: [
            { no: 1, title: "Texts and Contexts", topics: ["Historical context", "Cultural context", "Author's background", "Literary movements", "Intertextuality"], concepts: ["Context shapes meaning", "Culture influences texts", "Background informs writing", "Movements connect works"] },
            { no: 2, title: "Literary Analysis", topics: ["Themes", "Characters", "Plot", "Symbolism", "Literary devices"], concepts: ["Themes convey messages", "Characters drive narrative", "Symbolism adds depth", "Devices enhance meaning"] },
            { no: 3, title: "Genre Studies", topics: ["Poetry", "Prose", "Drama", "Narrative techniques", "Genre conventions"], concepts: ["Genres have conventions", "Techniques vary", "Poetry uses language", "Drama performs"] },
            { no: 4, title: "Critical Perspectives", topics: ["Feminism", "Marxism", "Post-colonialism", "Formalism", "Reader-response"], concepts: ["Perspectives shape interpretation", "Theory informs reading", "Multiple views exist", "Criticism deepens understanding"] },
            { no: 5, title: "Written Task", topics: ["Essay writing", "Analysis", "Argument", "Evidence", "Academic writing"], concepts: ["Writing communicates analysis", "Argument needs evidence", "Structure organizes thought", "Academic rigor matters"] },
        ]
    },
    dpLangBClass11: {
        title: "Language B", icon: "🌐", board: "IB DP",
        textbook: "IB Diploma Programme - Group 2 (Class 11)",
        chapters: [
            { no: 1, title: "Identities", topics: ["Language and identity", "Varieties of language", "Language change", "Communication", "Culture"], concepts: ["Language shapes identity", "Varieties reflect context", "Language evolves", "Communication connects"] },
            { no: 2, title: "Experiences", topics: ["Daily life", "Leisure", "Travel", "Customs", "Narratives"], concepts: ["Experiences shape language", "Culture influences expression", "Travel broadens perspective", "Narratives tell stories"] },
            { no: 3, title: "Human Ingenuity", topics: ["Technology", "Arts", "Innovation", "Media", "Creativity"], concepts: ["Ingenuity drives progress", "Technology transforms", "Arts express creativity", "Media communicates"] },
            { no: 4, title: "Social Organization", topics: ["Social structures", "Education", "Work", "Relationships", "Community"], concepts: ["Society has structures", "Education empowers", "Work defines roles", "Community connects"] },
            { no: 5, title: "Sharing the Planet", topics: ["Environment", "Human rights", "Global issues", "Sustainability", "Citizenship"], concepts: ["Planet is shared", "Rights protect", "Issues are global", "Sustainability ensures future"] },
        ]
    },
    dpIndSocClass11: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB DP",
        textbook: "IB Diploma Programme - Group 3 (Class 11)",
        chapters: [
            { no: 1, title: "History", topics: ["Historical sources", "Interpretation", "Causation", "Significance", "Perspectives"], concepts: ["History interprets past", "Sources provide evidence", "Causation explains change", "Perspectives differ"] },
            { no: 2, title: "Geography", topics: ["Systems", "Change", "Interaction", "Patterns", "Sustainability"], concepts: ["Geography studies systems", "Change transforms places", "Interaction connects", "Sustainability matters"] },
            { no: 3, title: "Economics", topics: ["Microeconomics", "Macroeconomics", "International economics", "Development", "Policy"], concepts: ["Economics studies choices", "Micro focuses on individuals", "Macro on economies", "Policy influences outcomes"] },
            { no: 4, title: "Psychology", topics: ["Biological approach", "Cognitive approach", "Sociocultural approach", "Research methods", "Applications"], concepts: ["Psychology studies behavior", "Approaches explain", "Research validates", "Applications help"] },
            { no: 5, title: "Global Politics", topics: ["Power", "Sovereignty", "Legitimacy", "Globalization", "Human rights"], concepts: ["Power shapes politics", "Sovereignty defines states", "Legitimacy justifies authority", "Globalization connects"] },
        ]
    },
    dpSciClass11: {
        title: "Sciences", icon: "🔬", board: "IB DP",
        textbook: "IB Diploma Programme - Group 4 (Class 11)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cell biology", "Molecular biology", "Genetics", "Evolution", "Ecology", "Human physiology"], concepts: ["Cells are fundamental", "Molecules drive life", "Genetics determines traits", "Evolution explains diversity"] },
            { no: 2, title: "Chemistry", topics: ["Atomic structure", "Bonding", "Kinetics", "Equilibrium", "Organic chemistry", "Energetics"], concepts: ["Atoms build matter", "Bonding creates compounds", "Kinetics studies rates", "Equilibrium balances"] },
            { no: 3, title: "Physics", topics: ["Kinematics", "Dynamics", "Energy", "Waves", "Electricity", "Magnetism", "Modern physics"], concepts: ["Physics explains nature", "Forces cause motion", "Energy transforms", "Waves transfer"] },
            { no: 4, title: "Computer Science", topics: ["Systems", "Abstraction", "Data", "Algorithms", "Programming", "Impact of computing"], concepts: ["Computing solves problems", "Abstraction simplifies", "Data informs", "Algorithms guide"] },
            { no: 5, title: "Environmental Systems", topics: ["Ecosystems", "Biodiversity", "Pollution", "Climate change", "Conservation"], concepts: ["Ecosystems interact", "Biodiversity is valuable", "Pollution harms", "Conservation protects"] },
        ]
    },
    dpMathClass11: {
        title: "Mathematics", icon: "📊", board: "IB DP",
        textbook: "IB Diploma Programme - Group 5 (Class 11)",
        chapters: [
            { no: 1, title: "Number and Algebra", topics: ["Number patterns", "Functions", "Sequences", "Series", "Logarithms", "Complex numbers"], concepts: ["Patterns reveal structure", "Functions model", "Sequences follow rules", "Series sum patterns"] },
            { no: 2, title: "Functions", topics: ["Linear", "Quadratic", "Exponential", "Logarithmic", "Trigonometric", "Transformations"], concepts: ["Functions relate variables", "Types have characteristics", "Transformations modify", "Graphs visualize"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Vectors", "Lines", "Circles", "Trigonometric identities", "Solving triangles", "3D geometry"], concepts: ["Geometry studies space", "Vectors represent direction", "Trigonometry solves triangles", "Identities simplify"] },
            { no: 4, title: "Calculus", topics: ["Limits", "Differentiation", "Integration", "Applications", "Differential equations"], concepts: ["Calculus studies change", "Differentiation finds rates", "Integration finds areas", "Equations model"] },
            { no: 5, title: "Statistics and Probability", topics: ["Data", "Distributions", "Hypothesis testing", "Correlation", "Probability", "Inference"], concepts: ["Statistics analyzes data", "Distributions describe", "Testing validates", "Probability predicts"] },
        ]
    },
    dpArtsClass11: {
        title: "The Arts", icon: "🎨", board: "IB DP",
        textbook: "IB Diploma Programme - Group 6 (Class 11)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements and principles", "Techniques", "Art history", "Criticism", "Creative process"], concepts: ["Elements build art", "Techniques create", "History informs", "Process drives creation"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Analysis", "Context"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "Context informs"] },
            { no: 3, title: "Theatre", topics: ["Performance", "Dramatic text", "Theatre traditions", "Directing", "Design"], concepts: ["Theatre performs", "Texts guide", "Traditions vary", "Design creates"] },
            { no: 4, title: "Film", topics: ["Film language", "Narrative", "Genre", "Technique", "Context"], concepts: ["Film uses language", "Narrative tells stories", "Genre classifies", "Technique creates"] },
            { no: 5, title: "Dance", topics: ["Movement", "Choreography", "Performance", "Context", "Appreciation"], concepts: ["Dance moves", "Choreography structures", "Performance communicates", "Context informs"] },
        ]
    },
    dpCoreClass11: {
        title: "DP Core", icon: "⭐", board: "IB DP",
        textbook: "IB Diploma Programme - Core (Class 11)",
        chapters: [
            { no: 1, title: "Theory of Knowledge (TOK)", topics: ["Knowledge questions", "Ways of knowing", "Areas of knowledge", "Bias", "Justification"], concepts: ["TOK questions knowledge", "Ways of knowing differ", "Areas organize", "Bias affects"] },
            { no: 2, title: "Extended Essay (EE)", topics: ["Research question", "Methodology", "Analysis", "Conclusion", "Academic honesty"], concepts: ["EE develops research", "Question guides", "Methodology validates", "Academic honesty matters"] },
            { no: 3, title: "Creativity, Activity, Service (CAS)", topics: ["Creativity", "Activity", "Service", "Reflection", "Learning outcomes"], concepts: ["CAS develops whole person", "Creativity expresses", "Activity builds health", "Service contributes"] },
        ]
    },
    dpLangLitClass12: {
        title: "Language A: Literature", icon: "📖", board: "IB DP",
        textbook: "IB Diploma Programme - Group 1 (Class 12)",
        chapters: [
            { no: 1, title: "Texts and Contexts", topics: ["Historical context", "Cultural context", "Author's background", "Literary movements", "Intertextuality"], concepts: ["Context shapes meaning", "Culture influences texts", "Background informs writing", "Movements connect works"] },
            { no: 2, title: "Literary Analysis", topics: ["Themes", "Characters", "Plot", "Symbolism", "Literary devices"], concepts: ["Themes convey messages", "Characters drive narrative", "Symbolism adds depth", "Devices enhance meaning"] },
            { no: 3, title: "Genre Studies", topics: ["Poetry", "Prose", "Drama", "Narrative techniques", "Genre conventions"], concepts: ["Genres have conventions", "Techniques vary", "Poetry uses language", "Drama performs"] },
            { no: 4, title: "Critical Perspectives", topics: ["Feminism", "Marxism", "Post-colonialism", "Formalism", "Reader-response"], concepts: ["Perspectives shape interpretation", "Theory informs reading", "Multiple views exist", "Criticism deepens understanding"] },
            { no: 5, title: "Written Task", topics: ["Essay writing", "Analysis", "Argument", "Evidence", "Academic writing"], concepts: ["Writing communicates analysis", "Argument needs evidence", "Structure organizes thought", "Academic rigor matters"] },
        ]
    },
    dpLangBClass12: {
        title: "Language B", icon: "🌐", board: "IB DP",
        textbook: "IB Diploma Programme - Group 2 (Class 12)",
        chapters: [
            { no: 1, title: "Identities", topics: ["Language and identity", "Varieties of language", "Language change", "Communication", "Culture"], concepts: ["Language shapes identity", "Varieties reflect context", "Language evolves", "Communication connects"] },
            { no: 2, title: "Experiences", topics: ["Daily life", "Leisure", "Travel", "Customs", "Narratives"], concepts: ["Experiences shape language", "Culture influences expression", "Travel broadens perspective", "Narratives tell stories"] },
            { no: 3, title: "Human Ingenuity", topics: ["Technology", "Arts", "Innovation", "Media", "Creativity"], concepts: ["Ingenuity drives progress", "Technology transforms", "Arts express creativity", "Media communicates"] },
            { no: 4, title: "Social Organization", topics: ["Social structures", "Education", "Work", "Relationships", "Community"], concepts: ["Society has structures", "Education empowers", "Work defines roles", "Community connects"] },
            { no: 5, title: "Sharing the Planet", topics: ["Environment", "Human rights", "Global issues", "Sustainability", "Citizenship"], concepts: ["Planet is shared", "Rights protect", "Issues are global", "Sustainability ensures future"] },
        ]
    },
    dpIndSocClass12: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB DP",
        textbook: "IB Diploma Programme - Group 3 (Class 12)",
        chapters: [
            { no: 1, title: "History", topics: ["Historical sources", "Interpretation", "Causation", "Significance", "Perspectives"], concepts: ["History interprets past", "Sources provide evidence", "Causation explains change", "Perspectives differ"] },
            { no: 2, title: "Geography", topics: ["Systems", "Change", "Interaction", "Patterns", "Sustainability"], concepts: ["Geography studies systems", "Change transforms places", "Interaction connects", "Sustainability matters"] },
            { no: 3, title: "Economics", topics: ["Microeconomics", "Macroeconomics", "International economics", "Development", "Policy"], concepts: ["Economics studies choices", "Micro focuses on individuals", "Macro on economies", "Policy influences outcomes"] },
            { no: 4, title: "Psychology", topics: ["Biological approach", "Cognitive approach", "Sociocultural approach", "Research methods", "Applications"], concepts: ["Psychology studies behavior", "Approaches explain", "Research validates", "Applications help"] },
            { no: 5, title: "Global Politics", topics: ["Power", "Sovereignty", "Legitimacy", "Globalization", "Human rights"], concepts: ["Power shapes politics", "Sovereignty defines states", "Legitimacy justifies authority", "Globalization connects"] },
        ]
    },
    dpSciClass12: {
        title: "Sciences", icon: "🔬", board: "IB DP",
        textbook: "IB Diploma Programme - Group 4 (Class 12)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cell biology", "Molecular biology", "Genetics", "Evolution", "Ecology", "Human physiology"], concepts: ["Cells are fundamental", "Molecules drive life", "Genetics determines traits", "Evolution explains diversity"] },
            { no: 2, title: "Chemistry", topics: ["Atomic structure", "Bonding", "Kinetics", "Equilibrium", "Organic chemistry", "Energetics"], concepts: ["Atoms build matter", "Bonding creates compounds", "Kinetics studies rates", "Equilibrium balances"] },
            { no: 3, title: "Physics", topics: ["Kinematics", "Dynamics", "Energy", "Waves", "Electricity", "Magnetism", "Modern physics"], concepts: ["Physics explains nature", "Forces cause motion", "Energy transforms", "Waves transfer"] },
            { no: 4, title: "Computer Science", topics: ["Systems", "Abstraction", "Data", "Algorithms", "Programming", "Impact of computing"], concepts: ["Computing solves problems", "Abstraction simplifies", "Data informs", "Algorithms guide"] },
            { no: 5, title: "Environmental Systems", topics: ["Ecosystems", "Biodiversity", "Pollution", "Climate change", "Conservation"], concepts: ["Ecosystems interact", "Biodiversity is valuable", "Pollution harms", "Conservation protects"] },
        ]
    },
    dpMathClass12: {
        title: "Mathematics", icon: "📊", board: "IB DP",
        textbook: "IB Diploma Programme - Group 5 (Class 12)",
        chapters: [
            { no: 1, title: "Number and Algebra", topics: ["Number patterns", "Functions", "Sequences", "Series", "Logarithms", "Complex numbers"], concepts: ["Patterns reveal structure", "Functions model", "Sequences follow rules", "Series sum patterns"] },
            { no: 2, title: "Functions", topics: ["Linear", "Quadratic", "Exponential", "Logarithmic", "Trigonometric", "Transformations"], concepts: ["Functions relate variables", "Types have characteristics", "Transformations modify", "Graphs visualize"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Vectors", "Lines", "Circles", "Trigonometric identities", "Solving triangles", "3D geometry"], concepts: ["Geometry studies space", "Vectors represent direction", "Trigonometry solves triangles", "Identities simplify"] },
            { no: 4, title: "Calculus", topics: ["Limits", "Differentiation", "Integration", "Applications", "Differential equations"], concepts: ["Calculus studies change", "Differentiation finds rates", "Integration finds areas", "Equations model"] },
            { no: 5, title: "Statistics and Probability", topics: ["Data", "Distributions", "Hypothesis testing", "Correlation", "Probability", "Inference"], concepts: ["Statistics analyzes data", "Distributions describe", "Testing validates", "Probability predicts"] },
        ]
    },
    dpArtsClass12: {
        title: "The Arts", icon: "🎨", board: "IB DP",
        textbook: "IB Diploma Programme - Group 6 (Class 12)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements and principles", "Techniques", "Art history", "Criticism", "Creative process"], concepts: ["Elements build art", "Techniques create", "History informs", "Process drives creation"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Analysis", "Context"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "Context informs"] },
            { no: 3, title: "Theatre", topics: ["Performance", "Dramatic text", "Theatre traditions", "Directing", "Design"], concepts: ["Theatre performs", "Texts guide", "Traditions vary", "Design creates"] },
            { no: 4, title: "Film", topics: ["Film language", "Narrative", "Genre", "Technique", "Context"], concepts: ["Film uses language", "Narrative tells stories", "Genre classifies", "Technique creates"] },
            { no: 5, title: "Dance", topics: ["Movement", "Choreography", "Performance", "Context", "Appreciation"], concepts: ["Dance moves", "Choreography structures", "Performance communicates", "Context informs"] },
        ]
    },
    dpCoreClass12: {
        title: "DP Core", icon: "⭐", board: "IB DP",
        textbook: "IB Diploma Programme - Core (Class 12)",
        chapters: [
            { no: 1, title: "Theory of Knowledge (TOK)", topics: ["Knowledge questions", "Ways of knowing", "Areas of knowledge", "Bias", "Justification"], concepts: ["TOK questions knowledge", "Ways of knowing differ", "Areas organize", "Bias affects"] },
            { no: 2, title: "Extended Essay (EE)", topics: ["Research question", "Methodology", "Analysis", "Conclusion", "Academic honesty"], concepts: ["EE develops research", "Question guides", "Methodology validates", "Academic honesty matters"] },
            { no: 3, title: "Creativity, Activity, Service (CAS)", topics: ["Creativity", "Activity", "Service", "Reflection", "Learning outcomes"], concepts: ["CAS develops whole person", "Creativity expresses", "Activity builds health", "Service contributes"] },
        ]
    },
    // End of syllabus database
    // ==================== ICSE CLASS 1 ====================
    icseMathClass1: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 1 (R.S. Aggarwal / Together with)",
        chapters: [
            { no: 1, title: "Numbers 1 to 9", topics: ["Counting 1 to 9", "Number names and numerals", "Comparing quantities", "More than, less than, equal to"], concepts: ["Numbers tell us how many", "Counting matches objects to numbers", "Comparing decides which is more or fewer", "Symbols >, <, = compare quantities", "One-to-one correspondence"] },
            { no: 2, title: "Addition", topics: ["Adding 1, 2, 3 to a number", "Addition using objects", "Addition facts up to 9", "Simple word problems"], concepts: ["Addition means putting together", "The plus sign (+) means add", "Order does not change the sum", "Addition can be shown with pictures", "Word problems need careful reading"] },
            { no: 3, title: "Subtraction", topics: ["Taking away", "Subtraction facts up to 9", "Relationship between addition and subtraction", "Simple word problems"], concepts: ["Subtraction means taking away", "The minus sign (−) means subtract", "Subtraction is the opposite of addition", "We can check subtraction with addition", "Word problems show what to subtract"] },
            { no: 4, title: "Numbers 10 to 20", topics: ["Counting 10 to 20", "Number names", "Before, after, between", "Ordering numbers"], concepts: ["Numbers after 9 continue the counting sequence", "Each number comes after the previous one", "Between means in the middle of two numbers", "Ordering arranges numbers from small to large", "Number line helps count forward and backward"] },
            { no: 5, title: "Shapes and Patterns", topics: ["2D shapes", "3D shapes", "Sorting shapes", "Creating patterns"], concepts: ["A shape is the outline of an object", "2D shapes are flat; 3D shapes are solid", "Objects around us have different shapes", "Patterns repeat in a rule", "Sorting groups similar objects"] },
            { no: 6, title: "Measurement", topics: ["Long and short", "Heavy and light", "Tall and small", "Comparing lengths"], concepts: ["Measurement compares sizes and weights", "Longer objects have more length", "Heavier objects weigh more", "We compare directly by placing together", "Everyday objects help estimate size"] },
            { no: 7, title: "Time and Days", topics: ["Reading o'clock", "Days of the week", "Morning, afternoon, evening", "Sequence of activities"], concepts: ["A day has 24 hours", "Clock has hour and minute hands", "A week has 7 days in fixed order", "Activities happen in daily order", "Morning, afternoon, evening divide the day"] },
            { no: 8, title: "Money", topics: ["Coins and notes", "Counting money", "Simple transactions"], concepts: ["Money is used to buy things", "Coins and notes have different values", "We count money to know total value", "Buying and selling are money transactions", "Saving money is important"] }
        ]
    },
    icseEngLangClass1: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 1",
        chapters: [
            { no: 1, title: "Listening and Speaking", topics: ["Listening to stories", "Saying rhymes", "Pronunciation", "Simple conversations"], concepts: ["Listening builds comprehension", "Rhymes improve fluency", "Pronunciation makes speech clear", "Conversations build confidence", "Speaking practices language"] },
            { no: 2, title: "Reading", topics: ["Reading simple words", "Reading short sentences", "Picture reading", "Reading aloud"], concepts: ["Reading decodes written words", "Sentences express complete ideas", "Pictures give context", "Reading aloud improves fluency", "Practice builds reading skill"] },
            { no: 3, title: "Writing", topics: ["Tracing letters", "Writing letters", "Writing words", "Writing simple sentences"], concepts: ["Writing records language", "Letters form words", "Words form sentences", "Handwriting needs practice", "Sentences start with a capital"] },
            { no: 4, title: "Nouns", topics: ["Naming words", "Names of people, animals, places", "Common nouns", "Proper nouns"], concepts: ["A noun is a naming word", "Nouns name people, animals, places, things", "Proper nouns begin with a capital", "Common nouns are general names", "Nouns are the building blocks of sentences"] },
            { no: 5, title: "Pronouns", topics: ["I, you, he, she, it", "We, they", "Replacing nouns", "Simple sentences"], concepts: ["A pronoun replaces a noun", "I refers to the speaker", "He/she/it refer to others", "Pronouns avoid repetition", "Pronouns make sentences shorter"] },
            { no: 6, title: "Verbs", topics: ["Action words", "Doing words", "is, am, are", "Simple sentences"], concepts: ["A verb is an action or doing word", "Verbs tell what someone does", "is, am, are are helping verbs", "Every sentence has a verb", "Verbs make sentences complete"] },
            { no: 7, title: "Adjectives", topics: ["Describing words", "Colour, size, number", "Simple descriptions"], concepts: ["An adjective describes a noun", "Adjectives tell colour, size, number", "Adjectives make sentences interesting", "We use adjectives to describe", "Adjectives come before or after nouns"] },
            { no: 8, title: "Alphabet and Phonics", topics: ["A to Z", "Sounds of letters", "Letter formation", "Simple word building"], concepts: ["The alphabet has 26 letters", "Each letter has a sound", "Letters form words", "Phonics links sounds to letters", "Reading starts with phonics"] }
        ]
    },
    icseHindiClass1: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 1 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "व्यंजन और स्वर", topics: ["क, ख, ग घ", "अ, आ, इ, ई", "व्यंजन माला", "स्वर माला"], concepts: ["व्यंजन और स्वर मिलकर अक्षर बनते हैं", "स्वर बिना व्यंजन नहीं बोले जा सकते", "वर्णमाला स पढ़ना सीखते हैं", "अक्षरों स शब्द बनते हैं", "नियमित अभ्यास स लिखना सीखते हैं"] },
            { no: 2, title: "मेरा परिवार", topics: ["परिवार के सदस्य", "संबंध", "पठन और लिखन"], concepts: ["परिवार हमारा सहारा है", "संबंध प्यार स बनते हैं", "पठन स ज्ञान मिलता है", "लिखन स अभिव्यक्ति होती है", "सभी सदस्य एक-दूसरे की मदद करते हैं"] },
            { no: 3, title: "हमारा शरीर", topics: ["शरीर के अंग", "अंगों के काम", "स्वच्छता"], concepts: ["शरीर के अंग अलग-अलग काम करते हैं", "आंख स देखते हैं, कान स सुनते हैं", "स्वच्छता सार्वजनिक स्वास्थ्य है", "शरीर की रक्षा ज़रूरी है", "संतुलित आहार स्वास्थ्य के लिए ज़रूरी है"] },
            { no: 4, title: "खान-पान", topics: ["खाने की वस्तुएँ", "फल और सब्जियाँ", "स्वस्थ खाना"], concepts: ["खाना हमें ऊर्जा देता है", "फल और सब्जियाँ स्वस्थ हैं", "संतुलित आहार ज़रूरी है", "खाने स पहले हाथ धोन चाहिए", "पानी शरीर के लिए ज़रूरी है"] },
            { no: 5, title: "पक्षी", topics: ["आम पक्षी", "पक्षियों का घोंसला", "पक्षी और उनका भोजन"], concepts: ["पक्षी उड़ते हैं", "पक्षी घोंसला बनाते हैं", "पक्षी अलग-अलग भोजन खाते हैं", "पक्षी पर्यावरण का हिस्सा हैं", "पक्षियों की रक्षा करनी चाहिए"] },
            { no: 6, title: "जानवर", topics: ["खेत के जानवर", "जंगल के जानवर", "जानवरों की आवाज"], concepts: ["जानवरों के दो प्रकार हैं", "घरेलू जानवर हमें उपयोग देते हैं", "जंगली जानवर खतरनाक हो सकते हैं", "हर जानवर की आवाज अलग है", "जानवरों की देखभाल करनी चाहिए"] },
            { no: 7, title: "रंग", topics: ["मुख्य रंग", "विभिन्न वस्तुओँ के रंग"], concepts: ["रंग वस्तुओँ को सुन्दर बनाते हैं", "मुख्य रंग लाल, पीला, नीला हैं", "हरी वस्तु हेरे रंग की होती है", "रंगों का मिलन नए रंग देता है", "रंग हमें वस्तुओँ को पहचानने में मदद करते हैं"] },
            { no: 8, title: "गिनती", topics: ["1 से 20 तक गिनती", "संख्याएँ और शब्द"], concepts: ["गिनती संख्याओँ स की जाती है", "हर संख्या का शब्द होता है", "गिनती स मान जानते हैं", "संख्याएँ दैनिक जीवन में उपयोगी हैं", "गिनती स गणित की नींव रखती है"] }
        ]
    },
    icseMathClass2: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 2 (R.S. Aggarwal / Together with)",
        chapters: [
            { no: 1, title: "Numbers Up to 99", topics: ["Counting 1-99", "Number names", "Comparing numbers", "Ordering numbers", "Before/after/between"], concepts: ["Two-digit numbers have tens and ones", "Place value determines a digit's worth", "Comparing uses >, <, = symbols", "Ordering arranges numbers sequentially", "Number patterns help count efficiently"] },
            { no: 2, title: "Addition", topics: ["Adding 2-digit numbers", "Addition with carry-over", "Word problems", "Adding three numbers"], concepts: ["Addition combines quantities", "Carry-over occurs when ones exceed 9", "Column addition aligns place values", "Word problems apply addition to real life", "Order does not affect the sum"] },
            { no: 3, title: "Subtraction", topics: ["Subtracting 2-digit numbers", "Subtraction with borrowing", "Word problems", "Missing numbers"], concepts: ["Subtraction finds the difference", "Borrowing is needed when ones are insufficient", "Addition checks subtraction accuracy", "Missing number problems use inverse operations", "Real-life situations require subtraction"] },
            { no: 4, title: "Time", topics: ["Days, weeks, months", "Reading clock (hour hand)", "Morning/afternoon/night", "Sequence of events"], concepts: ["Time is measured in standard units", "Clock has 12 hours and 60 minutes", "Day divides into morning, afternoon, night", "Events follow a chronological order", "Calendars track dates and days"] },
            { no: 5, title: "Measurement", topics: ["Length - long/short", "Weight - heavy/light", "Capacity - full/empty", "Comparing quantities"], concepts: ["Measurement compares physical quantities", "Length is measured in standard units", "Weight indicates heaviness", "Capacity measures how much a container holds", "Comparison helps estimate and order"] },
            { no: 6, title: "Money", topics: ["Coins and notes up to 100", "Adding money", "Subtracting money", "Simple shopping"], concepts: ["Money facilitates buying and selling", "Coins and notes have denominations", "Adding money gives total cost", "Subtracting money calculates change", "Budgeting teaches financial responsibility"] },
            { no: 7, title: "Shapes", topics: ["2D shapes", "3D shapes", "Sides and corners", "Patterns with shapes"], concepts: ["2D shapes are flat with sides and corners", "3D shapes have faces, edges, and vertices", "Shapes are classified by properties", "Patterns repeat using shapes", "Geometry studies shapes and their properties"] },
            { no: 8, title: "Data Handling", topics: ["Tally marks", "Pictographs", "Reading charts", "Sorting data"], concepts: ["Data is organized information", "Tally marks count in groups of five", "Pictographs represent data visually", "Charts help interpret information", "Sorting groups similar data together"] }
        ]
    },
    icseEngLangClass2: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 2",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading short passages", "Answering questions", "Finding information", "Reading aloud"], concepts: ["Reading builds vocabulary", "Comprehension means understanding", "Questions check understanding", "Information is found in text", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Writing sentences", "Writing short paragraphs", "Picture composition", "Letter writing (basic)"], concepts: ["Sentences express complete ideas", "Paragraphs group related sentences", "Pictures inspire writing", "Letters have a format", "Writing practices hand-eye coordination"] },
            { no: 3, title: "Nouns and Pronouns", topics: ["Common and proper nouns", "Singular and plural", "Pronouns (I, you, he, she)", "Using pronouns"], concepts: ["Nouns name people, places, things", "Proper nouns begin with a capital", "Plural adds s or es", "Pronouns replace nouns", "Agreement between noun and pronoun"] },
            { no: 4, title: "Verbs and Tenses", topics: ["Action words", "Present tense", "Past tense", "Future tense"], concepts: ["A verb shows action or state", "Tense shows when an action happens", "Present is now, past is before, future is later", "Verbs change form with tense", "Every sentence has a verb"] },
            { no: 5, title: "Adjectives", topics: ["Describing words", "Qualitative adjectives", "Numbers and colours", "Using adjectives"], concepts: ["Adjectives describe nouns", "They tell quality, number, colour", "Adjectives make writing vivid", "Adjectives precede or follow nouns", "Comparison uses -er, -est"] },
            { no: 6, title: "Articles", topics: ["a, an, the", "Using a and an", "Using the", "Examples"], concepts: ["Articles come before nouns", "a is used before consonant sounds", "an is used before vowel sounds", "the is used for specific things", "Articles limit the meaning of nouns"] },
            { no: 7, title: "Prepositions", topics: ["in, on, under", "before, after, between", "Position words", "Simple sentences"], concepts: ["Prepositions show position or direction", "in, on, under show place", "before, after show time", "Prepositions link words", "They make meaning clear"] },
            { no: 8, title: "Poetry and Rhymes", topics: ["Reading poems", "Rhyming words", "Rhythm", "Recitation"], concepts: ["Poetry expresses feelings", "Rhyming words sound alike", "Rhythm gives music to poems", "Recitation builds confidence", "Poems use imagery"] }
        ]
    },
    icseHindiClass2: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 2 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "पठन और रचन"], concepts: ["परिवार सामाजिक संपर्क है", "संबंध प्यार और समर्पण स बनते हैं", "पठन स ज्ञान वृद्धि होती है", "रचन स अभिव्यक्ति होती है", "सामूहिक जीवन सहयोग स चलता है"] },
            { no: 2, title: "हमारा शरीर", topics: ["शरीर के अंग", "काम", "स्वच्छता"], concepts: ["शरीर के अंग विशेष कार्य करते हैं", "स्वस्थ शरीर स्वस्थ मन का आधार है", "स्वच्छता स रोग निवारण होता है", "शरीर की देखभाल ज़रूरी है", "अभ्यास स शरीर मजबूत होता है"] },
            { no: 3, title: "खान-पान", topics: ["भोजन", "फल-सब्जियाँ", "स्वस्थ भोजन"], concepts: ["भोजन ऊर्जा का स्रोत है", "संतुलित आहार स्वस्थता देता है", "फल और सब्जियाँ पोषण स भरपूर हैं", "समय पर खाना सेहत के लिए अहम है", "पानी शरीर के लिए आवश्यक है"] },
            { no: 4, title: "पशु-पंछी", topics: ["घरेलू पशु", "पंछी", "आवाज"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "घरेलू पशु मानव की सेवा करते हैं", "हर पशु की आवाज अलग होती है", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को कई उपयोग मिलते हैं"] },
            { no: 5, title: "खेल-कूद", topics: ["खेल", "खेल के उपकरण", "शारीरिक गतिविधि"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिक्हती है", "नियमित व्यायाम सेहत के लिए अहम है", "खेल कौशल और रणनीति की आवश्यकता है", "खेल में मज़ा और सिकहन दोनों होते हैं"] },
            { no: 6, title: "मौसम", topics: ["गरमी, सरदी, बरसात", "मौसम के कपड़े"], concepts: ["मौसम बदलते रहते हैं", "हर ऋतु की खूबी अलग होती है", "मौसम के अनुरूप कपड़े पहनने चाहिए", "मौसम कृषि और जीवन पर प्रभाव डालता है", "प्रकृति की सुन्दरता मौसम स दिखती है"] },
            { no: 7, title: "रंग और आकृतियाँ", topics: ["रंग", "आकृतियाँ", "पहचान"], concepts: ["रंग वस्तुओँ को सुन्दर बनाते हैं", "आकृतियाँ वस्तुओँ की पहचान हैं", "विभिन्न रंग अलग-अलग होते हैं", "आकृतियाँ गणित का आधार हैं", "पहचान सीखना मज़ेदार है"] },
            { no: 8, title: "गिनती", topics: ["20 से 100 तक गिनती", "संख्याएँ"], concepts: ["गिनती संख्याओँ स की जाती है", "हर संख्या का शब्द होता है", "गिनती स मान जानते हैं", "संख्याएँ दैनिक जीवन में उपयोगी हैं", "गिनती स गणित की नींव रखती है"] }
        ]
    },
    // ==================== ICSE CLASS 3 ====================
    icseMathClass3: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 3 (R.S. Aggarwal / Together with)",
        chapters: [
            { no: 1, title: "Numbers Up to 999", topics: ["Counting 1-999", "Place value (hundreds, tens, ones)", "Comparing numbers", "Expanded form"], concepts: ["Three-digit numbers have hundreds, tens, ones", "Place value determines digit worth", "Comparing starts from the highest place", "Expanded form shows place value", "Number patterns build logic"] },
            { no: 2, title: "Addition", topics: ["3-digit addition", "Addition with carry", "Word problems", "Estimation"], concepts: ["Addition combines quantities", "Carry-over occurs when sum exceeds 9", "Estimation gives approximate answers", "Word problems apply math to real life", "Column method aligns place values"] },
            { no: 3, title: "Subtraction", topics: ["3-digit subtraction", "Subtraction with borrowing", "Word problems"], concepts: ["Subtraction finds the difference", "Borrowing is needed when digit is smaller", "Addition verifies subtraction", "Word problems require careful reading", "Regrouping changes place values"] },
            { no: 4, title: "Multiplication", topics: ["Introduction to multiplication", "Tables 2-9", "Multiplying 2-digit by 1-digit", "Word problems"], concepts: ["Multiplication is repeated addition", "Tables speed up calculation", "Multiplying by 10 adds a zero", "Word problems apply multiplication", "Order does not change the product"] },
            { no: 5, title: "Division", topics: ["Introduction to division", "Division as sharing", "Division tables", "Simple division"], concepts: ["Division is sharing equally", "Division is the inverse of multiplication", "Remainder is what is left over", "Tables help divide quickly", "Division distributes quantities"] },
            { no: 6, title: "Time", topics: ["Reading clock (hours and minutes)", "AM and PM", "Days, weeks, months, years", "Calendar"], concepts: ["Clock measures hours and minutes", "AM is before noon, PM after", "Time units are standardized", "Calendar tracks dates and events", "Duration measures time elapsed"] },
            { no: 7, title: "Money", topics: ["Adding and subtracting money", "Making bills", "Shopping word problems"], concepts: ["Money facilitates transactions", "Bills record purchases", "Adding money gives total cost", "Subtracting money calculates change", "Budgeting teaches financial planning"] },
            { no: 8, title: "Measurement", topics: ["Length (cm, m)", "Weight (kg, g)", "Capacity (L, mL)", "Converting units"], concepts: ["Standard units ensure accurate measurement", "1 m = 100 cm, 1 kg = 1000 g", "Converting units requires multiplication/division", "Measurement is used in daily life", "Tools measure different quantities"] },
            { no: 9, title: "Shapes and Space", topics: ["2D and 3D shapes", "Sides and corners", "Symmetry", "Patterns"], concepts: ["2D shapes are flat, 3D shapes are solid", "Symmetry means matching halves", "Patterns repeat in a rule", "Shapes are classified by properties", "Space is the area objects occupy"] },
            { no: 10, title: "Data Handling", topics: ["Tally marks", "Pictographs", "Bar graphs", "Reading charts"], concepts: ["Data is organized information", "Tally marks count in groups of five", "Graphs represent data visually", "Charts help interpret information", "Data analysis reveals patterns"] }
        ]
    },
    icseEngLangClass3: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 3",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading passages", "Answering questions", "Inference", "Vocabulary from context"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Inference goes beyond the text", "Context clues reveal meaning", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Paragraph writing", "Letter writing", "Story writing", "Description"], concepts: ["Paragraphs have a topic sentence", "Letters follow a format", "Stories have a plot", "Description uses sensory details", "Writing organizes thoughts"] },
            { no: 3, title: "Nouns", topics: ["Common, proper, collective", "Singular and plural", "Gender", "Cases"], concepts: ["Nouns name people, places, things", "Collective nouns name groups", "Plurals change in different ways", "Gender shows male/female", "Cases show relationship"] },
            { no: 4, title: "Pronouns", topics: ["Personal, possessive, reflexive", "Using pronouns correctly", "Agreement"], concepts: ["Pronouns replace nouns", "Possessive pronouns show ownership", "Reflexive pronouns refer back", "Pronouns agree with their antecedents", "Pronouns avoid repetition"] },
            { no: 5, title: "Verbs and Tenses", topics: ["Present, past, future", "Helping verbs", "Regular and irregular verbs", "Subject-verb agreement"], concepts: ["Tense shows time of action", "Helping verbs support main verbs", "Irregular verbs change form", "Subject and verb must agree", "Verbs are the heart of sentences"] },
            { no: 6, title: "Adjectives and Adverbs", topics: ["Describing words", "Degrees of comparison", "Adverbs of manner, time, place"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Comparison uses -er, -est or more, most", "Adverbs add detail", "Both enrich sentences"] },
            { no: 7, title: "Prepositions and Conjunctions", topics: ["Prepositions of place, time", "Conjunctions (and, but, or)", "Linking words"], concepts: ["Prepositions show relationships", "Conjunctions join words and sentences", "and adds, but contrasts, or chooses", "Linking words improve flow", "They clarify meaning"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems", "Reading stories", "Appreciation", "Recitation"], concepts: ["Poetry uses rhythm and rhyme", "Stories have characters and plot", "Appreciation develops aesthetic sense", "Recitation builds confidence", "Literature enriches language"] }
        ]
    },
    icseEngLitClass3: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Book 3 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems", "Rhyme and rhythm", "Imagery", "Meaning"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Meaning lies beneath words", "Poetry enriches language"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories", "Characters", "Plot", "Moral"], concepts: ["Stories have characters", "Plot is the sequence of events", "Moral teaches a lesson", "Stories entertain and educate", "Reading builds empathy"] },
            { no: 3, title: "Fables and Folktales", topics: ["Animal stories", "Moral lessons", "Cultural stories", "Retelling"], concepts: ["Fables use animals to teach", "Morals guide behaviour", "Folktales preserve culture", "Retelling improves memory", "Stories pass down wisdom"] },
            { no: 4, title: "Plays (Drama)", topics: ["Reading scripts", "Dialogue", "Characters", "Staging"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 5, title: "Prose Passages", topics: ["Reading passages", "Main idea", "Details", "Vocabulary"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Reading builds knowledge"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions", "Personal response", "Drawing inferences", "Writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass3: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 3 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "व्यंजन और संधि", topics: ["संधि के भेद", "संधि वियोजन", "उदाहरण", "अभ्यास"], concepts: ["संधि स शब्द जुड़ते हैं", "संधि वियोजन स समझ आता है", "उदाहरण स नियम समझते हैं", "अभ्यास स दक्षता बढ़ती है", "संधि व्याकरण का महत्वपूर्ण हिस्सा है"] },
            { no: 2, title: "जानपद", topics: ["गद्य", "पठन", "रचन"], concepts: ["जानपद संस्कृति का हिस्सा है", "गद्य स संचार होता है", "पठन स ज्ञान वृद्धि होती है", "रचन स अभिव्यक्ति होती है", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 3, title: "बालगोबिन भगत", topics: ["कहानी", "पठन", "समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता है", "समझ स सार निकलता है", "अनुभव जीवन की सबसे बड़ी पढ़ाई है"] },
            { no: 4, title: "खेल-कूद", topics: ["खेल", "शारीरिक गतिविधि"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिक्हती है", "नियमित व्यायाम सेहत के लिए अहम है", "खेल कौशल और रणनीति की आवश्यकता है", "खेल में मज़ा और सिकहन दोनों होते हैं"] },
            { no: 5, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "उनके गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती है", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 6, title: "खान-पान", topics: ["भोजन", "स्वस्थ आहार"], concepts: ["भोजन ऊर्जा का स्रोत है", "संतुलित आहार स्वस्थता देता है", "समय पर खाना सेहत के लिए अहम है", "पानी शरीर के लिए आवश्यक है", "भोजन बर्बाद न करना चाहिए"] },
            { no: 7, title: "मौसम", topics: ["मौसम", "ऋतुएँ"], concepts: ["मौसम बदलते रहते हैं", "हर ऋतु की खूबी अलग होती है", "मौसम कृषि और जीवन पर प्रभाव डालता है", "प्रकृति की सुंदरता मौसम स दिखती है", "मौसम के अनुरूप जीवन चलता है"] },
            { no: 8, title: "संस्कृति", topics: ["भारतीय संस्कृति", "त्योहार"], concepts: ["भारतीय संस्कृति समृद्ध है", "त्योहार आनंद और एकता लाते हैं", "संस्कृति परम्परा को जीवित रखती है", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए"] }
        ]
    },
    icseHindiClass3Lit: {
        title: "Hindi Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Literature Book 3",
        chapters: [
            { no: 1, title: "कविताएँ", topics: ["पठन", "अर्थ", "छंद", "सौंदर्य"], concepts: ["कविताएँ भाव व्यक्त करती हैं", "छंद कविता को संगीतमय बनाता है", "अर्थ समझना ज़रूरी है", "सौंदर्यबोध विकसित होता है", "कविता स प्रेरणा मिलती है"] },
            { no: 2, title: "कहानियाँ", topics: ["पठन", "चरित्र", "कथानक", "संदेश"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "चरित्र कहानी को जीवित करते हैं", "कथानक घटनाओँ का क्रम है", "संदेश जीवन में काम आता है", "पठन स कल्पनाशक्ति बढ़ती है"] },
            { no: 3, title: "नाटक", topics: ["पठन", "संवाद", "पात्र", "रंगमंच"], concepts: ["नाटक प्रदर्शन के लिए होता है", "संवाद चरित्र दिखाते हैं", "पात्र कथा आगे बढ़ाते हैं", "रंगमंच नाटक को जीवित करता है", "नाटक स जीवन की सीख मिलती है"] }
        ]
    },
    icseEvsClass3: {
        title: "EVS", icon: "🌱", board: "ICSE",
        textbook: "ICSE Environmental Studies Class 3",
        chapters: [
            { no: 1, title: "Family and Friends", topics: ["Family relationships", "Joint family", "Family changes"], concepts: ["Family is the primary social unit", "Relationships define roles and responsibilities", "Joint families have multiple generations", "Families change over time", "Love and cooperation bind families"] },
            { no: 2, title: "Food We Eat", topics: ["Food from plants and animals", "Regional food", "Food waste"], concepts: ["Food provides energy and nutrients", "Different regions have different cuisines", "Food comes from plants and animals", "Wasting food is wrong", "Balanced diet ensures health"] },
            { no: 3, title: "Shelter", topics: ["Types of houses", "Materials used", "Furniture"], concepts: ["Shelter protects from weather and danger", "Houses are made of different materials", "Furniture makes homes comfortable", "Clean homes prevent disease", "Homes reflect culture and climate"] },
            { no: 4, title: "Water", topics: ["Sources of water", "Water cycle (basic)", "Saving water"], concepts: ["Water is essential for all living things", "Water comes from rivers, wells, rain", "Water cycle circulates water on Earth", "We must save water", "Clean water prevents disease"] },
            { no: 5, title: "Plants", topics: ["Parts of plants", "Uses of plants", "Growing plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants give us oxygen, food, and shelter", "Plants need water, sunlight, and soil", "Growing plants teaches responsibility", "We must protect plants"] },
            { no: 6, title: "Animals", topics: ["Domestic and wild", "Animal care", "Endangered animals"], concepts: ["Domestic animals live with humans", "Wild animals live in natural habitats", "Animals need food, water, and shelter", "Endangered animals need protection", "We should treat animals kindly"] },
            { no: 7, title: "Transport and Communication", topics: ["Modes of transport", "Communication methods", "Mail and telephone"], concepts: ["Transport connects places", "Communication shares information", "Technology has improved transport and communication", "Different modes serve different needs", "Communication builds relationships"] },
            { no: 8, title: "Work We Do", topics: ["Different professions", "Community helpers", "Respecting work"], concepts: ["Different jobs serve society", "Community helpers make life easier", "All work is important and respectable", "Hard work leads to success", "Cooperation builds community"] }
        ]
    },
    // ==================== ICSE CLASS 4 ====================
    icseMathClass4: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 4 (R.S. Aggarwal / Together with)",
        chapters: [
            { no: 1, title: "Numbers Up to 99999", topics: ["Place value (ten thousands)", "Reading and writing large numbers", "Comparing numbers", "Expanded form"], concepts: ["Five-digit numbers have ten thousands place", "Place value determines digit worth", "Comparing starts from highest place value", "Expanded form breaks down numbers", "Large numbers are used in real life"] },
            { no: 2, title: "Addition and Subtraction", topics: ["4 and 5 digit addition", "Subtraction with borrowing", "Word problems", "Estimation"], concepts: ["Addition combines quantities", "Subtraction finds the difference", "Borrowing is needed when digit is smaller", "Estimation gives approximate answers", "Word problems apply math to real life"] },
            { no: 3, title: "Multiplication", topics: ["Tables 2-20", "Multiplying 3 and 4 digit numbers", "Word problems", "Properties of multiplication"], concepts: ["Multiplication is repeated addition", "Tables speed up calculation", "Properties: commutative, associative, distributive", "Multiplying by 10, 100 adds zeros", "Word problems apply multiplication"] },
            { no: 4, title: "Division", topics: ["Division of large numbers", "Division with remainder", "Word problems", "Relationship between multiplication and division"], concepts: ["Division is sharing equally", "Remainder is what is left over", "Division is the inverse of multiplication", "Dividend = divisor × quotient + remainder", "Word problems apply division"] },
            { no: 5, title: "Fractions", topics: ["Introduction to fractions", "Types of fractions", "Equivalent fractions", "Adding and subtracting fractions"], concepts: ["A fraction represents a part of a whole", "Numerator is the top, denominator is the bottom", "Equivalent fractions represent the same value", "Like fractions have the same denominator", "Fractions are used in daily life"] },
            { no: 6, title: "Decimals", topics: ["Introduction to decimals", "Reading and writing decimals", "Converting fractions to decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Tenths and hundredths are decimal places", "Decimals are used in money and measurement", "Converting fractions to decimals uses division"] },
            { no: 7, title: "Money", topics: ["Adding and subtracting money", "Bills and invoices", "Budgeting"], concepts: ["Money facilitates transactions", "Bills record purchases", "Adding money gives total cost", "Budgeting teaches financial planning", "Saving money is important"] },
            { no: 8, title: "Measurement", topics: ["Length, weight, capacity conversions", "Perimeter of shapes", "Area (basic)"], concepts: ["Standard units ensure accurate measurement", "Perimeter is the distance around a shape", "Area is the space inside a shape", "Converting units requires multiplication/division", "Measurement is used in construction and daily life"] },
            { no: 9, title: "Time", topics: ["24-hour clock", "Duration", "Calendar calculations"], concepts: ["24-hour clock runs from 00:00 to 23:59", "Duration is the time between two events", "Calendar tracks dates and events", "Time zones exist for different regions", "Time management is important"] },
            { no: 10, title: "Data Handling", topics: ["Pictographs", "Bar graphs", "Reading and interpreting data"], concepts: ["Data is organized information", "Graphs represent data visually", "Bar graphs compare quantities", "Reading charts reveals patterns", "Data analysis supports decision-making"] }
        ]
    },
    icseEngLangClass4: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 4",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading passages", "Answering questions", "Inference", "Vocabulary"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Inference goes beyond the text", "Context clues reveal meaning", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Paragraph writing", "Letter writing (formal/informal)", "Story writing", "Report writing"], concepts: ["Paragraphs have a topic sentence", "Letters follow a format", "Stories have a plot", "Reports are factual", "Writing organizes thoughts"] },
            { no: 3, title: "Nouns and Pronouns", topics: ["Types of nouns", "Plurals (irregular)", "Pronoun types", "Agreement"], concepts: ["Nouns name people, places, things", "Plurals change in different ways", "Pronouns replace nouns", "Pronouns agree with antecedents", "Both are essential parts of speech"] },
            { no: 4, title: "Verbs and Tenses", topics: ["All tenses", "Active and passive", "Subject-verb agreement", "Modal verbs"], concepts: ["Tense shows time of action", "Voice shows who performs the action", "Subject and verb must agree", "Modals express ability, permission, obligation", "Verbs are the heart of sentences"] },
            { no: 5, title: "Adjectives and Adverbs", topics: ["Degrees of comparison", "Adverbs of manner, time, place, degree", "Using adjectives and adverbs"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs, adjectives, other adverbs", "Comparison uses -er, -est or more, most", "Adverbs add detail", "Both enrich sentences"] },
            { no: 6, title: "Prepositions, Conjunctions and Interjections", topics: ["Prepositions", "Conjunctions", "Interjections", "Linking words"], concepts: ["Prepositions show relationships", "Conjunctions join words and sentences", "Interjections express emotion", "Linking words improve flow", "They clarify meaning"] },
            { no: 7, title: "Direct and Indirect Speech", topics: ["Changing speech", "Tense changes", "Pronoun changes", "Reporting verbs"], concepts: ["Direct speech quotes exact words", "Indirect speech reports meaning", "Tense changes in indirect speech", "Pronouns change according to context", "Reporting verbs introduce speech"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems", "Reading stories", "Appreciation", "Recitation"], concepts: ["Poetry uses rhythm and rhyme", "Stories have characters and plot", "Appreciation develops aesthetic sense", "Recitation builds confidence", "Literature enriches language"] }
        ]
    },
    icseEngLitClass4: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Book 4 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems", "Rhyme and rhythm", "Imagery", "Figures of speech"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Poetry enriches language"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories", "Characters", "Plot", "Theme"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Reading builds empathy"] },
            { no: 3, title: "Fables and Folktales", topics: ["Animal stories", "Moral lessons", "Cultural stories", "Retelling"], concepts: ["Fables use animals to teach", "Morals guide behaviour", "Folktales preserve culture", "Retelling improves memory", "Stories pass down wisdom"] },
            { no: 4, title: "Plays (Drama)", topics: ["Reading scripts", "Dialogue", "Characters", "Staging"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 5, title: "Prose Passages", topics: ["Reading passages", "Main idea", "Details", "Vocabulary"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Reading builds knowledge"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions", "Personal response", "Drawing inferences", "Writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass4: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 4 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "चिड़िया का डेरा", topics: ["कहानी", "पठन", "रचन"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती है", "रचन स अभिव्यक्ति होती है", "पक्षी प्रकृति का हिस्सा हैं", "साहित्य स मानवीय मूल्य सिख्कते हैं"] },
            { no: 2, title: "अकबर और बीरबल", topics: ["कहानी", "समझ", "लखन"], concepts: ["अकबर न्यायी शासक थे", "बीरबल चतुर और वद्वान थे", "कहानियाँ समस्या सामान हल सिख्ाती हैं", "पठन स ज्ञान वृद्ि होती ह", "बुद्ि स कठिन समस्याएँ हल होती ह"] },
            { no: 3, title: "मेरा परवर", topics: ["परवर", "संबंध", "रचन"], concepts: ["परवर सामाजक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "रचन स अभिव्यक्ति होती ह", "परवर में सहयोग ज़रूरी ह", "सभी सदस्य एक-दूसरे की मदद करते ह"] },
            { no: 4, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 5, title: "खेल-कूद", topics: ["खेल", "ओलंपक", "भारतीय खेल"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिख्कती ह", "ओलंपक विश्व का बड़ा खेल है", "भारतीय खेल अलग-अलग हैं", "नियमित व्यायाम सेहत के लिए अहम ह"] },
            { no: 6, title: "विज्ञान", topics: ["विज्ञान की खोजें", "आविष्कार"], concepts: ["विज्ञान जीवन को आसान बनाता ह", "आविष्कार सुविधा देते हैं", "खोजें ज्ञान वृद्ि करती हैं", "विज्ञान का उपयोग सभी क्षेत्रों में होता ह", "नवीनता स विकास होता ह"] },
            { no: 7, title: "संस्कृति", topics: ["भारतीय संस्कृति", "त्योहार"], concepts: ["भारतीय संस्कृति समृद्ि है", "त्योहार आनंद और एकता लाते हैं", "संस्कृति परम्परा को जीवित रखती ह", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए"] }
        ]
    },
    icseEvsClass4: {
        title: "EVS", icon: "🌱", board: "ICSE",
        textbook: "ICSE Environmental Studies Class 4",
        chapters: [
            { no: 1, title: "Going to School", topics: ["Types of schools", "School life", "Importance of education"], concepts: ["Schools provide formal education", "Education empowers individuals", "Different schools have different facilities", "Teachers guide students", "Education leads to a better future"] },
            { no: 2, title: "Food and Health", topics: ["Balanced diet", "Food hygiene", "Diseases"], concepts: ["Balanced diet includes all nutrients", "Food hygiene prevents disease", "Diseases can be prevented", "Health is wealth", "Clean food and water are essential"] },
            { no: 3, title: "Water", topics: ["Water sources", "Water purification", "Water conservation"], concepts: ["Water is essential for life", "Water comes from various sources", "Water must be purified before use", "We must conserve water", "Water scarcity is a global issue"] },
            { no: 4, title: "Shelter", topics: ["Types of houses", "Building materials", "Home safety"], concepts: ["Houses protect from weather and danger", "Building materials vary by region", "Home safety prevents accidents", "Clean homes prevent disease", "Homes reflect culture and climate"] },
            { no: 5, title: "Travel", topics: ["Modes of transport", "Road safety", "Maps and directions"], concepts: ["Transport connects places", "Road safety rules prevent accidents", "Maps help navigate", "Different transport serves different needs", "Travel broadens horizons"] },
            { no: 6, title: "Plants and Animals", topics: ["Plant diversity", "Animal habitats", "Ecosystem (basic)"], concepts: ["Plants and animals are part of the ecosystem", "Habitat is where organisms live", "Biodiversity is important", "We must protect plants and animals", "Ecosystems are interconnected"] },
            { no: 7, title: "Our Country", topics: ["States of India", "Flags and symbols", "National festivals"], concepts: ["India is a diverse country", "States have their own identity", "National symbols unite us", "Festivals celebrate culture", "Patriotism is love for one's country"] },
            { no: 8, title: "Community", topics: ["Community helpers", "Local government", "Citizenship"], concepts: ["Community helpers serve society", "Local government manages communities", "Citizenship involves rights and duties", "Cooperation builds community", "Respecting others is important"] }
        ]
    },
    // ==================== ICSE CLASS 5 ====================
    icseMathClass5: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 5 (R.S. Aggarwal / Together with)",
        chapters: [
            { no: 1, title: "Numbers", topics: ["Numbers up to 9999999", "Place value", "Roman numerals", "Estimation and rounding"], concepts: ["Large numbers have multiple place values", "Place value determines digit worth", "Roman numerals use letters for numbers", "Estimation gives approximate answers", "Rounding simplifies numbers"] },
            { no: 2, title: "Operations on Whole Numbers", topics: ["Addition, subtraction, multiplication, division", "Word problems", "Properties of operations"], concepts: ["Four operations work with whole numbers", "Properties: commutative, associative, distributive", "Word problems apply operations", "Order of operations matters", "Operations are interconnected"] },
            { no: 3, title: "Fractions", topics: ["Types of fractions", "Equivalent fractions", "Comparing fractions", "Operations on fractions"], concepts: ["Fractions represent parts of a whole", "Equivalent fractions have the same value", "Comparing uses common denominators", "Operations on fractions follow rules", "Fractions are used in daily life"] },
            { no: 4, title: "Decimals", topics: ["Decimal notation", "Converting fractions to decimals", "Operations on decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Operations on decimals follow place value", "Converting uses division", "Decimals are used in money and measurement"] },
            { no: 5, title: "Algebra", topics: ["Introduction to variables", "Simple expressions", "Patterns and sequences"], concepts: ["Variables represent unknown values", "Expressions combine numbers and variables", "Patterns follow a rule", "Algebra generalizes arithmetic", "Patterns appear in nature and math"] },
            { no: 6, title: "Ratio and Proportion", topics: ["Understanding ratio", "Proportion", "Unitary method"], concepts: ["Ratio compares two quantities", "Proportion states two ratios are equal", "Unitary method finds value of one unit", "Ratios are used in recipes and maps", "Proportion helps solve problems"] },
            { no: 7, title: "Percentage", topics: ["Introduction to percentage", "Converting fractions to percentage", "Word problems"], concepts: ["Percentage means per hundred", "Converting uses multiplication by 100", "Percentages compare parts to whole", "Percentages are used in discounts and interest", "Word problems apply percentages"] },
            { no: 8, title: "Geometry", topics: ["Lines, angles, shapes", "Perimeter and area", "Symmetry", "3D shapes"], concepts: ["Lines and angles form shapes", "Perimeter is the distance around", "Area is the space inside", "Symmetry means matching halves", "3D shapes have faces, edges, vertices"] },
            { no: 9, title: "Measurement", topics: ["Length, mass, capacity", "Time and money", "Unit conversions"], concepts: ["Standard units ensure accuracy", "Converting units requires multiplication/division", "Measurement is used in daily life", "Time and money are measured differently", "Tools measure different quantities"] },
            { no: 10, title: "Data Handling", topics: ["Collection of data", "Pictographs, bar graphs", "Interpretation"], concepts: ["Data is organized information", "Graphs represent data visually", "Interpretation reveals patterns", "Data supports decision-making", "Statistics studies data"] }
        ]
    },
    icseEngLangClass5: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 5",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading passages", "Answering questions", "Inference", "Vocabulary"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Inference goes beyond the text", "Context clues reveal meaning", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Essay writing", "Letter writing (formal/informal)", "Story writing", "Report and article writing"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Stories have a plot", "Reports and articles are factual", "Writing organizes thoughts"] },
            { no: 3, title: "Nouns, Pronouns and Verbs", topics: ["Types of nouns", "Pronoun types", "Tenses", "Subject-verb agreement"], concepts: ["Nouns name people, places, things", "Pronouns replace nouns", "Tense shows time of action", "Subject and verb must agree", "All are essential parts of speech"] },
            { no: 4, title: "Adjectives, Adverbs and Prepositions", topics: ["Degrees of comparison", "Adverbs", "Prepositions", "Using them correctly"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Prepositions show relationships", "Comparison uses -er, -est or more, most", "They enrich sentences"] },
            { no: 5, title: "Conjunctions and Interjections", topics: ["Coordinating conjunctions", "Subordinating conjunctions", "Interjections", "Linking words"], concepts: ["Conjunctions join words and sentences", "Coordinating joins equal elements", "Subordinating joins unequal elements", "Interjections express emotion", "They improve flow"] },
            { no: 6, title: "Voice and Speech", topics: ["Active and passive voice", "Direct and indirect speech", "Changing voice", "Changing speech"], concepts: ["Voice shows who performs the action", "Active voice is direct", "Passive voice emphasizes the object", "Direct speech quotes exact words", "Indirect speech reports meaning"] },
            { no: 7, title: "Punctuation and Capitalization", topics: ["Full stop, comma, question mark", "Capital letters", "Quotation marks", "Apostrophes"], concepts: ["Punctuation clarifies meaning", "Capital letters start sentences and proper nouns", "Quotation marks show speech", "Apostrophes show possession", "Correct punctuation is essential"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems", "Reading stories", "Appreciation", "Recitation"], concepts: ["Poetry uses rhythm and rhyme", "Stories have characters and plot", "Appreciation develops aesthetic sense", "Recitation builds confidence", "Literature enriches language"] }
        ]
    },
    icseEngLitClass5: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Book 5 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems", "Rhyme and rhythm", "Imagery", "Figures of speech"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Poetry enriches language"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories", "Characters", "Plot", "Theme"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Reading builds empathy"] },
            { no: 3, title: "Fables and Folktales", topics: ["Animal stories", "Moral lessons", "Cultural stories", "Retelling"], concepts: ["Fables use animals to teach", "Morals guide behaviour", "Folktales preserve culture", "Retelling improves memory", "Stories pass down wisdom"] },
            { no: 4, title: "Plays (Drama)", topics: ["Reading scripts", "Dialogue", "Characters", "Staging"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 5, title: "Prose Passages", topics: ["Reading passages", "Main idea", "Details", "Vocabulary"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Reading builds knowledge"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions", "Personal response", "Drawing inferences", "Writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass5: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 5 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "चिड़ीया का डेरा", topics: ["कहानी", "पठन", "रचन"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्ि होती ह", "रचन स अभिव्यक्ति होती ह", "पक्षी प्रकृति का हिस्सा हैं", "साहित्य स मानवीय मूल्य सिकखते हैं"] },
            { no: 2, title: "मेरा परवर", topics: ["परवर", "संबंध", "रचन"], concepts: ["परवर सामाजक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "रचन स अभिव्यक्ति होती ह", "परवर में सहयोग ज़रूरी ह", "सभी सदस्य एक-दूसरे की मदद करते ह"] },
            { no: 3, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 4, title: "खेल-कूद", topics: ["खेल", "ओलंपक"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिख्कती ह", "ओलंपक विश्व का बड़ा खेल है", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह"] },
            { no: 5, title: "विज्ञान", topics: ["विज्ञान की खोजें"], concepts: ["विज्ञान जीवन को आसान बनाता ह", "आविष्कार सुविधा देते हैं", "खोजें ज्ञान वृद्ि करती हैं", "विज्ञान का उपयोग सभी क्षेत्रों में होता ह", "नवीनता स विकास होता ह"] },
            { no: 6, title: "संस्कृति", topics: ["भारतीय संस्कृति"], concepts: ["भारतीय संस्कृति समृद्ि है", "संस्कृति परम्परा को जीवित रखती ह", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए", "सांस्कृतिक विविधता भारत की पहचान ह"] },
            { no: 7, title: "प्रकृति", topics: ["प्रकृति", "पर्यावरण"], concepts: ["प्रकृति जीवन का स्रोत है", "पर्यावरण की संरक्षण ज़रूरी ह", "प्रदूषण प्रकृति को नुकसान पहुँचाता ह", "पेड़ लगाने स पर्यावरण सुधरता ह", "प्रकृति और मानव आपस में जुड़े हैं"] }
        ]
    },
    icseEvsClass5: {
        title: "EVS", icon: "🌱", board: "ICSE",
        textbook: "ICSE Environmental Studies Class 5",
        chapters: [
            { no: 1, title: "Super Senses", topics: ["Animal senses", "How animals perceive the world", "Human senses"], concepts: ["Animals have different senses", "Senses help perceive the environment", "Human senses are five", "Some animals have superior senses", "Senses are essential for survival"] },
            { no: 2, title: "All About Animals", topics: ["Animal classification", "Diet habits", "Animal care"], concepts: ["Animals are classified by characteristics", "Animals have different diet habits", "Animal care is important", "Biodiversity is valuable", "We must protect animals"] },
            { no: 3, title: "From Tasting to Digestion", topics: ["Taste and smell", "Digestive system", "Healthy eating"], concepts: ["Taste and smell are senses", "Digestion breaks down food", "Healthy eating ensures good health", "The digestive system has many parts", "Nutrition is essential for growth"] },
            { no: 4, title: "Mangoes Round the Year", topics: ["Food preservation", "Seasonal food", "Food spoilage"], concepts: ["Food preservation prevents spoilage", "Seasonal food is fresh and healthy", "Different methods preserve food", "Food waste should be avoided", "Traditional methods preserve food"] },
            { no: 5, title: "Seeds and Water", topics: ["Seed dispersal", "Water transport in plants", "Germination"], concepts: ["Seeds disperse in different ways", "Water is transported in plants", "Germination is seed growth", "Plants need water and sunlight", "Seeds grow into new plants"] },
            { no: 6, title: "Every Drop Counts", topics: ["Water sources", "Water conservation", "Rainwater harvesting"], concepts: ["Water is essential for life", "We must conserve water", "Rainwater harvesting collects rain", "Water scarcity is a global issue", "Clean water prevents disease"] },
            { no: 7, title: "Experiments with Water", topics: ["Floating and sinking", "Dissolving", "Water properties"], concepts: ["Objects float or sink based on density", "Some substances dissolve in water", "Water has unique properties", "Experiments reveal scientific principles", "Observation is key to learning"] },
            { no: 8, title: "Oceans", topics: ["Ocean life", "Ocean resources", "Marine conservation"], concepts: ["Oceans cover most of Earth", "Oceans have diverse life", "Oceans provide resources", "Marine conservation is important", "Oceans affect climate"] }
        ]
    },
    // ==================== ICSE CLASS 6 ====================
    icseMathClass6: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 6 (R.S. Aggarwal / Selina)",
        chapters: [
            { no: 1, title: "Knowing Our Numbers", topics: ["Large numbers", "Place value", "Estimation", "BODMAS", "Roman numerals"], concepts: ["Numbers help count and measure", "Place value determines digit worth", "Estimation gives approximate values", "BODMAS defines order of operations", "Roman numerals use letters for numbers"] },
            { no: 2, title: "Whole Numbers", topics: ["Natural and whole numbers", "Properties", "Patterns"], concepts: ["Natural numbers start from 1", "Whole numbers include 0", "Properties: commutative, associative, distributive", "Patterns follow rules", "Number lines show order"] },
            { no: 3, title: "Playing with Numbers", topics: ["Factors and multiples", "Prime and composite", "Divisibility rules", "LCM and HCF"], concepts: ["Factors divide a number exactly", "Multiples are products of a number", "Prime numbers have only 2 factors", "LCM is the least common multiple", "HCF is the highest common factor"] },
            { no: 4, title: "Basic Geometrical Ideas", topics: ["Point, line, ray, segment", "Angles", "Triangles, quadrilaterals, circles"], concepts: ["A point has no dimension", "A line extends infinitely", "An angle is formed by two rays", "Shapes are classified by sides and angles", "Geometry studies shapes and space"] },
            { no: 5, title: "Understanding Elementary Shapes", topics: ["Measuring angles", "Types of triangles", "Polygons", "3D shapes"], concepts: ["Angles are measured in degrees", "Triangles have 3 sides", "Polygons have many sides", "3D shapes have faces, edges, vertices", "Shapes are classified by properties"] },
            { no: 6, title: "Integers", topics: ["Positive and negative integers", "Number line", "Addition and subtraction of integers"], concepts: ["Integers include positive, negative, and zero", "Number line shows integer order", "Adding negatives moves left", "Subtracting a negative is adding", "Integers are used in real life"] },
            { no: 7, title: "Fractions", topics: ["Types of fractions", "Equivalent fractions", "Comparing fractions", "Operations on fractions"], concepts: ["Fractions represent parts of a whole", "Equivalent fractions have the same value", "Comparing uses common denominators", "Operations follow fraction rules", "Fractions are used in daily life"] },
            { no: 8, title: "Decimals", topics: ["Decimal notation", "Comparing decimals", "Operations on decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Comparing uses place value", "Operations follow decimal rules", "Decimals are used in money and measurement"] },
            { no: 9, title: "Data Handling", topics: ["Recording data", "Pictographs", "Bar graphs", "Interpretation"], concepts: ["Data is organized information", "Pictographs use pictures", "Bar graphs compare quantities", "Interpretation reveals patterns", "Data supports decision-making"] },
            { no: 10, title: "Mensuration", topics: ["Perimeter", "Area of rectangle and square"], concepts: ["Perimeter is the distance around a shape", "Area is the space inside a shape", "Formulas calculate perimeter and area", "Units measure length and area", "Mensuration applies to real objects"] },
            { no: 11, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Solving simple equations"], concepts: ["Variables represent unknown values", "Expressions combine numbers and variables", "Equations have an equal sign", "Solving finds the value of the variable", "Algebra generalizes arithmetic"] }
        ]
    },
    icseEngLangClass6: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 6",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading passages", "Answering questions", "Inference", "Vocabulary"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Inference goes beyond the text", "Context clues reveal meaning", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Paragraph writing", "Letter writing", "Story writing", "Description"], concepts: ["Paragraphs have a topic sentence", "Letters follow a format", "Stories have a plot", "Description uses sensory details", "Writing organizes thoughts"] },
            { no: 3, title: "Nouns and Pronouns", topics: ["Types of nouns", "Plurals", "Pronoun types", "Agreement"], concepts: ["Nouns name people, places, things", "Plurals change in different ways", "Pronouns replace nouns", "Pronouns agree with antecedents", "Both are essential parts of speech"] },
            { no: 4, title: "Verbs and Tenses", topics: ["Present, past, future", "Helping verbs", "Subject-verb agreement"], concepts: ["Tense shows time of action", "Helping verbs support main verbs", "Subject and verb must agree", "Verbs are the heart of sentences", "Tenses show when action happens"] },
            { no: 5, title: "Adjectives and Adverbs", topics: ["Describing words", "Degrees of comparison", "Adverbs of manner, time, place"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Comparison uses -er, -est or more, most", "Adverbs add detail", "Both enrich sentences"] },
            { no: 6, title: "Prepositions and Conjunctions", topics: ["Prepositions of place, time", "Conjunctions", "Linking words"], concepts: ["Prepositions show relationships", "Conjunctions join words and sentences", "and adds, but contrasts, or chooses", "Linking words improve flow", "They clarify meaning"] },
            { no: 7, title: "Punctuation", topics: ["Full stop, comma, question mark", "Capital letters", "Quotation marks", "Apostrophes"], concepts: ["Punctuation clarifies meaning", "Capital letters start sentences and proper nouns", "Quotation marks show speech", "Apostrophes show possession", "Correct punctuation is essential"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems", "Reading stories", "Appreciation", "Recitation"], concepts: ["Poetry uses rhythm and rhyme", "Stories have characters and plot", "Appreciation develops aesthetic sense", "Recitation builds confidence", "Literature enriches language"] }
        ]
    },
    icseEngLitClass6: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Book 6 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems", "Rhyme and rhythm", "Imagery", "Figures of speech"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Poetry enriches language"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories", "Characters", "Plot", "Theme"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Reading builds empathy"] },
            { no: 3, title: "Fables and Folktales", topics: ["Animal stories", "Moral lessons", "Cultural stories", "Retelling"], concepts: ["Fables use animals to teach", "Morals guide behaviour", "Folktales preserve culture", "Retelling improves memory", "Stories pass down wisdom"] },
            { no: 4, title: "Plays (Drama)", topics: ["Reading scripts", "Dialogue", "Characters", "Staging"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 5, title: "Prose Passages", topics: ["Reading passages", "Main idea", "Details", "Vocabulary"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Reading builds knowledge"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions", "Personal response", "Drawing inferences", "Writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass6: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 6 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य", "पठन", "रचन"], concepts: ["जानपद संस्कृति का हिस्सा है", "गध्य स संचार होता है", "पठन स ज्ञान वृद्धि होती है", "रचन स अभिव्यक्ति होती है", "साहित्य स मानवीय मूल्य सिकखते हैं"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी", "पठन", "समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता है", "समझ स सार निकलता है", "अनुभव जीवन की सबसे बड़ी पढ़ाई है"] },
            { no: 3, title: "पैर", topics: ["कहानी", "व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती है", "व्यंग्य स चेतना जगती है", "सामाजिक सुधार ज़रूरी है"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी", "पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती है", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता है", "अनुभव जीवन की पढ़ाई है"] },
            { no: 5, title: "सबसे पुरासच", topics: ["कहानी", "समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता है", "पठन स ज्ञान वृद्धि होती है", "अनुभव जीवन की सबसे बड़ी पढ़ाई है", "सच हमेशा जीतता है"] },
            { no: 6, title: "पतंग", topics: ["कहानी", "रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती है", "पतंग उड़ान की प्रतीक है", "पठन स ज्ञान वृद्धि होती है", "खेल और शिक्षा दोनों ज़रूरी हैं"] }
        ]
    },
    icseScienceClass6: {
        title: "Integrated Science", icon: "🔬", board: "ICSE",
        textbook: "ICSE Science Class 6 (Selina/Goyal)",
        chapters: [
            { no: 1, title: "Food: Where Does It Come From?", topics: ["Sources of food", "Plant and animal products", "Ingredients"], concepts: ["Food comes from plants and animals", "Plants provide grains, fruits, vegetables", "Animals provide milk, eggs, meat", "Ingredients combine to make food", "Food is essential for life"] },
            { no: 2, title: "Components of Food", topics: ["Nutrients - carbohydrates, proteins, fats, vitamins, minerals", "Balanced diet", "Deficiency diseases"], concepts: ["Nutrients keep us healthy", "Balanced diet includes all nutrients", "Deficiency diseases occur from lack of nutrients", "Carbohydrates give energy", "Proteins build and repair tissues"] },
            { no: 3, title: "Fibre to Fabric", topics: ["Natural and synthetic fibres", "Spinning and weaving", "Cotton and wool"], concepts: ["Fibres are used to make fabric", "Natural fibres come from plants and animals", "Synthetic fibres are man-made", "Spinning converts fibre to yarn", "Weaving converts yarn to fabric"] },
            { no: 4, title: "Sorting Materials into Groups", topics: ["Properties of materials", "Classification", "Transparency, hardness, solubility"], concepts: ["Materials have different properties", "Classification groups similar materials", "Transparency lets light pass", "Hardness resists scratching", "Solubility is dissolving in a solvent"] },
            { no: 5, title: "Separation of Substances", topics: ["Methods of separation", "Handpicking, winnowing, filtration, evaporation"], concepts: ["Mixtures can be separated", "Different methods suit different mixtures", "Handpicking separates large particles", "Filtration separates solids from liquids", "Evaporation recovers dissolved solids"] },
            { no: 6, title: "Changes Around Us", topics: ["Reversible and irreversible changes", "Physical and chemical changes"], concepts: ["Changes occur in nature", "Reversible changes can be undone", "Irreversible changes cannot be undone", "Physical changes alter form only", "Chemical changes form new substances"] },
            { no: 7, title: "Getting to Know Plants", topics: ["Parts of plants", "Types of plants", "Photosynthesis, transpiration"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants make food through photosynthesis", "Transpiration releases water vapor", "Plants are classified by size", "Plants are essential for life"] },
            { no: 8, title: "Body Movements", topics: ["Skeleton, bones, joints", "Movements in animals"], concepts: ["Skeleton supports the body", "Bones protect internal organs", "Joints allow movement", "Muscles pull bones to move", "Different animals move differently"] },
            { no: 9, title: "The Living Organisms and Their Surroundings", topics: ["Habitat, adaptation", "Characteristics of living things"], concepts: ["Habitat is where organisms live", "Adaptation helps survival", "Living things grow, eat, and reproduce", "Organisms depend on their environment", "Biodiversity is valuable"] },
            { no: 10, title: "Motion and Measurement of Distances", topics: ["Types of motion", "Units of measurement", "Measuring length"], concepts: ["Motion is change in position", "Types: linear, circular, periodic", "Standard units ensure accuracy", "Length is measured in meters", "Measurement is used in daily life"] },
            { no: 11, title: "Light, Shadows and Reflections", topics: ["Sources of light, opaque, transparent, translucent", "Formation of shadows, pinhole camera", "Reflection"], concepts: ["Light travels in straight lines", "Shadows form when light is blocked", "Opaque objects block light", "Transparent objects let light pass", "Reflection bounces light off surfaces"] },
            { no: 12, title: "Electricity and Circuits", topics: ["Electric cell, bulb, switch", "Circuit diagram, conductors and insulators"], concepts: ["Electricity flows in a circuit", "A cell provides electric energy", "Conductors allow current to flow", "Insulators block current", "Circuits power devices"] }
        ]
    },
    icseHistCivClass6: {
        title: "History & Civics", icon: "🌍", board: "ICSE",
        textbook: "ICSE History & Civics Class 6 (Morning Star/Total History)",
        chapters: [
            { no: 1, title: "Introduction to History", topics: ["What is history", "Sources of history", "Periodization"], concepts: ["History is the study of the past", "Sources include written and archaeological", "Periodization divides history into periods", "History helps understand the present", "Evidence supports historical claims"] },
            { no: 2, title: "Early Humans", topics: ["Stone Age", "Development of agriculture", "First settlements"], concepts: ["Humans evolved over millions of years", "Stone Age is divided into three periods", "Agriculture led to settled life", "First settlements became villages", "Technology advanced over time"] },
            { no: 3, title: "The Indus Valley Civilization", topics: ["Harappa, Mohenjo-daro", "Urban planning", "Trade and economy"], concepts: ["Indus Valley was a great civilization", "Cities had advanced urban planning", "Trade connected distant regions", "People had specialized jobs", "The civilization declined over time"] },
            { no: 4, title: "Vedic Period", topics: ["Vedas", "Vedic society", "Rituals and beliefs"], concepts: ["Vedas are sacred texts", "Vedic society was organized", "Rituals were important", "People worshipped natural forces", "Vedic period shaped Indian culture"] },
            { no: 5, title: "The Mauryan Empire", topics: ["Chandragupta, Bindusara, Ashoka", "Administration", "Spread of Buddhism"], concepts: ["Mauryan Empire was vast", "Ashoka was a great ruler", "Administration was efficient", "Buddhism spread across Asia", "Emperor's edicts recorded history"] },
            { no: 6, title: "The Gupta Empire", topics: ["Golden Age", "Science and mathematics", "Art and literature"], concepts: ["Gupta period was a golden age", "Science and math advanced", "Art and literature flourished", "Aryabhata and Kalidasa lived then", "India made great progress"] },
            { no: 7, title: "The Indian Constitution", topics: ["Making of the Constitution", "Fundamental rights", "Fundamental duties"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Fundamental duties guide behaviour", "Constitution ensures justice and equality", "Citizens have rights and duties"] },
            { no: 8, title: "The Union Government", topics: ["Parliament", "Prime Minister and Council of Ministers", "President"], concepts: ["Parliament makes laws", "Prime Minister heads the government", "President is the head of state", "Government serves the people", "Democracy ensures people's rule"] }
        ]
    },
    icseGeographyClass6: {
        title: "Geography", icon: "🌍", board: "ICSE",
        textbook: "ICSE Geography Class 6 (Total Geography/Morning Star)",
        chapters: [
            { no: 1, title: "The Earth in the Solar System", topics: ["Solar system, planets, moon, asteroid, meteoroid, galaxy"], concepts: ["Earth is part of the solar system", "The Sun is the center of the solar system", "Planets orbit the Sun", "The Moon orbits Earth", "Galaxies contain billions of stars"] },
            { no: 2, title: "Globe: Latitudes and Longitudes", topics: ["Globe, latitudes, longitudes, heat zones, time zones"], concepts: ["Globe is a model of Earth", "Latitudes measure distance from the equator", "Longitudes measure distance from the prime meridian", "Heat zones depend on latitude", "Time zones exist for different longitudes"] },
            { no: 3, title: "Major Domains of the Earth", topics: ["Lithosphere, atmosphere, hydrosphere, biosphere", "Continents, oceans"], concepts: ["Earth has four major domains", "Lithosphere is the solid part", "Atmosphere is the air layer", "Hydrosphere is the water layer", "Biosphere is where life exists"] },
            { no: 4, title: "Major Landforms", topics: ["Mountains, plateaus, plains, river, wind, glacier actions"], concepts: ["Landforms are shaped by natural forces", "Mountains are high landforms", "Plains are flat areas", "Rivers, wind, and glaciers erode land", "Landforms affect human life"] },
            { no: 5, title: "Our Country India", topics: ["India's location, states, physical divisions, rivers"], concepts: ["India is a large country", "India has 28 states and 8 UTs", "Physical divisions include mountains, plains, plateaus", "Rivers support agriculture and life", "India is diverse in culture and geography"] },
            { no: 6, title: "India: Climate, Vegetation and Wildlife", topics: ["Climate, seasons, natural vegetation, wildlife"], concepts: ["India has a monsoon climate", "Seasons are summer, winter, rainy", "Vegetation varies by climate", "Wildlife is diverse", "Conservation protects biodiversity"] },
            { no: 7, title: "Maps", topics: ["Types of maps, map symbols, scale, directions"], concepts: ["Maps represent the Earth's surface", "Symbols show features on maps", "Scale shows the relationship between distance", "Directions help navigate", "Maps are useful tools"] },
            { no: 8, title: "Motions of the Earth", topics: ["Rotation, revolution, day and night, seasons"], concepts: ["Rotation causes day and night", "Revolution causes seasons", "Earth rotates on its axis", "Earth revolves around the Sun", "Motions affect our daily life"] }
        ]
    },
    // ==================== ICSE CLASS 7 ====================
    icseMathClass7: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 7 (R.S. Aggarwal / Selina)",
        chapters: [
            { no: 1, title: "Integers", topics: ["Positive and negative integers, addition, subtraction, multiplication, division", "Properties"], concepts: ["Integers include positive, negative, and zero", "Operations on integers follow rules", "Multiplying two negatives gives a positive", "Properties: commutative, associative, distributive", "Integers are used in real life"] },
            { no: 2, title: "Fractions and Decimals", topics: ["Operations on fractions and decimals, mixed fractions, word problems"], concepts: ["Fractions represent parts of a whole", "Decimals are another way to write fractions", "Operations follow specific rules", "Mixed fractions combine whole and fraction", "Word problems apply concepts"] },
            { no: 3, title: "Data Handling", topics: ["Arithmetic mean, range, bar graphs, probability basics"], concepts: ["Mean is the average of data", "Range is the difference between max and min", "Bar graphs compare quantities", "Probability measures likelihood", "Data analysis reveals patterns"] },
            { no: 4, title: "Simple Equations", topics: ["Forming equations, solving equations, applications"], concepts: ["Equations have an equal sign", "Solving finds the value of the variable", "Equations model real situations", "Balance method solves equations", "Algebra generalizes arithmetic"] },
            { no: 5, title: "Lines and Angles", topics: ["Types of angles, pairs of angles, parallel lines, transversal"], concepts: ["Angles are measured in degrees", "Complementary angles sum to 90°", "Supplementary angles sum to 180°", "Parallel lines never meet", "Transversal creates angle pairs"] },
            { no: 6, title: "The Triangle and its Properties", topics: ["Types of triangles, angle sum property, Pythagoras theorem, medians and altitudes"], concepts: ["Triangles have 3 sides and 3 angles", "Angle sum is always 180°", "Pythagoras theorem relates sides of right triangle", "Medians connect vertex to midpoint", "Altitudes are perpendicular to sides"] },
            { no: 7, title: "Congruence of Triangles", topics: ["Congruent figures, criteria for congruence, SSS, SAS, ASA, RHS"], concepts: ["Congruent figures are identical in shape and size", "SSS: three sides equal", "SAS: two sides and included angle equal", "ASA: two angles and included side equal", "RHS: right angle, hypotenuse, side"] },
            { no: 8, title: "Comparing Quantities", topics: ["Ratios and percentages, profit and loss, simple interest, tax"], concepts: ["Ratio compares two quantities", "Percentage means per hundred", "Profit = SP − CP", "Simple interest = P×R×T/100", "Tax is added to the price"] },
            { no: 9, title: "Rational Numbers", topics: ["Introduction to rational numbers, operations, comparison, number line"], concepts: ["Rational numbers can be written as p/q", "Operations follow fraction rules", "Comparison uses common denominators", "Number line shows rational numbers", "Rational numbers include integers and fractions"] },
            { no: 10, title: "Practical Geometry", topics: ["Constructing parallel lines, constructing triangles"], concepts: ["Geometry uses tools for construction", "Parallel lines are equidistant", "Triangles are constructed with given measurements", "Ruler and compass are used", "Accuracy is important in construction"] },
            { no: 11, title: "Perimeter and Area", topics: ["Perimeter of various shapes, area of rectangle, square, triangle, circle"], concepts: ["Perimeter is the distance around a shape", "Area is the space inside a shape", "Formulas calculate perimeter and area", "Circle area = πr²", "Units measure length and area"] },
            { no: 12, title: "Algebraic Expressions", topics: ["Terms, factors, coefficients, types of expressions, addition and subtraction"], concepts: ["Expressions combine numbers and variables", "Terms are separated by + or −", "Coefficients are numerical factors", "Like terms can be combined", "Algebra generalizes arithmetic"] },
            { no: 13, title: "Exponents and Powers", topics: ["Laws of exponents, powers of 10, standard form"], concepts: ["Exponents show repeated multiplication", "Laws: am × an = am+n", "Powers of 10 are used for large numbers", "Standard form writes very large/small numbers", "Exponents simplify calculations"] },
            { no: 14, title: "Symmetry", topics: ["Line symmetry, rotational symmetry, order of symmetry"], concepts: ["Line symmetry divides a shape into matching halves", "Rotational symmetry occurs when a shape looks the same after rotation", "Order is the number of times it matches", "Many natural objects have symmetry", "Symmetry is aesthetically pleasing"] },
            { no: 15, title: "Visualising Solid Shapes", topics: ["2D and 3D shapes, faces, edges, vertices, nets"], concepts: ["3D shapes have length, width, and height", "Faces, edges, and vertices define 3D shapes", "Nets are 2D patterns that fold into 3D", "Views show different perspectives", "Visualization helps understand shapes"] }
        ]
    },
    icseEngLangClass7: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 7",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading passages", "Answering questions", "Inference", "Vocabulary"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Inference goes beyond the text", "Context clues reveal meaning", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Essay writing", "Letter writing (formal/informal)", "Story writing", "Report writing"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Stories have a plot", "Reports are factual", "Writing organizes thoughts"] },
            { no: 3, title: "Nouns, Pronouns and Verbs", topics: ["Types of nouns", "Pronoun types", "Tenses", "Subject-verb agreement"], concepts: ["Nouns name people, places, things", "Pronouns replace nouns", "Tense shows time of action", "Subject and verb must agree", "All are essential parts of speech"] },
            { no: 4, title: "Adjectives, Adverbs and Prepositions", topics: ["Degrees of comparison", "Adverbs", "Prepositions", "Using them correctly"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Prepositions show relationships", "Comparison uses -er, -est or more, most", "They enrich sentences"] },
            { no: 5, title: "Conjunctions and Interjections", topics: ["Coordinating conjunctions", "Subordinating conjunctions", "Interjections", "Linking words"], concepts: ["Conjunctions join words and sentences", "Coordinating joins equal elements", "Subordinating joins unequal elements", "Interjections express emotion", "They improve flow"] },
            { no: 6, title: "Voice and Speech", topics: ["Active and passive voice", "Direct and indirect speech", "Changing voice", "Changing speech"], concepts: ["Voice shows who performs the action", "Active voice is direct", "Passive voice emphasizes the object", "Direct speech quotes exact words", "Indirect speech reports meaning"] },
            { no: 7, title: "Punctuation and Capitalization", topics: ["Full stop, comma, question mark", "Capital letters", "Quotation marks", "Apostrophes"], concepts: ["Punctuation clarifies meaning", "Capital letters start sentences and proper nouns", "Quotation marks show speech", "Apostrophes show possession", "Correct punctuation is essential"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems", "Reading stories", "Appreciation", "Recitation"], concepts: ["Poetry uses rhythm and rhyme", "Stories have characters and plot", "Appreciation develops aesthetic sense", "Recitation builds confidence", "Literature enriches language"] }
        ]
    },
    icseEngLitClass7: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Book 7 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems", "Rhyme and rhythm", "Imagery", "Figures of speech"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Poetry enriches language"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories", "Characters", "Plot", "Theme"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Reading builds empathy"] },
            { no: 3, title: "Fables and Folktales", topics: ["Animal stories", "Moral lessons", "Cultural stories", "Retelling"], concepts: ["Fables use animals to teach", "Morals guide behaviour", "Folktales preserve culture", "Retelling improves memory", "Stories pass down wisdom"] },
            { no: 4, title: "Plays (Drama)", topics: ["Reading scripts", "Dialogue", "Characters", "Staging"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 5, title: "Prose Passages", topics: ["Reading passages", "Main idea", "Details", "Vocabulary"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Reading builds knowledge"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions", "Personal response", "Drawing inferences", "Writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass7: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 7 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "कामायन", topics: ["पठन", "समझ", "रचन"], concepts: ["कामायन महाकव्य ह", "पठन स ज्ञान वृद्ि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिकखते ह", "काव्य स सौन्दर्यबोध विकसित होता ह"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी", "समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 3, title: "पैर", topics: ["कहानी", "व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्ि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी", "पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्ि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 5, title: "सबसे पुरासच", topics: ["कहानी", "समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्ि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 6, title: "पतंग", topics: ["कहानी", "रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्ि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] }
        ]
    },
    icseScienceClass7: {
        title: "Integrated Science", icon: "🔬", board: "ICSE",
        textbook: "ICSE Science Class 7 (Selina/Goyal)",
        chapters: [
            { no: 1, title: "Nutrition in Plants", topics: ["Autotrophic and heterotrophic nutrition, photosynthesis, factors affecting, nutrients"], concepts: ["Plants make their own food (autotrophs)", "Photosynthesis uses sunlight, water, CO2", "Chlorophyll captures light energy", "Factors: light, water, temperature", "Plants are the base of food chains"] },
            { no: 2, title: "Nutrition in Animals", topics: ["Modes of nutrition, feeding in amoeba, digestive system in humans, digestion in ruminants"], concepts: ["Animals are heterotrophs", "Digestion breaks down food", "Human digestive system has many organs", "Ruminants have complex stomachs", "Nutrients are absorbed in the intestine"] },
            { no: 3, title: "Fibre to Fabric", topics: ["Wool and silk, rearing of sheep and silkworm, processing of fibres to fabric"], concepts: ["Wool comes from sheep", "Silk comes from silkworms", "Rearing involves caring for animals", "Processing converts fibre to fabric", "Fabric is used for clothing"] },
            { no: 4, title: "Heat", topics: ["Hot and cold, temperature, thermometer, conduction, convection, radiation"], concepts: ["Heat is a form of energy", "Temperature measures hotness", "Conduction transfers heat through solids", "Convection transfers heat through fluids", "Radiation transfers heat without a medium"] },
            { no: 5, title: "Acids, Bases and Salts", topics: ["Types of acids and bases, indicators, neutralization"], concepts: ["Acids are sour and turn litmus red", "Bases are bitter and turn litmus blue", "Indicators show acidity or basicity", "Neutralization forms salt and water", "pH scale measures acidity/basicity"] },
            { no: 6, title: "Physical and Chemical Changes", topics: ["Physical changes, chemical changes, rusting, crystallization"], concepts: ["Physical changes alter form only", "Chemical changes form new substances", "Rusting is a chemical change", "Crystallization forms pure crystals", "Changes are part of daily life"] },
            { no: 7, title: "Weather, Climate and Adaptations", topics: ["Elements of weather, climate, adaptations of animals in different climates"], concepts: ["Weather is day-to-day atmospheric condition", "Climate is long-term weather pattern", "Adaptations help survival", "Animals adapt to their climate", "Climate affects ecosystems"] },
            { no: 8, title: "Winds, Storms and Cyclones", topics: ["Wind formation, thunderstorms, cyclones, safety measures"], concepts: ["Wind is moving air", "Uneven heating causes wind", "Cyclones are violent storms", "Thunderstorms involve lightning and rain", "Safety measures protect during storms"] },
            { no: 9, title: "Soil", topics: ["Types of soil, soil profile, properties of soil"], concepts: ["Soil supports plant growth", "Types: sandy, clay, loamy", "Soil profile has horizons", "Properties affect water retention", "Soil is a vital natural resource"] },
            { no: 10, title: "Respiration in Organisms", topics: ["Types of respiration, breathing mechanism, cellular respiration, anaerobic respiration"], concepts: ["Respiration releases energy from food", "Aerobic respiration uses oxygen", "Anaerobic respiration occurs without oxygen", "Breathing exchanges gases", "Energy is used for life processes"] },
            { no: 11, title: "Transportation in Plants and Animals", topics: ["Transport in plants, circulatory system, excretion"], concepts: ["Plants transport water and food", "Xylem and phloem are transport tissues", "Blood transports substances in animals", "Heart pumps blood", "Excretion removes waste"] },
            { no: 12, title: "Reproduction in Plants", topics: ["Vegetative propagation, sexual reproduction, pollination, fertilization, seed dispersal"], concepts: ["Plants reproduce sexually and asexually", "Pollination transfers pollen", "Fertilization forms a zygote", "Seeds disperse in various ways", "Reproduction ensures species survival"] },
            { no: 13, title: "Motion and Time", topics: ["Types of motion, speed, time, distance-time graph, measurement of time"], concepts: ["Motion is change in position", "Speed = distance/time", "Distance-time graphs show motion", "Time is measured with clocks", "Uniform and non-uniform motion exist"] },
            { no: 14, title: "Electric Current and its Effects", topics: ["Heating effect, magnetic effect, electromagnets, electric circuits, fuses"], concepts: ["Current produces heat and magnetism", "Heating effect powers appliances", "Magnetic effect creates electromagnets", "Fuses protect circuits", "Circuits power devices"] },
            { no: 15, title: "Light", topics: ["Reflection, mirrors (plane, concave, convex), lenses (convex, concave), rainbow, white light"], concepts: ["Light travels in straight lines", "Reflection bounces light", "Mirrors form images", "Lenses refract light", "White light splits into colors"] },
            { no: 16, title: "Water: A Precious Resource", topics: ["Water resources, water scarcity, water conservation, rainwater harvesting"], concepts: ["Water is essential for life", "Fresh water is limited", "Scarcity affects many regions", "Conservation ensures availability", "Rainwater harvesting collects rain"] }
        ]
    },
    icseHistCivClass7: {
        title: "History & Civics", icon: "🌍", board: "ICSE",
        textbook: "ICSE History & Civics Class 7 (Morning Star/Total History)",
        chapters: [
            { no: 1, title: "Tracing Changes Through a Thousand Years", topics: ["Medieval India, periodization, dynasties, cultural developments"], concepts: ["Medieval period spans 8th-18th century", "Dynasties ruled different regions", "Cultural developments enriched society", "Periodization divides history", "History studies change over time"] },
            { no: 2, title: "New Kings and Kingdoms", topics: ["Gupta Empire, regional kingdoms, administration, Samudragupta, Harshavardhana"], concepts: ["Gupta Empire was a golden age", "Regional kingdoms emerged after", "Administration maintained order", "Kings patronized art and learning", "Empires shaped Indian history"] },
            { no: 3, title: "The Delhi Sultans", topics: ["Delhi Sultanate, Slave dynasty, Khilji, Tughlaq, Sayyid, Lodi"], concepts: ["Delhi Sultanate ruled from 1206-1526", "Five dynasties ruled the Sultanate", "Administration was centralized", "Culture flourished under Sultans", "Sultanate influenced Indian politics"] },
            { no: 4, title: "The Mughal Empire", topics: ["Babur, Akbar, administration, religion, art and architecture"], concepts: ["Mughal Empire ruled from 1526-1857", "Akbar was a great administrator", "Religious tolerance was practiced", "Art and architecture flourished", "Mughals shaped Indian culture"] },
            { no: 5, title: "European Advent in India", topics: ["Portuguese, Dutch, English, French", "Trade and conquest", "Battle of Plassey"], concepts: ["Europeans came for trade", "They established trading posts", "Battle of Plassey changed history", "British gained political power", "Colonialism affected India"] },
            { no: 6, title: "The British Rule", topics: ["Company rule, administrative changes, social reforms"], concepts: ["British ruled India for nearly 200 years", "Administration was centralized", "Social reforms were introduced", "Economic exploitation occurred", "Nationalism grew against British"] },
            { no: 7, title: "The Indian National Movement", topics: ["Formation of Congress, freedom struggle, leaders"], concepts: ["Congress was formed in 1885", "Freedom struggle lasted decades", "Leaders like Gandhi led the movement", "Non-cooperation and civil disobedience", "India gained independence in 1947"] },
            { no: 8, title: "The Indian Constitution", topics: ["Making of the Constitution, fundamental rights and duties, secularism, democracy"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Fundamental duties guide behaviour", "Secularism treats all religions equally", "Democracy ensures people's rule"] }
        ]
    },
    icseGeographyClass7: {
        title: "Geography", icon: "🌍", board: "ICSE",
        textbook: "ICSE Geography Class 7 (Total Geography/Morning Star)",
        chapters: [
            { no: 1, title: "Environment", topics: ["Natural and human environment, ecosystem, biosphere"], concepts: ["Environment includes natural and human elements", "Ecosystem is a community of organisms", "Biosphere is the zone of life", "Human activity affects the environment", "Conservation protects the environment"] },
            { no: 2, title: "Inside the Earth", topics: ["Layers of the Earth, rocks, minerals, rock cycle"], concepts: ["Earth has crust, mantle, and core", "Rocks are made of minerals", "Three types of rocks exist", "Rock cycle transforms rocks", "Earth's interior is studied indirectly"] },
            { no: 3, title: "Major Landforms of the Earth", topics: ["Mountains, plateaus, plains, internal and external processes"], concepts: ["Landforms are shaped by internal and external forces", "Mountains are high landforms", "Plateaus are elevated flatlands", "Plains are low and flat", "Processes: folding, faulting, erosion"] },
            { no: 4, title: "Inside Our Earth", topics: ["Crust, mantle, core, types of rocks"], concepts: ["Crust is the outermost layer", "Mantle is beneath the crust", "Core is the innermost layer", "Rocks are classified by formation", "Minerals are building blocks of rocks"] },
            { no: 5, title: "Our Changing Earth", topics: ["Endogenic and exogenic forces, earthquakes, volcanoes"], concepts: ["Endogenic forces act inside Earth", "Exogenic forces act on the surface", "Earthquakes are sudden movements", "Volcanoes release magma", "Forces shape the landscape"] },
            { no: 6, title: "Atmosphere", topics: ["Composition of atmosphere, layers, weather, climate"], concepts: ["Atmosphere is a layer of gases", "It has several layers", "Weather is day-to-day condition", "Climate is long-term pattern", "Atmosphere protects Earth"] },
            { no: 7, title: "Water", topics: ["Water cycle, oceans, currents, tides"], concepts: ["Water exists in three states", "Water cycle circulates water", "Oceans cover most of Earth", "Currents move water", "Tides are caused by the Moon"] },
            { no: 8, title: "Human Environment", topics: ["Settlements, transport, communication, trade"], concepts: ["Humans settle in different places", "Transport connects places", "Communication shares information", "Trade exchanges goods", "Human activity shapes environment"] }
        ]
    },
    // ==================== ICSE CLASS 8 ====================
    icseMathClass8: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 8 (R.S. Aggarwal / Selina)",
        chapters: [
            { no: 1, title: "Rational Numbers", topics: ["Properties of rational numbers, number line, operations, finding rational numbers between two numbers"], concepts: ["Rational numbers can be written as p/q", "Properties: commutative, associative, distributive", "Number line shows rational numbers", "Operations follow fraction rules", "Infinite rational numbers exist between two numbers"] },
            { no: 2, title: "Linear Equations in One Variable", topics: ["Solving linear equations, applications, equations reducible to linear form"], concepts: ["Linear equations have degree 1", "Solving isolates the variable", "Applications model real situations", "Equations can be simplified", "Balance method solves equations"] },
            { no: 3, title: "Understanding Quadrilaterals", topics: ["Types of quadrilaterals, properties, angle sum property, special quadrilaterals"], concepts: ["Quadrilaterals have 4 sides", "Angle sum is 360°", "Types: parallelogram, rectangle, square, rhombus, trapezium", "Properties define each type", "Diagonals have special properties"] },
            { no: 4, title: "Practical Geometry", topics: ["Constructing quadrilaterals, steps of construction"], concepts: ["Geometry uses tools for construction", "Quadrilaterals are constructed with given measurements", "Steps ensure accuracy", "Ruler and compass are used", "Construction follows a sequence"] },
            { no: 5, title: "Data Handling", topics: ["Organizing data, histograms, pie charts, probability"], concepts: ["Data is organized for analysis", "Histograms show frequency distribution", "Pie charts show proportions", "Probability measures likelihood", "Data supports decision-making"] },
            { no: 6, title: "Squares and Square Roots", topics: ["Properties of squares, finding square roots, Pythagorean triples"], concepts: ["A square is a number multiplied by itself", "Square root is the inverse operation", "Perfect squares have integer roots", "Pythagorean triples satisfy a²+b²=c²", "Square roots are used in geometry"] },
            { no: 7, title: "Cubes and Cube Roots", topics: ["Properties of cubes, finding cube roots, cubes of negative numbers"], concepts: ["A cube is a number multiplied three times", "Cube root is the inverse operation", "Perfect cubes have integer roots", "Cubes of negative numbers are negative", "Cubes are used in volume calculations"] },
            { no: 8, title: "Comparing Quantities", topics: ["Ratios and percentages, profit, loss, discount, simple and compound interest, tax"], concepts: ["Ratio compares two quantities", "Percentage means per hundred", "Profit = SP − CP, Loss = CP − SP", "Compound interest earns interest on interest", "Tax is added to the price"] },
            { no: 9, title: "Algebraic Expressions and Identities", topics: ["Terms, factors, coefficients, operations on expressions, standard identities"], concepts: ["Expressions combine numbers and variables", "Terms are separated by + or −", "Standard identities simplify calculations", "Operations follow algebraic rules", "Algebra generalizes arithmetic"] },
            { no: 10, title: "Visualising Solid Shapes", topics: ["2D and 3D shapes, faces, edges, vertices, nets, viewing different parts"], concepts: ["3D shapes have length, width, and height", "Faces, edges, and vertices define 3D shapes", "Nets are 2D patterns that fold into 3D", "Views show different perspectives", "Visualization helps understand shapes"] },
            { no: 11, title: "Mensuration", topics: ["Area of trapezium, polygon, surface area and volume of cube, cuboid, cylinder"], concepts: ["Mensuration calculates area and volume", "Formulas apply to different shapes", "Surface area is the total outer area", "Volume is the space inside", "Units measure area and volume"] },
            { no: 12, title: "Exponents and Powers", topics: ["Laws of exponents, negative exponents, standard form"], concepts: ["Exponents show repeated multiplication", "Laws: am × an = am+n, am/an = am−n", "Negative exponents indicate reciprocals", "Standard form writes very large/small numbers", "Exponents simplify calculations"] },
            { no: 13, title: "Direct and Inverse Proportions", topics: ["Direct proportion, inverse proportion, word problems"], concepts: ["Direct proportion: as one increases, the other increases", "Inverse proportion: as one increases, the other decreases", "Proportions model real situations", "Word problems apply concepts", "Constant of proportionality relates variables"] },
            { no: 14, title: "Factorisation", topics: ["Factorising expressions, division of polynomials, finding errors"], concepts: ["Factorisation breaks expressions into factors", "Common factors are extracted", "Identities help factorise", "Division of polynomials uses factorisation", "Checking prevents errors"] },
            { no: 15, title: "Introduction to Graphs", topics: ["Line graphs, bar graphs, Cartesian system, plotting points"], concepts: ["Graphs represent data visually", "Cartesian system has x and y axes", "Points are plotted using coordinates", "Line graphs show trends", "Graphs support data analysis"] },
            { no: 16, title: "Playing with Numbers", topics: ["Games with numbers, divisibility rules, cryptarithms"], concepts: ["Numbers have interesting properties", "Divisibility rules simplify checks", "Cryptarithms use letters for digits", "Games make math fun", "Patterns reveal number properties"] }
        ]
    },
    icseEngLangClass8: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "Oxford/ICSE English Language Book 8",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Reading passages", "Answering questions", "Inference", "Vocabulary"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Inference goes beyond the text", "Context clues reveal meaning", "Fluency improves with practice"] },
            { no: 2, title: "Writing", topics: ["Essay writing", "Letter writing (formal/informal)", "Story writing", "Report and article writing"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Stories have a plot", "Reports and articles are factual", "Writing organizes thoughts"] },
            { no: 3, title: "Nouns, Pronouns and Verbs", topics: ["Types of nouns", "Pronoun types", "Tenses", "Subject-verb agreement"], concepts: ["Nouns name people, places, things", "Pronouns replace nouns", "Tense shows time of action", "Subject and verb must agree", "All are essential parts of speech"] },
            { no: 4, title: "Adjectives, Adverbs and Prepositions", topics: ["Degrees of comparison", "Adverbs", "Prepositions", "Using them correctly"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Prepositions show relationships", "Comparison uses -er, -est or more, most", "They enrich sentences"] },
            { no: 5, title: "Conjunctions and Interjections", topics: ["Coordinating conjunctions", "Subordinating conjunctions", "Interjections", "Linking words"], concepts: ["Conjunctions join words and sentences", "Coordinating joins equal elements", "Subordinating joins unequal elements", "Interjections express emotion", "They improve flow"] },
            { no: 6, title: "Voice and Speech", topics: ["Active and passive voice", "Direct and indirect speech", "Changing voice", "Changing speech"], concepts: ["Voice shows who performs the action", "Active voice is direct", "Passive voice emphasizes the object", "Direct speech quotes exact words", "Indirect speech reports meaning"] },
            { no: 7, title: "Punctuation and Capitalization", topics: ["Full stop, comma, question mark", "Capital letters", "Quotation marks", "Apostrophes"], concepts: ["Punctuation clarifies meaning", "Capital letters start sentences and proper nouns", "Quotation marks show speech", "Apostrophes show possession", "Correct punctuation is essential"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems", "Reading stories", "Appreciation", "Recitation"], concepts: ["Poetry uses rhythm and rhyme", "Stories have characters and plot", "Appreciation develops aesthetic sense", "Recitation builds confidence", "Literature enriches language"] }
        ]
    },
    icseEngLitClass8: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Book 8 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems", "Rhyme and rhythm", "Imagery", "Figures of speech"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Poetry enriches language"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories", "Characters", "Plot", "Theme"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Reading builds empathy"] },
            { no: 3, title: "Fables and Folktales", topics: ["Animal stories", "Moral lessons", "Cultural stories", "Retelling"], concepts: ["Fables use animals to teach", "Morals guide behaviour", "Folktales preserve culture", "Retelling improves memory", "Stories pass down wisdom"] },
            { no: 4, title: "Plays (Drama)", topics: ["Reading scripts", "Dialogue", "Characters", "Staging"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 5, title: "Prose Passages", topics: ["Reading passages", "Main idea", "Details", "Vocabulary"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Reading builds knowledge"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions", "Personal response", "Drawing inferences", "Writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass8: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Book 8 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "कामायन", topics: ["पठन", "समझ", "रचन"], concepts: ["कामायन महाकव्य ह", "पठन स ज्ञान वृद्ि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिकखते ह", "काव्य स सौन्दर्यबोध विकसित होता ह"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी", "समझ"], concepts: ["कहानियाँ नैतक संदेश देती ह", "पात्र कहानी को आकर्षक बनाते ह", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार नकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 3, title: "पैर", topics: ["कहानी", "व्यंग्य"], concepts: ["व्यंग्य स सामाजक दुर्गतियाँ दिखाई जाती ह", "कहानियाँ नैतक संदेश देती ह", "पठन स ज्ञान वृद्ि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजक सुधार ज़रूरी ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी", "पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती ह", "पठन स ज्ञान वृद्ि होती ह", "पात्र कहानी को आकर्षक बनाते ह", "समझ स सार नकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 5, title: "सबसे पुरासच", topics: ["कहानी", "समझ"], concepts: ["कहानियाँ सत्य को उजागर करती ह", "समझ स सार नकलता ह", "पठन स ज्ञान वृद्ि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 6, title: "पतंग", topics: ["कहानी", "रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती ह", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्ि होती ह", "खेल और शिक्षा दोनों ज़रूरी ह"] }
        ]
    },
    icseScienceClass8: {
        title: "Integrated Science", icon: "🔬", board: "ICSE",
        textbook: "ICSE Science Class 8 (Selina/Goyal)",
        chapters: [
            { no: 1, title: "Crop Production and Management", topics: ["Agricultural practices, crop varieties, irrigation, soil management"], concepts: ["Agriculture produces food", "Crop varieties affect yield", "Irrigation provides water", "Soil management maintains fertility", "Technology improves agriculture"] },
            { no: 2, title: "Microorganisms: Friend and Foe", topics: ["Types of microorganisms, beneficial and harmful, diseases, fermentation"], concepts: ["Microorganisms are microscopic", "Some are beneficial (yeast, bacteria)", "Some cause diseases", "Fermentation uses microorganisms", "Microorganisms are everywhere"] },
            { no: 3, title: "Synthetic Fibres and Plastics", topics: ["Types of fibres, plastics and their uses, environmental impact"], concepts: ["Synthetic fibres are man-made", "Plastics are versatile materials", "Plastics are non-biodegradable", "Environmental impact is significant", "Recycling reduces waste"] },
            { no: 4, title: "Materials: Metals and Non-Metals", topics: ["Physical and chemical properties, reactivity, uses, alloys"], concepts: ["Metals are shiny and conductive", "Non-metals are dull and insulating", "Reactivity series ranks metals", "Alloys are mixtures of metals", "Properties determine use"] },
            { no: 5, title: "Coal and Petroleum", topics: ["Formation of coal and petroleum, fossil fuels, refining, products, conservation"], concepts: ["Coal and petroleum are fossil fuels", "They formed over millions of years", "Refining separates petroleum components", "Fossil fuels are non-renewable", "Conservation is essential"] },
            { no: 6, title: "Combustion and Flame", topics: ["Combustion, types of flames, fuel efficiency, pollution"], concepts: ["Combustion is burning with oxygen", "Flames have different zones", "Fuel efficiency maximizes energy", "Combustion produces pollutants", "Clean fuels reduce pollution"] },
            { no: 7, title: "Conservation of Plants and Animals", topics: ["Deforestation, wildlife conservation, biosphere reserves, Red Data Book, endemic species"], concepts: ["Deforestation destroys habitats", "Wildlife conservation protects species", "Biosphere reserves protect ecosystems", "Red Data Book lists endangered species", "Endemic species are unique to a region"] },
            { no: 8, title: "Cell - Structure and Functions", topics: ["Plant and animal cells, cell organelles, tissues, unicellular and multicellular"], concepts: ["Cell is the basic unit of life", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions", "Tissues are groups of cells"] },
            { no: 9, title: "Reproduction in Animals", topics: ["Modes of reproduction, binary fission, budding, fertilization (internal, external), development"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Fertilization forms a zygote", "Development leads to a new organism"] },
            { no: 10, title: "Reaching the Age of Adolescence", topics: ["Puberty, hormonal changes, reproductive health, adolescent diet, addiction"], concepts: ["Adolescence is a transition period", "Puberty brings physical changes", "Hormones regulate development", "Reproductive health is important", "Healthy habits prevent addiction"] },
            { no: 11, title: "Force and Pressure", topics: ["Types of force, pressure, atmospheric pressure, applications"], concepts: ["Force causes motion or change", "Pressure is force per unit area", "Atmospheric pressure is air weight", "Pressure increases with depth", "Force and pressure have many applications"] },
            { no: 12, title: "Friction", topics: ["Types of friction, advantages and disadvantages, increasing and decreasing friction"], concepts: ["Friction opposes motion", "Types: static, sliding, rolling", "Friction has advantages and disadvantages", "Methods increase or decrease friction", "Friction is essential for movement"] },
            { no: 13, title: "Sound", topics: ["Production and propagation of sound, vibrating bodies, loudness, pitch, range of hearing, noise pollution"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Loudness depends on amplitude", "Pitch depends on frequency", "Noise pollution harms health"] },
            { no: 14, title: "Chemical Effects of Electric Current", topics: ["Conductivity of liquids, electroplating, applications"], concepts: ["Some liquids conduct electricity", "Electrolytes conduct current", "Electroplating coats metals", "Chemical effects have applications", "Current causes chemical changes"] },
            { no: 15, title: "Some Natural Phenomena", topics: ["Lightning, earthquakes, seismic waves, safety measures, earthquake-resistant structures"], concepts: ["Lightning is an electric discharge", "Earthquakes are sudden movements", "Seismographs record earthquakes", "Safety measures protect during disasters", "Earthquake-resistant structures reduce damage"] },
            { no: 16, title: "Light", topics: ["Reflection of light, laws of reflection, mirrors, images, regular and diffuse reflection"], concepts: ["Light travels in straight lines", "Laws of reflection: angle of incidence = angle of reflection", "Mirrors form images", "Regular reflection occurs on smooth surfaces", "Diffuse reflection occurs on rough surfaces"] }
        ]
    },
    icseHistCivClass8: {
        title: "History & Civics", icon: "🌍", board: "ICSE",
        textbook: "ICSE History & Civics Class 8 (Morning Star/Total History)",
        chapters: [
            { no: 1, title: "How, When and Where", topics: ["Historical periods, colonial records, sources of history, archives"], concepts: ["History is studied through sources", "Colonial records provide information", "Archives preserve documents", "Periodization divides history", "Sources are classified as primary and secondary"] },
            { no: 2, title: "From Trade to Territory", topics: ["East India Company, Company rule, administrative changes, Diwani"], concepts: ["East India Company started as traders", "Company gained political power", "Diwani gave revenue rights", "Administrative changes consolidated power", "Colonialism affected India"] },
            { no: 3, title: "Ruling the Cities", topics: ["Urban administration, municipal corporations, governance"], concepts: ["Cities need administration", "Municipal corporations manage cities", "Governance provides services", "Urbanization increased during colonial rule", "City planning is important"] },
            { no: 4, title: "When People Rebel", topics: ["Revolt of 1857, causes, events, consequences"], concepts: ["Revolt of 1857 was a major uprising", "Causes: political, economic, social, religious", "Events spread across India", "Consequences: end of Company rule", "The revolt shaped Indian nationalism"] },
            { no: 5, title: "Colonialism and Tribal Peoples", topics: ["Impact on tribes, forest laws, rebellions"], concepts: ["Colonialism affected tribal life", "Forest laws restricted tribal movement", "Tribes rebelled against exploitation", "Tribal culture was disrupted", "Resistance was widespread"] },
            { no: 6, title: "India After Independence", topics: ["Partition, integration, Constitution, challenges"], concepts: ["India gained independence in 1947", "Partition caused division", "States were integrated", "Constitution was adopted", "New nation faced many challenges"] },
            { no: 7, title: "The Indian Constitution", topics: ["Constitution making, fundamental rights and duties, secularism, democracy"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Fundamental duties guide behaviour", "Secularism treats all religions equally", "Democracy ensures people's rule"] },
            { no: 8, title: "Understanding Laws", topics: ["Making laws, law and justice, legal system, role of MLAs"], concepts: ["Laws are made by the legislature", "Laws maintain order and justice", "Legal system interprets and enforces laws", "MLAs represent people", "Rule of law applies to all"] }
        ]
    },
    icseGeographyClass8: {
        title: "Geography", icon: "🌍", board: "ICSE",
        textbook: "ICSE Geography Class 8 (Total Geography/Morning Star)",
        chapters: [
            { no: 1, title: "Resources", topics: ["Types of resources, resource development, sustainable development"], concepts: ["Resources are useful materials", "Types: natural, human, human-made", "Resource development meets needs", "Sustainable development protects future", "Conservation ensures availability"] },
            { no: 2, title: "Agriculture", topics: ["Types of farming, major crops, agricultural development, Green Revolution"], concepts: ["Agriculture produces food", "Types: subsistence, commercial", "Major crops: rice, wheat, cotton", "Green Revolution increased production", "Technology improves agriculture"] },
            { no: 3, title: "Industries", topics: ["Types of industries, industrial location, impact of industries"], concepts: ["Industries process raw materials", "Types: primary, secondary, tertiary", "Location depends on factors", "Industries impact economy and environment", "Industrialization drives development"] },
            { no: 4, title: "Population", topics: ["Population distribution, density, growth, composition, migration"], concepts: ["Population is the number of people", "Distribution varies by region", "Density is people per unit area", "Growth depends on birth and death rates", "Migration affects population"] },
            { no: 5, title: "Land, Water, and Mineral Resources", topics: ["Land use, water resources, minerals"], concepts: ["Land is used for different purposes", "Water is essential for life", "Minerals are extracted from the Earth", "Resources need conservation", "Sustainable use is important"] },
            { no: 6, title: "Human Resources", topics: ["Population, workforce, education, health"], concepts: ["People are human resources", "Workforce drives the economy", "Education improves productivity", "Health is essential for work", "Human capital is valuable"] },
            { no: 7, title: "Maps and Map Reading", topics: ["Types of maps, map symbols, scale, directions"], concepts: ["Maps represent the Earth's surface", "Symbols show features on maps", "Scale shows the relationship between distance", "Directions help navigate", "Maps are useful tools"] },
            { no: 8, title: "Natural Hazards and Disasters", topics: ["Earthquakes, floods, droughts, cyclones, management"], concepts: ["Natural hazards cause damage", "Disasters affect many people", "Management reduces impact", "Preparedness saves lives", "Mitigation is important"] }
        ]
    },
    icseCompAppClass8: {
        title: "Computer Applications", icon: "🤖", board: "ICSE",
        textbook: "ICSE Computer Applications Class 8 (Sumita Arora/P. Kamal)",
        chapters: [
            { no: 1, title: "Introduction to Computers", topics: ["Computer history, generations, types of computers, applications"], concepts: ["Computers are electronic devices", "Generations show evolution", "Types: super, mainframe, mini, micro", "Computers are used everywhere", "Technology advances rapidly"] },
            { no: 2, title: "Number Systems", topics: ["Binary, octal, decimal, hexadecimal", "Conversion between number systems"], concepts: ["Computers use binary (0 and 1)", "Decimal is base 10", "Binary is base 2", "Conversion links number systems", "Number systems represent data"] },
            { no: 3, title: "Logic Gates", topics: ["AND, OR, NOT, NAND, NOR, XOR", "Truth tables", "Boolean expressions"], concepts: ["Logic gates perform operations", "AND gives true if all inputs are true", "OR gives true if any input is true", "NOT inverts the input", "Gates build digital circuits"] },
            { no: 4, title: "Introduction to Java", topics: ["Java features, JDK, JRE, JVM, writing first program"], concepts: ["Java is an object-oriented language", "JDK contains development tools", "JRE runs Java programs", "JVM executes bytecode", "Java is platform-independent"] },
            { no: 5, title: "Variables and Data Types", topics: ["Primitive types (int, float, double, char, boolean)", "Variables, constants, identifiers"], concepts: ["Variables store data", "Data types define the kind of data", "int stores integers", "float/double store decimals", "Constants do not change"] },
            { no: 6, title: "Operators and Expressions", topics: ["Arithmetic, relational, logical, assignment operators", "Precedence and associativity"], concepts: ["Operators perform operations", "Arithmetic: +, −, *, /, %", "Relational: ==, !=, <, >", "Logical: &&, ||, !", "Precedence determines order"] },
            { no: 7, title: "Control Structures", topics: ["if, if-else, switch, nested if", "Decision making"], concepts: ["Control structures direct flow", "if executes code conditionally", "if-else has two branches", "switch selects among options", "Decision making is essential"] },
            { no: 8, title: "Loops", topics: ["for, while, do-while", "Nested loops", "Break and continue"], concepts: ["Loops repeat code", "for loops have a counter", "while loops check condition first", "do-while executes at least once", "Break exits, continue skips"] }
        ]
    },
    // ==================== ICSE CLASS 9 ====================
    icseMathClass9: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 9 (R.S. Aggarwal / Selina)",
        chapters: [
            { no: 1, title: "Number Systems", topics: ["Real numbers, rational and irrational numbers, Euclid's division lemma, fundamental theorem of arithmetic"], concepts: ["Real numbers include rational and irrational", "Rational numbers can be written as p/q", "Irrational numbers cannot be written as p/q", "Euclid's lemma finds HCF", "Fundamental theorem states every number has unique prime factorization"] },
            { no: 2, title: "Polynomials", topics: ["Types of polynomials, zeroes, remainder and factor theorems, factorization"], concepts: ["Polynomials have variables and coefficients", "Zeroes are values that make polynomial zero", "Remainder theorem finds remainder on division", "Factor theorem checks if a factor", "Factorization breaks polynomials into factors"] },
            { no: 3, title: "Coordinate Geometry", topics: ["Cartesian plane, coordinates of a point, quadrants, plotting points"], concepts: ["Cartesian plane has x and y axes", "Coordinates locate a point", "Quadrants divide the plane", "Plotting shows position visually", "Geometry and algebra connect"] },
            { no: 4, title: "Linear Equations in Two Variables", topics: ["Equation of a line, solutions, graphing, simultaneous equations"], concepts: ["Linear equations have degree 1", "Two variables need two equations", "Graph is a straight line", "Solutions satisfy the equation", "Simultaneous equations find common values"] },
            { no: 5, title: "Introduction to Euclid's Geometry", topics: ["Euclid's axioms, postulates, theorems, definitions"], concepts: ["Euclid is the father of geometry", "Axioms are self-evident truths", "Postulates are assumptions", "Theorems are proven statements", "Geometry is logically structured"] },
            { no: 6, title: "Lines and Angles", topics: ["Types of angles, pairs of angles, parallel lines, transversal, angle sum property"], concepts: ["Angles are measured in degrees", "Complementary angles sum to 90°", "Supplementary angles sum to 180°", "Parallel lines never meet", "Transversal creates angle pairs"] },
            { no: 7, title: "Triangles", topics: ["Congruence, criteria (SSS, SAS, ASA, RHS), properties, inequalities"], concepts: ["Triangles have 3 sides and 3 angles", "Congruent triangles are identical", "Criteria determine congruence", "Properties define triangle types", "Inequalities relate sides and angles"] },
            { no: 8, title: "Quadrilaterals", topics: ["Types of quadrilaterals, properties, angle sum, mid-point theorem"], concepts: ["Quadrilaterals have 4 sides", "Angle sum is 360°", "Types: parallelogram, rectangle, square, rhombus, trapezium", "Properties define each type", "Mid-point theorem relates to triangles"] },
            { no: 9, title: "Areas of Parallelograms and Triangles", topics: ["Area formulas, figures on same base and between same parallels"], concepts: ["Area measures the space inside", "Parallelogram area = base × height", "Triangle area = ½ × base × height", "Figures on same base have equal areas", "Area is used in real life"] },
            { no: 10, title: "Circles", topics: ["Parts of a circle, chords, arcs, angles, cyclic quadrilaterals"], concepts: ["A circle is a set of points equidistant from center", "Chords connect two points on circle", "Arcs are parts of the circumference", "Angles subtended by arcs have properties", "Cyclic quadrilaterals have special properties"] },
            { no: 11, title: "Constructions", topics: ["Bisecting angles, perpendicular bisectors, constructing triangles"], concepts: ["Constructions use ruler and compass", "Bisecting divides into equal parts", "Perpendicular bisectors are at 90°", "Triangles are constructed with given measurements", "Accuracy is important"] },
            { no: 12, title: "Heron's Formula", topics: ["Area of triangle using Heron's formula, area of quadrilaterals"], concepts: ["Heron's formula finds area from sides", "s = (a+b+c)/2 is semi-perimeter", "Area = √(s(s-a)(s-b)(s-c))", "Formula works for any triangle", "Useful when height is not known"] },
            { no: 13, title: "Surface Areas and Volumes", topics: ["Cube, cuboid, cylinder, cone, sphere, hemisphere"], concepts: ["Surface area is the total outer area", "Volume is the space inside", "Formulas apply to different shapes", "Units measure area and volume", "Mensuration applies to real objects"] },
            { no: 14, title: "Statistics", topics: ["Collection, presentation, mean, median, mode, bar graphs, histograms"], concepts: ["Statistics studies data", "Data is collected and presented", "Mean is the average", "Median is the middle value", "Mode is the most frequent value"] },
            { no: 15, title: "Probability", topics: ["Experimental probability, events, outcomes, trials"], concepts: ["Probability measures likelihood", "Experimental probability uses data", "Events are outcomes of interest", "Probability ranges from 0 to 1", "Probability is used in decision making"] }
        ]
    },
    icseEngLangClass9: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "ICSE English Language Class 9 (Wren & Martin/Oxford)",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Unseen passages, note-making, summary, vocabulary"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Note-making organizes information", "Summary condenses the text", "Vocabulary aids understanding"] },
            { no: 2, title: "Writing", topics: ["Essay, letter (formal/informal), article, report, speech"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Articles and reports are factual", "Speeches are for oral delivery", "Writing organizes and communicates thoughts"] },
            { no: 3, title: "Grammar - Nouns, Pronouns, Verbs", topics: ["Types, tenses, subject-verb agreement, voice"], concepts: ["Nouns name people, places, things", "Pronouns replace nouns", "Tense shows time of action", "Voice shows who performs the action", "Subject and verb must agree"] },
            { no: 4, title: "Grammar - Adjectives, Adverbs, Prepositions", topics: ["Degrees, types, usage, correction"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Prepositions show relationships", "Comparison uses -er, -est or more, most", "They enrich sentences"] },
            { no: 5, title: "Grammar - Conjunctions, Interjections, Clauses", topics: ["Types, usage, complex sentences"], concepts: ["Conjunctions join words and sentences", "Interjections express emotion", "Clauses are groups of words with a verb", "Complex sentences have main and subordinate clauses", "They improve sentence structure"] },
            { no: 6, title: "Grammar - Direct and Indirect Speech", topics: ["Changing speech, tense changes, pronoun changes"], concepts: ["Direct speech quotes exact words", "Indirect speech reports meaning", "Tense changes in indirect speech", "Pronouns change according to context", "Reporting verbs introduce speech"] },
            { no: 7, title: "Grammar - Punctuation and Editing", topics: ["Punctuation marks, error correction, omission, addition"], concepts: ["Punctuation clarifies meaning", "Error correction improves writing", "Omission removes unnecessary words", "Addition adds missing words", "Correct grammar is essential"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems and prose, appreciation, analysis"], concepts: ["Poetry uses rhythm and rhyme", "Prose tells in sentences", "Appreciation develops aesthetic sense", "Analysis builds critical thinking", "Literature enriches language"] }
        ]
    },
    icseEngLitClass9: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Class 9 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems, rhyme, rhythm, imagery, figures of speech, analysis"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Analysis builds understanding"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories, characters, plot, theme, analysis"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Analysis builds critical thinking"] },
            { no: 3, title: "Plays (Drama)", topics: ["Reading scripts, dialogue, characters, staging, analysis"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 4, title: "Prose Passages", topics: ["Reading passages, main idea, details, vocabulary, analysis"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Analysis builds understanding"] },
            { no: 5, title: "Novel Extracts", topics: ["Reading novel extracts, characters, plot, setting, analysis"], concepts: ["Novels are long narratives", "Characters drive the story", "Plot unfolds over chapters", "Setting is the time and place", "Analysis builds understanding"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions, personal response, inferences, writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass9: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Class 9 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "कविताएँ", topics: ["पठन", "अर्थ", "छंद", "अलंकार", "भाव"], concepts: ["कविताएँ भाव व्यक्त करती ह", "छंद कविता को संगीतमय बनाता ह", "अलंकार सौंदर्य बढ़ाते ह", "अर्थ समझना ज़रूरी ह", "कविता स प्रेरणा मिलती ह"] },
            { no: 2, title: "कहानियाँ", topics: ["पठन", "चरित्र", "कथानक", "संदेश", "विश्लेषण"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती ह", "चरित्र कहानी को जीवित करते ह", "कथानक घटनाओँ का क्रम ह", "संदेश जीवन में काम आता ह", "पठन स कल्पनाशक्ति बढ़ती ह"] },
            { no: 3, title: "गद्य", topics: ["पठन", "मुख्य विचार", "विवरण", "शब्दावली", "विश्लेषण"], concepts: ["गद्य वाक्य में बताता ह", "मुख्य विचार केंद्रीय बिंदु ह", "विवरण मुख्य विचार को सहायता देता ह", "शब्दावली समझ में मदद करती ह", "विश्लेषण ज्ञान बढ़ाता ह"] },
            { no: 4, title: "नाटक", topics: ["पठन", "संवाद", "पात्र", "रंगमंच", "विश्लेषण"], concepts: ["नाटक प्रदर्शन के लिए होता ह", "संवाद चरित्र दिखाते ह", "पात्र कथा आगे बढ़ाते ह", "रंगमंच नाटक को जीवित करता ह", "नाटक स जीवन की सीख मिलती ह"] },
            { no: 5, title: "व्याकरण", topics: ["संधि", "समास", "पर्ययवाची", "विलोम", "मुहावरे"], concepts: ["संधि स शब्द जुड़ते ह", "समास स शब्द छोटे होते ह", "पर्ययवाची एक ही अर्थ देते ह", "विलोम विपरीत अर्थ देते ह", "मुहावरे भाषा को समृद्ध करते ह"] }
        ]
    },
    icsePhysicsClass9: {
        title: "Physics", icon: "🔬", board: "ICSE",
        textbook: "Selina Concise Physics Class 9 (ICSE)",
        chapters: [
            { no: 1, title: "Measurements and Experimentation", topics: ["Units, SI system, measurement of length, mass, time, error analysis"], concepts: ["Measurement compares with a standard", "SI system has 7 base units", "Length, mass, time are fundamental", "Errors occur in measurement", "Accuracy and precision matter"] },
            { no: 2, title: "Motion in One Dimension", topics: ["Distance, displacement, speed, velocity, acceleration, equations of motion"], concepts: ["Motion is change in position", "Distance is total path, displacement is shortest", "Speed is distance/time, velocity is displacement/time", "Acceleration is change in velocity", "Equations describe motion"] },
            { no: 3, title: "Laws of Motion", topics: ["Newton's laws, force, momentum, inertia, action-reaction"], concepts: ["Force causes motion or change", "Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action-reaction", "Momentum is mass × velocity"] },
            { no: 4, title: "Pressure in Fluids and Atmospheric Pressure", topics: ["Pressure, Pascal's law, atmospheric pressure, buoyancy, Archimedes' principle"], concepts: ["Pressure is force per unit area", "Fluids exert pressure in all directions", "Atmospheric pressure is air weight", "Buoyancy pushes objects up", "Archimedes' principle explains floating"] },
            { no: 5, title: "Upthrust in Fluids, Archimedes' Principle and Floatation", topics: ["Upthrust, density, relative density, laws of floatation"], concepts: ["Upthrust is the upward force", "Density is mass per unit volume", "Relative density compares with water", "Objects float if density is less", "Laws explain floatation"] },
            { no: 6, title: "Heat and Energy", topics: ["Heat, temperature, specific heat, thermal expansion, energy forms"], concepts: ["Heat is a form of energy", "Temperature measures hotness", "Specific heat is heat capacity", "Thermal expansion occurs on heating", "Energy transforms between forms"] },
            { no: 7, title: "Sound", topics: ["Production, propagation, reflection, echo, characteristics, noise pollution"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Reflection causes echo", "Loudness, pitch, quality are characteristics", "Noise pollution harms health"] },
            { no: 8, title: "Current Electricity", topics: ["Electric current, potential difference, resistance, Ohm's law, circuits"], concepts: ["Current is flow of charge", "Potential difference drives current", "Resistance opposes current", "Ohm's law: V = IR", "Circuits power devices"] },
            { no: 9, title: "Magnetism", topics: ["Magnets, magnetic field, properties, Earth's magnetism, electromagnets"], concepts: ["Magnets attract magnetic materials", "Magnetic field surrounds magnets", "Earth acts as a magnet", "Electromagnets use current", "Magnetism has many uses"] }
        ]
    },
    icseChemistryClass9: {
        title: "Chemistry", icon: "🧪", board: "ICSE",
        textbook: "Selina Concise Chemistry Class 9 (ICSE)",
        chapters: [
            { no: 1, title: "The Language of Chemistry", topics: ["Elements, compounds, symbols, valency, chemical formulas, equations"], concepts: ["Elements are pure substances", "Compounds are made of elements", "Symbols represent elements", "Valency is combining capacity", "Equations show reactions"] },
            { no: 2, title: "Chemical Changes and Reactions", topics: ["Types of reactions, signs of reactions, balancing equations"], concepts: ["Chemical changes form new substances", "Types: combination, decomposition, displacement, double displacement", "Signs: colour change, gas, precipitate, heat", "Equations must be balanced", "Reactions follow laws"] },
            { no: 3, title: "Water", topics: ["Properties of water, composition, hardness, water pollution, conservation"], concepts: ["Water is essential for life", "Water is H₂O", "Hard water has dissolved salts", "Pollution harms water", "Conservation is essential"] },
            { no: 4, title: "Atomic Structure and Chemical Bonding", topics: ["Atom, subatomic particles, electronic configuration, ionic and covalent bonds"], concepts: ["Atoms are the building blocks", "Subatomic particles: protons, neutrons, electrons", "Electronic configuration describes arrangement", "Ionic bonds transfer electrons", "Covalent bonds share electrons"] },
            { no: 5, title: "The Periodic Table and Periodicity", topics: ["Groups, periods, properties, trends, classification"], concepts: ["Periodic table organizes elements", "Groups are vertical, periods are horizontal", "Properties show trends", "Metals, non-metals, metalloids", "Classification simplifies study"] },
            { no: 6, title: "Study of the First Element - Hydrogen", topics: ["Properties, preparation, uses, position in periodic table"], concepts: ["Hydrogen is the lightest element", "It is highly flammable", "Prepared by reaction with acids", "Used in many industries", "Position is unique"] },
            { no: 7, title: "Study of Gas Laws", topics: ["Boyle's law, Charles' law, absolute temperature, combined gas law"], concepts: ["Gases have predictable behaviour", "Boyle's law: P ∝ 1/V", "Charles' law: V ∝ T", "Absolute temperature is in Kelvin", "Combined law relates P, V, T"] }
        ]
    },
    icseBiologyClass9: {
        title: "Biology", icon: "🔬", board: "ICSE",
        textbook: "Selina Concise Biology Class 9 (ICSE)",
        chapters: [
            { no: 1, title: "The Cell - A Unit of Life", topics: ["Cell structure, organelles, plant and animal cells, cell division"], concepts: ["Cell is the basic unit of life", "Organelles perform specific functions", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Cell division produces new cells"] },
            { no: 2, title: "Diversity in Living Organisms", topics: ["Classification, five kingdom, biodiversity, naming"], concepts: ["Classification organizes living things", "Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia", "Biodiversity is variety of life", "Naming follows binomial system", "Classification aids study"] },
            { no: 3, title: "Genetics", topics: ["Mendel's laws, inheritance, genes, chromosomes, DNA"], concepts: ["Genetics studies heredity", "Mendel's laws explain inheritance", "Genes carry hereditary information", "Chromosomes contain genes", "DNA is the genetic material"] },
            { no: 4, title: "Human Anatomy and Physiology - Digestive System", topics: ["Alimentary canal, digestion, absorption, enzymes"], concepts: ["Digestion breaks down food", "Alimentary canal is the digestive tract", "Enzymes catalyze digestion", "Nutrients are absorbed", "Digestion provides energy"] },
            { no: 5, title: "Human Anatomy and Physiology - Circulatory System", topics: ["Heart, blood, blood vessels, circulation, blood groups"], concepts: ["Circulatory system transports substances", "Heart pumps blood", "Blood carries oxygen and nutrients", "Vessels carry blood", "Blood groups are important"] },
            { no: 6, title: "Human Anatomy and Physiology - Respiratory System", topics: ["Lungs, breathing, gas exchange, respiration"], concepts: ["Respiration exchanges gases", "Lungs are the organs", "Breathing moves air in and out", "Gas exchange occurs in alveoli", "Oxygen is used, CO₂ is released"] },
            { no: 7, title: "Human Anatomy and Physiology - Skeletal System", topics: ["Bones, joints, skeleton, movements"], concepts: ["Skeleton supports the body", "Bones protect organs", "Joints allow movement", "Skeleton has 206 bones", "Movements are possible due to joints"] },
            { no: 8, title: "Environment", topics: ["Ecosystem, food chain, food web, pollution, conservation"], concepts: ["Ecosystem is a community of organisms", "Food chain shows energy flow", "Food web is interconnected chains", "Pollution harms the environment", "Conservation protects biodiversity"] }
        ]
    },
    icseHistCivClass9: {
        title: "History & Civics", icon: "🌍", board: "ICSE",
        textbook: "ICSE History & Civics Class 9 (Morning Star/Total History)",
        chapters: [
            { no: 1, title: "The French Revolution", topics: ["Causes, events, Napoleon, impact"], concepts: ["French Revolution began in 1789", "Causes: social inequality, financial crisis", "Events: storming of Bastille, Reign of Terror", "Napoleon rose to power", "Revolution spread democratic ideas"] },
            { no: 2, title: "The Rise of Nationalism in Europe", topics: ["Nationalism, unification of Italy and Germany, Balkans"], concepts: ["Nationalism is love for one's nation", "Italy and Germany were unified", "Balkans were a region of conflict", "Nationalism shaped Europe", "Wars followed nationalism"] },
            { no: 3, title: "The Making of Nationalism in India", topics: ["Nationalism, Indian National Congress, leaders, movement"], concepts: ["Nationalism grew in India", "Congress was formed in 1885", "Leaders like Gandhi led the movement", "Non-cooperation and civil disobedience", "India gained independence in 1947"] },
            { no: 4, title: "Democracy in the Contemporary World", topics: ["Democracy, types, features, challenges"], concepts: ["Democracy is rule by the people", "Types: direct and representative", "Features: elections, rights, rule of law", "Challenges: corruption, inequality", "Democracy is the best form of government"] },
            { no: 5, title: "The Constitution of India", topics: ["Making, features, fundamental rights, duties, directive principles"], concepts: ["Constitution is the supreme law", "Features: federal, parliamentary, secular", "Fundamental rights protect citizens", "Fundamental duties guide behaviour", "Directive principles guide policy"] },
            { no: 6, title: "Institutions of Democracy", topics: ["Parliament, President, Prime Minister, Judiciary, Election Commission"], concepts: ["Parliament makes laws", "President is the head of state", "Prime Minister heads the government", "Judiciary interprets laws", "Election Commission conducts elections"] },
            { no: 7, title: "The Electoral Process and Political Parties", topics: ["Elections, voting, parties, election commission"], concepts: ["Elections choose representatives", "Voting is a right and duty", "Parties contest elections", "Election Commission ensures fairness", "Democracy needs free elections"] }
        ]
    },
    icseGeographyClass9: {
        title: "Geography", icon: "🌍", board: "ICSE",
        textbook: "ICSE Geography Class 9 (Total Geography/Morning Star)",
        chapters: [
            { no: 1, title: "India - Size and Location", topics: ["Location, size, neighbours, latitudes, longitudes"], concepts: ["India is a large country", "Location is in South Asia", "Neighbours share borders", "Latitudes and longitudes locate India", "Size is 3.28 million sq km"] },
            { no: 2, title: "Physical Features of India", topics: ["Himalayas, Northern Plains, Peninsular Plateau, coasts, islands"], concepts: ["India has diverse physical features", "Himalayas are young fold mountains", "Northern Plains are fertile", "Peninsular Plateau is old", "Coasts and islands are important"] },
            { no: 3, title: "Drainage", topics: ["Rivers, Himalayan rivers, Peninsular rivers, lakes, water resources"], concepts: ["Rivers are vital water sources", "Himalayan rivers are perennial", "Peninsular rivers are seasonal", "Lakes store water", "Water resources need conservation"] },
            { no: 4, title: "Climate", topics: ["Monsoon, seasons, factors affecting climate, distribution of rainfall"], concepts: ["India has a monsoon climate", "Seasons: summer, winter, rainy", "Factors: latitude, altitude, distance from sea", "Rainfall varies across India", "Climate affects life"] },
            { no: 5, title: "Natural Vegetation and Wildlife", topics: ["Types of vegetation, forests, wildlife, conservation, biosphere reserves"], concepts: ["Vegetation varies by climate", "Forests are classified by rainfall", "Wildlife is diverse", "Conservation protects biodiversity", "Biosphere reserves protect ecosystems"] },
            { no: 6, title: "Population", topics: ["Population distribution, growth, composition, census, challenges"], concepts: ["Population is the number of people", "Distribution varies by region", "Growth depends on birth and death rates", "Census collects data", "Population poses challenges"] },
            { no: 7, title: "Map Work", topics: ["Types of maps, map symbols, scale, directions, reading maps"], concepts: ["Maps represent the Earth's surface", "Symbols show features", "Scale shows distance relationship", "Directions help navigate", "Maps are useful tools"] }
        ]
    },
    icseCompAppClass9: {
        title: "Computer Applications", icon: "🤖", board: "ICSE",
        textbook: "ICSE Computer Applications Class 9 (Sumita Arora/P. Kamal)",
        chapters: [
            { no: 1, title: "Boolean Algebra", topics: ["Logic gates, truth tables, Boolean expressions, laws, De Morgan's theorems"], concepts: ["Boolean algebra deals with binary values", "Logic gates perform operations", "Truth tables show all outcomes", "Laws simplify expressions", "De Morgan's theorems transform expressions"] },
            { no: 2, title: "Object-Oriented Programming", topics: ["OOP concepts, classes, objects, methods, encapsulation, inheritance, polymorphism"], concepts: ["OOP organizes code around objects", "Classes are blueprints", "Objects are instances", "Encapsulation bundles data and methods", "Inheritance and polymorphism extend functionality"] },
            { no: 3, title: "Data Types and Variables", topics: ["Primitive and reference types, variables, constants, type conversion"], concepts: ["Data types define the kind of data", "Primitive types: int, float, double, char, boolean", "Reference types: String, arrays", "Variables store data", "Type conversion changes data type"] },
            { no: 4, title: "Operators and Expressions", topics: ["Arithmetic, relational, logical, bitwise, assignment, ternary operators"], concepts: ["Operators perform operations", "Arithmetic: +, −, *, /, %", "Relational: ==, !=, <, >", "Logical: &&, ||, !", "Ternary is a shorthand for if-else"] },
            { no: 5, title: "Control Structures", topics: ["if, if-else, switch, nested, break, continue"], concepts: ["Control structures direct flow", "if executes code conditionally", "if-else has two branches", "switch selects among options", "Break and continue control loops"] },
            { no: 6, title: "Loops", topics: ["for, while, do-while, nested loops, infinite loops"], concepts: ["Loops repeat code", "for loops have a counter", "while loops check condition first", "do-while executes at least once", "Nested loops are loops within loops"] },
            { no: 7, title: "Arrays", topics: ["Declaration, initialization, one-dimensional and two-dimensional arrays, traversal"], concepts: ["Arrays store multiple values", "Declaration specifies type and size", "Initialization sets values", "One-dimensional is a list", "Two-dimensional is a matrix"] },
            { no: 8, title: "Methods", topics: ["Definition, calling, parameters, return type, overloading, scope"], concepts: ["Methods are reusable blocks of code", "Definition specifies the method", "Parameters pass values", "Return type specifies the output", "Overloading allows same name with different parameters"] }
        ]
    },
    // ==================== ICSE CLASS 10 ====================
    icseMathClass10: {
        title: "Mathematics", icon: "🔢", board: "ICSE",
        textbook: "ICSE Mathematics Class 10 (R.S. Aggarwal / Selina)",
        chapters: [
            { no: 1, title: "Compound Interest", topics: ["Interest, amount, formula, compound interest for different periods, depreciation"], concepts: ["Interest is the cost of borrowing", "Compound interest earns interest on interest", "A = P(1 + r/100)^n", "Depreciation reduces value", "Compound interest grows faster than simple interest"] },
            { no: 2, title: "Banking", topics: ["Recurring deposit, matured value, interest calculation"], concepts: ["Banking involves deposits and withdrawals", "Recurring deposit is monthly savings", "Matured value includes interest", "Interest is calculated on monthly balances", "Banking is a financial service"] },
            { no: 3, title: "Shares and Dividends", topics: ["Shares, face value, market value, dividend, return on investment"], concepts: ["Shares are units of ownership", "Face value is the nominal value", "Market value is the trading price", "Dividend is the return on shares", "Return on investment measures profit"] },
            { no: 4, title: "Linear Inequations", topics: ["Inequations, solution set, representation on number line"], concepts: ["Inequations show inequality", "Solution set contains all valid values", "Number line represents solutions", "Inequations have ranges of values", "Inequations model real situations"] },
            { no: 5, title: "Quadratic Equations", topics: ["Standard form, factorization, quadratic formula, nature of roots, word problems"], concepts: ["Quadratic equations have degree 2", "Standard form: ax² + bx + c = 0", "Factorization breaks into factors", "Quadratic formula: x = (-b ± √(b²-4ac))/2a", "Discriminant determines nature of roots"] },
            { no: 6, title: "Arithmetic Progression", topics: ["Sequence, series, nth term, sum of n terms, word problems"], concepts: ["AP has a constant difference between terms", "nth term: a + (n-1)d", "Sum: n/2(2a + (n-1)d)", "Series is the sum of terms", "AP models patterns"] },
            { no: 7, title: "Matrices", topics: ["Types of matrices, operations, equality, transpose"], concepts: ["Matrices are arrays of numbers", "Types: row, column, square, identity", "Operations: addition, subtraction, multiplication", "Equality requires same order and elements", "Transpose swaps rows and columns"] },
            { no: 8, title: "Reflection", topics: ["Reflection in x-axis, y-axis, origin, line y = 0, x = 0"], concepts: ["Reflection produces a mirror image", "Reflection in x-axis changes sign of y", "Reflection in y-axis changes sign of x", "Reflection in origin changes both signs", "Reflection is a transformation"] },
            { no: 9, title: "Ratio and Proportion", topics: ["Ratio, proportion, compound ratio, continued proportion, properties"], concepts: ["Ratio compares two quantities", "Proportion states two ratios are equal", "Compound ratio multiplies ratios", "Continued proportion has equal ratios", "Properties help solve problems"] },
            { no: 10, title: "Remainder and Factor Theorems", topics: ["Remainder theorem, factor theorem, factorization of polynomials"], concepts: ["Remainder theorem finds remainder on division", "Factor theorem checks if a factor", "Factorization breaks polynomials", "Theorems simplify polynomial work", "They are useful in algebra"] },
            { no: 11, title: "Geometry - Section and Mid-Point Formula", topics: ["Section formula, mid-point formula, ratio, division of line segment"], concepts: ["Section formula divides a line segment", "Mid-point formula finds the middle", "Ratio determines the division point", "Coordinates locate points", "Geometry and algebra connect"] },
            { no: 12, title: "Geometry - Equation of a Line", topics: ["Slope, intercept, equation forms, parallel and perpendicular lines"], concepts: ["Slope is the steepness of a line", "Intercept is where the line meets the axis", "Equation: y = mx + c", "Parallel lines have equal slopes", "Perpendicular lines have negative reciprocal slopes"] },
            { no: 13, title: "Geometry - Similarity", topics: ["Similar figures, criteria, properties, areas of similar triangles"], concepts: ["Similar figures have the same shape", "Criteria: AA, SSS, SAS", "Corresponding sides are proportional", "Areas are in the square of the ratio", "Similarity is used in real life"] },
            { no: 14, title: "Geometry - Theorems on Areas", topics: ["Area theorems, parallelograms, triangles, trapeziums"], concepts: ["Area theorems relate figures", "Parallelograms on same base have equal areas", "Triangles on same base have equal areas", "Trapeziums have special properties", "Theorems simplify area calculation"] },
            { no: 15, title: "Geometry - Circles", topics: ["Chords, arcs, angles, cyclic quadrilaterals, tangent, secant"], concepts: ["Circles have special properties", "Chords connect two points", "Angles subtended by arcs have properties", "Cyclic quadrilaterals have opposite angles summing to 180°", "Tangent touches at one point"] },
            { no: 16, title: "Constructions", topics: ["Circumcircle, incircle, tangents, regular polygons"], concepts: ["Constructions use ruler and compass", "Circumcircle passes through vertices", "Incircle touches all sides", "Tangents touch at one point", "Accuracy is important"] },
            { no: 17, title: "Mensuration - Solids", topics: ["Cylinder, cone, sphere, hemisphere, combination of solids, volume, surface area"], concepts: ["Mensuration calculates area and volume", "Formulas apply to different solids", "Surface area is the total outer area", "Volume is the space inside", "Combined solids need careful calculation"] },
            { no: 18, title: "Trigonometry", topics: ["Trigonometric ratios, identities, angles of elevation and depression, heights and distances"], concepts: ["Trigonometry studies triangles", "Ratios: sin, cos, tan", "Identities relate ratios", "Angles of elevation and depression measure height", "Trigonometry solves real problems"] },
            { no: 19, title: "Statistics", topics: ["Mean, median, mode, quartiles, ogive, histograms"], concepts: ["Statistics studies data", "Mean is the average", "Median is the middle value", "Mode is the most frequent value", "Ogive shows cumulative frequency"] },
            { no: 20, title: "Probability", topics: ["Events, outcomes, trials, theoretical probability, complementary events"], concepts: ["Probability measures likelihood", "Events are outcomes of interest", "Probability ranges from 0 to 1", "Complementary events sum to 1", "Probability is used in decision making"] },
            { no: 21, title: "GST (Goods and Services Tax)", topics: ["GST, input tax, output tax, tax calculation, invoice"], concepts: ["GST is an indirect tax", "Input tax is paid on purchases", "Output tax is charged on sales", "GST = Output tax − Input tax", "GST simplifies taxation"] }
        ]
    },
    icseEngLangClass10: {
        title: "English Language", icon: "🔤", board: "ICSE",
        textbook: "ICSE English Language Class 10 (Wren & Martin/Oxford)",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Unseen passages, note-making, summary, vocabulary, inference"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Note-making organizes information", "Summary condenses the text", "Inference goes beyond the text"] },
            { no: 2, title: "Writing", topics: ["Essay, letter (formal/informal), article, report, speech, debate"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Articles and reports are factual", "Speeches and debates are for oral delivery", "Writing organizes and communicates thoughts"] },
            { no: 3, title: "Grammar - Nouns, Pronouns, Verbs", topics: ["Types, tenses, subject-verb agreement, voice"], concepts: ["Nouns name people, places, things", "Pronouns replace nouns", "Tense shows time of action", "Voice shows who performs the action", "Subject and verb must agree"] },
            { no: 4, title: "Grammar - Adjectives, Adverbs, Prepositions", topics: ["Degrees, types, usage, correction"], concepts: ["Adjectives describe nouns", "Adverbs describe verbs", "Prepositions show relationships", "Comparison uses -er, -est or more, most", "They enrich sentences"] },
            { no: 5, title: "Grammar - Conjunctions, Clauses, Interjections", topics: ["Types, usage, complex sentences, error correction"], concepts: ["Conjunctions join words and sentences", "Clauses are groups of words with a verb", "Complex sentences have main and subordinate clauses", "Interjections express emotion", "They improve sentence structure"] },
            { no: 6, title: "Grammar - Direct and Indirect Speech", topics: ["Changing speech, tense changes, pronoun changes, reporting verbs"], concepts: ["Direct speech quotes exact words", "Indirect speech reports meaning", "Tense changes in indirect speech", "Pronouns change according to context", "Reporting verbs introduce speech"] },
            { no: 7, title: "Grammar - Punctuation, Editing, Omission", topics: ["Punctuation marks, error correction, omission, addition"], concepts: ["Punctuation clarifies meaning", "Error correction improves writing", "Omission removes unnecessary words", "Addition adds missing words", "Correct grammar is essential"] },
            { no: 8, title: "Poetry and Prose", topics: ["Reading poems and prose, appreciation, analysis, literary devices"], concepts: ["Poetry uses rhythm and rhyme", "Prose tells in sentences", "Appreciation develops aesthetic sense", "Analysis builds critical thinking", "Literary devices add beauty"] }
        ]
    },
    icseEngLitClass10: {
        title: "English Literature", icon: "📖", board: "ICSE",
        textbook: "ICSE English Literature Class 10 (Collins/Longman)",
        chapters: [
            { no: 1, title: "Poems", topics: ["Reading poems, rhyme, rhythm, imagery, figures of speech, analysis"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Analysis builds understanding"] },
            { no: 2, title: "Short Stories", topics: ["Reading stories, characters, plot, theme, analysis"], concepts: ["Stories have characters", "Plot is the sequence of events", "Theme is the central idea", "Stories entertain and educate", "Analysis builds critical thinking"] },
            { no: 3, title: "Plays (Drama)", topics: ["Reading scripts, dialogue, characters, staging, analysis"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 4, title: "Prose Passages", topics: ["Reading passages, main idea, details, vocabulary, analysis"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Analysis builds understanding"] },
            { no: 5, title: "Novel", topics: ["Reading novel, characters, plot, setting, theme, analysis"], concepts: ["Novels are long narratives", "Characters drive the story", "Plot unfolds over chapters", "Setting is the time and place", "Analysis builds understanding"] },
            { no: 6, title: "Comprehension and Response", topics: ["Answering questions, personal response, inferences, writing about literature"], concepts: ["Questions check understanding", "Personal response shows opinion", "Inferences go beyond text", "Writing about literature deepens insight", "Analysis builds critical thinking"] }
        ]
    },
    icseHindiClass10: {
        title: "Hindi", icon: "📖", board: "ICSE",
        textbook: "ICSE Hindi Class 10 (Rachana/Sugam)",
        chapters: [
            { no: 1, title: "कविताएँ", topics: ["पठन", "अर्थ", "छंद", "अलंकार", "भाव", "विश्लेषण"], concepts: ["कविताएँ भाव व्यक्त करती हैं", "छंद कविता को संगीतमय बनाता है", "अलंकार सौंदर्य बढ़ाते हैं", "अर्थ समझना ज़रूरी है", "कविता से प्रेरणा मिलती है"] },
            { no: 2, title: "कहानियाँ", topics: ["पठन", "चरित्र", "कथानक", "संदेश", "विश्लेषण"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "चरित्र कहानी को जीवित करते हैं", "कथानक घटनाओँ का क्रम है", "संदेश जीवन में काम आता है", "पठन से कल्पनाशक्ति बढ़ती है"] },
            { no: 3, title: "गद्य", topics: ["पठन", "मुख्य विचार", "विवरण", "शब्दावली", "विश्लेषण"], concepts: ["गद्य वाक्य में बताता है", "मुख्य विचार केंद्रीय बिंदु है", "विवरण मुख्य विचार को सहायता देता है", "शब्दावली समझ में मदद करती है", "विश्लेषण ज्ञान बढ़ाता है"] },
            { no: 4, title: "नाटक", topics: ["पठन", "संवाद", "पात्र", "रंगमंच", "विश्लेषण"], concepts: ["नाटक प्रदर्शन के लिए होता है", "संवाद चरित्र दिखाते हैं", "पात्र कथा आगे बढ़ाते हैं", "रंगमंच नाटक को जीवित करता है", "नाटक से जीवन की सीख मिलती है"] },
            { no: 5, title: "व्याकरण", topics: ["संधि", "समास", "पर्ययवाची", "विलोम", "मुहावरे", "शब्दरचना"], concepts: ["संधि से शब्द जुड़ते हैं", "समास से शब्द छोटे होते हैं", "पर्ययवाची एक ही अर्थ देते हैं", "विलोम विपरीत अर्थ देते हैं", "मुहावरे भाषा को समृद्ध करते हैं"] }
        ]
    },
    icsePhysicsClass10: {
        title: "Physics", icon: "🔬", board: "ICSE",
        textbook: "Selina Concise Physics Class 10 (ICSE)",
        chapters: [
            { no: 1, title: "Force", topics: ["Effects of force, types of forces, contact and non-contact forces, moment of force, equilibrium"], concepts: ["Force causes motion or change", "Types: contact and non-contact", "Moment of force is force × perpendicular distance", "Equilibrium is when net force is zero", "Forces have many effects"] },
            { no: 2, title: "Work, Energy and Power", topics: ["Work, energy, power, types of energy, conservation of energy"], concepts: ["Work is force × displacement", "Energy is the capacity to do work", "Power is work/time", "Energy transforms between forms", "Energy is conserved"] },
            { no: 3, title: "Machines", topics: ["Simple machines, lever, pulley, mechanical advantage, efficiency"], concepts: ["Machines make work easier", "Lever is a simple machine", "Mechanical advantage is load/effort", "Efficiency is useful work/total work", "Machines multiply force or speed"] },
            { no: 4, title: "Refraction of Light at Plane Surfaces", topics: ["Refraction, laws of refraction, refractive index, total internal reflection"], concepts: ["Refraction is bending of light", "Laws: incident, refracted ray, normal are coplanar", "Refractive index is the ratio of speeds", "Total internal reflection occurs at critical angle", "Refraction has many applications"] },
            { no: 5, title: "Refraction through a Lens", topics: ["Types of lenses, image formation, lens formula, magnification, power of lens"], concepts: ["Lenses refract light", "Convex lens converges, concave diverges", "Lens formula: 1/v - 1/u = 1/f", "Magnification is image size/object size", "Power is 1/focal length"] },
            { no: 6, title: "Spectrum", topics: ["Dispersion, spectrum, types of spectra, scattering of light, rainbow"], concepts: ["Dispersion splits white light", "Spectrum has seven colours", "Types: pure and impure", "Scattering explains blue sky", "Rainbow is dispersion in water droplets"] },
            { no: 7, title: "Sound", topics: ["Production, propagation, reflection, echo, characteristics, resonance, noise pollution"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Reflection causes echo", "Loudness, pitch, quality are characteristics", "Resonance amplifies sound"] },
            { no: 8, title: "Current Electricity", topics: ["Current, potential difference, resistance, Ohm's law, resistors in series and parallel, electrical power, energy"], concepts: ["Current is flow of charge", "Potential difference drives current", "Resistance opposes current", "Ohm's law: V = IR", "Power is VI, energy is VIt"] },
            { no: 9, title: "Calorimetry", topics: ["Heat, specific heat capacity, latent heat, calorimeter, heat exchange"], concepts: ["Heat is a form of energy", "Specific heat is heat capacity", "Latent heat is heat for phase change", "Calorimeter measures heat", "Heat exchange follows conservation"] },
            { no: 10, title: "Thermionic Emission and Radioactivity", topics: ["Thermionic emission, cathode rays, radioactivity, alpha, beta, gamma rays, nuclear reactions"], concepts: ["Thermionic emission releases electrons", "Cathode rays are streams of electrons", "Radioactivity is spontaneous decay", "Alpha, beta, gamma are types of radiation", "Nuclear reactions release energy"] }
        ]
    },
    icseChemistryClass10: {
        title: "Chemistry", icon: "🧪", board: "ICSE",
        textbook: "Selina Concise Chemistry Class 10 (ICSE)",
        chapters: [
            { no: 1, title: "Periodic Table and Periodicity", topics: ["Modern periodic law, groups, periods, trends, properties, classification"], concepts: ["Modern periodic law: properties are periodic functions of atomic number", "Groups are vertical, periods are horizontal", "Trends: atomic size, ionization energy, electronegativity", "Metals, non-metals, metalloids", "Classification simplifies study"] },
            { no: 2, title: "Chemical Bonding", topics: ["Ionic, covalent, coordinate bonds, properties of compounds, Lewis structures"], concepts: ["Ionic bonds transfer electrons", "Covalent bonds share electrons", "Coordinate bonds share one atom's electrons", "Properties depend on bond type", "Lewis structures show bonding"] },
            { no: 3, title: "Acids, Bases and Salts", topics: ["Properties, strength, pH, indicators, preparation, uses"], concepts: ["Acids are sour and turn litmus red", "Bases are bitter and turn litmus blue", "pH measures acidity/basicity", "Salts are formed by neutralization", "They have many uses"] },
            { no: 4, title: "Analytical Chemistry", topics: ["Uses of ammonium and sodium hydroxide, identification of cations and anions"], concepts: ["Analytical chemistry identifies substances", "Ammonium hydroxide identifies cations", "Sodium hydroxide identifies cations", "Precipitates indicate presence", "Tests confirm identity"] },
            { no: 5, title: "Mole Concept and Stoichiometry", topics: ["Mole, Avogadro's number, molar mass, empirical and molecular formula, stoichiometric calculations"], concepts: ["Mole is 6.022 × 10²³ particles", "Avogadro's number is the mole", "Molar mass is the mass of one mole", "Empirical formula is the simplest ratio", "Stoichiometry calculates amounts"] },
            { no: 6, title: "Electrolysis", topics: ["Electrolytes, non-electrolytes, electrolysis, ions, applications"], concepts: ["Electrolytes conduct electricity in solution", "Non-electrolytes do not conduct", "Electrolysis uses electric current", "Ions carry charge", "Applications: electroplating, refining"] },
            { no: 7, title: "Organic Chemistry", topics: ["Carbon compounds, homologous series, functional groups, IUPAC nomenclature, isomerism"], concepts: ["Organic chemistry studies carbon compounds", "Homologous series have similar properties", "Functional groups determine properties", "IUPAC names follow rules", "Isomers have same formula, different structure"] },
            { no: 8, title: "Practical Chemistry", topics: ["Tests for gases, ions, flame tests, qualitative analysis"], concepts: ["Practical chemistry uses experiments", "Tests identify gases", "Flame tests identify metals", "Qualitative analysis finds components", "Experiments confirm theory"] }
        ]
    },
    icseBiologyClass10: {
        title: "Biology", icon: "🔬", board: "ICSE",
        textbook: "Selina Concise Biology Class 10 (ICSE)",
        chapters: [
            { no: 1, title: "Cell Cycle and Cell Division", topics: ["Mitosis, meiosis, phases, significance"], concepts: ["Cell cycle is the life of a cell", "Mitosis produces identical cells", "Meiosis produces gametes", "Phases: prophase, metaphase, anaphase, telophase", "Division is essential for growth and reproduction"] },
            { no: 2, title: "Genetics", topics: ["Mendel's laws, inheritance, monohybrid and dihybrid cross, genes, chromosomes, DNA"], concepts: ["Genetics studies heredity", "Mendel's laws explain inheritance", "Monohybrid cross studies one trait", "Dihybrid cross studies two traits", "Genes carry hereditary information"] },
            { no: 3, title: "Structure and Function of the Brain", topics: ["Parts of the brain, functions, neurons, reflex action"], concepts: ["Brain is the control center", "Parts: cerebrum, cerebellum, medulla", "Neurons transmit signals", "Reflex action is automatic", "Brain controls all functions"] },
            { no: 4, title: "Endocrine Glands", topics: ["Pituitary, thyroid, adrenal, pancreas, hormones, functions"], concepts: ["Endocrine glands secrete hormones", "Pituitary is the master gland", "Thyroid regulates metabolism", "Adrenal responds to stress", "Hormones regulate body functions"] },
            { no: 5, title: "The Nervous System", topics: ["Central and peripheral nervous system, neurons, reflex arc, senses"], concepts: ["Nervous system controls the body", "Central: brain and spinal cord", "Peripheral: nerves", "Neurons transmit signals", "Reflex arc is the pathway"] },
            { no: 6, title: "Reproductive System", topics: ["Male and female reproductive systems, fertilization, pregnancy, contraception"], concepts: ["Reproductive system produces offspring", "Male produces sperm", "Female produces eggs", "Fertilization forms a zygote", "Contraception prevents pregnancy"] },
            { no: 7, title: "Genetics and Evolution", topics: ["Variation, natural selection, evolution, evidence"], concepts: ["Variation is differences among individuals", "Natural selection favors the fittest", "Evolution is change over time", "Evidence: fossils, anatomy, DNA", "Evolution explains diversity"] },
            { no: 8, title: "Population", topics: ["Population growth, factors, overpopulation, effects"], concepts: ["Population is the number of people", "Growth depends on birth and death rates", "Overpopulation causes problems", "Factors: migration, resources", "Population affects environment"] },
            { no: 9, title: "Environmental Issues", topics: ["Pollution, global warming, ozone depletion, conservation, sustainable development"], concepts: ["Pollution harms the environment", "Global warming increases temperature", "Ozone depletion increases UV", "Conservation protects resources", "Sustainable development balances needs"] }
        ]
    },
    icseHistCivClass10: {
        title: "History & Civics", icon: "🌍", board: "ICSE",
        textbook: "ICSE History & Civics Class 10 (Morning Star/Total History)",
        chapters: [
            { no: 1, title: "The First World War", topics: ["Causes, events, consequences, Treaty of Versailles"], concepts: ["First World War began in 1914", "Causes: alliances, imperialism, nationalism", "Events: trench warfare, new weapons", "Consequences: millions died, empires fell", "Treaty of Versailles ended the war"] },
            { no: 2, title: "The Russian Revolution", topics: ["Causes, events, Bolsheviks, impact"], concepts: ["Russian Revolution began in 1917", "Causes: poverty, war, autocracy", "Bolsheviks led by Lenin", "Impact: communism, Soviet Union", "Revolution changed Russia"] },
            { no: 3, title: "The Rise of Dictators", topics: ["Hitler, Mussolini, Stalin, fascism, communism"], concepts: ["Dictators seized power", "Hitler led Nazi Germany", "Mussolini led Fascist Italy", "Stalin led Soviet Union", "Dictatorships suppressed freedom"] },
            { no: 4, title: "The Second World War", topics: ["Causes, events, Holocaust, consequences"], concepts: ["Second World War began in 1939", "Causes: Treaty of Versailles, aggression", "Events: battles, Holocaust", "Consequences: millions died, UN formed", "War changed the world"] },
            { no: 5, title: "The United Nations", topics: ["Formation, organs, functions, peacekeeping, human rights"], concepts: ["UN was formed in 1945", "Organs: General Assembly, Security Council, etc.", "Functions: peace, security, human rights", "Peacekeeping maintains peace", "UN promotes international cooperation"] },
            { no: 6, title: "The Indian Independence Movement", topics: ["Non-cooperation, civil disobedience,Quit India, partition, independence"], concepts: ["Independence movement lasted decades", "Non-cooperation and civil disobedience", "Quit India was a final push", "Partition divided India and Pakistan", "Independence came in 1947"] },
            { no: 7, title: "The Indian Constitution", topics: ["Making, features, fundamental rights, duties, directive principles, amendment"], concepts: ["Constitution is the supreme law", "Features: federal, parliamentary, secular", "Fundamental rights protect citizens", "Fundamental duties guide behaviour", "Amendments adapt the Constitution"] },
            { no: 8, title: "Institutions of Democracy", topics: ["Parliament, President, Prime Minister, Judiciary, Election Commission, Local Government"], concepts: ["Parliament makes laws", "President is the head of state", "Prime Minister heads the government", "Judiciary interprets laws", "Local Government serves communities"] }
        ]
    },
    icseGeographyClass10: {
        title: "Geography", icon: "🌍", board: "ICSE",
        textbook: "ICSE Geography Class 10 (Total Geography/Morning Star)",
        chapters: [
            { no: 1, title: "Resources", topics: ["Types, development, conservation, sustainable use"], concepts: ["Resources are useful materials", "Types: natural, human, human-made", "Development meets needs", "Conservation ensures availability", "Sustainable use protects future"] },
            { no: 2, title: "Agriculture", topics: ["Types of farming, major crops, agricultural development, Green Revolution, problems"], concepts: ["Agriculture produces food", "Types: subsistence, commercial", "Major crops: rice, wheat, cotton", "Green Revolution increased production", "Problems: soil degradation, water scarcity"] },
            { no: 3, title: "Industries", topics: ["Types, location factors, industrial regions, impact, problems"], concepts: ["Industries process raw materials", "Types: primary, secondary, tertiary", "Location depends on factors", "Industrial regions are concentrated", "Industries impact economy and environment"] },
            { no: 4, title: "Transport and Communication", topics: ["Modes of transport, roads, railways, air, water, communication"], concepts: ["Transport connects places", "Roads are the most common", "Railways carry bulk goods", "Air is fast, water is cheap", "Communication shares information"] },
            { no: 5, title: "Trade", topics: ["Internal and international trade, balance of trade, exports, imports"], concepts: ["Trade exchanges goods and services", "Internal trade is within a country", "International trade is between countries", "Balance of trade is exports − imports", "Trade promotes economic growth"] },
            { no: 6, title: "Map Work", topics: ["Types of maps, map symbols, scale, directions, reading maps, topographical maps"], concepts: ["Maps represent the Earth's surface", "Symbols show features", "Scale shows distance relationship", "Directions help navigate", "Topographical maps show relief"] },
            { no: 7, title: "Natural Hazards and Disasters", topics: ["Earthquakes, floods, droughts, cyclones, management, mitigation"], concepts: ["Natural hazards cause damage", "Disasters affect many people", "Management reduces impact", "Mitigation prevents disasters", "Preparedness saves lives"] }
        ]
    },
    icseCompAppClass10: {
        title: "Computer Applications", icon: "🤖", board: "ICSE",
        textbook: "ICSE Computer Applications Class 10 (Sumita Arora/P. Kamal)",
        chapters: [
            { no: 1, title: "Boolean Algebra", topics: ["Logic gates, truth tables, Boolean expressions, laws, De Morgan's theorems, simplification"], concepts: ["Boolean algebra deals with binary values", "Logic gates perform operations", "Truth tables show all outcomes", "Laws simplify expressions", "De Morgan's theorems transform expressions"] },
            { no: 2, title: "Object-Oriented Programming", topics: ["OOP concepts, classes, objects, methods, encapsulation, inheritance, polymorphism, abstraction"], concepts: ["OOP organizes code around objects", "Classes are blueprints", "Objects are instances", "Encapsulation bundles data and methods", "Inheritance and polymorphism extend functionality"] },
            { no: 3, title: "Data Types and Variables", topics: ["Primitive and reference types, variables, constants, type conversion, casting"], concepts: ["Data types define the kind of data", "Primitive types: int, float, double, char, boolean", "Reference types: String, arrays", "Variables store data", "Type conversion changes data type"] },
            { no: 4, title: "Operators and Expressions", topics: ["Arithmetic, relational, logical, bitwise, assignment, ternary, precedence"], concepts: ["Operators perform operations", "Arithmetic: +, −, *, /, %", "Relational: ==, !=, <, >", "Logical: &&, ||, !", "Precedence determines order"] },
            { no: 5, title: "Control Structures", topics: ["if, if-else, switch, nested, break, continue, labeled break"], concepts: ["Control structures direct flow", "if executes code conditionally", "if-else has two branches", "switch selects among options", "Break and continue control loops"] },
            { no: 6, title: "Loops", topics: ["for, while, do-while, nested loops, infinite loops, break and continue in loops"], concepts: ["Loops repeat code", "for loops have a counter", "while loops check condition first", "do-while executes at least once", "Nested loops are loops within loops"] },
            { no: 7, title: "Arrays", topics: ["Declaration, initialization, one-dimensional and two-dimensional arrays, traversal, searching, sorting"], concepts: ["Arrays store multiple values", "Declaration specifies type and size", "Initialization sets values", "One-dimensional is a list", "Two-dimensional is a matrix"] },
            { no: 8, title: "Methods", topics: ["Definition, calling, parameters, return type, overloading, scope, recursion"], concepts: ["Methods are reusable blocks of code", "Definition specifies the method", "Parameters pass values", "Return type specifies the output", "Recursion is a method calling itself"] },
            { no: 9, title: "String", topics: ["String class, methods, comparison, concatenation, searching, conversion"], concepts: ["String is a sequence of characters", "Methods: length, charAt, substring", "Comparison: equals, compareTo", "Concatenation joins strings", "Conversion changes data type"] }
        ]
    },
    // ==================== ISC CLASS 11 ====================
    iscPhysicsClass11: {
        title: "Physics", icon: "🔬", board: "ISC",
        textbook: "ISC Physics Class 11 (Dharmaraj/S. Chand)",
        chapters: [
            { no: 1, title: "Physical World", topics: ["Scope of physics, physical laws, nature of physics, physics, technology and society"], concepts: ["Physics studies nature", "Physical laws describe the universe", "Physics is based on observation", "Technology applies physics", "Physics drives innovation"] },
            { no: 2, title: "Units and Measurements", topics: ["SI units, dimensions, error analysis, significant figures, dimensional analysis"], concepts: ["Units standardize measurement", "SI has 7 base units", "Dimensions describe physical quantities", "Errors occur in measurement", "Dimensional analysis checks equations"] },
            { no: 3, title: "Motion in a Straight Line", topics: ["Position, displacement, velocity, acceleration, equations of motion, kinematics"], concepts: ["Motion is change in position", "Displacement is the shortest path", "Velocity is rate of change of position", "Acceleration is rate of change of velocity", "Equations describe motion"] },
            { no: 4, title: "Motion in a Plane", topics: ["Vectors, scalar and vector quantities, projectile motion, uniform circular motion"], concepts: ["Vectors have magnitude and direction", "Scalars have only magnitude", "Projectile motion is two-dimensional", "Uniform circular motion has constant speed", "Vectors add by triangle law"] },
            { no: 5, title: "Laws of Motion", topics: ["Newton's laws, momentum, impulse, conservation of momentum, friction, circular motion"], concepts: ["Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action-reaction", "Momentum is conserved", "Friction opposes motion"] },
            { no: 6, title: "Work, Energy and Power", topics: ["Work, kinetic energy, potential energy, work-energy theorem, conservation of energy, power"], concepts: ["Work is force × displacement", "Kinetic energy is energy of motion", "Potential energy is stored energy", "Energy is conserved", "Power is rate of doing work"] },
            { no: 7, title: "System of Particles and Rotational Motion", topics: ["Center of mass, torque, angular momentum, moment of inertia, rotational dynamics"], concepts: ["Center of mass is the average position", "Torque is the turning effect", "Angular momentum is conserved", "Moment of inertia resists rotation", "Rotational motion follows Newton's laws"] },
            { no: 8, title: "Gravitation", topics: ["Kepler's laws, universal law of gravitation, gravitational potential, escape velocity, satellites"], concepts: ["Kepler's laws describe planetary motion", "Universal law: F = Gm₁m₂/r²", "Gravitational potential is energy per unit mass", "Escape velocity is the minimum speed to escape", "Satellites orbit due to gravity"] },
            { no: 9, title: "Mechanical Properties of Solids", topics: ["Stress, strain, Hooke's law, elastic moduli, Poisson's ratio"], concepts: ["Stress is force per unit area", "Strain is deformation", "Hooke's law: stress ∝ strain", "Elastic moduli measure stiffness", "Materials deform under force"] },
            { no: 10, title: "Mechanical Properties of Fluids", topics: ["Pressure, Pascal's law, Archimedes' principle, viscosity, Bernoulli's principle, surface tension"], concepts: ["Pressure is force per unit area", "Pascal's law: pressure transmits equally", "Archimedes' principle: buoyancy", "Viscosity resists flow", "Bernoulli's principle relates pressure and speed"] },
            { no: 11, title: "Thermal Properties of Matter", topics: ["Temperature, heat, specific heat, latent heat, thermal expansion, calorimetry"], concepts: ["Temperature measures hotness", "Heat is energy transfer", "Specific heat is heat capacity", "Latent heat is for phase change", "Thermal expansion occurs on heating"] },
            { no: 12, title: "Thermodynamics", topics: ["Thermodynamic systems, zeroth, first, second law, heat engines, refrigerators, entropy"], concepts: ["Thermodynamics studies heat and work", "Zeroth law: thermal equilibrium", "First law: energy conservation", "Second law: entropy increases", "Heat engines convert heat to work"] },
            { no: 13, title: "Kinetic Theory of Gases", topics: ["Ideal gas, kinetic theory, pressure, temperature, rms speed, degrees of freedom"], concepts: ["Gases consist of particles", "Ideal gas: PV = nRT", "Pressure is due to collisions", "Temperature is average kinetic energy", "rms speed depends on temperature"] },
            { no: 14, title: "Oscillations", topics: ["Simple harmonic motion, period, frequency, energy in SHM, damped and forced oscillations, resonance"], concepts: ["SHM is periodic motion", "Period is the time for one cycle", "Frequency is cycles per second", "Energy oscillates between kinetic and potential", "Resonance amplifies oscillations"] },
            { no: 15, title: "Waves", topics: ["Transverse and longitudinal waves, wave speed, superposition, standing waves, beats, Doppler effect"], concepts: ["Waves transfer energy", "Transverse: particles move perpendicular", "Longitudinal: particles move parallel", "Superposition: waves add", "Doppler effect changes frequency with motion"] }
        ]
    },
    iscChemistryClass11: {
        title: "Chemistry", icon: "🧪", board: "ISC",
        textbook: "ISC Chemistry Class 11 (Dharmaraj/S. Chand)",
        chapters: [
            { no: 1, title: "Some Basic Concepts of Chemistry", topics: ["Matter, atomic theory, mole concept, empirical and molecular formula, stoichiometry"], concepts: ["Matter is made of atoms", "Mole is 6.022 × 10²³ particles", "Empirical formula is the simplest ratio", "Stoichiometry calculates amounts", "Chemistry studies matter"] },
            { no: 2, title: "Structure of Atom", topics: ["Subatomic particles, atomic models, quantum numbers, electronic configuration, Bohr's model"], concepts: ["Atoms have subatomic particles", "Quantum numbers describe electrons", "Electronic configuration arranges electrons", "Bohr's model explains hydrogen", "Atoms are the building blocks"] },
            { no: 3, title: "Classification of Elements and Periodicity", topics: ["Modern periodic law, groups, periods, trends, properties, classification"], concepts: ["Modern periodic law: properties are periodic functions of atomic number", "Groups are vertical, periods are horizontal", "Trends: atomic size, ionization energy, electronegativity", "Metals, non-metals, metalloids", "Classification simplifies study"] },
            { no: 4, title: "Chemical Bonding and Molecular Structure", topics: ["Ionic, covalent, coordinate bonds, VSEPR theory, hybridization, molecular orbital theory"], concepts: ["Ionic bonds transfer electrons", "Covalent bonds share electrons", "VSEPR predicts molecular shape", "Hybridization explains bonding", "Molecular orbital theory describes bonding"] },
            { no: 5, title: "Thermodynamics", topics: ["System, surroundings, state functions, first law, enthalpy, Hess's law, Gibbs free energy"], concepts: ["Thermodynamics studies heat and work", "System is the part under study", "First law: energy conservation", "Enthalpy is heat at constant pressure", "Gibbs free energy predicts spontaneity"] },
            { no: 6, title: "Equilibrium", topics: ["Dynamic equilibrium, law of mass action, equilibrium constant, Le Chatelier's principle, ionic equilibrium"], concepts: ["Equilibrium is dynamic", "Law of mass action: K = [products]/[reactants]", "Le Chatelier's principle: system opposes change", "Ionic equilibrium involves ions", "Equilibrium constants predict direction"] },
            { no: 7, title: "Redox Reactions", topics: ["Oxidation, reduction, oxidation number, balancing redox equations, electrochemical cells"], concepts: ["Oxidation is loss of electrons", "Reduction is gain of electrons", "Oxidation number tracks electrons", "Redox reactions involve both", "Electrochemical cells convert chemical to electrical energy"] },
            { no: 8, title: "Organic Chemistry - Some Basic Principles and Techniques", topics: ["Classification, IUPAC nomenclature, isomerism, reaction mechanisms, purification, analysis"], concepts: ["Organic chemistry studies carbon compounds", "IUPAC names follow rules", "Isomers have same formula, different structure", "Reaction mechanisms describe steps", "Purification isolates compounds"] },
            { no: 9, title: "Hydrocarbons", topics: ["Alkanes, alkenes, alkynes, aromatic hydrocarbons, reactions, properties"], concepts: ["Hydrocarbons contain carbon and hydrogen", "Alkanes are saturated", "Alkenes and alkynes are unsaturated", "Aromatic hydrocarbons have benzene ring", "Reactions depend on structure"] },
            { no: 10, title: "Environmental Chemistry", topics: ["Air, water, soil pollution, green chemistry, environmental issues"], concepts: ["Pollution harms the environment", "Air pollution: smog, acid rain", "Water pollution: contaminants", "Green chemistry reduces pollution", "Environmental issues need solutions"] }
        ]
    },
    iscMathClass11: {
        title: "Mathematics", icon: "🔢", board: "ISC",
        textbook: "ISC Mathematics Class 11 (R.D. Sharma/Dharmaraj)",
        chapters: [
            { no: 1, title: "Sets", topics: ["Types of sets, operations, Venn diagrams, Cartesian product, relations"], concepts: ["Sets are collections of objects", "Operations: union, intersection, difference", "Venn diagrams show relationships", "Cartesian product forms ordered pairs", "Relations link elements"] },
            { no: 2, title: "Functions", topics: ["Types of functions, domain, range, graph, composite and inverse functions"], concepts: ["Functions map inputs to outputs", "Domain is the set of inputs", "Range is the set of outputs", "Composite functions combine", "Inverse functions reverse"] },
            { no: 3, title: "Trigonometric Functions", topics: ["Angles, trigonometric ratios, identities, equations, graphs"], concepts: ["Trigonometry studies triangles", "Ratios: sin, cos, tan", "Identities relate ratios", "Equations find unknown angles", "Graphs show periodicity"] },
            { no: 4, title: "Principle of Mathematical Induction", topics: ["Induction, proof by induction, applications"], concepts: ["Induction proves statements for all n", "Base case: prove for n=1", "Inductive step: assume for n, prove for n+1", "Induction is a proof technique", "Applications include sums and divisibility"] },
            { no: 5, title: "Complex Numbers and Quadratic Equations", topics: ["Complex numbers, algebra, Argand plane, quadratic equations, roots"], concepts: ["Complex numbers have real and imaginary parts", "i² = -1", "Argand plane represents complex numbers", "Quadratic equations have two roots", "Roots can be real or complex"] },
            { no: 6, title: "Linear Inequalities", topics: ["Inequalities, solution set, graphical representation, linear programming"], concepts: ["Inequalities show inequality", "Solution set contains all valid values", "Graphical representation shows regions", "Linear programming optimizes", "Inequalities model real situations"] },
            { no: 7, title: "Permutations and Combinations", topics: ["Fundamental principle, permutations, combinations, applications"], concepts: ["Permutations are arrangements", "Combinations are selections", "Fundamental principle: multiply", "Permutations: nPr = n!/(n-r)!", "Combinations: nCr = n!/(r!(n-r)!)"] },
            { no: 8, title: "Binomial Theorem", topics: ["Binomial theorem, general term, middle term, applications"], concepts: ["Binomial theorem expands (a+b)^n", "General term: T(r+1) = nCr a^(n-r) b^r", "Middle term is the center", "Applications include approximations", "Coefficients are binomial coefficients"] },
            { no: 9, title: "Sequences and Series", topics: ["Arithmetic progression, geometric progression, harmonic progression, sum of series"], concepts: ["AP has constant difference", "GP has constant ratio", "HP is reciprocal of AP", "Sum of series is the total", "Series model patterns"] },
            { no: 10, title: "Straight Lines", topics: ["Slope, equation of a line, distance, angle between lines, family of lines"], concepts: ["Slope is the steepness", "Equation: y = mx + c", "Distance formula finds length", "Angle between lines uses slopes", "Family of lines share a property"] },
            { no: 11, title: "Conic Sections", topics: ["Circle, parabola, ellipse, hyperbola, equations, properties"], concepts: ["Conic sections are curves", "Circle: all points equidistant from center", "Parabola: equidistant from focus and directrix", "Ellipse: sum of distances is constant", "Hyperbola: difference of distances is constant"] },
            { no: 12, title: "Introduction to Three Dimensional Geometry", topics: ["Coordinate axes, distance, section formula, direction cosines"], concepts: ["3D geometry has x, y, z axes", "Distance formula extends to 3D", "Section formula divides segments", "Direction cosines describe orientation", "3D geometry models space"] },
            { no: 13, title: "Limits and Derivatives", topics: ["Limits, continuity, derivatives, rules of differentiation, applications"], concepts: ["Limits describe behavior near a point", "Continuity means no breaks", "Derivatives measure rate of change", "Rules: power, product, quotient, chain", "Derivatives have many applications"] },
            { no: 14, title: "Mathematical Reasoning", topics: ["Statements, logical connectives, truth tables, valid arguments"], concepts: ["Statements are declarative sentences", "Connectives: and, or, not, if-then", "Truth tables show outcomes", "Valid arguments follow logic", "Reasoning is essential in math"] },
            { no: 15, title: "Statistics", topics: ["Measures of dispersion, mean deviation, variance, standard deviation, coefficient of variation"], concepts: ["Statistics studies data", "Measures of dispersion show spread", "Mean deviation is average deviation", "Variance is the square of standard deviation", "Coefficient of variation compares variability"] },
            { no: 16, title: "Probability", topics: ["Random experiments, events, axiomatic probability, conditional probability, Bayes' theorem"], concepts: ["Probability measures likelihood", "Random experiments have uncertain outcomes", "Events are outcomes of interest", "Conditional probability depends on given info", "Bayes' theorem updates probabilities"] }
        ]
    },
    iscBiologyClass11: {
        title: "Biology", icon: "🔬", board: "ISC",
        textbook: "ISC Biology Class 11 (Dharmaraj/S. Chand)",
        chapters: [
            { no: 1, title: "The Living World", topics: ["Characteristics of life, biodiversity, classification, taxonomic categories, binomial nomenclature"], concepts: ["Living things have specific characteristics", "Biodiversity is variety of life", "Classification organizes living things", "Taxonomic categories: kingdom to species", "Binomial nomenclature names species"] },
            { no: 2, title: "Biological Classification", topics: ["Five kingdom classification, Monera, Protista, Fungi, Plantae, Animalia, viruses"], concepts: ["Five kingdom classification organizes life", "Monera: bacteria", "Protista: single-celled eukaryotes", "Fungi: mushrooms, yeast", "Viruses are non-living"] },
            { no: 3, title: "Plant Kingdom", topics: ["Algae, bryophytes, pteridophytes, gymnosperms, angiosperms, classification"], concepts: ["Plant kingdom has diverse groups", "Algae: simple plants", "Bryophytes: mosses", "Pteridophytes: ferns", "Angiosperms: flowering plants"] },
            { no: 4, title: "Animal Kingdom", topics: ["Non-chordates, chordates, classification, phyla, characteristics"], concepts: ["Animal kingdom has diverse groups", "Non-chordates lack notochord", "Chordates have notochord", "Phyla classify animals", "Characteristics define groups"] },
            { no: 5, title: "Morphology of Flowering Plants", topics: ["Root, stem, leaf, inflorescence, flower, fruit, seed"], concepts: ["Flowering plants have specific parts", "Root absorbs water and minerals", "Stem supports and transports", "Leaf is the site of photosynthesis", "Flower is the reproductive part"] },
            { no: 6, title: "Anatomy of Flowering Plants", topics: ["Tissues, epidermal, ground, vascular, secondary growth, anatomy of root, stem, leaf"], concepts: ["Tissues are groups of cells", "Epidermal: outer layer", "Ground: parenchyma, collenchyma, sclerenchyma", "Vascular: xylem and phloem", "Secondary growth increases girth"] },
            { no: 7, title: "Structural Organisation in Animals", topics: ["Tissues, organ, organ system, earthworm, cockroach, frog"], concepts: ["Animals have structural organization", "Tissues are groups of cells", "Organs perform specific functions", "Organ systems work together", "Examples: earthworm, cockroach, frog"] },
            { no: 8, title: "Biomolecules", topics: ["Carbohydrates, proteins, lipids, nucleic acids, enzymes, structure and function"], concepts: ["Biomolecules are the molecules of life", "Carbohydrates provide energy", "Proteins build and repair", "Lipids store energy", "Nucleic acids store genetic information"] },
            { no: 9, title: "Cell: The Unit of Life", topics: ["Cell theory, prokaryotic and eukaryotic cells, organelles, cell membrane, cell wall"], concepts: ["Cell is the basic unit of life", "Prokaryotic cells lack nucleus", "Eukaryotic cells have nucleus", "Organelles perform specific functions", "Cell membrane controls transport"] },
            { no: 10, title: "Cell Cycle and Cell Division", topics: ["Mitosis, meiosis, phases, significance"], concepts: ["Cell cycle is the life of a cell", "Mitosis produces identical cells", "Meiosis produces gametes", "Phases: prophase, metaphase, anaphase, telophase", "Division is essential for growth and reproduction"] },
            { no: 11, title: "Plant Physiology - Transport in Plants", topics: ["Diffusion, osmosis, active transport, water potential, transpiration, ascent of sap"], concepts: ["Plants transport water and food", "Diffusion is movement from high to low concentration", "Osmosis is water movement", "Active transport requires energy", "Transpiration pulls water up"] },
            { no: 12, title: "Plant Physiology - Mineral Nutrition", topics: ["Essential minerals, deficiency symptoms, nitrogen metabolism, biological nitrogen fixation"], concepts: ["Minerals are essential for plants", "Deficiency causes symptoms", "Nitrogen is important", "Nitrogen fixation converts N₂ to NH₃", "Nutrition supports growth"] },
            { no: 13, title: "Plant Physiology - Photosynthesis", topics: ["Photosynthesis, light and dark reactions, factors, C3 and C4 plants, photorespiration"], concepts: ["Photosynthesis makes food", "Light reactions capture energy", "Dark reactions fix CO₂", "Factors: light, CO₂, temperature", "C3 and C4 plants differ"] },
            { no: 14, title: "Plant Physiology - Respiration", topics: ["Cellular respiration, glycolysis, Krebs cycle, electron transport, ATP"], concepts: ["Respiration releases energy", "Glycolysis breaks down glucose", "Krebs cycle produces energy carriers", "Electron transport produces ATP", "Respiration provides energy"] },
            { no: 15, title: "Plant Physiology - Growth and Development", topics: ["Growth, plant hormones, photoperiodism, vernalization, dormancy, senescence"], concepts: ["Growth is increase in size", "Hormones regulate growth", "Photoperiodism responds to light", "Vernalization is cold treatment", "Dormancy and senescence are phases"] },
            { no: 16, title: "Human Physiology - Digestion and Absorption", topics: ["Alimentary canal, digestive glands, digestion, absorption, disorders"], concepts: ["Digestion breaks down food", "Alimentary canal is the digestive tract", "Digestive glands secrete enzymes", "Nutrients are absorbed", "Disorders affect digestion"] },
            { no: 17, title: "Human Physiology - Breathing and Exchange of Gases", topics: ["Respiratory organs, mechanism of breathing, gas exchange, transport of gases, disorders"], concepts: ["Respiration exchanges gases", "Lungs are the organs", "Breathing moves air in and out", "Gas exchange occurs in alveoli", "Oxygen is transported by hemoglobin"] },
            { no: 18, title: "Human Physiology - Body Fluids and Circulation", topics: ["Blood, lymph, heart, blood vessels, circulation, cardiac cycle, blood pressure, disorders"], concepts: ["Circulatory system transports substances", "Blood carries oxygen and nutrients", "Heart pumps blood", "Vessels carry blood", "Cardiac cycle is one heartbeat"] },
            { no: 19, title: "Human Physiology - Excretory Products and their Elimination", topics: ["Excretory organs, urine formation, osmoregulation, disorders"], concepts: ["Excretion removes waste", "Kidneys filter blood", "Urine formation: filtration, reabsorption, secretion", "Osmoregulation maintains water balance", "Disorders affect excretion"] },
            { no: 20, title: "Human Physiology - Locomotion and Movement", topics: ["Types of movement, muscle, skeletal system, joint, disorders"], concepts: ["Locomotion is movement from place to place", "Muscles contract to move", "Skeletal system supports", "Joints allow movement", "Disorders affect movement"] },
            { no: 21, title: "Human Physiology - Neural Control and Coordination", topics: ["Nervous system, neuron, brain, spinal cord, reflex action, sensory organs"], concepts: ["Nervous system controls the body", "Neurons transmit signals", "Brain is the control center", "Reflex action is automatic", "Sensory organs detect stimuli"] },
            { no: 22, title: "Human Physiology - Chemical Coordination and Integration", topics: ["Endocrine glands, hormones, functions, disorders"], concepts: ["Endocrine glands secrete hormones", "Hormones regulate body functions", "Pituitary is the master gland", "Thyroid regulates metabolism", "Disorders affect health"] }
        ]
    },
    iscCompSciClass11: {
        title: "Computer Science", icon: "🤖", board: "ISC",
        textbook: "ISC Computer Science Class 11 (Sumita Arora/Dharmaraj)",
        chapters: [
            { no: 1, title: "Computer Fundamentals", topics: ["Computer history, generations, types, hardware, software, number systems"], concepts: ["Computers are electronic devices", "Generations show evolution", "Hardware is physical, software is programs", "Number systems: binary, decimal, hex", "Computers are used everywhere"] },
            { no: 2, title: "Binary System and Codes", topics: ["Binary, octal, decimal, hexadecimal, conversion, binary codes, ASCII, Unicode"], concepts: ["Computers use binary (0 and 1)", "Decimal is base 10", "Binary is base 2", "Conversion links number systems", "Codes represent data"] },
            { no: 3, title: "Boolean Algebra", topics: ["Logic gates, truth tables, Boolean expressions, laws, De Morgan's theorems, simplification"], concepts: ["Boolean algebra deals with binary values", "Logic gates perform operations", "Truth tables show all outcomes", "Laws simplify expressions", "De Morgan's theorems transform expressions"] },
            { no: 4, title: "Introduction to C++", topics: ["C++ features, structure of C++ program, tokens, data types, variables, constants, operators"], concepts: ["C++ is an object-oriented language", "Programs have a main function", "Tokens are the building blocks", "Data types define the kind of data", "Operators perform operations"] },
            { no: 5, title: "Control Structures", topics: ["if, if-else, switch, nested, break, continue, for, while, do-while"], concepts: ["Control structures direct flow", "if executes code conditionally", "if-else has two branches", "switch selects among options", "Loops repeat code"] },
            { no: 6, title: "Arrays", topics: ["Declaration, initialization, one-dimensional and two-dimensional arrays, traversal, searching, sorting"], concepts: ["Arrays store multiple values", "Declaration specifies type and size", "Initialization sets values", "One-dimensional is a list", "Two-dimensional is a matrix"] },
            { no: 7, title: "Functions", topics: ["Definition, calling, parameters, return type, overloading, scope, recursion, inline functions"], concepts: ["Functions are reusable blocks of code", "Definition specifies the function", "Parameters pass values", "Return type specifies the output", "Recursion is a function calling itself"] },
            { no: 8, title: "Object-Oriented Programming", topics: ["OOP concepts, classes, objects, methods, encapsulation, inheritance, polymorphism, abstraction"], concepts: ["OOP organizes code around objects", "Classes are blueprints", "Objects are instances", "Encapsulation bundles data and methods", "Inheritance and polymorphism extend functionality"] }
        ]
    },
    iscAccountancyClass11: {
        title: "Accountancy", icon: "📊", board: "ISC",
        textbook: "ISC Accountancy Class 11 (S. Chand/Dharmaraj)",
        chapters: [
            { no: 1, title: "Theory Base of Accounting", topics: ["Accounting concepts, conventions, GAAP, accounting standards, qualitative characteristics"], concepts: ["Accounting records financial transactions", "Concepts are the foundation", "Conventions guide practice", "GAAP are generally accepted principles", "Standards ensure consistency"] },
            { no: 2, title: "Accounting Process", topics: ["Journal, ledger, posting, trial balance, sub-ledgers"], concepts: ["Journal records transactions", "Ledger classifies transactions", "Posting transfers to ledger", "Trial balance checks accuracy", "Process ensures accuracy"] },
            { no: 3, title: "Cash Book and other Special Purpose Books", topics: ["Cash book, petty cash book, bank book, purchases book, sales book, returns book"], concepts: ["Cash book records cash transactions", "Petty cash book records small expenses", "Bank book records bank transactions", "Special purpose books record specific transactions", "Books organize records"] },
            { no: 4, title: "Bank Reconciliation Statement", topics: ["Need, preparation, reasons for difference, importance"], concepts: ["BRS reconciles cash book and passbook", "Need: identify differences", "Preparation: compare balances", "Reasons: timing, errors", "Importance: accurate records"] },
            { no: 5, title: "Trial Balance and Error Detection", topics: ["Trial balance, errors, suspense account, rectification"], concepts: ["Trial balance checks arithmetic accuracy", "Errors affect accuracy", "Suspense account holds differences", "Rectification corrects errors", "Accuracy is essential"] },
            { no: 6, title: "Depreciation", topics: ["Methods, straight line, diminishing balance, causes, accounting treatment"], concepts: ["Depreciation reduces asset value", "Straight line: equal annual charge", "Diminishing balance: higher in early years", "Causes: wear and tear, obsolescence", "Depreciation is an expense"] },
            { no: 7, title: "Financial Statements of a Sole Proprietor", topics: ["Trading account, profit and loss account, balance sheet, adjustments"], concepts: ["Financial statements show financial position", "Trading account calculates gross profit", "P&L account calculates net profit", "Balance sheet shows assets and liabilities", "Adjustments ensure accuracy"] }
        ]
    },
    iscEconomicsClass11: {
        title: "Economics", icon: "📊", board: "ISC",
        textbook: "ISC Economics Class 11 (S. Chand/Dharmaraj)",
        chapters: [
            { no: 1, title: "Introduction to Microeconomics", topics: ["Economics, micro and macro, central problems, production possibility curve, economic systems"], concepts: ["Economics studies resource allocation", "Micro studies individuals, macro studies economy", "Central problems: what, how, for whom to produce", "PPC shows trade-offs", "Economic systems: capitalism, socialism"] },
            { no: 2, title: "Theory of Demand and Supply", topics: ["Demand, law of demand, elasticity, supply, law of supply, market equilibrium"], concepts: ["Demand is quantity wanted", "Law of demand: price up, demand down", "Elasticity measures responsiveness", "Supply is quantity offered", "Equilibrium is where demand = supply"] },
            { no: 3, title: "Theory of Consumer Behaviour", topics: ["Utility, marginal utility, indifference curves, budget line, consumer equilibrium"], concepts: ["Utility is satisfaction", "Marginal utility is additional satisfaction", "Indifference curves show preferences", "Budget line shows affordable combinations", "Consumer equilibrium maximizes utility"] },
            { no: 4, title: "Production and Cost", topics: ["Production function, short run, long run, cost, fixed and variable cost, economies of scale"], concepts: ["Production function relates inputs and outputs", "Short run: some inputs fixed", "Long run: all inputs variable", "Cost: fixed and variable", "Economies of scale reduce cost"] },
            { no: 5, title: "Market Forms", topics: ["Perfect competition, monopoly, monopolistic competition, oligopoly, price determination"], concepts: ["Market forms classify competition", "Perfect competition: many sellers", "Monopoly: one seller", "Monopolistic: many with differentiated products", "Oligopoly: few sellers"] },
            { no: 6, title: "Introduction to Macroeconomics", topics: ["Macroeconomics, national income, circular flow, stock and flow, gross domestic product"], concepts: ["Macroeconomics studies the economy", "National income is total output", "Circular flow shows income and expenditure", "Stock is at a point, flow over time", "GDP measures economic activity"] },
            { no: 7, title: "National Income Accounting", topics: ["GDP, GNP, NNP, personal income, disposable income, methods of calculation"], concepts: ["GDP is total value of goods and services", "GNP includes net factor income", "NNP is GNP minus depreciation", "Personal income is income to individuals", "Disposable income is after tax"] },
            { no: 8, title: "Money and Banking", topics: ["Money, functions, types, commercial banks, central bank, credit creation, monetary policy"], concepts: ["Money is a medium of exchange", "Functions: medium, unit of account, store of value", "Commercial banks accept deposits", "Central bank controls money supply", "Credit creation expands money"] },
            { no: 9, title: "Income Determination", topics: ["Aggregate demand, aggregate supply, consumption, investment, multiplier, equilibrium income"], concepts: ["Aggregate demand is total spending", "Aggregate supply is total output", "Consumption depends on income", "Investment is spending on capital", "Multiplier amplifies changes"] },
            { no: 10, title: "Government Budget and the Economy", topics: ["Budget, components, types, deficit, fiscal policy, public debt"], concepts: ["Budget is the government's plan", "Components: revenue and capital", "Types: balanced, surplus, deficit", "Deficit: expenditure > revenue", "Fiscal policy manages the economy"] },
            { no: 11, title: "Balance of Payments", topics: ["BoP, current and capital account, deficits, exchange rate, international trade"], concepts: ["BoP records international transactions", "Current account: trade, services", "Capital account: investments, loans", "Deficit: outflow > inflow", "Exchange rate determines currency value"] }
        ]
    },
    iscBizMgmtClass11: {
        title: "Business Management", icon: "📊", board: "ISC",
        textbook: "ISC Business Management Class 11 (S. Chand/Dharmaraj)",
        chapters: [
            { no: 1, title: "Nature and Significance of Management", topics: ["Management, functions, levels, skills, importance, management as art, science, profession"], concepts: ["Management coordinates activities", "Functions: planning, organizing, staffing, directing, controlling", "Levels: top, middle, lower", "Skills: technical, human, conceptual", "Management is both art and science"] },
            { no: 2, title: "Principles of Management", topics: ["Fayol's principles, Taylor's scientific management, principles of management"], concepts: ["Principles guide management", "Fayol's 14 principles", "Taylor's scientific management", "Principles are flexible", "Principles improve efficiency"] },
            { no: 3, title: "Business Services", topics: ["Banking, insurance, transportation, communication, warehousing"], concepts: ["Business services support operations", "Banking: financial services", "Insurance: risk management", "Transportation: movement of goods", "Communication: information exchange"] },
            { no: 4, title: "Emerging Modes of Business", topics: ["E-business, e-commerce, outsourcing, BPO, KPO, advantages, disadvantages"], concepts: ["E-business uses technology", "E-commerce is online trading", "Outsourcing delegates tasks", "BPO: business process outsourcing", "KPO: knowledge process outsourcing"] },
            { no: 5, title: "Social Responsibility of Business and Business Ethics", topics: ["CSR, business ethics, stakeholders, environmental responsibility"], concepts: ["CSR is responsibility to society", "Business ethics guide conduct", "Stakeholders include employees, customers, community", "Environmental responsibility protects nature", "Responsibility builds trust"] },
            { no: 6, title: "Formulation of Plans", topics: ["Planning, types of plans, planning process, MBO, limitations of planning"], concepts: ["Planning sets objectives and methods", "Types: strategic, tactical, operational", "Process: define objectives, develop premises, identify alternatives", "MBO: management by objectives", "Limitations: rigidity, cost"] },
            { no: 7, title: "Organising", topics: ["Organization structure, departmentation, span of control, delegation, decentralization"], concepts: ["Organising arranges resources", "Structure defines roles", "Departmentation groups activities", "Span of control is number of subordinates", "Delegation assigns authority"] },
            { no: 8, title: "Staffing", topics: ["Human resource management, recruitment, selection, training, performance appraisal"], concepts: ["Staffing provides manpower", "Recruitment attracts candidates", "Selection chooses the best", "Training develops skills", "Appraisal evaluates performance"] },
            { no: 9, title: "Directing", topics: ["Motivation, leadership, communication, supervision"], concepts: ["Directing guides employees", "Motivation inspires action", "Leadership influences others", "Communication shares information", "Supervision oversees work"] },
            { no: 10, title: "Controlling", topics: ["Control process, techniques, budgetary control, ratio analysis, audit"], concepts: ["Controlling ensures goals are met", "Process: set standards, measure, compare, correct", "Techniques: budgetary, ratio, audit", "Control improves performance", "Control is a continuous process"] }
        ]
    },
    iscEnglishClass11: {
        title: "English", icon: "🔤", board: "ISC",
        textbook: "ISC English Class 11 (Dharmaraj/Longman)",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Unseen passages, note-making, summary, vocabulary, inference"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Note-making organizes information", "Summary condenses the text", "Inference goes beyond the text"] },
            { no: 2, title: "Writing", topics: ["Essay, letter, article, report, speech, debate, proposal"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Articles and reports are factual", "Speeches and debates are for oral delivery", "Writing organizes and communicates thoughts"] },
            { no: 3, title: "Grammar", topics: ["Tenses, voice, speech, clauses, concord, transformation, editing, gap filling"], concepts: ["Grammar structures language", "Tenses show time", "Voice shows who performs the action", "Speech reports words", "Clauses are groups of words with a verb"] },
            { no: 4, title: "Poetry", topics: ["Reading poems, rhyme, rhythm, imagery, figures of speech, analysis"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Analysis builds understanding"] },
            { no: 5, title: "Prose", topics: ["Reading prose, main idea, details, vocabulary, analysis"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Analysis builds understanding"] },
            { no: 6, title: "Drama", topics: ["Reading plays, dialogue, characters, staging, analysis"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 7, title: "Novel", topics: ["Reading novel, characters, plot, setting, theme, analysis"], concepts: ["Novels are long narratives", "Characters drive the story", "Plot unfolds over chapters", "Setting is the time and place", "Analysis builds understanding"] }
        ]
    },
    // ==================== ISC CLASS 12 ====================
    iscPhysicsClass12: {
        title: "Physics", icon: "🔬", board: "ISC",
        textbook: "ISC Physics Class 12 (Dharmaraj/S. Chand)",
        chapters: [
            { no: 1, title: "Electrostatics", topics: ["Electric charge, Coulomb's law, electric field, Gauss's law, electric potential, capacitance, dielectrics"], concepts: ["Electric charge is a fundamental property", "Coulomb's law: F = kq₁q₂/r²", "Electric field is force per unit charge", "Gauss's law relates flux and charge", "Capacitance stores charge"] },
            { no: 2, title: "Current Electricity", topics: ["Electric current, Ohm's law, resistance, resistivity, Kirchhoff's laws, Wheatstone bridge, potentiometer"], concepts: ["Current is flow of charge", "Ohm's law: V = IR", "Resistance opposes current", "Kirchhoff's laws: current and voltage", "Wheatstone bridge measures resistance"] },
            { no: 3, title: "Magnetic Effects of Current and Magnetism", topics: ["Magnetic field, Biot-Savart law, Ampere's law, force on moving charge, magnetic dipole, Earth's magnetism"], concepts: ["Magnetic field surrounds current-carrying conductors", "Biot-Savart law calculates magnetic field", "Ampere's law relates field and current", "Force on moving charge: F = qvB", "Earth acts as a magnet"] },
            { no: 4, title: "Electromagnetic Induction and Alternating Currents", topics: ["Faraday's law, Lenz's law, self and mutual induction, AC, RMS value, LCR circuit, resonance, transformer"], concepts: ["EMF is induced by changing magnetic flux", "Faraday's law: EMF = -dΦ/dt", "Lenz's law: induced EMF opposes change", "AC varies with time", "LCR circuit has resonance"] },
            { no: 5, title: "Electromagnetic Waves", topics: ["EM spectrum, properties, displacement current, Maxwell's equations"], concepts: ["EM waves are transverse", "Spectrum: radio, microwave, IR, visible, UV, X-ray, gamma", "Properties: speed, wavelength, frequency", "Displacement current completes the circuit", "Maxwell's equations describe EM waves"] },
            { no: 6, title: "Optics", topics: ["Reflection, refraction, mirrors, lenses, optical instruments, wave optics, interference, diffraction, polarization"], concepts: ["Reflection: angle of incidence = angle of reflection", "Refraction: bending of light", "Mirrors and lenses form images", "Wave optics: interference, diffraction", "Polarization filters light"] },
            { no: 7, title: "Dual Nature of Radiation and Matter", topics: ["Photoelectric effect, Einstein's equation, de Broglie wavelength, matter waves, Davisson-Germer experiment"], concepts: ["Light has particle and wave nature", "Photoelectric effect: light ejects electrons", "Einstein's equation: E = hν", "de Broglie: λ = h/p", "Matter has wave nature"] },
            { no: 8, title: "Atoms and Nuclei", topics: ["Atomic models, Bohr's model, hydrogen spectrum, nuclear structure, radioactivity, nuclear reactions, binding energy"], concepts: ["Atoms have nucleus and electrons", "Bohr's model explains hydrogen", "Spectrum: discrete lines", "Nucleus has protons and neutrons", "Radioactivity is spontaneous decay"] },
            { no: 9, title: "Semiconductor Electronics", topics: ["Semiconductors, p-n junction, diode, transistor, logic gates, digital electronics, integrated circuits"], concepts: ["Semiconductors have intermediate conductivity", "p-n junction forms a diode", "Transistor amplifies and switches", "Logic gates perform operations", "Digital electronics uses binary"] },
            { no: 10, title: "Communication Systems", topics: ["Elements of communication system, bandwidth, modulation, amplitude modulation, propagation of EM waves, internet"], concepts: ["Communication system transmits information", "Bandwidth is the range of frequencies", "Modulation encodes information", "AM varies amplitude", "EM waves propagate through space"] }
        ]
    },
    iscChemistryClass12: {
        title: "Chemistry", icon: "🧪", board: "ISC",
        textbook: "ISC Chemistry Class 12 (Dharmaraj/S. Chand)",
        chapters: [
            { no: 1, title: "Solid State", topics: ["Types of solids, crystal lattices, unit cells, packing, defects, electrical and magnetic properties"], concepts: ["Solids have fixed shape and volume", "Crystal lattices are regular arrangements", "Unit cells are the building blocks", "Packing efficiency varies", "Defects affect properties"] },
            { no: 2, title: "Solutions", topics: ["Types of solutions, concentration, solubility, colligative properties, Raoult's law, ideal and non-ideal solutions"], concepts: ["Solutions are homogeneous mixtures", "Concentration: molarity, molality, mole fraction", "Colligative properties depend on number of particles", "Raoult's law: partial pressure", "Ideal solutions follow Raoult's law"] },
            { no: 3, title: "Electrochemistry", topics: ["Electrochemical cells, Nernst equation, conductivity, electrolysis, batteries, corrosion, fuel cells"], concepts: ["Electrochemical cells convert chemical to electrical energy", "Nernst equation: E = E° - (RT/nF)lnQ", "Conductivity measures ability to conduct", "Electrolysis uses electric current", "Corrosion is oxidation of metals"] },
            { no: 4, title: "Chemical Kinetics", topics: ["Rate of reaction, order, molecularity, rate constant, half-life, Arrhenius equation, collision theory"], concepts: ["Rate is change in concentration over time", "Order is the sum of exponents", "Molecularity is number of molecules", "Rate constant depends on temperature", "Arrhenius equation: k = Ae^(-Ea/RT)"] },
            { no: 5, title: "Surface Chemistry", topics: ["Adsorption, catalysis, colloids, emulsions, interfaces, applications"], concepts: ["Adsorption is accumulation on surface", "Catalysis speeds up reactions", "Colloids are mixtures with intermediate particle size", "Emulsions are liquid-liquid colloids", "Interfaces are boundaries between phases"] },
            { no: 6, title: "General Principles and Processes of Isolation of Elements", topics: ["Occurrence, concentration, reduction, refining, metallurgy of Al, Cu, Zn, Fe"], concepts: ["Metals occur in ores", "Concentration removes impurities", "Reduction converts ore to metal", "Refining purifies the metal", "Metallurgy extracts metals"] },
            { no: 7, title: "p-Block Elements", topics: ["Group 15, 16, 17, 18 elements, properties, compounds, applications"], concepts: ["p-Block elements are in groups 13-18", "Group 15: nitrogen, phosphorus", "Group 16: oxygen, sulfur", "Group 17: halogens", "Group 18: noble gases"] },
            { no: 8, title: "d- and f-Block Elements", topics: ["Transition elements, lanthanoids, actinoids, properties, compounds, applications"], concepts: ["d-Block elements are transition metals", "f-Block elements are inner transition metals", "Transition metals have variable oxidation states", "Lanthanoids and actinoids are f-Block", "Compounds are often colored"] },
            { no: 9, title: "Coordination Compounds", topics: ["Complexes, ligands, coordination number, IUPAC nomenclature, isomerism, bonding, applications"], concepts: ["Coordination compounds have central metal and ligands", "Ligands donate electron pairs", "Coordination number is number of ligands", "Isomerism: structural and stereoisomerism", "Applications: catalysis, medicine"] },
            { no: 10, title: "Haloalkanes and Haloarenes", topics: ["Preparation, properties, mechanisms, SN1, SN2, E1, E2, applications"], concepts: ["Haloalkanes have halogen attached to alkyl", "Haloarenes have halogen attached to aryl", "SN1 and SN2 are substitution mechanisms", "E1 and E2 are elimination mechanisms", "Reactions depend on structure"] },
            { no: 11, title: "Alcohols, Phenols and Ethers", topics: ["Preparation, properties, reactions, mechanisms, applications"], concepts: ["Alcohols have -OH group", "Phenols have -OH attached to benzene", "Ethers have -O- linkage", "Reactions: oxidation, substitution, elimination", "Applications: solvents, antiseptics"] },
            { no: 12, title: "Aldehydes, Ketones and Carboxylic Acids", topics: ["Preparation, properties, reactions, mechanisms, applications"], concepts: ["Aldehydes have -CHO group", "Ketones have -CO- group", "Carboxylic acids have -COOH group", "Reactions: nucleophilic addition, oxidation, reduction", "Applications: fragrances, acids"] },
            { no: 13, title: "Organic Compounds Containing Nitrogen", topics: ["Amines, diazonium salts, preparation, properties, reactions, applications"], concepts: ["Amines have -NH₂, -NHR, -NR₂ groups", "Diazonium salts are important intermediates", "Preparation: reduction, substitution", "Reactions: basicity, coupling", "Applications: dyes, pharmaceuticals"] },
            { no: 14, title: "Biomolecules", topics: ["Carbohydrates, proteins, enzymes, vitamins, nucleic acids, hormones"], concepts: ["Biomolecules are the molecules of life", "Carbohydrates provide energy", "Proteins build and repair", "Enzymes catalyze reactions", "Nucleic acids store genetic information"] },
            { no: 15, title: "Polymers", topics: ["Types, polymerization, natural and synthetic polymers, applications, environmental impact"], concepts: ["Polymers are large molecules", "Types: addition and condensation", "Natural: rubber, cellulose", "Synthetic: plastics, nylon", "Environmental impact: pollution"] },
            { no: 16, title: "Chemistry in Everyday Life", topics: ["Drugs, medicines, food additives, cleaning agents, cosmetics, applications"], concepts: ["Chemistry is in everyday products", "Drugs treat diseases", "Food additives preserve and enhance", "Cleaning agents remove dirt", "Chemistry improves quality of life"] }
        ]
    },
    iscMathClass12: {
        title: "Mathematics", icon: "🔢", board: "ISC",
        textbook: "ISC Mathematics Class 12 (R.D. Sharma/Dharmaraj)",
        chapters: [
            { no: 1, title: "Relations and Functions", topics: ["Types of relations, types of functions, composition, inverse, binary operations"], concepts: ["Relations link elements", "Functions map inputs to outputs", "Composition combines functions", "Inverse reverses the function", "Binary operations combine two elements"] },
            { no: 2, title: "Inverse Trigonometric Functions", topics: ["Definition, domain, range, properties, graphs, equations"], concepts: ["Inverse trig functions reverse trig functions", "Domain and range are restricted", "Properties simplify expressions", "Graphs show the relationship", "Equations find unknown angles"] },
            { no: 3, title: "Matrices", topics: ["Types, operations, transpose, symmetric, skew-symmetric, inverse, elementary operations"], concepts: ["Matrices are arrays of numbers", "Operations: addition, multiplication", "Transpose swaps rows and columns", "Inverse exists for non-singular matrices", "Elementary operations transform matrices"] },
            { no: 4, title: "Determinants", topics: ["Determinant of 2×2 and 3×3, properties, area, inverse, applications"], concepts: ["Determinant is a scalar value", "Properties simplify calculation", "Area of triangle uses determinant", "Inverse uses determinant", "Applications: solving equations"] },
            { no: 5, title: "Continuity and Differentiability", topics: ["Continuity, differentiability, derivatives of composite, implicit, inverse trig, exponential, logarithmic functions, logarithmic differentiation, mean value theorems"], concepts: ["Continuity means no breaks", "Differentiability means smooth", "Chain rule for composite functions", "Implicit differentiation for implicit functions", "Mean value theorems relate derivative and function"] },
            { no: 6, title: "Applications of Derivatives", topics: ["Rate of change, increasing and decreasing, tangents and normals, approximation, maxima and minima"], concepts: ["Derivatives measure rate of change", "Increasing: derivative positive", "Decreasing: derivative negative", "Tangents and normals are lines", "Maxima and minima are extreme values"] },
            { no: 7, title: "Integrals", topics: ["Integration as inverse of differentiation, methods: substitution, by parts, partial fractions, definite integrals, fundamental theorem"], concepts: ["Integration is the inverse of differentiation", "Substitution simplifies integrals", "By parts: ∫u dv = uv - ∫v du", "Partial fractions decompose rational functions", "Definite integrals have limits"] },
            { no: 8, title: "Applications of Integrals", topics: ["Area under curves, area between curves, area of circles, parabolas, ellipses"], concepts: ["Integrals calculate area", "Area under curve: ∫f(x)dx", "Area between curves: ∫(f-g)dx", "Circles, parabolas, ellipses have specific areas", "Applications: geometry, physics"] },
            { no: 9, title: "Differential Equations", topics: ["Order, degree, formation, solution, separable, homogeneous, linear"], concepts: ["Differential equations involve derivatives", "Order is the highest derivative", "Degree is the power of the highest derivative", "Separable: variables can be separated", "Linear: first degree in derivative"] },
            { no: 10, title: "Vector Algebra", topics: ["Vectors, scalar and vector products, dot product, cross product, scalar triple product, vector equations"], concepts: ["Vectors have magnitude and direction", "Dot product: a·b = |a||b|cosθ", "Cross product: a×b = |a||b|sinθ n", "Scalar triple product: a·(b×c)", "Vector equations describe lines and planes"] },
            { no: 11, title: "Three Dimensional Geometry", topics: ["Direction cosines, equations of line and plane, angle between lines, planes, distance, coplanarity"], concepts: ["3D geometry has x, y, z axes", "Direction cosines describe orientation", "Line: point and direction", "Plane: point and normal", "Distance and angle are calculated"] },
            { no: 12, title: "Linear Programming", topics: ["Optimization, constraints, objective function, feasible region, graphical method, types of problems"], concepts: ["Linear programming optimizes", "Constraints limit the solution", "Objective function is to be maximized or minimized", "Feasible region is the set of valid solutions", "Graphical method solves 2-variable problems"] },
            { no: 13, title: "Probability", topics: ["Conditional probability, multiplication theorem, independent events, Bayes' theorem, random variables, probability distributions, mean and variance, Bernoulli trials, binomial distribution"], concepts: ["Probability measures likelihood", "Conditional: P(A|B) = P(A∩B)/P(B)", "Independent: P(A∩B) = P(A)P(B)", "Bayes' theorem updates probabilities", "Binomial distribution: n trials, p probability"] }
        ]
    },
    iscBiologyClass12: {
        title: "Biology", icon: "🔬", board: "ISC",
        textbook: "ISC Biology Class 12 (Dharmaraj/S. Chand)",
        chapters: [
            { no: 1, title: "Reproduction in Organisms", topics: ["Asexual and sexual reproduction, modes, life span, reproduction phases"], concepts: ["Reproduction ensures species survival", "Asexual: one parent", "Sexual: two parents", "Modes: binary fission, budding, fragmentation", "Life span varies among organisms"] },
            { no: 2, title: "Sexual Reproduction in Flowering Plants", topics: ["Flower structure, pollination, double fertilization, seed and fruit development, apomixis"], concepts: ["Flower is the reproductive part", "Pollination transfers pollen", "Double fertilization is unique to angiosperms", "Seed develops from ovule", "Fruit develops from ovary"] },
            { no: 3, title: "Human Reproduction", topics: ["Male and female reproductive systems, gametogenesis, menstrual cycle, fertilization, pregnancy, parturition"], concepts: ["Reproductive systems produce offspring", "Gametogenesis: spermatogenesis and oogenesis", "Menstrual cycle prepares for pregnancy", "Fertilization forms a zygote", "Pregnancy and parturition complete reproduction"] },
            { no: 4, title: "Reproductive Health", topics: ["Family planning, contraception, STDs, infertility, ART, reproductive rights"], concepts: ["Reproductive health is important", "Family planning controls population", "Contraception prevents pregnancy", "STDs are sexually transmitted", "ART helps infertile couples"] },
            { no: 5, title: "Principles of Inheritance and Variation", topics: ["Mendel's laws, inheritance patterns, linkage, crossing over, sex determination, genetic disorders"], concepts: ["Mendel's laws explain inheritance", "Patterns: autosomal, X-linked, Y-linked", "Linkage: genes on same chromosome", "Crossing over: exchange of genetic material", "Genetic disorders: Mendelian, chromosomal"] },
            { no: 6, title: "Molecular Basis of Inheritance", topics: ["DNA, RNA, replication, transcription, translation, genetic code, gene expression, DNA fingerprinting, Human Genome Project"], concepts: ["DNA is the genetic material", "Replication: DNA copies itself", "Transcription: DNA to RNA", "Translation: RNA to protein", "Genetic code: codons specify amino acids"] },
            { no: 7, title: "Evolution", topics: ["Origin of life, evidence, mechanisms, natural selection, genetic drift, speciation, human evolution"], concepts: ["Evolution is change over time", "Evidence: fossils, anatomy, DNA", "Natural selection favors the fittest", "Genetic drift: random changes", "Speciation: formation of new species"] },
            { no: 8, title: "Human Health and Diseases", topics: ["Common diseases, immunity, AIDS, cancer, drugs and alcohol abuse, prevention"], concepts: ["Diseases affect health", "Immunity protects against pathogens", "AIDS: acquired immunodeficiency syndrome", "Cancer: uncontrolled cell growth", "Drugs and alcohol harm health"] },
            { no: 9, title: "Strategies for Enhancement in Food Production", topics: ["Plant breeding, tissue culture, single cell protein, animal breeding, dairy and poultry farming"], concepts: ["Food production needs enhancement", "Plant breeding improves crops", "Tissue culture: micropropagation", "Single cell protein: protein from microbes", "Animal breeding improves livestock"] },
            { no: 10, title: "Microbes in Human Welfare", topics: ["Microbes in household, industrial, sewage treatment, biogas, biocontrol, biofertilizers"], concepts: ["Microbes are useful to humans", "Household: curd, bread", "Industrial: antibiotics, enzymes", "Sewage treatment: biodegradation", "Biofertilizers: nitrogen fixation"] },
            { no: 11, title: "Biotechnology - Principles and Processes", topics: ["Recombinant DNA technology, tools, steps, applications, restriction enzymes, vectors, PCR"], concepts: ["Biotechnology uses biological systems", "Recombinant DNA: combining DNA", "Tools: restriction enzymes, vectors", "PCR: amplifies DNA", "Applications: medicine, agriculture"] },
            { no: 12, title: "Biotechnology and its Applications", topics: ["Bt crops, pest resistance, gene therapy, transgenic animals, bioethics, patents"], concepts: ["Biotechnology has many applications", "Bt crops: pest resistant", "Gene therapy: treats genetic disorders", "Transgenic animals: modified genes", "Bioethics: moral issues"] },
            { no: 13, title: "Organisms and Populations", topics: ["Organism and environment, population attributes, growth, life history variation, population interactions, adaptations"], concepts: ["Organisms interact with environment", "Population attributes: density, birth, death", "Growth: exponential, logistic", "Interactions: predation, competition, symbiosis", "Adaptations: structural, physiological, behavioral"] },
            { no: 14, title: "Ecosystem", topics: ["Structure, function, productivity, decomposition, energy flow, ecological pyramids, nutrient cycling, succession"], concepts: ["Ecosystem is a community of organisms", "Structure: biotic and abiotic", "Productivity: primary and secondary", "Energy flow: food chain, food web", "Nutrient cycling: carbon, nitrogen, phosphorus"] },
            { no: 15, title: "Biodiversity and Conservation", topics: ["Biodiversity, patterns, importance, loss, conservation, hotspots, endangered species, protected areas"], concepts: ["Biodiversity is variety of life", "Patterns: genetic, species, ecosystem", "Importance: ecological, economic, ethical", "Loss: habitat destruction, pollution", "Conservation: in-situ, ex-situ"] }
        ]
    },
    iscCompSciClass12: {
        title: "Computer Science", icon: "🤖", board: "ISC",
        textbook: "ISC Computer Science Class 12 (Sumita Arora/Dharmaraj)",
        chapters: [
            { no: 1, title: "Boolean Algebra", topics: ["Logic gates, truth tables, Boolean expressions, laws, De Morgan's theorems, simplification, canonical forms, K-maps"], concepts: ["Boolean algebra deals with binary values", "Logic gates perform operations", "Truth tables show all outcomes", "Laws simplify expressions", "K-maps simplify Boolean functions"] },
            { no: 2, title: "Object-Oriented Programming with C++", topics: ["OOP concepts, classes, objects, methods, encapsulation, inheritance, polymorphism, abstraction, constructors, destructors, operator overloading, friend functions, virtual functions"], concepts: ["OOP organizes code around objects", "Classes are blueprints", "Objects are instances", "Encapsulation bundles data and methods", "Inheritance and polymorphism extend functionality"] },
            { no: 3, title: "Data Structures", topics: ["Arrays, stacks, queues, linked lists, trees, graphs, searching, sorting"], concepts: ["Data structures organize data", "Arrays: fixed size, indexed", "Stacks: LIFO", "Queues: FIFO", "Trees and graphs are non-linear"] },
            { no: 4, title: "Algorithms", topics: ["Algorithm design, complexity, Big-O notation, searching (linear, binary), sorting (bubble, selection, insertion, merge, quick)"], concepts: ["Algorithms are step-by-step procedures", "Complexity measures efficiency", "Big-O notation describes growth", "Searching: linear, binary", "Sorting: bubble, selection, insertion, merge, quick"] },
            { no: 5, title: "Database Concepts", topics: ["DBMS, relational model, keys, normalization, SQL, queries, joins"], concepts: ["DBMS manages databases", "Relational model: tables", "Keys: primary, foreign", "Normalization reduces redundancy", "SQL: structured query language"] }
        ]
    },
    iscAccountancyClass12: {
        title: "Accountancy", icon: "📊", board: "ISC",
        textbook: "ISC Accountancy Class 12 (S. Chand/Dharmaraj)",
        chapters: [
            { no: 1, title: "Accounting for Partnership Firms - Fundamentals", topics: ["Partnership, partnership deed, profit and loss appropriation, guaranteed profit, past adjustments"], concepts: ["Partnership is a business with two or more partners", "Partnership deed defines terms", "P&L appropriation distributes profit", "Guaranteed profit ensures minimum", "Past adjustments correct errors"] },
            { no: 2, title: "Accounting for Partnership Firms - Admission of a Partner", topics: ["Admission, goodwill, revaluation, profit sharing ratio, adjustments"], concepts: ["Admission brings a new partner", "Goodwill is the value of reputation", "Revaluation adjusts assets and liabilities", "Profit sharing ratio changes", "Adjustments ensure fairness"] },
            { no: 3, title: "Accounting for Partnership Firms - Retirement and Death of a Partner", topics: ["Retirement, death, goodwill, revaluation, settlement, deceased partner's account"], concepts: ["Retirement removes a partner", "Death ends partnership for that partner", "Goodwill is valued", "Revaluation adjusts assets and liabilities", "Settlement pays the outgoing partner"] },
            { no: 4, title: "Accounting for Companies - Issue of Shares", topics: ["Shares, issue at par, premium, discount, forfeiture, reissue, calls in arrear"], concepts: ["Shares are units of ownership", "Issue at par: face value", "Issue at premium: above face value", "Issue at discount: below face value", "Forfeiture: shares taken back"] },
            { no: 5, title: "Accounting for Companies - Issue and Redemption of Debentures", topics: ["Debentures, issue, redemption, interest, writing off discount, loss on issue"], concepts: ["Debentures are debt instruments", "Issue: selling debentures", "Redemption: repaying debentures", "Interest is paid to debenture holders", "Discount is written off"] },
            { no: 6, title: "Financial Statements of a Company", topics: ["Balance sheet, profit and loss account, notes, schedules, cash flow statement"], concepts: ["Financial statements show financial position", "Balance sheet: assets and liabilities", "P&L account: profit or loss", "Notes explain figures", "Cash flow: inflows and outflows"] },
            { no: 7, title: "Analysis of Financial Statements", topics: ["Ratio analysis, liquidity, solvency, activity, profitability ratios, interpretation"], concepts: ["Analysis evaluates financial performance", "Liquidity: ability to meet short-term obligations", "Solvency: ability to meet long-term obligations", "Activity: efficiency of operations", "Profitability: ability to earn profit"] },
            { no: 8, title: "Cash Flow Statement", topics: ["Operating, investing, financing activities, preparation, indirect method"], concepts: ["Cash flow statement shows cash movements", "Operating: day-to-day activities", "Investing: purchase and sale of assets", "Financing: equity and debt", "Indirect method starts with net profit"] }
        ]
    },
    iscEconomicsClass12: {
        title: "Economics", icon: "📊", board: "ISC",
        textbook: "ISC Economics Class 12 (S. Chand/Dharmaraj)",
        chapters: [
            { no: 1, title: "Macro Economics - Introduction", topics: ["Macroeconomics, national income, circular flow, stock and flow, GDP, GNP, NNP"], concepts: ["Macroeconomics studies the economy", "National income is total output", "Circular flow shows income and expenditure", "Stock is at a point, flow over time", "GDP measures economic activity"] },
            { no: 2, title: "National Income Accounting", topics: ["GDP, GNP, NNP, personal income, disposable income, methods of calculation, problems"], concepts: ["GDP is total value of goods and services", "GNP includes net factor income", "NNP is GNP minus depreciation", "Personal income is income to individuals", "Disposable income is after tax"] },
            { no: 3, title: "Money and Banking", topics: ["Money, functions, types, commercial banks, central bank, credit creation, monetary policy, money supply"], concepts: ["Money is a medium of exchange", "Functions: medium, unit of account, store of value", "Commercial banks accept deposits", "Central bank controls money supply", "Credit creation expands money"] },
            { no: 4, title: "Income Determination", topics: ["Aggregate demand, aggregate supply, consumption, investment, multiplier, equilibrium income, leakages and injections"], concepts: ["Aggregate demand is total spending", "Aggregate supply is total output", "Consumption depends on income", "Investment is spending on capital", "Multiplier amplifies changes"] },
            { no: 5, title: "Government Budget and the Economy", topics: ["Budget, components, types, deficit, fiscal policy, public debt, revenue and capital budget"], concepts: ["Budget is the government's plan", "Components: revenue and capital", "Types: balanced, surplus, deficit", "Deficit: expenditure > revenue", "Fiscal policy manages the economy"] },
            { no: 6, title: "Balance of Payments", topics: ["BoP, current and capital account, deficits, exchange rate, international trade, IMF, World Bank"], concepts: ["BoP records international transactions", "Current account: trade, services", "Capital account: investments, loans", "Deficit: outflow > inflow", "Exchange rate determines currency value"] },
            { no: 7, title: "Determination of Income and Employment", topics: ["Aggregate demand, aggregate supply, consumption function, investment function, multiplier, equilibrium"], concepts: ["Income and employment are determined by AD and AS", "Aggregate demand is total spending", "Consumption function: C = a + bY", "Investment function: I = f(r)", "Equilibrium: AD = AS"] },
            { no: 8, title: "Indian Economy on the Eve of Independence", topics: ["Colonial economy, agriculture, industry, trade, infrastructure, problems"], concepts: ["Colonial economy exploited India", "Agriculture was stagnant", "Industry was underdeveloped", "Trade favored Britain", "Infrastructure was poor"] },
            { no: 9, title: "Indian Economy 1950-1990", topics: ["Planning, Five Year Plans, agriculture, industry, trade, public sector, problems"], concepts: ["Planning guided development", "Five Year Plans set targets", "Agriculture: Green Revolution", "Industry: public and private sectors", "Trade: import substitution"] },
            { no: 10, title: "Liberalisation, Privatisation and Globalisation", topics: ["LPG reforms, 1991 crisis, reforms in agriculture, industry, finance, trade, impact"], concepts: ["LPG reforms opened the economy", "1991 crisis prompted reforms", "Agriculture: market-oriented", "Industry: deregulation", "Trade: liberalization"] },
            { no: 11, title: "Current Challenges Facing Indian Economy", topics: ["Poverty, unemployment, inequality, human development, sustainable development, environment"], concepts: ["Poverty: lack of basic needs", "Unemployment: lack of jobs", "Inequality: uneven distribution", "Human development: health, education", "Sustainable development: balance"] },
            { no: 12, title: "Comparative Development Experiences of India and its Neighbours", topics: ["India, China, Pakistan, development strategies, outcomes, lessons"], concepts: ["India, China, Pakistan have different strategies", "China: rapid growth", "Pakistan: mixed results", "India: democratic development", "Lessons: context matters"] }
        ]
    },
    iscBizMgmtClass12: {
        title: "Business Management", icon: "📊", board: "ISC",
        textbook: "ISC Business Management Class 12 (S. Chand/Dharmaraj)",
        chapters: [
            { no: 1, title: "Nature and Significance of Management", topics: ["Management, functions, levels, skills, importance, management as art, science, profession"], concepts: ["Management coordinates activities", "Functions: planning, organizing, staffing, directing, controlling", "Levels: top, middle, lower", "Skills: technical, human, conceptual", "Management is both art and science"] },
            { no: 2, title: "Principles of Management", topics: ["Fayol's principles, Taylor's scientific management, principles of management, modern principles"], concepts: ["Principles guide management", "Fayol's 14 principles", "Taylor's scientific management", "Principles are flexible", "Principles improve efficiency"] },
            { no: 3, title: "Business Services", topics: ["Banking, insurance, transportation, communication, warehousing, e-business"], concepts: ["Business services support operations", "Banking: financial services", "Insurance: risk management", "Transportation: movement of goods", "Communication: information exchange"] },
            { no: 4, title: "Emerging Modes of Business", topics: ["E-business, e-commerce, outsourcing, BPO, KPO, advantages, disadvantages"], concepts: ["E-business uses technology", "E-commerce is online trading", "Outsourcing delegates tasks", "BPO: business process outsourcing", "KPO: knowledge process outsourcing"] },
            { no: 5, title: "Social Responsibility of Business and Business Ethics", topics: ["CSR, business ethics, stakeholders, environmental responsibility, corporate governance"], concepts: ["CSR is responsibility to society", "Business ethics guide conduct", "Stakeholders include employees, customers, community", "Environmental responsibility protects nature", "Responsibility builds trust"] },
            { no: 6, title: "Formulation of Plans", topics: ["Planning, types of plans, planning process, MBO, limitations of planning"], concepts: ["Planning sets objectives and methods", "Types: strategic, tactical, operational", "Process: define objectives, develop premises, identify alternatives", "MBO: management by objectives", "Limitations: rigidity, cost"] },
            { no: 7, title: "Organising", topics: ["Organization structure, departmentation, span of control, delegation, decentralization, formal and informal organization"], concepts: ["Organising arranges resources", "Structure defines roles", "Departmentation groups activities", "Span of control is number of subordinates", "Delegation assigns authority"] },
            { no: 8, title: "Staffing", topics: ["Human resource management, recruitment, selection, training, performance appraisal, compensation"], concepts: ["Staffing provides manpower", "Recruitment attracts candidates", "Selection chooses the best", "Training develops skills", "Appraisal evaluates performance"] },
            { no: 9, title: "Directing", topics: ["Motivation, leadership, communication, supervision, theories of motivation"], concepts: ["Directing guides employees", "Motivation inspires action", "Leadership influences others", "Communication shares information", "Supervision oversees work"] },
            { no: 10, title: "Controlling", topics: ["Control process, techniques, budgetary control, ratio analysis, audit, network techniques"], concepts: ["Controlling ensures goals are met", "Process: set standards, measure, compare, correct", "Techniques: budgetary, ratio, audit", "Control improves performance", "Control is a continuous process"] }
        ]
    },
    iscEnglishClass12: {
        title: "English", icon: "🔤", board: "ISC",
        textbook: "ISC English Class 12 (Dharmaraj/Longman)",
        chapters: [
            { no: 1, title: "Reading Comprehension", topics: ["Unseen passages, note-making, summary, vocabulary, inference, critical appreciation"], concepts: ["Reading builds knowledge", "Comprehension checks understanding", "Note-making organizes information", "Summary condenses the text", "Inference goes beyond the text"] },
            { no: 2, title: "Writing", topics: ["Essay, letter, article, report, speech, debate, proposal, review, précis"], concepts: ["Essays have introduction, body, conclusion", "Letters follow a format", "Articles and reports are factual", "Speeches and debates are for oral delivery", "Précis condenses the text"] },
            { no: 3, title: "Grammar", topics: ["Tenses, voice, speech, clauses, concord, transformation, editing, gap filling, précis writing"], concepts: ["Grammar structures language", "Tenses show time", "Voice shows who performs the action", "Speech reports words", "Clauses are groups of words with a verb"] },
            { no: 4, title: "Poetry", topics: ["Reading poems, rhyme, rhythm, imagery, figures of speech, analysis, appreciation"], concepts: ["Poems express feelings", "Rhyme makes poems musical", "Imagery creates pictures", "Figures of speech add beauty", "Analysis builds understanding"] },
            { no: 5, title: "Prose", topics: ["Reading prose, main idea, details, vocabulary, analysis, appreciation"], concepts: ["Prose tells in sentences", "Main idea is the central point", "Details support the main idea", "Vocabulary aids understanding", "Analysis builds understanding"] },
            { no: 6, title: "Drama", topics: ["Reading plays, dialogue, characters, staging, analysis, appreciation"], concepts: ["Plays are meant to be performed", "Dialogue shows character", "Scripts have stage directions", "Characters drive the story", "Drama brings stories to life"] },
            { no: 7, title: "Novel", topics: ["Reading novel, characters, plot, setting, theme, analysis, appreciation"], concepts: ["Novels are long narratives", "Characters drive the story", "Plot unfolds over chapters", "Setting is the time and place", "Analysis builds understanding"] }
        ]
    },
};
