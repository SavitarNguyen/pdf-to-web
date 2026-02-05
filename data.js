// SAT Practice Test 1 - Complete Test Data
const testData = {
    testInfo: {
        title: "SAT Practice Test 1",
        source: "Barron's Digital SAT Study Guide Premium",
        totalSections: 4
    },

    sections: [
        {
            id: "section1_module1",
            name: "Section 1, Module 1: Reading and Writing",
            timeLimit: 32 * 60, // 32 minutes in seconds
            totalQuestions: 27,
            questions: [
                {
                    id: 1,
                    type: "multiple-choice",
                    question: "The boss said to ________. The rain made the work impossible, and half the materials hadn't been delivered on time. He was too frustrated to think!",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "do what you can" },
                        { id: "B", text: "start the work" },
                        { id: "C", text: "appreciate the sunlight" },
                        { id: "D", text: "call it a day" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 2,
                    type: "multiple-choice",
                    question: "Emily had ________ about being invited to Kayla's house. The last time they hung out it hadn't gone very well. In fact, Emily had stormed out angrily after Kayla made some rude comments.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "detainments" },
                        { id: "B", text: "territories" },
                        { id: "C", text: "reservations" },
                        { id: "D", text: "anticipation" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 3,
                    type: "multiple-choice",
                    question: "The basic engineering degrees—mechanical, electrical, chemical, and civil—are consistently ranked in the top ten degrees in terms of ________ after graduation. As such, someone who wants to earn a high salary in a job after graduation may find an engineering degree to be a good fit.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "expenditure" },
                        { id: "B", text: "compensation" },
                        { id: "C", text: "enterprises" },
                        { id: "D", text: "reimbursement" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 4,
                    type: "multiple-choice",
                    question: "The issue is that car testers just don't use female dummies. The female dummy was first requested by a dummy company in the 1980s and wasn't incorporated into tests by the National Highway Safety and Traffic Administration (NHSTA) until 2003. That female dummy is not adjusted in any way to make up for the difference in shape and composition between men and women—it is just a miniaturized model of the male dummy. In fact, it is so ________ that it only represents the smallest 5 percent of women. In addition, it is only used as a passenger in testing, never as a driver.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "augmented" },
                        { id: "B", text: "built up" },
                        { id: "C", text: "scaled down" },
                        { id: "D", text: "abbreviated" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 5,
                    type: "multiple-choice",
                    question: "Psychological researchers should be more modest about the certainty of data that involves human behavior. After all, human behavior is more difficult to ________ measure than criteria that other scientific fields assess, like temperature or velocity.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "impulsively" },
                        { id: "B", text: "subjectively" },
                        { id: "C", text: "irrationally" },
                        { id: "D", text: "objectively" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 6,
                    type: "multiple-choice",
                    passage: "Nobody wants to feel easily influenced. Yet, I beg you to hear me out: advertising is everywhere because it works. U.S. companies spend an annual $70 billion in television ads, and this is before we take a look at other mediums of advertising like radios, magazines, website cookies, and even social media \"sponsored\" ads.",
                    question: "Which choice best describes the function of the underlined sentence in the text as a whole?",
                    choices: [
                        { id: "A", text: "To explain the process by which advertising is created" },
                        { id: "B", text: "To critique corporations for misleading, unethical practices" },
                        { id: "C", text: "To give concrete evidence to illustrate the expanse of advertising" },
                        { id: "D", text: "To demonstrate instances when consumers feel consciously manipulated" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 7,
                    type: "multiple-choice",
                    passage: "The following text is from Walt Whitman's 1891 poem \"A Promise to California.\" The poem was written in the aftermath of the U.S. Civil War when the country was trying to heal its emotional wounds.\n\nA promise to California,\nAlso to the great Pastoral Plains, and for Oregon:\nSojourning east a while longer, soon I travel toward you, to remain, to teach robust American love;\nFor I know very well that I and robust love belong among you, inland, and along the Western Sea;\nFor These States tend inland, and toward the Western Sea—and I will also.",
                    question: "Which choice best states the main purpose of the text?",
                    choices: [
                        { id: "A", text: "It outlines how with the skilled narrator's leadership the United States will gain new territory." },
                        { id: "B", text: "It draws a comparison between how just as the United States has spread, so will the narrator's love spread." },
                        { id: "C", text: "It compares the geographic and economic features of several U.S. states." },
                        { id: "D", text: "It sketches a plan for national harmony amidst an ongoing bloody conflict." }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 8,
                    type: "multiple-choice",
                    passage: "The following text is adapted from F. Scott Fitzgerald's 1920 novel This Side of Paradise. The novel opens with the following character introduction of Fitzgerald's semi-autobiographical protagonist, Amory Blaine.\n\n\"Amory.\"\n\"Yes, Beatrice.\" (Such a quaint name for his mother; she encouraged it.)\n\"Dear, don't think of getting out of bed yet. I've always suspected that early rising in early life makes one nervous. Clothilde is having your breakfast brought up.\"\n\"All right.\"\n\"I am feeling very old to-day, Amory,\" she would sigh, her face a rare cameo of pathos, her voice exquisitely modulated, her hands as facile as Bernhardt's. \"My nerves are on edge—on edge. We must leave this terrifying place to-morrow and go searching for sunshine.\"",
                    question: "Amory's relationship with his mother is best described as",
                    choices: [
                        { id: "A", text: "traditionally pious." },
                        { id: "B", text: "unusually friendly." },
                        { id: "C", text: "blatantly disrespectful." },
                        { id: "D", text: "cold and distant." }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 9,
                    type: "multiple-choice",
                    passage: "An English professor analyzes the 1917 poem titled \"The River Merchant's Life: A Letter\" by Li Bai, translated by Ezra Pound. The professor claims that the poem emphasizes the narrator's desire for reunification with her departed husband: __________",
                    question: "Which quotation from the poem most effectively illustrates the claim?",
                    choices: [
                        { id: "A", text: "\"While my hair was still cut straight across my forehead / I played about the front gate, pulling flowers.\"" },
                        { id: "B", text: "\"Lowering my head, I looked at the wall. / Called to, a thousand times, I never looked back.\"" },
                        { id: "C", text: "\"You went into far Ku-to-en, by the river of swirling eddies, / And you have been gone five months.\"" },
                        { id: "D", text: "\"If you are coming down through the narrows of the river, / Please let me know beforehand, / And I will come out to meet you.\"" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 10,
                    type: "multiple-choice",
                    table: {
                        title: "Table 1",
                        headers: ["Crop", "Yield (Unit/Acre)", "Nitrogen Removal (Pounds/Acre)"],
                        rows: [
                            ["Barley", "40", "30"],
                            ["Corn", "50", "35"],
                            ["Soybeans", "30", "103"],
                            ["Wheat", "40", "42"],
                            ["Corn Silage", "15", "116"],
                            ["Grass-Legume Hay", "2", "87"]
                        ],
                        source: "All data is sourced from the University of Delaware, Nitrogen Removal by Delaware Crops."
                    },
                    passage: "In general, crop rotation is fairly simple. In one year, a nitrogen-fixing plant, like a legume, will be planted. These crops deposit nitrogen into the soil. The following year a nitrogen-depleting crop should be planted and will thrive. This process can be repeated with different crops, all of which will either fix or remove nitrogen. For example, after planting a legume in a field for a growing season, a farmer would be well advised to plant ________.",
                    question: "Which choice most effectively uses data from the graph to complete the example?",
                    choices: [
                        { id: "A", text: "barley, because it has a relatively high rate of nitrogen removal" },
                        { id: "B", text: "corn silage, because it has a relatively high rate of nitrogen removal" },
                        { id: "C", text: "corn, because it has a relatively low rate of nitrogen removal" },
                        { id: "D", text: "wheat, because it has a relatively low rate of nitrogen removal" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 11,
                    type: "multiple-choice",
                    passage: "The following is an adaptation of remarks given by Don Evans (the secretary of commerce under George W. Bush) as part of a panel at an economics conference in December of 2004. Note: A tort is a type of lawsuit.\n\nI was in Missouri this last year, and I had a chance to really see up close and personal how [increased costs from healthcare lawsuits are] impacting the health care industry. I talked to a David Carpenter, who is the CEO of North Kansas City Hospital, and what he told me was that there had been 30 doctors that had moved from Missouri to Kansas because Kansas had, indeed, passed tort reform and had put some caps in place. So, you see it happening all across America, where doctors are moving around and trying to find a more friendly environment.",
                    question: "Which of the following findings, if true, would best support Evans's overall argument as presented in the text?",
                    choices: [
                        { id: "A", text: "A survey of medical doctors indicated that 85% of them prefer to work close to the community of patients they treat." },
                        { id: "B", text: "Cities with unlimited caps on business lawsuit payouts had 15% overall greater life satisfaction among residents than cities that limited such payouts." },
                        { id: "C", text: "States with tort reforms in place saw 20% more businesses relocate to their territories than states without such reforms." },
                        { id: "D", text: "Medical practices are 30% more likely to move to states with populations in excess of 10,000,000 residents." }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 12,
                    type: "multiple-choice",
                    passage: "\"An Encounter\" is part of James Joyce's 1914 short story collection, Dubliners. A young, unnamed narrator searches for release from the constraints of daily routine. An English student claims that the narrator's willingness to follow the intellectual requirements of his school could best be described as \"half-hearted: __________\"",
                    question: "Which quotation from \"An Encounter\" most effectively illustrates this claim?",
                    choices: [
                        { id: "A", text: "\"Everyone was incredulous when it was reported that he had a vocation for the priesthood. Nevertheless it was true.\"" },
                        { id: "B", text: "\"This page or this page? This page? Now, Dillon, up! 'Hardly had the day'... Go on! What day? 'Hardly had the day dawned'... Have you studied it? What have you there in your pocket?\"" },
                        { id: "C", text: "\"I'm surprised at boys like you, educated, reading such stuff. I could understand it if you were... National School boys. Now, Dillon, I advise you strongly, get at your work or...\"" },
                        { id: "D", text: "\"But when the restraining influence of the school was at a distance I began to hunger again for wild sensations, for the escape which those chronicles of disorder alone seemed to offer me.\"" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 13,
                    type: "multiple-choice",
                    passage: "Many studies suggest that while exercising and having a healthy diet can drastically reduce the concentration of cholesterol in our blood, genes do play a crucial role in an individual's risk of cardiovascular disease. The strong role genes play in cholesterol processing is seen in bears, especially polar bears. Polar bears are among the most fat-obsessed members of the animal kingdom, yet they do not experience any cardiovascular complications. About half of a polar bear's weight is fat and its blood cholesterol levels are high enough that they would cause serious cardiovascular disease in humans; even so, ________",
                    question: "Which choice most logically completes the text?",
                    choices: [
                        { id: "A", text: "polar bears have a varied diet despite the harsh environment in which they live." },
                        { id: "B", text: "heart attacks are not a concern for polar bears." },
                        { id: "C", text: "polar bears are equally susceptible to cardiac issues." },
                        { id: "D", text: "cardiovascular disease remains a leading cause of death." }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 14,
                    type: "multiple-choice",
                    passage: "As Mendeleev assembled the periodic table, he had noticed several gaps in the pattern of properties which—cleverly—he hypothesized to be areas held by yet undiscovered elements. Apart from reserving space on the table for these elements, he went so far as to predict not only their existence, but their chemical properties as well. Several years later, the spectroscopic discovery of one of these elements—specifically gallium—and the confirmation of Mendeleev's predictions caused the popularity of his theory to skyrocket, and ________",
                    question: "Which choice most logically completes the text?",
                    choices: [
                        { id: "A", text: "his contemporaries allowed Mendeleev a limited degree of credit for his work." },
                        { id: "B", text: "applications to anatomical and zoological research naturally followed." },
                        { id: "C", text: "Mendeleev's scientific curiosity finally found an outlet." },
                        { id: "D", text: "the periodic table quickly became a standard fixture in the study of chemistry." }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 15,
                    type: "multiple-choice",
                    passage: "Birdfeeders attract birds, but they also attract foragers like squirrels and chipmunks. There are several methods for keeping them away from feeders; a common one is putting the feeder on a tall pole at least five feet away from bushes and trees and adding a ________",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "baffle; a cone-shaped device that prevents squirrels from climbing the pole." },
                        { id: "B", text: "baffle: a cone-shaped device that prevents—squirrels from climbing the pole." },
                        { id: "C", text: "baffle (a cone-shaped device that prevents squirrels from climbing the pole)." },
                        { id: "D", text: "baffle, a cone-shaped device, that prevents squirrels from climbing the pole." }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 16,
                    type: "multiple-choice",
                    passage: "In a situation where CPR is being administered in a public space, oftentimes no one calls medics because they assume someone else already ________",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "has." },
                        { id: "B", text: "have had." },
                        { id: "C", text: "have." },
                        { id: "D", text: "are." }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 17,
                    type: "multiple-choice",
                    passage: "Today, the concept of the high school rock band ________ yet students still have lofty dreams of making a career out of something equally improbable: social media.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "is out of a bit of style," },
                        { id: "B", text: "is of style out a bit," },
                        { id: "C", text: "style is a bit out of," },
                        { id: "D", text: "is a bit out of style," }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 18,
                    type: "multiple-choice",
                    passage: "The possibility of becoming a physician assistant or a nurse practitioner allows students to become health care professionals who ________ people without the rigors of medical school and the associated student debt.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "helps" },
                        { id: "B", text: "helping" },
                        { id: "C", text: "helped" },
                        { id: "D", text: "help" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 19,
                    type: "multiple-choice",
                    passage: "Rodents only make up a portion of a ________ Servals will also use their large ears to listen carefully for the flutter of bird wings overhead or the buzz of an insect nearby.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "serval's diet." },
                        { id: "B", text: "servals diets." },
                        { id: "C", text: "servals' diet." },
                        { id: "D", text: "serval's diets'." }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 20,
                    type: "multiple-choice",
                    passage: "Schrödinger posited the issue of when superposition collapses into reality—when multiple occupying states simultaneously ________ one or the other.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "becomes" },
                        { id: "B", text: "become" },
                        { id: "C", text: "have becoming" },
                        { id: "D", text: "had becoming" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 21,
                    type: "multiple-choice",
                    passage: "Even in his short life, Cannon managed to make an enduring difference. ________ In his wake, Native American art was refreshed, moving away from strict rules that had governed traditional forms and into a new space where artists could be more expressive by using traditional styles and concepts while incorporating modern ideas and inspirations.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "Art historians trace the resurgence and change; in Native American art to a movement that started with Cannon." },
                        { id: "B", text: "Art historians trace the resurgence, and change in Native American art to a movement that started with Cannon." },
                        { id: "C", text: "Art historians trace the resurgence and change in Native American art to a movement that started with Cannon." },
                        { id: "D", text: "Art historians trace the resurgence and change in Native American art—to a movement—that started with Cannon." }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 22,
                    type: "multiple-choice",
                    passage: "Melodies are so loved that people will hum them even when they are trying to concentrate on other things. Beats are so universally loved that babies will dance to them, and hard-of-hearing people will seek out their vibrations. ________ in music. Humans, since the very beginning of our species, have used them to express joy, sadness, heartache, love, and pain.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "These two things (the melodical notes and the beats), come together" },
                        { id: "B", text: "These two things the melodical notes and the beats, come together" },
                        { id: "C", text: "These two things—the melodical notes and the beats—come together" },
                        { id: "D", text: "These two things—the melodical notes and the beats, come together" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 23,
                    type: "multiple-choice",
                    passage: "Technology has transformed how job seekers should present their qualifications to prospective employers. ________ the old paper resume needed to be concise and fit within the scope of one or two pages, your online career profile can be much more thorough.",
                    question: "Which choice completes the text with the most logical transition?",
                    choices: [
                        { id: "A", text: "Whereas" },
                        { id: "B", text: "Since" },
                        { id: "C", text: "Because" },
                        { id: "D", text: "Moreover" }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 24,
                    type: "multiple-choice",
                    passage: "Working class families will continue to buy only in neighborhoods where they can afford homes, and where home values are unpredictable. ________ they will face further financial instability; meanwhile, the privileged few who can afford to purchase real estate in New York, Chicago, London, and so on, will see their returns peak.",
                    question: "Which choice completes the text with the most logical transition?",
                    choices: [
                        { id: "A", text: "Unexpectedly," },
                        { id: "B", text: "Paradoxically," },
                        { id: "C", text: "In contrast," },
                        { id: "D", text: "Hence," }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 25,
                    type: "multiple-choice",
                    passage: "While conducting research, a student took these notes:\n\n• Gyoja monks, also known as Marathon monks, are a Buddhist group in Japan.\n• Each monk, over seven years, walks around 27,000 miles, generally at a rate of 25 miles per day for months on end.\n• Toward the end of the seven years, the monks will walk up to 52 miles per day.\n• The grueling physical demands of completing this task on little food or sleep often proves to be fatal—only around 50 monks have completed the task in the past 135 years.\n• This challenge of prayer, meditation, and physical discipline, when completed, leads to the monk being known as a living saint.",
                    question: "The student wants to emphasize the physical demands of being a Gyoja monk. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
                    choices: [
                        { id: "A", text: "The Gyoja monks walk up to an incredible 52 miles per day on very little food and sleep." },
                        { id: "B", text: "Gyoja monks sometimes walk about 25 miles per day, a task that many people might find challenging." },
                        { id: "C", text: "Those who want to become Gyoja monks must dedicate seven straight years of their lives to this challenge." },
                        { id: "D", text: "While the spiritual introspection might be psychologically burdensome, the public recognition makes the work worthwhile." }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 26,
                    type: "multiple-choice",
                    passage: "While researching a topic, a student has taken the following notes:\n\n• The type of springs used in the seating surface of furniture impacts comfort and durability.\n• Furniture constructed with eight-way hand-tied coil springs can be expected to be extremely durable and very comfortable to sit on.\n• Eight-way hand-tied coil springs involve a labor-intensive fabrication process.\n• Sinuous springs are more common than eight-way hand-tied coil springs.\n• Sinuous springs have a wide range of costs due to flexibility in the quality of the materials used.",
                    question: "The student wants to make a generalization about the makeup of typical furniture. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
                    choices: [
                        { id: "A", text: "Since most consumers seek to maximize comfort, it is more likely that coil springs would be found in a typical piece of furniture than would sinuous springs." },
                        { id: "B", text: "Most pieces of furniture are made using a labor-intensive crafting process." },
                        { id: "C", text: "It is more likely that the springs in an everyday piece of furniture are sinuous than coil." },
                        { id: "D", text: "Both sinuous and coil springs are found throughout the components of typical furniture, from the backs to the seats." }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 27,
                    type: "multiple-choice",
                    passage: "While researching a topic, a student has taken the following notes:\n\n• Offshore wind farms are an increasingly viable source of renewable energy.\n• These wind farms are typically located on the surface of the ocean near coastal cities.\n• The average wind speed offshore tends to be higher than on land since there are fewer geographical obstacles to wind gusts.\n• Wind farms can often be placed relatively close to major coastal urban areas, thereby reducing the distance needed for electricity transmission.\n• While wind farms offshore are promising, increased research should be done to minimize the maintenance costs for these facilities.",
                    question: "The student wants to point out a reason why an offshore wind farm would be better than a land-based wind farm. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
                    choices: [
                        { id: "A", text: "Since offshore wind farms provide the possibility of renewable energy, builders should utilize them instead of land-based wind farms." },
                        { id: "B", text: "Given the higher typical wind speeds offshore, offshore wind farms are more sensible than land-based ones." },
                        { id: "C", text: "The convenience of having the source of electricity closer to major urban areas makes land-based wind farms more promising than offshore ones." },
                        { id: "D", text: "The higher maintenance costs associated with offshore wind farms make them less viable than land-based ones." }
                    ],
                    correctAnswer: "B"
                }
            ]
        },
        {
            id: "section1_module2",
            name: "Section 1, Module 2: Reading and Writing",
            timeLimit: 32 * 60,
            totalQuestions: 27,
            questions: [
                {
                    id: 1,
                    type: "multiple-choice",
                    passage: "We rarely pause mid-recipe to consider the chemistry of cooking, but understanding the chemical reactions occurring in our food will help us to become better cooks. Isn't that some food for thought?",
                    question: "As used in the text, what does the phrase \"some food for thought\" most nearly mean?",
                    choices: [
                        { id: "A", text: "An appetizing situation" },
                        { id: "B", text: "A next step for researchers" },
                        { id: "C", text: "A plan for actionable change" },
                        { id: "D", text: "Something worth considering" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 2,
                    type: "multiple-choice",
                    passage: "Despite the wide applicability of the ABC-X model, like any other theory, it has faced critiques of its usefulness. One of the major critiques is its focus on serious stressor events and inaccessibility to smaller, everyday stressors. Another ________ is its inability to consider how multiple stressors may affect the current stressor situation.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "drawback" },
                        { id: "B", text: "assessment" },
                        { id: "C", text: "trauma" },
                        { id: "D", text: "rumination" }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 3,
                    type: "multiple-choice",
                    passage: "Tests should operate as an assessment of what is practiced daily inside the classroom. Classroom teachers who teach to well-written standards ________ that students are prepared for the next grade level.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "assure" },
                        { id: "B", text: "insure" },
                        { id: "C", text: "ensure" },
                        { id: "D", text: "reassure" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 4,
                    type: "multiple-choice",
                    passage: "A folklorist may enter a city or village or subculture and begin to participate in that population's day-to-day life. Possibly, they may end up studying a story, a joke, a dance, a dish, or even a child's game—an apparently trivial practice that, when looked at closely, turns out to be quite ________.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "insignificant" },
                        { id: "B", text: "substantive" },
                        { id: "C", text: "imbecilic" },
                        { id: "D", text: "exuberant" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 5,
                    type: "multiple-choice",
                    passage: "In the 1990s, amidst concern for its effect on wildlife, DDT was largely banned; bedbugs slowly began their comeback. By 2010 their numbers were spiking. Because of a huge increase in personal travel since the last time the bugs were an issue, they spread faster than ever. Laundromats, hotels, and libraries became ________ for transmission. Bug eggs can get tucked into suitcases when traveling, or into books that you check out from the library. In communal living areas (like apartment buildings), they can crawl from one apartment to another as they look for human hosts on which to feed.",
                    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
                    choices: [
                        { id: "A", text: "agents" },
                        { id: "B", text: "excursions" },
                        { id: "C", text: "hygienics" },
                        { id: "D", text: "meanderings" }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 6,
                    type: "multiple-choice",
                    passage: "Studies show that younger children are much better suited to learn multiple languages at one time, with the effects reaching from elevated attentiveness to enhanced musical abilities. According to the Cornell Language Acquisition Lab, elementary language learners are 70% more likely to reach an intermediate level of communication compared to those who begin in high school. The incorporation of multiple language study at an early age creates more culturally aware students, but it results in more measurable impacts as well: students who study language before the age of 10—when brain capacity is at its highest—test better in all core subjects, including English, Reading, and Math. Greater cognitive development encourages exceptional creativity and divergent thinking.",
                    question: "Which choice best states the main purpose of the text?",
                    choices: [
                        { id: "A", text: "To convince the reader to study a specific world language to become more culturally aware" },
                        { id: "B", text: "To provide an evidence-based argument in favor of early learning of multiple languages" },
                        { id: "C", text: "To suggest a curriculum for graduate-level studies in multiple language acquisition" },
                        { id: "D", text: "To argue that the biological obstacles to learning language at an early age are difficult to overcome" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 7,
                    type: "multiple-choice",
                    passage: "Text 1\n\nFilm star Charlie Chaplain was much more than a mere entertainer. In his 1939 film The Great Dictator, Chaplin delivers an impassioned speech in which he condemns dictators, prejudice, and xenophobia. Knowing the historical context, Chaplin was clearly making a commentary on Hitler, Mussolini, and fascism. This speech is widely regarded as one of the most powerful performances in film history, which is rather ironic—Chaplin was famous as a silent film star, after all.\n\nText 2\n\nStephen Spielberg is a master of the close-up—nearly every Spielberg film features an extended close-up on a wide-eyed, shocked face experiencing awe or terror. Some critics find this technique manipulative, alleging that this technique suggests that the audience should likewise respond with shock or awe at the events onscreen, even if such a response has not been emotionally \"earned\" by the scene. But what some call a cheap trick, others call engaging cinema.",
                    question: "Based on the texts, what would the \"critics\" in Text 2 most likely say about Chaplin's impassioned speech as described in Text 1?",
                    choices: [
                        { id: "A", text: "The emotional response it evokes is well earned." },
                        { id: "B", text: "It is overly focused on political activism." },
                        { id: "C", text: "Without a vocal accompaniment, a silent film cannot be poignant." },
                        { id: "D", text: "Attempts to prompt a visceral reaction to what is on the screen are unwarranted." }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 8,
                    type: "multiple-choice",
                    passage: "The following text is from Willa Cather's 1918 novel My Ántonia.\n\nWhen Jim was still an obscure young lawyer, struggling to make his way in New York, his career was suddenly advanced by a brilliant marriage. Genevieve Whitney was the only daughter of a distinguished man. Her marriage with young Burden was the subject of sharp comment at the time. It was said she had been brutally jilted by her cousin, Rutland Whitney, and that she married this unknown man from the West out of bravado. She was a restless, headstrong girl, even then, who liked to astonish her friends.",
                    question: "Based on the text, the narrator likely believes that Jim married his wife",
                    choices: [
                        { id: "A", text: "out of a love for her intellect." },
                        { id: "B", text: "because of professional ambition." },
                        { id: "C", text: "due to his sincere love for her." },
                        { id: "D", text: "given her sympathy for his poverty." }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 9,
                    type: "multiple-choice",
                    passage: "The following text is adapted from Octave Uzanne's 1894 work \"The End of Books.\" In this story, a group of gentlemen gathers after dinner to discuss what they think the future holds. Eventually they come to the topic of the future of books and the following monologue is given by one of the group.\n\nIf by books you are to be understood as referring to our innumerable collections of paper, printed, sewed, and bound in a cover announcing the title of the work, I own to you frankly that I do not believe (and the progress of electricity and modern mechanism forbids me to believe) that Gutenberg's invention can do otherwise than sooner or later fall into desuetude as a means of current interpretation of our mental products.\n\nPrinting... which has changed the destiny of Europe, and which, especially during the last two centuries, has governed opinion through the book, the pamphlet, and the newspaper—printing, which since 1436 has reigned despotically over the mind of man, is, in my opinion, threatened with death by the various devices for registering sound which have lately been invented, and which little by little will go to perfection.",
                    question: "Based on the text, the narrator believes that the impact of printing on history up to the time period when the article was written could be described as",
                    choices: [
                        { id: "A", text: "extremely significant." },
                        { id: "B", text: "largely irrelevant." },
                        { id: "C", text: "indisputably oppressive." },
                        { id: "D", text: "uniformly militaristic." }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 10,
                    type: "multiple-choice",
                    passage: "Author Mary Shelly composed a novel called The Last Man in 1826. The narrator of this story suggests that the greatest obstacle to his father's success is an inability to follow through on his commitments: __________",
                    question: "Which quotation from The Last Man most effectively illustrates the claim?",
                    choices: [
                        { id: "A", text: "\"During the short years of thoughtless youth, he was adored by the high-bred triflers of the day, nor least by the youthful sovereign.\"" },
                        { id: "B", text: "\"The fiend of gambling, which fully possessed [my father], made his good resolutions transient, his promises vain.\"" },
                        { id: "C", text: "\"With the quick sensibility peculiar to his temperament, he perceived his power in the brilliant circle to be on the wane.\"" },
                        { id: "D", text: "\"The king married; and the haughty princess of Austria, who became, as queen of England, the head of fashion, looked with harsh eyes on his defects, and with contempt on the affection her royal husband entertained for him.\"" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 11,
                    type: "multiple-choice",
                    table: {
                        title: "Tornado Time of Occurrence — Entire U.S.",
                        subtitle: "Data Years 1950 to 2010",
                        xLabel: "Local Time of Day Expressed in a 24-Hour Clock",
                        yLabel: "Number of Occurrences",
                        description: "A graph showing tornado occurrences throughout the day, with peak activity during afternoon/evening hours"
                    },
                    passage: "Figure 1: U.S. Tornado Averages by Month 1991-2010\n\nFigure 2: [Bar chart showing monthly tornado averages with May having the highest count]\n\nMeteorologists in the Northern Hemisphere hypothesize that by observing the most common conditions in which a tornado might form, they can better predict the likelihood of tornado creation. With this knowledge in place, meteorologists can build public awareness about the increased possibility of tornadoes during certain conditions, helping citizens become more aware of potential danger. Given the meteorologists' goal, they would be well-served to inform the public that there is an increased likelihood of tornado formation at ________",
                    question: "Which choice most effectively uses data from the table to complete the statement?",
                    choices: [
                        { id: "A", text: "midday in the summer." },
                        { id: "B", text: "nighttime in the fall." },
                        { id: "C", text: "sunset in the springtime." },
                        { id: "D", text: "sunrise in the winter." }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 12,
                    type: "multiple-choice",
                    passage: "\"The Social Contract\" is a 1763 treatise of political philosophy by Jean-Jacques Rousseau. During the unsettled time in which the work was written, Rousseau advocated social cohesion. In fact, the central tenet of the social contract is that man must give himself entirely to the state to ensure social order: __________",
                    question: "Which quotation from \"The Social Contract\" most effectively illustrates the claim?",
                    choices: [
                        { id: "A", text: "\"Man was born free, but everywhere he is in chains. This man believes that he is the master of others, and still he is more of a slave than they are.\"" },
                        { id: "B", text: "\"This is the fundamental problem; the social contract offers a solution to it.\"" },
                        { id: "C", text: "\"And so it follows that each individual immediately recovers his primitive rights and natural liberties whenever any violation of the social contract occurs and thereby loses the contractual freedom for which he renounced them.\"" },
                        { id: "D", text: "\"The individual member alienates himself totally to the whole community together with all his rights.\"" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 13,
                    type: "multiple-choice",
                    chart: {
                        title: "30-Year Fixed Rate Mortgage Average in the United States",
                        xLabel: "Year (2017-2021)",
                        yLabel: "Percent",
                        source: "Freddie Mac, 30-Year Fixed Rate Mortgage Average in the United States [MORTGAGE30US], retrieved from FRED, Federal Reserve Bank of St. Louis; https://fred.stlouisfed.org/series/MORTGAGE30US, June 22, 2021."
                    },
                    passage: "Economists have observed that during times of economic recession, central banks tend to lower interest rates to help make the cost of having loans less expensive. Since interest payments comprise a major component of any loan, lowering interest rates will help consumers save money. If consumers can save money on interest, they have more money available to purchase goods and services, thereby stimulating the economy and helping the country emerge successfully from a recession. Economists hypothesize that in the relatively recent recession that started in early 2020, interest rates on a variety of loan products would decrease: ________",
                    question: "Which choice most effectively uses data from the chart to support the economists' hypothesis?",
                    choices: [
                        { id: "A", text: "While the U.S. mortgage rate is relatively low by historical standards, it stayed fairly constant during the duration of the recession." },
                        { id: "B", text: "The interest rate on U.S. 30-year fixed mortgages rose to as high as 3.7% in the aftermath of the recession." },
                        { id: "C", text: "U.S. 30-year fixed mortgage rates, for example, generally decreased throughout 2020 to a five year low of less than 3 percent." },
                        { id: "D", text: "Mortgage payments for the average American homebuyer increased in the immediate aftermath of the recent recession." }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 14,
                    type: "multiple-choice",
                    passage: "An area in southern Ohio has been undergoing construction for the past two decades. New apartment complexes are replacing the forests that used to cover that area. Surprisingly, researchers have found that a type of bird, Species X, has been growing in population over that same period. Group 1 hypothesizes that the growth is due to detrimental environmental changes in another area, causing Species X to move from their preferred area into southern Ohio. Group 2 hypothesizes that the new landscape of southern Ohio is more suitable for Species X, leading more of them to move into the new area.",
                    question: "Which finding, if true, would most directly support Group 2's hypothesis?",
                    choices: [
                        { id: "A", text: "Areas in northern Ohio have undergone widespread tree clearing over the past two decades, making it necessary for Species X to find a new habitat." },
                        { id: "B", text: "Species X preferred habitat is along the edges of tree lines, so with all the fragmentation of land, there are more edges." },
                        { id: "C", text: "The number of natural predators of Species X in southern Ohio has increased in recent years due to reintroduction of some predators to the wild." },
                        { id: "D", text: "Over the past two decades, there has been an increase in river-based pollutants throughout the southern Ohio region." }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 15,
                    type: "multiple-choice",
                    passage: "The mite reproductive process causes significant distress to bee colonies since the mites themselves reproduce within a bee colony. The female mite plants herself into the brood cells of the honeycomb where the queen has laid an egg. The cell is then sealed as the egg hatches and the larva grows. During that time, the female mite lays her eggs on the larva so that when the new bee emerges from the cell to join the workforce, it already has mites and is in a weakened state. Since worker bees alike can't see into the capped cell, no one knows how many of the capped cells are infested, and once the cell is uncapped, several more mites can harm the colony. This reproduction method makes the mites very difficult to get rid of as, at any given time, ________",
                    question: "Which choice most logically completes the text?",
                    choices: [
                        { id: "A", text: "the queen bee will have the resilience to overcome any infestation that manifests." },
                        { id: "B", text: "the number of worker bees in a colony exceeds the number of drone bees." },
                        { id: "C", text: "a beekeeper can utilize thermal imagery to detect the presence of mites in the cells." },
                        { id: "D", text: "there are more mites breeding in capped cells that mite treatments may not reach." }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 16,
                    type: "multiple-choice",
                    passage: "Originating in13th-century Japan, haikus were originally used as openings for longer poems called renga poems. But it wasn't until Matsuo Bashō redefined haiku poetry that it ________ what it is today.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "becoming" },
                        { id: "B", text: "becomed" },
                        { id: "C", text: "became" },
                        { id: "D", text: "becomes" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 17,
                    type: "multiple-choice",
                    passage: "When taking out a loan, the fine print is key. It is important to understand the differences between fixed ________ throughout the term of the loan, and adjustable interest rates, which can change over time.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "interest rates, that remain constant" },
                        { id: "B", text: "interest rates, which remain constant" },
                        { id: "C", text: "interest rates which remain constant" },
                        { id: "D", text: "interest rates; remain constant" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 18,
                    type: "multiple-choice",
                    passage: "After the varnish is removed, repair can finally begin. New varnish can be applied and, before it dries, new paint can be mixed into the varnish on damaged areas to replace damaged paint. This method ________ for the old paint to be preserved under the varnish, but for the painting to have a \"face lift\" and look like new on the surface.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "allowed" },
                        { id: "B", text: "would of allowed" },
                        { id: "C", text: "will have allowed" },
                        { id: "D", text: "allows" }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 19,
                    type: "multiple-choice",
                    passage: "For most students, social media is just a part of life. ________ inundated with pictures and videos from \"influencers\" who appear to live lavish lifestyles and pay for it through sponsorships and ad revenues that come from having a large social media following.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "Regardless of what platform they're on; they are" },
                        { id: "B", text: "Regardless of what platform their on they are" },
                        { id: "C", text: "Regardless of what platform they're on, they are" },
                        { id: "D", text: "Regardless, of what platform there on their" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 20,
                    type: "multiple-choice",
                    passage: "The layperson merely associates Newton with gravity and laws of motion, and Einstein with relativity and mass-energy equivalence, failing to understand the magnitude of ________ contribution.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "either scientist's" },
                        { id: "B", text: "either scientists'" },
                        { id: "C", text: "each scientists" },
                        { id: "D", text: "each scientists'" }
                    ],
                    correctAnswer: "A"
                },
                {
                    id: 21,
                    type: "multiple-choice",
                    passage: "For the duration of the expedition, Commerson and Baretaud aboard two different ships called the Boudeuse and the Étoile. During their trip, they went to the city of Montevideo, Uruguay; ________ and New Ireland, in the present-day Papua New Guinea.",
                    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
                    choices: [
                        { id: "A", text: "the city of Rio de Janeiro, Brazil" },
                        { id: "B", text: "the city of Rio de Janeiro: Brazil" },
                        { id: "C", text: "the city of Rio de Janeiro, Brazil;" },
                        { id: "D", text: "the city, of Rio de Janeiro Brazil," }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 22,
                    type: "multiple-choice",
                    passage: "Sweden's aggressive new policies during the Great Depression came with a price tag, particularly from its massive investment in public works projects. ________ creating a large federal deficit, in 1934 Sweden became the first country to fully emerge from the Depression, and foreign creditors were quickly recompensed.",
                    question: "Which choice completes the text with the most logical transition?",
                    choices: [
                        { id: "A", text: "Despite" },
                        { id: "B", text: "For" },
                        { id: "C", text: "By" },
                        { id: "D", text: "With" }
                    ],
                    correctAnswer: "C"
                },
                {
                    id: 23,
                    type: "multiple-choice",
                    passage: "Humorism held medical discovery back for centuries at a time when the pure sciences were preparing for a renaissance; it established a systemic insularity in the field that cut medicine off from discoveries in biology, chemistry, and physics, and generated a remarkably long-lived illusion of comprehensiveness that categorically rejected revision and innovation. ________ humorism was a far more persistent enemy of medical science than was superstition because it wore the guise of naturalism.",
                    question: "Which choice completes the text with the most logical transition?",
                    choices: [
                        { id: "A", text: "Somewhat" },
                        { id: "B", text: "In contrast," },
                        { id: "C", text: "Further," },
                        { id: "D", text: "Because of this," }
                    ],
                    correctAnswer: "D"
                },
                {
                    id: 24,
                    type: "multiple-choice",
                    passage: "When people understand the idea of time and diversification, they need one final thing to help them be successful in the marketplace: a sense of calm. Panic buying and selling is never a good idea. If an account was started early and properly diversified, ________ severe market downturns should not incite panic. Instead, clear-thinking investors will see that the market will correct; rather than \"selling low,\" investors wait for the upswing (and maybe longer) in order to see the payout on their investments.",
                    question: "Which choice completes the text with the most logical transition?",
                    choices: [
                        { id: "A", text: "thus" },
                        { id: "B", text: "even" },
                        { id: "C", text: "so" },
                        { id: "D", text: "while" }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 25,
                    type: "multiple-choice",
                    passage: "While conducting research, a student took these notes:\n\n• In addition to the well-known IQ (Intelligence Quotient), people also have varying levels of EQ (Emotional Quotient), SQ (Social Quotient), and AQ (Adversity Quotient).\n• People who develop IQ but not any emotional or social skills may struggle to succeed even if they are incredibly intelligent.\n• AQ is a measure of how well people bounce back from adversarial events.\n• A person without a degree of AQ may quickly give up in the face of adversity and may see failures as permanent situations instead of learning opportunities.\n• Parents should work to ensure that a variety of skills, not just academic prowess, are developed in early childhood.",
                    question: "The student wants to introduce the concept of AQ to an audience already familiar with the concept of IQ. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
                    choices: [
                        { id: "A", text: "In contrast to IQ, AQ examines the personal characteristic most important to personal success." },
                        { id: "B", text: "Unlike IQ, AQ is less focused on intelligence and more on personal grit when faced with adversity." },
                        { id: "C", text: "While people can succeed without AQ, it is impossible to do so without IQ." },
                        { id: "D", text: "Between IQ and AQ, AQ is more important to academic achievement." }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 26,
                    type: "multiple-choice",
                    passage: "While researching a topic, a student has taken the following notes:\n\n• There are many high- and low-tech ways to implement sustainable agriculture.\n• Stover mulching uses leftover plant material to regenerate the soil and reduce water run-off.\n• Genome editing of plants like rice can increase the efficiency with which the plant uses nutrients in the soil.\n• Silt traps prevent agricultural run-off from reaching vulnerable waterways.\n• Companion planting involves planting mutually beneficial crops closely to increase their success.",
                    question: "The student wants to suggest a low-tech way of implementing a sustainable agricultural practice. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
                    choices: [
                        { id: "A", text: "Factory manufacturing of silt traps can prevent river pollution." },
                        { id: "B", text: "When two companion plants are grown near one another, they both benefit." },
                        { id: "C", text: "Scientists should utilize gene editing to decrease fertilizer waste." },
                        { id: "D", text: "Stover mulch can potentially be turned into renewable biofuels for transportation." }
                    ],
                    correctAnswer: "B"
                },
                {
                    id: 27,
                    type: "multiple-choice",
                    passage: "While researching a topic, a student has taken the following notes:\n\n• There are different ethical theories about how to determine the morality of different actions.\n• Utilitarianism considers if the benefits of an action outweigh its costs—if they do, then the action is considered ethical.\n• Some summarize the idea behind utilitarianism as \"the ends justify the means.\"\n• Deontology is a competing ethical theory that considers actions to be ethical if they follow universal moral laws.\n• Deontologists argue that people should follow ethical rules like \"do not kill\" or \"do not steal,\" even if the costs to humanity outweigh the benefits; they believe following duty is more important than a cost-benefit analysis.",
                    question: "The student wants to give an example of an action that would be approved by a utilitarian but disapproved by a deontologist. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
                    choices: [
                        { id: "A", text: "A politician lies to secure higher office but implements helpful polices when elected." },
                        { id: "B", text: "A teacher strongly penalizes cheating, making students less likely to collaborate." },
                        { id: "C", text: "A mathematician makes a calculator error that results in a bridge collapsing." },
                        { id: "D", text: "A computer programmer creates a new programming language to enable improved virtual reality." }
                    ],
                    correctAnswer: "A"
                }
            ]
        }
    ],

    answerKey: {
        "section1_module1": {
            1: "D", 2: "C", 3: "B", 4: "C", 5: "D", 6: "C", 7: "D", 8: "B", 9: "D", 10: "B",
            11: "C", 12: "D", 13: "B", 14: "D", 15: "C", 16: "A", 17: "D", 18: "D", 19: "A", 20: "B",
            21: "C", 22: "C", 23: "A", 24: "D", 25: "A", 26: "C", 27: "B"
        },
        "section1_module2": {
            1: "D", 2: "A", 3: "C", 4: "B", 5: "A", 6: "B", 7: "D", 8: "B", 9: "A", 10: "B",
            11: "C", 12: "D", 13: "C", 14: "B", 15: "D", 16: "C", 17: "B", 18: "D", 19: "C", 20: "A",
            21: "C", 22: "C", 23: "D", 24: "B", 25: "B", 26: "B", 27: "A"
        }
    }
};

// Export for module usage (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = testData;
}
