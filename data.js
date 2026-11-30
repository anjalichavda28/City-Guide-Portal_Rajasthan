
// ========================================
// RAJASTHAN CITY GUIDE PORTAL
// WEBSITE DATA
// ========================================


// ========================================
// 1. CITIES DATA
// ========================================

let cities = [

    {
        id: 1,
        name: "Jaipur",
        nickname: "The Pink City",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
        description: "Jaipur is famous for its royal palaces, historic forts, colourful markets and rich Rajasthani culture.",
        population: "3.1 Million",
        famousFor: "Hawa Mahal, Amber Fort, City Palace",
        history: "Jaipur was founded in 1727 by Maharaja Sawai Jai Singh II. It is known for its planned streets, royal heritage and historic architecture.",
        bestTime: "October to March, when the weather is generally pleasant for sightseeing.",
        famousFood: "Dal Baati Churma, Ghewar, Pyaaz Kachori and traditional Rajasthani Thali.",
        culture: "Jaipur celebrates Teej, Gangaur, Diwali and the Jaipur Literature Festival. It is famous for folk music, block printing and blue pottery.",
        shoppingPlaces: "Johari Bazaar, Bapu Bazaar, Tripolia Bazaar and local handicraft markets.",
        howToReach: "Jaipur is connected by air through Jaipur International Airport, by rail through Jaipur Junction and by road to major cities.",
        travelTips: "Wear comfortable footwear, carry water, check monument timings and bargain politely in local markets."
    },

    {
        id: 2,
        name: "Udaipur",
        nickname: "The City of Lakes",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900",
        description: "Udaipur is known for its beautiful lakes, magnificent palaces and romantic surroundings.",
        population: "0.45 Million",
        famousFor: "Lake Pichola, City Palace, Fateh Sagar",
        history: "Udaipur was founded in 1559 by Maharana Udai Singh II and served as the historic capital of the Mewar kingdom.",
        bestTime: "September to March is generally suitable for lakeside sightseeing and exploring the old city.",
        famousFood: "Dal Baati Churma, Gatte ki Sabzi, Laal Maas and local sweets.",
        culture: "Udaipur is known for Mewar traditions, miniature paintings, folk dance and festivals such as Mewar Festival and Shilpgram Utsav.",
        shoppingPlaces: "Hathi Pol, Bada Bazaar, Bapu Bazaar and Shilpgram craft market.",
        howToReach: "Udaipur has Maharana Pratap Airport, Udaipur City railway station and road connections to major cities.",
        travelTips: "Book lake-view activities in advance during peak season and check boat schedules before visiting Lake Pichola."
    },

    {
        id: 3,
        name: "Jodhpur",
        nickname: "The Blue City",
        image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=900",
        description: "Jodhpur is famous for blue houses, royal architecture and the magnificent Mehrangarh Fort.",
        population: "1.5 Million",
        famousFor: "Mehrangarh Fort, Jaswant Thada",
        history: "Jodhpur was founded in 1459 by Rao Jodha and became the capital of the Marwar kingdom.",
        bestTime: "October to March is generally the most comfortable period to explore the forts and old city.",
        famousFood: "Mirchi Vada, Mawa Kachori, Pyaaz Kachori and Dal Baati Churma.",
        culture: "Jodhpur is known for Marwari traditions, folk music, handicrafts and the Rajasthan International Folk Festival.",
        shoppingPlaces: "Clock Tower Market, Sardar Market, Nai Sarak and Sojati Gate Market.",
        howToReach: "Jodhpur is served by Jodhpur Airport, Jodhpur Junction railway station and road routes from major cities.",
        travelTips: "Plan fort visits earlier in the day, carry sun protection and allow time for the narrow lanes of the old city."
    },

    {
        id: 4,
        name: "Jaisalmer",
        nickname: "The Golden City",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900",
        description: "Jaisalmer is famous for its golden sandstone architecture and beautiful desert experiences.",
        population: "0.08 Million",
        famousFor: "Jaisalmer Fort, Sam Sand Dunes",
        history: "Jaisalmer was founded in 1156 by Rawal Jaisal and developed as an important desert trading centre.",
        bestTime: "November to February is generally preferred for desert sightseeing because daytime temperatures are cooler.",
        famousFood: "Ker Sangri, Gatte ki Sabzi, Dal Baati Churma and local desert-region dishes.",
        culture: "Jaisalmer is known for Manganiyar folk music, desert traditions, colourful embroidery and the annual Desert Festival.",
        shoppingPlaces: "Sadar Bazaar, Bhatia Bazaar, Pansari Bazaar and local handicraft shops.",
        howToReach: "Jaisalmer has a railway station and road links to Jodhpur and other cities. Check current flight availability before travelling.",
        travelTips: "Carry water and sun protection, choose authorised desert safari operators and confirm camp inclusions before booking."
    },

    {
        id: 5,
        name: "Pushkar",
        nickname: "The Holy City",
        image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=900",
        description: "Pushkar is known for its sacred lake, temples and traditional markets.",
        population: "0.02 Million",
        famousFor: "Pushkar Lake, Brahma Temple",
        history: "Pushkar is an ancient pilgrimage town that grew around the sacred Pushkar Lake and its many temples.",
        bestTime: "October to March is generally pleasant. The Pushkar Camel Fair period is especially busy.",
        famousFood: "Malpua, Kachori, Lassi and vegetarian Rajasthani dishes.",
        culture: "Pushkar is known for pilgrimage traditions, temple rituals, folk performances and the annual Pushkar Camel Fair.",
        shoppingPlaces: "Sadar Bazaar, Sarafa Bazaar and markets around the lake.",
        howToReach: "Pushkar is connected by road to Ajmer. Ajmer railway station is the nearest major rail connection.",
        travelTips: "Dress respectfully near temples and ghats, follow local photography rules and expect crowds during the fair."
    },

    {
        id: 6,
        name: "Bikaner",
        nickname: "The Camel City",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800",
        description: "Explore the beautiful desert city of Bikaner.",
        population: "Approx. 6.5 lakh",
        famousFor: "Junagarh Fort, Camel Festival",
        history: "Bikaner was founded in 1488 by Rao Bika and developed as an important desert kingdom and trading centre.",
        bestTime: "October to March is generally more comfortable for exploring the city and desert attractions.",
        famousFood: "Bikaneri Bhujia, Rasgulla, Ghevar and traditional Rajasthani meals.",
        culture: "Bikaner is known for camel-rearing traditions, folk music, crafts and the annual Camel Festival.",
        shoppingPlaces: "Kote Gate, Station Road, Mahatma Gandhi Road and traditional snack and craft shops.",
        howToReach: "Bikaner is connected by rail and road to Jaipur, Jodhpur and Delhi.",
        travelTips: "Try local snacks from reputable shops, carry sun protection and check fort and museum opening schedules."
    },

    {
        id: 7,
        name: "Bundi",
        nickname: "The City of Stepwells",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
        description: "Bundi is a beautiful historic city known for its stepwells, forts, palaces and traditional architecture.",
        population: "Approx. 1 lakh",
        famousFor: "Taragarh Fort, Garh Palace, Raniji Ki Baori",
        history: "Bundi developed under the Hada Chauhan rulers and is known for its historic palaces, stepwells and painted murals.",
        bestTime: "October to March is generally pleasant for exploring the old town and hilltop fort.",
        famousFood: "Dal Baati Churma, Rajasthani Thali, Kachori and local sweets.",
        culture: "Bundi is known for its miniature painting tradition, murals, stepwells and local festivals.",
        shoppingPlaces: "The old bazaar, Sadar Bazaar and shops selling paintings, textiles and handicrafts.",
        howToReach: "Bundi is connected by road and rail to Kota and other Rajasthan towns.",
        travelTips: "Wear sturdy shoes for uphill fort visits and ask permission before photographing residents or private property."
    },

    {
        id: 8,
        name: "Chittorgarh",
        nickname: "The Land of Valor",
        image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=900",
        description: "Chittorgarh is famous for its magnificent fort, Rajput history and tales of bravery.",
        population: "Approx. 1.2 lakh",
        famousFor: "Chittorgarh Fort, Vijay Stambh, Kirti Stambh",
        history: "Chittorgarh was a major centre of the Mewar kingdom and is remembered for its Rajput history, sieges and stories of courage.",
        bestTime: "October to March is generally suitable for exploring the large fort complex.",
        famousFood: "Dal Baati Churma, Gatte ki Sabzi, Ker Sangri and Rajasthani Thali.",
        culture: "The city preserves Mewar traditions, folk music, local fairs and heritage celebrations.",
        shoppingPlaces: "Local markets around Fort Road, Sadar Bazaar and shops selling handicrafts and textiles.",
        howToReach: "Chittorgarh has a railway station and road links to Udaipur, Bhilwara and other cities.",
        travelTips: "The fort complex is extensive. Plan several hours, carry water and consider local transport between monuments."
    },

    {
        id: 9,
        name: "Mount Abu",
        nickname: "The Hill Station of Rajasthan",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        description: "Mount Abu is Rajasthan's popular hill station, known for its scenic landscapes, lakes and temples.",
        population: "Approx. 23,000",
        famousFor: "Nakki Lake, Dilwara Jain Temples, Guru Shikhar",
        history: "Mount Abu is Rajasthan's best-known hill station and has long been valued as a retreat in the Aravalli Range.",
        bestTime: "October to March is pleasant for sightseeing. Summer is also popular as a cooler escape from the plains.",
        famousFood: "Rajasthani and Gujarati Thalis, Dal Baati Churma and local snacks.",
        culture: "Mount Abu reflects both Rajasthani and Gujarati influences and is known for Jain temple heritage and local fairs.",
        shoppingPlaces: "Nakki Lake Market, Abu Road shops and local handicraft stalls.",
        howToReach: "Mount Abu is reached by road from Abu Road railway station, the nearest railhead.",
        travelTips: "Carry a light jacket in cooler months, follow temple rules and check boating availability at Nakki Lake."
    },

    {
        id: 10,
        name: "Ajmer",
        nickname: "The Spiritual City",
        image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=900",
        description: "Ajmer is a historic city known for its spiritual heritage, lakes and beautiful architecture.",
        population: "Approx. 5.4 lakh",
        famousFor: "Ajmer Sharif Dargah, Ana Sagar Lake, Adhai Din Ka Jhonpra",
        history: "Ajmer grew as an important historic centre under several ruling dynasties and is especially associated with the Sufi saint Khwaja Moinuddin Chishti.",
        bestTime: "October to March is generally comfortable for visiting the dargah, lake and historic monuments.",
        famousFood: "Sohan Halwa, Kachori, Samosa and traditional North Indian and Rajasthani dishes.",
        culture: "Ajmer is known for its Sufi heritage, Urs celebrations, religious traditions and a diverse local culture.",
        shoppingPlaces: "Dargah Bazaar, Naya Bazaar, Madar Gate and local sweet shops.",
        howToReach: "Ajmer Junction is a major railway station, and the city is connected by road to Jaipur, Pushkar and other towns.",
        travelTips: "Follow the dargah's visitor guidance, dress respectfully and expect heavy crowds during religious occasions."
    }

];


