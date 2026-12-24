import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose Program for Adults · Level 1: the core teaching of each lesson, one section per strand of its topic. */
export const ADULTS_CORE_1: Record<string, LessonCore[]> = {
  "PURP 101": [
    core({
      objectives: [
        "Define purpose and tell it apart from a goal and a role.",
        "Explain why purpose gives significance to ordinary decisions.",
        "Name the three core components of a purposeful life and the question each answers.",
      ],
      hook: "Ask ten adults what they are living for and most will describe what they are busy with: a job, a family, a building project, a qualification. Those things matter. But busyness is not the same as purpose, and many people only notice the difference when a goal is reached and the emptiness remains.",
      sections: [
        {
          heading: "What purpose means",
          body: "Purpose is the reason for which something exists: the intended contribution a life is designed to make. It is easiest to see by contrast. A goal is an event you can finish, such as a degree, a promotion or a house. A role is a position you hold for a season, such as manager, treasurer or parent of small children, and roles can be lost. Purpose sits beneath both. It is a direction, not a finish line, and it describes why you do what you do and for whom. Goals and roles are the vehicles; purpose is the road they travel on.",
        },
        {
          heading: "Why purpose matters",
          body: "Purpose gives significance to the ordinary. Without it, decisions are weighed only against convenience, pressure or reward, and days begin to feel random. With it, even small choices can be measured against something larger: does this move me in the direction I am meant to go? Purpose also explains a common experience. A person can achieve every goal set ten years ago and still feel empty, because goals completed without a deeper direction leave nothing to grow into next. Purpose keeps giving direction in every season, including seasons of loss, waiting or change.",
        },
        {
          heading: "The three components of a purposeful life",
          body: "A purposeful life has three working parts. Identity answers the question \"Who am I?\": your values, strengths, convictions and story. Meaning answers \"Why does my life matter?\": the needs, people and causes your life is connected to. Direction answers \"Where am I going, and what will I contribute on the way?\" Each depends on the others. Identity without direction becomes introspection, direction without meaning becomes ambition, and meaning without identity becomes borrowed causes. When all three are present, purpose stops being an idea and becomes a way of deciding.",
        },
      ],
      check: [
        "In your own words, how is purpose different from a goal, and from a role?",
        "Why can someone who has achieved all their goals still feel empty?",
        "Which of the three components (identity, meaning or direction) is least clear in your life right now?",
      ],
      insight: "Goals end and roles change; purpose gives direction through every season.",
    }),
    core({
      objectives: [
        "Describe the signs of passive existence, including in very busy lives.",
        "Explain what intentional living changes and what it does not.",
        "Practise one step that turns a reactive week into an intentional one.",
      ],
      hook: "Picture two parents with the same job, the same bills and the same number of children. One reaches Friday exhausted and unsure where the week went. The other is just as tired but can name what the week built. The difference is rarely circumstances. It is whether the week was steered or simply survived.",
      sections: [
        {
          heading: "What passive existence looks like",
          body: "Passive existence is life on autopilot. Decisions are made by habit, pressure or fear, and the calendar is filled by whoever asks loudest. It is not laziness: many passive lives are extremely busy. A manager who answers every request instantly, works late every night and cannot say what they are building is living passively despite the effort. The marks are familiar: constant reaction, little reflection, and a sense of being carried by events rather than moving through them. Over years, passivity quietly decides who you become.",
        },
        {
          heading: "Survival and reaction",
          body: "Survival mode is real. When money is short, health is fragile or a family is in crisis, attention narrows to getting through the day, and that is a reasonable response to pressure. The danger is when survival becomes a permanent way of living after the emergency has passed. Reaction works the same way. Responding to urgent demands is sometimes necessary, but a life made only of responses has no room for the things that matter but never shout: reflection, rest, relationships, learning and long-term building.",
        },
        {
          heading: "Choosing deliberate direction",
          body: "Intentional living means deciding in advance what matters and arranging time, energy and money around it. It does not remove responsibilities; it changes how you hold them. The intentional person still works, still serves the family and still faces hardship, but asks, \"What am I building through this?\" The simplest step is to choose each day's most important tasks before the day begins and protect time for them. Over a week, those protected hours become a direction. Over a year, they become a life you chose rather than one that happened to you.",
        },
      ],
      check: [
        "Why is being busy not proof of living intentionally?",
        "When is survival mode reasonable, and when does it become a trap?",
        "What would change in your week if you chose tomorrow's most important task tonight?",
      ],
      insight: "You cannot always choose your circumstances, but you can choose your direction through them.",
    }),
    core({
      objectives: [
        "Identify your core values and natural strengths.",
        "Explain why purpose built on borrowed identity is fragile.",
        "Show how identity, meaning and direction connect.",
      ],
      hook: "When people introduce themselves, they usually give a job title or a family role: \"I'm an accountant\", \"I'm Kato's mother.\" Those answers are true, but they describe what you do or whom you belong to. Purpose needs a deeper answer to the question \"Who are you?\"",
      sections: [
        {
          heading: "Core values: what you will not trade",
          body: "Core values are the convictions you act on when no one is watching and the things you refuse to trade for convenience or reward. Honesty, family, justice, faith, excellence and generosity are common examples. You discover your real values less by listing what sounds good than by noticing what you defend, what angers you when it is violated and where you spend your best time and money. Values act as a compass. They will not tell you every step, but they tell you which directions are closed to you and which are worth the cost.",
        },
        {
          heading: "Strengths: what you do well",
          body: "Natural strengths are the abilities that come easily to you and that others consistently affirm: organising, teaching, building, listening, persuading, analysing, caring. Many adults overlook their strengths because what is easy for them feels ordinary. A useful test is to ask: what do people regularly come to me for? Where do I lose track of time? What have I done well even without training? Strengths are not just for personal success. They are the tools through which your purpose will serve other people.",
        },
        {
          heading: "Self-understanding without self-absorption",
          body: "Self-understanding means knowing your story, your temperament, your limits and your patterns, including the wounds and experiences that shaped you. It is not self-absorption. Knowing yourself honestly allows you to serve others well, because you can offer your strengths with confidence and manage your weaknesses with humility. People who never examine themselves tend to repeat the same mistakes and borrow their sense of worth from whoever is approving of them at the moment.",
        },
        {
          heading: "How identity anchors purpose",
          body: "Purpose grows out of identity the way fruit grows out of a tree. When identity is borrowed from status, approval or a single role, purpose becomes fragile: lose the job or the approval and the sense of meaning collapses with it. A settled identity holds steady through change. Meaning is the bridge between identity and direction; you find it where your values meet a real need you care about. Direction follows: once you know who you are and what matters, you can choose where to invest your life.",
        },
      ],
      check: [
        "Name two of your core values and one choice that shows you actually live by them.",
        "What do people regularly come to you for, and what strength does that reveal?",
        "Why does losing a job or someone's approval shake a person whose identity is borrowed?",
      ],
      insight: "A settled identity holds purpose steady when roles and approval change.",
    }),
    core({
      objectives: [
        "Recognise the four common barriers to purpose in your own life.",
        "Tell the difference between an external barrier and a limiting mindset.",
        "Apply a practical response to each barrier.",
      ],
      hook: "Most people do not abandon their purpose in one dramatic decision. They postpone it, one reasonable excuse at a time, until the postponement becomes a life. Naming what stands in the way is the first step to moving past it.",
      sections: [
        {
          heading: "Fear",
          body: "Fear of failure, rejection or the unknown keeps people in familiar but empty places. It often presents itself as wisdom: \"This is not the right time\", \"I need to be more prepared.\" Sometimes that is true, but often the preparation never ends. Fear loses power when the next step is made small enough to take this week: one conversation, one application, one hour of learning. Courage is rarely a feeling that arrives first. It usually follows a small action taken while still afraid.",
        },
        {
          heading: "Comparison",
          body: "Comparison makes another person's path the measure of yours. A colleague's promotion, a classmate's business or a friend's family life can make your own progress feel like failure, even when you are moving faithfully in a different direction. Social media sharpens this by showing everyone's best moments and no one's struggles. Comparison weakens when you remember that you are running a different race, with a different starting point, assignment and pace. The only fair comparison is between who you were and who you are becoming.",
        },
        {
          heading: "Societal pressure",
          body: "Family, culture, church and peers all carry expectations about what a respectable life looks like: the right career, the right timing for marriage, the right signs of success. Many of these expectations come from love and wisdom, and they deserve a respectful hearing. But a life built only to satisfy others will not be yours. The mature response is to honour family and community respectfully while still taking ownership of your direction: listening, explaining, and choosing with humility rather than rebellion or blind obedience.",
        },
        {
          heading: "Limiting mindsets",
          body: "Limiting mindsets are beliefs formed in past disappointment that quietly decide what you will never attempt: \"People like me never succeed\", \"I'm not a leader\", \"It's too late for me.\" Unlike external barriers, they live inside you, which is why they are so hard to see. They often feel like facts. The way through is to test them against evidence. When have you done something difficult before? Who with your background has succeeded? A belief that cannot survive honest questions should not be allowed to make your decisions.",
        },
      ],
      check: [
        "Which of the four barriers has held you back most in the last year?",
        "How is a limiting mindset different from an external barrier such as lack of money?",
        "How can you honour your family's expectations without handing them control of your direction?",
      ],
      insight: "A barrier that is named and tested loses most of its power.",
    }),
    core({
      objectives: [
        "Explain the mindset shift from victim to steward.",
        "Design simple daily routines that support purpose.",
        "Set up weekly and monthly rhythms that keep you on course.",
      ],
      hook: "Every January, people make bold resolutions. By March, most are forgotten. The problem is rarely a lack of desire. It is that desire alone cannot carry a life. Intentionality lasts when it is built into how you think and how your days are structured.",
      sections: [
        {
          heading: "The mindset shift: from victim to steward",
          body: "The first foundation is a change of question, from \"What is happening to me?\" to \"What will I make of what happens?\" The first question keeps you waiting for circumstances to improve. The second treats your time, gifts, relationships and even your difficulties as things entrusted to you to manage well. A steward does not deny hardship or pretend everything is under their control. A steward takes responsibility for the part that is theirs, and that part is usually larger than it first appears.",
        },
        {
          heading: "Daily routines",
          body: "Routines carry the mindset when motivation fades. They do not need to be elaborate. Ten minutes of morning reflection, prayer or journaling to settle what matters today. Choosing the one to three most important tasks before opening messages. A short evening pause to ask what went well and what to adjust. Small daily disciplines matter more than occasional grand gestures, because they compound. A routine kept imperfectly for a year will move you further than a perfect plan abandoned after a week.",
        },
        {
          heading: "Weekly and monthly rhythms",
          body: "Some things cannot be seen from inside a single day. A weekly review of thirty minutes lets you look back at what you did, compare it with your priorities and plan the coming week on purpose. A monthly conversation with a mentor or accountability partner gives you an outside view of your blind spots and progress. Together these rhythms act like the rudder of a boat: small, regular corrections that keep you pointed in the right direction through changing conditions.",
        },
      ],
      check: [
        "What is the difference between asking \"What is happening to me?\" and \"What will I make of what happens?\"",
        "Which daily routine would make the biggest difference to your week if you kept it for a month?",
        "Who could serve as your monthly accountability partner?",
      ],
      insight: "Purposeful people are not the most motivated; they have built lives that keep them pointed the right way.",
    }),
  ],
  "PURP 102": [
    core({
      objectives: [
        "Expose the myths that equate worth with wealth, titles and applause.",
        "Explain where true worth comes from.",
        "Evaluate how you measure yourself and others.",
      ],
      hook: "At a wedding, the guest who arrives in the newest car is shown to the front table, while the elderly woman who raised half the village sits near the back. We all know which of them has done more good. Yet our habits of honour often say otherwise.",
      sections: [
        {
          heading: "The myth of wealth",
          body: "Wealth is easily mistaken for worth because it is visible and it buys respect. But money can be inherited, borrowed or gained dishonestly, and it can disappear in a single bad season. Having resources is not wrong, and using them well is a sign of good stewardship. The myth lies in believing that a person with more money is a more valuable person. When we believe it, we flatter the rich, overlook the poor and slowly begin to judge our own worth by our bank balance.",
        },
        {
          heading: "The myth of titles",
          body: "Titles such as Director, Honourable, Pastor or Doctor describe a position, not a character. They can reflect real achievement and responsibility, and they deserve appropriate respect. But a title can be held by someone who abuses it, and many of the most valuable people in any community hold no title at all. When identity rests on a title, losing the position feels like losing yourself, which is why some people cling to office long after they should have handed it on.",
        },
        {
          heading: "The myth of applause",
          body: "Public applause, whether from a crowd, a congregation or a social media following, feels like confirmation that we matter. But applause is fickle. It rewards what is visible and fashionable, and it can turn to criticism overnight. People who live for applause learn to perform rather than serve, and they become anxious whenever attention moves elsewhere. Much of the most important work in the world, such as raising children, caring for the sick and quiet integrity at work, receives no applause at all.",
        },
        {
          heading: "Where true worth comes from",
          body: "True worth is intrinsic. Every person carries dignity simply by being human, and that dignity cannot be earned or lost. Personal value then grows from character and contribution: who you are and what you add to others. A person of value is someone whose presence makes situations better, whose word can be relied on and whose influence outlasts any title. This kind of worth cannot be taken away by a market crash, an election or a change of fashion, because it was never borrowed in the first place.",
        },
      ],
      check: [
        "Why is it dangerous to treat wealth, titles or applause as measures of worth?",
        "What is the difference between intrinsic dignity and personal value?",
        "Whom in your community have you underestimated because they lacked visible status?",
      ],
      insight: "Status can be bought, borrowed or lost; true value is built from character and contribution.",
    }),
    core({
      objectives: [
        "Define the five pillars of personal value.",
        "Explain how the pillars depend on one another.",
        "Assess your strongest and weakest pillar.",
      ],
      hook: "A building does not stand on its most impressive pillar; it stands on all of them together. Personal value works the same way. A person can be brilliant and unreliable, or kind and incompetent, and in both cases others eventually stop leaning on them.",
      sections: [
        {
          heading: "Integrity",
          body: "Integrity means your private life and public words match. The same person shows up at home, at work, in church and online. It is tested in small things: an expense claim, a promise made to a child, what you say about a colleague who has left the room. A businessman who is generous in public but withholds his staff's wages lacks integrity, however impressive his donations look. Integrity is the pillar that makes every other strength trustworthy.",
        },
        {
          heading: "Reliability",
          body: "Reliability means doing what you said you would do, when you said you would do it. It sounds simple, yet it is rare enough to set people apart. Arriving on time, meeting deadlines, returning calls and following through on small commitments all tell others that your word has weight. When you cannot keep a commitment, reliability means saying so early rather than disappearing.",
        },
        {
          heading: "Empathy",
          body: "Empathy means taking other people's experience seriously: listening long enough to understand how a situation feels from their side before deciding what to do. It does not mean agreeing with everyone or carrying everyone's burdens. It means people feel seen in your presence. Leaders, parents and colleagues with empathy make better decisions because they understand the people their decisions affect.",
        },
        {
          heading: "Accountability",
          body: "Accountability means owning your mistakes instead of hiding them or blaming others. It sounds like \"I got that wrong, and here is how I will put it right.\" Accountable people are not those who never fail; they are those who can be trusted to tell the truth about their failures. Accountability also means welcoming people who will ask you hard questions, because none of us sees ourselves clearly alone.",
        },
        {
          heading: "Competence",
          body: "Competence means being good at what you do and continuing to improve. Good intentions cannot replace skill: a caring nurse still needs to know the correct dose. The five pillars hold one another up. Competence without integrity becomes dangerous; integrity without competence becomes ineffective; empathy without accountability becomes sentimental. None of the pillars depends on talent or wealth, which means every person can build all five.",
        },
      ],
      check: [
        "Which pillar is missing when someone is generous in public but harsh in private?",
        "Why is competence without integrity dangerous?",
        "Which of the five pillars is your strongest, and which needs the most work?",
      ],
      insight: "Value stands on five pillars together; weakness in one eventually weakens the rest.",
    }),
    core({
      objectives: [
        "Explain how daily mindset shapes visible behaviour.",
        "Identify speech and work habits that build or erode trust.",
        "Track your own trust deposits and withdrawals.",
      ],
      hook: "No one decides to become untrustworthy. Trust is usually lost the way a path is worn into grass: not by one heavy step, but by many small ones in the same direction.",
      sections: [
        {
          heading: "Daily mindset",
          body: "Attitude is the posture of the heart that shows up in behaviour. It is visible in how you respond to correction, how you handle disappointment and how you treat people who can do nothing for you. A grateful, teachable mindset produces patience and cooperation. A resentful or entitled mindset produces complaining and defensiveness, even in a capable person. Because attitude leaks into everything, it often matters more to colleagues and family than talent does.",
        },
        {
          heading: "Speech",
          body: "Words reveal and shape character. Speech that encourages, tells the truth kindly and keeps confidences builds trust quickly. Gossip, constant complaining, exaggeration and harsh criticism erode it, even when they seem harmless in the moment. A useful test is how you speak about people when they are not present. If others hear you criticise absent colleagues, they will reasonably assume you speak about them the same way.",
        },
        {
          heading: "Work ethic",
          body: "Conduct is attitude made concrete. Punctuality, preparation, finishing tasks properly and doing the same quality of work whether or not the supervisor is watching all demonstrate a sound work ethic. Shortcuts, missed deadlines and work done only to the minimum send the opposite message. Over time, people learn whether they can give you responsibility without checking up on you, and that judgement shapes the opportunities you receive.",
        },
        {
          heading: "The trust account",
          body: "Every interaction either deposits trust or withdraws it. Encouraging speech, thorough work and a teachable response to feedback are deposits. Gossip, shortcuts and defensiveness are withdrawals. Trust is usually lost through small, repeated withdrawals rather than one dramatic betrayal, which is why it can disappear before anyone notices. Over time, the balance becomes your reputation, and your reputation decides which doors open and how much influence you are trusted with.",
        },
      ],
      check: [
        "How does a resentful mindset show up in behaviour, even in a skilled person?",
        "What does the way you speak about absent people teach others about you?",
        "Name one small trust withdrawal you could stop this week.",
      ],
      insight: "Reputation is the balance of countless small deposits and withdrawals of trust.",
    }),
    core({
      objectives: [
        "Describe the role of discipline, emotional maturity and continuous learning in growth.",
        "Explain why feedback is essential for seeing blind spots.",
        "Plan one growth practice for the next quarter.",
      ],
      hook: "Many adults stop growing the day they become comfortable: the job is secure, the routine is set and there seems little reason to learn more. Yet the world keeps changing, and comfort quietly turns into decline.",
      sections: [
        {
          heading: "Discipline",
          body: "Discipline is the ability to do what is right and necessary even when you do not feel like it. It is not harshness towards yourself; it is a promise kept to your future self. Discipline is built in small, repeated choices: getting up at the planned time, finishing the report before relaxing, saving before spending. Each kept promise strengthens the next. Without discipline, even great gifts remain potential rather than contribution.",
        },
        {
          heading: "Emotional maturity",
          body: "Emotional maturity is the ability to recognise and manage your emotions so that they inform your decisions without controlling them. A mature person can feel anger without exploding, disappointment without withdrawing and fear without freezing. It includes naming what you feel, pausing before reacting and taking responsibility for how your moods affect others. Emotional maturity is often the difference between people who are talented and people who are trusted with leadership.",
        },
        {
          heading: "Continuous learning",
          body: "Continuous learning is the humility to keep acquiring knowledge and skill, recognising that you have not arrived. It can be formal, through courses and qualifications, or informal, through reading, mentors, new responsibilities and learning from mistakes. A worker who has used the same skills for fifteen years and resists new methods risks seeing their value to others shrink as the world changes. Learners stay useful.",
        },
        {
          heading: "Feedback: seeing your blind spots",
          body: "Growth requires feedback, because no one can see their own blind spots. A person who cannot receive correction cannot grow, however disciplined or intelligent they are. Receiving feedback well means listening without defending, asking questions to understand, and owning what is true in it, even when it is delivered badly. Inviting feedback regularly, rather than waiting for it, is one of the fastest ways to grow.",
        },
      ],
      check: [
        "How is discipline different from being harsh with yourself?",
        "Why can't a person who refuses correction keep growing?",
        "What new skill would make you more valuable to others in the next year?",
      ],
      insight: "Those who stay teachable stay valuable.",
    }),
    core({
      objectives: [
        "Explain how inner growth increases your capacity to serve.",
        "Describe why opportunities tend to find trustworthy, prepared people.",
        "Connect a personal strength to a specific need around you.",
      ],
      hook: "A borehole can only supply water if it reaches deep enough. People are similar. What we can give outwardly is limited by what we have built inwardly.",
      sections: [
        {
          heading: "Inner value builds capacity",
          body: "Value creation is the link between who you are and what you can give. As you grow in character, competence and emotional maturity, your capacity increases: you can carry more responsibility, handle more pressure and help more people without falling apart. This is why becoming a person of value is not a private self-improvement project. Every virtue you strengthen and every skill you gain enlarges what you can offer to others.",
        },
        {
          heading: "Why opportunity finds the prepared",
          body: "Opportunities to lead, serve and influence tend to find people who are trustworthy and prepared, because others feel safe placing responsibility in their hands. A committee chooses the member who has quietly kept accounts accurately for years. A manager promotes the employee who keeps learning. These moments can look like luck, but they usually reward long, unseen preparation. If you want greater opportunities, the place to start is becoming someone who can be trusted with them.",
        },
        {
          heading: "From growth to gift",
          body: "Purpose is fuelled when your growth is directed outward. A new skill in bookkeeping can strengthen a family business or a church committee. Patience learned through hardship can help a struggling neighbour. Professional expertise can mentor young people entering your field. The question that turns growth into service is simple: now that I have this, who needs it? Asked regularly, it keeps personal development from becoming self-centred and keeps your purpose growing.",
        },
      ],
      check: [
        "How does growing in character increase the responsibility you can carry?",
        "Why do opportunities tend to come to people who are trustworthy and prepared?",
        "What strength or skill do you have that someone near you needs right now?",
      ],
      insight: "Who you become inside decides how much you can give outside.",
    }),
  ],
  "PURP 103": [
    core({
      objectives: [
        "Define work as dignified human contribution.",
        "Explain why income is part of work's meaning but not all of it.",
        "Describe how your own work meets real human needs.",
      ],
      hook: "\"I'm just working for money\" is something many adults say on a difficult Monday. It is honest, and income matters. But if money is the only meaning of work, then most of our waking hours are spent waiting for the weekend.",
      sections: [
        {
          heading: "Work before wages",
          body: "Work is any sustained effort that creates value for others: cultivating, building, organising, healing, teaching, selling, caring. It existed long before wages and continues beyond them. A grandmother caring for grandchildren works. A volunteer treasurer works. A farmer weeding before sunrise works. Seeing work this way widens our understanding of who contributes to society and restores honour to forms of work that are often unpaid or overlooked.",
        },
        {
          heading: "The dignity of contribution",
          body: "Every honest job meets a real human need. A road builder makes trade and travel possible. An accountant protects the resources others depend on. A cleaner keeps a hospital safe for patients. When you see the people at the end of your work, even repetitive or demanding tasks can be done with dignity, because they are connected to the good of others. Dignity at work does not come from the title on the door but from the value the work adds to people's lives.",
        },
        {
          heading: "Income matters, but it is not the whole story",
          body: "Earning an income is a legitimate and important part of work. It feeds families, pays school fees and builds security, and there is nothing unspiritual about wanting fair pay. The problem comes when income becomes the only meaning of work. Then work turns into a burden to be endured, and people struggle to find motivation once the pay feels insufficient. Holding both together, fair reward and genuine contribution, makes work both sustainable and meaningful.",
        },
      ],
      check: [
        "How does this module define work, and why does that include unpaid work?",
        "Who benefits, directly or indirectly, from the work you do?",
        "What happens to motivation when income is the only meaning of work?",
      ],
      insight: "Work is dignified because it serves people, not only because it pays.",
    }),
    core({
      objectives: [
        "Name the four elements of purpose-career alignment.",
        "Assess how well your current work draws on each element.",
        "Plan one step towards greater alignment.",
      ],
      hook: "Some people are good at their jobs but feel empty. Others love what they do but cannot earn a living from it. Both are experiencing partial alignment, and both can move closer to work that fits.",
      sections: [
        {
          heading: "Gifts: what you do well",
          body: "Your gifts are the abilities you perform well and others affirm, such as analysing numbers, teaching, building, persuading or caring. Work that uses your gifts tends to bring good results and a sense of competence. Work that ignores them can feel like swimming against the current every day, even when you are trying hard.",
        },
        {
          heading: "Values: what you believe matters",
          body: "Your values are the convictions that guide your choices, such as honesty, family, justice, faith or excellence. A well-paid role in an organisation whose practices conflict with your values will slowly wear you down, because you must silence part of yourself to stay. Alignment with values gives work moral energy.",
        },
        {
          heading: "Interests: what energises you",
          body: "Interests are the subjects and activities that hold your attention and leave you energised rather than drained. They are not the same as gifts: you may be skilled at something you find dull. Interests keep you learning and help you persevere when the work becomes difficult.",
        },
        {
          heading: "Real-world needs: what people value",
          body: "The fourth element is need: what people will value, use and pay for. Gifts, values and interests without a real need can become a hobby rather than a livelihood. Paying attention to the problems around you, in your community, your industry and your country, reveals where your abilities can make a lasting difference and earn a fair living.",
        },
        {
          heading: "Moving towards the overlap",
          body: "Alignment happens where all four overlap. Perfect alignment is rare and usually develops over time rather than arriving at once. Most people move towards it through a series of wise steps: taking on projects that use their strengths, building skills in areas they care about, or shifting roles within an organisation. The aim is not to find a perfect job tomorrow but to make each career decision move you a little closer.",
        },
      ],
      check: [
        "What are the four elements of purpose-career alignment?",
        "Which element is strongest in your current work, and which is weakest?",
        "What is one small step that would move your work closer to the overlap this year?",
      ],
      insight: "Alignment is usually built in steps, not found in a single leap.",
    }),
    core({
      objectives: [
        "Describe four avenues through which purpose can be expressed in work.",
        "Value forms of work that are often overlooked.",
        "Map the avenues you are using now.",
      ],
      hook: "Ask a room of adults what work they do and you will hear job titles. Rarely will anyone mention the business they run on weekends, the home they manage or the youth group they lead. Yet each of these is productive work.",
      sections: [
        {
          heading: "Formal employment",
          body: "Formal employment lets you contribute within an organisation's mission, whether in government, a company, a school, a hospital or a non-profit. It offers structure, colleagues, training and often stability. Purpose in formal work shows up in how you serve the people your organisation exists for, how you treat colleagues and how you use your influence within the system.",
        },
        {
          heading: "Business and entrepreneurship",
          body: "Business creates value by solving problems people will pay to have solved, and entrepreneurs create jobs for others along the way. A small shop, a transport business or a farm enterprise can all express purpose when they are run with honesty, fair treatment of workers and genuine service to customers. Entrepreneurship requires courage and resilience, but it can multiply impact beyond what one person could achieve alone.",
        },
        {
          heading: "Household stewardship",
          body: "Raising children, caring for elderly relatives and managing a home is skilled, valuable work that sustains society, even though it is unpaid and often unrecognised. A parent who stays at home is shaping the next generation and holding a family together. When someone says such a person \"doesn't work\", they misunderstand what work is. Household stewardship deserves the same respect and intentionality as any paid role.",
        },
        {
          heading: "Social enterprise and community initiatives",
          body: "Social enterprises and community initiatives meet needs that markets and governments overlook: a savings group, a literacy class, a clean-water project, a youth mentoring scheme. Some earn income, others run on volunteers. They allow people to apply their gifts directly to problems they care about and often strengthen whole communities.",
        },
        {
          heading: "One purpose across several avenues",
          body: "Many adults express purpose through more than one avenue at the same time: a job during the week, a small enterprise on the side and service in the community. None should be dismissed as \"just\" a job or \"just\" staying at home. The key is to bring the same purpose, values and excellence into each one, so that your life is consistent rather than divided.",
        },
      ],
      check: [
        "Which four avenues of productive work does this lesson describe?",
        "Why is household stewardship real work, even when it is unpaid?",
        "Which avenues are you using now, and do you bring the same values into each?",
      ],
      insight: "Every honest avenue of work can carry your purpose.",
    }),
    core({
      objectives: [
        "Distinguish chosen and imposed career transitions.",
        "Weigh economic pressure against non-negotiable values.",
        "Prepare practically for future transitions.",
      ],
      hook: "In a changing economy, almost every adult will face a major career transition: a retrenchment, a new opportunity, a move or a change of industry. How you decide in those moments can shape the next decade.",
      sections: [
        {
          heading: "Chosen and imposed transitions",
          body: "Some transitions are chosen, such as a promotion, a new venture or a deliberate change of career. Others are imposed, such as job loss, illness, company closure or the need to relocate for family. Chosen transitions carry the risk of overconfidence; imposed ones carry the risk of panic. Recognising which kind you face helps you slow down and think clearly rather than reacting on impulse.",
        },
        {
          heading: "Economic pressure: real, but not the only voice",
          body: "Financial pressure during a transition is real. Rent, school fees and family responsibilities do not pause while you decide. Those factors must be taken seriously. But when fear and immediate need are the only voices in the room, people often accept the first option, even one that damages their health, family or integrity. Good decisions hold financial reality and long-term purpose together.",
        },
        {
          heading: "Value-driven decisions",
          body: "A value-driven transition asks better questions. What are my non-negotiable values? Which of my skills are transferable? What needs are growing in my community? Who can advise me? If a high-paying offer requires practices that conflict with your core values, weigh it honestly against them, and be willing to decline it. Values are only real if they shape choices that cost something.",
        },
        {
          heading: "Preparing before you need to",
          body: "The best time to prepare for a transition is before it arrives. Build an emergency savings fund. Invest in new skills before they are needed. Keep a network of relationships alive, not only when you need a favour. Keep a record of your achievements. People who prepare this way face transitions with options rather than desperation.",
        },
      ],
      check: [
        "What is the difference between a chosen and an imposed transition?",
        "Why is it risky to let financial fear be the only voice in a career decision?",
        "What is one preparation step you could take now for a future transition?",
      ],
      insight: "Let values steer your transitions while you take practical realities seriously.",
    }),
    core({
      objectives: [
        "Distinguish excellence from perfectionism.",
        "Describe the everyday habits that make up excellence.",
        "Turn one ordinary task into meaningful service.",
      ],
      hook: "Think of the best service you have ever received: a nurse who explained everything, a mechanic who was honest about the fault, a clerk who solved your problem kindly. You probably remember the person more than the place. That is excellence turned into impact.",
      sections: [
        {
          heading: "Excellence is not perfectionism",
          body: "Excellence is doing your work to the best of your ability because the work and the people it serves deserve it. Perfectionism looks similar but has a different root: fear of failure or of being judged. Perfectionism often delays work, hides mistakes and burns people out. Excellence is motivated by respect for others, so it can admit errors, ask for help and finish the job on time.",
        },
        {
          heading: "What excellence looks like",
          body: "Excellence shows up in ordinary habits: preparing before a meeting, checking details, keeping honest records, finishing what you start and going a little further than the minimum. It does not require a prestigious job. A receptionist can be excellent in how she greets visitors and keeps appointments; a farmer can be excellent in how he manages soil and keeps promises to buyers.",
        },
        {
          heading: "Turning tasks into service",
          body: "Impact happens when excellent work is pointed at people. A mechanic who honestly explains the fault and fixes it thoroughly turns a repair into service. A manager who develops her team turns supervision into service. Asking \"Who is at the end of this task, and what do they need?\" changes how ordinary work is done. Over time, this builds reputation, opens opportunities and makes a real difference in people's lives.",
        },
      ],
      check: [
        "How does excellence differ from perfectionism in its motivation?",
        "Which everyday habit of excellence is weakest in your work?",
        "Who is at the end of the most repetitive task you do, and how could you serve them better?",
      ],
      insight: "Excellence is respect for people, expressed through the quality of your work.",
    }),
  ],
  "PURP 104": [
    core({
      objectives: [
        "Compare theological, philosophical and cultural views of life design.",
        "Explain how this module uses the word destiny.",
        "Reflect on how your beliefs about destiny shape your choices.",
      ],
      hook: "\"It was written.\" \"God has a plan.\" \"Everything happens for a reason.\" These phrases are spoken at weddings, funerals and in hospital corridors. They can bring deep comfort, or they can quietly excuse inaction. What we believe about destiny matters for how we live.",
      sections: [
        {
          heading: "Theological views",
          body: "Many faith traditions teach that God has intentions and a plan for each person's life. Some emphasise God's sovereign choice; others emphasise God's invitation and human response. Most hold both together: a God who designs with purpose and people who are called to respond, choose and act. This view gives a deep sense of security and significance, since your life is not an accident.",
        },
        {
          heading: "Philosophical views",
          body: "Philosophical traditions approach the question differently. Some emphasise cause and effect: every event follows from earlier events, so outcomes are shaped by what came before. Others emphasise freedom: humans create meaning through their choices. Most thoughtful positions recognise that we are both shaped by forces beyond our control and responsible for how we act within them.",
        },
        {
          heading: "Cultural views",
          body: "Many cultures speak of destiny as something written at birth, carried by a name, announced by elders or linked to ancestors. These beliefs can strengthen identity and belonging, reminding a person that they carry a family's hopes. They can also create pressure or fatalism, especially when a person is told their future is fixed by birth order, clan or circumstance.",
        },
        {
          heading: "Destiny as this module uses it",
          body: "In this module, destiny means the intended end and potential a life is designed to reach: the contribution woven into a person. The key question is not whether destiny exists, but how our beliefs about it shape the way we live. A belief that inspires responsibility and hope is fruitful. A belief that leads to passivity or despair needs to be examined honestly.",
        },
      ],
      check: [
        "How do theological, philosophical and cultural views of destiny differ?",
        "What does destiny mean in this module?",
        "Does your belief about destiny make you more responsible or more passive?",
      ],
      insight: "What you believe about destiny shapes how you live today.",
    }),
    core({
      objectives: [
        "Explain why purpose requires active choice.",
        "Describe the roles of discipline and stewardship in fulfilling purpose.",
        "Recognise when waiting has become passivity.",
      ],
      hook: "A man believes God has a great plan for his life, so he stops applying for jobs and waits for the right door to open. Months pass. Is he showing faith, or misunderstanding how purpose works?",
      sections: [
        {
          heading: "Active choice",
          body: "Human agency is the capacity to make choices and act on them. Even within a designed life, people make real decisions that shape outcomes: what to study, whom to marry, how to use money, whether to forgive. Most faith traditions hold divine intention and human responsibility together. People are called to choose, labour and obey, not merely to wait. Purpose is fulfilled through participation, not observation.",
        },
        {
          heading: "Discipline",
          body: "Discipline turns intention into habit. A gift for music requires practice; a calling to lead requires learning; a vision for business requires saving and planning. Without discipline, potential remains potential. Discipline is not opposed to trust in a higher purpose; it is how that trust shows up in daily action.",
        },
        {
          heading: "Stewardship",
          body: "Stewardship means managing what you have been given, including time, gifts, resources and relationships, with care and accountability. A steward does not own the field but is responsible for its harvest. Seeing life this way removes both arrogance and passivity: arrogance because what you have was entrusted to you, and passivity because you will be asked what you did with it.",
        },
        {
          heading: "When waiting becomes passivity",
          body: "There are seasons of genuine waiting, for healing, for a decision or for an opportunity. But passive waiting, doing nothing while expecting outcomes to arrive, often leaves gifts undeveloped and opportunities unclaimed. It may feel like humility, yet it misunderstands how purpose works. The man waiting for the right door would serve his purpose better by applying, learning and preparing while he trusts.",
        },
      ],
      check: [
        "Why does purpose require human agency, even for those who believe in a divine plan?",
        "How does discipline turn potential into reality?",
        "Where in your life might you be waiting when you should be acting?",
      ],
      insight: "Purpose is fulfilled through participation, not passive waiting.",
    }),
    core({
      objectives: [
        "Distinguish circumstances, opportunities and responses.",
        "Recognise opportunities hidden within difficult circumstances.",
        "Take ownership of your response without excusing injustice.",
      ],
      hook: "Two children grow up in the same village, in the same poverty. Twenty years later, one has started a school and the other blames the village for everything. Circumstances mattered to both. Their responses made the difference.",
      sections: [
        {
          heading: "Unchosen starting points",
          body: "Circumstances are the conditions you did not choose: your birthplace, family, early experiences, health, economic setting and many events along the way. They are real and they matter. A child born into poverty faces barriers a wealthy child does not. Acknowledging this honestly is important, because pretending circumstances do not matter is both untrue and unkind.",
        },
        {
          heading: "Opportunities within circumstances",
          body: "Opportunities are openings that appear within circumstances: a scholarship, an introduction, a need you are equipped to meet, a skill learned through hardship. They are often small and easy to miss, especially when attention is fixed on what is lacking. People who make a difference are often those who train themselves to notice and seize openings within limited conditions.",
        },
        {
          heading: "Owning your response",
          body: "Response is the part you own: how you interpret what happens and what you do next. Owning your response does not mean that injustice is acceptable or that you should not work to change unfair systems. It means refusing to let circumstances have the final word. A woman born into poverty who teaches herself to read and then starts a literacy group shows the principle: circumstances shape us, but our responses define us.",
        },
      ],
      check: [
        "What is the difference between a circumstance, an opportunity and a response?",
        "Why does owning your response not mean accepting injustice?",
        "What opportunity might be hidden within a difficult circumstance you face now?",
      ],
      insight: "Circumstances shape us, but our responses define us.",
    }),
    core({
      objectives: [
        "Define fatalism and recognise it in everyday language.",
        "Tell the difference between a real limitation and an excuse.",
        "Identify the part of a problem that is yours to change.",
      ],
      hook: "\"It was not meant to be.\" Sometimes this is acceptance after doing everything possible. Sometimes it is a way of avoiding the painful question of what we could have done differently.",
      sections: [
        {
          heading: "What fatalism is",
          body: "Fatalism is the belief that outcomes are fixed regardless of what we do, so effort is pointless. It differs from faith in a higher purpose, which still expects people to act responsibly. Fatalism removes responsibility altogether. It can feel comforting, because it relieves us of the burden of choice, but it steals initiative and growth.",
        },
        {
          heading: "When spiritual language hides passivity",
          body: "Fatalism often hides inside spiritual or cultural language, making passivity sound like faith or humility. Common signs include blaming fate for failures that came from poor choices, refusing to plan because \"the future is in God's hands\" and abandoning goals at the first obstacle. Saying \"There is no point preparing; whatever is meant to happen will happen\" is fatalism disguised as humility.",
        },
        {
          heading: "Excuses: fatalism's everyday companions",
          body: "Excuses are fatalism in daily form: \"I'm too old\", \"My background won't allow it\", \"The system is against me.\" Some of these contain real truth; age, background and unfair systems do create obstacles. They become excuses when they end the conversation instead of starting the problem-solving. The test is what follows the statement: resignation, or a search for a way through.",
        },
        {
          heading: "What part is mine to change?",
          body: "Overcoming fatalism means asking honestly, \"What part of this is mine to change?\", and acting on that part. You may not control the economy, but you can control your skills and spending. You may not change your past, but you can choose your next step. Focusing on your part restores agency without denying real limitations.",
        },
      ],
      check: [
        "How does fatalism differ from faith in a higher purpose?",
        "When does a true statement about a limitation become an excuse?",
        "In one situation you face now, what part is genuinely yours to change?",
      ],
      insight: "Ask not only what was meant to be, but what is yours to do.",
    }),
    core({
      objectives: [
        "Balance trust in a higher purpose with personal responsibility.",
        "Combine strategic planning with openness.",
        "Respond to open and closed doors with wisdom.",
      ],
      hook: "A farmer prays for rain and also prepares the soil. He trusts and he works. Co-creating your path holds those two together in every area of life.",
      sections: [
        {
          heading: "Trust in a higher purpose",
          body: "Trust frees you from anxiety and from the need to control everything. It allows you to hold plans loosely, accept what you cannot change and keep hope when results are slow. Without trust, planning becomes fearful striving, and every setback feels like a disaster. Trust is not a substitute for effort, but it changes the spirit in which effort is made.",
        },
        {
          heading: "Strategic planning",
          body: "Responsibility moves you to plan. Setting goals, budgeting, learning new skills and seeking advice are not signs of weak faith; they are ways of stewarding the future. In practice, co-creation looks like praying or reflecting and then planning, setting goals and then holding them with openness. A good plan has clear next steps and room for adjustment.",
        },
        {
          heading: "Courageous action",
          body: "Plans only matter when acted upon. Courageous action means applying for the opportunity, starting the business, having the difficult conversation or making the move, even when the outcome is uncertain. Without responsibility, trust becomes passive waiting; without courage, plans stay on paper.",
        },
        {
          heading: "Open and closed doors",
          body: "Co-creation also shapes how you respond to outcomes. When doors close, you adjust without despair, learning from the experience and preparing for the next opportunity. When doors open, you walk through them prepared because you did the groundwork. Either way, you accept results with humility, knowing that your part was to be faithful, not to control everything.",
        },
      ],
      check: [
        "What happens to planning without trust, and to trust without responsibility?",
        "How can you hold a goal firmly and still remain open?",
        "How do you usually respond to a closed door, and how would co-creation change that?",
      ],
      insight: "Trust and plan, pray and act, then walk prepared through the doors that open.",
    }),
  ],
  "PURP 105": [
    core({
      objectives: [
        "Distinguish purpose, calling and ministry.",
        "Recognise how callings change across seasons of life.",
        "Describe ministry as everyday service.",
      ],
      hook: "A woman nursed her children through their early years, then led a women's group, then mentored young mothers. Was she changing purpose each time, or living one purpose through different callings?",
      sections: [
        {
          heading: "Purpose: the overarching reason",
          body: "Purpose is the overarching reason for your life: the broad contribution you are designed to make. It is often expressed in a short phrase such as \"to nurture others\", \"to bring order and justice\" or \"to teach and equip\". Purpose tends to remain constant through life, even as circumstances change.",
        },
        {
          heading: "Calling: assignments for a season",
          body: "A calling is a specific assignment within that purpose for a particular season, place or group of people. Your purpose may stay the same while your callings change: raising young children in one season, leading a team in another, mentoring the next generation in a third. A woman whose purpose is to nurture may foster children in one decade and train young mothers in the next. Recognising this protects you from thinking you have lost your purpose when a season ends.",
        },
        {
          heading: "Ministry: purpose in service",
          body: "Ministry, in its simplest sense, means service: meeting the needs of others in a way that reflects your values and convictions. It is the practical expression of purpose and calling. When you understand these three together, your service stops being random activity and becomes a faithful response to who you are and what you have been entrusted with.",
        },
      ],
      check: [
        "How is a calling different from your overall purpose?",
        "Why might a person feel they have lost their purpose when a season ends?",
        "What is your calling in this season of your life?",
      ],
      insight: "Purpose stays constant; callings change with the seasons.",
    }),
    core({
      objectives: [
        "Recognise every sphere of life as a platform for service.",
        "Describe what ministry looks like in the home, workplace and community.",
        "Explain why service in ordinary places transforms communities.",
      ],
      hook: "Many people believe ministry belongs to pastors, imams and church committees. Meanwhile, the most important service in their own lives happened at a kitchen table, in a classroom or at a hospital bedside.",
      sections: [
        {
          heading: "The home",
          body: "The home is the first platform for ministry. Raising children with love, values and discipline, caring for an elderly parent, and building a marriage of mutual respect are acts of service that shape the next generation. Much of this work is invisible, yet it may have the longest-lasting impact of any service a person gives.",
        },
        {
          heading: "The marketplace",
          body: "In business and employment, ministry looks like honest dealing, fair prices, paying workers on time and treating customers with dignity. A banker who handles money truthfully and treats clients with care is serving as genuinely as someone in a pulpit. The marketplace is where many people encounter integrity, or its absence, every day.",
        },
        {
          heading: "The classroom and the clinic",
          body: "Teachers who notice the struggling child, explain patiently and refuse to give up on learners are ministering. Health workers who treat patients with dignity, explain clearly and refuse bribes are ministering. These professions carry great power over vulnerable people, so the attitude in which they are practised matters enormously.",
        },
        {
          heading: "The neighbourhood",
          body: "In the neighbourhood, ministry means noticing and meeting needs: visiting the sick, helping a widow with land or pension paperwork, organising a clean-up, settling a dispute between neighbours, welcoming newcomers. These acts need no title or budget, only attention and willingness. Often the people best placed to help are not officials but the neighbours who live close enough to notice when something is wrong.",
        },
        {
          heading: "Why every sphere counts",
          body: "Recognising every sphere as a platform for ministry has two effects. First, it gives dignity to ordinary work and relationships, because they become places of service rather than mere obligations. Second, it multiplies impact: if every person serves faithfully where they already are, whole communities can be transformed without waiting for an institution to lead.",
        },
      ],
      check: [
        "Why should ministry not be limited to formal religious positions?",
        "What does service look like in your own workplace?",
        "Which sphere of your life have you not yet treated as a platform for service?",
      ],
      insight: "Wherever you are is a platform for service.",
    }),
    core({
      objectives: [
        "Identify the four threads that help discern a calling.",
        "Explore how your own gifts, convictions, empathy and experience connect.",
        "Test a sense of calling through action, fruit and counsel.",
      ],
      hook: "\"How do I know what I am called to?\" is one of the most common questions adults ask. Rarely is the answer a sudden voice. More often, it is a pattern that becomes clear when several threads are laid side by side.",
      sections: [
        {
          heading: "Natural gifts",
          body: "Natural gifts are the abilities you have and that others affirm: teaching, organising, healing, building, encouraging, managing money. A calling usually uses your gifts, because you are designed for the work you are called to. Ask: what do people trust me to do?",
        },
        {
          heading: "Deep convictions",
          body: "Deep convictions are the beliefs and causes you cannot stop caring about, such as justice for widows, education for girls or honesty in government. They often show up as holy frustration: something you see that you cannot accept. Convictions give a calling its fire and help you persevere when service is costly.",
        },
        {
          heading: "Empathy",
          body: "Empathy points to the people whose pain moves you most: orphans, prisoners, young mothers, the sick, struggling entrepreneurs, young people without direction. You cannot serve everyone, and trying to will exhaust you. Noticing whose suffering stirs you most, whose stories you cannot forget and whose needs you keep returning to, often reveals where your calling lies.",
        },
        {
          heading: "Lived experience",
          body: "Your struggles and victories have equipped you to help others walking a similar road. A person who survived addiction may be called to support others in recovery; someone who rebuilt after bankruptcy may help small business owners. Experience that once felt wasted can become the very qualification for your calling.",
        },
        {
          heading: "Testing a calling",
          body: "Where these threads come together, a calling usually begins to appear. Discernment takes time, honesty and counsel. Try small acts of service, notice what bears fruit and listen to people who know you well. A true calling is usually confirmed by fruit, by peace and by the affirmation of others, rather than by a single dramatic moment.",
        },
      ],
      check: [
        "What are the four threads that help discern a calling?",
        "Which of your past struggles might equip you to help others?",
        "What small act of service could test a sense of calling you have?",
      ],
      insight: "Callings appear where gifts, convictions, empathy and experience meet.",
    }),
    core({
      objectives: [
        "Explain why self-fulfilment is good but not final.",
        "Recognise when life becomes centred only on the self.",
        "Describe how serving others deepens meaning.",
      ],
      hook: "Some of the most successful people are also the loneliest. They achieved everything they wanted for themselves and discovered that a life which only serves itself becomes small, however large it looks from outside.",
      sections: [
        {
          heading: "Self-fulfilment is good, but not final",
          body: "Developing your gifts, enjoying your work and caring for your wellbeing are good things. Purpose does not ask you to neglect yourself or to treat every personal joy with suspicion. A person who is exhausted, unskilled or unhealthy has less to give, and someone who has never developed their abilities has little to offer. Self-fulfilment becomes part of purpose when it prepares you to serve: the degree that equips you to teach, the rest that lets you keep caring, the success that gives you resources to share.",
        },
        {
          heading: "When the self becomes the goal",
          body: "The problem comes when the self becomes the final goal and life only serves itself. Every decision is then measured by personal comfort, status or pleasure. Such a life may look successful, but it tends to grow small: relationships become transactional, generosity shrinks and meaning fades once the next goal is reached.",
        },
        {
          heading: "How service deepens meaning",
          body: "Purpose reaches its fullness when it moves into social impact: using your gifts to make life better for others. Serving deepens meaning in at least three ways. It connects you to something bigger than yourself. It confirms your gifts through real results. And it builds relationships of gratitude and trust that enrich your own life. Service is not only something you give; it also shapes and validates who you are.",
        },
      ],
      check: [
        "When does self-fulfilment become a problem?",
        "What are three ways serving others deepens meaning?",
        "How could one of your personal achievements be turned towards serving others?",
      ],
      insight: "A life that serves only itself grows small; service makes it full.",
    }),
    core({
      objectives: [
        "Define stewardship of gifts.",
        "Apply a four-step framework for sustainable service.",
        "Build support, accountability and rest into your service.",
      ],
      hook: "A volunteer throws herself into serving for three months, then burns out and stops completely. Her compassion was real. What was missing was a way to sustain it.",
      sections: [
        {
          heading: "What stewardship means",
          body: "Stewardship of gifts means treating your abilities, time and resources as entrusted to you for the good of others, and managing them faithfully. It asks three questions: what have I been given, who is it for, and how can I use it regularly without burning out? Stewardship turns compassion from a feeling into a practice.",
        },
        {
          heading: "From compassion to commitment",
          body: "The first two steps of the framework turn good feelings into a plan. Step one is to identify the gift and the need it meets: an accountant notices that market women struggle to keep records; a retired teacher notices children falling behind in reading. Step two is to commit to a specific, regular expression of service, such as tutoring two children every Saturday or helping at a clinic once a month. A clear, modest commitment is more powerful than a vague intention to help whenever possible, because it can be planned for, protected and kept.",
        },
        {
          heading: "Support, accountability and rest",
          body: "The last two steps keep service going. Step three is to build in support and accountability by serving alongside others, so that the work does not depend on one person and someone notices when you are struggling. Step four is to review and rest regularly: every few months, ask whether the service is still bearing fruit and whether you are still well enough to give it. Sustainable service requires renewal. People who serve alone, without rest or review, often burn out and stop completely. Small, steady faithfulness will outlast and outperform occasional grand gestures.",
        },
      ],
      check: [
        "What three questions does stewardship ask?",
        "What are the four steps of the stewardship framework?",
        "What would make your current service more sustainable?",
      ],
      insight: "Small, steady faithfulness outlasts grand gestures.",
    }),
  ],
};
