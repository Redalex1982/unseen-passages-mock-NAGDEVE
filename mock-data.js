const MOCK_PASSAGES = [
  {
    id: "eng-1",
    section: "English Language",
    title: "The Quiet Work of Public Libraries",
    difficulty: "Moderate",
    sourceNote: "Original unseen passage in CLAT-style reading comprehension format.",
    passage: [
      "A public library is often described as a storehouse of books, but that description misses its quieter social function. In many towns, the library is one of the few indoor spaces where a person may sit without being expected to buy anything. Students revise there, elderly readers scan newspapers there, and workers between shifts use its tables as temporary islands of calm. In this sense, the library is less a warehouse than a civic promise: knowledge and shelter, for a few hours, without a price tag.",
      "The digital age has not made this promise obsolete. It has changed what must be included in it. When government forms, job applications, scholarship portals and medical appointments move online, access to the internet becomes a condition for access to public life. A library computer, therefore, is not a luxury. It is sometimes the only bridge between a citizen and a service that claims to be universal. This is why the most effective libraries now treat digital guidance as part of literacy. They do not merely provide machines; they help people learn how not to be intimidated by them.",
      "Critics argue that such work stretches libraries beyond their original purpose. But institutions survive not by preserving their furniture, but by preserving their reason for existing. If the reason is public learning, the tools may change without betraying the mission. The library that teaches a pensioner to download a certificate or a teenager to identify misinformation is doing what libraries have always done: reducing the distance between people and usable knowledge."
    ],
    questions: [
      {
        q: "Which statement best captures the main idea of the passage?",
        options: [
          "Public libraries remain useful because they adapt their mission of public learning to new social needs.",
          "Public libraries should stop lending books and focus only on digital services.",
          "Digital technology has made public libraries unnecessary in most towns.",
          "Libraries are mainly important because they provide free shelter."
        ],
        answer: 0,
        explanation: "The passage argues that libraries remain valuable by adapting tools while preserving public learning."
      },
      {
        q: "The phrase 'civic promise' most nearly means:",
        options: [
          "a legal contract made by a municipality",
          "a public commitment to accessible knowledge and space",
          "a private assurance given by library members",
          "a guarantee that every book will be available"
        ],
        answer: 1,
        explanation: "The phrase refers to the library's public role: knowledge and space without a price tag."
      },
      {
        q: "According to the passage, why are library computers sometimes essential?",
        options: [
          "They replace the need for trained librarians.",
          "They provide access to online services linked with public life.",
          "They allow libraries to charge higher membership fees.",
          "They help preserve old books digitally."
        ],
        answer: 1,
        explanation: "The passage mentions government forms, job applications, portals and appointments moving online."
      },
      {
        q: "Which of the following would the author most likely agree with?",
        options: [
          "An institution can change its tools without changing its deeper purpose.",
          "Libraries should avoid helping users with technology.",
          "The original purpose of libraries was limited to storing books.",
          "Digital services are useful only for young people."
        ],
        answer: 0,
        explanation: "The last paragraph explicitly supports changing tools while preserving mission."
      },
      {
        q: "The tone of the passage is best described as:",
        options: ["dismissive", "nostalgic and hostile", "reflective and supportive", "satirical"],
        answer: 2,
        explanation: "The author reflects on libraries and supports their evolving public role."
      }
    ]
  },
  {
    id: "eng-2",
    section: "English Language",
    title: "Restoring a Painting",
    difficulty: "Moderate",
    sourceNote: "Original unseen passage inspired by arts-and-culture comprehension patterns.",
    passage: [
      "When a painting is restored, the public often imagines a dramatic rescue: a dark canvas becomes bright, a forgotten face returns, and applause follows. The actual labour is slower and more cautious. A restorer must first decide what belongs to the work and what belongs to time. Dust, varnish and accidental stains may hide the painter's intention; but age itself may have become part of the object's history. To clean too eagerly is to risk replacing conservation with vanity.",
      "This difficulty is not merely technical. It is ethical. A restorer acts between the artist and the viewer, yet has no right to become more visible than either. Every solvent, every brushstroke and every decision about colour carries an argument about authenticity. Should a missing patch be filled so the viewer experiences the whole image, or left incomplete so the wound remains honest? Different schools answer differently, but all serious restoration begins with humility.",
      "The best restoration, therefore, is sometimes almost invisible. It does not announce that it has improved the painting. It allows the painting to speak more clearly while leaving room for its age, damage and journey. The restorer's success lies not in making the old object look new, but in helping the viewer see why it endured."
    ],
    questions: [
      {
        q: "What is the central concern of the passage?",
        options: [
          "The commercial value of restored paintings",
          "The balance between repair, authenticity and restraint in restoration",
          "The superiority of modern art over older art",
          "The need to make old paintings look new"
        ],
        answer: 1,
        explanation: "The passage focuses on careful restoration and the ethical restraint required."
      },
      {
        q: "Why does the author say restoration is ethical?",
        options: [
          "Because restorers must obey criminal law while working",
          "Because decisions can alter how authenticity is presented to viewers",
          "Because restored paintings are always sold in public auctions",
          "Because only moral paintings deserve restoration"
        ],
        answer: 1,
        explanation: "The author connects restoration choices with authenticity and representation."
      },
      {
        q: "The word 'vanity' in the first paragraph most nearly means:",
        options: ["careful scholarship", "excessive desire for impressive appearance", "legal ownership", "historical accuracy"],
        answer: 1,
        explanation: "Cleaning too eagerly may prioritize appearance over conservation."
      },
      {
        q: "Which option best describes the restorer's ideal role?",
        options: [
          "To dominate the original artist's style",
          "To make every painting look recently created",
          "To clarify the painting without erasing its history",
          "To remove all signs of age"
        ],
        answer: 2,
        explanation: "The final paragraph says restoration should help the painting speak while leaving room for age."
      },
      {
        q: "The passage suggests that an incomplete patch may sometimes be left visible because:",
        options: [
          "restorers are not skilled enough to repair it",
          "viewers dislike complete paintings",
          "visible damage can honestly reflect the object's history",
          "museums are legally forbidden to fill gaps"
        ],
        answer: 2,
        explanation: "The author frames the missing patch as a question of honesty about the painting's wound."
      }
    ]
  },
  {
    id: "ca-1",
    section: "Current Affairs",
    title: "Artificial Intelligence and Public Accountability",
    difficulty: "Moderate",
    sourceNote: "Original passage on a contemporary issue; questions are answerable from the passage.",
    passage: [
      "Governments across the world are experimenting with artificial intelligence in welfare delivery, policing, traffic management and public health. The attraction is easy to understand. Automated systems promise speed, consistency and the ability to process more information than a human office can handle in a day. But public administration is not a factory line. A decision about a pension, a scholarship or a risk score may affect dignity, liberty and livelihood. When such decisions are assisted by algorithms, citizens need more than efficiency; they need accountability.",
      "Accountability in this context has at least three parts. First, people should know when an automated system has influenced a decision. Second, there must be a meaningful route to challenge an incorrect or unfair outcome. Third, public bodies should be able to explain the broad reasons for using a system, even if every technical detail cannot be disclosed. Without these safeguards, automation can make power harder to question. A clerk who makes an error can be asked to reconsider. A closed model that simply produces a score can become a wall.",
      "The debate is not between technology and democracy. It is between hidden technology and responsible technology. If designed carefully, AI can help identify leakages, improve response time and make services more accessible. But convenience cannot be the only measure of success. In public systems, the test is whether technology makes the state more answerable to people, not merely more efficient at processing them."
    ],
    questions: [
      {
        q: "Which concern is central to the passage?",
        options: [
          "AI systems consume too much electricity.",
          "Public use of AI must include transparency and challenge mechanisms.",
          "Governments should never use AI for any purpose.",
          "AI is useful only in private companies."
        ],
        answer: 1,
        explanation: "The passage repeatedly emphasizes accountability, notice and challenge."
      },
      {
        q: "According to the passage, accountability requires all except:",
        options: [
          "knowledge that automation influenced a decision",
          "a route to challenge unfair outcomes",
          "broad explanation for using the system",
          "publication of every line of technical code in all cases"
        ],
        answer: 3,
        explanation: "The passage says every technical detail may not be disclosed."
      },
      {
        q: "The phrase 'can become a wall' implies that a closed model may:",
        options: [
          "make decisions easier to contest",
          "prevent citizens from understanding or challenging decisions",
          "physically block entry into public offices",
          "improve democratic participation"
        ],
        answer: 1,
        explanation: "The wall metaphor describes opacity and difficulty in questioning power."
      },
      {
        q: "Which is the author's position on technology and democracy?",
        options: [
          "They are necessarily opposed.",
          "Technology should replace democracy.",
          "Responsible technology can support public goals if accountable.",
          "Democracy is irrelevant to welfare delivery."
        ],
        answer: 2,
        explanation: "The author says the debate is hidden versus responsible technology."
      },
      {
        q: "Which value is presented as insufficient by itself?",
        options: ["Efficiency", "Accountability", "Transparency", "Dignity"],
        answer: 0,
        explanation: "The passage says convenience and efficiency cannot be the only measures."
      }
    ]
  },
  {
    id: "ca-2",
    section: "Current Affairs",
    title: "Climate Finance and Fair Transitions",
    difficulty: "Moderate",
    sourceNote: "Original current-affairs passage in CLAT-style format.",
    passage: [
      "Climate negotiations often turn on a simple but difficult question: who should pay for change? Wealthy countries industrialised while emitting large quantities of greenhouse gases. Developing countries, many of which contributed far less historically, now face pressure to grow without repeating the same carbon-heavy path. The idea of climate finance attempts to address this imbalance. It asks richer countries and institutions to support mitigation, adaptation and loss-related needs in poorer and more vulnerable regions.",
      "The phrase sounds technical, but its consequences are practical. Finance may fund solar grids, flood-resilient roads, early-warning systems, drought-resistant agriculture or relocation after extreme weather. Yet disputes continue over whether funds are new or merely relabelled aid, whether they arrive as grants or loans, and whether vulnerable communities can access them without complex procedures. A loan for rebuilding after a cyclone may help in the short term but can deepen debt in the long term.",
      "A fair transition therefore requires more than announcements. It requires predictable money, local participation and attention to workers whose livelihoods depend on high-emission industries. If a coal town is told to shut down without alternative employment, the policy may be green in appearance but unjust in experience. Climate action succeeds when it reduces emissions while also recognising unequal responsibility and unequal capacity."
    ],
    questions: [
      {
        q: "The passage mainly discusses:",
        options: [
          "why all countries have identical climate duties",
          "the fairness concerns behind climate finance and transitions",
          "why climate change is not linked to economic policy",
          "the need to stop all industrial activity immediately"
        ],
        answer: 1,
        explanation: "The passage focuses on payment, unequal responsibility, finance and fair transitions."
      },
      {
        q: "Which example is not mentioned as a possible use of climate finance?",
        options: ["Solar grids", "Flood-resilient roads", "Space exploration", "Early-warning systems"],
        answer: 2,
        explanation: "Space exploration is not listed in the passage."
      },
      {
        q: "Why may loans be problematic for vulnerable countries?",
        options: [
          "They always reduce emissions immediately.",
          "They may increase long-term debt even while helping short-term recovery.",
          "They are easier to access than grants.",
          "They remove the need for adaptation."
        ],
        answer: 1,
        explanation: "The passage explicitly warns that loans can deepen debt."
      },
      {
        q: "A policy is 'green in appearance but unjust in experience' when it:",
        options: [
          "reduces emissions while ignoring affected livelihoods",
          "creates employment in renewable sectors",
          "uses local participation",
          "recognises unequal responsibility"
        ],
        answer: 0,
        explanation: "The coal town example shows the danger of ignoring workers."
      },
      {
        q: "Which pair best reflects the final sentence?",
        options: [
          "speed and secrecy",
          "emissions reduction and fairness",
          "loans and litigation",
          "technology and tourism"
        ],
        answer: 1,
        explanation: "The passage links emissions reduction with responsibility and capacity."
      }
    ]
  },
  {
    id: "leg-1",
    section: "Legal Reasoning",
    title: "Reasonable Restrictions and Public Order",
    difficulty: "Moderate",
    sourceNote: "Original legal reasoning passage; apply only the principles stated here.",
    passage: [
      "A constitutional democracy protects speech because disagreement is necessary for self-government. However, no right operates in complete isolation from the rights of others. A law may impose a restriction on speech if the restriction is authorised by law, pursues a legitimate aim such as public order, and is proportionate to that aim. Proportionality requires that the measure should be suitable for the aim, should impair the right as little as reasonably possible, and should not impose a burden greater than the public benefit.",
      "A mere possibility of disagreement or criticism is not enough to restrict speech. The state must show a close connection between the expression and the threatened harm. Peaceful criticism of a policy, even if sharp or unpopular, remains protected. Direct incitement to imminent violence may be restricted. A blanket ban on all meetings in a city will usually be harder to justify than a targeted order based on specific evidence of danger in a limited area.",
      "When applying these principles, the identity of the speaker is less important than the nature of the expression, the context and the likely consequences. Restrictions cannot be used to protect officials from embarrassment. They may be used to protect people from real and proximate threats to safety."
    ],
    questions: [
      {
        q: "A student group announces a peaceful march criticising a tax policy. The police ban it only because the criticism may embarrass officials. Under the passage, the ban is most likely:",
        options: ["valid because criticism of tax policy is never protected", "invalid because embarrassment is not a legitimate basis", "valid because all marches disturb traffic", "valid if the officials are senior"],
        answer: 1,
        explanation: "Restrictions cannot be used merely to protect officials from embarrassment."
      },
      {
        q: "A speaker urges a crowd to attack a nearby office immediately. A narrow order stops that speech. The order is likely:",
        options: ["invalid because all speech is absolute", "valid because direct incitement to imminent violence may be restricted", "invalid because the speaker is a private person", "valid only if it bans all future meetings in the city"],
        answer: 1,
        explanation: "The passage permits restriction of direct incitement to imminent violence."
      },
      {
        q: "Which factor is least relevant under the passage?",
        options: ["nature of expression", "context", "likely consequences", "speaker's popularity as a celebrity"],
        answer: 3,
        explanation: "The passage says identity is less important than expression, context and consequences."
      },
      {
        q: "A city bans every public meeting for two months after one violent incident in one neighbourhood, without further evidence. The strongest objection is:",
        options: ["the ban may not be proportionate or narrowly tailored", "public order is never a legitimate aim", "meetings are not speech", "the law must always prefer blanket bans"],
        answer: 0,
        explanation: "The passage contrasts blanket bans with targeted orders based on specific evidence."
      },
      {
        q: "Under the passage, proportionality does not require:",
        options: ["suitability", "minimal reasonable impairment", "balance between burden and benefit", "complete absence of any public criticism"],
        answer: 3,
        explanation: "Proportionality does not require silencing all criticism."
      }
    ]
  },
  {
    id: "leg-2",
    section: "Legal Reasoning",
    title: "Void and Voidable Consent",
    difficulty: "Moderate",
    sourceNote: "Original legal reasoning passage based on contract principles.",
    passage: [
      "A contract requires free consent. Consent is free when it is not caused by coercion, undue influence, fraud, misrepresentation or mistake as described by law. If consent is obtained by fraud or coercion, the agreement is generally voidable at the option of the party whose consent was so obtained. Voidable means that the affected party may choose to avoid the contract, but the contract is not automatically treated as non-existent from the beginning.",
      "A void agreement is different. It creates no enforceable legal obligation. For example, an agreement to do an act forbidden by law is void. A contract made by a person who lacks legal capacity may also be void depending on the rule applicable. Courts distinguish between void and voidable agreements because the remedy differs. In a voidable contract, the innocent party's election matters. In a void agreement, neither side can demand performance as a legal right.",
      "Not every false statement makes a contract voidable. The statement must be material and must have induced consent. If a buyer independently verifies the facts and does not rely on the seller's statement, avoidance may not be available on that ground. The law protects consent, but it also asks whether the alleged defect actually caused the agreement."
    ],
    questions: [
      {
        q: "A seller knowingly lies about a machine's age, and the buyer relies on it while contracting. Under the passage, the contract is most likely:",
        options: ["voidable at the buyer's option", "automatically void from the beginning", "valid with no remedy in all cases", "criminal but never civil"],
        answer: 0,
        explanation: "Fraud inducing consent generally makes the contract voidable for the affected party."
      },
      {
        q: "An agreement to perform an act forbidden by law is:",
        options: ["void", "voidable only by the wrongdoer", "always enforceable", "valid if written"],
        answer: 0,
        explanation: "The passage states that agreements to do forbidden acts are void."
      },
      {
        q: "Which statement best distinguishes void from voidable?",
        options: [
          "Voidable agreements are always illegal; void agreements are always legal.",
          "Void agreements create no enforceable obligation; voidable contracts may be avoided by the affected party.",
          "Void and voidable mean exactly the same thing.",
          "Void contracts become valid after one month."
        ],
        answer: 1,
        explanation: "This is the distinction stated in the second paragraph."
      },
      {
        q: "A buyer hears a false statement but checks the records independently and contracts based on the records. Can the buyer avoid the contract only because of the statement?",
        options: ["Yes, because every false statement is enough.", "No, because reliance and inducement are missing.", "Yes, because contracts never require reliance.", "No, because fraud is not recognised."],
        answer: 1,
        explanation: "The passage requires materiality and inducement."
      },
      {
        q: "In a voidable contract, whose election matters most?",
        options: ["the party whose consent was improperly obtained", "the party who committed the fraud", "a stranger to the contract", "the local police in every case"],
        answer: 0,
        explanation: "Voidable means avoidable at the option of the affected party."
      }
    ]
  },
  {
    id: "leg-3",
    section: "Legal Reasoning",
    title: "Environmental Harm and Precaution",
    difficulty: "Moderate",
    sourceNote: "Original legal reasoning passage on environmental principles.",
    passage: [
      "Environmental law often deals with uncertainty. Scientific proof may arrive slowly, while ecological damage may become irreversible quickly. The precautionary principle responds to this difficulty. Where an activity creates a serious risk of environmental harm, lack of complete scientific certainty should not by itself be a reason to postpone preventive measures. The principle does not ban every risky activity. It asks decision-makers to examine the seriousness of harm, available alternatives and safeguards before allowing the activity.",
      "Another principle is polluter pays. A person or enterprise that causes pollution should bear the cost of preventing, controlling or remedying the damage. This principle shifts the burden away from the public. It would be unfair if a factory earned profit while nearby residents and the state paid for cleaning contaminated water.",
      "The two principles may operate together. Precaution helps before harm becomes severe; polluter pays helps allocate costs when harm occurs or when safeguards are needed. In applying them, authorities should avoid both extremes: careless permission that ignores ecological risk, and mechanical prohibition that ignores evidence and feasible safeguards."
    ],
    questions: [
      {
        q: "A proposed chemical plant has a credible risk of contaminating groundwater, though scientists disagree on exact probability. Under the precautionary principle:",
        options: ["authorities must ignore the risk until certainty is complete", "lack of complete certainty should not alone delay preventive measures", "all factories must be banned permanently", "only residents must pay for safeguards"],
        answer: 1,
        explanation: "The first paragraph states the precautionary principle directly."
      },
      {
        q: "The polluter pays principle means:",
        options: ["the public must always fund cleanup", "the polluting person or enterprise should bear prevention or remediation costs", "pollution is never allowed in any degree", "residents must prove profit before cleanup"],
        answer: 1,
        explanation: "The passage defines polluter pays in those terms."
      },
      {
        q: "Which approach does the passage reject?",
        options: ["examining safeguards", "considering seriousness of harm", "careless permission and mechanical prohibition", "allocating costs to polluters"],
        answer: 2,
        explanation: "The final sentence rejects both extremes."
      },
      {
        q: "If a factory profits while residents pay to clean water it polluted, this violates:",
        options: ["polluter pays", "audi alteram partem", "stare decisis", "caveat emptor"],
        answer: 0,
        explanation: "The example appears in the polluter pays paragraph."
      },
      {
        q: "Precaution primarily helps:",
        options: ["after every court appeal is over", "before harm becomes severe or irreversible", "only after pollution is fully measured", "only in contract disputes"],
        answer: 1,
        explanation: "The principle is designed for uncertainty before irreversible damage."
      }
    ]
  },
  {
    id: "leg-4",
    section: "Legal Reasoning",
    title: "Privacy, Consent and Data",
    difficulty: "Moderate",
    sourceNote: "Original legal reasoning passage on data protection principles.",
    passage: [
      "Privacy in the digital environment is not limited to secrecy. It includes meaningful control over personal information. Consent is one way to protect that control, but consent must be informed, specific and freely given. A user who is forced to accept unrelated data collection to access an essential service may not have given genuinely free consent. Similarly, a long notice written so obscurely that an ordinary user cannot understand it weakens the value of consent.",
      "Data minimisation is another safeguard. An organisation should collect only the data reasonably necessary for the stated purpose. If an app needs a phone number to deliver a service, it does not automatically need access to the user's location, contact list and photographs. Purpose limitation requires that data collected for one stated purpose should not be used for an unrelated purpose without a proper legal basis.",
      "These principles do not prevent all data use. They require discipline. The more sensitive the information and the greater the imbalance between the user and the collector, the stronger the justification should be. Digital convenience should not quietly become a licence for unlimited surveillance."
    ],
    questions: [
      {
        q: "According to the passage, privacy includes:",
        options: ["only secrecy", "meaningful control over personal information", "a ban on every digital service", "automatic consent to all data use"],
        answer: 1,
        explanation: "The first sentence expands privacy beyond secrecy."
      },
      {
        q: "Consent is weakened when:",
        options: ["it is informed and specific", "the notice is obscure and hard for ordinary users to understand", "the user has a real choice", "the purpose is clearly stated"],
        answer: 1,
        explanation: "The passage criticises obscure notices."
      },
      {
        q: "An app collects photos and contacts though it only needs a phone number for delivery. This mainly violates:",
        options: ["data minimisation", "res judicata", "strict liability", "adverse possession"],
        answer: 0,
        explanation: "Data minimisation requires collecting only reasonably necessary data."
      },
      {
        q: "Purpose limitation means:",
        options: ["data must never be collected", "data collected for one purpose should not be used for an unrelated purpose without proper basis", "all purposes are automatically valid", "users cannot withdraw from services"],
        answer: 1,
        explanation: "This is stated in the second paragraph."
      },
      {
        q: "The passage's final warning is against:",
        options: ["digital convenience becoming unlimited surveillance", "all forms of phone-based delivery", "users reading notices", "specific consent"],
        answer: 0,
        explanation: "The final sentence says convenience should not become a licence for surveillance."
      }
    ]
  },
  {
    id: "log-1",
    section: "Logical Reasoning",
    title: "Remote Work and Productivity",
    difficulty: "Moderate",
    sourceNote: "Original critical reasoning passage.",
    passage: [
      "A technology company found that employees working from home completed more assigned tickets per week than employees working in the office. Management concluded that remote work always increases productivity and decided to close most office spaces. The conclusion may be attractive, but it rests on a narrow measure. Ticket count does not capture mentoring, collaborative design, long-term planning or the hidden cost of delayed communication. It also ignores selection effects: employees allowed to work remotely may have been more experienced or assigned tasks easier to divide into tickets.",
      "None of this proves that remote work is ineffective. It shows only that the evidence is insufficient for a universal rule. A better policy would ask which tasks benefit from quiet individual focus, which require quick group feedback, and which employees need structured support. The strongest workplace policies are not slogans about location. They are designs that match work conditions with work needs."
    ],
    questions: [
      {
        q: "What is the main flaw in management's conclusion?",
        options: [
          "It relies on a narrow measure and generalises too broadly.",
          "It assumes remote employees never complete tickets.",
          "It proves that offices are always better.",
          "It ignores ticket count entirely."
        ],
        answer: 0,
        explanation: "The passage criticises both the narrow metric and universal conclusion."
      },
      {
        q: "Which finding would most strengthen management's conclusion?",
        options: [
          "Remote and office employees had similar tasks and experience, and remote workers performed better across several measures.",
          "Remote workers had easier tickets.",
          "Office workers mentored more juniors.",
          "Ticket count excludes long-term planning."
        ],
        answer: 0,
        explanation: "This addresses selection effects and the narrow-measure problem."
      },
      {
        q: "Which of the following is an alternative explanation mentioned in the passage?",
        options: ["remote employees may have been more experienced", "office chairs were expensive", "customers preferred remote workers", "management disliked offices"],
        answer: 0,
        explanation: "The passage mentions experience and task assignment as selection effects."
      },
      {
        q: "The author would most likely support:",
        options: ["one rule for all jobs", "a task-sensitive work policy", "closing offices without study", "ignoring collaboration"],
        answer: 1,
        explanation: "The second paragraph supports matching work conditions with work needs."
      },
      {
        q: "The statement 'None of this proves that remote work is ineffective' mainly serves to:",
        options: ["avoid the opposite overgeneralisation", "reject all evidence", "support closing offices", "deny selection effects"],
        answer: 0,
        explanation: "The author criticises the conclusion without claiming remote work fails."
      }
    ]
  },
  {
    id: "log-2",
    section: "Logical Reasoning",
    title: "Urban Transport Policy",
    difficulty: "Moderate",
    sourceNote: "Original logical reasoning passage.",
    passage: [
      "A city widened three major roads to reduce congestion. For two months, traffic moved faster. By the end of the year, congestion returned to its earlier level. Some officials argued that widening had failed because drivers behaved irrationally. Transport researchers offered a different explanation: when road space increases, some people who previously avoided driving may begin to drive, routes may change, and developers may build in ways that assume easier car access. The added capacity is gradually absorbed by new demand.",
      "This does not mean road improvements are always useless. It means congestion cannot be solved by capacity alone. Public transport reliability, parking policy, pedestrian safety, land use and pricing all influence travel choices. A city that treats congestion only as a shortage of road width may repeatedly create temporary relief followed by renewed pressure."
    ],
    questions: [
      {
        q: "The researchers' explanation is best described as:",
        options: ["induced demand", "criminal negligence", "direct democracy", "statutory interpretation"],
        answer: 0,
        explanation: "The passage describes new demand absorbing added road capacity."
      },
      {
        q: "Which observation best supports the researchers?",
        options: [
          "Car trips increased after the roads were widened.",
          "No new drivers used the widened roads.",
          "Congestion disappeared permanently.",
          "Public transport became free."
        ],
        answer: 0,
        explanation: "More car trips would show added capacity attracted demand."
      },
      {
        q: "The passage suggests congestion policy should be:",
        options: ["limited to road widening", "multi-factor and linked to travel choices", "based only on driver punishment", "unrelated to land use"],
        answer: 1,
        explanation: "The second paragraph lists multiple factors influencing travel."
      },
      {
        q: "Which assumption is criticised?",
        options: [
          "More road width alone can solve congestion.",
          "Public transport reliability matters.",
          "Land use affects travel choices.",
          "Temporary relief can occur after widening."
        ],
        answer: 0,
        explanation: "The author rejects capacity alone as a solution."
      },
      {
        q: "The phrase 'renewed pressure' refers to:",
        options: ["return of congestion", "fall in development", "absence of drivers", "end of road use"],
        answer: 0,
        explanation: "Renewed pressure follows temporary relief when capacity is absorbed."
      }
    ]
  },
  {
    id: "quant-1",
    section: "Quantitative Techniques",
    title: "Scholarship Applications",
    difficulty: "Moderate",
    sourceNote: "Original data interpretation set.",
    passage: [
      "A law school outreach programme received scholarship applications from four zones over two years. In 2025, North submitted 240 applications, South 180, East 150 and West 130. In 2026, North submitted 300, South 210, East 180 and West 160. The selection rate in 2026 was 20% for North, 25% for South, 30% for East and 15% for West. Each selected candidate received the same grant of Rs. 10,000.",
      "Use the data above to answer the questions. Unless stated otherwise, treat all percentages as exact."
    ],
    questions: [
      {
        q: "What was the total number of applications in 2026?",
        options: ["760", "800", "850", "900"],
        answer: 2,
        explanation: "300 + 210 + 180 + 160 = 850."
      },
      {
        q: "Which zone had the highest percentage increase in applications from 2025 to 2026?",
        options: ["North", "South", "East", "West"],
        answer: 0,
        explanation: "North increased by 60 on 240 = 25%, higher than South 16.67%, East 20%, West 23.08%."
      },
      {
        q: "How many candidates were selected from East in 2026?",
        options: ["45", "50", "54", "60"],
        answer: 2,
        explanation: "30% of 180 = 54."
      },
      {
        q: "What was the total grant amount for selected candidates from South in 2026?",
        options: ["Rs. 4,20,000", "Rs. 5,00,000", "Rs. 5,25,000", "Rs. 6,00,000"],
        answer: 2,
        explanation: "25% of 210 = 52.5; treating exact percentage gives Rs. 5,25,000."
      },
      {
        q: "Which zone had the lowest number of selected candidates in 2026?",
        options: ["North", "South", "East", "West"],
        answer: 3,
        explanation: "North 60, South 52.5, East 54, West 24. West is lowest."
      }
    ]
  }
];