// ========================================
// 2. TOURIST PLACES DATA
// ========================================

let places = [

    {
        id: 1,
        name: "Hawa Mahal",
        city: "Jaipur",
        category: "Historical",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
        description: "The Palace of Winds is one of Jaipur's most famous historical monuments.",
        history: "Hawa Mahal was built in 1799 by Maharaja Sawai Pratap Singh. It was designed to allow royal women to observe street life while maintaining privacy.",
        architecture: "A five-storey pink sandstone facade with 953 small windows, known as jharokhas, designed to allow airflow.",
        openingHours: "Commonly listed visiting hours are around 9:00 AM to 4:30 PM. Confirm locally before visiting.",
        entryFee: "Entry fees may differ for Indian and international visitors and can change. Check the official ticket counter for current rates.",
        bestTime: "Visit in the morning for softer light and more comfortable sightseeing.",
        thingsToSee: "The honeycomb facade, jharokhas, museum displays and views of the old city from upper levels.",
        howToReach: "Located in the heart of Jaipur's old city and accessible by taxi, auto-rickshaw and local transport.",
        travelTips: "Visit early to avoid crowds and use the street-side viewpoints for photographs of the full facade."
    },

    {
        id: 2,
        name: "Amber Fort",
        city: "Jaipur",
        category: "Fort",
        image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=900",
        description: "A magnificent hilltop fort known for its artistic architecture.",
        history: "Amber Fort was developed by the Kachwaha Rajput rulers and served as an important seat of power before Jaipur became the capital.",
        architecture: "A hilltop complex combining Rajput and Mughal influences, with courtyards, gateways, mirrored halls and ornate palaces.",
        openingHours: "Commonly listed visiting hours are around 8:00 AM to 5:30 PM. Verify current timings before travel.",
        entryFee: "Ticket prices vary by visitor category and may change. Confirm the latest fee at the official ticket counter.",
        bestTime: "October to March. Arrive early to explore before the afternoon heat and crowds.",
        thingsToSee: "Suraj Pol, Diwan-i-Aam, Sheesh Mahal, Ganesh Pol and the fort courtyards.",
        howToReach: "Amber Fort is about 11 km from central Jaipur and can be reached by taxi, auto-rickshaw or local bus.",
        travelTips: "Wear comfortable shoes for slopes and steps, carry water and use authorised guides."
    },

    {
        id: 3,
        name: "City Palace",
        city: "Udaipur",
        category: "Palace",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900",
        description: "A beautiful royal palace overlooking Lake Pichola.",
        history: "Udaipur City Palace was built from 1559 onwards by the rulers of Mewar and expanded by successive generations.",
        architecture: "A large palace complex overlooking Lake Pichola, featuring balconies, courtyards, towers and decorative interiors.",
        openingHours: "Commonly listed museum visiting hours are around 9:30 AM to 5:30 PM. Check current timings before visiting.",
        entryFee: "Entry charges depend on the areas visited and visitor category. Confirm current rates at the ticket counter.",
        bestTime: "October to March. Morning visits are useful for exploring the palace at a relaxed pace.",
        thingsToSee: "Palace courtyards, museum galleries, balconies, decorative rooms and lake views.",
        howToReach: "Located in Udaipur's old city and accessible by taxi, auto-rickshaw or on foot from nearby areas.",
        travelTips: "Allow enough time for the museum and check whether separate tickets are required for special attractions."
    },

    {
        id: 4,
        name: "Mehrangarh Fort",
        city: "Jodhpur",
        category: "Fort",
        image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=900",
        description: "One of India's largest forts with spectacular city views.",
        history: "Mehrangarh Fort was founded by Rao Jodha in 1459 and grew as the principal stronghold of the Marwar rulers.",
        architecture: "A massive hilltop fort with high walls, grand gates, palaces and richly decorated rooms.",
        openingHours: "Commonly listed visiting hours are around 9:00 AM to 5:00 PM. Confirm current timings before visiting.",
        entryFee: "Ticket rates vary by visitor category and optional experiences. Check the official fort ticket information.",
        bestTime: "October to March, preferably in the morning.",
        thingsToSee: "The fort museum, palace galleries, courtyards, historic gates and panoramic views of the Blue City.",
        howToReach: "Located above Jodhpur's old city and accessible by taxi, auto-rickshaw or local transport.",
        travelTips: "The complex includes slopes and stairs. Wear comfortable footwear and carry water."
    },

    {
        id: 5,
        name: "Jaisalmer Fort",
        city: "Jaisalmer",
        category: "Historical",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900",
        description: "A historic golden sandstone fort located in the Thar Desert.",
        history: "Jaisalmer Fort was built in 1156 by Rawal Jaisal and remains a living fort with homes, shops and places of worship inside.",
        architecture: "Built from golden-yellow sandstone, the fort features defensive walls, narrow lanes, Jain temples and traditional havelis.",
        openingHours: "The fort area is generally accessible during the day. Individual museums and temples have their own timings.",
        entryFee: "Access to the fort's streets is generally free, while museums and specific attractions may charge admission. Confirm locally.",
        bestTime: "November to February is generally more comfortable for walking around the fort.",
        thingsToSee: "The fort ramparts, Jain temples, Raj Mahal, old lanes, viewpoints and traditional shops.",
        howToReach: "The fort is in Jaisalmer city and can be reached by walking from nearby areas or by local taxi and auto-rickshaw.",
        travelTips: "Respect residents because this is a living fort, conserve water and avoid blocking narrow lanes."
    },

    {
        id: 6,
        name: "Pushkar Lake",
        city: "Pushkar",
        category: "Religious",
        image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=900",
        description: "A sacred lake surrounded by temples and traditional ghats.",
        history: "Pushkar Lake is an ancient sacred lake associated with Hindu traditions and pilgrimage. Its ghats have been used for religious rituals for centuries.",
        architecture: "The lake is surrounded by bathing ghats and temples, creating a distinctive sacred landscape.",
        openingHours: "The ghats are generally accessible during daylight. Follow local instructions and restrictions.",
        entryFee: "There is generally no standard entry ticket for the public ghats. Donations or specific services may have separate charges.",
        bestTime: "October to March, especially early morning or evening when the ghats are active.",
        thingsToSee: "The 52 traditional ghats, lakeside temples, evening aarti and views of the surrounding town.",
        howToReach: "Located in central Pushkar and accessible on foot from the town market and nearby hotels.",
        travelTips: "Remove footwear where requested, dress modestly and be cautious of people demanding payment for rituals or photographs."
    },

    {
        id: 7,
        name: "Taragarh Fort",
        city: "Bundi",
        category: "Fort",
        image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=900",
        description: "Taragarh Fort is a historic hilltop fort in Bundi, known for its massive gateways, old structures and beautiful views.",
        history: "Taragarh Fort in Bundi dates to the medieval period and is associated with the Hada Chauhan rulers of the region.",
        architecture: "A hilltop fort with gateways, defensive walls, reservoirs and historic structures overlooking Bundi.",
        openingHours: "Access and opening arrangements can vary. Check locally before making the uphill trip.",
        entryFee: "Any applicable fee or access restriction should be confirmed locally before visiting.",
        bestTime: "October to March. Start early to avoid heat during the climb.",
        thingsToSee: "Historic gateways, fort remains, water reservoirs and panoramic views over Bundi.",
        howToReach: "The fort is reached from Bundi town by a steep uphill route. Local taxi or auto-rickshaw can take visitors near the approach.",
        travelTips: "Wear sturdy shoes, carry water and avoid the climb in extreme heat or poor weather."
    },

    {
        id: 8,
        name: "Garh Palace",
        city: "Bundi",
        category: "Palace",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
        description: "Garh Palace is a beautiful royal palace complex in Bundi, famous for its traditional architecture and murals.",
        history: "Garh Palace developed as the royal residence of Bundi's rulers and is known for its historic rooms and painted decoration.",
        architecture: "A palace complex with Rajput features, courtyards, balconies and celebrated mural and miniature-painting work.",
        openingHours: "Opening arrangements can vary by section. Confirm current access locally before visiting.",
        entryFee: "Ticketing and access rules may change. Check at the entrance or with the local tourism office.",
        bestTime: "October to March, preferably in the morning.",
        thingsToSee: "Chitrashala murals, palace courtyards, ornate windows and views over Bundi.",
        howToReach: "Located beside Bundi's old town and reachable on foot or by local auto-rickshaw.",
        travelTips: "Some areas may be closed for conservation. Follow signs and do not touch historic paintings."
    },

    {
        id: 9,
        name: "Chittorgarh Fort",
        city: "Chittorgarh",
        category: "Fort",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900",
        description: "Chittorgarh Fort is a UNESCO World Heritage Site and one of India's largest historical fort complexes.",
        history: "Chittorgarh Fort was a major Mewar stronghold and is associated with important episodes in Rajput history.",
        architecture: "A vast hilltop fort complex with gates, palaces, temples, reservoirs and memorial towers.",
        openingHours: "Commonly listed visiting hours are around 9:30 AM to 5:00 PM. Confirm current timings locally.",
        entryFee: "Ticket rates and vehicle charges may apply and can change. Check the official ticket counter for current rates.",
        bestTime: "October to March. Allow several hours to explore the extensive complex.",
        thingsToSee: "Vijay Stambh, Kirti Stambh, Rana Kumbha Palace, Padmini Palace and historic temples.",
        howToReach: "The fort is around 6 km from Chittorgarh city and can be reached by taxi, auto-rickshaw or local transport.",
        travelTips: "The site is spread over a large area. Carry water, plan transport between monuments and wear comfortable shoes."
    },

    {
        id: 10,
        name: "Vijay Stambh",
        city: "Chittorgarh",
        category: "Historical",
        image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=900",
        description: "Vijay Stambh is a famous victory tower built by Rana Kumbha inside Chittorgarh Fort.",
        history: "Vijay Stambh was commissioned by Mewar ruler Rana Kumbha in the 15th century to commemorate a military victory.",
        architecture: "A nine-storey victory tower decorated with carved figures, inscriptions and detailed stonework.",
        openingHours: "It is within Chittorgarh Fort. Follow the fort's current visiting hours and local access rules.",
        entryFee: "Access is covered by the applicable Chittorgarh Fort ticket where required. Confirm current charges at the entrance.",
        bestTime: "October to March, preferably in the morning.",
        thingsToSee: "The carved exterior, sculptural details and the tower's setting within the fort complex.",
        howToReach: "Located inside Chittorgarh Fort and reached by road from the city, followed by a short walk.",
        travelTips: "Respect barriers and conservation instructions. Check whether the interior stairway is open to visitors."
    },

    {
        id: 11,
        name: "Nakki Lake",
        city: "Mount Abu",
        category: "Lake",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        description: "Nakki Lake is a scenic lake surrounded by hills and popular for boating and relaxing.",
        history: "Nakki Lake is a well-known lake in Mount Abu and is associated with local legends about its creation.",
        architecture: "A natural lake framed by the Aravalli hills, with promenades, viewpoints and boating facilities when operating.",
        openingHours: "The lakeside area is generally accessible during the day. Boating hours depend on local operations and weather.",
        entryFee: "There is generally no standard fee to walk around the lake. Boating and activities are separately charged.",
        bestTime: "October to March for pleasant weather. Early morning and sunset are popular.",
        thingsToSee: "Boating, Toad Rock viewpoint, lakeside walks and surrounding hill scenery.",
        howToReach: "Located in central Mount Abu and accessible by walking, taxi or auto-rickshaw.",
        travelTips: "Confirm boating availability, follow safety instructions and avoid littering around the lake."
    },

    {
        id: 12,
        name: "Dilwara Jain Temples",
        city: "Mount Abu",
        category: "Religious",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
        description: "Dilwara Jain Temples are renowned for their detailed marble carvings and remarkable architecture.",
        history: "The Dilwara Jain Temples were built between the 11th and 13th centuries and are important pilgrimage sites for the Jain community.",
        architecture: "The temples are celebrated for intricate white-marble carvings, carved ceilings, pillars and detailed ornamental work.",
        openingHours: "Visitor access is subject to temple schedules and worship requirements. Check current visitor timings before travelling.",
        entryFee: "Visitor rules and charges, if any, can vary. Confirm current arrangements with the temple authorities.",
        bestTime: "October to March is comfortable for travel to Mount Abu. Visit during permitted visitor hours.",
        thingsToSee: "Vimal Vasahi and Luna Vasahi temples, marble ceilings, carved pillars and detailed sculptures.",
        howToReach: "Located a short drive from central Mount Abu and accessible by taxi or local transport.",
        travelTips: "Follow strict photography, footwear and dress rules. Maintain silence and respect worshippers."
    },

    {
        id: 13,
        name: "Ajmer Sharif Dargah",
        city: "Ajmer",
        category: "Religious",
        image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=900",
        description: "Ajmer Sharif Dargah is a renowned Sufi shrine dedicated to Khwaja Moinuddin Chishti.",
        history: "Ajmer Sharif Dargah is the shrine of the Sufi saint Khwaja Moinuddin Chishti, who lived in Ajmer in the 12th and 13th centuries.",
        architecture: "A revered shrine complex with gateways, courtyards, domes and the celebrated white-marble tomb area.",
        openingHours: "The shrine is visited throughout the day, but access to specific areas and ceremonies follows local schedules.",
        entryFee: "Entry to the shrine is generally free. Donations and optional services are voluntary.",
        bestTime: "October to March is more comfortable. Early morning may be less crowded outside major occasions.",
        thingsToSee: "The main shrine, courtyards, historic gates, devotional traditions and nearby Dargah Bazaar.",
        howToReach: "Located in Ajmer's old city and reached on foot from nearby drop-off points. Local traffic restrictions may apply.",
        travelTips: "Dress modestly, cover your head if requested, follow security instructions and expect large crowds during Urs."
    },

    {
        id: 14,
        name: "Ana Sagar Lake",
        city: "Ajmer",
        category: "Lake",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900",
        description: "Ana Sagar Lake is a historic artificial lake in Ajmer, offering beautiful waterfront views.",
        history: "Ana Sagar Lake was created in the 12th century under the direction of Arnoraja, a ruler of the Chauhan dynasty.",
        architecture: "A historic artificial lake with embankments, landscaped surroundings and the marble Baradari pavilions built during the Mughal period.",
        openingHours: "The public lakeside areas are generally accessible during the day. Individual attractions may have separate timings.",
        entryFee: "There is generally no standard fee for viewing the lake. Boating or other activities may have separate charges.",
        bestTime: "October to March, especially early morning and evening.",
        thingsToSee: "The lake views, Daulat Bagh gardens, marble Baradari pavilions and sunset scenery.",
        howToReach: "Located in Ajmer and accessible by taxi, auto-rickshaw and local transport.",
        travelTips: "Check boating availability, keep the waterfront clean and use designated walking areas."
    }

];


