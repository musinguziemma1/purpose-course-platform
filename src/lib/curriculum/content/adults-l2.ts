import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose Program for Adults · Level 2: Intermediate – Purpose Discovery and Clarity. */
export const ADULTS_LEVEL_2: Record<string, AuthoredModule> = {
  "PURP 201": {
    lessons: [
      lesson({
        hook: "Many adults have spent years trying to become a better version of someone else: a successful relative, an admired leader, a celebrated friend. Purpose discovery begins when you stop copying and start listening.",
        teaching: [
          "Purpose discovery is a process, not a single moment of revelation. It moves from outward imitation, borrowing other people's paths, to inward discernment: paying careful attention to how you were made and what you have lived through. Imitation asks, \"What did they do?\" Discernment asks, \"What have I been given, and what is it for?\"",
          "The process has recognisable stages: noticing patterns in your life, naming them honestly, testing them through small actions and confirming them through fruit and wise counsel. It requires patience. Clarity usually grows layer by layer, and each layer gives you enough light for the next step.",
        ],
        inPractice: [
          "Admiring a mentor's path without assuming that your path must look the same.",
          "Setting aside regular time to reflect on what consistently energises you and what drains you.",
          "Treating new insights about yourself as hypotheses to test, not final verdicts.",
        ],
        insight: "You will not discover your purpose by studying someone else's life more closely than your own.",
        practice: "Write the names of two people whose lives you have tried to copy. For each, note what you genuinely admire and what simply does not fit who you are. Finish with one sentence about what that tells you about yourself.",
      }),
      lesson({
        hook: "Your life has been leaving you clues for years: the things you do effortlessly, the injustices that keep you awake, the experiences you could never forget. Most people walk past these clues without examining them.",
        teaching: [
          "This lesson examines four kinds of clue. Natural gifts are the abilities that come easily to you and that others regularly affirm. Recurring passions are the activities and subjects you keep returning to, even without reward. Deep burdens are the needs and injustices that grieve you more than they seem to grieve others. Defining life experiences are the moments, painful or joyful, that changed the way you see the world.",
          "No single clue tells the whole story. A gift without a burden may become a hobby; a burden without a gift may become frustration. When several clues point in the same direction, you are close to something important. The aim is to gather the clues honestly and look for where they converge.",
        ],
        inPractice: [
          "Noticing that friends always ask you to explain difficult ideas, which may be a gift for teaching.",
          "Recognising that you are deeply troubled by children dropping out of school, which may be a burden.",
          "Seeing how surviving a serious illness gave you unusual empathy for patients and their families.",
        ],
        insight: "Purpose often hides in plain sight, in the gifts you take for granted and the burdens you cannot shake.",
        practice: "Create a \"clue journal\" page with four headings: gifts, passions, burdens and defining experiences. Write at least three entries under each, then draw lines connecting the entries that seem related.",
      }),
      lesson({
        hook: "\"Our family are lawyers.\" \"A respectable person has a government job.\" \"By your age you should be married and settled.\" Scripts like these are often spoken with love, and they can still lead you far from your own calling.",
        teaching: [
          "External expectations come from family scripts, peer pressure, cultural norms and social comparison. Some of them carry wisdom and should be weighed seriously. But when they become the main voice in your decisions, you can end up living a life that is respectable but not truly yours. The result is often quiet frustration, resentment or burnout.",
          "An authentic calling is recognised by alignment with your gifts, convictions and story, and often by a sense of peace even when the path is difficult. Breaking free from external scripts does not require rebellion or disrespect. It requires honest reflection, respectful conversations and the courage to take ownership of your own direction.",
        ],
        inPractice: [
          "Respectfully explaining to your parents why you are pursuing a different path, with a clear plan to show your seriousness.",
          "Noticing when you are making a decision mainly to impress peers or keep up with them.",
          "Asking yourself, \"If no one would ever know, would I still choose this?\"",
        ],
        insight: "Respect the voices that love you, but let your calling be decided by the One who made you and the life you were given.",
        practice: "Write three expectations others have placed on your life. For each, mark whether it aligns with your gifts and convictions, partly aligns or conflicts. For any that conflict, write how you could respectfully begin to take ownership of that area.",
      }),
      lesson({
        hook: "Purpose is never only about you. It becomes clear at the place where what you are good at meets what the world around you genuinely needs.",
        teaching: [
          "Self-knowledge on its own can become self-absorption. Purpose takes shape when you connect what matters to you with contribution to others. This means looking honestly at the human and community needs around you, such as unemployment, broken families, poor health, weak leadership or lack of opportunity, and asking where your strengths could make a difference.",
          "The strongest sense of purpose is usually found in specific needs rather than general causes. \"Helping people\" is too broad to act on; \"helping first-generation university students stay in school\" can be planned, practised and measured. The more specific the need, the clearer your contribution becomes.",
        ],
        inPractice: [
          "An accountant who sees small traders failing through poor record-keeping and offers simple bookkeeping training.",
          "A nurse who notices young mothers lacking support and starts a monthly health and parenting group.",
          "A retired civil servant who helps community members navigate government services and paperwork.",
        ],
        insight: "Your strengths become purpose when they are pointed at a real need.",
        practice: "List your three strongest gifts and three needs in your community that concern you. Draw lines between gifts and needs that could connect, then write one specific contribution statement: \"I can use my ___ to help ___ with ___.\"",
      }),
      lesson({
        hook: "Clarity rarely arrives in a noisy life. It grows in the space you deliberately create to think, write, listen and reflect.",
        teaching: [
          "This lesson introduces four practical habits for clarity. Journaling helps you notice patterns in your thoughts and feelings over time. Life-story mapping lays out the key events of your life so you can see the themes running through them. Trusted feedback invites people who know you well to share what they see. Quiet reflection, including prayer, meditation or silence, creates space for deeper insight.",
          "These habits work best when practised regularly rather than occasionally. Ten minutes of journaling a few times a week will reveal more over three months than one long session. Clarity is cumulative: each small habit adds a piece to the picture until the shape of your purpose becomes easier to see.",
        ],
        inPractice: [
          "Ending each week by writing about the moment you felt most alive and the moment you felt most drained.",
          "Drawing a life map with highs, lows and turning points, and noting what each taught you.",
          "Asking three trusted people, \"When have you seen me at my best?\" and comparing their answers.",
        ],
        insight: "Clarity is not found in a single moment; it is built in small, repeated moments of attention.",
        practice: "Choose two of the four clarity habits and schedule them for the next four weeks. At the end of that time, write a short summary of what you have learned about your purpose and bring it to your next group session.",
      }),
    ],
    quiz: [
      q(
        "What movement does purpose discovery involve, according to this module?",
        [
          "From outward imitation to inward discernment",
          "From inward reflection to copying successful people",
          "From personal choice to family tradition",
          "From service to self-interest",
        ],
        0,
        "Discovery moves away from borrowing other people's paths towards paying attention to how you were made and what you have lived through.",
      ),
      q(
        "Which of the following is one of the four clues to purpose examined in the module?",
        ["Current salary", "Deep burdens", "Social media following", "Job title"],
        1,
        "The four clues are natural gifts, recurring passions, deep burdens and defining life experiences.",
      ),
      q(
        "What characterises an authentic calling compared with external expectations?",
        [
          "It always matches family tradition",
          "It is always easy and comfortable",
          "It aligns with your gifts, convictions and story, often with a sense of peace",
          "It impresses your peers",
        ],
        2,
        "An authentic calling fits who you are and what you have lived, even when the path is demanding.",
      ),
      q(
        "Why does the module recommend focusing on specific needs rather than general causes?",
        [
          "Because general causes are unimportant",
          "Because specific needs are easier to ignore",
          "Because specific needs bring recognition",
          "Because specific needs can be planned for, acted on and measured",
        ],
        3,
        "\"Helping people\" is too broad to act on; a specific need clarifies your contribution.",
      ),
      q(
        "Which set lists the practical habits for clarity taught in this module?",
        [
          "Journaling, life-story mapping, trusted feedback and quiet reflection",
          "Networking, advertising, competing and comparing",
          "Waiting, guessing, copying and hoping",
          "Planning holidays, shopping, socialising and resting",
        ],
        0,
        "The four habits are journaling, life-story mapping, trusted feedback and quiet reflection.",
      ),
    ],
    exam: [
      q(
        "Peter chose engineering because his father and brothers are engineers. He is competent but unfulfilled and is drawn to teaching. What concept from PURP 201 best explains his situation?",
        [
          "He lacks natural gifts",
          "He has followed an external family script rather than an authentic calling",
          "He should never change direction",
          "Engineering and purpose cannot connect",
        ],
        1,
        "Peter's path was shaped by family expectations rather than discernment of his own gifts and calling.",
      ),
      q(
        "Which observation is most likely a clue to purpose rather than a passing interest?",
        [
          "Enjoying a film you watched last weekend",
          "Liking a new restaurant",
          "A burden for street children that has stayed with you for years and that you keep acting on",
          "Being curious about a popular trend",
        ],
        2,
        "Recurring burdens and passions that persist over time are significant clues to purpose.",
      ),
      q(
        "Which purpose contribution statement is the strongest?",
        [
          "\"I want to make the world better.\"",
          "\"I want to help people somehow.\"",
          "\"I want to be successful.\"",
          "\"I will use my teaching gift to help secondary school girls in my district stay in school.\"",
        ],
        3,
        "The strongest statements connect a specific gift to a specific need and group of people.",
      ),
      q(
        "Why does the module emphasise practising clarity habits regularly rather than occasionally?",
        [
          "Because clarity is cumulative and patterns appear over time",
          "Because occasional reflection is harmful",
          "Because habits replace the need for counsel",
          "Because clarity comes only once in a lifetime",
        ],
        0,
        "Regular journaling, mapping, feedback and reflection build insight over time, revealing patterns that one session cannot.",
      ),
    ],
  },

  "PURP 202": {
    lessons: [
      lesson({
        hook: "Walk through any cemetery and you are walking over unwritten books, unbuilt businesses, unsung songs and unrealised inventions. The greatest waste is not poverty of resources, but potential that never left its owner.",
        teaching: [
          "Potential is the capability that exists within you but has not yet been fully expressed. It is dormant ability: what you could do but have not yet done. Demonstrated capacity is what you have already proven you can do. Everyone carries far more potential than they have demonstrated, and the gap between the two is where growth happens.",
          "Potential is closely connected to purpose. Your purpose describes the contribution you are designed to make; your potential is the raw capability that makes that contribution possible. Understanding your potential gives you a reason to keep growing: you are not yet the full version of who you could be.",
        ],
        inPractice: [
          "Realising that your ability to resolve family disputes points to untapped potential in mediation or leadership.",
          "Recognising that the business you have dreamed about for years remains potential until you take the first step.",
          "Noticing that a skill you used once under pressure could be developed into a strength.",
        ],
        insight: "What you have already done is the floor of your ability, not the ceiling.",
        practice: "Draw two columns: \"Demonstrated capacity\" (what I have proven I can do) and \"Dormant potential\" (what I sense I could do but have not yet done). Fill both, then circle one dormant item you want to develop in the next six months.",
      }),
      lesson({
        hook: "You cannot develop what you have never named. Many people undervalue their abilities simply because those abilities come so naturally that they assume everyone has them.",
        teaching: [
          "A personal inventory has three parts. Innate strengths are the natural abilities and tendencies you were born with, such as empathy, creativity, analytical thinking or physical skill. Acquired skills are what you have learned through education, work and experience, such as languages, technical expertise or management. Opportunities are the openings around you: networks, resources, timing and needs that your strengths and skills could meet.",
          "Taking inventory is an act of honest gratitude, not pride. It helps you see what you have been entrusted with and how it might be combined. Often the most powerful contributions come from unusual combinations: a gift for storytelling plus training in health, or business skills plus a passion for agriculture.",
        ],
        inPractice: [
          "Listing languages you speak, tools you can use and systems you understand as acquired skills.",
          "Asking colleagues what they rely on you for, to reveal strengths you may overlook.",
          "Noticing an opportunity such as a growing local market, a new programme or an unmet need in your community.",
        ],
        insight: "Your unique combination of strengths, skills and opportunities is a gift no one else carries in quite the same way.",
        practice: "Complete a personal inventory with at least five innate strengths, five acquired skills and three current opportunities. Then write one idea for combining two items from different lists into a new contribution.",
      }),
      lesson({
        hook: "Potential is rarely lost in one dramatic failure. It is usually smothered slowly by fear, comfort, negativity and the belief that circumstances have already decided your future.",
        teaching: [
          "This lesson examines four barriers. Fear of failure keeps people from attempting anything they might not do perfectly. Comfort zones feel safe but prevent stretching. Negative attitudes such as cynicism, self-pity or constant complaint drain the energy needed for growth. Limiting circumstances, including poverty, lack of education or difficult family situations, are real obstacles that can feel permanent.",
          "Each barrier can be addressed. Fear shrinks when you take small, manageable risks and learn from them. Comfort zones expand through gradual stretching. Negative attitudes change when you practise gratitude and surround yourself with constructive voices. Limiting circumstances can be navigated through creativity, community support and persistence, even when they cannot be removed at once.",
        ],
        inPractice: [
          "Volunteering to present at a meeting even though public speaking makes you nervous.",
          "Noticing when you say \"I can't\" and replacing it with \"I haven't learned how yet.\"",
          "Joining a savings group or skills programme to work around financial limitations.",
        ],
        insight: "Comfort is a pleasant place to visit, but potential dies if you live there.",
        practice: "Identify which of the four barriers affects you most. Write one specific situation where it held you back, and one small, uncomfortable step you will take within the next week to push against it.",
      }),
      lesson({
        hook: "Potential is like a seed that needs soil, water and time. In human life, that soil is learning, the water is mentorship and the time is filled with self-discipline.",
        teaching: [
          "Continuous learning keeps your abilities growing through reading, courses, observation and practice. Mentorship accelerates growth by giving you access to someone else's experience, wisdom and correction; a good mentor can help you avoid years of trial and error. Self-discipline is the daily commitment to practise, improve and stay focused even when progress feels slow.",
          "These three work together. Learning without discipline produces knowledge that is never applied. Discipline without learning can repeat the same mistakes. Mentorship without either becomes inspiration without transformation. When all three are present, potential steadily becomes capacity.",
        ],
        inPractice: [
          "Setting aside thirty minutes every weekday to study a skill connected to your purpose.",
          "Approaching someone you respect and asking for a monthly mentoring conversation.",
          "Tracking a new habit for sixty days to build consistency before evaluating results.",
        ],
        insight: "Potential is liberated not by wishing, but by learning, being mentored and practising, again and again.",
        practice: "Write a growth plan with three lines: what I will learn (and how), who could mentor me (and when I will ask) and what daily discipline I will practise. Contact your potential mentor within the next seven days.",
      }),
      lesson({
        hook: "A gift that is never developed benefits no one. A gift that is developed only for personal gain benefits few. A gift that is developed and offered in service can bless many.",
        teaching: [
          "Responsible stewardship of abilities means treating your gifts and skills as entrusted to you, and developing them so that you can serve others effectively. It carries two responsibilities: to grow what you have been given, and to use it for the good of others rather than only for yourself.",
          "Stewardship also means accountability. Over time, people are asked what they did with what they were given. Developing personal capacity is therefore not selfish. The better equipped you are, the more effectively you can serve your family, workplace and community.",
        ],
        inPractice: [
          "A gifted musician who trains young people in the community rather than performing only for income.",
          "A professional who keeps building expertise so that she can mentor others and lead projects that serve the public.",
          "A business owner who develops management skills so that his company can employ more people.",
        ],
        insight: "Your growth is not only for you; it is preparation for the people you are meant to serve.",
        practice: "Choose three areas of potential you need to develop. For each, write how you will develop it, by when, and whom it will help when developed. This becomes your 3-Area Potential Liberation & Discipline Plan for the module output.",
      }),
    ],
    quiz: [
      q(
        "What is the difference between potential and demonstrated capacity?",
        [
          "They mean exactly the same thing",
          "Potential is what you have already done; capacity is what you might do",
          "Potential is dormant ability not yet expressed; demonstrated capacity is what you have already proven you can do",
          "Potential only applies to children",
        ],
        2,
        "Potential is untapped capability. Demonstrated capacity is what you have already shown. Growth happens in the gap between them.",
      ),
      q(
        "Which three parts make up the personal inventory described in the module?",
        [
          "Innate strengths, acquired skills and opportunities",
          "Income, assets and debts",
          "Friends, family and colleagues",
          "Hobbies, holidays and interests",
        ],
        0,
        "The inventory covers natural strengths, learned skills and the openings around you that they could meet.",
      ),
      q(
        "Which of the following is NOT one of the barriers to potential named in the module?",
        ["Fear of failure", "Comfort zones", "Negative attitudes", "Continuous learning"],
        3,
        "Continuous learning liberates potential. Fear of failure, comfort zones, negative attitudes and limiting circumstances restrict it.",
      ),
      q(
        "Which three elements work together to liberate potential?",
        [
          "Luck, timing and connections",
          "Continuous learning, mentorship and self-discipline",
          "Wealth, status and education",
          "Rest, comfort and entertainment",
        ],
        1,
        "Learning provides knowledge, mentorship accelerates growth and discipline turns both into consistent practice.",
      ),
      q(
        "According to the module, why is developing personal capacity not selfish?",
        [
          "Because it guarantees wealth",
          "Because others will admire you",
          "Because capacity should be kept private",
          "Because the better equipped you are, the more effectively you can serve others",
        ],
        3,
        "Responsible stewardship develops abilities so they can be offered in service to family, work and community.",
      ),
    ],
    exam: [
      q(
        "Esther has dreamed of starting a catering business for ten years but has never taken a step. Which concept best describes her situation?",
        [
          "Dormant potential that has not yet become demonstrated capacity",
          "A lack of natural gifts",
          "Responsible stewardship",
          "A completed purpose",
        ],
        0,
        "Esther's dream is real potential, but it remains dormant until she acts to develop and express it.",
      ),
      q(
        "A professional refuses new assignments because they might expose his weaknesses. Which barrier is most evident?",
        ["Limiting circumstances", "Lack of mentorship", "Fear of failure and the pull of a comfort zone", "Too much learning"],
        2,
        "Avoiding stretching assignments to protect against possible failure shows fear of failure and a comfort-zone mindset.",
      ),
      q(
        "Why might learning without self-discipline fail to liberate potential?",
        [
          "Because learning is always harmful",
          "Because knowledge that is never practised does not become capacity",
          "Because discipline replaces learning",
          "Because mentors discourage discipline",
        ],
        1,
        "The module teaches that learning, mentorship and discipline must work together; knowledge alone is not transformation.",
      ),
      q(
        "Which example best demonstrates responsible stewardship of abilities?",
        [
          "Hiding a talent to avoid criticism",
          "Using a skill only to gain personal recognition",
          "Waiting for perfect conditions before using a gift",
          "Developing a skill and using it to train and empower others",
        ],
        3,
        "Responsible stewardship means growing what you have been given and using it for the benefit of others.",
      ),
    ],
  },

  "PURP 203": {
    lessons: [
      lesson({
        hook: "Most people think of legacy as what is read at a funeral or written in a will. But every day, whether you notice it or not, you are already writing the story others will tell about you.",
        teaching: [
          "Legacy is the lasting influence your life leaves on people, communities and generations. It includes what you leave for others, such as resources, institutions and work, and what you leave in others: values, character, encouragement and example. The second kind usually lasts longer.",
          "This module presents legacy as a daily practice rather than an end-of-life event. You do not decide your legacy at the end; you build it every day through the way you treat people, keep your word and use your time. Asking \"How will I be remembered?\" is not morbid. It is one of the clearest ways to decide how to live now.",
        ],
        inPractice: [
          "A grandmother remembered not for her possessions, but for the way she prayed for and encouraged every grandchild.",
          "A teacher whose former students still quote what she taught them decades later.",
          "A manager remembered for developing people, not just for meeting targets.",
        ],
        insight: "Legacy is not what you leave at the end; it is what you live every day.",
        practice: "Think of someone who has left a strong legacy in your life. Write what they did, how they made you feel and what you still carry from them. Then write one quality of theirs you want to carry forward.",
      }),
      lesson({
        hook: "A single brick does not look like a house. But lay one brick carefully every day for years, and a building rises. Legacy is built the same way, through ordinary choices repeated over time.",
        teaching: [
          "Everyday choices compound. Small acts of integrity build a reputation for trustworthiness. Regular time with your children builds deep relationships. Consistent savings and generosity build stability and blessing. The opposite is also true: small compromises, neglected relationships and careless habits compound into regret.",
          "Priorities reveal what you are building. How you spend your time, money and attention each day is the clearest indicator of your future legacy. If what you do daily does not match what you hope to be remembered for, the gap will not close by itself. It closes through deliberate changes in daily habits.",
        ],
        inPractice: [
          "Choosing to put your phone away during family meals so that your children experience your full attention.",
          "Keeping small promises, such as returning calls and paying back small loans, because they build trust.",
          "Giving regularly, even modestly, to causes you believe in.",
        ],
        insight: "Your habits today are the authors of your legacy tomorrow.",
        practice: "Review the past seven days and list your most repeated habits. Next to each, write whether it builds the legacy you want, erodes it or is neutral. Choose one eroding habit to replace this week.",
      }),
      lesson({
        hook: "Few people remember who won a national award twenty years ago. Almost everyone remembers the person who believed in them when no one else did.",
        teaching: [
          "Temporary recognition includes applause, titles, trophies, wealth and public attention. These things are not wrong, but they fade quickly. Titles pass to successors, wealth is spent or divided and applause moves to the next person. If recognition becomes the goal, a life can feel successful while leaving little behind.",
          "Lasting contribution is the positive difference you make in the lives of others: people helped, developed, encouraged, healed or freed. It outlives you because it continues in them. The question that separates the two is simple: am I seeking to be seen, or seeking to make a difference?",
        ],
        inPractice: [
          "A leader who shares credit generously so that the team's growth becomes the real achievement.",
          "A wealthy businessman who uses his resources to fund scholarships rather than only accumulating assets.",
          "A community worker who quietly supports families for years without seeking public praise.",
        ],
        insight: "Applause fades in a moment; changed lives echo for generations.",
        practice: "Write two lists: achievements I hope to be recognised for, and contributions I hope will outlive me. Compare them honestly, then choose one contribution you will invest in this month.",
      }),
      lesson({
        hook: "When people speak about those who changed their lives, they rarely mention possessions. They talk about time given, character shown and service offered.",
        teaching: [
          "This lesson identifies three pillars of enduring remembrance. Investing in relationships means giving time, attention and care to the people around you, especially family, friends and those you mentor. Modelling strong character means living with integrity, kindness and courage so that others learn from your example. Serving others means using your gifts to meet real needs.",
          "These pillars are available to everyone, whatever their wealth or position. A person with few resources can leave a powerful legacy through love, character and service, while a wealthy person who neglects these pillars may be quickly forgotten. Enduring remembrance is built through what you give of yourself.",
        ],
        inPractice: [
          "Scheduling regular one-to-one time with each of your children or those you mentor.",
          "Keeping your integrity in a costly situation, knowing that others are watching and learning.",
          "Committing to a long-term act of service, such as mentoring a young person through their studies.",
        ],
        insight: "People remember you for how you made them feel, who you were and what you gave.",
        practice: "For each pillar (relationships, character and service), write one action you will take in the next month and the person or group it will affect. Share your plan with someone who will hold you accountable.",
      }),
      lesson({
        hook: "Imagine reading your own eulogy, written by people who know you well. Would it describe the person you are today, or the person you hope to become?",
        teaching: [
          "Aligning today with tomorrow means deliberately bringing your current routines into line with the legacy you want to leave. Start by writing a clear picture of how you want to be remembered by your family, your colleagues and your community. Then compare that picture with how you actually spend your time, energy and resources.",
          "Where there is a gap, design specific habits to close it. If you want to be remembered as a present parent, schedule family time as seriously as work meetings. If you want to be remembered for generosity, build regular giving into your budget. Review this alignment periodically, because seasons change and drift happens quietly.",
        ],
        inPractice: [
          "Writing a short legacy vision and placing it somewhere you will see it every morning.",
          "Adding one \"legacy habit\" to your weekly calendar, such as mentoring, family time or service.",
          "Conducting a quarterly review: does my calendar reflect my legacy vision?",
        ],
        insight: "The legacy you want tomorrow must be scheduled today.",
        practice: "Write your Personal Legacy Vision: a paragraph describing how you would like to be remembered. Then list three alignment habits you will begin now to move towards it. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does this module define legacy?",
        [
          "Only the money and property a person leaves behind",
          "The lasting influence a life leaves on people, communities and generations, built daily",
          "The awards a person receives",
          "Something to think about only near the end of life",
        ],
        1,
        "Legacy is lasting influence, built through daily practice, including what we leave for others and in others.",
      ),
      q(
        "Why do everyday choices matter so much for legacy?",
        [
          "Because only major decisions shape legacy",
          "Because choices have no long-term effect",
          "Because small choices compound over time into character, relationships and reputation",
          "Because daily choices are always forgotten",
        ],
        2,
        "Small acts of integrity, care and discipline compound, as do small compromises and neglect.",
      ),
      q(
        "What is the key difference between temporary recognition and lasting contribution?",
        [
          "Recognition fades quickly, while contribution continues in the lives of people helped",
          "Recognition always lasts longer",
          "Contribution is only possible for wealthy people",
          "There is no difference",
        ],
        0,
        "Titles and applause pass quickly. Contribution continues in the people whose lives were changed.",
      ),
      q(
        "Which are the three pillars of enduring remembrance?",
        [
          "Wealth, power and fame",
          "Titles, awards and possessions",
          "Education, travel and connections",
          "Investing in relationships, modelling strong character and serving others",
        ],
        3,
        "The pillars are relationships, character and service, all available regardless of wealth or position.",
      ),
      q(
        "What is the first step in aligning today with tomorrow?",
        [
          "Writing a clear picture of how you want to be remembered and comparing it with your current routines",
          "Waiting until retirement to think about legacy",
          "Focusing only on career achievements",
          "Making a will",
        ],
        0,
        "Alignment begins with a clear legacy vision, compared honestly with how you spend your time and resources now.",
      ),
    ],
    exam: [
      q(
        "A father says he wants to be remembered as present and caring, but he works every weekend and is always on his phone at home. What does PURP 203 suggest?",
        [
          "His intentions are enough",
          "Legacy is only about providing financially",
          "He should wait until his children are older",
          "His daily routines must change to match the legacy he wants",
        ],
        3,
        "Legacy is built through daily practice; the gap between intention and routine closes only through deliberate change.",
      ),
      q(
        "Which of these is most likely to create a lasting legacy?",
        [
          "Winning an industry award",
          "Holding an impressive job title",
          "Mentoring young people consistently over many years",
          "Owning a large house",
        ],
        2,
        "Lasting contribution continues in the lives of the people you develop and serve.",
      ),
      q(
        "Why does the module say the pillars of enduring remembrance are available to everyone?",
        [
          "Because they depend on relationships, character and service rather than wealth or position",
          "Because everyone becomes famous eventually",
          "Because legacy is decided by chance",
          "Because they require no effort",
        ],
        0,
        "Love, character and service can be offered by anyone, whatever their resources.",
      ),
      q(
        "Why should legacy alignment be reviewed periodically?",
        [
          "Because legacy visions should change every week",
          "Because seasons change and drift happens quietly over time",
          "Because reviewing replaces action",
          "Because others will check",
        ],
        1,
        "Without regular review, routines slowly drift away from the legacy vision, even with good intentions.",
      ),
    ],
  },

  "PURP 204": {
    lessons: [
      lesson({
        hook: "Every day you make dozens of decisions about your time, money, relationships and opportunities. Without a clear sense of purpose, each decision is made from scratch. With a purpose statement, many of them are already half-made.",
        teaching: [
          "A purpose statement is a short written expression of why you exist and what you are committed to contributing. It serves three roles. It is a compass for decisions, helping you choose between options. It is a filter for priorities, helping you say yes to what matters and no to distractions. It is an anchor in difficult seasons, reminding you why you persevere.",
          "A purpose statement does not have to be perfect or permanent. It captures your best current understanding and can be refined as you grow. Its value lies not in sounding impressive, but in being used: read, remembered and applied to real choices.",
        ],
        inPractice: [
          "Using your statement to decide whether to accept a new committee role or decline it.",
          "Reading your statement during a discouraging season to remember why you started.",
          "Sharing your statement with your spouse or mentor so that they can help you stay aligned.",
        ],
        insight: "A purpose statement turns a vague sense of direction into a tool you can use every day.",
        practice: "Think of a recent decision you struggled with. Write how a clear purpose statement might have made that decision easier. Keep this example in mind as you build your statement through this module.",
      }),
      lesson({
        hook: "A strong purpose statement is not a slogan invented on the spot. It is built from what you have already discovered about yourself in this level.",
        teaching: [
          "This module uses three building blocks. Who I am captures your identity and core values: the convictions that define you. What I bring captures your gifts and strengths: the abilities you offer. What I contribute captures your service and impact: the people you serve and the difference you aim to make. Each block draws on earlier modules: your purpose clues, your potential inventory and your legacy vision.",
          "When the three blocks are integrated, the statement becomes both personal and outward-looking. It is rooted in who you are, practical about what you offer and clear about whom it serves. A statement that only describes who you are can feel introspective; one that only describes impact can feel disconnected from identity. The three together create balance.",
        ],
        inPractice: [
          "Who I am: \"a person of faith committed to integrity and compassion\".",
          "What I bring: \"gifts of teaching, encouragement and organisation\".",
          "What I contribute: \"equipping young women to lead with confidence in their families and communities\".",
        ],
        insight: "Who you are, what you bring and what you contribute: when all three speak, your purpose becomes clear.",
        practice: "Write three short lists: my core values (who I am), my strongest gifts (what I bring) and the people and needs I most want to serve (what I contribute). Use your work from PURP 201–203 to help you.",
      }),
      lesson({
        hook: "Many purpose statements fail because they say everything and nothing: \"To be the best I can be and make the world a better place.\" True, inspiring and impossible to apply.",
        teaching: [
          "An effective purpose statement has five qualities. It is personal: it could only belong to you. It is concise: usually one or two sentences that you can remember. It is clear: free of jargon and vague clichés. It is inspiring: it stirs you to act. It is actionable: it can guide real decisions and behaviour.",
          "Testing your statement against these qualities helps strengthen it. Ask: could anyone else have written this? Can I say it from memory? Would a stranger understand it? Does it move me? Can I use it to decide what to do next week? A statement that passes all five tests becomes a living guide rather than a forgotten piece of paper.",
        ],
        inPractice: [
          "Weak: \"To help people and be successful.\"",
          "Stronger: \"To use my gifts of teaching and encouragement to equip first-generation students to finish school and lead with integrity.\"",
          "Testing a draft by reading it to a friend and asking what they understand from it.",
        ],
        insight: "If you cannot remember it or apply it, it is not yet a purpose statement; it is a nice sentence.",
        practice: "Find or write two sample purpose statements, one weak and one strong. Evaluate each against the five qualities: personal, concise, clear, inspiring and actionable. Note what makes the strong one effective.",
      }),
      lesson({
        hook: "Your first draft will not be your final statement, and it does not need to be. Every powerful purpose statement began as a rough sentence that was tested, questioned and refined.",
        teaching: [
          "Drafting begins by combining your three building blocks into one or two sentences. A simple structure helps: \"I am [who I am], using [what I bring] to [what I contribute] for [whom].\" Write several versions without judging them, then choose the one that feels most true.",
          "Refining sharpens the draft. Remove vague words such as \"help\", \"impact\" and \"make a difference\" unless you can make them specific. Read the statement aloud. Share it with two trusted people and ask whether it sounds like you. Revise until it is clear, personal and memorable. Expect several rounds, because refinement is part of the discovery.",
        ],
        inPractice: [
          "Writing five quick drafts in ten minutes, then highlighting the strongest phrases from each.",
          "Replacing \"help people\" with the specific group and need you are called to serve.",
          "Asking a spouse, mentor or close friend, \"Does this sound like me? What is missing?\"",
        ],
        insight: "Clarity is carved, not found: each revision cuts away what is not truly you.",
        practice: "Write at least three drafts of your purpose statement using the structure taught. Choose the strongest, refine it using the five qualities, and share it with two trusted people for feedback before your next session.",
      }),
      lesson({
        hook: "A purpose statement kept in a drawer changes nothing. One applied to goals, boundaries and daily commitments can change everything.",
        teaching: [
          "Applying your statement means using it actively. Use it to set goals: ask what you need to achieve this year to live out your statement. Use it to set boundaries: ask what you should decline because it pulls you away from your purpose. Use it to shape daily commitments: ask what small actions today express your purpose.",
          "Living by a purpose statement takes practice. Read it regularly, at the start of each week or before major decisions. Review it every year and refine it as your understanding deepens. Over time it becomes less a sentence you remember and more a way you live.",
        ],
        inPractice: [
          "Setting three annual goals that directly express your purpose statement.",
          "Declining a lucrative side project because it would consume the time reserved for your calling.",
          "Starting each morning by reading your statement and choosing one action that reflects it.",
        ],
        insight: "Your purpose statement is only as powerful as the decisions it shapes.",
        practice: "Write your refined purpose statement at the top of a page. Beneath it, write three goals it suggests for the next year, two boundaries it requires and one daily commitment it inspires. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "Which three roles does a purpose statement serve, according to the module?",
        [
          "Advertisement, slogan and résumé",
          "Decision-making compass, priority filter and anchor",
          "Job description, contract and plan",
          "Prayer, poem and promise",
        ],
        1,
        "A purpose statement guides decisions, filters priorities and anchors you in difficult seasons.",
      ),
      q(
        "What are the three essential building blocks of a purpose statement?",
        [
          "Who I am, what I bring and what I contribute",
          "Where I live, where I work and where I worship",
          "My salary, my title and my achievements",
          "My past, my fears and my regrets",
        ],
        0,
        "The building blocks integrate identity and values, gifts and strengths, and service and impact.",
      ),
      q(
        "Which of the following is NOT one of the five qualities of an effective purpose statement?",
        ["Personal", "Concise", "Lengthy and detailed", "Actionable"],
        2,
        "Effective statements are personal, concise, clear, inspiring and actionable. Length and excessive detail make them harder to remember and use.",
      ),
      q(
        "What does refining a purpose statement typically involve?",
        [
          "Adding as many inspiring words as possible",
          "Writing one draft and never changing it",
          "Copying a famous person's statement",
          "Removing vague words, reading it aloud, seeking feedback and revising",
        ],
        3,
        "Refinement replaces vague language with specifics and tests the statement through feedback and revision.",
      ),
      q(
        "How should a purpose statement be applied in daily life?",
        [
          "By keeping it private and rarely reading it",
          "By using it to set goals, establish boundaries and shape daily commitments",
          "By displaying it only on social media",
          "By changing it every week",
        ],
        1,
        "A statement becomes powerful when it shapes goals, boundaries and daily actions.",
      ),
    ],
    exam: [
      q(
        "Which purpose statement best meets the five qualities taught in PURP 204?",
        [
          "\"To make the world a better place.\"",
          "\"To be successful and happy.\"",
          "\"To use my gifts of mentoring and organisation to equip young entrepreneurs in my city to build honest, sustainable businesses.\"",
          "\"To do my best in everything.\"",
        ],
        2,
        "This statement is personal, concise, clear, inspiring and actionable, naming specific gifts, people and contribution.",
      ),
      q(
        "John's purpose statement describes his values beautifully but says nothing about whom he serves. Which building block is missing?",
        ["What I contribute", "Who I am", "What I bring", "Where I came from"],
        0,
        "Without \"what I contribute\" (service and impact), a statement can become introspective and disconnected from others.",
      ),
      q(
        "Mary is invited to join three new committees. How can her purpose statement help her?",
        [
          "It tells her to accept every opportunity",
          "It has no role in such decisions",
          "It requires her to decline all committees",
          "It acts as a filter, helping her accept what aligns with her purpose and decline what distracts",
        ],
        3,
        "The statement works as a priority filter and decision compass, helping her say yes and no wisely.",
      ),
      q(
        "Why does the module encourage reviewing your purpose statement annually?",
        [
          "Because purpose statements expire",
          "Because understanding deepens with growth, and the statement can be refined to reflect it",
          "Because others require it",
          "Because the first statement is always wrong",
        ],
        1,
        "The statement captures your best current understanding and should grow as you do.",
      ),
    ],
  },

  "PURP 205": {
    lessons: [
      lesson({
        hook: "\"Dominion\" is a word that can make people uncomfortable, because history is full of those who used power to control and harm. This module reclaims it as something very different: responsible care over what has been entrusted to you.",
        teaching: [
          "Walking in dominion, as taught here, means exercising responsible stewardship over your life and your sphere of influence. It begins with self-mastery: governing your emotions, appetites, habits and words. It continues with accountability: owning your choices and their consequences. It extends to constructive care: tending well the people, resources and responsibilities placed in your hands.",
          "Dominion is not domination. It is the opposite of passivity and the opposite of abuse. The person walking in dominion neither drifts helplessly nor controls others harmfully. They lead themselves well, then serve and strengthen what is under their care, whether a household, a business, a classroom or a community group.",
        ],
        inPractice: [
          "Managing your anger so that your family experiences safety rather than fear.",
          "Taking responsibility for your finances by budgeting, saving and avoiding reckless debt.",
          "Caring for the team you lead by developing them, not simply directing them.",
        ],
        insight: "True dominion begins with ruling yourself before influencing anything else.",
        practice: "List the areas within your sphere of influence (for example your body, time, finances, family, work and community roles). Rate how responsibly you are stewarding each from 1 to 5, and choose one area to strengthen this month.",
      }),
      lesson({
        hook: "Power reveals character. Give someone a little authority, a budget or a platform, and you will soon see what was already in their heart.",
        teaching: [
          "Stewardship uses influence to serve, protect and empower others. Misuse of power uses influence to control, exploit or benefit oneself at others' expense. The difference is not the amount of power, but the way it is used. A parent, a manager, a pastor or a political leader can each steward power well or misuse it.",
          "Responsible stewardship has three marks. Integrity means your use of power matches your values and is honest and transparent. Service means you use your position to meet the needs of others, not only your own. Empowerment means you help others grow in capacity and confidence instead of keeping them dependent. Where these marks are present, influence builds people; where they are absent, it harms them.",
        ],
        inPractice: [
          "A supervisor who shares information and decisions with the team rather than hoarding control.",
          "A parent who disciplines children to teach and protect them, never to humiliate them.",
          "A community leader who handles group funds transparently and reports to members regularly.",
        ],
        insight: "Power is a tool: in the hands of a steward it builds; in the hands of a ruler it bruises.",
        practice: "Reflect on one area where you hold some influence. Write honestly how you are using it: with integrity, service and empowerment, or with control. Choose one change that would make your use of power more empowering.",
      }),
      lesson({
        hook: "Every life tells a story. The question is whether it is a story of drifting, or a story of transformation that can inspire and guide others.",
        teaching: [
          "A transformation story has three parts. Roots describe where you have come from: your background, struggles, mistakes and the lessons you learned. Growth describes what is changing now: new understanding, habits, healing and purpose. Impact describes where you are going: the contribution you intend to make as a result of your transformation.",
          "Telling your story in this way connects your past, present and future to your purpose. It helps you see that even painful experiences can become sources of wisdom and compassion. It also gives others hope. When people hear how you have grown, they begin to believe that change is possible for them too.",
        ],
        inPractice: [
          "Roots: \"I grew up believing I would never amount to much, and I lived carelessly for years.\"",
          "Growth: \"Through mentorship and this programme, I have discovered my gifts and begun to live with discipline.\"",
          "Impact: \"I now intend to mentor young men from similar backgrounds so that they can find their purpose sooner.\"",
        ],
        insight: "Your past is not wasted when it becomes the soil of someone else's hope.",
        practice: "Draft a short outline of your transformation story using the three parts: roots, growth and impact. Write two or three sentences for each part. This begins your module output.",
      }),
      lesson({
        hook: "Drop a stone into a still pond and the ripples spread far beyond where it landed. Personal transformation works in the same way: one changed life touches many others.",
        teaching: [
          "When an individual is transformed, the effects ripple outward. In the household, a transformed person brings stability, healthier communication, wiser financial decisions and a positive example for children. In the workplace, they bring integrity, excellence and better relationships. In the community, they bring service, leadership and hope.",
          "These ripple effects are why personal transformation is never only private. A father who overcomes addiction can change the future of his children. A woman who discovers her purpose can inspire her friends to pursue theirs. Communities are transformed one person at a time, as individuals live differently and influence those around them.",
        ],
        inPractice: [
          "A mother who learns financial discipline teaches her children to save, changing the family's future.",
          "An employee who models integrity encourages colleagues to resist corruption.",
          "A transformed young man starts a youth group that helps others avoid the mistakes he made.",
        ],
        insight: "Change one life deeply, and you begin to change a family, a workplace and a community.",
        practice: "Map the ripples of your own transformation. Draw circles for self, family, work and community. In each circle, write one change you have already seen and one change you hope to see as you continue to grow.",
      }),
      lesson({
        hook: "A transformation story is not only something to tell; it is something to live. The most convincing story is the one people can see in your daily life.",
        teaching: [
          "Living your story means embodying your purpose daily through your choices, attitudes and relationships. It requires humility, remembering where you came from and that growth is ongoing. It requires resilience, continuing when setbacks come. It requires constructive influence, using your story to encourage and empower others.",
          "Sharing your story wisely multiplies its impact. Choose appropriate settings and audiences, focus on lessons and hope rather than drama, and be honest about struggles without glorifying past mistakes. Above all, let your story point beyond yourself towards purpose, growth and the possibility of change for others.",
        ],
        inPractice: [
          "Sharing part of your story with a young person who is going through what you went through.",
          "Responding to a setback with patience and faith rather than returning to old patterns.",
          "Speaking about your growth with gratitude rather than pride.",
        ],
        insight: "Your life is the most persuasive version of your story.",
        practice: "Complete your three-part transformation story: roots, growth and impact. Practise sharing it in under three minutes, then share it with your group or a trusted person. This completes your module output and the Level 2 capstone.",
      }),
    ],
    quiz: [
      q(
        "What does \"walking in dominion\" mean in this module?",
        [
          "Controlling other people for personal benefit",
          "Responsible stewardship involving self-mastery, accountability and constructive care over your sphere of influence",
          "Avoiding all responsibility",
          "Seeking power and status",
        ],
        1,
        "Dominion here means responsible care, beginning with self-mastery and extending to the people and resources entrusted to you.",
      ),
      q(
        "What distinguishes stewardship from misuse of power?",
        [
          "The amount of power a person has",
          "The title a person holds",
          "Whether power is used with integrity, service and empowerment, or to control and exploit",
          "Whether the person is rich or poor",
        ],
        2,
        "The difference lies in how power is used, not how much power someone has.",
      ),
      q(
        "What are the three parts of a transformation story?",
        [
          "Roots, growth and impact",
          "Problems, complaints and blame",
          "Childhood, career and retirement",
          "Success, wealth and fame",
        ],
        0,
        "A transformation story connects past roots and lessons, present growth and future impact.",
      ),
      q(
        "Why does the module say personal transformation is never only private?",
        [
          "Because everyone must share their story publicly",
          "Because transformation is only valuable if others praise it",
          "Because personal change has no effect on others",
          "Because it ripples outward to strengthen households, workplaces and communities",
        ],
        3,
        "Transformed individuals bring stability, integrity and hope into their families, workplaces and communities.",
      ),
      q(
        "Which qualities does the module say are needed to live your transformation story?",
        [
          "Pride, control and perfection",
          "Humility, resilience and constructive influence",
          "Secrecy, caution and isolation",
          "Wealth, popularity and status",
        ],
        1,
        "Living your story requires humility, resilience and using your story to encourage others.",
      ),
    ],
    exam: [
      q(
        "A team leader makes all decisions alone, withholds information and takes credit for the team's work. Which concept from PURP 205 is most relevant?",
        [
          "Misuse of power rather than responsible stewardship",
          "Healthy self-mastery",
          "A strong transformation story",
          "Constructive care",
        ],
        0,
        "Hoarding control and credit is a misuse of power. Stewardship would use influence to serve and empower the team.",
      ),
      q(
        "Which statement best describes the starting point of walking in dominion?",
        [
          "Gaining authority over other people",
          "Acquiring wealth",
          "Being elected to a leadership position",
          "Self-mastery: governing your own emotions, habits and words",
        ],
        3,
        "Dominion begins with ruling yourself before extending responsible care to your wider sphere.",
      ),
      q(
        "In sharing a transformation story, what does the module advise?",
        [
          "Focusing on dramatic details of past mistakes",
          "Never mentioning struggles",
          "Being honest about struggles while focusing on lessons and hope, not glorifying past mistakes",
          "Sharing only with people who already agree",
        ],
        2,
        "A story shared wisely is honest, points to lessons and hope, and avoids glorifying the past.",
      ),
      q(
        "A father overcomes alcohol addiction and his children's school performance and family stability improve. Which concept does this illustrate?",
        ["Misuse of power", "Ripple effects of personal change", "Fatalism", "Temporary recognition"],
        1,
        "One person's transformation spreads outward and strengthens the household and beyond.",
      ),
    ],
  },
};
