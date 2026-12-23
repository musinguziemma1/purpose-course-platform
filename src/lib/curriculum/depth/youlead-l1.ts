import type { LessonDepth } from "../types";
import { depth } from "../content/helpers";

/** YouLead! · Level 1: Values Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_DEPTH_1: Record<string, LessonDepth[]> = {
  "YL 101": [
    depth({
      deeper:
        "Every choice passes through filters, whether you notice them or not: your values, your fears, your friends' opinions, your mood and your goals. Leaders make their filters visible and choose them on purpose. A simple set of filters, such as \"Does this fit my values? Does it move me towards my goals? Will I be proud of it in a year?\", turns impulsive reactions into deliberate decisions. Because small choices compound, the habits of choosing well matter more than any single big decision.",
      story:
        "At 22, Ivan was offered quick money to transport goods across the border without paperwork. His friends said, \"Everyone does it.\" He ran the offer through three questions he had written in his phone: Is it honest? Does it build the future I want? Would I tell my mentor about it? The answers were clear. He refused and instead took a lower-paid job at a logistics company, where he learned the trade legally. Five years later he runs his own registered transport business. Which filters protect your choices?",
      tool: {
        name: "Three-filter decision",
        steps: [
          "Values filter: does this option fit my non-negotiable values?",
          "Direction filter: does it move me towards my goals or away from them?",
          "Tomorrow filter: will I be proud of this choice in a year?",
          "If an option fails any filter, pause, seek advice and look for a better option.",
        ],
      },
      pitfalls: [
        "Thinking small choices do not matter. Leaders know small choices compound into character.",
        "Letting the group decide for you. Listen to others, then own your decision.",
        "Freezing because you fear choosing wrongly. Make the best choice you can, then learn and adjust.",
      ],
      discussion: [
        "What filter do you use most often when making decisions, consciously or not?",
        "Share a small choice that later had a big effect on your life.",
        "What decision are you facing now that would benefit from the three filters?",
      ],
    }),
    depth({
      deeper:
        "A growth mindset believes abilities can be developed through effort, good strategies and help from others. A fixed mindset believes abilities are set at birth. People with a fixed mindset avoid challenges, fear feedback and give up quickly. People with a growth mindset seek challenges, welcome feedback and persist. Growth also needs intention: choosing what to learn, finding good teachers and reflecting on what worked. Leaders model this, because a team rarely grows faster than its leader.",
      story:
        "Grace was elected chairperson of her youth savings group but had no experience in finance. Instead of hiding her weakness, she told the group, \"I'm learning,\" asked a bank officer for a short training, read one chapter of a finance book each week and asked members for feedback after every meeting. Within a year, the group's records were the best in the parish, and two other groups asked her to train them. What area of growth would make you a stronger leader?",
      tool: {
        name: "Growth plan in four lines",
        steps: [
          "Skill: what one skill would most improve my leadership this season?",
          "Source: who or what can teach me (a mentor, book, course or practice)?",
          "Practice: when and how often will I practise it?",
          "Feedback: whom will I ask, \"What should I do differently?\" and when?",
        ],
      },
      pitfalls: [
        "Saying \"I'm just not good at that.\" Add the word \"yet\" and make a plan.",
        "Learning without applying. Growth happens when knowledge is practised.",
        "Seeking only praise. Ask for honest feedback; it is the fuel of growth.",
      ],
      discussion: [
        "Where do you notice a fixed mindset in yourself?",
        "Who in your life models continuous growth? What do they do?",
        "What one skill will you commit to growing before the next roundtable?",
      ],
    }),
    depth({
      deeper:
        "Attitude is not pretending everything is fine. It is choosing how you interpret and respond to what happens. Gratitude trains the mind to notice what is working, not only what is broken. Constructive optimism believes that effort can improve a situation and looks for the next useful step. A leader's attitude is contagious: in a crisis, a team takes its emotional cues from the person in front. Leaders who stay steady and solution-focused give others permission to do the same.",
      story:
        "When heavy rain flooded the venue the night before a youth conference in Mbale, the organising team panicked. The team leader, Ruth, said, \"We have twelve hours. What can we do?\" Within an hour, the team had found a school hall, contacted participants by SMS and arranged transport. The conference started thirty minutes late. Afterwards, participants praised the team's calm. A team member said, \"Ruth's attitude decided our attitude.\" How does your attitude affect the people around you?",
      tool: {
        name: "Reframe in three questions",
        steps: [
          "What happened? Describe it in facts, without exaggeration.",
          "What is still within my control?",
          "What is one useful thing I can do in the next hour?",
          "Close the day by writing three things you are grateful for, even small ones.",
        ],
      },
      pitfalls: [
        "Confusing a positive attitude with denial. Name the problem honestly, then focus on solutions.",
        "Letting one bad moment define your whole day. Reset and choose again.",
        "Spreading complaints in your team. Raise concerns constructively with those who can act.",
      ],
      discussion: [
        "When has someone's attitude changed the mood of a whole group?",
        "What situations most often pull your attitude down?",
        "How could gratitude change the way you approach your current challenges?",
      ],
    }),
    depth({
      deeper:
        "Commitment is tested after the excitement fades. Most people start well; leaders finish well. Reliability is built by making fewer, clearer promises and keeping them. It helps to count the cost before committing, to break big commitments into small, scheduled steps and to communicate early if you cannot keep a promise. Every kept commitment builds trust, and every broken one, even a small one, teaches others that your word is uncertain.",
      story:
        "Moses volunteered to coach a children's football team in his neighbourhood. After three weeks, the novelty wore off, and he was tempted to stop. He remembered telling the children's parents he would coach for the whole season. He kept coming, even on rainy Saturdays. By the end of the season, the children had improved, and parents trusted him so much that they asked him to lead a holiday programme. His reliability opened a door he had not expected. What commitment are you being tempted to abandon?",
      tool: {
        name: "Count, commit, complete",
        steps: [
          "Count the cost: how much time, energy and money will this take?",
          "Commit only if you can realistically keep it; otherwise, say no or offer less.",
          "Break the commitment into steps and put them in your calendar.",
          "If circumstances change, tell those affected early and propose a solution.",
        ],
      },
      pitfalls: [
        "Saying yes to everything. Overcommitment leads to broken promises.",
        "Disappearing when you cannot deliver. Communicate early and honestly.",
        "Treating small promises lightly. Reliability is built in small things.",
      ],
      discussion: [
        "Which commitment have you kept the longest, and what helped you keep it?",
        "Why do people abandon commitments after the excitement fades?",
        "Is there a commitment you need to renegotiate honestly this week?",
      ],
    }),
    depth({
      deeper:
        "Real decisions rarely test one value at a time. Choosing a career path, ending an unhealthy friendship or starting a business involves choices, growth, attitude and commitment together. The roundtable is a safe space to practise integrating them. You bring a real decision, peers ask questions that help you see it more clearly, and you leave with a commitment. Your accountability partner then checks your follow-through. This cycle of decision, dialogue, commitment and review is how values become leadership habits.",
      story:
        "In a YouLead! roundtable in Gulu, Patricia shared that she was considering dropping out of a diploma course to work in a shop full-time. Peers asked: Which choice fits your long-term goals? What would growth look like in each option? What attitude are you bringing to the difficulty? Can you commit to finishing? Patricia realised she was mostly discouraged by one difficult module. She decided to stay, ask her tutor for help and work part-time. Her accountability partner checked in weekly. She graduated the next year. What decision could you bring to the roundtable?",
      tool: {
        name: "Roundtable decision protocol",
        steps: [
          "Present: share your decision in two minutes, including what makes it hard.",
          "Ask: peers ask one question each about choices, growth, attitude and commitment; they ask, not advise.",
          "Reflect: say what you now see more clearly.",
          "Commit: state one action and a date, and agree when your accountability partner will check in.",
        ],
      },
      pitfalls: [
        "Giving advice instead of asking questions. Good questions help people find their own answers.",
        "Bringing a safe, pretend issue. The roundtable works best with real decisions.",
        "Leaving without a specific commitment. Every roundtable should end with an action and a date.",
      ],
      discussion: [
        "Which of the four values is most tested in the decision you brought today?",
        "What question from a peer helped you see your decision differently?",
        "What will your accountability partner check on before the next session?",
      ],
    }),
  ],
  "YL 102": [
    depth({
      deeper:
        "Trust is the foundation of every relationship, and it is built through three things: competence (you can do what you say), character (you will do what is right) and care (you have the other person's interests at heart). Breaking any one of these damages trust. Healthy relationships also need shared accountability: clear expectations, honest conversations when expectations are not met, and a willingness to repair. Leaders who invest in relationships before they need them find people ready to follow when it matters.",
      story:
        "When Daniel became leader of his church youth group, he immediately announced new plans. Few people supported them. A mentor advised him to spend his first month listening. Daniel met each member individually, asked about their lives and ideas and remembered what they said. When he presented plans the following month, they included members' ideas. Participation doubled. He realised that people supported plans when they trusted the person behind them. How much time do you invest in relationships before asking for support?",
      tool: {
        name: "Trust triangle check",
        steps: [
          "Choose one important relationship in your leadership.",
          "Rate from 1 to 5 how the other person might see your competence, character and care.",
          "Identify the lowest side of the triangle.",
          "Plan one action this week to strengthen it, such as delivering on a promise, being honest or showing interest.",
        ],
      },
      pitfalls: [
        "Investing in relationships only when you need something. People notice and trust less.",
        "Avoiding difficult conversations to keep the peace. Unspoken issues erode trust.",
        "Focusing only on competence. Character and care matter just as much.",
      ],
      discussion: [
        "Whom do you trust most, and why?",
        "Which side of the trust triangle is hardest for you to maintain?",
        "How can a team agree on shared expectations so that accountability feels fair?",
      ],
    }),
    depth({
      deeper:
        "Character is who you are when no one is watching, and it is revealed most clearly under pressure. Talent and charisma may attract followers, but only character keeps their trust. Leaders with strong character are consistent: the same in private and public, with the powerful and the powerless. They keep small promises, speak about absent people with respect and admit mistakes. Character is not fixed; it is shaped daily by choices, especially small ones that seem not to matter.",
      story:
        "Esther was treasurer of a youth association. When she discovered a calculation error she had made, which no one else had noticed, she reported it at the next meeting and corrected the records. Some members were surprised she had admitted it. Months later, when the association applied for a grant, the donor chose them partly because members spoke so highly of Esther's honesty. A small act of character opened a large door. When have you been tempted to hide a mistake?",
      tool: {
        name: "Character audit",
        steps: [
          "Private versus public: do I behave the same way when no one is watching?",
          "Powerful versus powerless: do I treat everyone with the same respect?",
          "Present versus absent: do I speak about people the same way when they are not there?",
          "Choose one gap to close this week.",
        ],
      },
      pitfalls: [
        "Thinking small compromises do not matter. They shape character over time.",
        "Hiding mistakes to protect your image. Honesty builds deeper trust.",
        "Relying on talent to cover character weaknesses. Talent opens doors; character keeps them open.",
      ],
      discussion: [
        "Who do you admire for their character, and what have they done to earn it?",
        "When is it hardest for you to be consistent?",
        "What small act of character could you practise this week?",
      ],
    }),
    depth({
      deeper:
        "Forgiveness is often misunderstood. It is not saying the wrong was acceptable, forgetting what happened or automatically trusting the person again. It is choosing to release the right to revenge and the weight of resentment. Reconciliation, restoring the relationship, is a separate step that requires both people and may take time. In cases of abuse or danger, forgiveness does not mean staying in harm's way. Forgiveness breaks cycles of retaliation that can destroy families, teams and communities.",
      story:
        "Two young men, Joseph and Kato, were close friends until Kato spread a false rumour that cost Joseph a job opportunity. Joseph was furious and planned to expose Kato's own secrets. His mentor asked, \"Will revenge give you back the job, or just make two victims?\" Joseph chose instead to confront Kato honestly and privately. Kato apologised and publicly corrected the rumour. They did not become best friends again immediately, but the cycle stopped. Joseph said, \"Forgiveness freed me to move forward.\" What resentment are you carrying?",
      tool: {
        name: "Steps towards forgiveness",
        steps: [
          "Acknowledge: name the hurt honestly, to yourself or a trusted person.",
          "Release: decide not to seek revenge, even if your feelings take time to follow.",
          "Talk: if it is safe, have an honest conversation about what happened.",
          "Rebuild or protect: decide whether trust can be rebuilt over time, or whether a boundary is needed for your safety.",
        ],
      },
      pitfalls: [
        "Thinking forgiveness means pretending nothing happened. Name the wrong honestly.",
        "Confusing forgiveness with immediate trust. Trust is rebuilt through changed behaviour.",
        "Staying in harmful situations in the name of forgiveness. Safety comes first.",
      ],
      discussion: [
        "What makes forgiveness so difficult?",
        "What is the difference between forgiveness and reconciliation?",
        "How have you seen retaliation damage a relationship or community?",
      ],
    }),
    depth({
      deeper:
        "Insecure self-worth quietly shapes leadership decisions. Insecure leaders avoid feedback, surround themselves with people who agree, take criticism personally and struggle to celebrate team members who outshine them. Arrogant leaders refuse to delegate, dismiss others' ideas and rarely admit mistakes. One practical safeguard is to separate your worth from your role: your role can be lost, but your dignity cannot. Another is to ask, before difficult decisions, \"What would I do here if I did not need anyone's approval?\" The answer is often the right one.",
      story:
        "When Annet was not elected guild president at her university, she felt worthless and avoided campus activities for weeks. A mentor reminded her that her value had not changed with the vote. Annet reflected on her strengths and what she cared about. She congratulated the winner and offered to help with a student welfare project. Her contribution was so valuable that the new president appointed her to lead it. She later said, \"Losing the election showed me my worth was never on the ballot.\" Where does your sense of worth come from?",
      tool: {
        name: "Worth anchors",
        steps: [
          "List three things that make your worth feel stronger or weaker, such as praise, likes or criticism.",
          "Write three truths about your dignity that do not depend on others' approval.",
          "Read them each morning for two weeks.",
          "Notice one moment each day when you acted from security rather than the need for approval.",
        ],
      },
      pitfalls: [
        "Confusing confidence with arrogance. Secure leaders are confident and humble at the same time.",
        "Measuring worth by social media. Likes reflect popularity, not value.",
        "Needing everyone's approval before deciding. Leaders sometimes must disappoint people.",
      ],
      discussion: [
        "What most often shakes your sense of worth?",
        "How can insecurity lead to poor leadership decisions?",
        "What helps you celebrate others' success without feeling smaller?",
      ],
    }),
    depth({
      deeper:
        "Conflict is where relational values are truly tested. Will you protect the relationship, act with character, forgive when wronged and stay secure enough not to need to win? The roundtable lets you practise this safely through role-play. A peer plays the other person in a difficult conversation you need to have, and others observe and give feedback. Rehearsing builds confidence, reveals blind spots and helps you find the right words before the real conversation.",
      story:
        "In a YouLead! roundtable in Kampala, Brian shared that he needed to confront a teammate who kept missing deadlines. He role-played the conversation with a peer. His first attempt began, \"You always let us down.\" The observers noted the blame. On his second attempt, he said, \"I've noticed three missed deadlines, and I'm worried about our project. Can we talk about what's happening?\" The peer playing the teammate said the second version made him want to cooperate. Brian used it the next day. The teammate revealed a family crisis, and they agreed on a new plan. What conversation do you need to rehearse?",
      tool: {
        name: "Role-play roundtable",
        steps: [
          "Set up: describe the difficult conversation and the other person in two minutes.",
          "Play: a peer plays the other person while you practise for three minutes.",
          "Feedback: observers share one thing that helped and one thing to change.",
          "Replay and commit: try again, then set a date for the real conversation.",
        ],
      },
      pitfalls: [
        "Making the role-play too easy. Ask your peer to respond realistically.",
        "Giving feedback that attacks the person. Focus on words and behaviours.",
        "Rehearsing but never having the real conversation. Set a date and keep it.",
      ],
      discussion: [
        "Which of the four relational values was hardest to practise in your role-play?",
        "What did you learn from watching others rehearse their conversations?",
        "What relational action will you take before the next session?",
      ],
    }),
  ],
  "YL 103": [
    depth({
      deeper:
        "Responsibility starts with the question \"What is my part?\" rather than \"Whose fault is it?\" Blame feels good for a moment, because it protects our image, but it leaves us powerless, since we cannot control others. Ownership gives us power, because we can always control our own response. Responsible leaders own their mistakes publicly, fix what they can and learn from what went wrong. They also take responsibility for their own growth, health and finances rather than waiting for others to rescue them.",
      story:
        "A youth-led event in Arua failed when the sound system did not arrive. The team leader, Okello, could have blamed the supplier. Instead, he told the team, \"I didn't confirm the booking the day before. That's on me. Here's how I'll fix it.\" He apologised to participants, offered a free follow-up session and created a checklist for future events. His honesty impressed the team, and the next event ran perfectly. What situation are you blaming others for that you could take ownership of?",
      tool: {
        name: "Own it in four steps",
        steps: [
          "Acknowledge: \"This happened, and here is my part in it.\"",
          "Apologise: to those affected, without excuses.",
          "Act: fix what you can, as quickly as possible.",
          "Adjust: change your system or habit so it does not happen again.",
        ],
      },
      pitfalls: [
        "Explaining circumstances before owning your part. Own first, then explain if needed.",
        "Taking responsibility for everything, including others' choices. Own your part, not theirs.",
        "Apologising without changing. Ownership includes adjusting your behaviour.",
      ],
      discussion: [
        "Why is blame so tempting, even for good leaders?",
        "Share a time when someone took responsibility in a way that impressed you.",
        "What area of your life do you need to take more ownership of?",
      ],
    }),
    depth({
      deeper:
        "Courage is not the absence of fear; it is acting rightly despite fear. It is needed for big moments, like refusing a bribe or reporting corruption, and for small ones, like admitting a mistake or giving honest feedback. Courage protects all the other values, because without it, values collapse under pressure. Courage is wiser when combined with respect and good judgement: choosing the right time, place and words, and seeking support when the risk is high.",
      story:
        "During a district youth council meeting, funds meant for youth projects were allocated to the chairperson's friends. Everyone noticed, but no one spoke. Sarah raised her hand and said respectfully, \"I'm concerned that the allocation doesn't follow our agreed criteria. Can we review it together?\" Others then voiced the same concern. The allocation was revised. Sarah was nervous, but she had prepared her words in advance and spoken calmly. Several members thanked her afterwards. What situation in your life requires courage?",
      tool: {
        name: "Courage with wisdom",
        steps: [
          "Name the fear: what exactly am I afraid of?",
          "Name the value: what is at stake if I stay silent?",
          "Plan the words: prepare a calm, respectful statement focused on facts.",
          "Find support: identify allies or authorities who can help, especially if the risk is high.",
        ],
      },
      pitfalls: [
        "Confusing courage with aggression. Courage can be calm and respectful.",
        "Waiting for fear to disappear before acting. Act while afraid.",
        "Taking dangerous risks alone. Seek support and report through safe channels.",
      ],
      discussion: [
        "What is the most courageous thing you have seen someone do?",
        "Where in your life do you most need courage right now?",
        "How can courage and respect work together?",
      ],
    }),
    depth({
      deeper:
        "Initiative means seeing what needs to be done and doing it without being told. It starts with noticing: paying attention to gaps, problems and unmet needs. It continues with stepping forward: proposing a solution rather than only complaining. Initiative is valuable in every setting, from family to workplace to community. It must be exercised with respect: consulting those affected, working within agreed systems and inviting others to join rather than taking over.",
      story:
        "Young people in a village in Kamuli complained about having nothing to do after school. Rose, a 19-year-old, noticed that an old community hall was unused. She talked to the LC1 chairman, offered to clean it with friends and proposed a weekly youth evening with games, discussions and skills sessions. The chairman agreed. Within months, the youth evening attracted fifty young people, and local businesses began sponsoring skills training. Rose had not been asked; she saw a need and stepped forward. What need do you see that no one is addressing?",
      tool: {
        name: "Notice, propose, act",
        steps: [
          "Notice: identify one unmet need in your family, school, workplace or community.",
          "Consult: talk to those affected and anyone with authority.",
          "Propose: present a simple, practical solution, not just a complaint.",
          "Act: take the first step this week and invite others to join.",
        ],
      },
      pitfalls: [
        "Complaining without proposing solutions. Initiative turns complaints into action.",
        "Taking over without consulting others. Respect those affected and in authority.",
        "Waiting for perfect conditions. Start small with what you have.",
      ],
      discussion: [
        "What unmet need have you noticed recently?",
        "Why do many people notice problems but few take initiative?",
        "What first step could you take this week to address a need?",
      ],
    }),
    depth({
      deeper:
        "Urgent things shout; important things whisper. Messages, requests and small emergencies demand immediate attention, while long-term priorities, such as learning, health, relationships and purpose, wait quietly until it is too late. Leaders protect time for important work by planning ahead, scheduling their priorities first and saying no to lesser things. A useful habit is a weekly planning session to set three priorities and block time for them before the week fills with other demands.",
      story:
        "Charles wanted to start a business but never seemed to have time. A mentor asked him to track his time for one week. Charles discovered he spent over three hours a day on social media and attending events he did not value. He blocked two hours every morning for business planning, limited social media to evenings and declined some invitations. Within three months, he had registered his business and made his first sales. What urgent noise is crowding out your important priorities?",
      tool: {
        name: "Weekly big three",
        steps: [
          "Every Sunday, write your three most important priorities for the week.",
          "Block time in your calendar for each one, at times when you have the most energy.",
          "Protect those blocks: turn off notifications and say no to lesser requests.",
          "At the end of the week, review what you accomplished and adjust.",
        ],
      },
      pitfalls: [
        "Letting your inbox or phone set your priorities. Decide them in advance.",
        "Saying yes to everything to please people. Every yes is a no to something else.",
        "Ignoring rest and relationships. They are priorities too.",
      ],
      discussion: [
        "What urgent things most often crowd out your important priorities?",
        "How do you decide what to say no to?",
        "What are your three priorities for the coming week?",
      ],
    }),
    depth({
      deeper:
        "Responsibility, courage, initiative and priorities are action values: they are proven when you step forward, not when you talk about them. In the roundtable, you bring a real situation where you need to act. Peers help you think through what ownership looks like, what courage is required, what initiative you could take and how it fits your priorities. Practising difficult conversations and setting a clear date for action turns discussion into movement.",
      story:
        "In a YouLead! roundtable in Mbarara, Agnes shared that she had been avoiding raising a safety concern at her workplace. Peers asked: What is your responsibility here? What are you afraid of? What would initiative look like? Is this a priority? Agnes practised her words with a peer and set a date to speak with her supervisor. Her accountability partner called her the evening before. The meeting went well, and the safety issue was fixed. Agnes said, \"The roundtable gave me the push I needed.\" What step are you avoiding?",
      tool: {
        name: "Step-forward protocol",
        steps: [
          "Share: describe a situation where you need to step forward.",
          "Explore: peers ask one question each about responsibility, courage, initiative and priorities.",
          "Practise: rehearse what you will say or do with a peer.",
          "Commit: set a specific date and ask your accountability partner to check in.",
        ],
      },
      pitfalls: [
        "Discussing without deciding. Each person should leave with a specific action.",
        "Choosing a safe, minor issue. The roundtable is for real challenges.",
        "Failing to follow up. Accountability partners should check in on the agreed date.",
      ],
      discussion: [
        "Which of the four action values is most needed in your situation?",
        "What helped you feel ready to step forward?",
        "What date have you set, and how will your accountability partner support you?",
      ],
    }),
  ],
  "YL 104": [
    depth({
      deeper:
        "Teachability is the willingness to learn from anyone and anything. It requires humility (admitting you do not know everything), curiosity (wanting to understand more) and openness to correction (receiving feedback without defensiveness). Teachable leaders keep growing because they treat every experience, success or failure, as a lesson. They also learn from unlikely sources: younger people, those with less education and even critics. When leaders stop learning, they begin to decline, often without noticing.",
      story:
        "Peter had been a successful youth leader for years and felt he knew everything about running programmes. When a new volunteer suggested using WhatsApp to communicate with members, Peter dismissed it. Attendance kept falling. Eventually, he tried the idea, and attendance rose sharply. He apologised to the volunteer and asked for more ideas. He said, \"My experience made me proud. My pride made me slow.\" Peter began asking for feedback at every meeting. Who could you learn from that you have overlooked?",
      tool: {
        name: "Feedback with grace",
        steps: [
          "Listen to the whole feedback without interrupting or defending yourself.",
          "Say, \"Thank you. Tell me more.\"",
          "Ask one clarifying question to understand fully.",
          "Decide what to apply, and later tell the person what you changed.",
        ],
      },
      pitfalls: [
        "Defending yourself immediately when corrected. Listen first.",
        "Learning only from people senior to you. Wisdom comes from many sources.",
        "Thinking experience means you have nothing more to learn. Stay curious.",
      ],
      discussion: [
        "How do you usually respond to correction?",
        "Who is an unexpected person you have learned from?",
        "What feedback have you received recently that you need to act on?",
      ],
    }),
    depth({
      deeper:
        "Self-discipline is the ability to do what you have decided to do, even when you do not feel like it. It involves managing impulses (such as anger or overspending), emotions (such as discouragement) and habits (such as procrastination). Discipline is easier with systems: fixed routines, removing temptations and planning in advance. It is also easier when connected to a clear purpose, because you know why you are saying no to what you want now in favour of what you want most.",
      story:
        "Juliet wanted to save money for a tailoring business, but she often spent her earnings on clothes and outings. She set up a system: every payday, she immediately sent a fixed amount to a mobile savings account she could not easily access. She also avoided the market on weekends when she felt tempted. Within a year, she had saved enough to buy two sewing machines. She said, \"I didn't become stronger. I made it easier to be disciplined.\" What system could help your discipline?",
      tool: {
        name: "Make discipline easier",
        steps: [
          "Name one area where you struggle with discipline.",
          "Remove one temptation from your environment.",
          "Create one fixed routine or automatic system, such as a set study time or automatic savings.",
          "Write why it matters and read it when you feel tempted.",
        ],
      },
      pitfalls: [
        "Relying on willpower alone. Systems make discipline easier.",
        "Expecting perfection. Return quickly after a slip.",
        "Being disciplined in one area while ignoring others, such as finances or health.",
      ],
      discussion: [
        "In which area of your life is discipline hardest?",
        "What system or routine has helped you most with discipline?",
        "How does purpose make discipline easier?",
      ],
    }),
    depth({
      deeper:
        "Resilient leaders respond constructively to disappointment without abandoning their values. They acknowledge pain, reflect on lessons, seek support and try again. They also avoid two traps: giving up entirely and compromising values to avoid future pain, such as cheating to avoid failure or becoming cynical to avoid disappointment. Resilience grows through supportive relationships, a clear purpose, healthy routines and a habit of finding lessons in every setback.",
      story:
        "Samuel's poultry business failed when disease killed most of his birds. He lost his savings and felt like giving up. He talked to his mentor, who helped him review what went wrong: he had not vaccinated the birds. Samuel took a short course with the district veterinary office, restarted with a smaller flock and vaccinated every bird. Two years later, his business was larger than before, and he was training other young farmers. What setback could become your training ground?",
      tool: {
        name: "Setback review",
        steps: [
          "What happened, and how did I feel?",
          "What was within my control, and what lesson can I learn?",
          "What values must I protect as I recover?",
          "What is my next step, and who will support me?",
        ],
      },
      pitfalls: [
        "Hiding disappointment and pretending to be fine. Acknowledge pain and seek support.",
        "Compromising values to avoid future failure. Protect your values as you recover.",
        "Giving up after one failure. Most successful people failed many times first.",
      ],
      discussion: [
        "What setback has taught you the most?",
        "How can disappointment tempt people to abandon their values?",
        "Who supports your resilience, and how can you thank them this week?",
      ],
    }),
    depth({
      deeper:
        "Influence is the ability to shape what others think, feel and do. Positional influence comes from a title and lasts only as long as the title. Personal influence comes from character, competence and care, and it lasts much longer. The most powerful form of influence is example: people copy what they see far more than what they hear. Leaders who multiply influence also intentionally invest in others by mentoring, encouraging and creating opportunities for them to lead.",
      story:
        "When Isaac started a youth group in his village, he did not give speeches about punctuality, honesty or hard work. He simply arrived early, kept every promise and worked alongside members. Within a year, members had become noticeably more punctual and reliable. One member said, \"Isaac never told us to change. We just wanted to be like him.\" Isaac then trained three members to start groups in neighbouring villages. His influence multiplied. What message is your example sending?",
      tool: {
        name: "Example audit",
        steps: [
          "List three behaviours you want your team or peers to adopt.",
          "For each, rate how consistently you model it yourself, from 1 to 5.",
          "Choose the lowest-rated behaviour and model it deliberately for two weeks.",
          "Identify one person you will intentionally mentor to multiply your influence.",
        ],
      },
      pitfalls: [
        "Relying on your title for influence. Personal influence lasts longer.",
        "Telling others what to do without doing it yourself. Example speaks louder.",
        "Keeping influence to yourself. Multiply it by investing in others.",
      ],
      discussion: [
        "Who has influenced you most through their example?",
        "What is the difference between positional and personal influence?",
        "Whom will you intentionally invest in this month?",
      ],
    }),
    depth({
      deeper:
        "Teachability, self-discipline, resilience and influence come together most clearly in how you handle your hardest challenge. In the roundtable, you share a current challenge openly, receive peer feedback with humility, set a disciplined plan and agree a review date with your accountability partner. This lesson also prepares you for your Level 1 capstone: documenting one concrete commitment from each of the four modules. The way you handle this challenge may become the most powerful lesson others learn from you.",
      story:
        "In the final Level 1 roundtable in Soroti, Mary shared that she had failed her driving test twice and felt embarrassed. Peers asked: What feedback did the examiner give you? What disciplined practice could help? How can you stay resilient? How might your response influence others? Mary set a plan to practise three times a week with a qualified instructor and asked her accountability partner to check her progress. She passed on her third attempt and later encouraged two friends who had also failed. What challenge could you share openly?",
      tool: {
        name: "Challenge roundtable",
        steps: [
          "Share: describe your current challenge honestly in two minutes.",
          "Receive: peers ask questions and offer feedback; you listen without defending.",
          "Plan: set a disciplined plan with specific actions and dates.",
          "Review: agree a review date with your accountability partner and record your Level 1 commitments.",
        ],
      },
      pitfalls: [
        "Presenting only your successes. Growth begins with honest sharing.",
        "Defending yourself against feedback. Listen with curiosity.",
        "Setting plans without review dates. Accountability requires follow-up.",
      ],
      discussion: [
        "What did you learn from sharing your challenge openly?",
        "Which of the four values is most important for your current challenge?",
        "What are your four Level 1 commitments, and how will you review them with your accountability partner?",
      ],
    }),
  ],
};
