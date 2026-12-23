import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** YouLead! · Level 3: Leadership Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_LEVEL_3: Record<string, AuthoredModule> = {
  "YL 301": {
    lessons: [
      lesson({
        hook: "If leadership were only about position, every person with a title would be a leader and every person without one would not. Experience tells us otherwise.",
        teaching: [
          "Leadership is influence: the capacity to affect the attitudes, choices and outcomes of others. It works through relationship and example rather than coercion. A person with a title who relies on fear has power, but limited real influence. A person without a title whom others trust and follow is already leading.",
          "Seeing leadership as influence makes it available to everyone and places responsibility on everyone. Every interaction is an opportunity to influence for good or for harm. The question is not whether you will influence others, but what kind of influence you will have.",
        ],
        inPractice: [
          "A peer whose calm response in a crisis steadies the whole group.",
          "A manager whose team works hard because they trust her, not because they fear her.",
          "A young person who influences friends towards honesty by consistently choosing it.",
        ],
        insight: "Leadership is influence earned through relationship and example, not control imposed by position.",
        practice: "Think of the person who has influenced you most positively. Write how they influenced you: through relationship, example or position. Then write one way you could exercise similar influence this week.",
      }),
      lesson({
        hook: "A building is only as strong as its foundation. Leadership is the same: without solid values underneath, it eventually cracks under pressure.",
        teaching: [
          "The foundation of leadership is non-negotiable values, particularly integrity, fairness, accountability and respect. These values guide every decision, especially difficult ones. When pressure comes to cut corners, favour friends or hide mistakes, values provide the answer before the pressure arrives.",
          "Values-based leadership builds trust because people know what to expect. Leaders without a values foundation may make popular or convenient decisions, but their inconsistency erodes credibility. Responsible leadership anchors every decision in values, even when it is costly.",
        ],
        inPractice: [
          "Applying the same rules to friends and strangers alike.",
          "Reporting honestly on a project's progress, including problems.",
          "Treating every team member with respect regardless of their status.",
        ],
        insight: "Values are the foundation that holds leadership steady when pressure shakes it.",
        practice: "Write your four non-negotiable leadership values. For each, describe a decision where it might be tested and how you would act. Share one with your roundtable for feedback.",
      }),
      lesson({
        hook: "In many places, leaders are served: they sit at the front, receive privileges and expect others to meet their needs. Servant leadership turns that picture upside down.",
        teaching: [
          "Servanthood is the heart of leadership. It means putting the wellbeing and empowerment of those you serve ahead of your personal status, comfort or privilege. Servant leaders ask, \"How can I help my team succeed?\" rather than \"How can my team serve me?\"",
          "Servant leadership differs from privilege-based leadership in its motive and its fruit. Privilege-based leaders seek benefits for themselves; servant leaders seek growth for others. Servant leadership is not weakness. It requires strength, humility and courage to lead by lifting others.",
        ],
        inPractice: [
          "A team leader who stays late to help a struggling member rather than leaving early.",
          "A youth leader who shares credit and opportunities with the team.",
          "A community leader who uses resources for the community's needs, not personal comfort.",
        ],
        insight: "The greatest leaders are those who serve the most.",
        practice: "Identify one way your current leadership, in family, school, work or community, leans towards privilege. Write a specific act of servant leadership you will practise instead this week.",
      }),
      lesson({
        hook: "Why do you want to lead? The honest answer to that question will shape the kind of leader you become.",
        teaching: [
          "The motives of leadership are the reasons behind wanting to lead. Some motives are healthy: a desire to serve, solve problems and help others grow. Others are unhealthy: a desire for power, recognition, wealth or control. Motives often mix, and they need regular examination.",
          "Aligning private character with public service ensures that credibility endures. Leaders whose private motives contradict their public image eventually lose trust when the truth emerges. Examining motives honestly, and inviting others to hold you accountable, keeps leadership healthy.",
        ],
        inPractice: [
          "Asking yourself before taking a role, \"Am I seeking to serve or to be seen?\"",
          "Inviting a mentor to challenge your motives regularly.",
          "Choosing to serve faithfully in a role with no recognition.",
        ],
        insight: "Pure motives produce lasting credibility.",
        practice: "Complete a servant-leader motive and integrity audit: list your reasons for wanting to lead, mark each as healthy or unhealthy and write one step to purify your motives. Share it with your accountability partner. This forms your module output.",
      }),
      lesson({
        hook: "The definition, foundation, heart and motives of leadership meet in one decisive moment: when personal interest and service to others pull in different directions.",
        teaching: [
          "Imagine you are offered a personal benefit that would disadvantage your team. Definition: what kind of influence will this decision have? Foundation: which values apply? Heart: whose wellbeing comes first? Motives: why do you want the benefit? Answering these questions together reveals the leader you are becoming.",
          "In the roundtable, you will explore a realistic dilemma where personal interest competes with service. Peers will challenge your reasoning and help you apply all four elements. You will leave with a clearer understanding of the values that should guide such decisions.",
        ],
        inPractice: [
          "Discussing a real or realistic dilemma involving personal interest and service.",
          "Identifying which of the four elements is hardest for you in practice.",
          "Agreeing a personal leadership principle with your accountability partner.",
        ],
        insight: "Your choices in moments of conflict between self and service reveal your true leadership.",
        practice: "Describe a situation in which a leader must choose between personal interest and serving others. Explain the values that should guide the decision and how you would act. Review your answer with your accountability partner.",
      }),
    ],
    quiz: [
      q(
        "How does YL 301 define leadership?",
        [
          "Holding a formal position",
          "Controlling others through fear",
          "Influence that affects attitudes, choices and outcomes through relationship and example",
          "Being the most popular person",
        ],
        2,
        "Leadership is influence, not position or coercion.",
      ),
      q(
        "Which values form the foundation of leadership in this module?",
        [
          "Integrity, fairness, accountability and respect",
          "Power, wealth, fame and control",
          "Speed, competition, popularity and charm",
          "Luck, talent, timing and connections",
        ],
        0,
        "These non-negotiable values guide every decision, especially difficult ones.",
      ),
      q(
        "What is servant leadership?",
        [
          "Leadership that seeks personal privileges",
          "Leadership that avoids responsibility",
          "Leadership that is weak",
          "Putting the wellbeing and empowerment of others ahead of personal status or comfort",
        ],
        3,
        "Servant leaders ask how they can help their team succeed.",
      ),
      q(
        "Why should leaders examine their motives?",
        [
          "Because motives do not matter",
          "Because private motives that contradict public service eventually erode credibility",
          "Because motives guarantee success",
          "To impress others",
        ],
        1,
        "Pure motives produce lasting credibility; mixed motives need honest examination.",
      ),
      q(
        "What does the integration lesson focus on?",
        [
          "Decisions where personal interest competes with service to others",
          "Winning elections",
          "Avoiding all difficult decisions",
          "Gaining more followers",
        ],
        0,
        "These moments reveal true leadership by testing all four elements together.",
      ),
    ],
    exam: [
      q(
        "A manager with a senior title is obeyed out of fear, while a junior colleague is widely trusted and followed. What does YL 301 conclude?",
        [
          "Only the manager is a leader",
          "The junior colleague exercises genuine influence and is leading",
          "Neither is a leader",
          "Fear is the best form of influence",
        ],
        1,
        "Leadership is influence earned through relationship and example, not position alone.",
      ),
      q(
        "A youth leader applies stricter rules to strangers than to her friends. Which foundational value is she violating?",
        ["Fairness", "Passion", "Vision", "Teamwork"],
        0,
        "Fairness means applying the same standards to everyone.",
      ),
      q(
        "Which action best demonstrates servant leadership?",
        [
          "Taking the best seat and privileges for yourself",
          "Sharing credit only when it benefits you",
          "Delegating unpleasant tasks while keeping the visible ones",
          "Staying late to help a struggling team member succeed",
        ],
        3,
        "Servant leaders put others' wellbeing ahead of personal comfort.",
      ),
      q(
        "A candidate wants to lead mainly for recognition and access to resources. What does the module suggest?",
        [
          "These are ideal motives",
          "Motives do not affect leadership",
          "Unhealthy motives need examination and purification so that credibility can endure",
          "Recognition is the only valid motive",
        ],
        2,
        "Aligning private motives with public service keeps leadership credible.",
      ),
      q(
        "Offered a personal benefit that would disadvantage her team, which response best reflects YL 301?",
        [
          "Accept it quietly",
          "Accept it and hide it",
          "Accept it and compensate later",
          "Decline it or address it transparently, guided by integrity, fairness and servanthood",
        ],
        3,
        "When self-interest and service conflict, values and servanthood should guide the decision.",
      ),
    ],
  },

  "YL 302": {
    lessons: [
      lesson({
        hook: "When things go wrong, weak leaders look for someone to blame. Strong leaders look in the mirror first.",
        teaching: [
          "Accountability in leadership means owning results without excuses, welcoming transparency, reporting progress honestly and learning openly from mistakes. Accountable leaders do not hide problems; they surface them early so that they can be solved.",
          "Accountability is necessary because it builds trust and improves performance. When leaders are accountable, teams feel safe to admit their own mistakes and learn. When leaders shift blame, teams become fearful, hide problems and stop learning.",
        ],
        inPractice: [
          "Reporting to your team on progress, including what has not worked.",
          "Saying, \"That decision was mine, and here is what I've learned,\" after a failure.",
          "Inviting a supervisor or peer to review your work openly.",
        ],
        insight: "Accountable leaders build accountable teams.",
        practice: "Identify one area of responsibility where you have not been fully transparent or accountable. Write how you will report progress honestly and own the outcome from now on.",
      }),
      lesson({
        hook: "One person can do remarkable things. A united team can do things no individual could ever achieve.",
        teaching: [
          "Teamwork in leadership means moving from solo heroism, trying to do everything yourself, to collaborative synergy, where the team achieves more together than individuals could separately. It is built on trust, shared goals and collective responsibility.",
          "Leaders build teamwork by clarifying shared goals, recognising each person's contribution, encouraging open communication and sharing both credit and responsibility. Teams that trust one another can tackle challenges that would overwhelm any single leader.",
        ],
        inPractice: [
          "Agreeing team goals together rather than imposing them.",
          "Assigning roles according to team members' strengths.",
          "Celebrating team successes collectively.",
        ],
        insight: "Teamwork multiplies what leadership alone can only add.",
        practice: "Reflect on a team you belong to. Write whether it operates more by solo heroism or collaborative synergy. Identify one action you can take to build trust or shared responsibility in that team.",
      }),
      lesson({
        hook: "Passion is contagious. When a leader genuinely believes in what they are doing, others begin to believe too.",
        teaching: [
          "Passion in leadership is genuine enthusiasm and conviction about a cause, vision or mission. It fuels resilience, because passionate leaders keep going when things are hard, and it sparks commitment in teammates, who are inspired by the leader's belief.",
          "Passion is different from hype. Hype is loud but shallow and fades quickly. Genuine passion is rooted in purpose and values and is sustained over time. Leaders cultivate passion by staying connected to why their work matters and to the people it serves.",
        ],
        inPractice: [
          "A leader who regularly reminds the team of the people their project will help.",
          "A youth leader whose enthusiasm keeps volunteers coming back.",
          "A leader who persists through setbacks because of deep conviction.",
        ],
        insight: "Genuine passion turns commitment from duty into devotion.",
        practice: "Write about the cause or mission you feel most passionate about. Explain why it matters to you and how you could share that passion with others in a genuine, not hyped, way.",
      }),
      lesson({
        hook: "Every leader eventually faces a moment when doing the right thing is uncomfortable, unpopular or risky. That is when courage matters most.",
        teaching: [
          "Courage in leadership means facing uncomfortable truths, resisting peer or corrupt pressure and taking decisive action despite uncertainty. It might mean confronting poor performance, refusing to take part in corruption or making a difficult decision without complete information.",
          "Courageous leaders do not act recklessly. They gather wisdom, consider consequences and then act on their values. Courage protects the team, the mission and the leader's integrity. Without it, other leadership qualities eventually give way under pressure.",
        ],
        inPractice: [
          "Addressing a team member's harmful behaviour honestly and respectfully.",
          "Refusing to falsify a report even when instructed.",
          "Making a timely decision when waiting would harm the team.",
        ],
        insight: "Courage is what allows every other leadership value to survive pressure.",
        practice: "Identify one difficult decision or conversation in your leadership that requires courage. Write the truth you must face, the pressure you must resist and the action you will take.",
      }),
      lesson({
        hook: "Accountability, teamwork, passion and courage often have to show up at the same time, especially when a team is under pressure.",
        teaching: [
          "Imagine your team's project is behind schedule and a teammate is cutting corners. Accountability: will you own the situation honestly? Teamwork: will you rally the team around shared goals? Passion: will you remind everyone why the project matters? Courage: will you address the corner-cutting directly?",
          "In the roundtable, you will develop a team accountability and courage action plan for a real or realistic situation. Peers will challenge and refine your plan. Your accountability partner will review your follow-through over the coming weeks.",
        ],
        inPractice: [
          "Presenting a team challenge to your roundtable and receiving feedback.",
          "Practising a courageous conversation through role-play.",
          "Agreeing review dates for your action plan with your accountability partner.",
        ],
        insight: "Under pressure, these four qualities together keep a team honest, united and moving forward.",
        practice: "Describe a situation requiring accountability, teamwork, passion and courage, and explain how you would demonstrate each. Write this as your Team Accountability & Courage Action Plan for the module output.",
      }),
    ],
    quiz: [
      q(
        "What does accountability in leadership involve?",
        [
          "Owning results, welcoming transparency, reporting progress and learning openly from mistakes",
          "Blaming others when things go wrong",
          "Hiding problems",
          "Avoiding responsibility",
        ],
        0,
        "Accountable leaders build trust and accountable teams.",
      ),
      q(
        "What is collaborative synergy?",
        [
          "One person doing everything",
          "Competing within the team",
          "A team achieving more together than individuals could separately",
          "Avoiding teamwork",
        ],
        2,
        "Synergy is built on trust, shared goals and collective responsibility.",
      ),
      q(
        "How does genuine passion differ from hype?",
        [
          "They are the same",
          "Hype lasts longer",
          "Passion is always loud",
          "Passion is rooted in purpose and values and is sustained; hype is loud but shallow",
        ],
        3,
        "Genuine passion fuels resilience and sparks lasting commitment.",
      ),
      q(
        "Which is an example of courage in leadership?",
        [
          "Avoiding difficult conversations",
          "Refusing to falsify a report even when instructed",
          "Following corrupt pressure",
          "Waiting indefinitely to decide",
        ],
        1,
        "Courage means resisting pressure and acting on values despite discomfort.",
      ),
      q(
        "What output does YL 302 ask participants to produce?",
        [
          "A Team Accountability & Courage Action Plan",
          "A personal purpose statement",
          "A business plan",
          "A list of followers",
        ],
        0,
        "The plan applies all four qualities to a real or realistic team situation.",
      ),
    ],
    exam: [
      q(
        "After a failed event, a leader tells the team, \"The planning was my responsibility; here is what I've learned and how we'll improve.\" What is he demonstrating?",
        ["Solo heroism", "Hype", "Accountability", "Blame-shifting"],
        2,
        "Owning results and learning openly is accountability.",
      ),
      q(
        "A youth leader insists on doing every task herself and the team feels unused. What should she move towards?",
        ["Collaborative synergy", "More solo heroism", "Less communication", "Reduced trust"],
        0,
        "Teamwork moves from solo heroism to shared goals and responsibility.",
      ),
      q(
        "A leader's enthusiasm keeps volunteers committed through a difficult year. Which quality is most evident?",
        ["Accountability", "Courage", "Teamwork", "Genuine passion"],
        3,
        "Passion fuels resilience and sparks commitment in others.",
      ),
      q(
        "A team member is falsifying attendance records. Which response shows courageous leadership?",
        [
          "Ignoring it to avoid conflict",
          "Addressing it honestly and respectfully, and correcting the records",
          "Joining in to keep peace",
          "Waiting for someone else to notice",
        ],
        1,
        "Courage means facing uncomfortable truths and acting on values.",
      ),
      q(
        "Why does the module say courage protects all other leadership qualities?",
        [
          "Because without courage, values and qualities give way under pressure",
          "Because courage replaces accountability",
          "Because courage guarantees success",
          "Because courageous leaders never fail",
        ],
        0,
        "Courage allows every other value to survive when pressure comes.",
      ),
    ],
  },

  "YL 303": {
    lessons: [
      lesson({
        hook: "Many team problems are not caused by bad people or bad plans, but by unclear or disrespectful communication.",
        teaching: [
          "Communication in leadership starts with listening deeply before speaking. Leaders who listen understand their team's concerns, ideas and needs. Then they share vision, expectations and feedback with clarity, respect and empathy, so that people know where the team is going, what is expected and how they are doing.",
          "Effective communication prevents confusion, builds trust and resolves conflict. Poor communication, through vague instructions, harsh feedback or silence, creates misunderstanding and frustration. Leaders who communicate well create teams that are aligned and motivated.",
        ],
        inPractice: [
          "Holding a team meeting to listen to concerns before announcing a decision.",
          "Giving feedback that is specific, respectful and focused on improvement.",
          "Communicating expectations clearly in writing after a meeting.",
        ],
        insight: "Listen deeply, then speak clearly: this is how leaders align a team.",
        practice: "Choose one upcoming leadership conversation. Plan it in three parts: what you will listen for, what you need to communicate clearly and how you will show respect and empathy. Afterwards, write what went well.",
      }),
      lesson({
        hook: "No leader is good at everything. Great leaders know their strengths, admit their blind spots and build teams where everyone can shine.",
        teaching: [
          "Strengths in leadership means knowing your sweet spot, the areas where you contribute best, and admitting your blind spots, the areas where you are weak or unaware. Self-awareness about both allows you to lead effectively and seek help where you need it.",
          "Leaders also identify and empower teammates' strengths. When people work in their areas of strength, they are more engaged, productive and confident. Leaders who try to do everything themselves, or who ignore others' strengths, limit the team's potential.",
        ],
        inPractice: [
          "Asking a detail-oriented teammate to manage the budget while you focus on vision.",
          "Admitting, \"I'm not strong in planning; can you help?\"",
          "Running a team strengths exercise to understand everyone's abilities.",
        ],
        insight: "Lead from your strengths and empower others to lead from theirs.",
        practice: "Write your top three leadership strengths and two blind spots. Then identify one teammate's strength you could better empower. Take one step to empower them this week.",
      }),
      lesson({
        hook: "A leader who says, \"Do as I say, not as I do,\" has already lost the team's respect.",
        teaching: [
          "Example in leadership means being the first to model the behaviour you expect: punctuality, integrity, humility and hard work. It closes the gap between words and deeds. People watch what leaders do far more closely than they listen to what leaders say.",
          "Leading by example is more influential than giving instructions because it demonstrates credibility and shows what is possible. When leaders model values consistently, teams adopt them naturally. When leaders contradict their own instructions, teams lose trust and standards decline.",
        ],
        inPractice: [
          "Arriving first to team meetings and starting on time.",
          "Admitting your own mistakes before asking others to admit theirs.",
          "Working alongside the team during demanding tasks.",
        ],
        insight: "Your example speaks louder than your instructions.",
        practice: "Write a personal example pledge: three behaviours you will model consistently for your team. Share it with your team or accountability partner and invite them to hold you to it.",
      }),
      lesson({
        hook: "Teams rarely fail because they do too little. More often, they fail because they do too many things that do not matter.",
        teaching: [
          "Priorities in leadership means protecting the team's focus from busywork and mission drift. Busywork is activity that feels productive but does not advance the mission. Mission drift is the slow movement away from the team's core purpose. Leaders concentrate energy on the vital few actions that drive real results.",
          "Establishing priorities requires clarity about the mission, regular review of activities and the courage to say no to distractions. Maintaining them requires communication, so that the team knows what matters most, and discipline, so that urgent noise does not take over.",
        ],
        inPractice: [
          "Starting each week by agreeing the team's three most important actions.",
          "Cancelling meetings or tasks that do not advance the mission.",
          "Reviewing monthly whether the team's activities still align with its purpose.",
        ],
        insight: "Focus on the vital few, and the team's energy will produce real results.",
        practice: "List all your team's current activities. Mark each as vital, helpful or busywork. Propose one change that would focus the team's energy on the vital few actions.",
      }),
      lesson({
        hook: "When a team faces a challenging assignment, communication, strengths, example and priorities must work together.",
        teaching: [
          "Imagine your team has a demanding project with a tight deadline. Communication: have you listened and clarified expectations? Strengths: is each person working in their area of strength? Example: are you modelling the effort and attitude you expect? Priorities: is the team focused on the vital few actions?",
          "In the roundtable, you will apply these four qualities to a challenging assignment, real or realistic. Peers will help you identify gaps and refine your approach. You will create a team alignment plan and a personal example pledge, reviewed by your accountability partner.",
        ],
        inPractice: [
          "Mapping team members' strengths to the assignment's tasks.",
          "Drafting a clear communication plan for the assignment.",
          "Committing to a personal example pledge for the duration of the project.",
        ],
        insight: "Aligned communication, strengths, example and priorities turn challenges into achievements.",
        practice: "Explain how communication, strengths, example and priorities can help a leader guide a team through a challenging assignment. Write this as your Team Alignment & Personal Example Pledge for the module output.",
      }),
    ],
    quiz: [
      q(
        "Where does effective leadership communication begin, according to YL 303?",
        ["Speaking first", "Listening deeply before speaking", "Giving orders", "Avoiding conversations"],
        1,
        "Leaders listen first, then share vision, expectations and feedback with clarity and respect.",
      ),
      q(
        "What does knowing your \"sweet spot\" and \"blind spots\" mean?",
        [
          "Knowing where you contribute best and where you are weak or unaware",
          "Knowing your favourite activities",
          "Knowing others' weaknesses",
          "Avoiding self-reflection",
        ],
        0,
        "Self-awareness about strengths and weaknesses allows effective leadership and help-seeking.",
      ),
      q(
        "Why is leading by example more influential than giving instructions?",
        [
          "Because instructions are always wrong",
          "Because examples are easier",
          "Because it demonstrates credibility and shows what is possible",
          "Because teams ignore all leaders",
        ],
        2,
        "People watch what leaders do more closely than they listen to what leaders say.",
      ),
      q(
        "What is mission drift?",
        [
          "Rapid progress towards the mission",
          "A team celebration",
          "A clear priority",
          "The slow movement away from a team's core purpose",
        ],
        3,
        "Leaders protect focus from busywork and mission drift.",
      ),
      q(
        "What output does YL 303 ask participants to produce?",
        [
          "A Team Alignment & Personal Example Pledge",
          "A financial report",
          "A personal legacy statement",
          "A list of complaints",
        ],
        0,
        "The output applies communication, strengths, example and priorities to a challenging assignment.",
      ),
    ],
    exam: [
      q(
        "A leader announces a major change without consulting the team, and confusion follows. What would YL 303 recommend?",
        [
          "Announcing changes even faster",
          "Listening to the team first and communicating expectations clearly and respectfully",
          "Avoiding all communication",
          "Blaming the team",
        ],
        1,
        "Listening before speaking and communicating clearly prevents confusion.",
      ),
      q(
        "A visionary leader struggles with planning and asks a detail-oriented teammate to manage the timeline. What is she doing?",
        [
          "Avoiding responsibility",
          "Showing weakness",
          "Using her strengths and empowering a teammate's strength",
          "Creating mission drift",
        ],
        2,
        "Leaders admit blind spots and empower teammates to shine in their strengths.",
      ),
      q(
        "A leader demands punctuality but often arrives late. What is the likely effect on the team?",
        [
          "The team becomes more punctual",
          "No effect",
          "Increased trust",
          "Loss of credibility and declining standards",
        ],
        3,
        "When leaders contradict their own instructions, teams lose trust.",
      ),
      q(
        "A team spends most of its time on reports nobody reads and makes little progress on its main goal. What is the issue?",
        ["Busywork and weak priorities", "Too much accountability", "Excessive courage", "Strong teamwork"],
        0,
        "Leaders concentrate energy on the vital few actions that drive real results.",
      ),
      q(
        "Which approach best guides a team through a challenging assignment?",
        [
          "Doing everything yourself",
          "Giving vague instructions and hoping for the best",
          "Listening and communicating clearly, assigning by strengths, modelling effort and focusing on vital priorities",
          "Changing priorities every day",
        ],
        2,
        "Communication, strengths, example and priorities work together under pressure.",
      ),
    ],
  },

  "YL 304": {
    lessons: [
      lesson({
        hook: "Every great movement began with someone who could see a better future before anyone else could.",
        teaching: [
          "Vision in leadership is the ability to see beyond present limitations and paint a clear, inspiring picture of a better future that unites others. Vision gives direction: it tells people where they are going and why it matters.",
          "Without vision, teams drift, argue over details or lose motivation. With a shared vision, people align their efforts, persevere through difficulty and make sacrifices willingly. Leaders communicate vision repeatedly and connect daily work to the bigger picture.",
        ],
        inPractice: [
          "A youth leader describing a community where every young person has access to mentorship.",
          "A team leader reminding the team how their project will change lives.",
          "Painting a picture of what success will look like in one year.",
        ],
        insight: "Vision unites people around a future worth working for.",
        practice: "Write a vision for a team, organisation or community you care about. Make it clear, inspiring and specific. Share it with two people and ask whether it inspires them.",
      }),
      lesson({
        hook: "No one becomes a great leader by reading about leadership. Mastery is built through practice: daily, deliberate and reflective.",
        teaching: [
          "Practice in leadership means developing mastery through daily preparation, reflection, mentorship and learning from small assignments. Preparation means thinking ahead before meetings, decisions and conversations. Reflection means reviewing what went well and what could improve. Mentorship accelerates learning through others' experience.",
          "Small assignments are training grounds. Leading a small project, a meeting or a study group builds skills that prepare you for larger responsibilities. Leaders who practise consistently grow steadily; those who wait for big opportunities often find themselves unprepared when they arrive.",
        ],
        inPractice: [
          "Preparing an agenda before every meeting you lead.",
          "Spending ten minutes after each leadership task reflecting on lessons learned.",
          "Meeting a mentor monthly to discuss leadership challenges.",
        ],
        insight: "Leadership is a skill mastered through practice, not a title received in one day.",
        practice: "Design a personal leadership practice routine with one daily preparation habit, one weekly reflection habit and one monthly mentorship habit. Begin it this week.",
      }),
      lesson({
        hook: "At the end of your leadership, the most important question will not be \"How high did I rise?\" but \"Whose life is better because I led?\"",
        teaching: [
          "Making a difference is the goal of leadership. Success is measured by lives uplifted, problems solved and communities strengthened, not by personal status, titles or wealth. Leaders who focus on making a difference keep their attention on the people they serve.",
          "This perspective changes how leaders make decisions. They ask, \"Will this help people?\" rather than \"Will this help me?\" They measure progress by real outcomes, such as people trained, problems solved and communities improved, and they celebrate those outcomes more than personal recognition.",
        ],
        inPractice: [
          "Measuring a youth programme's success by the number of young people who found jobs or returned to school.",
          "Choosing a project because of its community benefit, not its visibility.",
          "Telling stories of lives changed rather than personal achievements.",
        ],
        insight: "The measure of a leader is the difference they make in others.",
        practice: "Write how you will measure the difference your leadership makes. List three specific outcomes, such as lives uplifted or problems solved, that would show real impact in your sphere.",
      }),
      lesson({
        hook: "In times of crisis and discouragement, people look for leaders who can show them a way forward. Hope is one of the greatest gifts a leader can give.",
        teaching: [
          "Hope in leadership means offering realistic optimism, encouragement and practical pathways forward when communities face discouragement or crisis. Realistic optimism acknowledges real problems while believing that improvement is possible. Encouragement lifts people's spirits. Practical pathways give them concrete steps to take.",
          "Hope is not empty positivity. Telling people \"everything will be fine\" without a plan can feel dismissive. Genuine hope combines honest acknowledgement of difficulty with credible steps forward. Leaders who communicate hope well help communities persevere through hard times.",
        ],
        inPractice: [
          "After a community setback, acknowledging the loss and outlining first steps for recovery.",
          "Encouraging discouraged youth with stories of others who overcame similar challenges.",
          "Offering a practical plan alongside words of encouragement.",
        ],
        insight: "Hope is a plan with a heart: honest about today, confident about tomorrow.",
        practice: "Think of a group facing discouragement. Write a short message of hope that acknowledges their difficulty honestly, encourages them and offers one practical step forward.",
      }),
      lesson({
        hook: "Vision, practice, making a difference and hope come together when a leader steps forward to address a real community challenge.",
        teaching: [
          "Imagine a community challenge such as youth unemployment. Vision: what better future can you describe? Practice: what preparation and small steps will build your capacity? Making a difference: what outcomes will show real impact? Hope: how will you encourage those affected and offer practical pathways?",
          "In the roundtable, you will develop a 90-day community impact initiative plan. Peers will refine your vision, test your plan and encourage you. Your accountability partner and facilitator will review your progress as you move from planning to action, completing your YouLead! journey.",
        ],
        inPractice: [
          "Presenting your community challenge and vision to the roundtable.",
          "Breaking your initiative into 90 days of practical steps.",
          "Agreeing how you will measure impact and communicate hope.",
        ],
        insight: "Leadership reaches its fullness when vision, practice, impact and hope serve a real community need.",
        practice: "Identify a challenge in your community and explain how vision, preparation and hope could help you lead an initiative to address it. Write your 90-Day Community Impact Initiative Plan and review it with your accountability partner and facilitator.",
      }),
    ],
    quiz: [
      q(
        "What is vision in leadership?",
        [
          "Seeing beyond present limitations to paint a clear, inspiring picture of a better future",
          "Focusing only on current problems",
          "A list of tasks",
          "A personal wish",
        ],
        0,
        "Vision gives direction and unites people around a better future.",
      ),
      q(
        "How is leadership mastery developed, according to YL 304?",
        [
          "By waiting for big opportunities",
          "By reading only",
          "Through daily preparation, reflection, mentorship and learning from small assignments",
          "Through receiving a title",
        ],
        2,
        "Leadership is a skill mastered through consistent practice.",
      ),
      q(
        "How should leadership success be measured?",
        [
          "By titles and status",
          "By personal wealth",
          "By popularity",
          "By lives uplifted, problems solved and communities strengthened",
        ],
        3,
        "Making a difference is the goal of leadership.",
      ),
      q(
        "What is genuine hope in leadership?",
        [
          "Empty positivity without a plan",
          "Realistic optimism, encouragement and practical pathways forward",
          "Ignoring difficulties",
          "Promising that everything will be fine",
        ],
        1,
        "Genuine hope is honest about difficulty and offers credible steps forward.",
      ),
      q(
        "What output does YL 304 ask participants to produce?",
        [
          "A 90-Day Community Impact Initiative Plan",
          "A personal résumé",
          "A list of followers",
          "A purpose statement",
        ],
        0,
        "The plan brings vision, practice, impact and hope together to address a real need.",
      ),
    ],
    exam: [
      q(
        "A youth group drifts without direction until a leader describes a clear picture of what they could achieve together. Which quality made the difference?",
        ["Vision", "Busywork", "Hype", "Solo heroism"],
        0,
        "Vision gives direction and unites people around a shared future.",
      ),
      q(
        "A young person wants to lead a large organisation one day but refuses to lead small projects now. What does YL 304 suggest?",
        [
          "Wait for the big opportunity",
          "Small assignments are unimportant",
          "Leadership cannot be learned",
          "Small assignments are training grounds; practise now to be prepared later",
        ],
        3,
        "Mastery is built through practice in small assignments.",
      ),
      q(
        "Which measure best reflects making a difference as the goal of leadership?",
        [
          "The number of awards received",
          "The size of the leader's office",
          "The number of young people who found jobs through the programme",
          "The leader's social media following",
        ],
        2,
        "Success is measured by real outcomes in people's lives.",
      ),
      q(
        "After a flood damages a community, which message best communicates hope?",
        [
          "\"Everything will be fine; don't worry.\"",
          "\"This loss is real and painful. Here are the first three steps we will take together to rebuild.\"",
          "\"There's nothing we can do.\"",
          "\"Someone else will fix this.\"",
        ],
        1,
        "Genuine hope acknowledges difficulty and offers practical pathways forward.",
      ),
      q(
        "Which plan best integrates vision, practice, making a difference and hope?",
        [
          "A clear vision for youth employment, 90 days of practical steps, measurable outcomes and regular encouragement for participants",
          "A vision statement with no steps",
          "A list of tasks with no purpose",
          "Encouraging words with no plan",
        ],
        0,
        "Leadership reaches its fullness when all four serve a real community need.",
      ),
    ],
  },
};