// ========================================
// 3. HOTELS DATA
// ========================================

let hotels = [

    {
        id: 1,
        name: "Rambagh Palace",
        city: "Jaipur",
        price: "Luxury",
        rating: "5 Star",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
        description: "A luxurious heritage hotel with royal architecture."
    },

    {
        id: 2,
        name: "Taj Lake Palace",
        city: "Udaipur",
        price: "Luxury",
        rating: "5 Star",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
        description: "A beautiful luxury hotel situated on Lake Pichola."
    },

    {
        id: 3,
        name: "Umaid Bhawan Palace",
        city: "Jodhpur",
        price: "Luxury",
        rating: "5 Star",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
        description: "A grand palace hotel known for its royal hospitality."
    },

    {
        id: 4,
        name: "Suryagarh",
        city: "Jaisalmer",
        price: "Luxury",
        rating: "5 Star",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900",
        description: "A luxury desert-inspired hotel in Jaisalmer."
    },

    {
        id: 5,
        name: "Hadoti Palace",
        city: "Bundi",
        price: "Luxury",
        rating: "3 Star",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
        description: "A comfortable heritage-style hotel in Bundi, offering a pleasant stay for visitors exploring the historic city."
    },

    {
        id: 6,
        name: "Castle Bijaipur",
        city: "Chittorgarh",
        price: "Luxury",
        rating: "Heritage",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
        description: "A heritage property near Chittorgarh, known for its traditional architecture and peaceful surroundings."
    },

    {
        id: 7,
        name: "Hotel Hillock",
        city: "Mount Abu",
        price: "Luxury",
        rating: "4 Star",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
        description: "A popular hotel in Mount Abu offering comfortable accommodation and a relaxing atmosphere."
    },

    {
        id: 8,
        name: "Cama Rajputana Club Resort",
        city: "Mount Abu",
        price: "Luxury",
        rating: "Heritage",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900",
        description: "A heritage-style resort surrounded by greenery, offering a peaceful holiday experience."
    },

    {
        id: 9,
        name: "The Royal Melange",
        city: "Ajmer",
        price: "Mid Range",
        rating: "3 Star",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
        description: "A comfortable hotel in Ajmer suitable for visitors exploring the city's famous attractions."
    },

    {
        id: 10,
        name: "Hotel Embassy",
        city: "Ajmer",
        price: "Mid Range",
        rating: "3 Star",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
        description: "A convenient accommodation option for travellers visiting Ajmer and nearby tourist attractions."
    },

    {
        id: 11,
        name: "Bundi Vilas",
        city: "Bundi",
        price: "Mid Range",
        rating: "Heritage",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
        description: "A heritage-style accommodation in Bundi offering a traditional atmosphere and city views."
    },

    {
        id: 12,
        name: "Hotel Padmini",
        city: "Chittorgarh",
        price: "Mid Range",
        rating: "3 Star",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900",
        description: "A convenient stay option for tourists visiting the historic attractions of Chittorgarh."
    }

];


