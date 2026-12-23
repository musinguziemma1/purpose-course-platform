import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** YouLead! · Level 1: Values Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_LEVEL_1: Record<string, AuthoredModule> = {
  "YL 101": {
    lessons: [
      lesson({
        hook: "You are where you are today largely because of choices: some you made carefully, some you made carelessly and some you avoided making at all. Leadership begins with taking your choices seriously.",
        teaching: [
          "Personal agency is the recognition that you have the power to choose, even when your options are limited. You cannot control everything that happens to you, but you can choose how you respond, what you pursue and whom you become. Leaders accept this power instead of handing it to circumstances, peers or moods.",
          "Good decision-makers use filters. Before choosing, they ask: Does this align with my values? Will it matter in five years? Who will it affect? What would someone I respect do? These filters slow down impulsive choices and make wise ones more likely. Every daily choice also creates a ripple: small decisions about time, friends and habits compound into the direction of your life.",
        ],
        inPractice: [
          "Pausing before replying to a provocative message and asking, \"Will I be proud of this tomorrow?\"",
          "Choosing which friends to spend most time with based on where they are heading, not just how much fun they are.",
          "Deciding how to spend your first hour each morning instead of letting your phone decide.",
        ],
        insight: "Your life is the sum of your choices; lead it by choosing on purpose.",
        practice: "Write down your four decision filters, the questions you will ask before important choices. Use them for one significant decision this week, and bring the result to your roundtable.",
      }),
      lesson({
        hook: "Two young people fail the same test. One says, \"I'm not smart enough.\" The other says, \"I haven't learned this yet.\" A year later, their lives look very different.",
        teaching: [
          "A growth mindset is the belief that abilities can be developed through effort, learning and feedback. A fixed mindset assumes that talent and intelligence are set at birth. People with a growth mindset take on challenges, persist through difficulty and see failure as information. People with a fixed mindset avoid challenges in case they reveal limitations.",
          "Growth is intentional. It is driven by curiosity (asking questions and exploring), intentional learning (reading, courses, mentors and practice) and continuous self-improvement (regularly reviewing what is working and what is not). For a leader, growth is not optional: you cannot lead others further than you have grown yourself.",
        ],
        inPractice: [
          "Replacing \"I can't do this\" with \"I can't do this yet; what do I need to learn?\"",
          "Reading for twenty minutes a day in an area connected to your goals.",
          "Asking a mentor after every major task, \"What could I do better next time?\"",
        ],
        insight: "Leaders grow first, so that they can help others grow.",
        practice: "Identify one area where you have a fixed mindset. Write the fixed statement you usually make, then rewrite it as a growth statement. Choose one learning action to take this week.",
      }),
      lesson({
        hook: "You cannot always choose what happens to you, but you can always choose the attitude you bring to it. That choice often decides whether a challenge becomes a roadblock or a stepping stone.",
        teaching: [
          "Attitude is the mental and emotional posture you bring to situations. Under pressure, setbacks and change, attitude determines your response. A constructive attitude asks, \"What can I learn? What can I do?\" A destructive attitude complains, blames and gives up. The situation may be identical; the outcome is not.",
          "Three practices strengthen a constructive attitude. Gratitude notices what is good, even in difficulty. Optimism expects that effort can make things better. Choosing constructive responses means pausing before reacting and asking what response would help. Leaders' attitudes are contagious: a team often mirrors the attitude of the person leading it.",
        ],
        inPractice: [
          "Writing three things you are grateful for every evening, especially on difficult days.",
          "Responding to a sudden change of plan with \"How can we make this work?\" instead of complaining.",
          "Encouraging a discouraged teammate by pointing out progress they have made.",
        ],
        insight: "Attitude is a choice that becomes a direction.",
        practice: "For seven days, keep a short attitude log. Each evening, write one situation where you chose a constructive attitude and one where you did not. Notice the pattern and share one insight with your accountability partner.",
      }),
      lesson({
        hook: "\"I'll be there.\" \"I'll finish it.\" \"You can count on me.\" Words are cheap. Commitment is proven when keeping your word becomes inconvenient.",
        teaching: [
          "Commitment is the decision to follow through on what you have promised or started, even when motivation fades. Many people have good intentions; fewer have follow-through. The difference between wishing and committing is action: commitment shows up on time, finishes the task and keeps the promise.",
          "Reliability is built through consistent follow-through. Each kept promise builds trust; each broken one erodes it. Leaders who finish what they start earn the confidence of others and are trusted with greater responsibility. Committing wisely, by not over-promising, is part of commitment too.",
        ],
        inPractice: [
          "Arriving on time for every roundtable session for the whole programme.",
          "Finishing a project even after the initial excitement has faded.",
          "Saying no to new commitments when you know you cannot keep them well.",
        ],
        insight: "Commitment is not proven by what you say at the start, but by what you do at the finish.",
        practice: "List three commitments you have made recently. Mark each as kept, partly kept or broken. For any you have not kept, write what got in the way and one step you will take to follow through this week.",
      }),
      lesson({
        hook: "Choices, growth, attitude and commitment are not four separate lessons. They work together, and in real life they show up in the same moment.",
        teaching: [
          "Consider a young person offered a demanding leadership role. Choices: will they accept, decline or negotiate? Growth: do they see the role as a chance to learn? Attitude: will they approach it with fear and complaint, or with optimism and gratitude? Commitment: if they accept, will they follow through when it becomes hard?",
          "In the roundtable, you will practise applying all four values to one real decision. Your peers will help you think it through, and your accountability partner will check in on your follow-through. This is how values move from understanding to practice: by being tested together in real situations and reviewed with others.",
        ],
        inPractice: [
          "Bringing a real decision you are facing to the roundtable and walking through it with the four values.",
          "Listening as peers share their decisions and offering a constructive perspective.",
          "Agreeing on a follow-up date with your accountability partner to review your action.",
        ],
        insight: "Values become leadership when they are applied together to real decisions.",
        practice: "Write the one area of your life where you most need to improve your choices, attitude, growth or commitment. Describe the practical action you will take and record it as your Module 1 commitment for the Level 1 capstone. Review it with your accountability partner within two weeks.",
      }),
    ],
    quiz: [
      q(
        "What is personal agency?",
        [
          "The belief that circumstances control your life",
          "The recognition that you have the power to choose how you respond and what you pursue",
          "Doing whatever others decide",
          "Avoiding all decisions",
        ],
        1,
        "Leaders accept their power to choose instead of handing it to circumstances or moods.",
      ),
      q(
        "Which statement reflects a growth mindset?",
        [
          "\"I'm not smart enough for this.\"",
          "\"Talent is fixed at birth.\"",
          "\"I can't do this yet; what do I need to learn?\"",
          "\"I avoid challenges so I don't fail.\"",
        ],
        2,
        "A growth mindset believes abilities can be developed through effort, learning and feedback.",
      ),
      q(
        "Which practices strengthen a constructive attitude?",
        [
          "Gratitude, optimism and choosing constructive responses",
          "Complaining, blaming and quitting",
          "Ignoring problems",
          "Waiting for others to change",
        ],
        0,
        "These practices help turn challenges into stepping stones.",
      ),
      q(
        "What is the clearest difference between wishful intentions and commitment?",
        [
          "Commitment means making more promises",
          "Intentions are stronger than actions",
          "There is no difference",
          "Commitment is shown by follow-through and action, especially when it is inconvenient",
        ],
        3,
        "Commitment is proven by what you do at the finish, not what you say at the start.",
      ),
      q(
        "How does the roundtable help values become leadership?",
        [
          "By applying the four values together to real decisions and reviewing follow-through with peers",
          "By memorising definitions",
          "By competing with other participants",
          "By avoiding real situations",
        ],
        0,
        "Values move into practice when they are tested together in real decisions and reviewed with others.",
      ),
    ],
    exam: [
      q(
        "Before accepting an invitation, a young leader asks, \"Does this align with my values, and will it matter in five years?\" What is she using?",
        ["Decision-making filters", "A fixed mindset", "Peer pressure", "Wishful thinking"],
        0,
        "Decision filters slow impulsive choices and make wise ones more likely.",
      ),
      q(
        "After failing a leadership assessment, David concludes he is \"not a leader\". Which value from YL 101 would most help him respond?",
        ["Commitment", "Growth, through a growth mindset", "Attitude of blame", "Avoidance"],
        1,
        "A growth mindset treats failure as information and a reason to keep learning.",
      ),
      q(
        "A team faces a sudden setback. The leader says, \"Let's see what we can learn and how we can adjust.\" Which value is most evident?",
        ["Indecision", "Commitment to blame", "A fixed mindset", "Constructive attitude"],
        3,
        "A constructive attitude asks what can be learned and done, and it spreads to the team.",
      ),
      q(
        "Which example best demonstrates commitment rather than merely expressing it?",
        [
          "Promising to help with a project and then not appearing",
          "Talking about how committed you are",
          "Consistently attending sessions and finishing tasks even when motivation fades",
          "Accepting every request without considering capacity",
        ],
        2,
        "Commitment is shown through consistent follow-through, not words.",
      ),
      q(
        "Why does YL 101 say leaders must grow first?",
        [
          "Because you cannot lead others further than you have grown yourself",
          "Because growth guarantees popularity",
          "Because growth replaces commitment",
          "Because leaders do not need feedback",
        ],
        0,
        "Personal growth is the foundation for helping others grow.",
      ),
    ],
  },

  "YL 102": {
    lessons: [
      lesson({
        hook: "Leadership happens through people. Your ability to lead will never be greater than your ability to build healthy relationships.",
        teaching: [
          "Healthy relationships are built on trust, mutual respect, active listening and shared accountability. Trust grows when people are consistently honest and reliable. Respect means valuing others' dignity, opinions and boundaries. Active listening means paying full attention to understand, not just to reply. Shared accountability means each person owns their part in the relationship.",
          "Relationships influence personal growth and leadership. Healthy relationships challenge you, support you and help you see blind spots. Unhealthy ones drain energy, encourage compromise and limit growth. Leaders invest intentionally in relationships, because teams and communities are built on them.",
        ],
        inPractice: [
          "Putting your phone away and giving full attention when someone is speaking.",
          "Apologising quickly and sincerely when you have hurt someone.",
          "Agreeing together on expectations in a team so that everyone is accountable.",
        ],
        insight: "People will not follow your vision until they trust your heart.",
        practice: "Choose one important relationship. Practise active listening in your next three conversations with that person: listen fully, summarise what you heard and ask one follow-up question. Write what changed.",
      }),
      lesson({
        hook: "Reputation is what people think you are. Character is what you are when no one is watching. Eventually, the second always reveals itself.",
        teaching: [
          "Character is the alignment of private conduct with public standards. A person of character behaves the same way in private as in public, keeps their word and tells the truth even when it costs them. Honesty and consistency are its foundations.",
          "Character earns trust and credibility, which are the currency of leadership. A talented leader without character may succeed for a while, but people eventually stop trusting them. A leader with strong character builds lasting credibility, and people follow them willingly because they know what to expect.",
        ],
        inPractice: [
          "Telling the truth about a mistake even when you could hide it.",
          "Speaking about absent people the same way you would if they were present.",
          "Keeping small promises, because consistency in small things builds trust in big ones.",
        ],
        insight: "Talent may open doors, but character keeps them open.",
        practice: "Write down one area where your private conduct does not fully match your public image. Choose one specific action to close that gap this week, and share it with your accountability partner.",
      }),
      lesson({
        hook: "Holding on to resentment is like carrying a heavy bag everywhere you go. It may feel justified, but it slows you down and wears you out.",
        teaching: [
          "Forgiveness means releasing resentment and the desire for revenge towards someone who has wronged you. It does not mean pretending the wrong did not happen, excusing harmful behaviour or always restoring trust immediately. It means choosing not to let bitterness control you.",
          "Forgiveness involves humility, recognising that we all need forgiveness at times, and often reconciliation, rebuilding relationships where possible. It breaks cycles of retaliation that damage families, teams and communities. Leaders who forgive create environments where people can admit mistakes and grow.",
        ],
        inPractice: [
          "Choosing not to retaliate when a peer speaks badly about you.",
          "Having an honest conversation to resolve a long-standing conflict.",
          "Forgiving yourself for past mistakes while learning from them.",
        ],
        insight: "Forgiveness frees two people, and one of them is you.",
        practice: "Identify one person you need to forgive, or one situation where you need to seek forgiveness. Write a letter (you do not have to send it) expressing what happened and your decision to release resentment. Consider one step towards reconciliation, if it is safe and appropriate.",
      }),
      lesson({
        hook: "Some leaders seek constant praise because they feel empty inside. Others dominate because they need to feel superior. Both are signs of an unhealthy sense of self-worth.",
        teaching: [
          "Healthy self-worth is recognising your inherent dignity and value as a human being, without arrogance or insecurity. Arrogance inflates self-worth by looking down on others. Insecurity deflates it by constantly seeking approval. Healthy self-worth is steady: it does not rise and fall with praise or criticism.",
          "Leading from wholeness rather than validation-seeking means making decisions based on values, not on the need to be liked. Leaders with healthy self-worth can admit mistakes, celebrate others' success and accept feedback, because their identity is not threatened. They relate to others with respect, neither looking down nor seeking constant approval.",
        ],
        inPractice: [
          "Accepting a compliment with a simple \"thank you\" rather than dismissing it or boasting.",
          "Making a fair but unpopular decision without needing everyone's approval.",
          "Celebrating a peer's success without feeling threatened.",
        ],
        insight: "Lead from who you are, not from your need for applause.",
        practice: "Write down three things that make your worth feel stronger or weaker (for example praise, social media likes or criticism). Then write three truths about your inherent dignity that do not depend on others' approval. Read them each morning this week.",
      }),
      lesson({
        hook: "Relationships, character, forgiveness and self-worth often meet in a single leadership moment, especially in conflict.",
        teaching: [
          "Imagine a team member publicly criticises your decision. Relationships: how will you protect trust and respect? Character: will you respond honestly and consistently with your values? Forgiveness: can you release resentment and move forward? Self-worth: will you respond from security rather than defensiveness or a need to win?",
          "In the roundtable, you will explore a real or realistic situation where these four values meet. Your peers will help you think through a response that strengthens relationships, displays character, practises forgiveness and comes from healthy self-worth. Your accountability partner will help you follow through.",
        ],
        inPractice: [
          "Role-playing a difficult conversation with a peer and receiving feedback.",
          "Sharing a personal story of forgiveness and what it taught you.",
          "Agreeing on one relational action to take before the next roundtable.",
        ],
        insight: "The way you handle conflict reveals the values you truly hold.",
        practice: "Describe a situation in which relationships, character, forgiveness or self-worth could influence a leadership decision, and write how you would respond. Record one concrete action commitment from this module for your Level 1 capstone and review it with your accountability partner.",
      }),
    ],
    quiz: [
      q(
        "Which elements form the foundation of healthy relationships in YL 102?",
        [
          "Popularity, status and wealth",
          "Trust, mutual respect, active listening and shared accountability",
          "Control, competition and secrecy",
          "Agreement on everything",
        ],
        1,
        "These four elements build relationships that support growth and leadership.",
      ),
      q(
        "How does YL 102 define character?",
        [
          "Your public reputation",
          "Your talent",
          "Your popularity",
          "The alignment of private conduct with public standards",
        ],
        3,
        "Character is who you are when no one is watching, shown through honesty and consistency.",
      ),
      q(
        "Which statement about forgiveness is accurate according to the module?",
        [
          "Forgiveness means releasing resentment without pretending the wrong did not happen",
          "Forgiveness means excusing harmful behaviour",
          "Forgiveness means always restoring full trust immediately",
          "Forgiveness is a sign of weakness",
        ],
        0,
        "Forgiveness releases bitterness; it does not deny the wrong or require instant trust.",
      ),
      q(
        "What does healthy self-worth look like?",
        [
          "Looking down on others",
          "Constantly seeking approval",
          "A steady recognition of inherent dignity without arrogance or insecurity",
          "Avoiding all feedback",
        ],
        2,
        "Healthy self-worth does not rise and fall with praise or criticism.",
      ),
      q(
        "In the integration lesson, why is conflict a revealing leadership moment?",
        [
          "It shows how relationships, character, forgiveness and self-worth work together in practice",
          "It proves who is right",
          "It allows leaders to avoid responsibility",
          "It is the only time values matter",
        ],
        0,
        "The way you handle conflict reveals the values you truly hold.",
      ),
    ],
    exam: [
      q(
        "A talented leader is admired publicly but known privately for broken promises. What is most at risk?",
        ["His talent", "His credibility and the trust of others", "His popularity in the short term", "His growth mindset"],
        1,
        "Character earns trust and credibility; inconsistency between private and public conduct erodes both.",
      ),
      q(
        "After being badly hurt by a teammate, Mary chooses not to retaliate and talks with her honestly to resolve the issue. Which value is she demonstrating?",
        ["Forgiveness and reconciliation", "Arrogance", "Insecurity", "Indifference"],
        0,
        "Mary releases resentment and works towards reconciliation, breaking the cycle of retaliation.",
      ),
      q(
        "A leader makes decisions mainly to be liked and changes them whenever anyone complains. What does this suggest?",
        [
          "Strong character",
          "Healthy self-worth",
          "Excellent listening",
          "Validation-seeking rooted in insecure self-worth",
        ],
        3,
        "Leading from wholeness means deciding by values rather than the need for approval.",
      ),
      q(
        "Which practice best demonstrates active listening?",
        [
          "Preparing your reply while the other person talks",
          "Checking your phone during the conversation",
          "Giving full attention, summarising what you heard and asking a follow-up question",
          "Interrupting to share your own experience",
        ],
        2,
        "Active listening aims to understand, not just to reply.",
      ),
      q(
        "Why can leaders with healthy self-worth accept feedback more easily?",
        [
          "Because their identity is not threatened by criticism",
          "Because they never make mistakes",
          "Because they ignore feedback",
          "Because they are always right",
        ],
        0,
        "Security in identity allows leaders to admit mistakes and learn without defensiveness.",
      ),
    ],
  },

  "YL 103": {
    lessons: [
      lesson({
        hook: "\"It's not my fault.\" \"They didn't tell me.\" \"The system is unfair.\" Some of these may be partly true, but leaders do not stop there.",
        teaching: [
          "Responsibility means owning your decisions, mistakes and obligations instead of blaming circumstances or others. It replaces excuses with ownership and accountability. A responsible person asks, \"What is my part, and what can I do about it?\"",
          "Responsibility shows itself through dependable follow-through. Responsible people do what they said they would do, admit mistakes and work to fix them. In leadership, responsibility builds trust, because people know the leader will own outcomes rather than shift blame.",
        ],
        inPractice: [
          "Saying, \"I made a mistake; here is how I'll fix it,\" instead of blaming a teammate.",
          "Completing your assigned tasks on time without reminders.",
          "Taking ownership of your own learning rather than blaming teachers or circumstances.",
        ],
        insight: "Leaders own the outcome before they explain the circumstances.",
        practice: "Think of a recent situation where you blamed someone or something else. Rewrite the story from a position of ownership: what was your part, and what could you have done differently? Take one responsible action related to it this week.",
      }),
      lesson({
        hook: "Fear is not the opposite of courage. Courage is acting rightly even while you are afraid.",
        teaching: [
          "Courage is acting rightly in the face of fear, peer pressure, risk or difficult conversations. Moral courage, standing up for what is right when it is unpopular, is especially important for leaders. It may mean confronting a difficult truth, defending someone who is treated unfairly or refusing to join wrongdoing.",
          "Courage does not mean recklessness or aggression. It is wise, respectful and grounded in values. Courage grows through practice: each small courageous act makes the next one easier. Leaders who show courage inspire others to do the same.",
        ],
        inPractice: [
          "Speaking up respectfully in a meeting when a decision seems unfair.",
          "Having a difficult but honest conversation with a friend about harmful behaviour.",
          "Refusing to take part in cheating or corruption even under pressure.",
        ],
        insight: "Courage is the value that protects all the other values.",
        practice: "Identify one difficult conversation or action you have been avoiding because of fear. Write what you fear, what is right and how you will act respectfully. Take that step before the next roundtable, if it is safe to do so.",
      }),
      lesson({
        hook: "Many people see problems and wait for someone else to solve them. Leaders see problems and ask, \"What can I do?\"",
        teaching: [
          "Initiative is spotting unmet needs early and stepping forward constructively to address them, without waiting for prompts or permission. It differs from waiting for direction, which depends on others to notice and act. Initiative is proactive; waiting is reactive.",
          "Constructive initiative is thoughtful. It respects others' roles, communicates with relevant people and focuses on solving the problem. Leaders who take initiative become known as problem-solvers, and they are trusted with greater responsibility over time.",
        ],
        inPractice: [
          "Noticing a gap in your team's preparation and offering to fill it.",
          "Starting a community initiative to address a local need you have observed.",
          "Proposing a solution, not just raising a complaint, when you see a problem at work or school.",
        ],
        insight: "Initiative turns noticing into doing.",
        practice: "Identify one unmet need in your family, school, workplace or community. Write a constructive initiative you could take to address it, including whom you would talk to first. Take the first step this week.",
      }),
      lesson({
        hook: "If everything is important, nothing is important. Leaders learn to tell the difference between what matters most and what is merely loud.",
        teaching: [
          "Priorities are the commitments you place first. Setting priorities means distinguishing vital long-term commitments, such as health, relationships, learning and purpose, from urgent noise: notifications, minor demands and distractions. Without clear priorities, urgent noise fills your days and important commitments are neglected.",
          "Aligning daily energy with core values means putting your best time and attention into what matters most. This requires saying no to some things, protecting time for priorities and reviewing regularly whether your schedule matches your values.",
        ],
        inPractice: [
          "Scheduling your most important task for the time of day when you have the most energy.",
          "Turning off notifications during focused work or study.",
          "Declining a social invitation in order to keep a commitment to your studies or family.",
        ],
        insight: "Put first things first, or the loud things will put themselves first.",
        practice: "List your five most important long-term commitments. Then review the last three days: how much time and energy went to each? Identify one piece of urgent noise to reduce and one priority to give more energy to.",
      }),
      lesson({
        hook: "Responsibility, courage, initiative and priorities are action values. They are most visible when someone has to step forward.",
        teaching: [
          "Imagine your group's project is failing and no one is acting. Responsibility: will you own your part? Courage: will you speak honestly about what is going wrong? Initiative: will you propose a solution without waiting to be asked? Priorities: will you focus energy on what matters most rather than on blame or distractions?",
          "In the roundtable, you will explore a realistic situation where all four values are needed. Peers will challenge and support your thinking, and you will commit to one concrete action. Your accountability partner will review your follow-through, because action values are proven in action.",
        ],
        inPractice: [
          "Bringing a real situation where you need to step forward and discussing it with peers.",
          "Practising how to raise a difficult issue with courage and respect.",
          "Setting a clear priority and a date for your initiative with your accountability partner.",
        ],
        insight: "Action values are not proven in discussion; they are proven when you step forward.",
        practice: "Describe a situation in which you could demonstrate responsibility, courage and initiative while keeping clear priorities. Write your plan and record it as your Module 3 commitment for the Level 1 capstone. Review it with your accountability partner.",
      }),
    ],
    quiz: [
      q(
        "What does responsibility mean in YL 103?",
        [
          "Blaming others for problems",
          "Owning your decisions, mistakes and obligations instead of making excuses",
          "Waiting for instructions",
          "Avoiding difficult tasks",
        ],
        1,
        "Responsibility replaces blame with ownership and follow-through.",
      ),
      q(
        "How does the module describe courage?",
        [
          "Acting rightly even in the face of fear, pressure or risk",
          "Never feeling afraid",
          "Being aggressive",
          "Taking reckless risks",
        ],
        0,
        "Courage is wise, respectful action grounded in values, even while afraid.",
      ),
      q(
        "How does initiative differ from waiting for direction?",
        [
          "Initiative waits for permission",
          "They are the same",
          "Waiting is more effective",
          "Initiative spots needs early and steps forward constructively without being prompted",
        ],
        3,
        "Initiative is proactive; waiting for direction is reactive.",
      ),
      q(
        "What does setting priorities involve?",
        [
          "Treating everything as equally important",
          "Responding to every notification immediately",
          "Distinguishing vital long-term commitments from urgent noise",
          "Avoiding all commitments",
        ],
        2,
        "Clear priorities keep urgent noise from crowding out what matters most.",
      ),
      q(
        "According to the integration lesson, where are action values proven?",
        ["In discussion", "When you step forward and act", "In written tests only", "By others' opinions"],
        1,
        "Action values are proven in action, reviewed with peers and accountability partners.",
      ),
    ],
    exam: [
      q(
        "When a project fails, James says, \"I didn't check the figures properly; I'll correct them and put a review step in place.\" Which value is he showing?",
        ["Courage only", "Initiative only", "Responsibility", "Priorities"],
        2,
        "James owns his mistake and follows through on fixing it.",
      ),
      q(
        "A youth leader respectfully raises concerns about an unfair decision in a meeting, although others stay silent. What is she demonstrating?",
        ["Recklessness", "Moral courage", "Validation-seeking", "Passivity"],
        1,
        "Speaking up for what is right when it is unpopular is moral courage.",
      ),
      q(
        "Which example best shows constructive initiative?",
        [
          "Complaining that no one is fixing a problem",
          "Waiting for a supervisor to notice",
          "Taking over others' roles without communication",
          "Noticing a community need, talking to the relevant people and proposing a practical solution",
        ],
        3,
        "Constructive initiative is proactive, respectful and focused on solving the problem.",
      ),
      q(
        "A student spends most evenings responding to messages and has no time for study or family. Which value needs attention?",
        ["Priorities", "Courage", "Forgiveness", "Self-worth"],
        0,
        "Urgent noise is crowding out vital long-term commitments.",
      ),
      q(
        "Why does responsibility build trust in leadership?",
        [
          "Because responsible leaders never make mistakes",
          "Because people know the leader will own outcomes rather than shift blame",
          "Because responsibility guarantees success",
          "Because it avoids difficult conversations",
        ],
        1,
        "Ownership and dependable follow-through give people confidence in a leader.",
      ),
    ],
  },

  "YL 104": {
    lessons: [
      lesson({
        hook: "The moment a leader believes they have nothing left to learn, their leadership begins to decline.",
        teaching: [
          "Teachability is the humility to keep learning: being curious, listening actively, receiving correction graciously and learning from every experience, success and failure alike. Teachable people ask questions, welcome feedback and are willing to change their minds when they encounter better ideas.",
          "Leaders need teachability because the world, people and challenges keep changing. A teachable leader grows continuously and creates a culture where others feel safe to give honest feedback. An unteachable leader becomes isolated, repeats mistakes and loses the trust of those who see what they refuse to see.",
        ],
        inPractice: [
          "Responding to correction with \"Thank you; tell me more,\" rather than defending yourself.",
          "Asking younger or less experienced people for their perspective.",
          "Reflecting after every major task on what went well and what you would do differently.",
        ],
        insight: "Stay teachable, and you will keep growing; stop learning, and you will start declining.",
        practice: "Ask three people who know you well for one piece of honest feedback about how you could grow as a leader. Receive it without defending yourself, write it down and choose one point to act on.",
      }),
      lesson({
        hook: "Motivation is like the weather: it changes every day. Self-discipline is like a well-built house: it keeps you steady whatever the weather.",
        teaching: [
          "Self-discipline is mastering your impulses, emotions, habits and schedule so that you honour your commitments even when motivation fades. It is the bridge between intention and action. Many people intend to exercise, study or save, but only self-discipline turns intention into consistent behaviour.",
          "Self-discipline is built through small, repeated choices: getting up on time, completing tasks before relaxing, managing anger and keeping to a schedule. It becomes easier with practice. Disciplined leaders are reliable, and their consistency earns the trust of others.",
        ],
        inPractice: [
          "Keeping a fixed time for study or work, regardless of mood.",
          "Pausing before reacting when you are angry.",
          "Limiting social media to specific times of day.",
        ],
        insight: "Self-discipline is choosing what you want most over what you want now.",
        practice: "Choose one habit that requires self-discipline. Set a specific rule for it (for example, \"I study from 7 to 8 pm, phone in another room\"). Keep the rule for fourteen days and track your consistency.",
      }),
      lesson({
        hook: "Every leader faces disappointment, failure and pressure. What separates them is not whether they fall, but how they rise.",
        teaching: [
          "Resilience is responding constructively to disappointment, failure and pressure without abandoning your core values. Resilient people bounce back and often bounce forward: they learn from adversity and come back stronger. They do not pretend difficulties do not hurt; they process the pain and continue.",
          "Resilience is supported by clear purpose, healthy relationships, a growth mindset and self-care. It is also protected by values: under pressure, there is temptation to cut corners, give up or lash out. Resilient leaders stay anchored to who they are, even in the storm.",
        ],
        inPractice: [
          "After losing an election, congratulating the winner and continuing to serve.",
          "After a business setback, reviewing lessons and trying a new approach.",
          "Talking to a mentor during a stressful season instead of withdrawing.",
        ],
        insight: "Resilience is not never falling; it is rising again with your values intact.",
        practice: "Write about a recent disappointment. Describe how you responded, what you learned and how you could respond even more constructively if it happened again. Identify one person who supports your resilience and thank them this week.",
      }),
      lesson({
        hook: "You are influencing someone right now, whether you intend to or not. The only question is what kind of influence you are having.",
        teaching: [
          "Influence is the capacity to affect others' thoughts, values and actions. In YouLead!, influence is leading by visible example rather than positional control. People are far more influenced by what you consistently do than by your title or instructions.",
          "Positive influence multiplies values in others. When you live with integrity, discipline and kindness, others see and often imitate you. Over time, your example shapes the culture of your team, family or community. This is the highest form of leadership: helping others become better people.",
        ],
        inPractice: [
          "Younger siblings or peers adopting your study habits because they see your consistency.",
          "A team becoming more punctual because its leader always arrives on time.",
          "Peers choosing honesty because they have seen you do the same under pressure.",
        ],
        insight: "Your example is your loudest leadership message.",
        practice: "List three people who look up to you. For each, write what they might be learning from your example right now. Choose one behaviour to model more intentionally this week.",
      }),
      lesson({
        hook: "Teachability, self-discipline, resilience and influence are sustaining values. They keep you growing long after the excitement of the first lesson has faded.",
        teaching: [
          "Imagine a personal challenge such as failing an important exam or receiving tough feedback at work. Teachability: will you learn from it? Self-discipline: will you build the habits needed to improve? Resilience: will you bounce back without abandoning your values? Influence: how will your response affect those watching you?",
          "In the roundtable, you will bring a real challenge and explore how these four values can shape your response. Peers will offer perspective and encouragement. You will commit to a specific response, knowing that others are learning from your example as you go.",
        ],
        inPractice: [
          "Sharing a current challenge openly with your roundtable.",
          "Receiving peer feedback with curiosity and humility.",
          "Setting a disciplined plan and agreeing a review date with your accountability partner.",
        ],
        insight: "How you respond to your hardest challenge may be the most powerful lesson others learn from you.",
        practice: "Identify one personal challenge that requires teachability, self-discipline or resilience. Write how you will respond and what influence your response could have on others. Record it as your Module 4 commitment and complete your Level 1 Personal Commitment Record with your accountability partner and facilitator.",
      }),
    ],
    quiz: [
      q(
        "What does teachability involve?",
        [
          "Defending yourself whenever you are corrected",
          "Believing you have nothing left to learn",
          "Curiosity, active listening, receiving correction graciously and learning from experience",
          "Listening only to people more senior than you",
        ],
        2,
        "Teachable leaders keep learning from every person and experience.",
      ),
      q(
        "What is the role of self-discipline?",
        [
          "To turn intentions into consistent actions even when motivation fades",
          "To follow moods",
          "To avoid all enjoyment",
          "To control other people",
        ],
        0,
        "Self-discipline bridges the gap between intention and action.",
      ),
      q(
        "Which statement best describes resilience in YL 104?",
        [
          "Never feeling disappointment",
          "Abandoning values when under pressure",
          "Pretending difficulties do not hurt",
          "Responding constructively to setbacks without abandoning core values",
        ],
        3,
        "Resilience means rising again with your values intact.",
      ),
      q(
        "How does YouLead! define influence?",
        [
          "Controlling others through position",
          "Leading by visible example and multiplying positive values in others",
          "Being popular on social media",
          "Giving instructions",
        ],
        1,
        "People are more influenced by consistent example than by title or instructions.",
      ),
      q(
        "Why are these four described as \"sustaining values\"?",
        [
          "They keep growth and positive leadership going over time",
          "They are only needed at the start",
          "They replace all other values",
          "They guarantee success",
        ],
        0,
        "Teachability, discipline, resilience and influence preserve growth and amplify leadership over time.",
      ),
    ],
    exam: [
      q(
        "A senior leader dismisses feedback from junior team members and keeps repeating the same mistakes. Which value is missing?",
        ["Teachability", "Influence", "Courage", "Initiative"],
        0,
        "Unteachable leaders become isolated and repeat mistakes.",
      ),
      q(
        "Ruth wants to improve her grades but studies only when she feels motivated. What does YL 104 recommend?",
        [
          "Wait for more motivation",
          "Reduce her goals",
          "Build self-discipline through a fixed study routine",
          "Study only before exams",
        ],
        2,
        "Self-discipline turns intention into consistent action regardless of mood.",
      ),
      q(
        "After losing a student election, Peter congratulates the winner and continues serving in the club. Which value does this show?",
        ["Indifference", "Validation-seeking", "Priorities", "Resilience"],
        3,
        "Peter responds constructively to disappointment while keeping his values.",
      ),
      q(
        "A team becomes more punctual after its new leader consistently arrives early. What does this illustrate?",
        ["Positional control", "Influence by visible example", "Manipulation", "Teachability"],
        1,
        "People follow what leaders consistently do.",
      ),
      q(
        "How can a leader's response to a personal challenge influence others?",
        [
          "It has no effect on others",
          "It only matters if the leader succeeds",
          "Others learn from how the leader responds, which may shape their own responses",
          "Leaders should hide challenges completely",
        ],
        2,
        "A leader's response to difficulty is a powerful example to those watching.",
      ),
    ],
  },
};
