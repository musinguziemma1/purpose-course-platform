import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** YouLead! · Level 1: Values Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_LEVEL_1: Record<string, AuthoredModule> = {
  "YL 101": {
    lessons: [
      lesson({
        inPractice: [
          "Pausing before replying to a provocative message and asking, \"Will I be proud of this tomorrow?\"",
          "Choosing which friends to spend most time with based on where they are heading, not just how much fun they are.",
          "Deciding how to spend your first hour each morning instead of letting your phone decide.",
        ],
        practice: "Write down your four decision filters, the questions you will ask before important choices. Use them for one significant decision this week, and bring the result to your roundtable.",
      }),
      lesson({
        inPractice: [
          "Replacing \"I can't do this\" with \"I can't do this yet; what do I need to learn?\"",
          "Reading for twenty minutes a day in an area connected to your goals.",
          "Asking a mentor after every major task, \"What could I do better next time?\"",
        ],
        practice: "Identify one area where you have a fixed mindset. Write the fixed statement you usually make, then rewrite it as a growth statement. Choose one learning action to take this week.",
      }),
      lesson({
        inPractice: [
          "Writing three things you are grateful for every evening, especially on difficult days.",
          "Responding to a sudden change of plan with \"How can we make this work?\" instead of complaining.",
          "Encouraging a discouraged teammate by pointing out progress they have made.",
        ],
        practice: "For seven days, keep a short attitude log. Each evening, write one situation where you chose a constructive attitude and one where you did not. Notice the pattern and share one insight with your accountability partner.",
      }),
      lesson({
        inPractice: [
          "Arriving on time for every roundtable session for the whole programme.",
          "Finishing a project even after the initial excitement has faded.",
          "Saying no to new commitments when you know you cannot keep them well.",
        ],
        practice: "List three commitments you have made recently. Mark each as kept, partly kept or broken. For any you have not kept, write what got in the way and one step you will take to follow through this week.",
      }),
      lesson({
        inPractice: [
          "Bringing a real decision you are facing to the roundtable and walking through it with the four values.",
          "Listening as peers share their decisions and offering a constructive perspective.",
          "Agreeing on a follow-up date with your accountability partner to review your action.",
        ],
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
        inPractice: [
          "Putting your phone away and giving full attention when someone is speaking.",
          "Apologising quickly and sincerely when you have hurt someone.",
          "Agreeing together on expectations in a team so that everyone is accountable.",
        ],
        practice: "Choose one important relationship. Practise active listening in your next three conversations with that person: listen fully, summarise what you heard and ask one follow-up question. Write what changed.",
      }),
      lesson({
        inPractice: [
          "Telling the truth about a mistake even when you could hide it.",
          "Speaking about absent people the same way you would if they were present.",
          "Keeping small promises, because consistency in small things builds trust in big ones.",
        ],
        practice: "Write down one area where your private conduct does not fully match your public image. Choose one specific action to close that gap this week, and share it with your accountability partner.",
      }),
      lesson({
        inPractice: [
          "Choosing not to retaliate when a peer speaks badly about you.",
          "Having an honest conversation to resolve a long-standing conflict.",
          "Forgiving yourself for past mistakes while learning from them.",
        ],
        practice: "Identify one person you need to forgive, or one situation where you need to seek forgiveness. Write a letter (you do not have to send it) expressing what happened and your decision to release resentment. Consider one step towards reconciliation, if it is safe and appropriate.",
      }),
      lesson({
        inPractice: [
          "Accepting a compliment with a simple \"thank you\" rather than dismissing it or boasting.",
          "Making a fair but unpopular decision without needing everyone's approval.",
          "Celebrating a peer's success without feeling threatened.",
        ],
        practice: "Write down three things that make your worth feel stronger or weaker (for example praise, social media likes or criticism). Then write three truths about your inherent dignity that do not depend on others' approval. Read them each morning this week.",
      }),
      lesson({
        inPractice: [
          "Role-playing a difficult conversation with a peer and receiving feedback.",
          "Sharing a personal story of forgiveness and what it taught you.",
          "Agreeing on one relational action to take before the next roundtable.",
        ],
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
        inPractice: [
          "Saying, \"I made a mistake; here is how I'll fix it,\" instead of blaming a teammate.",
          "Completing your assigned tasks on time without reminders.",
          "Taking ownership of your own learning rather than blaming teachers or circumstances.",
        ],
        practice: "Think of a recent situation where you blamed someone or something else. Rewrite the story from a position of ownership: what was your part, and what could you have done differently? Take one responsible action related to it this week.",
      }),
      lesson({
        inPractice: [
          "Speaking up respectfully in a meeting when a decision seems unfair.",
          "Having a difficult but honest conversation with a friend about harmful behaviour.",
          "Refusing to take part in cheating or corruption even under pressure.",
        ],
        practice: "Identify one difficult conversation or action you have been avoiding because of fear. Write what you fear, what is right and how you will act respectfully. Take that step before the next roundtable, if it is safe to do so.",
      }),
      lesson({
        inPractice: [
          "Noticing a gap in your team's preparation and offering to fill it.",
          "Starting a community initiative to address a local need you have observed.",
          "Proposing a solution, not just raising a complaint, when you see a problem at work or school.",
        ],
        practice: "Identify one unmet need in your family, school, workplace or community. Write a constructive initiative you could take to address it, including whom you would talk to first. Take the first step this week.",
      }),
      lesson({
        inPractice: [
          "Scheduling your most important task for the time of day when you have the most energy.",
          "Turning off notifications during focused work or study.",
          "Declining a social invitation in order to keep a commitment to your studies or family.",
        ],
        practice: "List your five most important long-term commitments. Then review the last three days: how much time and energy went to each? Identify one piece of urgent noise to reduce and one priority to give more energy to.",
      }),
      lesson({
        inPractice: [
          "Bringing a real situation where you need to step forward and discussing it with peers.",
          "Practising how to raise a difficult issue with courage and respect.",
          "Setting a clear priority and a date for your initiative with your accountability partner.",
        ],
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
        inPractice: [
          "Responding to correction with \"Thank you; tell me more,\" rather than defending yourself.",
          "Asking younger or less experienced people for their perspective.",
          "Reflecting after every major task on what went well and what you would do differently.",
        ],
        practice: "Ask three people who know you well for one piece of honest feedback about how you could grow as a leader. Receive it without defending yourself, write it down and choose one point to act on.",
      }),
      lesson({
        inPractice: [
          "Keeping a fixed time for study or work, regardless of mood.",
          "Pausing before reacting when you are angry.",
          "Limiting social media to specific times of day.",
        ],
        practice: "Choose one habit that requires self-discipline. Set a specific rule for it (for example, \"I study from 7 to 8 pm, phone in another room\"). Keep the rule for fourteen days and track your consistency.",
      }),
      lesson({
        inPractice: [
          "After losing an election, congratulating the winner and continuing to serve.",
          "After a business setback, reviewing lessons and trying a new approach.",
          "Talking to a mentor during a stressful season instead of withdrawing.",
        ],
        practice: "Write about a recent disappointment. Describe how you responded, what you learned and how you could respond even more constructively if it happened again. Identify one person who supports your resilience and thank them this week.",
      }),
      lesson({
        inPractice: [
          "Younger siblings or peers adopting your study habits because they see your consistency.",
          "A team becoming more punctual because its leader always arrives on time.",
          "Peers choosing honesty because they have seen you do the same under pressure.",
        ],
        practice: "List three people who look up to you. For each, write what they might be learning from your example right now. Choose one behaviour to model more intentionally this week.",
      }),
      lesson({
        inPractice: [
          "Sharing a current challenge openly with your roundtable.",
          "Receiving peer feedback with curiosity and humility.",
          "Setting a disciplined plan and agreeing a review date with your accountability partner.",
        ],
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
