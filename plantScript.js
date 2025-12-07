// Plant data with coordinates (consolidated)
const consolidatedPlantsData = {
    tulsi: {
        name: "Tulsi (Holy Basil)",
        scientificName: "Ocimum tenuiflorum",
        sketchfab: "",
        model: "models/tulsi.glb",
        description: "Sacred in Ayurveda, Tulsi is known as the 'Queen of Herbs' with powerful adaptogenic and immune-boosting properties used across all AYUSH systems.",
        mapLocations: [
            { name: "Mathura, UP", coords: [27.4924, 77.6737], type: "sacred", description: "Sacred cultivation in temple gardens" },
            { name: "Vrindavan, UP", coords: [27.5783, 77.7008], type: "sacred", description: "Most sacred Tulsi growing region" },
            { name: "Bodh Gaya, Bihar", coords: [24.6958, 84.9911], type: "sacred", description: "Temple and monastery gardens" },
            { name: "Pune, Maharashtra", coords: [18.5204, 73.8567], type: "commercial", description: "Commercial cultivation areas" },
            { name: "Nashik, Maharashtra", coords: [19.9975, 73.7898], type: "commercial", description: "Large scale farming" },
            { name: "Nadia, West Bengal", coords: [23.4731, 88.5653], type: "traditional", description: "Rural traditional cultivation" },
            { name: "Rishikesh, Uttarakhand", coords: [30.0869, 78.2676], type: "wild", description: "Wild growth in Himalayan foothills" }
        ],
        diseases: [
            { name: "Respiratory Issues", description: "Helps in treating cough, cold, asthma, and bronchitis through its expectorant properties." },
            { name: "Stress and Anxiety", description: "Acts as a natural adaptogen, helping the body cope with stress and anxiety." },
            { name: "Fever", description: "Traditional antipyretic properties help reduce fever naturally." },
            { name: "Digestive Problems", description: "Improves digestion and helps with stomach disorders." },
            { name: "Skin Conditions", description: "Anti-inflammatory properties help treat various skin ailments." },
            { name: "Heart Health", description: "Supports cardiovascular health and helps regulate blood pressure." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Medicinal", description: "Used in traditional Ayurvedic formulations for respiratory and digestive health." },
            { icon: "fas fa-spa", title: "Aromatherapy", description: "Essential oil used for stress relief and mental clarity." },
            { icon: "fas fa-coffee", title: "Herbal Tea", description: "Leaves are commonly brewed as a healthy, caffeine-free tea." }
        ],
        cultivation: [
            { icon: "fas fa-thermometer-half", title: "Climate", description: "Grows best in tropical and subtropical regions with warm temperatures." },
            { icon: "fas fa-tint", title: "Soil", description: "Prefers well-drained, fertile soil with pH between 6.0-7.5." },
            { icon: "fas fa-seedling", title: "Propagation", description: "Can be grown from seeds or stem cuttings." },
            { icon: "fas fa-eye-dropper", title: "Watering", description: "Requires regular watering but avoid waterlogging." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Harvest mature leaves in early morning for maximum potency." },
            { icon: "fas fa-cut", title: "Method", description: "Cut stems above leaf nodes to encourage new growth." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "All Over India", description: "Commonly grown in home gardens across every state - considered sacred plant." },
            { icon: "fas fa-map-marker-alt", title: "Uttar Pradesh", description: "Mathura, Vrindavan - considered most sacred, large temple gardens." },
            { icon: "fas fa-map-marker-alt", title: "Bihar", description: "Gaya, Bodh Gaya - grown around temples and monasteries." },
            { icon: "fas fa-map-marker-alt", title: "West Bengal", description: "Widespread in rural areas, Hooghly, Nadia districts." },
            { icon: "fas fa-map-marker-alt", title: "Maharashtra", description: "Pune, Nashik, Ahmednagar - commercial cultivation areas." },
            { icon: "fas fa-mountain", title: "Wild Growth", description: "Naturally found in Himachal Pradesh, Uttarakhand foothills up to 2000m altitude." }
        ]
    },
    ashwagandha: {
        name: "Ashwagandha",
        scientificName: "Withania somnifera",
        sketchfab: "",
        model: "models/Ahwagandha.glb",
        description: "Known as 'Indian Winter Cherry' in Ayurveda and Unani systems, this powerful adaptogen helps combat stress and enhances vitality.",
        mapLocations: [
            { name: "Jaisalmer, Rajasthan", coords: [26.9157, 70.9083], type: "wild", description: "Highest natural concentration in arid regions" },
            { name: "Jodhpur, Rajasthan", coords: [26.2389, 73.0243], type: "commercial", description: "Major commercial cultivation" },
            { name: "Kutch, Gujarat", coords: [23.7337, 69.8597], type: "commercial", description: "Large scale farming in arid zones" },
            { name: "Neemuch, MP", coords: [24.4739, 74.8706], type: "commercial", description: "Quality ashwagandha production hub" },
            { name: "Mandsaur, MP", coords: [24.0767, 75.0705], type: "commercial", description: "Commercial cultivation center" },
            { name: "Mahendragarh, Haryana", coords: [28.2828, 76.1469], type: "commercial", description: "Growing cultivation area" },
            { name: "Aravalli Hills", coords: [25.0000, 74.0000], type: "wild", description: "Natural wild habitat in dry hills" }
        ],
        diseases: [
            { name: "Stress and Fatigue", description: "Powerful adaptogen that helps reduce cortisol levels and combat stress." },
            { name: "Insomnia", description: "Promotes better sleep quality and treats sleep disorders." },
            { name: "Anxiety and Depression", description: "Natural mood enhancer that helps with anxiety and mild depression." },
            { name: "Arthritis", description: "Anti-inflammatory properties help reduce joint pain and inflammation." },
            { name: "Low Immunity", description: "Boosts immune system and helps fight infections." },
            { name: "Sexual Dysfunction", description: "Traditional aphrodisiac properties improve sexual health." }
        ],
        uses: [
            { icon: "fas fa-dumbbell", title: "Fitness Supplement", description: "Used by athletes to improve strength and muscle mass." },
            { icon: "fas fa-brain", title: "Cognitive Health", description: "Supports memory and cognitive function." },
            { icon: "fas fa-heart", title: "Hormonal Balance", description: "Helps regulate thyroid and adrenal function." }
        ],
        cultivation: [
            { icon: "fas fa-sun", title: "Climate", description: "Thrives in dry, subtropical regions with minimal rainfall." },
            { icon: "fas fa-mountain", title: "Soil", description: "Prefers sandy, well-drained soil with good drainage." },
            { icon: "fas fa-calendar", title: "Season", description: "Sown during monsoon season for winter harvest." },
            { icon: "fas fa-ruler", title: "Spacing", description: "Requires 30-45 cm spacing between plants." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Primary medicinal part, harvested after 6-7 months." },
            { icon: "fas fa-weight", title: "Yield", description: "Fresh root yield ranges from 300-500 kg per hectare." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Rajasthan", description: "Jaisalmer, Jodhpur, Bikaner - arid regions, highest concentration in India." },
            { icon: "fas fa-map-marker-alt", title: "Gujarat", description: "Kutch, Banaskantha, Patan districts - major commercial cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Madhya Pradesh", description: "Neemuch, Mandsaur, Indore districts - quality ashwagandha production." },
            { icon: "fas fa-map-marker-alt", title: "Haryana", description: "Mahendragarh, Rewari, Bhiwani - growing commercial cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Punjab", description: "Bathinda, Mansa, Sangrur - emerging cultivation areas." },
            { icon: "fas fa-mountain", title: "Wild Habitat", description: "Naturally found in dry regions of Aravalli Hills and Thar Desert borders." }
        ]
    },
    turmeric: {
        name: "Turmeric (Haldi)",
        scientificName: "Curcuma longa",
        sketchfab: "",
        model: "models/Turmeric.glb",
        description: "A golden herb revered in Ayurveda and Siddha systems for its anti-inflammatory and healing properties, used extensively in AYUSH formulations.",
        mapLocations: [
            { name: "Erode, Tamil Nadu", coords: [11.3410, 77.7172], type: "commercial", description: "Turmeric City - largest producer in India" },
            { name: "Salem, Tamil Nadu", coords: [11.6643, 78.1460], type: "commercial", description: "Major cultivation and trading center" },
            { name: "Guntur, Andhra Pradesh", coords: [16.3067, 80.4365], type: "commercial", description: "Famous for high-quality turmeric" },
            { name: "Mysore, Karnataka", coords: [12.2958, 76.6394], type: "commercial", description: "Premium quality turmeric production" },
            { name: "Kandhamal, Odisha", coords: [20.2333, 84.0167], type: "traditional", description: "Medicinal grade turmeric cultivation" },
            { name: "Midnapore, West Bengal", coords: [22.4246, 87.3197], type: "traditional", description: "Traditional cultivation areas" },
            { name: "Western Ghats, Kerala", coords: [10.8505, 76.2711], type: "wild", description: "Natural forest habitat" }
        ],
        diseases: [
            { name: "Inflammation", description: "Contains curcumin, a powerful anti-inflammatory compound." },
            { name: "Arthritis", description: "Reduces joint pain and inflammation in rheumatoid arthritis." },
            { name: "Digestive Issues", description: "Stimulates bile production and improves digestion." },
            { name: "Wound Healing", description: "Antiseptic properties help in faster wound healing." },
            { name: "Cancer Prevention", description: "Antioxidant properties may help prevent certain types of cancer." },
            { name: "Heart Disease", description: "Supports cardiovascular health and reduces cholesterol." }
        ],
        uses: [
            { icon: "fas fa-utensils", title: "Culinary", description: "Essential spice in Indian cuisine and curry preparations." },
            { icon: "fas fa-spa", title: "Cosmetic", description: "Used in face masks and beauty treatments for glowing skin." },
            { icon: "fas fa-pills", title: "Supplement", description: "Available as curcumin supplements for health benefits." }
        ],
        cultivation: [
            { icon: "fas fa-cloud-rain", title: "Climate", description: "Requires warm, humid climate with heavy rainfall." },
            { icon: "fas fa-seedling", title: "Soil", description: "Grows best in well-drained, fertile, loamy soil." },
            { icon: "fas fa-calendar-alt", title: "Planting", description: "Planted during pre-monsoon season (April-July)." },
            { icon: "fas fa-tint", title: "Irrigation", description: "Requires regular watering and high humidity." }
        ],
        harvesting: [
            { icon: "fas fa-clock", title: "Timeline", description: "Rhizomes are ready for harvest after 8-10 months." },
            { icon: "fas fa-hand-paper", title: "Method", description: "Carefully dig up rhizomes without damaging them." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Erode district (known as 'Turmeric City'), Salem, Coimbatore - largest producer in India." },
            { icon: "fas fa-map-marker-alt", title: "Andhra Pradesh", description: "Krishna, Guntur, West Godavari districts - major cultivation areas." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Mysore, Hassan, Shimoga districts - high-quality turmeric cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Odisha", description: "Kandhamal, Rayagada, Koraput districts - known for medicinal grade turmeric." },
            { icon: "fas fa-map-marker-alt", title: "West Bengal", description: "Midnapore, Bankura districts - traditional cultivation areas." },
            { icon: "fas fa-mountain", title: "Western Ghats", description: "Naturally found in forest areas of Maharashtra, Karnataka, and Kerala." }
        ]
    },
    cinnamon: {
        name: "Cinnamon (Dalchini)",
        scientificName: "Cinnamomum verum",
        sketchfab: "",
        model: "models/Cinnamon.glb",
        description: "Used in Ayurveda and Unani systems for diabetes management and digestive health, this aromatic bark is a key AYUSH medicinal plant.",
        mapLocations: [
            { name: "Wayanad, Kerala", coords: [11.6854, 76.1320], type: "commercial", description: "Best quality cinnamon in Western Ghats" },
            { name: "Idukki, Kerala", coords: [9.8814, 76.9721], type: "commercial", description: "Hill station plantations" },
            { name: "Coorg, Karnataka", coords: [12.4244, 75.7387], type: "commercial", description: "Premium spice cultivation region" },
            { name: "Chikmagalur, Karnataka", coords: [13.3161, 75.7720], type: "commercial", description: "High altitude cultivation" },
            { name: "Nilgiri Hills, Tamil Nadu", coords: [11.4916, 76.7337], type: "commercial", description: "Hill station spice gardens" },
            { name: "East Khasi Hills, Meghalaya", coords: [25.4670, 91.8983], type: "traditional", description: "Suitable climate cultivation" },
            { name: "Western Ghats Forest", coords: [11.0000, 76.0000], type: "wild", description: "Natural evergreen forest habitat" }
        ],
        diseases: [
            { name: "Diabetes", description: "Helps regulate blood sugar levels and improve insulin sensitivity." },
            { name: "Heart Disease", description: "Reduces cholesterol levels and supports heart health." },
            { name: "Digestive Issues", description: "Improves digestion and reduces stomach discomfort." },
            { name: "Common Cold", description: "Warming properties help treat cold and flu symptoms." },
            { name: "High Blood Pressure", description: "May help reduce blood pressure naturally." },
            { name: "Fungal Infections", description: "Antifungal properties help treat various infections." }
        ],
        uses: [
            { icon: "fas fa-cookie-bite", title: "Culinary", description: "Popular spice in baking, desserts, and beverages." },
            { icon: "fas fa-capsules", title: "Medicinal", description: "Used in traditional medicine for various health benefits." },
            { icon: "fas fa-spray-can", title: "Aromatherapy", description: "Essential oil used for its warming and stimulating properties." }
        ],
        cultivation: [
            { icon: "fas fa-thermometer-three-quarters", title: "Climate", description: "Thrives in tropical, humid climates with consistent rainfall." },
            { icon: "fas fa-leaf", title: "Soil", description: "Prefers well-drained, sandy loam soil rich in organic matter." },
            { icon: "fas fa-tree", title: "Growth", description: "Evergreen tree that can grow up to 10-15 meters tall." },
            { icon: "fas fa-scissors", title: "Pruning", description: "Regular pruning encourages bark formation." }
        ],
        harvesting: [
            { icon: "fas fa-calendar", title: "Timing", description: "Bark is harvested during rainy season when sap flow is high." },
            { icon: "fas fa-cut", title: "Process", description: "Inner bark is peeled and naturally curls into quills when dried." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Kerala", description: "Wayanad, Idukki, Kannur districts - Western Ghats region, best quality cinnamon." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Coorg (Kodagu), Chikmagalur, Hassan - hill station plantations." },
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Nilgiri hills, Yercaud, Kodaikanal - high altitude cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Meghalaya", description: "East Khasi Hills, West Garo Hills - suitable climate for cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Assam", description: "Cachar, North Cachar Hills - limited but growing cultivation." },
            { icon: "fas fa-mountain", title: "Natural Habitat", description: "Wild cinnamon found in evergreen forests of Western and Eastern Ghats." }
        ]
    },
    cardamom: {
        name: "Cardamom (Elaichi)",
        scientificName: "Elettaria cardamomum",
        sketchfab: "",
        model: "models/Cardamom.glb",
        description: "The 'Queen of Spices' in Ayurveda and Siddha medicine, valued for digestive health and respiratory wellness in AYUSH treatments.",
        mapLocations: [
            { name: "Idukki, Kerala", coords: [9.8814, 76.9721], type: "commercial", description: "Cardamom Hills - largest producer" },
            { name: "Wayanad, Kerala", coords: [11.6854, 76.1320], type: "commercial", description: "Premium small cardamom cultivation" },
            { name: "Dindigul, Tamil Nadu", coords: [10.3624, 77.9814], type: "commercial", description: "Western Ghats cardamom region" },
            { name: "Theni, Tamil Nadu", coords: [10.0104, 77.4977], type: "commercial", description: "Hill station cultivation" },
            { name: "Coorg, Karnataka", coords: [12.4244, 75.7387], type: "commercial", description: "High-quality small cardamom" },
            { name: "Gangtok, Sikkim", coords: [27.3389, 88.6065], type: "traditional", description: "Large cardamom at high altitude" },
            { name: "Western Ghats Range", coords: [10.5000, 77.0000], type: "wild", description: "Natural ecosystem 600-1500m elevation" }
        ],
        diseases: [
            { name: "Digestive Problems", description: "Stimulates digestive enzymes and treats stomach disorders." },
            { name: "Bad Breath", description: "Natural breath freshener with antimicrobial properties." },
            { name: "Respiratory Issues", description: "Helps treat asthma, bronchitis, and other breathing problems." },
            { name: "Nausea", description: "Effective remedy for nausea and morning sickness." },
            { name: "Urinary Disorders", description: "Diuretic properties help treat kidney and bladder issues." },
            { name: "Depression", description: "Aromatic compounds may help improve mood and reduce stress." }
        ],
        uses: [
            { icon: "fas fa-coffee", title: "Beverages", description: "Essential ingredient in chai, coffee, and flavored drinks." },
            { icon: "fas fa-birthday-cake", title: "Desserts", description: "Popular flavoring agent in sweets and baked goods." },
            { icon: "fas fa-prescription", title: "Medicine", description: "Used in Ayurvedic formulations for digestive health." }
        ],
        cultivation: [
            { icon: "fas fa-cloud-rain", title: "Climate", description: "Requires cool, moist climate with high humidity." },
            { icon: "fas fa-mountain", title: "Altitude", description: "Grows best at 600-1500 meters above sea level." },
            { icon: "fas fa-tree", title: "Shade", description: "Cultivated under forest canopy or artificial shade." },
            { icon: "fas fa-thermometer-quarter", title: "Temperature", description: "Optimal temperature range is 10-35°C." }
        ],
        harvesting: [
            { icon: "fas fa-hand-holding", title: "Hand Picking", description: "Pods are carefully hand-picked when three-fourths ripe." },
            { icon: "fas fa-sun", title: "Drying", description: "Pods are dried in special curing chambers or sun-dried." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Kerala", description: "Idukki district (Cardamom Hills), Wayanad, Palakkad - largest producer in India." },
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Dindigul, Theni, Coimbatore districts - Western Ghats region." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Coorg (Kodagu), Chikmagalur, Hassan - high-quality small cardamom." },
            { icon: "fas fa-map-marker-alt", title: "Sikkim", description: "Large cardamom cultivation in higher altitudes - different variety." },
            { icon: "fas fa-map-marker-alt", title: "Arunachal Pradesh", description: "Large cardamom in Tawang, West Kameng districts." },
            { icon: "fas fa-mountain", title: "Cardamom Hills", description: "Specialized ecosystem in Western Ghats at 600-1500m elevation." }
        ]
    },
    clove: {
        name: "Clove (Laung)",
        scientificName: "Syzygium aromaticum",
        sketchfab: "",
        model: "models/clove.glb",
        description: "Extensively used in Ayurveda, Unani, and Siddha systems for dental care, pain relief, and respiratory health in traditional AYUSH formulations.",
        mapLocations: [
            { name: "Kottayam, Kerala", coords: [9.5916, 76.5222], type: "commercial", description: "Ideal tropical climate for clove trees" },
            { name: "Ernakulam, Kerala", coords: [9.9312, 76.2673], type: "commercial", description: "Coastal cultivation region" },
            { name: "Dakshina Kannada, Karnataka", coords: [12.8438, 75.2479], type: "commercial", description: "Coastal and hill regions" },
            { name: "Udupi, Karnataka", coords: [13.3409, 74.7421], type: "commercial", description: "Traditional spice cultivation" },
            { name: "Panaji, Goa", coords: [15.4909, 73.8278], type: "traditional", description: "Portuguese era spice heritage" },
            { name: "Ratnagiri, Maharashtra", coords: [16.9902, 73.3120], type: "traditional", description: "Konkan region cultivation" },
            { name: "Western Coast Belt", coords: [12.0000, 75.0000], type: "wild", description: "Humid coastal areas and lower Ghat slopes" }
        ],
        diseases: [
            { name: "Dental Problems", description: "Powerful antiseptic properties treat toothache and gum diseases." },
            { name: "Respiratory Issues", description: "Helps treat cough, cold, asthma, and bronchitis." },
            { name: "Digestive Disorders", description: "Stimulates digestive enzymes and reduces bloating." },
            { name: "Headache", description: "Natural pain reliever for headaches and migraines." },
            { name: "Skin Infections", description: "Antimicrobial properties help treat skin conditions." },
            { name: "Nausea and Vomiting", description: "Effective remedy for motion sickness and morning sickness." }
        ],
        uses: [
            { icon: "fas fa-tooth", title: "Dental Care", description: "Used in toothpastes, mouthwashes, and dental treatments." },
            { icon: "fas fa-utensils", title: "Culinary", description: "Essential spice in Indian, Indonesian, and Middle Eastern cuisine." },
            { icon: "fas fa-spray-can", title: "Perfumery", description: "Essential oil used in perfumes and cosmetics." }
        ],
        cultivation: [
            { icon: "fas fa-thermometer-full", title: "Climate", description: "Requires hot, humid tropical climate year-round." },
            { icon: "fas fa-tint", title: "Rainfall", description: "Needs heavy rainfall (1000-2000mm annually)." },
            { icon: "fas fa-seedling", title: "Soil", description: "Grows best in rich, well-drained, volcanic soil." },
            { icon: "fas fa-clock", title: "Maturity", description: "Trees start producing after 6-8 years." }
        ],
        harvesting: [
            { icon: "fas fa-calendar-check", title: "Timing", description: "Buds harvested when pink and before flowering." },
            { icon: "fas fa-hand-paper", title: "Method", description: "Carefully hand-picked to avoid damaging the buds." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Kerala", description: "Kottayam, Ernakulam, Thrissur districts - ideal tropical climate for clove trees." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Dakshina Kannada, Udupi, Uttara Kannada - coastal and hill regions." },
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Kanyakumari, Tirunelveli, Nilgiri hills - suitable humid conditions." },
            { icon: "fas fa-map-marker-alt", title: "Goa", description: "Throughout the state - traditional spice cultivation since Portuguese era." },
            { icon: "fas fa-map-marker-alt", title: "Maharashtra", description: "Konkan region, Ratnagiri, Sindhudurg - coastal belt cultivation." },
            { icon: "fas fa-mountain", title: "Western Coast", description: "Naturally thrives in humid coastal areas and lower Western Ghat slopes." }
        ]
    },
    bhramhi: {
        name: "Brahmi",
        scientificName: "Bacopa monnieri",
        model: "models/Brahmi_plant_1123182626_texture.glb",
        description: "A classical Ayurvedic herb used for cognitive support, memory enhancement, and neuroprotective benefits. Enhances brain function and memory.",
        mapLocations: [
            { name: "Haridwar, Uttarakhand", coords: [29.9457, 78.1642], type: "wild", description: "Grows naturally along Ganges riverbanks" },
            { name: "Ujjain, MP", coords: [23.1765, 75.7885], type: "wild", description: "Found near Shipra river" }
        ],
        diseases: [
            { name: "Memory Loss", description: "Enhances cognitive function and improves memory retention." },
            { name: "Anxiety and Stress", description: "Calms the nervous system and reduces anxiety." },
            { name: "ADHD", description: "Improves focus and attention span in children and adults." },
            { name: "Epilepsy", description: "Traditional use for managing seizures." }
        ],
        uses: [
            { icon: "fas fa-brain", title: "Cognitive Enhancement", description: "Improves memory, learning, and concentration." },
            { icon: "fas fa-spa", title: "Stress Relief", description: "Natural adaptogen for mental calmness." },
            { icon: "fas fa-pills", title: "Nootropic", description: "Used in brain-boosting supplements." }
        ],
        cultivation: [
            { icon: "fas fa-tint", title: "Water", description: "Semi-aquatic plant, requires consistent moisture." },
            { icon: "fas fa-sun", title: "Light", description: "Grows well in partial shade to full sun." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Whole Plant", description: "Entire plant used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Wetlands India", description: "Found in marshy areas, riverbanks, and wetlands across India." }
        ]
    },
    giloy: {
        name: "Giloy (Guduchi)",
        scientificName: "Tinospora cordifolia",
        model: "models/giloy_plant_1123182643_texture.glb",
        description: "Known as 'Amrita' or nectar of immortality in Ayurveda. Powerful immune booster, effective in fever management, and enhances body's defense mechanism.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Grows wild in forests across India" }
        ],
        diseases: [
            { name: "Fever", description: "Effective antipyretic for chronic and recurring fevers." },
            { name: "Low Immunity", description: "Strengthens immune system significantly." },
            { name: "Diabetes", description: "Helps regulate blood sugar levels." },
            { name: "Dengue", description: "Boosts platelet count and aids recovery." }
        ],
        uses: [
            { icon: "fas fa-shield-alt", title: "Immunity Booster", description: "Primary use for enhancing immune response." },
            { icon: "fas fa-temperature-low", title: "Fever Management", description: "Reduces chronic fevers effectively." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Climbing Vine", description: "Grows as a climber on trees and structures." }
        ],
        harvesting: [
            { icon: "fas fa-cut", title: "Stem", description: "Stem is the primary medicinal part." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Found in tropical regions throughout India, especially forests." }
        ]
    },
    amla: {
        name: "Amla (Indian Gooseberry)",
        scientificName: "Phyllanthus emblica",
        model: "models/Amla_plant_1123182608_texture.glb",
        description: "Rich in Vitamin C and antioxidants, Amla is a cornerstone of Ayurvedic medicine. Supports immunity, promotes hair growth, and rejuvenates the body.",
        mapLocations: [
            { name: "Pratapgarh, UP", coords: [25.8948, 81.9425], type: "commercial", description: "Major amla production hub" }
        ],
        diseases: [
            { name: "Hair Loss", description: "Promotes hair growth and prevents premature graying." },
            { name: "Diabetes", description: "Regulates blood sugar levels naturally." },
            { name: "Digestive Issues", description: "Improves digestion and relieves constipation." },
            { name: "Eye Problems", description: "Enhances vision and eye health." }
        ],
        uses: [
            { icon: "fas fa-apple-alt", title: "Nutritional Supplement", description: "Rich source of Vitamin C." },
            { icon: "fas fa-prescription-bottle", title: "Chyawanprash Ingredient", description: "Key component of this Ayurvedic tonic." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Deciduous Tree", description: "Grows as a medium-sized tree." }
        ],
        harvesting: [
            { icon: "fas fa-calendar", title: "Season", description: "Fruits harvested in winter months." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "UP, MP, Rajasthan", description: "Major cultivation areas throughout northern and central India." }
        ]
    },
    shatavari: {
        name: "Shatavari",
        scientificName: "Asparagus racemosus",
        model: "models/shatavari_v2_plant_1123185549_texture.glb",
        description: "A powerful adaptogen and rejuvenating herb in Ayurveda. Supports women's health, hormonal balance, and reproductive wellness across all life stages.",
        mapLocations: [
            { name: "Rajasthan", coords: [27.0238, 74.2179], type: "wild", description: "Found in arid and semi-arid regions" }
        ],
        diseases: [
            { name: "Hormonal Imbalance", description: "Regulates female hormones naturally." },
            { name: "Infertility", description: "Enhances reproductive health in women." },
            { name: "Menopause Symptoms", description: "Alleviates hot flashes and mood swings." },
            { name: "Digestive Issues", description: "Soothes gastric ulcers and hyperacidity." }
        ],
        uses: [
            { icon: "fas fa-female", title: "Women's Health", description: "Primary tonic for female reproductive system." },
            { icon: "fas fa-balance-scale", title: "Hormonal Balance", description: "Natural hormone regulator." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Root Crop", description: "Tuberous roots are harvested after 18-24 months." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Roots are the medicinal part." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Rajasthan, Gujarat, MP", description: "Grows in dry regions of northwestern India." }
        ]
    },
    neem: {
        name: "Neem",
        scientificName: "Azadirachta indica",
        model: "models/Neem_plant_1123182656_texture.glb",
        description: "Nature's pharmacy with antibacterial, antifungal, and antiviral properties. Used extensively in Ayurveda for skin health, blood purification, and immunity.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Grows abundantly across India" }
        ],
        diseases: [
            { name: "Skin Diseases", description: "Treats acne, eczema, psoriasis, and fungal infections." },
            { name: "Diabetes", description: "Helps manage blood sugar levels." },
            { name: "Dental Problems", description: "Traditional toothbrush (datun) prevents cavities." },
            { name: "Blood Purification", description: "Detoxifies blood and improves skin." }
        ],
        uses: [
            { icon: "fas fa-leaf", title: "Natural Pesticide", description: "Used in organic farming." },
            { icon: "fas fa-soap", title: "Skincare Products", description: "Common ingredient in soaps and cosmetics." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Hardy Tree", description: "Grows in diverse climatic conditions." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves and Seeds", description: "All parts have medicinal value." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Grown extensively in all states, especially tropical regions." }
        ]
    },
    moringa: {
        name: "Moringa (Drumstick Tree)",
        scientificName: "Moringa oleifera",
        model: "models/Moringa_plant_1123182713_texture.glb",
        description: "Nutrient powerhouse with 90+ nutrients. Used in Ayurveda for malnutrition, diabetes management, and overall wellness. Every part of the tree is beneficial.",
        mapLocations: [
            { name: "Tamil Nadu, Andhra Pradesh", coords: [11.1271, 78.6569], type: "commercial", description: "Major cultivation areas" }
        ],
        diseases: [
            { name: "Malnutrition", description: "Rich source of vitamins, minerals, and proteins." },
            { name: "Diabetes", description: "Helps lower blood sugar levels." },
            { name: "High Blood Pressure", description: "Natural antihypertensive properties." },
            { name: "Anemia", description: "High iron content boosts hemoglobin." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Nutritional Supplement", description: "Leaf powder used as superfood." },
            { icon: "fas fa-utensils", title: "Culinary", description: "Pods used as vegetable in Indian cooking." }
        ],
        cultivation: [
            { icon: "fas fa-tint-slash", title: "Drought Resistant", description: "Grows in poor soil with minimal water." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves and Pods", description: "Harvested year-round." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Southern India", description: "Widely cultivated in Tamil Nadu, Andhra Pradesh, Karnataka." }
        ]
    },
    stevia: {
        name: "Stevia",
        scientificName: "Stevia rebaudiana",
        model: "models/Stevia_plant_1123182743_texture.glb",
        description: "Natural zero-calorie sweetener, diabetic-friendly alternative to sugar. Used in AYUSH for blood sugar management and as a healthy sweetening agent.",
        mapLocations: [
            { name: "Karnataka, Tamil Nadu", coords: [12.9716, 77.5946], type: "commercial", description: "Emerging cultivation in southern states" }
        ],
        diseases: [
            { name: "Diabetes", description: "Natural sugar substitute with zero glycemic index." },
            { name: "Obesity", description: "Helps in weight management with zero calories." }
        ],
        uses: [
            { icon: "fas fa-candy-cane", title: "Natural Sweetener", description: "300 times sweeter than sugar." },
            { icon: "fas fa-prescription-bottle", title: "Diabetic Products", description: "Used in sugar-free formulations." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Perennial Herb", description: "Grows as a small shrub." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves contain sweet compounds (steviol glycosides)." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Cultivated in Karnataka, Tamil Nadu, Andhra Pradesh." }
        ]
    },
    kalmegh: {
        name: "Kalmegh (Andrographis)",
        scientificName: "Andrographis paniculata",
        model: "models/kalmegh_1123182727_texture.glb",
        description: "Known as 'King of Bitters' in Ayurveda. Powerful immune modulator, effective against infections, fever, and respiratory ailments. Liver protective properties.",
        mapLocations: [
            { name: "Tamil Nadu, Kerala", coords: [10.8505, 76.2711], type: "wild", description: "Grows wild in southern plains" }
        ],
        diseases: [
            { name: "Fever and Infections", description: "Potent antimicrobial and antipyretic." },
            { name: "Liver Diseases", description: "Hepatoprotective properties." },
            { name: "Respiratory Infections", description: "Effective for colds, flu, and sinusitis." },
            { name: "Digestive Issues", description: "Stimulates bile production and digestion." }
        ],
        uses: [
            { icon: "fas fa-prescription-bottle", title: "Immune Booster", description: "Widely used in cold and flu remedies." },
            { icon: "fas fa-shield-virus", title: "Antiviral", description: "Natural antiviral properties." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Annual Herb", description: "Grows easily in tropical climates." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Whole Plant", description: "Entire aerial part used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South and Central India", description: "Found wild and cultivated in plains and foothills." }
        ]
    },
    haritaki: {
        name: "Haritaki",
        scientificName: "Terminalia chebula",
        model: "models/haritki_plant_1123182756_texture.glb",
        description: "One of the three fruits in Triphala. Revered in Ayurveda for digestive health, detoxification, and rejuvenation. Balances all three doshas.",
        mapLocations: [
            { name: "Uttarakhand, MP", coords: [28.7041, 77.1025], type: "wild", description: "Forest areas of central and northern India" }
        ],
        diseases: [
            { name: "Constipation", description: "Natural laxative and digestive tonic." },
            { name: "Chronic Cough", description: "Expectorant properties for respiratory health." },
            { name: "Eye Disorders", description: "Improves vision and eye health." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Triphala Component", description: "Key ingredient in Triphala formulation." },
            { icon: "fas fa-prescription-bottle", title: "Rasayana", description: "Rejuvenating tonic in Ayurveda." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Large Tree", description: "Deciduous tree found in forests." }
        ],
        harvesting: [
            { icon: "fas fa-apple-alt", title: "Fruit", description: "Dried fruits used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Central & North India", description: "Forest regions of Uttarakhand, MP, Maharashtra." }
        ]
    },
    bibhitaki: {
        name: "Bibhitaki (Bahera)",
        scientificName: "Terminalia bellirica",
        model: "models/bibhitaki_plant_1123182807_texture.glb",
        description: "Second fruit of Triphala. Supports respiratory health, removes toxins, and promotes healthy metabolism. Excellent for kapha dosha balance.",
        mapLocations: [
            { name: "Central India Forests", coords: [23.2599, 77.4126], type: "wild", description: "Forest areas" }
        ],
        diseases: [
            { name: "Respiratory Disorders", description: "Effective for asthma and bronchitis." },
            { name: "Digestive Issues", description: "Improves metabolism and digestion." },
            { name: "Hair Problems", description: "Promotes hair health and prevents graying." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Triphala Component", description: "One of three fruits in Triphala." },
            { icon: "fas fa-prescription-bottle", title: "Kapha Balancer", description: "Balances kapha dosha." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Large Tree", description: "Tall deciduous tree." }
        ],
        harvesting: [
            { icon: "fas fa-apple-alt", title: "Fruit", description: "Dried fruits collected from trees." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Central India", description: "Forests of MP, Maharashtra, Chhattisgarh." }
        ]
    },
    arjuna: {
        name: "Arjuna",
        scientificName: "Terminalia arjuna",
        model: "models/arjun_plant_1123184139_texture.glb",
        description: "Cardiac tonic in Ayurveda. Strengthens heart muscles, regulates blood pressure, and supports cardiovascular health. Backed by modern scientific research.",
        mapLocations: [
            { name: "Riverbanks India", coords: [20.5937, 78.9629], type: "wild", description: "Grows along rivers throughout India" }
        ],
        diseases: [
            { name: "Heart Diseases", description: "Strengthens heart muscles and improves cardiac function." },
            { name: "High Blood Pressure", description: "Natural antihypertensive." },
            { name: "High Cholesterol", description: "Reduces LDL and improves lipid profile." }
        ],
        uses: [
            { icon: "fas fa-heartbeat", title: "Cardiac Tonic", description: "Primary use for heart health." },
            { icon: "fas fa-prescription-bottle", title: "BP Management", description: "Regulates blood pressure." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Large Tree", description: "Grows near water bodies." }
        ],
        harvesting: [
            { icon: "fas fa-tree", title: "Bark", description: "Bark is the primary medicinal part." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Found along riverbanks and water bodies throughout India." }
        ]
    },
    punarnava: {
        name: "Punarnava",
        scientificName: "Boerhavia diffusa",
        model: "models/punarnava_plant_1123184155_texture.glb",
        description: "Meaning 'that which renews' in Sanskrit. Powerful diuretic and rejuvenator. Supports kidney function, reduces water retention, and detoxifies the body.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Common weed throughout India" }
        ],
        diseases: [
            { name: "Kidney Disorders", description: "Supports kidney function and reduces stones." },
            { name: "Edema", description: "Natural diuretic reduces water retention." },
            { name: "Liver Disorders", description: "Hepatoprotective properties." }
        ],
        uses: [
            { icon: "fas fa-prescription-bottle", title: "Kidney Tonic", description: "Primary use for urinary health." },
            { icon: "fas fa-tint", title: "Diuretic", description: "Promotes urination and detoxification." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Herbaceous Plant", description: "Grows as a creeping herb." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Whole Plant", description: "Roots and leaves both used." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Common throughout India, especially in wastelands." }
        ]
    },
    gokshura: {
        name: "Gokshura",
        scientificName: "Tribulus terrestris",
        model: "models/gokshura_plant_1123184208_texture.glb",
        description: "Renowned for urinary tract health and vitality. Supports kidney function, reproductive wellness, and athletic performance. Balances vata and pitta doshas.",
        mapLocations: [
            { name: "Dry regions India", coords: [23.0225, 72.5714], type: "wild", description: "Arid and semi-arid areas" }
        ],
        diseases: [
            { name: "Urinary Tract Issues", description: "Treats urinary stones and infections." },
            { name: "Reproductive Health", description: "Enhances fertility and libido." },
            { name: "Muscle Building", description: "Supports athletic performance." }
        ],
        uses: [
            { icon: "fas fa-dumbbell", title: "Sports Supplement", description: "Used by athletes for strength." },
            { icon: "fas fa-prescription-bottle", title: "Urinary Tonic", description: "Supports kidney and urinary health." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Annual Herb", description: "Grows in dry conditions." }
        ],
        harvesting: [
            { icon: "fas fa-apple-alt", title: "Fruit", description: "Spiny fruits are used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Gujarat, Rajasthan, MP", description: "Arid regions of western and central India." }
        ]
    },
    shankhpushpi: {
        name: "Shankhpushpi",
        scientificName: "Convolvulus pluricaulis",
        model: "models/shankhpushpi_plant_1123184218_texture.glb",
        description: "Brain tonic in Ayurveda. Enhances memory, concentration, and cognitive function. Calms the mind, reduces stress, and improves mental clarity.",
        mapLocations: [
            { name: "Northern India", coords: [28.7041, 77.1025], type: "wild", description: "Plains of northern India" }
        ],
        diseases: [
            { name: "Memory Loss", description: "Enhances memory and cognitive function." },
            { name: "Insomnia", description: "Calms the mind for better sleep." },
            { name: "Mental Fatigue", description: "Reduces stress and anxiety." }
        ],
        uses: [
            { icon: "fas fa-brain", title: "Brain Tonic", description: "Improves mental performance." },
            { icon: "fas fa-spa", title: "Stress Relief", description: "Calming nervine tonic." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Herbaceous Creeper", description: "Grows as a spreading herb." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Whole Plant", description: "Entire plant used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "North India", description: "Plains of Punjab, Haryana, UP, Bihar." }
        ]
    },
    pippali: {
        name: "Pippali (Long Pepper)",
        scientificName: "Piper longum",
        model: "models/pipalli_plant_1123184229_texture.glb",
        description: "Part of Trikatu formulation. Enhances digestion, respiratory health, and bioavailability of other herbs. Kindles digestive fire (Agni) in Ayurveda.",
        mapLocations: [
            { name: "Kerala, Tamil Nadu", coords: [10.8505, 76.2711], type: "commercial", description: "Southern moist forests" }
        ],
        diseases: [
            { name: "Respiratory Issues", description: "Effective for asthma, bronchitis, cough." },
            { name: "Digestive Disorders", description: "Stimulates digestive fire." },
            { name: "Joint Pain", description: "Anti-inflammatory for arthritis." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Trikatu Component", description: "One of three peppers in Trikatu." },
            { icon: "fas fa-fire", title: "Bio-enhancer", description: "Increases absorption of other herbs." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Climbing Vine", description: "Grows as a perennial climber." }
        ],
        harvesting: [
            { icon: "fas fa-pepper-hot", title: "Fruit Spikes", description: "Unripe fruit spikes harvested and dried." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Moist forests of Kerala, Tamil Nadu, Karnataka." }
        ]
    },
    mulethi: {
        name: "Mulethi (Licorice)",
        scientificName: "Glycyrrhiza glabra",
        model: "models/mulethi_v2_1123190304_texture.glb",
        description: "Natural demulcent and expectorant. Soothes respiratory tract, supports digestive health, and harmonizes herbal formulations in Ayurveda and Unani systems.",
        mapLocations: [
            { name: "Kashmir, Punjab", coords: [34.0837, 74.7973], type: "commercial", description: "Northern temperate regions" }
        ],
        diseases: [
            { name: "Cough and Cold", description: "Soothes throat and respiratory tract." },
            { name: "Gastric Ulcers", description: "Protects stomach lining." },
            { name: "Skin Disorders", description: "Anti-inflammatory for skin." }
        ],
        uses: [
            { icon: "fas fa-candy-cane", title: "Natural Sweetener", description: "50 times sweeter than sugar." },
            { icon: "fas fa-mortar-pestle", title: "Ayurvedic Formulations", description: "Harmonizes herbal mixtures." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Perennial Herb", description: "Grows in temperate climates." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Roots and rhizomes harvested after 3-4 years." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "North India", description: "Kashmir, Punjab, Haryana - temperate regions." }
        ]
    },
    kutki: {
        name: "Kutki",
        scientificName: "Picrorhiza kurroa",
        model: "models/kutki_1123184249_texture.glb",
        description: "Himalayan herb for liver health. Powerful hepatoprotective and detoxifying properties. Supports bile production and overall liver function in AYUSH medicine.",
        mapLocations: [
            { name: "Himachal Pradesh", coords: [31.1048, 77.1734], type: "wild", description: "High altitude Himalayan herb" }
        ],
        diseases: [
            { name: "Liver Disorders", description: "Powerful hepatoprotective herb." },
            { name: "Jaundice", description: "Traditional remedy for jaundice." },
            { name: "Fever", description: "Antipyretic properties." }
        ],
        uses: [
            { icon: "fas fa-prescription-bottle", title: "Liver Tonic", description: "Primary use for liver protection." },
            { icon: "fas fa-mortar-pestle", title: "Detoxification", description: "Helps eliminate toxins." }
        ],
        cultivation: [
            { icon: "fas fa-mountain", title: "High Altitude", description: "Grows at 3000-5000m elevation." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Rhizome", description: "Underground rhizome is used." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Himalayas", description: "High altitude regions of Himachal Pradesh, Uttarakhand." }
        ]
    },
    aloevera: {
        name: "Aloe Vera",
        scientificName: "Aloe barbadensis miller",
        model: "models/Aloe_Serenity_1123185522_texture.glb",
        description: "Versatile healing plant in all AYUSH systems. Soothes skin, supports digestive health, boosts immunity, and provides cooling effects. Rich in vitamins and minerals.",
        mapLocations: [
            { name: "Rajasthan, Gujarat", coords: [27.0238, 74.2179], type: "commercial", description: "Arid regions, widespread cultivation" }
        ],
        diseases: [
            { name: "Skin Burns", description: "Soothes burns and wounds." },
            { name: "Digestive Issues", description: "Improves digestion and relieves constipation." },
            { name: "Diabetes", description: "Helps regulate blood sugar." }
        ],
        uses: [
            { icon: "fas fa-soap", title: "Skincare", description: "Used in cosmetics and lotions." },
            { icon: "fas fa-glass-whiskey", title: "Juice", description: "Consumed as health drink." }
        ],
        cultivation: [
            { icon: "fas fa-tint-slash", title: "Drought Tolerant", description: "Grows in poor soil with minimal water." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Gel from leaves used." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Grown everywhere, especially in arid regions." }
        ]
    },
    senna: {
        name: "Senna",
        scientificName: "Cassia angustifolia",
        model: "models/senna_plant_1123185535_texture.glb",
        description: "Natural laxative used in Ayurveda and Unani. Relieves constipation, supports bowel regularity, and aids in detoxification. Used in Triphala Churna formulations.",
        mapLocations: [
            { name: "Tamil Nadu, Gujarat", coords: [11.1271, 78.6569], type: "commercial", description: "Major cultivation areas" }
        ],
        diseases: [
            { name: "Constipation", description: "Powerful natural laxative." },
            { name: "Intestinal Worms", description: "Helps eliminate parasites." }
        ],
        uses: [
            { icon: "fas fa-prescription-bottle", title: "Laxative", description: "Primary use for constipation relief." },
            { icon: "fas fa-mortar-pestle", title: "Herbal Formulations", description: "Used in Ayurvedic preparations." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Shrub", description: "Grows as a small shrub." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves and Pods", description: "Both leaves and pods used." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Tamil Nadu, Gujarat - major production areas." }
        ]
    },
    ginger: {
        name: "Ginger (Adrak)",
        scientificName: "Zingiber officinale",
        model: "models/Ginger_plant_1123185605_texture.glb",
        description: "Universal medicine in AYUSH. Anti-inflammatory, digestive aid, nausea relief, and immune booster. Part of Trikatu and numerous Ayurvedic formulations.",
        mapLocations: [
            { name: "Kerala, Karnataka", coords: [10.8505, 76.2711], type: "commercial", description: "Major ginger producing states" }
        ],
        diseases: [
            { name: "Nausea", description: "Effective for motion sickness and morning sickness." },
            { name: "Digestive Issues", description: "Stimulates digestion." },
            { name: "Joint Pain", description: "Anti-inflammatory for arthritis." },
            { name: "Cold and Flu", description: "Immune boosting properties." }
        ],
        uses: [
            { icon: "fas fa-utensils", title: "Culinary Spice", description: "Essential in Indian cooking." },
            { icon: "fas fa-coffee", title: "Ginger Tea", description: "Popular herbal tea." }
        ],
        cultivation: [
            { icon: "fas fa-tint", title: "High Rainfall", description: "Requires heavy monsoon rains." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Rhizome", description: "Underground rhizome harvested after 8-10 months." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Kerala, Karnataka, Tamil Nadu - major producers." }
        ]
    },
    nirgundi: {
        name: "Nirgundi",
        scientificName: "Vitex negundo",
        model: "models/nirgundi_1123185620_texture.glb",
        description: "Anti-inflammatory herb in Ayurveda. Used for joint pain, arthritis, and respiratory ailments. Effective in pain management and wound healing.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Common shrub" }
        ],
        diseases: [
            { name: "Arthritis", description: "Anti-inflammatory for joint pain." },
            { name: "Wounds", description: "Promotes wound healing." },
            { name: "Respiratory Issues", description: "Helps with asthma and cough." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Pain Relief", description: "Used in pain relief oils." },
            { icon: "fas fa-leaf", title: "Wound Healing", description: "Leaves applied topically." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Hardy Shrub", description: "Grows easily in varied conditions." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves are primary medicinal part." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Found throughout India as a common shrub." }
        ]
    },
    lemongrass: {
        name: "Lemongrass",
        scientificName: "Cymbopogon citratus",
        model: "models/Lemongrass_plant_1123190204_texture.glb",
        description: "Aromatic herb with antimicrobial properties. Used in Ayurveda for digestion, fever management, and stress relief. Essential oil valued in aromatherapy.",
        mapLocations: [
            { name: "Kerala, Tamil Nadu", coords: [10.8505, 76.2711], type: "commercial", description: "Tropical cultivation" }
        ],
        diseases: [
            { name: "Digestive Issues", description: "Relieves bloating and indigestion." },
            { name: "Fever", description: "Natural antipyretic." },
            { name: "Anxiety", description: "Calming aromatherapy effects." }
        ],
        uses: [
            { icon: "fas fa-coffee", title: "Herbal Tea", description: "Popular refreshing tea." },
            { icon: "fas fa-spa", title: "Essential Oil", description: "Used in aromatherapy." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Perennial Grass", description: "Grows as clumping grass." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves harvested for oil and tea." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Kerala, Tamil Nadu, Karnataka." }
        ]
    },
    vetiver: {
        name: "Vetiver (Khus)",
        scientificName: "Chrysopogon zizanioides",
        model: "models/Vetiver_Roots_1123190326_texture.glb",
        description: "Cooling herb in Ayurveda. Used for its calming and grounding properties. Supports nervous system health, reduces stress, and provides cooling effects in summer.",
        mapLocations: [
            { name: "UP, Rajasthan", coords: [26.8467, 80.9462], type: "commercial", description: "Major vetiver producing areas" }
        ],
        diseases: [
            { name: "Heat Stress", description: "Natural cooling agent." },
            { name: "Anxiety", description: "Calming nervine properties." },
            { name: "Skin Irritation", description: "Soothes inflamed skin." }
        ],
        uses: [
            { icon: "fas fa-fan", title: "Cooling Mats", description: "Traditional summer cooling mats (khus ki tatty)." },
            { icon: "fas fa-spa", title: "Essential Oil", description: "Used in perfumery and aromatherapy." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Perennial Grass", description: "Deep-rooted grass." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Aromatic roots harvested." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "North India", description: "UP, Rajasthan - major production centers." }
        ]
    },
    geranium: {
        name: "Geranium",
        scientificName: "Pelargonium graveolens",
        model: "models/Geranium_v2_plant_1123193014_texture.glb",
        description: "Used in aromatherapy and Naturopathy. Balances hormones, supports skin health, and provides emotional balance. Essential oil valued for its therapeutic properties.",
        mapLocations: [
            { name: "Himachal Pradesh, Uttarakhand", coords: [31.1048, 77.1734], type: "commercial", description: "Hill stations" }
        ],
        diseases: [
            { name: "Hormonal Imbalance", description: "Balances female hormones." },
            { name: "Skin Issues", description: "Promotes healthy skin." },
            { name: "Anxiety", description: "Emotional balancing effects." }
        ],
        uses: [
            { icon: "fas fa-spa", title: "Aromatherapy", description: "Essential oil for emotional wellness." },
            { icon: "fas fa-soap", title: "Skincare", description: "Used in cosmetics." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Perennial Shrub", description: "Grows in temperate climates." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves distilled for essential oil." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Hill Regions", description: "Himachal Pradesh, Uttarakhand." }
        ]
    },
    vasaka: {
        name: "Vasaka (Malabar Nut)",
        scientificName: "Adhatoda vasica",
        model: "models/vasaka.glb",
        description: "Powerful respiratory herb in Ayurveda. Excellent bronchodilator and expectorant. Used for asthma, bronchitis, and respiratory congestion relief.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Common in lower Himalayan tracks" }
        ],
        diseases: [
            { name: "Asthma", description: "Bronchodilator properties." },
            { name: "Bronchitis", description: "Expectorant for respiratory tract." },
            { name: "Cough", description: "Relieves chronic cough." }
        ],
        uses: [
            { icon: "fas fa-lungs", title: "Respiratory Health", description: "Primary use for lung and bronchial health." },
            { icon: "fas fa-prescription-bottle", title: "Cough Syrups", description: "Common ingredient in herbal cough formulations." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Shrub", description: "Grows as evergreen shrub." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Found throughout India, especially lower Himalayas." }
        ]
    },
    curry: {
        name: "Curry Leaf (Murraya koenigii)",
        scientificName: "Murraya koenigii",
        model: "models/Curry_Leaf_Plant_1123182508_texture.glb",
        description: "Widely used in Indian cooking and traditional medicine; supports digestion and has antioxidant properties.",
        mapLocations: [
            { name: "South India", coords: [10.8505, 76.2711], type: "commercial", description: "Widely cultivated" }
        ],
        diseases: [
            { name: "Diabetes", description: "Helps regulate blood sugar." },
            { name: "Digestive Issues", description: "Improves digestion." },
            { name: "Hair Loss", description: "Promotes hair health." }
        ],
        uses: [
            { icon: "fas fa-utensils", title: "Culinary", description: "Essential in South Indian cuisine." },
            { icon: "fas fa-mortar-pestle", title: "Medicinal", description: "Used in traditional remedies." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Small Tree", description: "Grows as small aromatic tree." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Fresh leaves used." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Karnataka, Tamil Nadu, Kerala, Andhra Pradesh." }
        ]
    },
    pachauli: {
        name: "Pachauli (Patchouli)",
        scientificName: "Pogostemon cablin",
        model: "models/pachauli_plant_1123182553_texture.glb",
        description: "An aromatic plant used in perfumery and traditional remedies; prized for its essential oil.",
        mapLocations: [
            { name: "Tamil Nadu, Karnataka", coords: [11.1271, 78.6569], type: "commercial", description: "Essential oil production" }
        ],
        diseases: [
            { name: "Skin Issues", description: "Antimicrobial for skin health." },
            { name: "Anxiety", description: "Calming aromatherapy." }
        ],
        uses: [
            { icon: "fas fa-spa", title: "Perfumery", description: "Essential oil in perfumes and incense." },
            { icon: "fas fa-soap", title: "Skincare", description: "Used in cosmetics." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Herbaceous Plant", description: "Grows in tropical climates." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves distilled for oil." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Tamil Nadu, Karnataka." }
        ]
    },
    blackpepper: {
        name: "Black Pepper (Kali Mirch)",
        scientificName: "Piper nigrum",
        model: "models/placeholder.glb",
        description: "King of spices and part of Trikatu. Enhances bioavailability of nutrients, stimulates digestion, and has antimicrobial properties in AYUSH formulations.",
        mapLocations: [
            { name: "Kerala, Karnataka", coords: [10.8505, 76.2711], type: "commercial", description: "Major pepper producing states" }
        ],
        diseases: [
            { name: "Digestive Issues", description: "Stimulates digestive enzymes." },
            { name: "Respiratory Problems", description: "Expectorant properties." },
            { name: "Joint Pain", description: "Anti-inflammatory." }
        ],
        uses: [
            { icon: "fas fa-utensils", title: "Spice", description: "Universal culinary spice." },
            { icon: "fas fa-mortar-pestle", title: "Trikatu", description: "Part of Trikatu formulation." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Climbing Vine", description: "Grows as a perennial vine." }
        ],
        harvesting: [
            { icon: "fas fa-pepper-hot", title: "Berries", description: "Berries harvested and dried." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Kerala, Karnataka - major production." }
        ]
    },
    manjistha: {
        name: "Manjistha",
        scientificName: "Rubia cordifolia",
        model: "models/placeholder.glb",
        description: "Blood purifier in Ayurveda. Supports healthy skin, detoxification, and lymphatic drainage. Used for skin conditions and complexion improvement.",
        mapLocations: [
            { name: "Himalayas", coords: [28.7041, 77.1025], type: "wild", description: "Himalayan regions" }
        ],
        diseases: [
            { name: "Skin Disorders", description: "Purifies blood for clear skin." },
            { name: "Acne", description: "Treats acne and blemishes." },
            { name: "Pigmentation", description: "Improves complexion." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Blood Purifier", description: "Detoxifies blood." },
            { icon: "fas fa-spa", title: "Skincare", description: "Used in skin formulations." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Climbing Herb", description: "Grows as a climber." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Roots used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Himalayan Region", description: "Found in temperate Himalayan areas." }
        ]
    },
    nagarmotha: {
        name: "Nagarmotha",
        scientificName: "Cyperus rotundus",
        model: "models/placeholder.glb",
        description: "Digestive tonic in Ayurveda and Unani. Relieves indigestion, flatulence, and menstrual discomfort. Balances kapha and pitta doshas effectively.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Common weed" }
        ],
        diseases: [
            { name: "Digestive Issues", description: "Relieves indigestion and flatulence." },
            { name: "Menstrual Problems", description: "Regulates menstruation." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Digestive Aid", description: "Used in digestive formulations." },
            { icon: "fas fa-spa", title: "Aromatherapy", description: "Essential oil for emotional balance." }
        ],
        cultivation: [
            { icon: "fas fa-seedling", title: "Perennial Sedge", description: "Grows as a grass-like plant." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Tubers", description: "Underground tubers used." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Common throughout India." }
        ]
    },
    vidanga: {
        name: "Vidanga",
        scientificName: "Embelia ribes",
        model: "models/placeholder.glb",
        description: "Anti-parasitic herb in Ayurveda. Used for intestinal worms, digestive disorders, and obesity management. Kindles digestive fire and supports metabolism.",
        mapLocations: [
            { name: "Western Ghats", coords: [15.2993, 74.1240], type: "wild", description: "Forest regions" }
        ],
        diseases: [
            { name: "Intestinal Worms", description: "Powerful anti-parasitic." },
            { name: "Obesity", description: "Supports weight management." },
            { name: "Digestive Issues", description: "Kindles digestive fire." }
        ],
        uses: [
            { icon: "fas fa-prescription-bottle", title: "De-worming", description: "Traditional deworming remedy." },
            { icon: "fas fa-mortar-pestle", title: "Weight Management", description: "Used in obesity treatment." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Climbing Shrub", description: "Grows in forests." }
        ],
        harvesting: [
            { icon: "fas fa-apple-alt", title: "Fruits", description: "Berries used medicinally." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Western Ghats", description: "Forest regions of Maharashtra, Karnataka, Kerala." }
        ]
    },
    bel: {
        name: "Bel (Aegle marmelos)",
        scientificName: "Aegle marmelos",
        model: "models/bel_plant_1123193040_texture.glb",
        description: "Sacred tree with medicinal fruit. Excellent for digestive disorders, diarrhea, and dysentery. All parts used in Ayurveda for various ailments.",
        mapLocations: [
            { name: "Throughout India", coords: [20.5937, 78.9629], type: "wild", description: "Sacred groves and temples" }
        ],
        diseases: [
            { name: "Diarrhea", description: "Effective astringent for diarrhea." },
            { name: "Dysentery", description: "Treats chronic dysentery." },
            { name: "Diabetes", description: "Helps manage blood sugar." }
        ],
        uses: [
            { icon: "fas fa-apple-alt", title: "Medicinal Fruit", description: "Fruit pulp used for digestive issues." },
            { icon: "fas fa-praying-hands", title: "Sacred Tree", description: "Leaves used in Hindu rituals." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Medium Tree", description: "Deciduous tree." }
        ],
        harvesting: [
            { icon: "fas fa-apple-alt", title: "Fruit", description: "Ripe fruits collected." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Pan India", description: "Found throughout India, especially near temples." }
        ]
    },
    sarpagandha: {
        name: "Sarpagandha (Rauvolfia serpentina)",
        scientificName: "Rauvolfia serpentina",
        model: "models/sarpagandha_plant_1123193024_texture.glb",
        description: "Renowned for blood pressure management. Calming effect on nervous system, treats hypertension and insomnia. Important in modern and traditional medicine.",
        mapLocations: [
            { name: "Kerala, Assam", coords: [10.8505, 76.2711], type: "wild", description: "Tropical forest undergrowth" }
        ],
        diseases: [
            { name: "Hypertension", description: "Natural antihypertensive." },
            { name: "Insomnia", description: "Sedative properties for sleep." },
            { name: "Anxiety", description: "Calms nervous system." }
        ],
        uses: [
            { icon: "fas fa-heartbeat", title: "BP Management", description: "Traditional use for blood pressure." },
            { icon: "fas fa-bed", title: "Sleep Aid", description: "Promotes restful sleep." }
        ],
        cultivation: [
            { icon: "fas fa-tree", title: "Small Shrub", description: "Grows in shaded forest areas." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Roots contain active alkaloids." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South & Northeast India", description: "Kerala, Karnataka, Assam - tropical forests." }
        ]
    }
};


























































// Get plant name from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const plantName = urlParams.get('plant') || 'tulsi';
const plantData = consolidatedPlantsData ? consolidatedPlantsData[plantName] : (plantsData ? plantsData[plantName] : undefined);

// Load plant data
function loadPlantData() {
    if (!plantData) {
        document.getElementById('plantName').textContent = 'Plant not found';
        document.getElementById('scientificName').textContent = 'Please check the plant name and try again';
        document.getElementById('plantDescription').textContent = 'This plant information is not available in our database.';
        return;
    }

    // Update basic info
    document.getElementById('plantName').textContent = plantData.name;
    document.getElementById('scientificName').textContent = plantData.scientificName;
    document.getElementById('plantDescription').textContent = plantData.description;

    // Render model area: prefer Sketchfab iframe if `sketchfab` provided, else fallback to local .glb via model-viewer
    const modelContainer = document.getElementById('plantModelContainer');
    if (modelContainer) {
        if (plantData.sketchfab && plantData.sketchfab.trim() !== '') {
            modelContainer.innerHTML = `
                <iframe
                    src="${plantData.sketchfab}"
                    title="${plantData.name} 3D model"
                    class="sketchfab-embed"
                    frameborder="0"
                    allow="autoplay; fullscreen; vr; accelerometer; gyroscope; xr-spatial-tracking"
                    allowfullscreen
                ></iframe>
            `;
        } else if (plantData.model && plantData.model.trim() !== '') {
            modelContainer.innerHTML = `
                <model-viewer id="plantModel" src="${plantData.model}" alt="${plantData.name}" auto-rotate camera-controls class="plant-model"></model-viewer>
            `;
        } else {
            modelContainer.innerHTML = `<div class="model-placeholder"><i class="fas fa-leaf"></i></div>`;
        }
    }

    // Load diseases
    const diseasesList = document.getElementById('diseasesList');
    diseasesList.innerHTML = plantData.diseases.map(disease => `
                <div class="disease-card">
                    <h4>${disease.name}</h4>
                    <p>${disease.description}</p>
                </div>
            `).join('');

    // Load uses
    const usesList = document.getElementById('usesList');
    usesList.innerHTML = plantData.uses.map(use => `
                <li>
                    <i class="${use.icon}"></i>
                    <div>
                        <strong>${use.title}:</strong>
                        ${use.description}
                    </div>
                </li>
            `).join('');

    // Load cultivation
    const cultivationList = document.getElementById('cultivationList');
    cultivationList.innerHTML = plantData.cultivation.map(item => `
                <li>
                    <i class="${item.icon}"></i>
                    <div>
                        <strong>${item.title}:</strong>
                        ${item.description}
                    </div>
                </li>
            `).join('');

    // Load harvesting
    const harvestingList = document.getElementById('harvestingList');
    harvestingList.innerHTML = plantData.harvesting.map(item => `
                <li>
                    <i class="${item.icon}"></i>
                    <div>
                        <strong>${item.title}:</strong>
                        ${item.description}
                    </div>
                </li>
            `).join('');

    // Load location
    const locationList = document.getElementById('locationList');
    locationList.innerHTML = plantData.location.map(item => `
                <li>
                    <i class="${item.icon}"></i>
                    <div>
                        <strong>${item.title}:</strong>
                        ${item.description}
                    </div>
                </li>
            `).join('');
}

// Firebase config and initialization (browser CDN version)
const firebaseConfig = {
    apiKey: "AIzaSyDZRLFmZ-QkloWceU-IWlbeOnLAsrWfRGQ",
    authDomain: "virtual-herbal-garden-8d6b0.firebaseapp.com",
    projectId: "virtual-herbal-garden-8d6b0",
    storageBucket: "virtual-herbal-garden-8d6b0.firebasestorage.app",
    messagingSenderId: "914815354828",
    appId: "1:914815354828:web:5000f8c4a4b8d24b21bf69",
    measurementId: "G-WTZ67D2RD6"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// --- User Authentication Modal Logic ---
const authModal = document.getElementById('authModal');
const closeAuthModal = document.getElementById('closeAuthModal');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const authError = document.getElementById('authError');

function showAuthModal() {
    authModal.style.display = 'block';
}
function hideAuthModal() {
    authModal.style.display = 'none';
    authError.textContent = '';
}
closeAuthModal.onclick = hideAuthModal;

loginBtn.onclick = function() {
    auth.signInWithEmailAndPassword(authEmail.value, authPassword.value)
        .then(hideAuthModal)
        .catch(e => authError.textContent = e.message);
};
registerBtn.onclick = function() {
    auth.createUserWithEmailAndPassword(authEmail.value, authPassword.value)
        .then(hideAuthModal)
        .catch(e => authError.textContent = e.message);
};

// --- Comment Section Logic ---
const commentsList = document.getElementById('commentsList');
const commentInput = document.getElementById('commentInput');
const postCommentBtn = document.getElementById('postCommentBtn');
const commentError = document.getElementById('commentError');

function getCurrentPlantId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('plant') || 'tulsi';
}

function renderComments(comments) {
    commentsList.innerHTML = '';
    comments.forEach(c => {
        const div = document.createElement('div');
        div.className = 'comment-item';
        div.innerHTML = `<b>${c.user || 'Anonymous'}:</b> ${c.text}`;
        commentsList.appendChild(div);
    });
}

function loadComments() {
    db.collection('comments')
      .where('plant', '==', getCurrentPlantId())
      .orderBy('timestamp', 'asc')
      .onSnapshot(snapshot => {
        const comments = snapshot.docs.map(doc => doc.data());
        renderComments(comments);
      });
}

postCommentBtn.onclick = function() {
    const text = commentInput.value.trim();
    if (!text) {
        commentError.textContent = 'Comment cannot be empty.';
        return;
    }
    const user = auth.currentUser ? auth.currentUser.email : 'Anonymous';
    db.collection('comments').add({
        plant: getCurrentPlantId(),
        user,
        text,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        commentInput.value = '';
        commentError.textContent = '';
    }).catch(e => {
        commentError.textContent = e.message;
    });
};

// Show login/register modal if not logged in when posting comment
postCommentBtn.addEventListener('click', function() {
    if (!auth.currentUser) {
        showAuthModal();
    }
});

// Load comments on page load
document.addEventListener('DOMContentLoaded', loadComments);

// Check auth state and display user info
auth.onAuthStateChanged(user => {
    const userInfo = document.getElementById('userInfo');
    const userEmail = document.getElementById('userEmail');
    
    if (user) {
        if (userInfo && userEmail) {
            userInfo.style.display = 'flex';
            userInfo.style.alignItems = 'center';
            userEmail.textContent = user.email;
        }
    }
    // Note: Removed auto-redirect to allow viewing without login
});

// Logout function
function logoutUser() {
    auth.signOut().then(() => {
        window.location.href = 'index.html';
    });
}

// --- Share a Thought Section ---
const thoughtInput = document.getElementById('thoughtInput');
const postThoughtBtn = document.getElementById('postThoughtBtn');
const thoughtsList = document.getElementById('thoughtsList');
const thoughtError = document.getElementById('thoughtError');

// Load thoughts for current plant
function loadThoughts() {
    if (!db || !thoughtsList) return;
    
    const plantId = getCurrentPlantId();
    
    // Try to load without orderBy first (in case index doesn't exist)
    db.collection('thoughts')
      .where('plant', '==', plantId)
      .get()
      .then(snapshot => {
        const thoughts = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
        // Sort by timestamp manually
        thoughts.sort((a, b) => {
            if (!a.timestamp) return 1;
            if (!b.timestamp) return -1;
            return b.timestamp.toMillis() - a.timestamp.toMillis();
        });
        renderThoughts(thoughts);
        
        // Also set up real-time listener
        db.collection('thoughts')
          .where('plant', '==', plantId)
          .onSnapshot(snapshot => {
            const thoughts = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
            thoughts.sort((a, b) => {
                if (!a.timestamp) return 1;
                if (!b.timestamp) return -1;
                return b.timestamp.toMillis() - a.timestamp.toMillis();
            });
            renderThoughts(thoughts);
          });
      })
      .catch(error => {
        console.error('Error loading thoughts:', error);
        if (thoughtsList) {
            thoughtsList.innerHTML = '<p style="text-align: center; color: #e74c3c; padding: 20px;">Error loading thoughts. Please refresh the page.</p>';
        }
      });
}

function renderThoughts(thoughts) {
    if (!thoughtsList) return;
    
    if (thoughts.length === 0) {
        thoughtsList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No thoughts yet. Be the first to share!</p>';
        return;
    }
    
    const currentUser = auth.currentUser ? auth.currentUser.email : null;
    
    thoughtsList.innerHTML = thoughts.map(thought => {
        const date = thought.timestamp ? new Date(thought.timestamp.toDate()).toLocaleDateString() : 'Just now';
        const isOwnThought = currentUser && thought.user === currentUser;
        
        // Action buttons
        let actionButtons = '';
        if (isOwnThought) {
            actionButtons = `
                <button class="btn-action btn-edit" onclick="editThought('${thought.id}')"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-action btn-delete" onclick="deleteThought('${thought.id}')"><i class="fas fa-trash"></i> Delete</button>
            `;
        }
        actionButtons += `<button class="btn-action btn-reply" onclick="replyToThought('${thought.id}', '${thought.user}')"><i class="fas fa-reply"></i> Reply</button>`;
        
        // Render replies if any
        let repliesHTML = '';
        if (thought.replies && thought.replies.length > 0) {
            repliesHTML = '<div class="replies-container">' + thought.replies.map(reply => {
                const replyDate = reply.timestamp ? new Date(reply.timestamp.toDate()).toLocaleDateString() : 'Just now';
                return `
                    <div class="reply-card">
                        <div class="reply-header">
                            <span class="reply-user"><i class="fas fa-user"></i> ${reply.user}</span>
                            <span class="reply-date">${replyDate}</span>
                        </div>
                        <div class="reply-text">${reply.text}</div>
                    </div>
                `;
            }).join('') + '</div>';
        }
        
        return `
            <div class="thought-card" id="thought-${thought.id}">
                <div class="thought-header">
                    <span class="thought-user"><i class="fas fa-user-circle"></i> ${thought.user || 'Anonymous'}</span>
                    <span class="thought-date">${date}</span>
                </div>
                <div class="thought-text" id="text-${thought.id}">${thought.text}</div>
                <div class="thought-actions">
                    ${actionButtons}
                </div>
                ${repliesHTML}
            </div>
        `;
    }).join('');
}

// Delete a thought
function deleteThought(thoughtId) {
    if (!confirm('Are you sure you want to delete this thought?')) return;
    
    db.collection('thoughts').doc(thoughtId).delete()
        .then(() => {
            console.log('Thought deleted successfully');
        })
        .catch(error => {
            alert('Error deleting thought: ' + error.message);
        });
}

// Edit a thought
function editThought(thoughtId) {
    const thoughtCard = document.getElementById(`thought-${thoughtId}`);
    const textElement = document.getElementById(`text-${thoughtId}`);
    if (!textElement) return;
    
    const currentText = textElement.textContent;
    
    // Replace text with textarea
    textElement.innerHTML = `
        <textarea class="edit-textarea" id="edit-${thoughtId}" style="width: 100%; padding: 10px; border: 2px solid #2d5f3f; border-radius: 5px; font-family: inherit; font-size: 14px;">${currentText}</textarea>
        <div style="margin-top: 10px;">
            <button class="btn-action btn-save" onclick="saveEditedThought('${thoughtId}')"><i class="fas fa-save"></i> Save</button>
            <button class="btn-action btn-cancel" onclick="cancelEdit('${thoughtId}', '${currentText.replace(/'/g, "\\'")}')"><i class="fas fa-times"></i> Cancel</button>
        </div>
    `;
}

// Save edited thought
function saveEditedThought(thoughtId) {
    const textarea = document.getElementById(`edit-${thoughtId}`);
    if (!textarea) return;
    
    const newText = textarea.value.trim();
    if (!newText) {
        alert('Thought cannot be empty!');
        return;
    }
    
    db.collection('thoughts').doc(thoughtId).update({
        text: newText,
        editedAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        console.log('Thought updated successfully');
    })
    .catch(error => {
        alert('Error updating thought: ' + error.message);
    });
}

// Cancel edit
function cancelEdit(thoughtId, originalText) {
    const textElement = document.getElementById(`text-${thoughtId}`);
    if (textElement) {
        textElement.textContent = originalText;
    }
}

// Reply to a thought
function replyToThought(thoughtId, originalUser) {
    const thoughtCard = document.getElementById(`thought-${thoughtId}`);
    if (!thoughtCard) return;
    
    // Check if reply box already exists
    if (thoughtCard.querySelector('.reply-input-box')) return;
    
    const replyBox = document.createElement('div');
    replyBox.className = 'reply-input-box';
    replyBox.innerHTML = `
        <textarea class="reply-textarea" placeholder="Write your reply to ${originalUser}..." style="width: 100%; padding: 10px; border: 2px solid #2d5f3f; border-radius: 5px; margin-top: 10px; font-family: inherit; font-size: 13px;"></textarea>
        <div style="margin-top: 8px;">
            <button class="btn-action btn-save" onclick="postReply('${thoughtId}')"><i class="fas fa-paper-plane"></i> Post Reply</button>
            <button class="btn-action btn-cancel" onclick="cancelReply('${thoughtId}')"><i class="fas fa-times"></i> Cancel</button>
        </div>
    `;
    thoughtCard.appendChild(replyBox);
}

// Post reply
function postReply(thoughtId) {
    const thoughtCard = document.getElementById(`thought-${thoughtId}`);
    const textarea = thoughtCard.querySelector('.reply-textarea');
    if (!textarea) return;
    
    const replyText = textarea.value.trim();
    if (!replyText) {
        alert('Reply cannot be empty!');
        return;
    }
    
    if (!auth.currentUser) {
        alert('Please login to reply.');
        return;
    }
    
    const user = auth.currentUser.email;
    
    // Add reply to the thought document
    db.collection('thoughts').doc(thoughtId).update({
        replies: firebase.firestore.FieldValue.arrayUnion({
            user: user,
            text: replyText,
            timestamp: firebase.firestore.Timestamp.now()
        })
    })
    .then(() => {
        console.log('Reply posted successfully');
        cancelReply(thoughtId);
    })
    .catch(error => {
        alert('Error posting reply: ' + error.message);
    });
}

// Cancel reply
function cancelReply(thoughtId) {
    const thoughtCard = document.getElementById(`thought-${thoughtId}`);
    const replyBox = thoughtCard.querySelector('.reply-input-box');
    if (replyBox) {
        replyBox.remove();
    }
}

// Post a thought
if (postThoughtBtn) {
    postThoughtBtn.addEventListener('click', function() {
        const text = thoughtInput ? thoughtInput.value.trim() : '';
        
        if (!text) {
            if (thoughtError) {
                thoughtError.textContent = 'Please write something before posting.';
                thoughtError.style.display = 'block';
            }
            return;
        }
        
        if (!auth.currentUser) {
            if (thoughtError) {
                thoughtError.textContent = 'Please login to share your thoughts.';
                thoughtError.style.display = 'block';
            }
            return;
        }
        
        const user = auth.currentUser.email;
        db.collection('thoughts').add({
            plant: getCurrentPlantId(),
            user,
            text,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        }).then(() => {
            if (thoughtInput) thoughtInput.value = '';
            if (thoughtError) thoughtError.style.display = 'none';
        }).catch(error => {
            if (thoughtError) {
                thoughtError.textContent = error.message;
                thoughtError.style.display = 'block';
            }
        });
    });
}

// Load thoughts when page loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(loadThoughts, 1000);
});

// Plant data with coordinates
const plantsData = {
    tulsi: {
        name: "Tulsi (Holy Basil)",
        scientificName: "Ocimum tenuiflorum",
        sketchfab: "",
        model: "models/tulsi.glb",
        description: "Sacred in Ayurveda, Tulsi is known as the 'Queen of Herbs' with powerful adaptogenic and immune-boosting properties used across all AYUSH systems.",
        mapLocations: [
            { name: "Mathura, UP", coords: [27.4924, 77.6737], type: "sacred", description: "Sacred cultivation in temple gardens" },
            { name: "Vrindavan, UP", coords: [27.5783, 77.7008], type: "sacred", description: "Most sacred Tulsi growing region" },
            { name: "Bodh Gaya, Bihar", coords: [24.6958, 84.9911], type: "sacred", description: "Temple and monastery gardens" },
            { name: "Pune, Maharashtra", coords: [18.5204, 73.8567], type: "commercial", description: "Commercial cultivation areas" },
            { name: "Nashik, Maharashtra", coords: [19.9975, 73.7898], type: "commercial", description: "Large scale farming" },
            { name: "Nadia, West Bengal", coords: [23.4731, 88.5653], type: "traditional", description: "Rural traditional cultivation" },
            { name: "Rishikesh, Uttarakhand", coords: [30.0869, 78.2676], type: "wild", description: "Wild growth in Himalayan foothills" }
        ],
        diseases: [
            { name: "Respiratory Issues", description: "Helps in treating cough, cold, asthma, and bronchitis through its expectorant properties." },
            { name: "Stress and Anxiety", description: "Acts as a natural adaptogen, helping the body cope with stress and anxiety." },
            { name: "Fever", description: "Traditional antipyretic properties help reduce fever naturally." },
            { name: "Digestive Problems", description: "Improves digestion and helps with stomach disorders." },
            { name: "Skin Conditions", description: "Anti-inflammatory properties help treat various skin ailments." },
            { name: "Heart Health", description: "Supports cardiovascular health and helps regulate blood pressure." }
        ],
        uses: [
            { icon: "fas fa-mortar-pestle", title: "Medicinal", description: "Used in traditional Ayurvedic formulations for respiratory and digestive health." },
            { icon: "fas fa-spa", title: "Aromatherapy", description: "Essential oil used for stress relief and mental clarity." },
            { icon: "fas fa-coffee", title: "Herbal Tea", description: "Leaves are commonly brewed as a healthy, caffeine-free tea." }
        ],
        cultivation: [
            { icon: "fas fa-thermometer-half", title: "Climate", description: "Grows best in tropical and subtropical regions with warm temperatures." },
            { icon: "fas fa-tint", title: "Soil", description: "Prefers well-drained, fertile soil with pH between 6.0-7.5." },
            { icon: "fas fa-seedling", title: "Propagation", description: "Can be grown from seeds or stem cuttings." },
            { icon: "fas fa-eye-dropper", title: "Watering", description: "Requires regular watering but avoid waterlogging." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Harvest mature leaves in early morning for maximum potency." },
            { icon: "fas fa-cut", title: "Method", description: "Cut stems above leaf nodes to encourage new growth." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "All Over India", description: "Commonly grown in home gardens across every state - considered sacred plant." },
            { icon: "fas fa-map-marker-alt", title: "Uttar Pradesh", description: "Mathura, Vrindavan - considered most sacred, large temple gardens." },
            { icon: "fas fa-map-marker-alt", title: "Bihar", description: "Gaya, Bodh Gaya - grown around temples and monasteries." },
            { icon: "fas fa-map-marker-alt", title: "West Bengal", description: "Widespread in rural areas, Hooghly, Nadia districts." },
            { icon: "fas fa-map-marker-alt", title: "Maharashtra", description: "Pune, Nashik, Ahmednagar - commercial cultivation areas." },
            { icon: "fas fa-mountain", title: "Wild Growth", description: "Naturally found in Himachal Pradesh, Uttarakhand foothills up to 2000m altitude." }
        ]
    },
    ashwagandha: {
        name: "Ashwagandha",
        scientificName: "Withania somnifera",
        sketchfab: "",
        model: "models/Ahwagandha.glb",
        description: "Known as 'Indian Winter Cherry' in Ayurveda and Unani systems, this powerful adaptogen helps combat stress and enhances vitality.",
        mapLocations: [
            { name: "Jaisalmer, Rajasthan", coords: [26.9157, 70.9083], type: "wild", description: "Highest natural concentration in arid regions" },
            { name: "Jodhpur, Rajasthan", coords: [26.2389, 73.0243], type: "commercial", description: "Major commercial cultivation" },
            { name: "Kutch, Gujarat", coords: [23.7337, 69.8597], type: "commercial", description: "Large scale farming in arid zones" },
            { name: "Neemuch, MP", coords: [24.4739, 74.8706], type: "commercial", description: "Quality ashwagandha production hub" },
            { name: "Mandsaur, MP", coords: [24.0767, 75.0705], type: "commercial", description: "Commercial cultivation center" },
            { name: "Mahendragarh, Haryana", coords: [28.2828, 76.1469], type: "commercial", description: "Growing cultivation area" },
            { name: "Aravalli Hills", coords: [25.0000, 74.0000], type: "wild", description: "Natural wild habitat in dry hills" }
        ],
        diseases: [
            { name: "Stress and Fatigue", description: "Powerful adaptogen that helps reduce cortisol levels and combat stress." },
            { name: "Insomnia", description: "Promotes better sleep quality and treats sleep disorders." },
            { name: "Anxiety and Depression", description: "Natural mood enhancer that helps with anxiety and mild depression." },
            { name: "Arthritis", description: "Anti-inflammatory properties help reduce joint pain and inflammation." },
            { name: "Low Immunity", description: "Boosts immune system and helps fight infections." },
            { name: "Sexual Dysfunction", description: "Traditional aphrodisiac properties improve sexual health." }
        ],
        uses: [
            { icon: "fas fa-dumbbell", title: "Fitness Supplement", description: "Used by athletes to improve strength and muscle mass." },
            { icon: "fas fa-brain", title: "Cognitive Health", description: "Supports memory and cognitive function." },
            { icon: "fas fa-heart", title: "Hormonal Balance", description: "Helps regulate thyroid and adrenal function." }
        ],
        cultivation: [
            { icon: "fas fa-sun", title: "Climate", description: "Thrives in dry, subtropical regions with minimal rainfall." },
            { icon: "fas fa-mountain", title: "Soil", description: "Prefers sandy, well-drained soil with good drainage." },
            { icon: "fas fa-calendar", title: "Season", description: "Sown during monsoon season for winter harvest." },
            { icon: "fas fa-ruler", title: "Spacing", description: "Requires 30-45 cm spacing between plants." }
        ],
        harvesting: [
            { icon: "fas fa-shovel", title: "Roots", description: "Primary medicinal part, harvested after 6-7 months." },
            { icon: "fas fa-weight", title: "Yield", description: "Fresh root yield ranges from 300-500 kg per hectare." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Rajasthan", description: "Jaisalmer, Jodhpur, Bikaner - arid regions, highest concentration in India." },
            { icon: "fas fa-map-marker-alt", title: "Gujarat", description: "Kutch, Banaskantha, Patan districts - major commercial cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Madhya Pradesh", description: "Neemuch, Mandsaur, Indore districts - quality ashwagandha production." },
            { icon: "fas fa-map-marker-alt", title: "Haryana", description: "Mahendragarh, Rewari, Bhiwani - growing commercial cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Punjab", description: "Bathinda, Mansa, Sangrur - emerging cultivation areas." },
            { icon: "fas fa-mountain", title: "Wild Habitat", description: "Naturally found in dry regions of Aravalli Hills and Thar Desert borders." }
        ]
    },
    turmeric: {
        name: "Turmeric (Haldi)",
        scientificName: "Curcuma longa",
        sketchfab: "",
        model: "models/Turmeric.glb",
        description: "A golden herb revered in Ayurveda and Siddha systems for its anti-inflammatory and healing properties, used extensively in AYUSH formulations.",
        mapLocations: [
            { name: "Erode, Tamil Nadu", coords: [11.3410, 77.7172], type: "commercial", description: "Turmeric City - largest producer in India" },
            { name: "Salem, Tamil Nadu", coords: [11.6643, 78.1460], type: "commercial", description: "Major cultivation and trading center" },
            { name: "Guntur, Andhra Pradesh", coords: [16.3067, 80.4365], type: "commercial", description: "Famous for high-quality turmeric" },
            { name: "Mysore, Karnataka", coords: [12.2958, 76.6394], type: "commercial", description: "Premium quality turmeric production" },
            { name: "Kandhamal, Odisha", coords: [20.2333, 84.0167], type: "traditional", description: "Medicinal grade turmeric cultivation" },
            { name: "Midnapore, West Bengal", coords: [22.4246, 87.3197], type: "traditional", description: "Traditional cultivation areas" },
            { name: "Western Ghats, Kerala", coords: [10.8505, 76.2711], type: "wild", description: "Natural forest habitat" }
        ],
        diseases: [
            { name: "Inflammation", description: "Contains curcumin, a powerful anti-inflammatory compound." },
            { name: "Arthritis", description: "Reduces joint pain and inflammation in rheumatoid arthritis." },
            { name: "Digestive Issues", description: "Stimulates bile production and improves digestion." },
            { name: "Wound Healing", description: "Antiseptic properties help in faster wound healing." },
            { name: "Cancer Prevention", description: "Antioxidant properties may help prevent certain types of cancer." },
            { name: "Heart Disease", description: "Supports cardiovascular health and reduces cholesterol." }
        ],
        uses: [
            { icon: "fas fa-utensils", title: "Culinary", description: "Essential spice in Indian cuisine and curry preparations." },
            { icon: "fas fa-spa", title: "Cosmetic", description: "Used in face masks and beauty treatments for glowing skin." },
            { icon: "fas fa-pills", title: "Supplement", description: "Available as curcumin supplements for health benefits." }
        ],
        cultivation: [
            { icon: "fas fa-cloud-rain", title: "Climate", description: "Requires warm, humid climate with heavy rainfall." },
            { icon: "fas fa-seedling", title: "Soil", description: "Grows best in well-drained, fertile, loamy soil." },
            { icon: "fas fa-calendar-alt", title: "Planting", description: "Planted during pre-monsoon season (April-July)." },
            { icon: "fas fa-tint", title: "Irrigation", description: "Requires regular watering and high humidity." }
        ],
        harvesting: [
            { icon: "fas fa-clock", title: "Timeline", description: "Rhizomes are ready for harvest after 8-10 months." },
            { icon: "fas fa-hand-paper", title: "Method", description: "Carefully dig up rhizomes without damaging them." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Erode district (known as 'Turmeric City'), Salem, Coimbatore - largest producer in India." },
            { icon: "fas fa-map-marker-alt", title: "Andhra Pradesh", description: "Krishna, Guntur, West Godavari districts - major cultivation areas." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Mysore, Hassan, Shimoga districts - high-quality turmeric cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Odisha", description: "Kandhamal, Rayagada, Koraput districts - known for medicinal grade turmeric." },
            { icon: "fas fa-map-marker-alt", title: "West Bengal", description: "Midnapore, Bankura districts - traditional cultivation areas." },
            { icon: "fas fa-mountain", title: "Western Ghats", description: "Naturally found in forest areas of Maharashtra, Karnataka, and Kerala." }
        ]
    },
    cinnamon: {
        name: "Cinnamon (Dalchini)",
        scientificName: "Cinnamomum verum",
        sketchfab: "",
        model: "models/Cinnamon.glb",
        description: "Used in Ayurveda and Unani systems for diabetes management and digestive health, this aromatic bark is a key AYUSH medicinal plant.",
        mapLocations: [
            { name: "Wayanad, Kerala", coords: [11.6854, 76.1320], type: "commercial", description: "Best quality cinnamon in Western Ghats" },
            { name: "Idukki, Kerala", coords: [9.8814, 76.9721], type: "commercial", description: "Hill station plantations" },
            { name: "Coorg, Karnataka", coords: [12.4244, 75.7387], type: "commercial", description: "Premium spice cultivation region" },
            { name: "Chikmagalur, Karnataka", coords: [13.3161, 75.7720], type: "commercial", description: "High altitude cultivation" },
            { name: "Nilgiri Hills, Tamil Nadu", coords: [11.4916, 76.7337], type: "commercial", description: "Hill station spice gardens" },
            { name: "East Khasi Hills, Meghalaya", coords: [25.4670, 91.8983], type: "traditional", description: "Suitable climate cultivation" },
            { name: "Western Ghats Forest", coords: [11.0000, 76.0000], type: "wild", description: "Natural evergreen forest habitat" }
        ],
        diseases: [
            { name: "Diabetes", description: "Helps regulate blood sugar levels and improve insulin sensitivity." },
            { name: "Heart Disease", description: "Reduces cholesterol levels and supports heart health." },
            { name: "Digestive Issues", description: "Improves digestion and reduces stomach discomfort." },
            { name: "Common Cold", description: "Warming properties help treat cold and flu symptoms." },
            { name: "High Blood Pressure", description: "May help reduce blood pressure naturally." },
            { name: "Fungal Infections", description: "Antifungal properties help treat various infections." }
        ],
        uses: [
            { icon: "fas fa-cookie-bite", title: "Culinary", description: "Popular spice in baking, desserts, and beverages." },
            { icon: "fas fa-capsules", title: "Medicinal", description: "Used in traditional medicine for various health benefits." },
            { icon: "fas fa-spray-can", title: "Aromatherapy", description: "Essential oil used for its warming and stimulating properties." }
        ],
        cultivation: [
            { icon: "fas fa-thermometer-three-quarters", title: "Climate", description: "Thrives in tropical, humid climates with consistent rainfall." },
            { icon: "fas fa-leaf", title: "Soil", description: "Prefers well-drained, sandy loam soil rich in organic matter." },
            { icon: "fas fa-tree", title: "Growth", description: "Evergreen tree that can grow up to 10-15 meters tall." },
            { icon: "fas fa-scissors", title: "Pruning", description: "Regular pruning encourages bark formation." }
        ],
        harvesting: [
            { icon: "fas fa-calendar", title: "Timing", description: "Bark is harvested during rainy season when sap flow is high." },
            { icon: "fas fa-cut", title: "Process", description: "Inner bark is peeled and naturally curls into quills when dried." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Kerala", description: "Wayanad, Idukki, Kannur districts - Western Ghats region, best quality cinnamon." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Coorg (Kodagu), Chikmagalur, Hassan - hill station plantations." },
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Nilgiri hills, Yercaud, Kodaikanal - high altitude cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Meghalaya", description: "East Khasi Hills, West Garo Hills - suitable climate for cultivation." },
            { icon: "fas fa-map-marker-alt", title: "Assam", description: "Cachar, North Cachar Hills - limited but growing cultivation." },
            { icon: "fas fa-mountain", title: "Natural Habitat", description: "Wild cinnamon found in evergreen forests of Western and Eastern Ghats." }
        ]
    },
    cardamom: {
        name: "Cardamom (Elaichi)",
        scientificName: "Elettaria cardamomum",
        sketchfab: "",
        model: "models/Cardamom.glb",
        description: "The 'Queen of Spices' in Ayurveda and Siddha medicine, valued for digestive health and respiratory wellness in AYUSH treatments.",
        mapLocations: [
            { name: "Idukki, Kerala", coords: [9.8814, 76.9721], type: "commercial", description: "Cardamom Hills - largest producer" },
            { name: "Wayanad, Kerala", coords: [11.6854, 76.1320], type: "commercial", description: "Premium small cardamom cultivation" },
            { name: "Dindigul, Tamil Nadu", coords: [10.3624, 77.9814], type: "commercial", description: "Western Ghats cardamom region" },
            { name: "Theni, Tamil Nadu", coords: [10.0104, 77.4977], type: "commercial", description: "Hill station cultivation" },
            { name: "Coorg, Karnataka", coords: [12.4244, 75.7387], type: "commercial", description: "High-quality small cardamom" },
            { name: "Gangtok, Sikkim", coords: [27.3389, 88.6065], type: "traditional", description: "Large cardamom at high altitude" },
            { name: "Western Ghats Range", coords: [10.5000, 77.0000], type: "wild", description: "Natural ecosystem 600-1500m elevation" }
        ],
        diseases: [
            { name: "Digestive Problems", description: "Stimulates digestive enzymes and treats stomach disorders." },
            { name: "Bad Breath", description: "Natural breath freshener with antimicrobial properties." },
            { name: "Respiratory Issues", description: "Helps treat asthma, bronchitis, and other breathing problems." },
            { name: "Nausea", description: "Effective remedy for nausea and morning sickness." },
            { name: "Urinary Disorders", description: "Diuretic properties help treat kidney and bladder issues." },
            { name: "Depression", description: "Aromatic compounds may help improve mood and reduce stress." }
        ],
        uses: [
            { icon: "fas fa-coffee", title: "Beverages", description: "Essential ingredient in chai, coffee, and flavored drinks." },
            { icon: "fas fa-birthday-cake", title: "Desserts", description: "Popular flavoring agent in sweets and baked goods." },
            { icon: "fas fa-prescription", title: "Medicine", description: "Used in Ayurvedic formulations for digestive health." }
        ],
        cultivation: [
            { icon: "fas fa-cloud-rain", title: "Climate", description: "Requires cool, moist climate with high humidity." },
            { icon: "fas fa-mountain", title: "Altitude", description: "Grows best at 600-1500 meters above sea level." },
            { icon: "fas fa-tree", title: "Shade", description: "Cultivated under forest canopy or artificial shade." },
            { icon: "fas fa-thermometer-quarter", title: "Temperature", description: "Optimal temperature range is 10-35°C." }
        ],
        harvesting: [
            { icon: "fas fa-hand-holding", title: "Hand Picking", description: "Pods are carefully hand-picked when three-fourths ripe." },
            { icon: "fas fa-sun", title: "Drying", description: "Pods are dried in special curing chambers or sun-dried." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Kerala", description: "Idukki district (Cardamom Hills), Wayanad, Palakkad - largest producer in India." },
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Dindigul, Theni, Coimbatore districts - Western Ghats region." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Coorg (Kodagu), Chikmagalur, Hassan - high-quality small cardamom." },
            { icon: "fas fa-map-marker-alt", title: "Sikkim", description: "Large cardamom cultivation in higher altitudes - different variety." },
            { icon: "fas fa-map-marker-alt", title: "Arunachal Pradesh", description: "Large cardamom in Tawang, West Kameng districts." },
            { icon: "fas fa-mountain", title: "Cardamom Hills", description: "Specialized ecosystem in Western Ghats at 600-1500m elevation." }
        ]
    },
    clove: {
        name: "Clove (Laung)",
        scientificName: "Syzygium aromaticum",
        sketchfab: "",
        model: "models/clove.glb",
        description: "Extensively used in Ayurveda, Unani, and Siddha systems for dental care, pain relief, and respiratory health in traditional AYUSH formulations.",
        mapLocations: [
            { name: "Kottayam, Kerala", coords: [9.5916, 76.5222], type: "commercial", description: "Ideal tropical climate for clove trees" },
            { name: "Ernakulam, Kerala", coords: [9.9312, 76.2673], type: "commercial", description: "Coastal cultivation region" },
            { name: "Dakshina Kannada, Karnataka", coords: [12.8438, 75.2479], type: "commercial", description: "Coastal and hill regions" },
            { name: "Udupi, Karnataka", coords: [13.3409, 74.7421], type: "commercial", description: "Traditional spice cultivation" },
            { name: "Panaji, Goa", coords: [15.4909, 73.8278], type: "traditional", description: "Portuguese era spice heritage" },
            { name: "Ratnagiri, Maharashtra", coords: [16.9902, 73.3120], type: "traditional", description: "Konkan region cultivation" },
            { name: "Western Coast Belt", coords: [12.0000, 75.0000], type: "wild", description: "Humid coastal areas and lower Ghat slopes" }
        ],
        diseases: [
            { name: "Dental Problems", description: "Powerful antiseptic properties treat toothache and gum diseases." },
            { name: "Respiratory Issues", description: "Helps treat cough, cold, asthma, and bronchitis." },
            { name: "Digestive Disorders", description: "Stimulates digestive enzymes and reduces bloating." },
            { name: "Headache", description: "Natural pain reliever for headaches and migraines." },
            { name: "Skin Infections", description: "Antimicrobial properties help treat skin conditions." },
            { name: "Nausea and Vomiting", description: "Effective remedy for motion sickness and morning sickness." }
        ],
        uses: [
            { icon: "fas fa-tooth", title: "Dental Care", description: "Used in toothpastes, mouthwashes, and dental treatments." },
            { icon: "fas fa-utensils", title: "Culinary", description: "Essential spice in Indian, Indonesian, and Middle Eastern cuisine." },
            { icon: "fas fa-spray-can", title: "Perfumery", description: "Essential oil used in perfumes and cosmetics." }
        ],
        cultivation: [
            { icon: "fas fa-thermometer-full", title: "Climate", description: "Requires hot, humid tropical climate year-round." },
            { icon: "fas fa-tint", title: "Rainfall", description: "Needs heavy rainfall (1000-2000mm annually)." },
            { icon: "fas fa-seedling", title: "Soil", description: "Grows best in rich, well-drained, volcanic soil." },
            { icon: "fas fa-clock", title: "Maturity", description: "Trees start producing after 6-8 years." }
        ],
        harvesting: [
            { icon: "fas fa-calendar-check", title: "Timing", description: "Buds harvested when pink and before flowering." },
            { icon: "fas fa-hand-paper", title: "Method", description: "Carefully hand-picked to avoid damaging the buds." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Kerala", description: "Kottayam, Ernakulam, Thrissur districts - ideal tropical climate for clove trees." },
            { icon: "fas fa-map-marker-alt", title: "Karnataka", description: "Dakshina Kannada, Udupi, Uttara Kannada - coastal and hill regions." },
            { icon: "fas fa-map-marker-alt", title: "Tamil Nadu", description: "Kanyakumari, Tirunelveli, Nilgiri hills - suitable humid conditions." },
            { icon: "fas fa-map-marker-alt", title: "Goa", description: "Throughout the state - traditional spice cultivation since Portuguese era." },
            { icon: "fas fa-map-marker-alt", title: "Maharashtra", description: "Konkan region, Ratnagiri, Sindhudurg - coastal belt cultivation." },
            { icon: "fas fa-mountain", title: "Western Coast", description: "Naturally thrives in humid coastal areas and lower Western Ghat slopes." }
        ]
    },
    // New plants added below; `sketchfab` left empty except curry which uses provided embed src
    curry: {
        name: "Curry Leaf (Murraya koenigii)",
        scientificName: "Murraya koenigii",
        sketchfab: "https://sketchfab.com/models/54f52010d8b54f77944a6b64fc3f972f/embed",
        model: "models/curry.glb",
        description: "Widely used in Indian cooking and traditional medicine; curry leaves support digestion, have antioxidant properties, and are used in Ayurvedic preparations.",
        mapLocations: [
            { name: "Karnataka", coords: [13.0827, 80.2707], type: "commercial", description: "Widely grown in southern India home gardens and plantations." },
            { name: "Kerala", coords: [10.8505, 76.2711], type: "commercial", description: "Commonly cultivated in small farms and backyards." }
        ],
        diseases: [
            { name: "Digestive Disorders", description: "Helps with indigestion, flatulence, and appetite stimulation." },
            { name: "Diabetes Support", description: "May help regulate blood glucose when used as part of diet." }
        ],
        uses: [
            { icon: "fas fa-utensils", title: "Culinary", description: "Flavoring agent in South Indian dishes and curries." },
            { icon: "fas fa-spa", title: "Oil", description: "Curry leaf oil used in hair and skin care traditions." }
        ],
        cultivation: [
            { icon: "fas fa-sun", title: "Climate", description: "Prefers tropical to subtropical climates with moderate rainfall." },
            { icon: "fas fa-seedling", title: "Propagation", description: "Propagated by seeds or stem cuttings; thrives in well-drained soil." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Leaves harvested frequently for culinary use; pick tender leaves for best aroma." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "South India", description: "Common in Kerala, Karnataka, Tamil Nadu and coastal regions." }
        ]
    },
    pachauli: {
        name: "Pachauli (Patchouli)",
        scientificName: "Pogostemon cablin",
        sketchfab: "",
        model: "models/pachouli.glb",
        description: "Patchouli is an aromatic plant used in perfumery and traditional medicine; it has antimicrobial and anti-inflammatory uses in folk preparations.",
        mapLocations: [
            { name: "Assam & North-East", coords: [26.2006, 92.9376], type: "traditional", description: "Grown in warm, humid regions and small holdings." }
        ],
        diseases: [
            { name: "Skin Conditions", description: "Used topically for minor skin ailments and wounds in traditional remedies." },
            { name: "Digestive Issues", description: "Aromatic preparations used for mild digestive discomfort in folk medicine." }
        ],
        uses: [
            { icon: "fas fa-perfume", title: "Perfumery", description: "Essential oil widely used in fragrances and aromatherapy." },
            { icon: "fas fa-droplet", title: "Oil", description: "Patchouli oil used in traditional balms and topical preparations." }
        ],
        cultivation: [
            { icon: "fas fa-tint", title: "Moisture", description: "Requires humid conditions and shade; likes rich, loamy soil." }
        ],
        harvesting: [
            { icon: "fas fa-cut", title: "Foliage", description: "Leaves harvested for oil extraction; fermented before distillation." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "Tropical Regions", description: "Cultivated in small plots in warm, humid areas across India and Asia." }
        ]
    },
    bhramhi: {
        name: "Brahmi (Bhramhi)",
        scientificName: "Bacopa monnieri",
        sketchfab: "",
        model: "models/bhramhi.glb",
        description: "Brahmi is a classical Ayurvedic herb used for cognitive support, memory enhancement, and neuroprotective properties.",
        mapLocations: [
            { name: "Wetlands & Marshes", coords: [10.0, 76.0], type: "wild", description: "Found in marshy wetlands and slow-moving water bodies across India." }
        ],
        diseases: [
            { name: "Cognitive Decline", description: "Traditionally used to support memory, concentration, and learning." },
            { name: "Anxiety & Stress", description: "Used as an adaptogen to help manage stress and mild anxiety." }
        ],
        uses: [
            { icon: "fas fa-brain", title: "Nervine", description: "Used in formulations to support brain health and cognitive function." },
            { icon: "fas fa-tea", title: "Herbal Decoction", description: "Leaves brewed into teas for traditional wellness uses." }
        ],
        cultivation: [
            { icon: "fas fa-water", title: "Habitat", description: "Grows in wet, marshy soils or shallow water; tolerates partial shade." }
        ],
        harvesting: [
            { icon: "fas fa-leaf", title: "Leaves", description: "Harvest young shoots and leaves during active growth for maximum potency." }
        ],
        location: [
            { icon: "fas fa-map-marker-alt", title: "India", description: "Widespread in India in wetland habitats and paddy fields." }
        ]
    }
};
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('plantSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const plantItems = document.querySelectorAll('.plant-nav-item');
            let visibleCount = 0;

            // Remove existing "not found" message
            const existingNotFound = document.querySelector('.no-plants-found');
            if (existingNotFound) {
                existingNotFound.remove();
            }

            if (searchTerm === '') {
                // Show all plants if search is empty
                plantItems.forEach(item => {
                    item.style.display = 'flex';
                    visibleCount++;
                });
            } else {
                // Filter plants based on search term
                plantItems.forEach(item => {
                    const plantNameElement = item.querySelector('.plant-name');
                    const plantName = plantNameElement ? plantNameElement.textContent.toLowerCase() : '';
                    const plantDataAttr = item.getAttribute('data-plant') || '';

                    if (plantName.includes(searchTerm) || plantDataAttr.includes(searchTerm)) {
                        item.style.display = 'flex';
                        visibleCount++;
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Show "Plant not found" message if no plants match
                if (visibleCount === 0) {
                    const notFoundDiv = document.createElement('div');
                    notFoundDiv.className = 'no-plants-found';
                    notFoundDiv.innerHTML = `
                        <div style="text-align: center; padding: 1rem; color: #666; font-style: italic;">
                            <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                            <p style="margin: 0; font-weight: 600;">Plant not found</p>
                            <small style="opacity: 0.7;">Try searching for: Tulsi, Ashwagandha, Turmeric, Cinnamon, Cardamom, or Clove</small>
                        </div>
                    `;
                    const plantsList = document.querySelector('.plants-list');
                    if (plantsList) plantsList.appendChild(notFoundDiv);
                }
            }
        });
    }

    // Update active plant in sidebar based on current URL
    updateActivePlant();
});

// Plant navigation function
function navigateToPlant(plantName) {
    console.log('Navigating to plant:', plantName);
    
    // Update URL and reload page with new plant
    const newUrl = `plant-details.html?plant=${plantName}`;
    window.location.href = newUrl;
}

// Add click event listeners to plant nav items
document.addEventListener('DOMContentLoaded', function() {
    // Load plant data first
    loadPlantData();
    
    // Update active plant in sidebar
    updateActivePlant();
    
    // Add click handlers to plant navigation items
    const plantNavItems = document.querySelectorAll('.plant-nav-item');
    plantNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const plantName = this.getAttribute('data-plant');
            if (plantName) {
                navigateToPlant(plantName);
            }
        });
    });
});

// Update active plant in sidebar
function updateActivePlant() {
    const urlParams = new URLSearchParams(window.location.search);
    const currentPlant = urlParams.get('plant') || 'tulsi';
    
    // Remove active class from all plant items
    const plantItems = document.querySelectorAll('.plant-nav-item');
    plantItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to current plant
    const currentPlantItem = document.querySelector(`[data-plant="${currentPlant}"]`);
    if (currentPlantItem) {
        currentPlantItem.classList.add('active');
    }
}

// Section navigation and map initialization
document.addEventListener('DOMContentLoaded', function() {
    const menuLinks = document.querySelectorAll('.menu-link');
    const sections = document.querySelectorAll('.content-section');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            menuLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Initialize map if location section is opened
                if (sectionId === 'location' && plantData && plantData.mapLocations) {
                    setTimeout(() => initializeMap(), 100);
                }
            }
        });
    });
    
    // Initialize map on page load if location section is active
    if (plantData && plantData.mapLocations) {
        setTimeout(() => initializeMap(), 500);
    }
});

// Initialize Leaflet map
let mapInstance = null;
function initializeMap() {
    const mapContainer = document.getElementById('plantLocationMap');
    if (!mapContainer || !plantData || !plantData.mapLocations) return;
    
    // Check if Leaflet is loaded
    if (typeof L === 'undefined') {
        console.error('Leaflet not loaded');
        return;
    }
    
    // Remove existing map instance
    if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
    }
    
    // Clear and reset container
    mapContainer.innerHTML = '';
    mapContainer.style.height = '400px';
    
    try {
        // Create map centered on India
        mapInstance = L.map('plantLocationMap').setView([20.5937, 78.9629], 5);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap contributors'
        }).addTo(mapInstance);
        
        // Add markers for each location
        plantData.mapLocations.forEach(location => {
            const markerColor = getMarkerColor(location.type);
            const marker = L.circleMarker(location.coords, {
                radius: 8,
                fillColor: markerColor,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(mapInstance);
            
            marker.bindPopup(`<b>${location.name}</b><br>${location.description}`);
        });
        
        // Force map to resize
        setTimeout(() => {
            if (mapInstance) {
                mapInstance.invalidateSize();
            }
        }, 100);
    } catch (error) {
        console.error('Error initializing map:', error);
    }
}

function getMarkerColor(type) {
    const colors = {
        'commercial': '#3498db',
        'wild': '#27ae60',
        'traditional': '#f39c12',
        'sacred': '#9b59b6'
    };
    return colors[type] || '#95a5a6';
}

// Keyboard navigation for plant sidebar
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('plantSearch');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// Mobile navigation functions
function toggleMobileNav() {
    const sidebar = document.getElementById('plantSidebar');
    const overlay = document.querySelector('.mobile-overlay');
    
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
}

function closeMobileNav() {
    const sidebar = document.getElementById('plantSidebar');
    const overlay = document.querySelector('.mobile-overlay');
    
    // Close the mobile sidebar and overlay
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
}