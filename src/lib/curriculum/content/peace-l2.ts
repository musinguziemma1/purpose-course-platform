import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose-to-Peace · Level 2: Intermediate – Relational Peace and Conflict Understanding. */
export const PEACE_LEVEL_2: Record<string, AuthoredModule> = {
  "P2P 104": {
    lessons: [
      lesson({
        hook: "When emotions run high, people say and do things they would never choose in calm moments. Values are the anchor that holds you steady in the storm.",
        teaching: [
          "Values are the principles that matter most to you. Non-negotiable values are those you will not compromise, whatever the pressure. In relationships, they act as anchors: when anger, fear or hurt rise, your values remind you how you have decided to behave.",
          "Leading with values means deciding in advance how you will act, so that emotions do not take over. A person anchored in respect will not insult others even when provoked. A person anchored in fairness will not take revenge even when wronged. Values give stability to relationships and credibility to leaders.",
        ],
        inPractice: [
          "Choosing not to shout at a family member during an argument because you value respect.",
          "Treating a rival fairly in a dispute because fairness is non-negotiable to you.",
          "Remaining honest in a tense negotiation even when a lie would be easier.",
        ],
        insight: "Values decided in calm moments protect you in heated ones.",
        practice: "Write down three non-negotiable values. For each, describe a situation where strong emotions might tempt you to abandon it, and write how you will keep it.",
      }),
      lesson({
        hook: "Peaceful relationships do not happen by chance. They rest on pillars that can be practised and strengthened.",
        teaching: [
          "This module identifies six pillars of relational peace. Respect honours the dignity of every person. Honesty builds trust through truthful words and actions. Fairness treats people equally and justly. Empathy seeks to understand others' feelings and experiences. Tolerance accepts that others may think, believe or live differently. Accountability means owning your actions and making amends when you cause harm.",
          "These pillars contribute directly to peace. Respect reduces humiliation, a common trigger of conflict. Honesty prevents suspicion. Fairness prevents resentment. Empathy builds understanding. Tolerance allows diversity to coexist. Accountability repairs damage when it happens. Practised together, they make relationships resilient.",
        ],
        inPractice: [
          "Respect: listening to an elder's opinion even when you disagree.",
          "Empathy: asking a colleague how a decision affects them before finalising it.",
          "Tolerance: working peacefully with neighbours from a different faith.",
        ],
        insight: "Six pillars, practised daily, make relationships strong enough to withstand conflict.",
        practice: "Rate yourself from 1 to 5 on each of the six pillars. Choose the two weakest and write one practical way to strengthen each over the next two weeks.",
      }),
      lesson({
        hook: "Few things anger people more than a leader who demands one standard from others and lives by another.",
        teaching: [
          "Hypocrisy is professing values you do not practise. It shows up as broken promises, bias and double standards: rules applied strictly to others but loosely to oneself or one's friends. Hypocrisy destroys credibility, because people stop believing words that are contradicted by actions.",
          "Hypocrisy also sparks resentment, a powerful fuel for conflict. When people feel deceived or treated unfairly, they may withdraw cooperation, protest or retaliate. Leaders who act consistently with the values they profess build trust that can carry communities through difficult times.",
        ],
        inPractice: [
          "A leader who preaches punctuality but always arrives late loses the respect of the group.",
          "A parent who forbids lying but lies to callers on the phone teaches children that honesty is optional.",
          "An official who enforces rules strictly on some groups but not others provokes resentment.",
        ],
        insight: "Double standards cost leaders their credibility and communities their peace.",
        practice: "Honestly identify one area where your actions do not match the values you profess. Write the impact this may have on others' trust, and one step you will take to close the gap.",
      }),
      lesson({
        hook: "You can strongly disagree with someone's view and still fully respect their dignity. Peace depends on learning to do both.",
        teaching: [
          "Disagreeing without disrespecting means separating the person's dignity from the point of disagreement. You can challenge an idea, a decision or a behaviour without insulting, mocking or dehumanising the person. Respectful disagreement focuses on issues, uses calm language and acknowledges the other person's perspective.",
          "When disagreements become personal attacks, conflicts escalate quickly. When they remain respectful, they can lead to better understanding and better solutions. Peace leaders model respectful disagreement in families, workplaces and community meetings, showing that difference does not have to mean division.",
        ],
        inPractice: [
          "Saying, \"I see it differently, and here is why,\" instead of \"That's a stupid idea.\"",
          "Acknowledging, \"I understand why you feel that way,\" before stating your view.",
          "Avoiding name-calling or references to someone's tribe, religion or background in an argument.",
        ],
        insight: "Attack the problem, never the person.",
        practice: "Recall a recent disagreement that became personal. Rewrite what was said using respectful disagreement: focus on the issue, acknowledge the other view and state your position calmly.",
      }),
      lesson({
        hook: "Values on paper change nothing. Values lived daily, at home, at work and in community meetings, change everything.",
        teaching: [
          "Living your values daily means translating abstract ideals into observable habits. Respect becomes greeting people warmly and listening without interrupting. Honesty becomes keeping promises and admitting mistakes. Fairness becomes giving everyone a chance to speak in meetings. Empathy becomes checking on people who are struggling.",
          "Habits make values visible and reliable. When others see your values consistently in action, trust grows and peace becomes part of your relationships' normal pattern. Small daily habits, repeated over time, have more power than occasional grand gestures.",
        ],
        inPractice: [
          "At home: speaking respectfully to every family member, including children.",
          "At work: giving credit fairly and admitting your own errors.",
          "In community meetings: ensuring quieter members have a chance to speak.",
        ],
        insight: "Values become peace when they become habits.",
        practice: "Identify five values you consider important for peaceful relationships, and explain how you will demonstrate each through a daily habit at home, at work or in your community. This forms your 5 Relational Values Practice Pledge, the module output.",
      }),
    ],
    quiz: [
      q(
        "How do values act as relational anchors?",
        [
          "They guide conduct when emotions run high",
          "They make people avoid all emotions",
          "They change depending on the situation",
          "They only matter in calm moments",
        ],
        0,
        "Values decided in advance hold behaviour steady under emotional pressure.",
      ),
      q(
        "Which list shows the six pillars of relational peace?",
        [
          "Wealth, power, status, fame, influence and control",
          "Respect, honesty, fairness, empathy, tolerance and accountability",
          "Speed, strength, competition, loyalty, secrecy and pride",
          "Agreement, silence, avoidance, obedience, fear and distance",
        ],
        1,
        "These six pillars together make relationships resilient.",
      ),
      q(
        "What is hypocrisy, according to P2P 104?",
        [
          "Changing your mind after learning something new",
          "Disagreeing respectfully",
          "Professing values you do not practise, shown through broken promises, bias and double standards",
          "Admitting mistakes",
        ],
        2,
        "Hypocrisy destroys credibility and sparks resentment.",
      ),
      q(
        "What does disagreeing without disrespecting mean?",
        [
          "Never disagreeing with anyone",
          "Winning arguments at all costs",
          "Avoiding all difficult topics",
          "Separating the person's dignity from the point of disagreement",
        ],
        3,
        "Attack the problem, never the person.",
      ),
      q(
        "How do values become peace, according to the module?",
        [
          "By becoming observable daily habits",
          "By being written in a document",
          "By being discussed once a year",
          "By being imposed on others",
        ],
        0,
        "Daily habits make values visible, reliable and trusted.",
      ),
    ],
    exam: [
      q(
        "During a heated family argument, Grace chooses not to insult her brother because she values respect. What is she demonstrating?",
        ["Values as relational anchors", "Hypocrisy", "Avoidance", "Negative peace"],
        0,
        "Her non-negotiable value holds her conduct steady when emotions run high.",
      ),
      q(
        "A community leader enforces rules strictly on one group but ignores the same violations by his friends. What is the likely effect?",
        [
          "Increased trust",
          "Stronger relationships",
          "No effect",
          "Loss of credibility and growing resentment that can spark conflict",
        ],
        3,
        "Double standards destroy credibility and fuel resentment.",
      ),
      q(
        "Which statement best shows respectful disagreement?",
        [
          "\"That's a ridiculous idea.\"",
          "\"People from your area always think like that.\"",
          "\"I understand your concern. I see it differently, and here is why.\"",
          "\"I won't listen to you.\"",
        ],
        2,
        "Respectful disagreement acknowledges the other view and focuses on the issue.",
      ),
      q(
        "Which pillar of relational peace is shown by working peacefully with neighbours of a different faith?",
        ["Tolerance", "Accountability", "Honesty", "Fairness"],
        0,
        "Tolerance accepts that others may believe and live differently.",
      ),
      q(
        "Why does P2P 104 emphasise daily habits rather than occasional grand gestures?",
        [
          "Because grand gestures are harmful",
          "Because consistent small habits make values visible and build lasting trust",
          "Because habits are easier to fake",
          "Because values do not matter",
        ],
        1,
        "Habits, repeated over time, make peace part of the normal pattern of relationships.",
      ),
    ],
  },

  "P2P 105": {
    lessons: [
      lesson({
        hook: "A community where no one complains may look peaceful. But if people are silent because they are afraid, or because they have given up, the peace is only on the surface.",
        teaching: [
          "Negative peace is the absence of open violence or conflict. Positive peace is the presence of justice, fairness, trust and wellbeing that allows people to live together in harmony. Negative peace may come from silencing complaints, suppressing protests or avoiding difficult issues. Positive peace comes from addressing the causes of tension.",
          "Silencing complaints without fixing unfairness only delays bigger explosions. Grievances that are ignored tend to grow until they erupt. Peace leaders aim for positive peace: listening to complaints, addressing injustice and building relationships and systems that sustain harmony.",
        ],
        inPractice: [
          "Negative peace: a manager who punishes staff for raising concerns, so complaints stop but resentment grows.",
          "Positive peace: a community that sets up a fair process for resolving land disputes.",
          "Positive peace: a school that addresses the causes of bullying rather than only punishing incidents.",
        ],
        insight: "True peace is not just the absence of fighting; it is the presence of justice.",
        practice: "Think of a family, workplace or community that seems peaceful. Write whether its peace is negative or positive, and what would be needed to move it towards positive peace.",
      }),
      lesson({
        hook: "Conflict is not always a sign that something has gone terribly wrong. Often, it is a sign that people care about something.",
        teaching: [
          "Conflict is natural friction that arises when people have competing interests, unmet needs, miscommunication or power imbalances. It happens in every family, workplace and community. Conflict in itself is not good or bad; what matters is how it is handled.",
          "Understanding why conflict occurs helps us respond wisely. When we see conflict as a signal of underlying needs or interests, we can address those causes rather than only reacting to the surface behaviour. Handled constructively, conflict can lead to better understanding and stronger relationships.",
        ],
        inPractice: [
          "Siblings arguing over shared resources reflects competing interests.",
          "A team dispute caused by unclear instructions reflects miscommunication.",
          "Community tension over decisions made without consultation reflects a power imbalance.",
        ],
        insight: "Conflict is a signal; listen to what it is telling you.",
        practice: "Choose a conflict you have experienced. Write which of the four sources it came from: competing interests, unmet needs, miscommunication or power imbalance. Then write what addressing that source would require.",
      }),
      lesson({
        hook: "When you understand what is really driving a conflict, you are halfway to resolving it.",
        teaching: [
          "This module identifies five root causes of everyday conflict. Competition over scarce resources, such as land, water, jobs or money, sets people against each other. Poor communication and misunderstandings create false assumptions. Clashing values and beliefs make people see issues differently. Perceived injustice or exclusion produces anger and resentment. Unmet emotional needs, such as respect, recognition and belonging, cause people to react strongly.",
          "Most conflicts involve more than one root cause. A land dispute, for example, may involve scarce resources, historical injustice and unmet needs for respect. Identifying the root causes allows peace leaders to design responses that address what is really going on, not just the visible symptoms.",
        ],
        inPractice: [
          "A water point dispute between two villages: scarce resources and perceived unfair access.",
          "A workplace conflict caused by a rumour: poor communication.",
          "A youth group split over leadership: unmet needs for recognition and perceived exclusion.",
        ],
        insight: "Solve the root, and the branches of conflict begin to wither.",
        practice: "Choose a conflict in your family, institution or community. Analyse it using the five root causes, noting which are present and how. This begins your Root-Cause Conflict Analysis Case.",
      }),
      lesson({
        hook: "Conflict that is never resolved does not disappear. It goes underground, where it quietly poisons relationships.",
        teaching: [
          "Unresolved conflict creates hidden resentment, which affects how people speak, cooperate and trust. In families, it can lead to years of silence, division over inheritance or broken marriages. In institutions, it reduces teamwork and productivity. In communities, it weakens cooperation and can erupt into violence when triggered.",
          "The cost of unresolved conflict is often greater than the cost of addressing it. Early, honest and respectful engagement can prevent long-term damage. Peace leaders recognise the warning signs of buried conflict, such as avoidance, gossip, coldness and sudden outbursts, and work to bring issues into the open safely.",
        ],
        inPractice: [
          "Family members who stop speaking for years after a dispute over land.",
          "A team that stops sharing information because of an old disagreement.",
          "A community that refuses to cooperate on a project because of past injustice.",
        ],
        insight: "Buried conflict does not die; it waits.",
        practice: "Identify one unresolved conflict in your life or community. Write the costs it has created for relationships, trust and cooperation, and one safe step that could begin to address it.",
      }),
      lesson({
        hook: "Many people respond to conflict by fighting or fleeing. Peace leaders learn a third way: working together to solve the problem.",
        teaching: [
          "Fight-or-flight reactions are natural responses to threat. Fighting means attacking, arguing or retaliating. Flight means avoiding, withdrawing or ignoring. Both may feel protective, but neither usually solves the underlying problem.",
          "Seeing conflict as an opportunity for growth means shifting to collaborative problem-solving: understanding each side's needs, looking for solutions that address them and building stronger relationships in the process. Handled this way, conflict can lead to clearer communication, fairer systems and deeper trust.",
        ],
        inPractice: [
          "Two colleagues who clash over workload agree on a clearer division of tasks.",
          "Neighbours who dispute a boundary agree on a fair line and plant trees together to mark it.",
          "A family conflict leads to a regular family meeting where everyone can speak.",
        ],
        insight: "Conflict handled well can leave relationships stronger than before.",
        practice: "Describe a conflict situation you have observed and explain how it could be addressed constructively through collaborative problem-solving. Complete your Root-Cause Conflict Analysis Case with the root causes and your proposed constructive response. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "What is the difference between negative peace and positive peace?",
        [
          "Negative peace is the absence of open violence; positive peace is the presence of justice, fairness, trust and wellbeing",
          "They are the same",
          "Positive peace means no disagreement ever",
          "Negative peace is better",
        ],
        0,
        "Positive peace addresses the causes of tension, not just its symptoms.",
      ),
      q(
        "How does P2P 105 describe conflict?",
        [
          "Always a sign of failure",
          "Something that only happens in violent communities",
          "Natural friction from competing interests, unmet needs, miscommunication or power imbalances",
          "Something that should always be avoided",
        ],
        2,
        "Conflict is natural; what matters is how it is handled.",
      ),
      q(
        "Which is one of the five root causes of everyday conflict?",
        ["Shared goals", "Perceived injustice or exclusion", "Mutual respect", "Clear communication"],
        1,
        "The five causes are scarce resources, poor communication, clashing values, perceived injustice or exclusion, and unmet emotional needs.",
      ),
      q(
        "What is a common cost of unresolved conflict?",
        [
          "Stronger relationships",
          "Better teamwork",
          "Increased trust",
          "Hidden resentment that poisons relationships and weakens cooperation",
        ],
        3,
        "Buried conflict does not die; it waits.",
      ),
      q(
        "What shift does the module encourage in responding to conflict?",
        [
          "From fight-or-flight reactions to collaborative problem-solving",
          "From dialogue to avoidance",
          "From solutions to blame",
          "From listening to arguing",
        ],
        0,
        "Collaborative problem-solving turns conflict into an opportunity for growth.",
      ),
    ],
    exam: [
      q(
        "A manager punishes anyone who raises concerns, so complaints stop. What kind of peace exists in that workplace?",
        ["Positive peace", "Collaborative peace", "Negative peace", "Sustainable peace"],
        2,
        "Silencing complaints without addressing their causes creates only negative peace.",
      ),
      q(
        "Two villages clash over access to a single water point. Which root cause is most clearly present?",
        [
          "Competition over scarce resources",
          "Clashing values",
          "Unmet need for recognition only",
          "Poor communication only",
        ],
        0,
        "Competition for scarce resources such as water is a common root cause of conflict.",
      ),
      q(
        "Family members have not spoken for years after a land dispute. What does P2P 105 suggest?",
        [
          "The conflict has disappeared",
          "Silence is a sign of positive peace",
          "Nothing can be done",
          "Unresolved conflict carries ongoing costs, and safe steps to address it should be considered",
        ],
        3,
        "Unresolved conflict quietly poisons relationships until it is addressed.",
      ),
      q(
        "Two colleagues who clash over workload agree on a clearer division of tasks. How is their conflict best described?",
        [
          "A fight-or-flight reaction",
          "Conflict turned into an opportunity for growth through collaborative problem-solving",
          "Negative peace",
          "Avoidance",
        ],
        1,
        "Addressing needs together turned the conflict into improvement.",
      ),
      q(
        "Why is identifying root causes important before responding to conflict?",
        [
          "It allows responses to address what is really going on, not just visible symptoms",
          "It helps decide who to blame",
          "It makes conflict last longer",
          "It is unnecessary",
        ],
        0,
        "Solving the root causes is more effective than treating symptoms.",
      ),
    ],
  },

  "P2P 201": {
    lessons: [
      lesson({
        hook: "In a debate, one side wins and the other loses. In dialogue, both sides can discover something neither could have found alone.",
        teaching: [
          "Dialogue is a conversation in which people listen to understand and to discover shared solutions. Debate is a structured contest of arguments where the goal is to win. Argument, in everyday life, often becomes an attempt to prove the other person wrong or even to humiliate them.",
          "Dialogue differs because its purpose is understanding, not victory. Participants share their perspectives honestly, listen carefully and look for common ground. Dialogue does not require agreement, but it builds mutual respect and opens the way to solutions that work for everyone.",
        ],
        inPractice: [
          "Asking, \"Help me understand your concern,\" instead of preparing a counter-argument.",
          "Looking for points of agreement before addressing differences.",
          "Ending a conversation with shared next steps rather than a winner.",
        ],
        insight: "Debate seeks a winner; dialogue seeks understanding.",
        practice: "Recall a recent conversation that became an argument. Write how it might have gone differently as a dialogue: what you could have asked, listened for and agreed on.",
      }),
      lesson({
        hook: "People in conflict often say the same thing: \"They don't listen to me.\" Listening may be the most powerful peace tool there is.",
        teaching: [
          "Active listening is a discipline with four parts. Give undivided attention: put away distractions and focus on the speaker. Suspend judgement: listen to understand before forming conclusions. Reflect back what you heard: summarise the speaker's message to confirm understanding. Validate emotions: acknowledge how the speaker feels, even if you see things differently.",
          "Active listening is important in peaceful communication because it makes people feel heard and respected. When people feel heard, they become calmer, more open and more willing to listen in return. Many conflicts begin to ease simply because someone finally listens.",
        ],
        inPractice: [
          "Saying, \"So you feel frustrated because the decision was made without you. Is that right?\"",
          "Keeping eye contact and putting your phone away during a difficult conversation.",
          "Waiting until the speaker has finished before responding.",
        ],
        insight: "When people feel heard, conflict begins to soften.",
        practice: "In your next three difficult conversations, practise all four parts of active listening. Afterwards, write how the other person responded and what you learned.",
      }),
      lesson({
        hook: "\"You always…\" and \"You never…\" are among the fastest ways to escalate a conflict. Nonviolent Communication offers a better way.",
        teaching: [
          "Nonviolent Communication (NVC) replaces attacks and generalisations with honest, non-blaming expression. It follows four steps. Observation: describe what happened without judgement (\"When I observe…\"). Feeling: express your emotion (\"I feel…\"). Need: name the need behind the feeling (\"because I need…\"). Request: ask for a specific action (\"Would you be willing to…?\").",
          "NVC helps prevent conflict escalation because it avoids blame and focuses on needs and solutions. Instead of \"You always ignore me!\", NVC says, \"When I wasn't invited to the meeting, I felt left out, because I need to be included in decisions that affect my work. Would you be willing to include me next time?\" The message is honest, clear and much less likely to provoke defensiveness.",
        ],
        inPractice: [
          "Replacing \"You're so careless!\" with \"When the report had errors, I felt worried, because I need accurate information. Would you be willing to check it again?\"",
          "Using NVC to express frustration to a family member calmly.",
          "Teaching NVC steps to a group as a shared communication tool.",
        ],
        insight: "Speak your truth without making the other person your target.",
        practice: "Think of a frustration you have with someone. Write it first as a blaming statement, then rewrite it using the four NVC steps. If it is appropriate, use the NVC version in a real conversation this week.",
      }),
      lesson({
        hook: "It is easy to stay calm with people who think like you. Peace is tested when views, backgrounds and experiences clash deeply.",
        teaching: [
          "Communicating across deep differences, whether political, religious, ethnic, generational or personal, requires staying calm, curious and respectful. Calm prevents emotions from taking over. Curiosity seeks to understand why others think as they do. Respect honours their dignity even when you strongly disagree.",
          "Practical strategies include asking open questions, sharing personal stories rather than abstract arguments, acknowledging valid points and avoiding labels or stereotypes. The goal is not to convert others, but to understand them and find ways to coexist and cooperate.",
        ],
        inPractice: [
          "Asking, \"What experiences led you to this view?\"",
          "Sharing a personal story that explains why an issue matters to you.",
          "Saying, \"That's a fair point,\" when someone makes one, even if you disagree overall.",
        ],
        insight: "Curiosity builds bridges that arguments cannot.",
        practice: "Identify someone whose views differ deeply from yours. Plan a respectful conversation with three open questions you will ask and one personal story you could share. If appropriate, have the conversation and reflect on what you learned.",
      }),
      lesson({
        hook: "Sometimes two people or groups cannot find their way to dialogue on their own. A facilitator can open the door.",
        teaching: [
          "Facilitating constructive dialogue means guiding a conversation so that all parties can speak, listen and work towards agreement. Key steps include setting safe ground rules (such as no interrupting and no insults), ensuring equal voice (giving each side fair time), summarising common ground (highlighting shared interests) and guiding towards mutual agreements (clear, practical next steps).",
          "A good facilitator stays neutral, keeps the conversation respectful and helps parties focus on interests rather than positions. Facilitation is a powerful peacebuilding skill that can be used in families, workplaces, schools and communities.",
        ],
        inPractice: [
          "Opening a meeting by agreeing ground rules with everyone present.",
          "Inviting a quieter participant to share: \"We haven't heard from you yet.\"",
          "Summarising: \"It sounds like you both want the children to be safe. Let's start there.\"",
        ],
        insight: "A skilled facilitator turns a clash into a conversation.",
        practice: "Describe how you would facilitate a dialogue between two people or groups experiencing a disagreement. Write your Dialogue Facilitation Roadmap: ground rules, how you will ensure equal voice, how you will identify common ground and how you will guide towards agreement. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does dialogue differ from debate?",
        [
          "Dialogue seeks understanding and shared solutions; debate seeks to win",
          "They are the same",
          "Dialogue always ends in agreement",
          "Debate is more peaceful",
        ],
        0,
        "Dialogue builds mutual respect and opens the way to shared solutions.",
      ),
      q(
        "Which of these is part of active listening?",
        ["Interrupting to correct", "Judging quickly", "Reflecting back what you heard", "Checking your phone"],
        2,
        "Active listening includes attention, suspended judgement, reflecting back and validating emotions.",
      ),
      q(
        "What are the four steps of Nonviolent Communication?",
        [
          "Blame, demand, threaten, punish",
          "Observation, feeling, need, request",
          "Argue, interrupt, win, leave",
          "Listen, agree, forget, move on",
        ],
        1,
        "NVC expresses honest feelings and needs without blame.",
      ),
      q(
        "Which approach helps when communicating across deep differences?",
        [
          "Using labels and stereotypes",
          "Trying to convert the other person at any cost",
          "Avoiding the conversation entirely",
          "Staying calm, curious and respectful",
        ],
        3,
        "Calm, curiosity and respect build understanding across differences.",
      ),
      q(
        "Which is a key step in facilitating constructive dialogue?",
        [
          "Setting safe ground rules",
          "Taking sides",
          "Allowing interruptions",
          "Letting the loudest person dominate",
        ],
        0,
        "Ground rules, equal voice, common ground and agreements guide constructive dialogue.",
      ),
    ],
    exam: [
      q(
        "In a disagreement, Paul focuses on proving his colleague wrong and scoring points. What would P2P 201 recommend?",
        [
          "Argue more forcefully",
          "Shift to dialogue: listen to understand and look for shared solutions",
          "Avoid the colleague completely",
          "Report the colleague",
        ],
        1,
        "Dialogue seeks understanding rather than victory.",
      ),
      q(
        "Which statement follows the NVC structure?",
        [
          "\"You never respect anyone!\"",
          "\"You're always late and lazy.\"",
          "\"When the meeting started late, I felt anxious, because I need to manage my time. Would you be willing to start on time next week?\"",
          "\"Everyone knows you're careless.\"",
        ],
        2,
        "It moves through observation, feeling, need and request without blame.",
      ),
      q(
        "A listener says, \"So you're upset because you weren't consulted. Is that right?\" Which listening skill is this?",
        ["Suspending attention", "Reflecting back what was heard", "Judging", "Interrupting"],
        1,
        "Reflecting back confirms understanding and makes the speaker feel heard.",
      ),
      q(
        "During a facilitated dialogue, one group dominates. What should the facilitator do?",
        [
          "Ensure equal voice by inviting the quieter group to speak",
          "Let the dominant group continue",
          "End the dialogue",
          "Take the dominant group's side",
        ],
        0,
        "Facilitators ensure every party has fair time to speak.",
      ),
      q(
        "Why does active listening often reduce conflict?",
        [
          "It proves who is right",
          "It ends conversations quickly",
          "It avoids difficult topics",
          "People who feel heard become calmer and more open to listening in return",
        ],
        3,
        "Feeling heard softens defensiveness and opens the way to resolution.",
      ),
    ],
  },
};