// ========================================
// 4. RESTAURANTS DATA
// ========================================

let restaurants = [

    {
        id: 1,
        name: "Chokhi Dhani",
        city: "Jaipur",
        category: "Traditional Rajasthani",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
        description: "Experience traditional Rajasthani food and village-style hospitality."
    },

    {
        id: 2,
        name: "Ambrai Restaurant",
        city: "Udaipur",
        category: "Indian Cuisine",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
        description: "Enjoy dining with beautiful views of Lake Pichola."
    },

    {
        id: 3,
        name: "Gypsy Restaurant",
        city: "Jodhpur",
        category: "Rajasthani Cuisine",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900",
        description: "Discover delicious local Rajasthani dishes."
    },

    {
        id: 4,
        name: "Desert Boy's Dhani",
        city: "Jaisalmer",
        category: "Traditional Food",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
        description: "Experience traditional desert hospitality and local cuisine."
    },

    {
        id: 5,
        name: "Tom & Jerry Restaurant",
        city: "Bundi",
        category: "Indian Cuisine",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
        description: "A casual dining option in Bundi where visitors can enjoy a variety of Indian dishes."
    },

    {
        id: 6,
        name: "Pratap Palace Restaurant",
        city: "Chittorgarh",
        category: "Indian Cuisine",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
        description: "Enjoy Indian meals and traditional flavours while exploring the historic city of Chittorgarh."
    },

    {
        id: 7,
        name: "Arbuda Restaurant",
        city: "Mount Abu",
        category: "Vegetarian Cuisine",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900",
        description: "A popular dining spot in Mount Abu offering vegetarian food and local favourites."
    },

    {
        id: 8,
        name: "Mango Masala",
        city: "Mount Abu",
        category: "Indian Cuisine",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
        description: "Enjoy a variety of Indian dishes in a comfortable dining atmosphere."
    },

    {
        id: 9,
        name: "Honeydew Restaurant",
        city: "Ajmer",
        category: "Multi Cuisine",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
        description: "A dining option in Ajmer serving a selection of Indian and multi-cuisine dishes."
    },

    {
        id: 10,
        name: "Mango Restaurant",
        city: "Ajmer",
        category: "Indian Cuisine",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
        description: "A casual restaurant option for visitors looking to enjoy Indian food in Ajmer."
    },

    {
        id: 11,
        name: "Lake View Restaurant",
        city: "Bundi",
        category: "Traditional Cuisine",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900",
        description: "A restaurant-style dining option where visitors can enjoy traditional Indian meals."
    },

    {
        id: 12,
        name: "Rajasthani Bhojnalaya",
        city: "Chittorgarh",
        category: "Rajasthani Cuisine",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
        description: "Enjoy traditional Rajasthani flavours and local-style meals."
    }

];


