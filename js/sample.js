// Entirely fictional demo data. Companies, people and answers are for demonstration only.
window.SAMPLE = {
  interviews: [
 {
  "id": "DEMO-01",
  "role": "Chief Operating Officer (fictional)",
  "date": "2026-11-28",
  "consent": true,
  "audioDeleted": false,
  "demo": true,
  "approved": true,
  "answers": {
   "intro.purpose": "Yes, I agree.",
   "intro.energy": "Shaping new directions gives me energy. Chasing status reports drains me.",
   "R1.big": "At Northwind Example Systems we announced expansion into two new markets. The direction is clear, but ownership is not.",
   "R1.success": "We signed our first partner in the first new market.",
   "R1.blocked": "The second market stalled. Three of us thought someone else was leading it.",
   "R1.needed": "I want both markets producing revenue next year, but I have not set the first dated step for the second one.",
   "R2.big": "Sales sends a short handover note after the contract is signed.",
   "R2.success": "On one retail project a delivery lead joined before the offer was sent. It finished on time.",
   "R2.blocked": "On a logistics project, sales promised an integration nobody in delivery had reviewed. We slipped by six weeks.",
   "R3.big": "Developers use AI coding tools daily. Proposal drafting with AI is a pilot.",
   "R3.success": "The coding assistant is part of normal work in two teams.",
   "R3.blocked": "The proposal pilot has no baseline, so we cannot say whether it helps.",
   "R3.needed": "We need an owner for AI adoption and shared project data.",
   "R3.measure": "We track hours well. We do not track client outcomes.",
   "bariery.confirm": "I confirm all three barriers.",
   "bariery.rank": "Handover first, then expansion ownership, then outcome data.",
   "close.last": "People will support the change if they see who decides."
  },
  "ladders": {
   "B1": {
    "cause": "Delivery is not asked before the offer goes out.",
    "since": "It became visible on the logistics project this spring.",
    "rights": "The sales director sets the offer process. The CEO can change it.",
    "target": "A delivery review before every complex offer."
   },
   "B2": {
    "cause": "No single person was named for the second market."
   },
   "B3": {
    "cause": "Our systems were built around billing hours."
   }
  },
  "followUps": {
   "intro": 0,
   "R1": 0,
   "R2": 1,
   "R3": 1,
   "bariery": 0,
   "close": 0
  },
  "seconds": {
   "intro": 420,
   "R1": 630,
   "R2": 580,
   "R3": 740,
   "bariery": 810,
   "close": 300
  },
  "fields": {
   "otazky_pro_alignment": "Should delivery review complex offers before they are sent?",
   "ambition_1_5": "3",
   "ready_ai_1_5": "neověřeno",
   "ready_products_1_5": "neověřeno",
   "ready_pricing_1_5": "neověřeno",
   "big_picture": "The expansion direction is clear, but ownership is not. Sales can make promises delivery has not reviewed. AI is routine in parts of development, while other uses are not yet measured.",
   "paei_self": "Most energy: shaping new directions. Most draining: chasing status reports.",
   "paei_signals": "Working hypothesis, E signal: \"Shaping new directions gives me energy.\"",
   "open_questions": "How often do offers go out without a delivery review?",
   "ambition_1_5_reason": "The market goal is concrete and supported, but the second market has no dated first step.",
   "ready_ai_1_5_reason": "Routine use is described, but no measurement or accountable owner is evidenced.",
   "ready_products_1_5_reason": "New products and services were not covered with enough evidence.",
   "ready_pricing_1_5_reason": "Outcome-based pricing was not discussed."
  },
  "blockSummary": {
   "R1": {},
   "R2": {},
   "R3": {},
   "bariery": {}
  },
  "barriers": [
   {
    "barrier_id": "B1",
    "name": "Unreviewed sales promises",
    "zdroj_blok": "R2",
    "other_note": "",
    "symptom": "A logistics project slipped by six weeks.",
    "bezprostredni_pricina": "An integration was promised without delivery review.",
    "koren_hypoteza": "The offer process does not give delivery a say before commitment.",
    "citace": "sales promised an integration nobody in delivery had reviewed",
    "open_questions": "",
    "koren_typ": "rozhodovací_práva",
    "koren_overeni": "ano",
    "kategorie_hlavni": "propojení obchod–delivery",
    "kategorie_vedlejsi": "rozhodování",
    "stav_pro_workshop": "připraveno"
   },
   {
    "barrier_id": "B2",
    "name": "No owner for expansion",
    "zdroj_blok": "R1",
    "other_note": "",
    "symptom": "Work on the second market stalled.",
    "bezprostredni_pricina": "No single person was named.",
    "koren_hypoteza": "Expansion responsibilities are not assigned to a seat.",
    "citace": "Three of us thought someone else was leading it.",
    "open_questions": "Who can assign the owner?",
    "koren_typ": "struktura_a_křesla",
    "koren_overeni": "částečně",
    "kategorie_hlavni": "odpovědnosti",
    "kategorie_vedlejsi": "",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B3",
    "name": "No outcome data",
    "zdroj_blok": "R3",
    "other_note": "",
    "symptom": "The value of work cannot be shown through client outcomes.",
    "bezprostredni_pricina": "Only hours are tracked well.",
    "koren_hypoteza": "Systems were designed around billing hours.",
    "citace": "We do not track client outcomes",
    "open_questions": "Which outcomes matter to clients?",
    "koren_typ": "informace",
    "koren_overeni": "částečně",
    "kategorie_hlavni": "data",
    "kategorie_vedlejsi": "",
    "stav_pro_workshop": "k_diskusi"
   }
  ]
 },
 {
  "id": "DEMO-02",
  "role": "CEO ",
  "date": "2026-11-28",
  "consent": true,
  "audioDeleted": false,
  "demo": true,
  "approved": true,
  "answers": {
   "intro.purpose": "Yes, I agree with the recording of this interview. ",
   "R1.big": "Yeah, I think I'm quite excited about that. We have been trying for a while, but hopefully this time it will be much more structured, and we have new people joining the firm. We hope now it will be done more seriously. Would like to add something to this? Yes, I'm not sure whether the three-times growth within the next six years is realistic because we've been growing about 10% max, so I doubt that we will be able to grow three times from now. ",
   "R1.success": "I'm not aware of anything. We had a few attempts in the US, but it didn't work. We had a client opportunity in Switzerland recently, but we were not able to yet get the closing of the deal, so I'm not really aware. We have a new head of AI, sort of that. ",
   "R1.blocked": "I think it was not clear who is responsible for what. Everybody is busy, and we have a good position, but we were not able to really be successful in any other territory than in the Czech Republic. ",
   "R1.needed": "Would love to open an office in Switzerland and the US finally, because we have been trying over the last 4 years. Me personally, I would like to see that we start building the AI engine and have a first client. We will be able to build the AI agentic platform. ",
   "R2.big": "Everything works perfectly well in the Czech Republic. It's more difficult in other territories because the salespeople are able to identify opportunity, but when it gets to some discussion about the delivery people, it's not realistic to start working on the assignment without having any external parties involved. What do you think should happen to be able to get that close? I think the key is to be able to have a few good delivery or architecture people in the territories and start small, building the core team. Depends on where we will get the first client. Without that, it's difficult to allocate resources from the Czech Republic. ",
   "R2.success": "Yes, there was a very good one for FutureCars. We have been working for two years on building the new platform, and we have been developing a very good relationship, so this was a success. Why do you think it was successful? Oh yes, there was a lot of good discussion, and we have regular meetings. About 10 people are regularly working there. They have a very good relationship with the local team, and we have big meetings to discuss what's next. ",
   "R3.big": "Yes, there was one bank where we spent quite a lot of time exploring opportunities for what we could do, but they didn't know what exactly they would like from us. We spent a lot of time and started with a very small pilot, which was loss-making for us. At the end, we were trying for about 6 months and didn't get anything. We lost about 1 million in costs on the development of this opportunity, but it didn't work. ",
   "R2.blocked": "Yes, this was a bank where we did a pilot, lost about 1 million, and finally didn't get any project out of that. ",
   "R3.success": "I'm actually not very aware. ",
   "R3.blocked": "Okay, I don't know. How did it work, and who is working it? ",
   "R3.needed": "I think everything is fine. Quite often, there are long discussions, and decisions are not made. I remember we were talking about one opportunity for about 2 months, and decisions about where to start were being deferred. Similarly, there was a discussion about Slovakia, where we should create an office. This was debated for about 1 year, and still it was not decided. ",
   "R3.measure": "You mean in respect of the value or outcome billing? Yeah, we know how much it costs, but it's difficult. We don't know what the value relationship is for the client. This is something we would need, probably somebody who could help us to decide what it is and how to do it. ",
   "bariery.confirm": "The major barrier you mention is that sometimes the discussions are too long, and decisions are not made. What else would it be? I think another one is that, based on our strategy, we should be working for really big clients and big transactions or big projects. Sometimes we make a sacrifice and go for a project we are not certain is the right one, or it's a small one. There were many, many situations where we were not able to say no because we believed it could bring us something, but it didn't. ",
   "bariery.rank": "Which of these barriers? I think the capacity. We are not able to provide resources and opportunities early on in foreign territories. That's main, I think. ",
   "close.last": "I think, yeah, you mentioned all the questions we were discussing were these: \"These are the typical discussions,\" so I think it's okay. "
  },
  "ladders": {},
  "followUps": {
   "intro": 0,
   "R1": 0,
   "R2": 0,
   "R3": 0,
   "bariery": 0,
   "close": 0
  },
  "seconds": {
   "intro": 0,
   "R1": 0,
   "R2": 0,
   "R3": 0,
   "bariery": 0,
   "close": 0
  },
  "fields": {
   "ambition_1_5": "2",
   "ready_ai_1_5": "2",
   "ready_products_1_5": "neověřeno",
   "ready_pricing_1_5": "2",
   "otazky_pro_alignment": "1) The respondent sees a small core team with a few good delivery or architecture people in the territories as key, but also says allocation from the Czech Republic is difficult without a first client and that this depends on where that client is won. Does leadership share this view, including the dependency between local capacity and the first client? 2) The respondent says the firm would probably need someone to help decide what the value for the client is and how to approach it. Do other leaders see the same need?",
   "big_picture": "I'm quite excited about the expansion; we have been trying for a while, and I hope this time it will be much more structured and done more seriously, with new people joining. I'm not sure three-times growth within the next six years is realistic, because we've been growing about 10% max. I would love to finally open an office in Switzerland and the US, where we have been trying over the last 4 years. I would like to see us start building the AI engine and have a first client. Capacity is the main barrier: we are not able to provide resources early on in foreign territories.",
   "paei_self": "neověřeno",
   "paei_signals": "Working hypothesis only, not a label: a possible E signal in the wish to 'start building the AI engine'. It rests on one statement of ambition, and the interview gives too little to assess P, A or I.",
   "open_questions": "Growth: is the figure of about 10% max an annual rate, which measure does it refer to, and what is the baseline for three-times growth? Ownership: who owns the expansion and AI goals? What is the new head of AI's mandate? The mention was tentative and does not show what has been put into practice. Bank case: do the answers on a troubled deal (R2) and on AI use (R3) describe the same bank and the same loss of about 1 million? The currency is not stated, and the data does not confirm that this pilot involved AI. One account says the client did not know what it wanted. Should this be a separate barrier? It was not added because it is described in one case and not named as a general barrier. AI: current AI use, and the difference between pilot and normal operation, remain unestablished. The answer on a blocked AI example is unclear and may need checking against the recording. Processes and data: no required changes in data were named, and no specific changes in processes or responsibilities were described in R3. The statement that everything is fine there sits alongside examples of delayed decisions. Barrier validation: the transcript appears to mix interviewer and respondent wording, especially in the barrier confirmation and some follow-ups. The long-decisions barrier is referred to as mentioned, but B2, B3 and B4 are not explicitly confirmed in that answer. No barriers were explicitly removed. Only capacity was named as main in the ranking; the others were not ranked. The closing answer is unclear. Parked for the workshop: where to expand.",
   "ambition_1_5_reason": "Goals for next year are named (offices in Switzerland and the US, starting to build the AI engine, a first AI client), but they are expressed as wishes, with no named owner, dated first step or described preparation for them.",
   "ready_ai_1_5_reason": "AI ambitions and a new head of AI are mentioned, but no concrete step, confirmed AI pilot or measurement is described, and the respondent is not aware of a successful example of AI use.",
   "ready_products_1_5_reason": "An AI agentic platform is mentioned only as a future ambition, and the data is insufficient to assess product readiness.",
   "ready_pricing_1_5_reason": "Value or outcome billing is discussed in the interview: costs are known but value for the client is not, and no step, pilot or decision is described."
  },
  "blockSummary": {
   "R1": {
    "big_picture": "I'm quite excited, and I hope this time the expansion will be much more structured and done more seriously. I'm not sure three-times growth within the next six years is realistic, because we've been growing about 10% max.",
    "success_example": "None known to the respondent. A new head of AI was mentioned tentatively, without a described result.",
    "blocked_example": "Attempts in the US did not work, and a client opportunity in Switzerland has not yet been closed. The firm has not been successful outside the Czech Republic; the respondent thinks responsibilities were unclear (B3). No specific cause was given for the US or Switzerland cases.",
    "needed": "No requirement was stated. The ambition for next year is to open offices in Switzerland and the US, start building the AI engine and have a first client; the respondent also says the firm will be able to build an AI agentic platform."
   },
   "R2": {
    "big_picture": "Everything works perfectly well in the Czech Republic. It's more difficult in other territories: salespeople are able to identify an opportunity, but at the delivery discussion it's not realistic to start without external parties.",
    "success_example": "Client A: two years of work on building a new platform, a very good relationship, including with the local team, regular discussions and meetings, and about 10 people regularly working there.",
    "blocked_example": "A pilot for a bank ended without a project, with a loss of about 1 million (currency not stated).",
    "needed": "In the respondent's view, a few good delivery or architecture people in the territories, starting with a small core team. Allocation depends on where the first client is won (B2)."
   },
   "R3": {
    "big_picture": "neověřeno",
    "success_example": "The respondent is not very aware of any example of AI use that worked.",
    "blocked_example": "No confirmed AI example. When asked where AI is used, the respondent described about 6 months of work with a bank that did not know what exactly it wanted, including a very small loss-making pilot, no resulting project and about 1 million in costs. The account does not say that AI was involved. Asked directly for a blocked AI example, the respondent did not know.",
    "needed": "The respondent considers things fine but reports long discussions and deferred decisions (B1). No data changes were named. On measurement, help would probably be needed to define client value and how to approach it (B4)."
   },
   "bariery": {
    "big_picture": "Sometimes discussions are too long and decisions are not made. Based on our strategy, we should work for really big clients and projects, but sometimes we go for a project that is small or may not be the right one. The main thing, I think, is capacity: we are not able to provide resources early on in foreign territories.",
    "success_example": "neověřeno",
    "blocked_example": "The respondent reports many situations where the firm could not decline a project that then did not bring the expected benefit (B5). No specific case was named.",
    "needed": "neověřeno"
   }
  },
  "barriers": [
   {
    "barrier_id": "B1",
    "name": "decisions takes time",
    "zdroj_blok": "bariery",
    "other_note": "",
    "symptom": "Long discussions with decisions deferred: about 2 months of talk on one opportunity while the decision on where to start was put off, and about 1 year of debate on an office in Slovakia, still undecided.",
    "bezprostredni_pricina": "Not established in the interview.",
    "koren_hypoteza": "Not identified. The examples support the delay but do not explain why it happens.",
    "citace": "there are long discussions, and decisions are not made",
    "open_questions": "Who has the right to make these decisions, and what keeps them open? Is there a link to unclear responsibilities (B3)? koren_typ 'jiné' is a placeholder for an unknown cause.",
    "koren_typ": "jiné",
    "koren_overeni": "ne",
    "kategorie_hlavni": "rozhodování",
    "kategorie_vedlejsi": "propojení obchod–delivery",
    "stav_pro_workshop": "nevyřešeno"
   },
   {
    "barrier_id": "B2",
    "name": "Capacity in other territories",
    "zdroj_blok": "bariery",
    "other_note": "",
    "symptom": "Salespeople outside the Czech Republic can identify opportunities, but once delivery is discussed, it is not realistic to start the assignment without involving external parties. The respondent ranks capacity as the main barrier.",
    "bezprostredni_pricina": "The firm is not able to provide resources early on in foreign territories.",
    "koren_hypoteza": "Unverified hypothesis: there is no established core delivery or architecture team in the territories, and allocating people from the Czech Republic is difficult before a first client is won.",
    "citace": "it's difficult to allocate resources from the Czech Republic",
    "open_questions": "Which opportunities were lost or delayed because of capacity? The Switzerland opportunity that has not yet closed was not linked to capacity. What makes allocation difficult before a first client? What role do external parties play?",
    "koren_typ": "struktura_a_křesla",
    "koren_overeni": "ne",
    "kategorie_hlavni": "kapacita",
    "kategorie_vedlejsi": "propojení obchod–delivery",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B3",
    "name": "Unclear responsibilities",
    "zdroj_blok": "R1",
    "other_note": "",
    "symptom": "Raised when asked what had not happened or got blocked. In the same answer, the respondent says the firm has not been successful in any territory other than the Czech Republic.",
    "bezprostredni_pricina": "In the respondent's opinion, it was not clear who was responsible for what.",
    "koren_hypoteza": "Not identified. The interview does not explain why responsibilities were unclear.",
    "citace": "",
    "open_questions": "Which responsibilities and which initiative were affected? Is the problem still present? What is its demonstrated effect on expansion? koren_typ 'jiné' is a placeholder for an unknown cause.",
    "koren_typ": "jiné",
    "koren_overeni": "ne",
    "kategorie_hlavni": "odpovědnosti",
    "kategorie_vedlejsi": "",
    "stav_pro_workshop": "nevyřešeno"
   },
   {
    "barrier_id": "B4",
    "name": "Client value not established",
    "zdroj_blok": "R3",
    "other_note": "",
    "symptom": "On measuring results with a view to value or outcome billing, the firm knows its costs but does not know the value relationship for the client.",
    "bezprostredni_pricina": "What the client value is, and how to approach it, has not been determined.",
    "koren_hypoteza": "Unverified hypothesis: the firm lacks the know-how to define client value, as suggested by the respondent's view that outside help would probably be needed.",
    "citace": "",
    "open_questions": "In which engagements has this been a problem? Is the gap in know-how, client information or something else? How does it affect the expansion and AI goals?",
    "koren_typ": "kompetence",
    "koren_overeni": "ne",
    "kategorie_hlavni": "cena a marže",
    "kategorie_vedlejsi": "",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B5",
    "name": "Difficulty declining poor-fit projects",
    "zdroj_blok": "bariery",
    "other_note": "",
    "symptom": "Although the strategy points to really big clients and projects, the firm sometimes takes on small projects or ones it is not certain are right. The respondent reports many such situations where the expected benefit did not come.",
    "bezprostredni_pricina": "The firm was not able to say no because it believed the project could bring something.",
    "koren_hypoteza": "Not identified. The interview does not explain why that expectation outweighs the strategic focus.",
    "citace": "we were not able to say no",
    "open_questions": "Which projects are examples? Who decides whether to accept them, and on what basis? The bank pilot was not linked to this barrier by the respondent. koren_typ 'jiné' is a placeholder for an unknown cause.",
    "koren_typ": "jiné",
    "koren_overeni": "ne",
    "kategorie_hlavni": "strategie",
    "kategorie_vedlejsi": "rozhodování",
    "stav_pro_workshop": "nevyřešeno"
   }
  ]
 },
 {
  "id": "DEMO-03",
  "role": "Industry lead",
  "date": "2026-11-29",
  "consent": true,
  "audioDeleted": false,
  "demo": true,
  "approved": true,
  "answers": {
   "intro.purpose": "Yes, I'm happy to be recorded, but I would like to receive a copy of our discussion. Is that possible? Yes, yes, I'm happy to share with you the transcript of our discussion. If you want to, we can also get back and paraphrase or validate the transcription if it makes sense to you. ",
   "intro.energy": "Do you have one role or many roles, or what type of work gives you the most energy, most pleasure, and which, on the other side, is draining the energy from you? This is to understand what your personality type is, not scientifically but practically. I like to understand. I like to lead people, agree on a common goal, and make sure they understand, and support them in delivering what we are trying to achieve:\n- having regular meetings with them\n- sitting monthly and weekly status meetings\n- spending a lot of time accompanying them in client situations, mentoring them, and giving them feedback",
   "R1.big": "Yeah, I see. Ambition is good. I still do not have a good understanding of what my role will be: whether I will be responsible for driving an industry leader in these new territories, or whether it will be somebody else, whether somebody else will be reported to me, or whether it would be a separate business. This is still something I would like to discuss. I hope it will be as part of the workshop. ",
   "R1.success": "The AI engine, which was developed for the last 12 months, is really working well. This showed that if we agree on something and we have a dedicated team (and the dedicated team is regularly working with my people, the industry leaders, helping the sales as well as delivery teams), this proved to be the way forward. There were clear ownership roles and the way the roadmap was to deliver this together with the customers. ",
   "R1.blocked": "was how to deliver or how to build the industry leadership in the new territories. For example, in the US, we recruited a person who was trying to make sales on his own without cooperation or coordination with us here in the Czech Republic, helping to design the value proposition and also manage the cooperation with that head of Delivery. ",
   "R1.needed": "to recruit one strong key account person for the insurance industry because it's a very dynamic industry, and there is a lot going on with the AI-enabled transformation. We would like to better understand and sell this proposition. ",
   "R2.big": "It's very straightforward:\n1. My sales teams are in regular contact with the client, identifying the pre-sales opportunities.\n2. They have discussions with the delivery team (the key delivery units, depending on the area identified), and then they shape the value proposition.\n3. They come with a proposal, then pitch, and then it's modified between the client and us.\n4. The proposal is raised, and then we submit a proposal, which is done by the delivery team. Would you also add anything else? I forgot to mention the recent situation we had in delivering one project for the automotive client. ",
   "R2.success": "Oh yes, it was, for example, for our big banking account. We have been serving them, helping them to build the AWS cloud and Bedrock platform to design new AI products, and then they asked us to develop a new application for mortgage management. From the ideation to delivery of the application to operations, it was 1 month, and they were very satisfied. We are now exploring other opportunities. ",
   "R2.blocked": "Yeah, that was a good example from last month. It was a smaller bank with not that sophisticated a team, let's say. We had agreed to build a concrete application for them as a POC. We did our best, and when we handed it over to them, they said, \"This is not what we thought it would be,\" and we didn't continue. ",
   "R3.big": "It's not that relevant for us for the sales because we use primarily the CRM for that and the HubSpot. It's much, much more used for delivery, which is already part of the operations, the coding. It's part of the business as usual, and we run pilots primarily for clients. ",
   "R3.success": "Yes, we are very proud of building our internal AI agent engine, which helped accelerate the building phase of what we are building. Now we are trying to build another tool which would actually help our clients. They use it to rewrite the code. ",
   "R3.blocked": "Another example, you mean, on this AI front? Another example which did not work was a project for our Swiss target, where it got blocked because there were not enough capable people on their side who would be able to shape the development with us. They didn't want to provide or recommend some people to hire because they said, \"No, they would prefer to do everything by the vendor,\" but the ADD were not able to provide even the counterparts from the business. ",
   "R3.needed": "Yeah, I think this is for a larger discussion because I don't see everything that's going on. I'm probably focused on the sales, and probably exploring more forward-deployed engineers to our clients would probably help me, as well as the delivery team, to better articulate the need. It would also help the clients to be faster from the pilot to a fully fledged product in the operation. ",
   "R3.measure": "I think the clients are still not ready to have this discussion, but we would like to because the outcome-based billing is very, very profound. This is something we should probably be able to lead that discussion. ",
   "bariery.confirm": "Slow decision-making is probably the number one. Not spending enough time on execution because we have strategy, but not regularly checking the progress and who is responsible for what. And still not a clear plan on who is responsible for delivery in the new territories. In the US specifically, we hired somebody, but no Workflow was co-designed how the cooperation with the Czech team should work to leverage the resources.",
   "bariery.rank": "Execution. We are not that strong with execution of where we want to be. We are good with execution of the business as usual for what we already do. We have our sales team and our delivery teams, but we're not changing substantially. We do not have the rhythm to deliver the change we would be talking about. ",
   "close.last": "I think it was ok, no specific issues, or warries on my side. That was it. No further questions. "
  },
  "ladders": {
   "B1": {
    "cause": "Lack of ownership for coordination and also the workflow and rythm for effective execution.",
    "since": "With the appointment of the US sales lead.",
    "rights": "This is not clear to me. It is assumed it will be done by somebedy - but no ownership defined.",
    "target": "Updating the Governance model - roles, responsibilities, workflow, KPIs with each Strategy modification."
   },
   "B2": {
    "cause": "Most often the lack of governance with all new initiatives which want to create something new.",
    "since": "As I said, when we launched the US business"
   }
  },
  "followUps": {
   "intro": 0,
   "R1": 0,
   "R2": 0,
   "R3": 0,
   "bariery": 0,
   "close": 0
  },
  "seconds": {
   "intro": 0,
   "R1": 0,
   "R2": 0,
   "R3": 0,
   "bariery": 0,
   "close": 5
  },
  "fields": {
   "ambition_1_5": "3",
   "ready_ai_1_5": "3",
   "ready_products_1_5": "3",
   "ready_pricing_1_5": "2",
   "big_picture": "Ambition is good. I still do not have a good understanding of what my role will be in the new territories. Slow decision-making is probably the number one. We are good with execution of the business as usual for what we already do. We do not have the rhythm to deliver the change we would be talking about.",
   "paei_self": "neověřeno: no PAEI self-assessment was given. The respondent described enjoying leading people, agreeing on common goals, supporting delivery, holding regular status meetings, mentoring in client situations and giving feedback. The question about the most draining role was not answered.",
   "paei_signals": "Working hypothesis only: a possible I signal, in connection with shared goals, understanding and support: “agree on a common goal, and make sure they understand”. One statement is not enough to assess a PAEI profile.",
   "otazky_pro_alignment": "1. The respondent proposed updating the governance model (roles, responsibilities, workflow, KPIs) with each strategy modification: what does leadership need to align on regarding this proposal? 2. The respondent suggested that more forward-deployed engineers at clients would probably help: what need should this address for sales, delivery and clients, including the move from pilot to a product in operation?",
   "open_questions": "1. What will the respondent's role be in the new territories: responsibility for driving an industry leader there, another person in charge, a reporting line to the respondent, or a separate business? The respondent hopes to discuss this at the workshop. 2. Priority: slow decision-making was first called probably number one, but execution was named when asked what most affects the expansion and AI goals. Is this a change of order or a difference in criteria? 3. Possible overlap: B1 and B2 both point to ownership, workflow, governance and rhythm. B3 and B4 both draw on the new-territory and US situation. All listed IDs are kept. B1 is treated here as decision speed, B2 as follow-through on change, B3 as accountability and B4 as cooperation in selling. Should any be merged? 4. The AI engine example had a dedicated team, regular cooperation, clear ownership and a roadmap. Which of these conditions are absent in the expansion? Is it the same engine as the internal AI agent engine mentioned under R3? 5. A recent delivery situation with an automotive client was mentioned but not described. 6. The R1 blocked example appears to start mid-sentence. The R3 blocked example is unclear about who could not provide business counterparts. Both need validation against the recording or with the respondent. Some interview answers also appear to include interviewer wording. 7. Who owns the goal of recruiting an insurance key account person, what is the first step and by when? No wider growth target for next year was stated. 8. What drains the respondent's energy? 9. Follow-up on consent: the respondent asked for a copy of the discussion, and the recorded answer includes agreement to share the transcript. Paraphrasing or validating the transcription was also mentioned. Who said which part, and has this been done? 10. No additional barrier was added.",
   "ambition_1_5_reason": "There is a concrete goal for next year (one strong key account person for insurance), but no explicit owner or first step was stated, and the score does not reflect a wider expansion target.",
   "ready_ai_1_5_reason": "AI coding is reported as normal operation in delivery and an internal AI agent engine as accelerating build work, but no measurement is reported, so the criteria for level 5 are not shown and level 3 is the conservative score.",
   "ready_products_1_5_reason": "Client pilots and work on a further client tool are reported, and an AI engine is described as working well, but no measured results or product-level normal operation with an owner and measurement are shown.",
   "ready_pricing_1_5_reason": "Outcome-based billing was raised as something the respondent's side would like to discuss, but clients are seen as not ready and no steps were reported."
  },
  "blockSummary": {
   "R1": {
    "big_picture": "The ambition is viewed positively, but the respondent's role and the organisation of responsibility in the new territories are unclear.",
    "success_example": "An AI engine developed over the last 12 months is working well, with a dedicated team working regularly with industry leaders, sales and delivery, clear ownership and a roadmap for delivery with customers.",
    "blocked_example": "Building industry leadership in new territories was raised as blocked. In the US, a recruited salesperson tried to sell without coordinating with the Czech team.",
    "needed": "The stated ambition for next year is to recruit one strong key account person for insurance, to better understand and sell the AI-enabled transformation proposition."
   },
   "R2": {
    "big_picture": "The respondent describes the handover as straightforward: sales identifies opportunities, works with delivery units on the value proposition, then the proposal is pitched, adjusted with the client and submitted, with delivery preparing it. The description does not cover the steps after submission.",
    "success_example": "For a large banking client with an existing relationship, a new mortgage management application went from ideation to operation in one month. The client was very satisfied, and further opportunities are being explored.",
    "blocked_example": "A smaller bank said an application POC was not what it had expected, and the work did not continue.",
    "needed": "neověřeno"
   },
   "R3": {
    "big_picture": "AI is part of normal operation in delivery, including coding. Pilots are run primarily for clients. The respondent sees AI as less relevant for sales, which primarily uses CRM tools.",
    "success_example": "An internal AI agent engine helped accelerate building work. Another tool, intended to help clients rewrite code, is being built.",
    "blocked_example": "A project for a Swiss client or target account was blocked because capable counterparts on the client side were lacking.",
    "needed": "The respondent sees a need for wider discussion because they do not see the whole picture. They also point to better articulation of needs and a faster move from client pilots to products in operation. Required changes in processes, responsibilities and data were not specified."
   },
   "bariery": {
    "big_picture": "The respondent raised slow decisions, weak follow-through on strategy and unclear responsibility in new territories. When asked what most affects the expansion and AI goals, they named execution of change.",
    "success_example": "neověřeno",
    "blocked_example": "In the US, a person was hired, but cooperation with the Czech team was not co-designed to make use of its resources.",
    "needed": "A regular rhythm for delivering change is reported as missing. The respondent's proposed governance update is listed under the alignment questions."
   }
  },
  "barriers": [
   {
    "barrier_id": "B1",
    "name": "Slow decision-making",
    "zdroj_blok": "bariery",
    "other_note": "",
    "symptom": "The respondent reports slow decision-making and calls it probably the number one barrier, dating it from the appointment of the US sales lead.",
    "bezprostredni_pricina": "According to the respondent, ownership for coordination, and the workflow and rhythm for effective execution, are lacking. Decision rights are unclear.",
    "koren_hypoteza": "Unverified hypothesis: ownership is assumed to fall to somebody but is not assigned, which may slow decisions.",
    "citace": "",
    "open_questions": "Which specific decision was delayed, by how long and with what effect? Which decision rights are unclear? The US appointment gives a starting point in time but does not show causation.",
    "koren_typ": "rozhodovací_práva",
    "koren_overeni": "ne",
    "kategorie_hlavni": "rozhodování",
    "kategorie_vedlejsi": "odpovědnosti",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B2",
    "name": "No execution rhythm for change",
    "zdroj_blok": "bariery",
    "other_note": "",
    "symptom": "Execution of existing business is seen as good, but change is not substantial. Strategy progress and responsibility are not checked regularly. The respondent named execution as affecting the expansion and AI goals most.",
    "bezprostredni_pricina": "There is no regular rhythm for delivering change, including checks on progress and on who is responsible.",
    "koren_hypoteza": "Unverified hypothesis: new initiatives that aim to create something new often lack governance. The respondent dates the issue from the US business launch.",
    "citace": "we're not changing substantially",
    "open_questions": "Which initiatives besides the US launch show this? Where did a missing progress check affect an outcome? How does this apply to AI initiatives, given the AI engine example that worked?",
    "koren_typ": "struktura_a_křesla",
    "koren_overeni": "ne",
    "kategorie_hlavni": "procesy",
    "kategorie_vedlejsi": "odpovědnosti",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B3",
    "name": "Undefined responsibilities in new territories",
    "zdroj_blok": "R1",
    "other_note": "",
    "symptom": "The respondent does not know what their own role in the new territories will be, and reports no clear plan for who is responsible for delivery there.",
    "bezprostredni_pricina": "Leadership, delivery responsibility and reporting arrangements for the new territories are not clear to the respondent.",
    "koren_hypoteza": "Partly supported, from one source: the structure of roles and accountability for the new territories has not been defined or made clear.",
    "citace": "I still do not have a good understanding of what my role will be",
    "open_questions": "Has this been decided but not communicated, or not yet decided? Who has the right to decide it?",
    "koren_typ": "struktura_a_křesla",
    "koren_overeni": "částečně",
    "kategorie_hlavni": "odpovědnosti",
    "kategorie_vedlejsi": "strategie",
    "stav_pro_workshop": "nevyřešeno"
   },
   {
    "barrier_id": "B4",
    "name": "Uncoordinated selling in a new territory",
    "zdroj_blok": "R1",
    "other_note": "",
    "symptom": "A person recruited in the US tried to sell alone, without coordinating with the Czech team on the value proposition or on cooperation with the head of Delivery.",
    "bezprostredni_pricina": "No workflow was co-designed for cooperation with the Czech team and use of its resources.",
    "koren_hypoteza": "Partly supported, from one source with a concrete example: the US hire was made without a jointly designed way of working between US sales and the Czech team.",
    "citace": "no Workflow was co-designed",
    "open_questions": "Who was responsible for setting up the cooperation? What effect did the lack of coordination have on sales or delivery? How do the US sales lead and the Czech team each see it?",
    "koren_typ": "struktura_a_křesla",
    "koren_overeni": "částečně",
    "kategorie_hlavni": "propojení obchod–delivery",
    "kategorie_vedlejsi": "procesy",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B5",
    "name": "POC outcome did not match expectations",
    "zdroj_blok": "R2",
    "other_note": "For discussion",
    "symptom": "A smaller bank said at handover that an agreed application POC was not what it had expected, and the work did not continue.",
    "bezprostredni_pricina": "The delivered POC did not match the client's expectations. Why they differed is not established.",
    "koren_hypoteza": "neověřeno: the data does not establish a root cause. The respondent described the client's team as less sophisticated but did not explicitly link this to the outcome.",
    "citace": "",
    "open_questions": "What did the client expect? How were scope and acceptance criteria agreed? Who from sales, delivery and the client was involved? The type classification is provisional.",
    "koren_typ": "rozhodovací_práva",
    "koren_overeni": "ne",
    "kategorie_hlavni": "externí faktory",
    "kategorie_vedlejsi": "externí faktory",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B6",
    "name": "Missing capable client counterparts",
    "zdroj_blok": "R3",
    "other_note": "",
    "symptom": "An AI project for a Swiss client or target account was blocked.",
    "bezprostredni_pricina": "The client side lacked enough capable people to shape the development jointly, and business counterparts were not provided.",
    "koren_hypoteza": "Partly supported, from one source with a concrete example: the client lacked the capability for co-development and preferred the vendor to do everything. Why this was so is not established.",
    "citace": "",
    "open_questions": "Was the constraint capability, availability or willingness? What had been agreed about client roles? Is this found in other projects?",
    "koren_typ": "kompetence",
    "koren_overeni": "částečně",
    "kategorie_hlavni": "externí faktory",
    "kategorie_vedlejsi": "kapacita",
    "stav_pro_workshop": "k_diskusi"
   },
   {
    "barrier_id": "B7",
    "name": "Outcome-based billing discussion not ready",
    "zdroj_blok": "R3",
    "other_note": "",
    "symptom": "The respondent would like to discuss outcome-based billing but thinks clients are not yet ready.",
    "bezprostredni_pricina": "Client readiness is perceived as insufficient.",
    "koren_hypoteza": "neověřeno: the reason for the perceived lack of client readiness is not established.",
    "citace": "",
    "open_questions": "What is this view based on? Can the company itself measure results convincingly, and what is missing? This part of the question was not answered. The type classification is provisional.",
    "koren_typ": "informace",
    "koren_overeni": "ne",
    "kategorie_hlavni": "cena a marže",
    "kategorie_vedlejsi": "externí faktory",
    "stav_pro_workshop": "nevyřešeno"
   }
  ]
 }
],
  aiResult: {
    big_picture: "The expansion direction is clear, but ownership is not. Sales can make promises delivery has not reviewed. AI is routine in parts of development, while other uses are not yet measured.",
    paei_self: "Most energy: shaping new directions. Most draining: chasing status reports.",
    paei_signals: "Working hypothesis, E signal: \"Shaping new directions gives me energy.\"",
    ambition_1_5: "3", ambition_1_5_reason: "The market goal is concrete and supported, but the second market has no dated first step.",
    ready_ai_1_5: "neověřeno", ready_ai_1_5_reason: "Routine use is described, but no measurement or accountable owner is evidenced.",
    ready_products_1_5: "neověřeno", ready_products_1_5_reason: "New products and services were not covered with enough evidence.",
    ready_pricing_1_5: "neověřeno", ready_pricing_1_5_reason: "Outcome-based pricing was not discussed.",
    otazky_pro_alignment: "Should delivery review complex offers before they are sent?",
    open_questions: "How often do offers go out without a delivery review?",
    barriers: [
      { barrier_id: "B1", symptom: "A logistics project slipped by six weeks.", bezprostredni_pricina: "An integration was promised without delivery review.", koren_hypoteza: "The offer process does not give delivery a say before commitment.", koren_typ: "rozhodovací_práva", koren_overeni: "ano", kategorie_hlavni: "propojení obchod–delivery", kategorie_vedlejsi: "rozhodování", stav_pro_workshop: "připraveno", citace: "sales promised an integration nobody in delivery had reviewed", open_questions: "" },
      { barrier_id: "B2", symptom: "Work on the second market stalled.", bezprostredni_pricina: "No single person was named.", koren_hypoteza: "Expansion responsibilities are not assigned to a seat.", koren_typ: "struktura_a_křesla", koren_overeni: "částečně", kategorie_hlavni: "odpovědnosti", kategorie_vedlejsi: "", stav_pro_workshop: "k_diskusi", citace: "Three of us thought someone else was leading it.", open_questions: "Who can assign the owner?" },
      { barrier_id: "B3", symptom: "The value of work cannot be shown through client outcomes.", bezprostredni_pricina: "Only hours are tracked well.", koren_hypoteza: "Systems were designed around billing hours.", koren_typ: "informace", koren_overeni: "částečně", kategorie_hlavni: "data", kategorie_vedlejsi: "", stav_pro_workshop: "k_diskusi", citace: "We do not track client outcomes", open_questions: "Which outcomes matter to clients?" }
    ],
    blocks: {}
  }
};
