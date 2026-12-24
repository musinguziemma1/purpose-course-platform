import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** YouLead! · Level 3: Leadership Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_LEVEL_3: Record<string, AuthoredModule> = {
  "YL 301": {
    lessons: [
      lesson({
        inPractice: [
          "A peer whose calm response in a crisis steadies the whole group.",
          "A manager whose team works hard because they trust her, not because they fear her.",
          "A young person who influences friends towards honesty by consistently choosing it.",
        ],
        practice: "Think of the person who has influenced you most positively. Write how they influenced you: through relationship, example or position. Then write one way you could exercise similar influence this week.",
      }),
      lesson({
        inPractice: [
          "Applying the same rules to friends and strangers alike.",
          "Reporting honestly on a project's progress, including problems.",
          "Treating every team member with respect regardless of their status.",
        ],
        practice: "Write your four non-negotiable leadership values. For each, describe a decision where it might be tested and how you would act. Share one with your roundtable for feedback.",
      }),
      lesson({
        inPractice: [
          "A team leader who stays late to help a struggling member rather than leaving early.",
          "A youth leader who shares credit and opportunities with the team.",
          "A community leader who uses resources for the community's needs, not personal comfort.",
        ],
        practice: "Identify one way your current leadership, in family, school, work or community, leans towards privilege. Write a specific act of servant leadership you will practise instead this week.",
      }),
      lesson({
        inPractice: [
          "Asking yourself before taking a role, \"Am I seeking to serve or to be seen?\"",
          "Inviting a mentor to challenge your motives regularly.",
          "Choosing to serve faithfully in a role with no recognition.",
        ],
        practice: "Complete a servant-leader motive and integrity audit: list your reasons for wanting to lead, mark each as healthy or unhealthy and write one step to purify your motives. Share it with your accountability partner. This forms your module output.",
      }),
      lesson({
        inPractice: [
          "Discussing a real or realistic dilemma involving personal interest and service.",
          "Identifying which of the four elements is hardest for you in practice.",
          "Agreeing a personal leadership principle with your accountability partner.",
        ],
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
        inPractice: [
          "Reporting to your team on progress, including what has not worked.",
          "Saying, \"That decision was mine, and here is what I've learned,\" after a failure.",
          "Inviting a supervisor or peer to review your work openly.",
        ],
        practice: "Identify one area of responsibility where you have not been fully transparent or accountable. Write how you will report progress honestly and own the outcome from now on.",
      }),
      lesson({
        inPractice: [
          "Agreeing team goals together rather than imposing them.",
          "Assigning roles according to team members' strengths.",
          "Celebrating team successes collectively.",
        ],
        practice: "Reflect on a team you belong to. Write whether it operates more by solo heroism or collaborative synergy. Identify one action you can take to build trust or shared responsibility in that team.",
      }),
      lesson({
        inPractice: [
          "A leader who regularly reminds the team of the people their project will help.",
          "A youth leader whose enthusiasm keeps volunteers coming back.",
          "A leader who persists through setbacks because of deep conviction.",
        ],
        practice: "Write about the cause or mission you feel most passionate about. Explain why it matters to you and how you could share that passion with others in a genuine, not hyped, way.",
      }),
      lesson({
        inPractice: [
          "Addressing a team member's harmful behaviour honestly and respectfully.",
          "Refusing to falsify a report even when instructed.",
          "Making a timely decision when waiting would harm the team.",
        ],
        practice: "Identify one difficult decision or conversation in your leadership that requires courage. Write the truth you must face, the pressure you must resist and the action you will take.",
      }),
      lesson({
        inPractice: [
          "Presenting a team challenge to your roundtable and receiving feedback.",
          "Practising a courageous conversation through role-play.",
          "Agreeing review dates for your action plan with your accountability partner.",
        ],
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
        inPractice: [
          "Holding a team meeting to listen to concerns before announcing a decision.",
          "Giving feedback that is specific, respectful and focused on improvement.",
          "Communicating expectations clearly in writing after a meeting.",
        ],
        practice: "Choose one upcoming leadership conversation. Plan it in three parts: what you will listen for, what you need to communicate clearly and how you will show respect and empathy. Afterwards, write what went well.",
      }),
      lesson({
        inPractice: [
          "Asking a detail-oriented teammate to manage the budget while you focus on vision.",
          "Admitting, \"I'm not strong in planning; can you help?\"",
          "Running a team strengths exercise to understand everyone's abilities.",
        ],
        practice: "Write your top three leadership strengths and two blind spots. Then identify one teammate's strength you could better empower. Take one step to empower them this week.",
      }),
      lesson({
        inPractice: [
          "Arriving first to team meetings and starting on time.",
          "Admitting your own mistakes before asking others to admit theirs.",
          "Working alongside the team during demanding tasks.",
        ],
        practice: "Write a personal example pledge: three behaviours you will model consistently for your team. Share it with your team or accountability partner and invite them to hold you to it.",
      }),
      lesson({
        inPractice: [
          "Starting each week by agreeing the team's three most important actions.",
          "Cancelling meetings or tasks that do not advance the mission.",
          "Reviewing monthly whether the team's activities still align with its purpose.",
        ],
        practice: "List all your team's current activities. Mark each as vital, helpful or busywork. Propose one change that would focus the team's energy on the vital few actions.",
      }),
      lesson({
        inPractice: [
          "Mapping team members' strengths to the assignment's tasks.",
          "Drafting a clear communication plan for the assignment.",
          "Committing to a personal example pledge for the duration of the project.",
        ],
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
        inPractice: [
          "A youth leader describing a community where every young person has access to mentorship.",
          "A team leader reminding the team how their project will change lives.",
          "Painting a picture of what success will look like in one year.",
        ],
        practice: "Write a vision for a team, organisation or community you care about. Make it clear, inspiring and specific. Share it with two people and ask whether it inspires them.",
      }),
      lesson({
        inPractice: [
          "Preparing an agenda before every meeting you lead.",
          "Spending ten minutes after each leadership task reflecting on lessons learned.",
          "Meeting a mentor monthly to discuss leadership challenges.",
        ],
        practice: "Design a personal leadership practice routine with one daily preparation habit, one weekly reflection habit and one monthly mentorship habit. Begin it this week.",
      }),
      lesson({
        inPractice: [
          "Measuring a youth programme's success by the number of young people who found jobs or returned to school.",
          "Choosing a project because of its community benefit, not its visibility.",
          "Telling stories of lives changed rather than personal achievements.",
        ],
        practice: "Write how you will measure the difference your leadership makes. List three specific outcomes, such as lives uplifted or problems solved, that would show real impact in your sphere.",
      }),
      lesson({
        inPractice: [
          "After a community setback, acknowledging the loss and outlining first steps for recovery.",
          "Encouraging discouraged youth with stories of others who overcame similar challenges.",
          "Offering a practical plan alongside words of encouragement.",
        ],
        practice: "Think of a group facing discouragement. Write a short message of hope that acknowledges their difficulty honestly, encourages them and offers one practical step forward.",
      }),
      lesson({
        inPractice: [
          "Presenting your community challenge and vision to the roundtable.",
          "Breaking your initiative into 90 days of practical steps.",
          "Agreeing how you will measure impact and communicate hope.",
        ],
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