// ========================================
// 5. WEBSITE INFORMATION
// ========================================

const websiteInfo = {

    name: "Rajasthan City Guide Portal",

    tagline: "Explore | Experience | Enjoy Rajasthan",

    description: "A tourism information portal that helps visitors explore Rajasthan cities, tourist places, hotels and restaurants.",

    email: "info@rajasthanguide.com",

    location: "Rajasthan, India"

};


// ========================================
// 6. LOAD ADMIN DATA FROM LOCALSTORAGE
// ========================================

// Merge default information into saved records
// without removing records created through Admin Panel.

function loadSavedData(storageKey, defaultData) {

    try {

        const savedData = localStorage.getItem(storageKey);

        if (!savedData) {
            return defaultData;
        }

        const parsedData = JSON.parse(savedData);

        if (!Array.isArray(parsedData)) {
            return defaultData;
        }

        return parsedData.map(savedItem => {

            const defaultItem = defaultData.find(item =>
                String(item.id) === String(savedItem.id)
            );

            // Default details fill missing fields.
            // Admin-saved values take priority.

            return defaultItem
                ? { ...defaultItem, ...savedItem }
                : savedItem;

        });

    } catch (error) {

        console.error("Unable to load saved data:", storageKey, error);

        return defaultData;

    }

}


// Apply saved Admin Panel data

cities = loadSavedData("rajasthanCities", cities);

places = loadSavedData("rajasthanPlaces", places);

hotels = loadSavedData("rajasthanHotels", hotels);

restaurants = loadSavedData("rajasthanRestaurants", restaurants);
