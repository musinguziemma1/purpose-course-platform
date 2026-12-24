import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose Program for Adults · Level 2: the core teaching of each lesson, one section per strand of its topic. */
export const ADULTS_CORE_2: Record<string, LessonCore[]> = {
  "PURP 201": [
    core({
      objectives: [
        "Explain why purpose is discovered through a process rather than a single moment.",
        "Distinguish outward imitation from inward discernment.",
        "Describe the four stages of purpose discovery.",
      ],
      hook: "Many adults are waiting for a dramatic moment when their purpose will suddenly become clear. Meanwhile, the clues are already scattered through their lives, waiting to be noticed. Discovery is less like lightning and more like dawn.",
      sections: [
        {
          heading: "Outward imitation",
          body: "Most people begin by borrowing other people's paths. A young man becomes an engineer because his father and brothers are engineers; a woman pursues law because it is respected in her family. Imitation is natural and not always wrong: we learn by watching others. The problem comes when it replaces self-knowledge. A person can be competent in a borrowed path and still feel unfulfilled, sensing that their real gifts and burdens lie elsewhere.",
        },
        {
          heading: "Inward discernment",
          body: "Discernment means paying careful attention to how you were made and what you have lived through. Imitation asks, \"What did they do?\" Discernment asks, \"What have I been given, and what is it for?\" It looks at your gifts, the needs that move you, the experiences that shaped you and the moments when you felt most alive and useful. Discernment is quieter and slower than imitation, but it leads to a path that is truly yours.",
        },
        {
          heading: "The stages of discovery",
          body: "Purpose discovery has recognisable stages. First, notice patterns: what keeps recurring in your energy, interests and burdens. Second, name them honestly, without exaggerating or dismissing them. Third, test them through small actions, such as volunteering, a short course or a side project. Fourth, confirm them through fruit and wise counsel: does this bear good results, and do people who know you well recognise it in you?",
        },
        {
          heading: "Clarity grows in layers",
          body: "Purpose rarely arrives complete. Clarity usually grows layer by layer, and each layer gives enough light for the next step. That means you do not need to know everything before you act. You need enough clarity to take one faithful step, which in turn reveals more. Patience is not a sign of failure in this process; it is part of how discovery works.",
        },
      ],
      check: [
        "What is the difference between outward imitation and inward discernment?",
        "What are the four stages of purpose discovery?",
        "Which part of your current path did you borrow from someone else?",
      ],
      insight: "Purpose is discovered layer by layer, by attending to how you were made.",
    }),
    core({
      objectives: [
        "Identify the four kinds of clue to purpose.",
        "Tell the difference between a lasting clue and a passing interest.",
        "Look for the point where your clues converge.",
      ],
      hook: "A detective does not solve a case from one clue. She gathers many and looks for the pattern that connects them. Discovering purpose works the same way.",
      sections: [
        {
          heading: "Natural gifts",
          body: "Natural gifts are the abilities that come easily to you and that others regularly affirm: explaining ideas, organising events, calming conflict, fixing machines, managing money. Because they feel effortless, people often undervalue them. Ask yourself what people regularly bring to you and what you have done well without much training. Those answers point to gifts.",
        },
        {
          heading: "Recurring passions",
          body: "Recurring passions are the activities and subjects you keep returning to, even without reward. They are different from passing interests, which flare up and fade. If you have read about agriculture for ten years, kept mentoring young people in every job you have held, or always ended up organising the family gatherings, you are looking at a recurring passion.",
        },
        {
          heading: "Deep burdens",
          body: "Deep burdens are the needs and injustices that grieve you more than they seem to grieve others: street children, corruption, untreated mental illness, girls dropping out of school. A burden that has stayed with you for years, and that you keep acting on in small ways, is one of the strongest clues to purpose. It shows where your heart is already engaged.",
        },
        {
          heading: "Defining life experiences",
          body: "Defining experiences are the moments, painful or joyful, that changed the way you see the world: losing a parent young, surviving illness, a mentor who believed in you, a failure that taught you humility. These experiences often equip you with compassion and insight that others lack, especially for people going through something similar.",
        },
        {
          heading: "Where the clues converge",
          body: "No single clue tells the whole story. A gift without a burden may become a hobby; a burden without a gift may become frustration. When several clues point in the same direction, you are close to something important. A gift for teaching, a burden for girls' education and your own experience of nearly dropping out together point far more clearly than any one of them alone.",
        },
      ],
      check: [
        "What are the four clues to purpose?",
        "How can you tell a deep burden from a passing interest?",
        "Where do two or more of your clues point in the same direction?",
      ],
      insight: "Purpose appears where several clues point the same way.",
    }),
    core({
      objectives: [
        "Recognise the influence of peer pressure, family scripts and social comparison.",
        "Describe the marks of an authentic calling.",
        "Plan a respectful way to take ownership of your direction.",
      ],
      hook: "Some people reach the middle of life with a respectable career, a good reputation and a quiet sense that they have been living someone else's script. The good news is that it is never too late to begin writing your own.",
      sections: [
        {
          heading: "Peer pressure",
          body: "Peer pressure does not end in school. Adults feel it in the expectation to buy a certain car, build a certain kind of house, pursue certain qualifications or keep up with friends' lifestyles. It can push people into debt, into careers chosen for prestige and into commitments that drain them. The question to ask is: would I still choose this if no one I know would ever see it?",
        },
        {
          heading: "Family scripts",
          body: "Family scripts are the unspoken plans a family holds for its members: the first son will take over the business, the clever daughter will become a doctor, no one in this family works with their hands. Many scripts come from love and sacrifice, and they deserve respect. But when they override your gifts and convictions, they can lead to a life that is respectable but not yours, with quiet frustration or resentment underneath.",
        },
        {
          heading: "Social comparison",
          body: "Comparison measures your life against others' highlights. A former classmate's promotion or a neighbour's business can make your own path feel inadequate, even when it is right for you. Comparison also tempts people to copy paths that suit someone else's gifts. Your calling is measured by faithfulness to your own design, not by how it looks next to someone else's.",
        },
        {
          heading: "Recognising and owning an authentic calling",
          body: "An authentic calling aligns with your gifts, convictions and story, and often brings a sense of peace even when the path is difficult. Breaking free from external scripts does not require rebellion or disrespect. It requires honest reflection about whose voice you are following, respectful conversations with family and the courage to take ownership of your direction, perhaps gradually, through steps such as training, volunteering or a side project.",
        },
      ],
      check: [
        "Name one family script or peer expectation that has influenced your choices.",
        "What are the marks of an authentic calling?",
        "How could you take ownership of your direction while still honouring your family?",
      ],
      insight: "Honour others' expectations, but do not let them write your life.",
    }),
    core({
      objectives: [
        "Explain why self-knowledge must connect to contribution.",
        "Identify specific human and community needs around you.",
        "Write a contribution statement that links your strengths to a specific need.",
      ],
      hook: "Knowing yourself well is valuable, but it is only half the journey. A purpose that never touches anyone else's life stays an idea.",
      sections: [
        {
          heading: "Beyond self-knowledge",
          body: "Self-knowledge on its own can become self-absorption: endless reflection on personality types, strengths and preferences without ever serving anyone. Purpose takes shape when what matters to you connects with contribution to others. The question moves from \"Who am I?\" to \"Who needs what I have?\"",
        },
        {
          heading: "Reading the needs around you",
          body: "Look honestly at the human and community needs near you: unemployment among young people, broken families, poor health services, weak leadership, lack of savings, environmental damage. Listen to what people complain about, what local leaders struggle with and which problems keep returning. Needs are often hidden in plain sight because we have grown used to them.",
        },
        {
          heading: "From general causes to specific needs",
          body: "The strongest sense of purpose is usually found in specific needs rather than general causes. \"Helping people\" is too broad to act on. \"Helping first-generation university students stay in school\" can be planned, practised and measured. Specific needs show you where to start, whom to serve and how to know if you are making a difference.",
        },
        {
          heading: "Where strengths meet needs",
          body: "Your contribution sits where a real strength meets a specific need. A strong contribution statement names both: \"I will use my teaching gift to help secondary school girls in my district stay in school.\" It is personal, focused and actionable. Writing such a statement turns vague good intentions into a direction you can plan around.",
        },
      ],
      check: [
        "Why can self-knowledge alone become self-absorption?",
        "Why are specific needs easier to act on than general causes?",
        "Complete the sentence: I will use my ... to help ... with ...",
      ],
      insight: "Purpose takes shape where your strengths meet a specific need.",
    }),
    core({
      objectives: [
        "Describe four practical habits that build clarity of purpose.",
        "Explain why clarity is cumulative.",
        "Commit to a regular rhythm for at least one habit.",
      ],
      hook: "Clarity rarely comes in a single weekend retreat. It comes the way a photograph develops: gradually, as small exposures build a clearer picture.",
      sections: [
        {
          heading: "Journaling",
          body: "Journaling helps you notice patterns in your thoughts, feelings and choices over time. Writing a few lines about what energised you, what drained you and what you could not stop thinking about reveals themes that memory alone would miss. A journal also records answered questions and progress you would otherwise forget.",
        },
        {
          heading: "Life-story mapping",
          body: "Life-story mapping lays out the key events of your life on a timeline: high points, low points, turning points and the people who shaped you. Seeing them together often reveals threads running through your life, such as a recurring burden, a consistent strength or a pattern of being drawn to certain people.",
        },
        {
          heading: "Trusted feedback",
          body: "Trusted feedback invites people who know you well to share what they see: your strengths, your blind spots and where they have seen you come alive. Others often recognise our gifts before we do. Choose people who are honest and who want your good, and ask specific questions rather than general ones.",
        },
        {
          heading: "Quiet reflection",
          body: "Quiet reflection, including prayer, meditation or simply silence, creates space for deeper insight. In a noisy, busy life, there is little room for the still, small questions that matter most. Even fifteen minutes of quiet each week can help you hear what is drowned out the rest of the time.",
        },
        {
          heading: "Clarity is cumulative",
          body: "These habits work best when practised regularly rather than occasionally. Ten minutes of journaling a few times a week will reveal more over three months than one long session. Each small habit adds a piece to the picture until the shape of your purpose becomes easier to see.",
        },
      ],
      check: [
        "What are the four habits for clarity?",
        "Why does regular practice reveal more than an occasional long session?",
        "Which habit will you practise this month, and when?",
      ],
      insight: "Clarity is cumulative: small habits, practised regularly, reveal the shape of purpose.",
    }),
  ],
  "PURP 202": [
    core({
      objectives: [
        "Define potential and demonstrated capacity.",
        "Explain the gap between them as the space for growth.",
        "Identify one area of dormant potential in your life.",
      ],
      hook: "A seed holds an entire tree, but you cannot see it by looking at the seed. People are similar. What we have already done is only a small part of what we could do.",
      sections: [
        {
          heading: "Dormant capability",
          body: "Potential is capability that exists within you but has not yet been fully expressed. It is dormant ability: what you could do but have not yet done. It includes abilities you have never tried, skills you have started but abandoned and gifts others see in you that you have not developed. Potential is invisible until it is exercised.",
        },
        {
          heading: "Demonstrated capacity",
          body: "Demonstrated capacity is what you have already proven you can do: the job you perform, the business you run, the family you manage, the problems you have solved. It is real and valuable, but it is not the limit of who you are. Many people mistake their current capacity for their full potential and stop growing too soon.",
        },
        {
          heading: "The gap where growth happens",
          body: "Everyone carries more potential than they have demonstrated, and the gap between the two is where growth happens. A woman who has dreamed of starting a catering business for ten years but never taken a step is living with dormant potential that has not yet become capacity. The gap closes only through action: learning, practising, trying and failing forward.",
        },
        {
          heading: "Potential and purpose",
          body: "Potential is closely connected to purpose. Your purpose describes the contribution you are designed to make; your potential is the raw capability that makes that contribution possible. Understanding your potential gives you a reason to keep growing: you are not yet the full version of who you could be, and others may need the person you are becoming.",
        },
      ],
      check: [
        "What is the difference between potential and demonstrated capacity?",
        "How does the gap between them close?",
        "What dormant potential have you carried for years without acting on it?",
      ],
      insight: "Your current capacity is not the limit of your potential.",
    }),
    core({
      objectives: [
        "Distinguish innate strengths, acquired skills and opportunities.",
        "Take an honest inventory of what you have been given.",
        "Look for powerful combinations in your inventory.",
      ],
      hook: "Most people can list their weaknesses quickly but struggle to name their strengths. Taking an honest inventory is not pride. It is recognising what you have been entrusted with.",
      sections: [
        {
          heading: "Innate strengths",
          body: "Innate strengths are the natural abilities and tendencies you were born with: empathy, creativity, analytical thinking, physical coordination, a calm temperament under pressure. They show up early in life and often feel ordinary to you. Asking family members what you were like as a child can reveal strengths you have forgotten.",
        },
        {
          heading: "Acquired skills",
          body: "Acquired skills are what you have learned through education, work and experience: languages, accounting, carpentry, project management, public speaking, farming techniques. They represent investment of time and effort. Many adults underestimate how much they have learned informally, such as through running a household budget or leading a church committee.",
        },
        {
          heading: "Opportunities",
          body: "Opportunities are the openings around you: networks, resources, timing and needs that your strengths and skills could meet. A growing town needs services; a relative abroad could connect you to a market; a new government programme offers training. Opportunities are often missed because we focus on what we lack rather than what is available.",
        },
        {
          heading: "Powerful combinations",
          body: "Taking inventory is an act of honest gratitude. It helps you see what you have been entrusted with and how it might be combined. Often the most powerful contributions come from unusual combinations: a gift for storytelling plus training in health, or business skills plus a passion for agriculture. Your particular combination may be what makes your contribution unique.",
        },
      ],
      check: [
        "What are the three parts of a personal inventory?",
        "Which of your skills did you learn informally rather than through training?",
        "What unusual combination in your inventory could become a unique contribution?",
      ],
      insight: "Your unique combination of gifts, skills and opportunities is your raw material for purpose.",
    }),
    core({
      objectives: [
        "Identify four barriers that restrict potential.",
        "Apply a practical response to each barrier.",
        "Plan one stretch beyond your comfort zone.",
      ],
      hook: "A man is offered a challenging new assignment at work. He declines, saying he is too busy. The real reason, which he barely admits to himself, is that it might expose his weaknesses.",
      sections: [
        {
          heading: "Fear of failure",
          body: "Fear of failure keeps people from attempting anything they might not do perfectly. It hides behind busyness, perfectionism or endless preparation. Fear shrinks when you take small, manageable risks and learn from them. Each attempt, even an unsuccessful one, builds evidence that failure is survivable and often instructive.",
        },
        {
          heading: "Comfort zones",
          body: "Comfort zones feel safe because they are familiar, but they prevent stretching. A professional who refuses new assignments to avoid exposure is protecting comfort at the cost of growth. Comfort zones expand through gradual stretching: one new responsibility, one new skill, one unfamiliar conversation at a time.",
        },
        {
          heading: "Negative attitudes",
          body: "Negative attitudes such as cynicism, self-pity and constant complaint drain the energy needed for growth. They also attract similar company, creating circles where nothing seems possible. Attitudes change when you practise gratitude, focus on what you can influence and surround yourself with constructive voices.",
        },
        {
          heading: "Limiting circumstances",
          body: "Limiting circumstances, such as poverty, lack of education, ill health or difficult family situations, are real obstacles and can feel permanent. They should not be dismissed. But they can often be navigated through creativity, community support and persistence, even when they cannot be removed at once. Savings groups, evening classes and mentors have helped many people grow despite hard conditions.",
        },
      ],
      check: [
        "Which barrier is most evident when someone refuses opportunities that might expose weakness?",
        "How do negative attitudes restrict potential?",
        "What small stretch beyond your comfort zone will you take this month?",
      ],
      insight: "Barriers shrink when met with small risks, gradual stretching and steady support.",
    }),
    core({
      objectives: [
        "Explain the roles of continuous learning, mentorship and self-discipline.",
        "Describe why the three must work together.",
        "Design a simple growth plan using all three.",
      ],
      hook: "Potential does not liberate itself. It is released through deliberate growth, and three practices make the difference between people who stay the same and people who keep becoming more capable.",
      sections: [
        {
          heading: "Continuous learning",
          body: "Continuous learning keeps your abilities growing through reading, courses, observation and practice. It requires the humility to admit you do not know everything and the curiosity to keep asking questions. In a changing economy, learning is not optional; skills that were enough ten years ago may not be enough today.",
        },
        {
          heading: "Mentorship",
          body: "Mentorship accelerates growth by giving you access to someone else's experience, wisdom and correction. A good mentor can help you avoid years of trial and error, see blind spots and open doors. Mentors can be formal or informal, older or simply further ahead in a particular area. Seeking mentorship is a sign of wisdom, not weakness.",
        },
        {
          heading: "Self-discipline",
          body: "Self-discipline is the daily commitment to practise, improve and stay focused even when progress feels slow. It turns knowledge into skill and good advice into changed behaviour. Discipline is built through small, consistent actions rather than occasional bursts of effort.",
        },
        {
          heading: "How the three work together",
          body: "These three practices depend on one another. Learning without discipline produces knowledge that is never applied. Discipline without learning can repeat the same mistakes. Mentorship without either becomes inspiration without transformation. When all three are present, potential steadily becomes capacity.",
        },
      ],
      check: [
        "What are the three practices that liberate potential?",
        "Why does learning without discipline fail to produce growth?",
        "Who could mentor you in the area where you most want to grow?",
      ],
      insight: "Learning, mentorship and discipline together turn potential into capacity.",
    }),
    core({
      objectives: [
        "Explain abilities as something entrusted to you.",
        "Describe the twin responsibilities of growing and using your abilities.",
        "Plan how one of your abilities could empower others.",
      ],
      hook: "A skilled carpenter keeps his techniques secret, worried that others will take his customers. Another carpenter trains three young apprentices, who go on to start their own workshops. Both are skilled. Only one is stewarding his ability.",
      sections: [
        {
          heading: "Abilities as a trust",
          body: "Responsible stewardship begins by seeing your gifts and skills as entrusted to you rather than simply owned. You did not choose your natural abilities, and many of your skills were developed with help from teachers, parents and employers. Recognising this produces gratitude rather than pride and a sense of responsibility for how your abilities are used.",
        },
        {
          heading: "Growing what you were given",
          body: "The first responsibility of stewardship is to develop what you have been given. A gift left untrained serves no one. Growing your abilities through practice, training and feedback is not selfish ambition; it increases what you can contribute. The better equipped you are, the more effectively you can serve your family, workplace and community.",
        },
        {
          heading: "Using abilities for others",
          body: "The second responsibility is to use your abilities for the good of others, not only for yourself. This can mean serving customers honestly, training others in your skill, volunteering expertise in your community or using your influence to open doors. Developing a skill and then using it to train and empower others multiplies its impact far beyond what one person could achieve.",
        },
        {
          heading: "Accountability",
          body: "Stewardship also means accountability. Over time, people are asked what they did with what they were given, whether by their conscience, their community or, in many faith traditions, by God. Living with this question in mind keeps you from both wasting your gifts and hoarding them.",
        },
      ],
      check: [
        "What are the two responsibilities of stewarding your abilities?",
        "Why is developing your capacity not selfish?",
        "Whom could you train or empower with one of your skills?",
      ],
      insight: "Abilities grow in value when they are developed and given away.",
    }),
  ],
  "PURP 203": [
    core({
      objectives: [
        "Define legacy as lasting influence on people and generations.",
        "Distinguish what you leave for others from what you leave in others.",
        "Explain why legacy is built daily rather than at the end of life.",
      ],
      hook: "At funerals, people rarely speak about the size of the house or the make of the car. They speak about how the person made them feel, what they taught and how they lived. Legacy is being written long before the funeral.",
      sections: [
        {
          heading: "What legacy is",
          body: "Legacy is the lasting influence your life leaves on people, communities and generations. It includes what you leave for others, such as resources, institutions, buildings and work, and what you leave in others: values, character, encouragement and example. The second kind usually lasts longer. A house may be sold, but a value passed to a child can shape several generations.",
        },
        {
          heading: "Legacy as a daily practice",
          body: "This module presents legacy as a daily practice rather than an end-of-life event. You do not decide your legacy in a will or a retirement speech; you build it every day through how you treat people, keep your word and use your time. A parent's legacy is shaped at breakfast tables and school runs, and a leader's legacy in ordinary meetings and decisions.",
        },
        {
          heading: "Why the question helps",
          body: "Asking \"How will I be remembered?\" is not morbid. It is one of the clearest ways to decide how to live now. It cuts through urgent demands and reveals what truly matters. When you picture the people who will remember you, priorities that seemed important often shrink, and neglected ones come into focus.",
        },
      ],
      check: [
        "What is the difference between what you leave for others and what you leave in others?",
        "Why does this module call legacy a daily practice?",
        "How do you hope your family will describe you?",
      ],
      insight: "Legacy is built daily, in how you treat people and use your time.",
    }),
    core({
      objectives: [
        "Explain how small daily choices compound over time.",
        "Describe the role of habits, integrity and priorities in legacy.",
        "Identify one daily choice to change.",
      ],
      hook: "A single drop of water does nothing to a rock. A steady drip over years carves through it. Everyday choices shape a life in the same way.",
      sections: [
        {
          heading: "Daily habits",
          body: "Habits are choices repeated until they become automatic. Reading to your children each night, saving a portion of every payment, exercising before work, or scrolling through your phone for hours each evening: each habit, repeated thousands of times, becomes part of who you are and what you leave behind.",
        },
        {
          heading: "Integrity",
          body: "Small acts of integrity build a reputation for trustworthiness: returning extra change, admitting a mistake, keeping a promise when it is inconvenient. Small compromises do the opposite, slowly eroding trust and character. Integrity is rarely tested in grand moments. It is built or lost in daily details.",
        },
        {
          heading: "Priorities",
          body: "Priorities reveal what you are building. How you spend your time, money and attention each day is the clearest indicator of your future legacy. If you say family matters most but rarely spend time with them, your actual priorities are speaking louder than your words.",
        },
        {
          heading: "Compounding in both directions",
          body: "Everyday choices compound. Regular time with your children builds deep relationships; consistent savings and generosity build stability and blessing. The opposite is also true: neglected relationships and careless habits compound into regret. If what you do daily does not match what you hope to be remembered for, the gap will not close by itself. It closes through deliberate changes in daily habits.",
        },
      ],
      check: [
        "Why do small daily choices matter so much for legacy?",
        "How do your current priorities show up in how you spend time and money?",
        "What one daily habit, kept for a year, would most strengthen your legacy?",
      ],
      insight: "Small choices, repeated daily, compound into a legacy.",
    }),
    core({
      objectives: [
        "Explain why applause, titles and wealth are temporary.",
        "Define lasting contribution.",
        "Evaluate whether you are seeking recognition or contribution.",
      ],
      hook: "Within a generation, most award winners, office holders and wealthy names are forgotten. Yet a teacher who changed one child's life may be remembered for decades through the person that child became.",
      sections: [
        {
          heading: "Applause",
          body: "Applause, whether from a crowd, a congregation or social media, is pleasant but fleeting. It moves quickly to the next person or the next event. When a life is organised around being seen and praised, it often becomes performance rather than service, and it leaves little behind once the attention moves elsewhere.",
        },
        {
          heading: "Titles",
          body: "Titles pass to successors. The chairperson, the director and the minister all eventually hand over office, and within a few years, many people will not remember who held the position. A title can create opportunities to serve, but it is not itself a legacy. What matters is what was done with it.",
        },
        {
          heading: "Material wealth",
          body: "Wealth can be spent, divided among heirs, lost through poor management or fought over. Resources wisely invested in education, institutions or other people can create lasting good, but wealth for its own sake rarely outlives its owner in any meaningful way. Many families have been divided by inheritance disputes rather than blessed by them.",
        },
        {
          heading: "Contribution that outlives you",
          body: "Lasting contribution is the positive difference you make in the lives of others: people helped, developed, encouraged, healed or freed. It outlives you because it continues in them and in the people they influence. The question that separates recognition from contribution is simple: am I seeking to be seen, or seeking to make a difference?",
        },
      ],
      check: [
        "Why do applause, titles and wealth fade?",
        "What makes contribution last beyond your lifetime?",
        "In your current work, are you mainly seeking to be seen or to make a difference?",
      ],
      insight: "Recognition fades; contribution continues in the people you helped.",
    }),
    core({
      objectives: [
        "Name the three pillars of enduring remembrance.",
        "Explain why the pillars are available to everyone.",
        "Plan an investment in each pillar.",
      ],
      hook: "In many villages, the person most fondly remembered is not the richest or most powerful, but the one who always had time for others, lived honestly and helped wherever there was need.",
      sections: [
        {
          heading: "Investing in relationships",
          body: "Investing in relationships means giving time, attention and care to the people around you, especially family, friends and those you mentor. It includes listening, celebrating others' successes, supporting them in hard times and being present rather than distracted. Relationships are where much of your legacy lives, carried in the memories and lives of people you loved well.",
        },
        {
          heading: "Modelling strong character",
          body: "Modelling strong character means living with integrity, kindness and courage so that others learn from your example. Children and younger colleagues learn more from what they see you do than from what you tell them. A consistent example of honesty or patience can shape people long after specific words are forgotten.",
        },
        {
          heading: "Serving others",
          body: "Serving others means using your gifts to meet real needs: mentoring young people consistently, supporting widows, building community projects, teaching skills. Service creates visible fruit in other people's lives, and that fruit becomes part of your legacy. Mentoring young people over many years is one of the most reliable ways to leave a lasting mark.",
        },
        {
          heading: "Available to everyone",
          body: "These pillars depend on relationships, character and service rather than wealth or position, so they are available to everyone. A person with few resources can leave a powerful legacy through love, character and service, while a wealthy person who neglects these pillars may be quickly forgotten. Enduring remembrance is built through what you give of yourself.",
        },
      ],
      check: [
        "What are the three pillars of enduring remembrance?",
        "Why can a person with few resources still leave a powerful legacy?",
        "Which pillar needs more of your investment this year?",
      ],
      insight: "Enduring remembrance is built through relationships, character and service.",
    }),
    core({
      objectives: [
        "Describe the legacy you want to leave.",
        "Compare your current routines with that picture.",
        "Design habits to close the gap and review them regularly.",
      ],
      hook: "A father says he wants to be remembered as present and caring. Yet he works every weekend and is always on his phone at home. His intentions are sincere, but his routines are writing a different story.",
      sections: [
        {
          heading: "Picturing how you want to be remembered",
          body: "The first step is to write a clear picture of how you want to be remembered by your family, your colleagues and your community. Be specific: not just \"a good person\" but \"a father who listened\", \"a manager who developed people\", \"a neighbour who could be relied on\". A clear picture becomes a measure you can live by.",
        },
        {
          heading: "Comparing the picture with your routines",
          body: "Next, compare that picture with how you actually spend your time, energy and resources. Look at a typical week. Where does your time go? What gets your best energy? Where does your money go? Honest comparison often reveals gaps, such as the father whose weekends and phone time contradict the legacy he wants.",
        },
        {
          heading: "Designing habits to close the gap",
          body: "Where there is a gap, design specific habits to close it. If you want to be remembered as a present parent, schedule family time as seriously as work meetings and put the phone away at meals. If you want to be remembered for generosity, build regular giving into your budget. Small, concrete habits close gaps that good intentions cannot.",
        },
        {
          heading: "Reviewing alignment",
          body: "Review this alignment periodically, perhaps every three or six months, because seasons change and drift happens quietly. A new job, a new child or a new responsibility can pull routines away from your intended legacy without you noticing. Regular review keeps today and tomorrow connected.",
        },
      ],
      check: [
        "What is the first step in aligning today with tomorrow?",
        "Where does your typical week contradict the legacy you want?",
        "Which habit will you start this week to close that gap?",
      ],
      insight: "Your routines today are writing the story others will tell tomorrow.",
    }),
  ],
  "PURP 204": [
    core({
      objectives: [
        "Explain the three roles of a purpose statement.",
        "Use a purpose statement to filter opportunities.",
        "Understand why a statement can be refined over time.",
      ],
      hook: "A ship without a compass can still move, but it cannot navigate. A purpose statement gives your life the same kind of reference point, especially when choices are many and pressure is high.",
      sections: [
        {
          heading: "A compass for decisions",
          body: "A purpose statement is a short written expression of why you exist and what you are committed to contributing. Its first role is as a compass. When you face a decision about a job, a move, a partnership or a commitment, you can ask which option best fits your statement. The compass does not make every decision for you, but it points the way.",
        },
        {
          heading: "A filter for priorities",
          body: "Its second role is as a filter. Many good opportunities compete for limited time. A woman invited to join three new committees can use her statement to accept what aligns with her purpose and decline what distracts. Saying no becomes easier when you know what you are saying yes to.",
        },
        {
          heading: "An anchor in difficult seasons",
          body: "Its third role is as an anchor. In seasons of disappointment, criticism or exhaustion, a purpose statement reminds you why you persevere. It holds you steady when circumstances shift and feelings fluctuate, keeping you connected to the deeper reason behind your work and relationships.",
        },
        {
          heading: "Useful, not perfect",
          body: "A purpose statement does not have to be perfect or permanent. It captures your best current understanding and can be refined as you grow. Its value lies not in sounding impressive but in being used: read, remembered and applied to real choices. A simple statement you use is worth more than an eloquent one you forget.",
        },
      ],
      check: [
        "What are the three roles of a purpose statement?",
        "How could a purpose statement help you decide whether to accept a new commitment?",
        "Why does a purpose statement not need to be perfect?",
      ],
      insight: "A purpose statement is a compass, a filter and an anchor, but only if you use it.",
    }),
    core({
      objectives: [
        "Name the three building blocks of a purpose statement.",
        "Draw on earlier modules to fill each block.",
        "Integrate the blocks into a balanced statement.",
      ],
      hook: "A three-legged stool stands firmly; remove one leg and it falls. A purpose statement needs three building blocks for the same reason.",
      sections: [
        {
          heading: "Who I am",
          body: "The first block captures your identity and core values: the convictions that define you. It draws on your purpose clues and on reflections about who you are beneath your roles. Words such as \"a person of integrity\", \"a lover of justice\" or \"a nurturer\" belong here. This block keeps the statement rooted in who you truly are.",
        },
        {
          heading: "What I bring",
          body: "The second block captures your gifts and strengths: the abilities you offer. It draws on your personal inventory of innate strengths, acquired skills and opportunities. Teaching, organising, healing, building, encouraging or managing resources may be part of it. This block makes the statement practical.",
        },
        {
          heading: "What I contribute",
          body: "The third block captures your service and impact: the people you serve and the difference you aim to make. It draws on your legacy vision and the specific needs you identified. A statement that describes your values beautifully but says nothing about whom you serve is missing this block, and it will feel introspective rather than purposeful.",
        },
        {
          heading: "Integrating the three",
          body: "When the three blocks are integrated, the statement becomes both personal and outward-looking. It is rooted in who you are, practical about what you offer and clear about whom it serves. A statement that only describes who you are can feel introspective; one that only describes impact can feel disconnected from identity. Together they create balance.",
        },
      ],
      check: [
        "What are the three building blocks of a purpose statement?",
        "What happens if a statement describes your values but not whom you serve?",
        "Write one phrase for each building block from your own life.",
      ],
      insight: "Who I am, what I bring and what I contribute together make a balanced statement.",
    }),
    core({
      objectives: [
        "Name the five qualities of an effective purpose statement.",
        "Apply a test question for each quality.",
        "Strengthen a weak statement using the five qualities.",
      ],
      hook: "\"To make a difference in the world\" sounds noble, but it could belong to anyone and guides no decisions. Effective purpose statements have qualities that make them useful.",
      sections: [
        {
          heading: "Personal",
          body: "A personal statement could only belong to you. It reflects your particular identity, gifts and burden rather than general good intentions. Test it by asking: could anyone else have written this? If the answer is yes, add specific details from your own life, such as the people you serve or the gifts you bring.",
        },
        {
          heading: "Concise",
          body: "A concise statement is usually one or two sentences that you can remember. Long paragraphs are rarely recalled in the moment of decision, when you most need them. Test it by asking: can I say it from memory, without notes? If not, cut words until only the essential meaning remains. Brevity forces you to decide what truly matters.",
        },
        {
          heading: "Clear",
          body: "A clear statement is free of jargon and vague clichés. Words such as \"impact\", \"empower\" and \"make a difference\" mean little unless they are made specific. Test it by asking: would a stranger understand exactly what I mean? Clarity makes the statement usable.",
        },
        {
          heading: "Inspiring",
          body: "An inspiring statement stirs you to act. It should connect with something you deeply care about, so that reading it renews your energy. Test it by asking: does this move me? A technically correct statement that leaves you cold will not sustain you through difficult seasons.",
        },
        {
          heading: "Actionable",
          body: "An actionable statement can guide real decisions and behaviour. Test it by asking: can I use it to decide what to do next week? A statement such as \"To use my gifts of mentoring and organisation to equip young entrepreneurs in my city to build honest, sustainable businesses\" passes all five tests and becomes a living guide.",
        },
      ],
      check: [
        "What are the five qualities of an effective purpose statement?",
        "Why is \"to make a difference in the world\" a weak statement?",
        "Which quality is weakest in your current draft?",
      ],
      insight: "A statement that is personal, concise, clear, inspiring and actionable becomes a living guide.",
    }),
    core({
      objectives: [
        "Draft a purpose statement using a simple structure.",
        "Remove vague clichés during refinement.",
        "Test your statement with trusted people.",
      ],
      hook: "Few people write a good purpose statement on the first attempt. The first draft is meant to be rough. The value lies in the refining.",
      sections: [
        {
          heading: "Gathering your material",
          body: "Before drafting, gather your material from earlier modules: your purpose clues, your inventory of gifts and skills, your legacy picture and the specific needs you care about. Lay them side by side. Look for repeated words, people and themes. These are the raw ingredients of your statement.",
        },
        {
          heading: "A simple structure",
          body: "Drafting begins by combining your three building blocks into one or two sentences. A simple structure helps: \"I am [who I am], using [what I bring] to [what I contribute] for [whom].\" Write several versions quickly without judging them, then choose the one that feels most true.",
        },
        {
          heading: "Removing clichés",
          body: "Refining sharpens the draft. Remove vague words such as \"help\", \"impact\" and \"make a difference\" unless you can make them specific. Replace \"help young people\" with \"mentor school leavers in my parish to find work\". Each specific word makes the statement more personal and more actionable.",
        },
        {
          heading: "Testing and revising",
          body: "Read the statement aloud. Share it with two trusted people and ask whether it sounds like you and whether they understand it. Revise based on their feedback. Expect several rounds, because refinement is part of discovery: each revision often reveals something new about your purpose.",
        },
      ],
      check: [
        "What simple structure can help you draft a purpose statement?",
        "Which vague words should you replace with specific ones?",
        "Who are two people you could ask to review your statement?",
      ],
      insight: "Refining your statement refines your understanding of your purpose.",
    }),
    core({
      objectives: [
        "Use your purpose statement to set goals.",
        "Use it to establish healthy boundaries.",
        "Turn it into daily commitments and review it regularly.",
      ],
      hook: "Many people write a purpose statement, file it away and forget it. A statement becomes powerful only when it shapes goals, boundaries and daily commitments.",
      sections: [
        {
          heading: "Setting goals",
          body: "Use your statement to set goals by asking what you need to achieve this year to live it out. If your statement speaks of equipping young entrepreneurs, your goals might include mentoring three people, completing a business course and organising a quarterly workshop. Goals translate purpose into measurable progress.",
        },
        {
          heading: "Setting boundaries",
          body: "Use your statement to set boundaries by asking what you should decline because it pulls you away from your purpose. Every yes costs time and energy that could be spent elsewhere. A clear statement helps you decline good opportunities that are not yours, without guilt.",
        },
        {
          heading: "Shaping daily commitments",
          body: "Use your statement to shape daily commitments by asking what small actions today express your purpose: a phone call to a mentee, an hour of study, a kind word to a struggling colleague. Purpose lived daily matters more than purpose written beautifully.",
        },
        {
          heading: "Reviewing and refining",
          body: "Read your statement regularly, at the start of each week or before major decisions. Review it every year and refine it as your understanding deepens, because growth brings new insight. Over time, it becomes less a sentence you remember and more a way you live.",
        },
      ],
      check: [
        "How can a purpose statement help you set goals?",
        "What commitment might your statement help you decline?",
        "What one daily action this week will express your purpose?",
      ],
      insight: "A purpose statement becomes powerful when it shapes goals, boundaries and daily commitments.",
    }),
  ],
  "PURP 205": [
    core({
      objectives: [
        "Define walking in dominion as responsible stewardship.",
        "Describe self-mastery, accountability and constructive care.",
        "Distinguish dominion from both passivity and domination.",
      ],
      hook: "The word dominion is often misunderstood as control over others. In this module it means something different and more demanding: governing yourself well and caring faithfully for what has been placed in your hands.",
      sections: [
        {
          heading: "Self-mastery",
          body: "Walking in dominion begins with self-mastery: governing your emotions, appetites, habits and words. A person who cannot control their temper, spending or tongue will struggle to lead anything else well. Self-mastery is built through small daily choices, such as pausing before responding, keeping a budget and keeping promises, and it is the foundation for every other form of responsible influence.",
        },
        {
          heading: "Accountability",
          body: "Dominion continues with accountability: owning your choices and their consequences. It means refusing to blame circumstances or other people for what is within your control. Accountable people admit mistakes, make amends and learn. They also welcome others who can question and correct them.",
        },
        {
          heading: "Constructive care",
          body: "Dominion extends to constructive care: tending well the people, resources and responsibilities placed in your hands, whether a household, a business, a classroom or a community group. Constructive care means leaving things better than you found them, developing people, protecting resources and solving problems rather than ignoring them.",
        },
        {
          heading: "Dominion is not domination",
          body: "Dominion is not domination. It is the opposite of passivity and the opposite of abuse. The person walking in dominion neither drifts helplessly nor controls others harmfully. They lead themselves well, then serve and strengthen what is under their care.",
        },
      ],
      check: [
        "What is the starting point of walking in dominion?",
        "How is dominion different from domination?",
        "What is in your sphere of influence that needs more constructive care?",
      ],
      insight: "Dominion starts with governing yourself and continues by caring well for what is entrusted to you.",
    }),
    core({
      objectives: [
        "Distinguish stewardship of power from misuse of power.",
        "Describe the three marks of responsible stewardship.",
        "Evaluate how you use the influence you have.",
      ],
      hook: "A team leader makes every decision alone, withholds information and takes credit for the team's work. Another shares information, develops her team and credits them publicly. Both have the same position. The difference is how they use it.",
      sections: [
        {
          heading: "Same power, different use",
          body: "Stewardship uses influence to serve, protect and empower others. Misuse of power uses influence to control, exploit or benefit oneself at others' expense. The difference is not the amount of power, but the way it is used. A parent, a manager, a pastor or a political leader can each steward power well or misuse it, and everyone holds some influence over someone.",
        },
        {
          heading: "Integrity",
          body: "The first mark of stewardship is integrity: your use of power matches your values and is honest and transparent. Decisions are explained, resources are accounted for and rules apply to you as well as to others. Secrecy, favouritism and double standards are warning signs that power is drifting towards misuse.",
        },
        {
          heading: "Service",
          body: "The second mark is service: you use your position to meet the needs of others, not only your own. A leader who serves asks what the people under their care need to succeed and works to provide it. Positions become platforms for service rather than privileges to be enjoyed.",
        },
        {
          heading: "Empowerment",
          body: "The third mark is empowerment: you help others grow in capacity and confidence instead of keeping them dependent. Sharing information, delegating real responsibility and giving credit all empower. Leaders who keep others dependent may feel secure, but they leave nothing behind when they go. Where integrity, service and empowerment are present, influence builds people.",
        },
      ],
      check: [
        "What distinguishes stewardship from misuse of power?",
        "What are the three marks of responsible stewardship?",
        "In one relationship where you have influence, are you empowering or controlling?",
      ],
      insight: "Power stewarded with integrity, service and empowerment builds people.",
    }),
    core({
      objectives: [
        "Identify the three parts of a transformation story.",
        "Reframe painful experiences as sources of wisdom.",
        "Draft your own story of roots, growth and impact.",
      ],
      hook: "Everyone has a story, but many people only tell it as a list of events. A transformation story connects those events to growth and purpose, and in doing so it becomes a source of hope.",
      sections: [
        {
          heading: "Roots",
          body: "Roots describe where you have come from: your background, struggles, mistakes and the lessons you learned. Roots may include poverty, loss, failure, addiction or simply a period of drifting. Telling them honestly, without exaggeration or shame, is the foundation of a credible story.",
        },
        {
          heading: "Growth",
          body: "Growth describes what is changing now: new understanding, habits, healing and purpose. It is the turning point and the ongoing process. Growth is rarely finished, so a transformation story is told in the present tense as well as the past: \"I am learning\", \"I am becoming\".",
        },
        {
          heading: "Impact",
          body: "Impact describes where you are going: the contribution you intend to make as a result of your transformation. A person who overcame unemployment may now help others find work; someone who healed from grief may support the bereaved. Impact turns your story outward.",
        },
        {
          heading: "Why the story matters",
          body: "Telling your story this way connects past, present and future to your purpose. It helps you see that even painful experiences can become sources of wisdom and compassion. It also gives others hope. When people hear how you have grown, they begin to believe that change is possible for them too.",
        },
      ],
      check: [
        "What are the three parts of a transformation story?",
        "How can a painful experience become a source of wisdom?",
        "What impact do you hope your own transformation will have on others?",
      ],
      insight: "Roots, growth and impact turn a life story into a source of hope.",
    }),
    core({
      objectives: [
        "Explain how personal change ripples into households, workplaces and communities.",
        "Recognise why transformation is never only private.",
        "Map the ripples of a change you are making.",
      ],
      hook: "Throw a stone into a still pond and the ripples spread far beyond the point where it landed. Personal transformation works the same way.",
      sections: [
        {
          heading: "The household",
          body: "In the household, a transformed person brings stability, healthier communication, wiser financial decisions and a positive example for children. A father who overcomes alcohol addiction often sees his children's school performance and the family's stability improve. Children absorb the changes they see in their parents more than any lecture.",
        },
        {
          heading: "The workplace",
          body: "In the workplace, a transformed person brings integrity, excellence and better relationships. A colleague who stops gossiping, keeps commitments and encourages others changes the atmosphere of a team. Over time, others begin to adopt the same standards, and the culture shifts.",
        },
        {
          heading: "The community",
          body: "In the community, a transformed person brings service, leadership and hope. A woman who discovers her purpose may inspire her friends to pursue theirs, start a savings group or mentor young people. Communities are often changed by a few individuals whose lives demonstrate that change is possible.",
        },
        {
          heading: "One person at a time",
          body: "These ripple effects are why personal transformation is never only private. Communities are transformed one person at a time, as individuals live differently and influence those around them. Your own growth, however small it seems, contributes to that wider change.",
        },
      ],
      check: [
        "Why is personal transformation never only private?",
        "How might one change in your life affect your household?",
        "Whom has another person's transformation inspired in your community?",
      ],
      insight: "Personal change ripples outward into households, workplaces and communities.",
    }),
    core({
      objectives: [
        "Describe the qualities needed to live your transformation story.",
        "Share your story wisely and appropriately.",
        "Use your story to encourage others.",
      ],
      hook: "A transformation story is not only something you tell. It is something you live every day, and how you live it decides whether others believe it.",
      sections: [
        {
          heading: "Humility",
          body: "Living your story requires humility: remembering where you came from and that growth is ongoing. Humility keeps you from looking down on people still struggling with what you have overcome. It also keeps you teachable, ready to keep learning rather than presenting yourself as finished.",
        },
        {
          heading: "Resilience",
          body: "Living your story requires resilience: continuing when setbacks come. Transformation is not a straight line. Old habits may return, circumstances may worsen and criticism may arise. Resilience means getting back up, learning from setbacks and staying committed to the person you are becoming.",
        },
        {
          heading: "Constructive influence",
          body: "Living your story requires constructive influence: using your experience to encourage and empower others. This might mean mentoring someone facing similar struggles, speaking in a support group or simply being available to listen. Your story becomes most valuable when it helps someone else take their next step.",
        },
        {
          heading: "Sharing wisely",
          body: "Sharing your story wisely multiplies its impact. Choose appropriate settings and audiences, focus on lessons and hope rather than drama, and be honest about struggles without glorifying past mistakes. Protect the privacy of others who are part of your story. Above all, let your story point beyond yourself towards purpose, growth and the possibility of change for others.",
        },
      ],
      check: [
        "What three qualities help you live your transformation story?",
        "What should you avoid when sharing a story of past mistakes?",
        "Who might benefit from hearing your story this year?",
      ],
      insight: "Live your story with humility and resilience, and share it to give others hope.",
    }),
  ],
};
