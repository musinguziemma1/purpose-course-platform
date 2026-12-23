import type { LessonDepth } from "../types";
import { depth } from "../content/helpers";

/** Purpose-to-Peace · Level 1: Personal Peace Leadership – Leading Self. */
export const PEACE_DEPTH_1: Record<string, LessonDepth[]> = {
  "P2P 101": [
    depth({
      deeper:
        "Conflict styles are not fixed personality types. Most people lean on one style by habit but can learn the others. Avoiding is wise when a matter is trivial or when safety requires stepping back. Accommodating can protect a relationship over a small issue. Competing is sometimes needed to stop harm. Compromising helps when time is short. Collaborating takes the most effort and usually produces the most lasting peace. Self-awareness means knowing your default and asking, each time, \"Is my usual style the right one for this situation?\"",
      story:
        "Grace chairs her village savings group. Whenever a member questions her records, she raises her voice and reminds everyone how long she has served. After one meeting, a member quietly left the group. That evening Grace wrote down what had happened and noticed a pattern: questions about money made her feel accused of theft, because her late father had once been falsely accused. At the next meeting she said, \"I react strongly to questions about money, and I am working on it. Please keep asking.\" Trust in the group rose. What might change in your own circle if you named one trigger aloud?",
      tool: {
        name: "The trigger log",
        steps: [
          "After any moment when you reacted more strongly than you wanted to, write down what happened, in one or two sentences of fact.",
          "Note what you felt in your body (heat, tight chest, clenched jaw) and the emotion you would name.",
          "Write the story you told yourself in that moment, such as \"They think I am a thief\" or \"I am being ignored\".",
          "After a week, read the log and circle what repeats. That repeated pattern is your trigger to prepare for.",
        ],
      },
      pitfalls: [
        "Treating self-awareness as self-criticism. The aim is to understand your patterns, not to condemn yourself for having them.",
        "Using your trigger as an excuse (\"You know I get angry when...\"). Naming a trigger makes you more responsible for managing it, not less.",
        "Assuming you already know yourself well. Ask trusted people how you come across in conflict; their answers often surprise.",
      ],
      discussion: [
        "Which conflict style did you learn at home as a child, and how does it show up in you today?",
        "Share one trigger you have noticed this week. What early warning sign in your body could help you catch it sooner?",
        "When has someone else's self-awareness made a conflict easier for you?",
      ],
    }),
    depth({
      deeper:
        "Some lenses come from deep pain. People who have lived through violence, displacement or betrayal may react to small signs of threat as if the old danger had returned. This is a normal human response, not a weakness. A peace leader treats their own wounds and others' with respect: they do not force anyone to relive painful stories, and they know when to point someone towards a counsellor, a health worker or a trusted faith leader. Understanding your lens is personal work, and it is safest done gently and at your own pace.",
      story:
        "Okello and Amina work in the same district office. Okello grew up in a home where silence meant someone was about to be punished. When Amina goes quiet in meetings, he assumes she is angry with him and becomes cold towards her. Amina, raised in a family where people stayed quiet out of respect while they thought, cannot understand why Okello has turned distant. A colleague suggested they each explain what silence meant in their homes. Both laughed with relief. How many conflicts in your life might be two lenses misreading each other?",
      tool: {
        name: "Name the lens",
        steps: [
          "When someone's action upsets you, write down what they actually did, in words a camera could record.",
          "Write down what you concluded it meant.",
          "Ask yourself where you first learned to read that action that way: family, culture, faith community or a past hurt.",
          "List two other ways a reasonable person could read the same action, then check with the person if it is safe to do so.",
        ],
      },
      pitfalls: [
        "Believing your interpretation is simply \"the truth\". Your reading is shaped by your story, and so is theirs.",
        "Pushing others to share trauma so you can understand them. Invite, never pressure, and respect the right to stay silent.",
        "Blaming your upbringing for everything. Your lens explains your reactions; it does not remove your choice about how to act.",
      ],
      discussion: [
        "What is one thing your culture or family taught you about respect, and how does it shape the way you read others?",
        "Recall a time you misread someone's intention. What lens were you using?",
        "How can we make it safe in this circle for people to share their stories without feeling exposed?",
      ],
    }),
    depth({
      deeper:
        "Under threat, the body prepares to fight, flee or freeze. The heart races, breathing becomes shallow and clear thinking narrows. This happens in seconds and is not a decision. Regulation works with the body first: slowing the breath tells the nervous system that the danger has passed, and naming the emotion engages the thinking part of the brain. That is why \"calm down\" rarely works as an instruction, but a slow breath, a sip of water or a short walk often does. Peace leaders practise these tools when calm, so they are available when it matters.",
      story:
        "At a burial in Lira, a relative accused Daniel's mother of hiding land titles. Daniel felt his face burn and his fists close. He remembered his practice: he breathed out slowly three times and said to himself, \"I am angry, and I want to protect my mother.\" Then he said aloud, \"This is a day for mourning. Let us sit together next week with the clan elders and the documents.\" The crowd settled. The meeting the following week resolved the matter. What would have happened if Daniel had responded in the first ten seconds?",
      tool: {
        name: "STOP",
        steps: [
          "Stop: freeze your words and actions for a moment; do not reply yet.",
          "Take a breath: breathe out slowly, longer than you breathe in, three times.",
          "Observe: name what you feel (\"I feel humiliated\") and what you want to protect.",
          "Proceed: choose a response that serves your values, such as a question, a pause or a time to talk later.",
        ],
      },
      pitfalls: [
        "Confusing regulation with suppression. Swallowing anger until it bursts out later is not regulation; noticing and directing it is.",
        "Walking away without saying you will come back. A pause should be announced (\"I need ten minutes, then let us continue\"), or it feels like rejection.",
        "Practising only in crisis. Tools learned in calm moments are the ones you can reach for under pressure.",
      ],
      discussion: [
        "What happens in your body when you are about to lose your temper? How early can you notice it?",
        "Which regulation tool works best for you, and in which settings is it hardest to use?",
        "How can families, workplaces or congregations make it acceptable to ask for a pause?",
      ],
    }),
    depth({
      deeper:
        "Every strength has a shadow when it is overused. Confidence can become domination; patience can become passivity; loyalty can become favouritism; honesty can become harshness. Likewise, many limitations hide a strength: the person who is \"too sensitive\" often notices harm others miss. Mature peace leaders look for this balance in themselves and in teams, placing people where their strengths serve and pairing them with others whose strengths cover their gaps. Peace work is rarely done alone; it is done by teams who know each other well.",
      story:
        "Sarah is a gifted speaker and was asked to mediate between two church committees. Her confidence helped her open the meeting well, but she began to answer for people before they had finished speaking. A quieter member, Peter, noticed and asked if he could summarise each side's view. Afterwards Sarah thanked him and said, \"My strength is speaking. Yours is listening. Let us lead the next session together.\" The committees reached agreement in two meetings. Where could your strength become a weakness if no one balances it?",
      tool: {
        name: "Strength and shadow map",
        steps: [
          "Write your three main strengths in a column.",
          "Beside each, write what that strength looks like when overused (its shadow).",
          "Write your three main limitations, and beside each, any hidden strength it may contain.",
          "Name one person whose strengths balance your shadows, and plan one way to work with them.",
        ],
      },
      pitfalls: [
        "False humility that refuses to name any strength. Peace needs your gifts; hiding them helps no one.",
        "Defending a limitation as \"just who I am\". Owning a limit means taking steps to manage it, not asking others to put up with it.",
        "Comparing your strengths with others'. Balance is about knowing your own, not ranking yourself.",
      ],
      discussion: [
        "Which of your strengths do others value most in a conflict? Which one has caused problems when overused?",
        "Share one limitation you are willing to name in this circle and how others could help you manage it.",
        "Why might admitting a weakness increase a leader's authority rather than reduce it?",
      ],
    }),
    depth({
      deeper:
        "Inner peace is not a feeling you wait for; it is built through daily practices. Rest, healthy relationships, prayer or quiet reflection, time outdoors, and limits on news and social media all reduce the background stress that makes people quick to anger. Accountability matters just as much: unresolved guilt and unmade apologies weigh on a person and leak into how they treat others. A peace leader who looks after their wellbeing and keeps short accounts with people becomes a steady presence, and steadiness spreads.",
      story:
        "Moses was a respected youth leader but often snapped at volunteers. A mentor asked him how he was sleeping. Moses admitted he worked two jobs, slept four hours and had not spoken to his brother in a year after a quarrel. Over three months he reduced one job, began walking each morning and visited his brother to apologise for his part. The volunteers noticed first: Moses listened more and shouted less. Nothing in his leadership training had changed; his inner life had. What is your inner life currently giving to the people around you?",
      tool: {
        name: "Weekly peace check-in",
        steps: [
          "Rest: rate your sleep and rest this week from one to five.",
          "Relationships: name any relationship where an apology or conversation is overdue.",
          "Reflection: note one moment of real calm this week and what made it possible.",
          "Responsibility: choose one small action for next week to strengthen the weakest of these areas.",
        ],
      },
      pitfalls: [
        "Seeing self-care as selfish. A depleted leader often becomes an irritable, reactive one; caring for yourself protects others.",
        "Expecting perfect calm before you serve. Inner peace grows alongside service, not before it.",
        "Apologising with excuses (\"I am sorry, but you...\"). A sincere apology names your part without shifting blame.",
      ],
      discussion: [
        "What drains your inner peace most often, and what restores it?",
        "Think of a person whose calm presence makes others feel safe. What do they do differently?",
        "What will your Personal Self-Awareness and Conflict-Trigger Management Plan include, and who will help you keep it?",
      ],
    }),
  ],
  "P2P 102": [
    depth({
      deeper:
        "Wishing for peace waits for others to act: the government, the elders, the other side. Purpose-led peacebuilding asks a different question: \"What is mine to do?\" This shift is powerful because it turns spectators into participants. It also protects against burnout and despair, because you are not responsible for solving every conflict, only for faithfully doing your part. A clear peace purpose works like a compass: when tension rises, it reminds you which way to move, even when the path is not yet clear.",
      story:
        "After clashes between boda boda riders from two stages in a town in Western Uganda, most residents blamed the police for doing too little. Joseph, a mechanic who repaired motorcycles for both groups, decided his purpose was \"to be a bridge where people already trust me.\" He invited two stage chairmen to sit in his workshop over tea. It took four meetings, but they agreed a shared parking rota. Joseph did not become a politician or an official; he used the place he already stood. Where do people already trust you?",
      tool: {
        name: "My peace purpose sentence",
        steps: [
          "Complete: \"The conflict or division that troubles me most is...\"",
          "Complete: \"The people who already trust me are...\"",
          "Complete: \"The gift I bring is...\"",
          "Combine them: \"My purpose for peace is to use my [gift] with [people] to address [division].\" Refine it until it fits on one line.",
        ],
      },
      pitfalls: [
        "Thinking peacebuilding is only for leaders with titles. Most lasting peace is built by ordinary people in ordinary places.",
        "Taking on every conflict around you. Purpose gives focus; it also gives you permission to say no.",
        "Acting as a peacemaker in situations of violence without support. Where there is danger, involve local leaders, the police or trained mediators.",
      ],
      discussion: [
        "Where have you been waiting for someone else to make peace? What is yours to do instead?",
        "Share your draft peace purpose sentence. What would make it clearer or more honest?",
        "How can we support each other so that peace work does not become a burden carried alone?",
      ],
    }),
    depth({
      deeper:
        "Painful experiences can become some of the strongest tools for peace, but only when they have been processed. A person who has healed from a loss can sit with others in grief with unusual compassion. A person still raw with anger may unintentionally reopen wounds or take sides. A wise inventory therefore includes not only gifts and values, but also honest attention to what still needs healing. Your wounds are not disqualifications; they are part of the story, and they deserve care before they are put to work.",
      story:
        "Esther fled her home district as a teenager during the insurgency. For years she avoided talking about it. In her forties, after counselling through her church, she began volunteering at a settlement where newly arrived families were struggling with tension between groups. Because she had lived it, families trusted her quickly. She combined her experience with her gift for organising to start a mothers' circle that now meets weekly. What part of your story, already healed or still healing, could one day become a gift to others?",
      tool: {
        name: "Peace inventory grid",
        steps: [
          "Draw three columns: Gifts, Values and Experiences.",
          "List at least three items in each column, asking a friend to add one you missed.",
          "Draw lines connecting items that strengthen each other, such as listening with patience and a past family dispute.",
          "Choose one connected cluster and write one specific way it could serve peace in the next month.",
        ],
      },
      pitfalls: [
        "Listing only formal skills. Encouragement, hospitality, humour and patience are powerful peace gifts.",
        "Rushing to use unhealed pain in public peace work. Seek support first; healing makes your experience safer to share.",
        "Assuming your gift is not needed because others have it too. Peace needs many people using the same gift in different places.",
      ],
      discussion: [
        "Which of your gifts do people come to you for, even without asking?",
        "What experience has shaped how you see conflict? Share only what you are comfortable sharing.",
        "Looking at your grid, what is one peace opportunity you have been overlooking?",
      ],
    }),
    depth({
      deeper:
        "Formal institutions such as courts, local councils and the police are essential. They enforce rights and settle disputes that communities cannot. But they are slow, costly and often reached only after a conflict has hardened. Everyday peacebuilders work earlier and closer: they notice tension while it is still small, and they rely on relationships rather than authority. The two work best together. A community that resolves most disputes at home and in the neighbourhood leaves institutions free to handle serious cases, and refers serious cases to them without delay.",
      story:
        "In a market in Mbale, two traders, Wanyama and Nasimiyu, quarrelled over a shared stall boundary. Each threatened to go to the council. The market chairlady, Rose, invited both to her stall after closing time and asked each to explain what they needed. Wanyama needed space for his sacks; Nasimiyu needed customers to reach her front. They agreed to move the sacks behind the stall. The council never heard of it. A week later, when a theft occurred, Rose reported it straight to the police. Why did Rose handle the two problems so differently?",
      tool: {
        name: "Where does this belong?",
        steps: [
          "Ask: is anyone in danger, or has a crime been committed? If yes, report to the police or relevant authority first.",
          "Ask: can the people involved talk safely with a trusted neighbour, elder or leader present? If yes, start there.",
          "Ask: has a local attempt already failed, or is a binding decision needed? If yes, involve the local council or formal mediation.",
          "Whatever the route, follow up after two weeks to check the agreement is holding.",
        ],
      },
      pitfalls: [
        "Handling violence, abuse or crime \"quietly\" in the community. Some matters must go to the authorities to protect victims.",
        "Dismissing formal institutions as useless. Everyday peace and formal justice support each other.",
        "Forcing reconciliation on someone who has been harmed. A victim's safety and consent come before community harmony.",
      ],
      discussion: [
        "What disputes in your area could be settled earlier, before they reach the council or courts?",
        "Who are the trusted everyday peacebuilders in your community, and what makes people trust them?",
        "When should a community leader step back and refer a matter to the authorities?",
      ],
    }),
    depth({
      deeper:
        "Division often spreads through three channels: rumours that travel faster than facts, language that turns neighbours into \"them\", and the pull to avenge a wrong. Each offers something tempting: belonging, excitement or a sense of justice. Purpose clarity gives you a reason to step out of the current. When you know what you are building, you can afford to pause, check the facts and refuse to pass on harm. In times of tension, especially around elections, land disputes or after a crime, one calm voice can slow a crowd enough for wiser heads to act.",
      story:
        "Before local elections, a voice note spread on a WhatsApp group claiming that supporters of one candidate planned to attack a village. Brian, a teacher, felt fear rise as he listened. Instead of forwarding it, he called the parish chief, who confirmed that no such threat had been reported, and the police, who promised patrols. Brian posted: \"I have checked with the parish chief and police. This message is false. Please do not share it.\" Several members thanked him. Who in your networks has the courage to stop a rumour?",
      tool: {
        name: "Pause before you pass it on",
        steps: [
          "Pause: do not forward, repeat or react while your emotions are high.",
          "Ask: who created this, and how do they know? Is the source named and credible?",
          "Check: confirm with a reliable source such as local leaders, official channels or trusted news.",
          "Choose: if it is false or unverified, do not share it, and gently tell the group why.",
        ],
      },
      pitfalls: [
        "Forwarding \"just in case it is true\". Unverified warnings often cause the very panic and violence they describe.",
        "Staying silent when your own group uses divisive language. Silence is often heard as agreement.",
        "Confronting people publicly in a way that humiliates them. Correct with respect, privately where possible.",
      ],
      discussion: [
        "What kinds of messages are most likely to spread division in your community?",
        "How can you speak up against divisive talk among friends without being rejected by them?",
        "What would make retaliation less attractive after a hurtful incident in your area?",
      ],
    }),
    depth({
      deeper:
        "Your sphere of influence is wider than you think and narrower than you fear. It includes the people who listen to you: family, colleagues, customers, congregation members, online followers and neighbours. Peace work in that sphere does not need a budget or a title, only consistency. Start small enough to be sustainable, such as one conversation, one gathering or one habit, and let trust grow. Over time, small, reliable acts of peace do more than dramatic gestures that cannot be repeated.",
      story:
        "Annet runs a hair salon in Kampala where women from many backgrounds gather and talk. She noticed that conversations often turned to insults about other tribes. She set one simple rule for her salon: \"Here we speak about people as we would want them to speak about our mothers.\" She put up a small sign and gently enforced it. Customers began to repeat the phrase at home. Annet's salon became known as a place of respectful talk. What one rule or habit could make your space a place of peace?",
      tool: {
        name: "Sphere of influence circles",
        steps: [
          "Draw three circles inside each other: inner (family and close friends), middle (work, faith community, neighbours) and outer (online, wider community).",
          "Write the names or groups you influence in each circle.",
          "In each circle, mark one point of tension you are aware of.",
          "Choose one small, repeatable peace action for the inner circle and one for the middle circle, and begin this week.",
        ],
      },
      pitfalls: [
        "Waiting for a large platform before acting. The people who already listen to you are your platform.",
        "Starting with something too big to sustain. A small habit kept for a year outlasts a big event held once.",
        "Ignoring your inner circle while serving the public. Peace credibility starts at home.",
      ],
      discussion: [
        "Which circle of your influence most needs peace right now, and why?",
        "Share one small, repeatable action you will take this month. How will we know if it is working?",
        "How can this group encourage each other to keep going when small actions seem to change little?",
      ],
    }),
  ],
  "P2P 103": [
    depth({
      deeper:
        "Trust is built slowly and lost quickly. Each kept promise, fair decision and honest explanation adds a small deposit; one discovered lie or act of favouritism can empty the account. In communities recovering from conflict, people watch leaders closely for signs of bias. Even small things, such as who is greeted first or whose complaint is answered, are read as evidence. Ethical leadership is therefore not only about avoiding major wrongs; it is about consistent, visible fairness in everyday decisions.",
      story:
        "When relief food arrived after floods, the LC1 chairman, Mr. Kasozi, could have distributed it quietly through his assistants. Instead he called a village meeting, read out the quantities received and asked residents to help draw up the list of most-affected households. The list was pinned on the trading centre noticeboard. Some complained they were left out; he explained the criteria and added two families who had been missed. Months later, when he needed volunteers to repair the road, nearly everyone came. What did his transparency buy him?",
      tool: {
        name: "The trust account",
        steps: [
          "List the main groups who depend on your leadership.",
          "For each group, note recent deposits (kept promises, fair decisions, honest explanations).",
          "Note recent withdrawals (delays, unexplained decisions, perceived favouritism).",
          "Plan one specific deposit for the group where trust is lowest, and make it within a week.",
        ],
      },
      pitfalls: [
        "Assuming good intentions are enough. People judge leaders by what they can see, so make fair processes visible.",
        "Hiding mistakes to protect trust. Concealed errors, once found, destroy far more trust than honest admission.",
        "Treating integrity as private. In leadership, integrity must be practised in ways others can observe and check.",
      ],
      discussion: [
        "Think of a leader you trust completely. What do they do that earns that trust?",
        "What small, everyday behaviours make people suspect a leader of bias?",
        "Where is trust lowest in your sphere of leadership, and what deposit could you make?",
      ],
    }),
    depth({
      deeper:
        "The five pillars hold each other up. Honesty without humility can become self-righteous. Transparency without fairness can expose bias rather than prevent it. Accountability without honesty becomes a performance. Impartiality is often the hardest pillar in close-knit communities, where loyalty to family, clan, faith or political side is expected. A peace leader shows respect for those loyalties while making clear that decisions affecting everyone are made by fair rules, applied equally.",
      story:
        "When Pastor Mugisha's nephew applied for the church's school bursary, the committee expected him to approve it. Instead, he stepped out of the decision, asked the committee to score every application using the published criteria and accepted the result: his nephew did not receive the bursary that year. His sister was hurt, and he visited her to explain. Two years later, families from other clans in the parish said that decision was why they trusted the church's programmes. Which pillar was hardest for the pastor, and why?",
      tool: {
        name: "Five-pillar decision check",
        steps: [
          "Honesty: am I telling the whole truth about this decision and my interests in it?",
          "Fairness: would I make the same decision if a stranger, or a rival, were involved?",
          "Transparency: could I explain this decision publicly without embarrassment?",
          "Humility and accountability: have I asked for others' views, and am I ready to answer for the outcome?",
        ],
      },
      pitfalls: [
        "Thinking impartiality means being cold. You can be warm to everyone while applying the same rules to everyone.",
        "Practising transparency only when decisions are easy. It matters most when the decision is controversial.",
        "Confusing humility with weakness. Humble leaders still decide; they simply remain open to correction.",
      ],
      discussion: [
        "Which of the five pillars is strongest in your leadership, and which is weakest?",
        "How do you handle the expectation that you will favour your own family, clan or group?",
        "Share a time when a leader's transparency defused tension, or when its absence created it.",
      ],
    }),
    depth({
      deeper:
        "Unethical conduct rarely causes conflict immediately. It builds a quiet store of grievance. People who feel cheated, excluded or disrespected may say nothing for years, then respond strongly to an unrelated trigger. This is why some disputes seem to explode \"over nothing\": the visible trigger is small, but the store of grievance is large. Peace leaders learn to look behind the trigger to the history of unfairness, and to address that history honestly rather than only calming the latest incident.",
      story:
        "In a sub-county, road construction jobs went mostly to young men from the councillor's village. Nobody protested formally. Months later, a minor accident involving a project vehicle led to stone-throwing and the burning of equipment. Officials called it hooliganism. A local elder explained differently: \"The stones were thrown months ago, when the jobs were given out.\" A new hiring committee with representatives from each parish was formed, and work resumed without further incident. What hidden grievances might be waiting in your community?",
      tool: {
        name: "Behind the trigger",
        steps: [
          "Describe the visible incident that sparked the conflict.",
          "Ask those affected: \"What else has happened that makes this feel unfair?\"",
          "List patterns of exclusion, favouritism or broken promises that emerge.",
          "Identify one structural change, not just an apology, that would address the pattern.",
        ],
      },
      pitfalls: [
        "Treating every outburst as mere bad behaviour. Ask what injustice may be behind it, without excusing violence.",
        "Defending a leader's conduct because they belong to your group. Fairness must apply to your own side too.",
        "Fixing the latest incident while leaving the unfair system in place. The conflict will return.",
      ],
      discussion: [
        "Can you think of a conflict that seemed to start \"over nothing\"? What was really behind it?",
        "Which forms of unfairness are most common where you live: nepotism, broken promises, prejudice or abuse of power?",
        "How can ordinary community members raise concerns about unfairness safely and constructively?",
      ],
    }),
    depth({
      deeper:
        "Private conduct is where character is formed and tested. The way a leader treats people who cannot reward or punish them, such as domestic workers, young people, the poor and strangers, reveals their true values. Communities usually find out: workers talk, neighbours notice, and stories travel. When private conduct contradicts public words, people stop listening. When it matches, even simple words carry great authority, because people know they are backed by a lived life.",
      story:
        "Hajji Ssekandi was known in his town for speeches against corruption at public functions. His housemaid, unpaid for three months, eventually told her church group. The story spread, and at the next event young people heckled his speech. Stung, he paid her in full, apologised to her in front of her mother and changed how he managed his household accounts. A year later, the same young people invited him to speak at their youth forum. What did he have to repair before his public words could matter again?",
      tool: {
        name: "The unseen audience test",
        steps: [
          "List people in your life who have little power over you: workers, children, junior staff, service providers.",
          "Ask: how would each describe the way I treat them?",
          "Identify one gap between how you treat the powerful and how you treat the less powerful.",
          "Take one concrete step this week to close that gap.",
        ],
      },
      pitfalls: [
        "Believing private behaviour stays private. In close communities, it rarely does.",
        "Saving your best conduct for important people. Peace leaders show the same respect to everyone.",
        "Assuming one public good deed cancels private wrongs. Consistency, not occasional gestures, builds credibility.",
      ],
      discussion: [
        "Whose treatment of people without power has impressed or disappointed you most?",
        "Where is the gap largest between your public values and your private behaviour?",
        "What helps you stay consistent when no one is watching?",
      ],
    }),
    depth({
      deeper:
        "Ethical dilemmas are hard because good values compete: loyalty against fairness, compassion against truth, peace now against justice later. There is not always a perfect answer, but there is a better process. Pause before deciding. Consult people who will tell you the truth. Consider who will be affected and who has no voice. Ask which choice you could defend openly in a year's time. And when you have decided, explain your reasons honestly, especially to those who are disappointed.",
      story:
        "Halima was mediating a land dispute between two families. One family, distant relatives of hers, sent her a goat \"as a thank you in advance\". Refusing would offend them; accepting would compromise the mediation. She returned the goat with a respectful message explaining that a mediator must be fair to both sides, and told the other family what had happened. Both families later said that moment convinced them she was fair, and they accepted her proposal. What made Halima's choice harder, and what made it right?",
      tool: {
        name: "Four questions for a dilemma",
        steps: [
          "Who will be affected by each option, and especially who has the least power to speak?",
          "Which option is most consistent with my non-negotiable values?",
          "Could I explain this decision publicly, to everyone affected, without shame?",
          "Who can I consult who will tell me the truth rather than what I want to hear?",
        ],
      },
      pitfalls: [
        "Deciding in the heat of the moment. Ask for time; most dilemmas can wait a day.",
        "Choosing the option that offends no one. Avoiding discomfort often means abandoning principle.",
        "Making a principled decision but explaining it badly. How you communicate a hard choice affects whether it builds or breaks trust.",
      ],
      discussion: [
        "Share an ethical dilemma you have faced. Which values were in tension?",
        "When is loyalty to family or friends a virtue, and when does it become a threat to peace?",
        "How can this group serve as a place where members test difficult decisions honestly?",
      ],
    }),
  ],
};
