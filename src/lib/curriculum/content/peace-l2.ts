import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose-to-Peace · Level 2: Intermediate – Relational Peace and Conflict Understanding. */
export const PEACE_LEVEL_2: Record<string, AuthoredModule> = {
  "P2P 104": {
    lessons: [
      lesson({
        inPractice: [
          "Choosing not to shout at a family member during an argument because you value respect.",
          "Treating a rival fairly in a dispute because fairness is non-negotiable to you.",
          "Remaining honest in a tense negotiation even when a lie would be easier.",
        ],
        practice: "Write down three non-negotiable values. For each, describe a situation where strong emotions might tempt you to abandon it, and write how you will keep it.",
      }),
      lesson({
        inPractice: [
          "Respect: listening to an elder's opinion even when you disagree.",
          "Empathy: asking a colleague how a decision affects them before finalising it.",
          "Tolerance: working peacefully with neighbours from a different faith.",
        ],
        practice: "Rate yourself from 1 to 5 on each of the six pillars. Choose the two weakest and write one practical way to strengthen each over the next two weeks.",
      }),
      lesson({
        inPractice: [
          "A leader who preaches punctuality but always arrives late loses the respect of the group.",
          "A parent who forbids lying but lies to callers on the phone teaches children that honesty is optional.",
          "An official who enforces rules strictly on some groups but not others provokes resentment.",
        ],
        practice: "Honestly identify one area where your actions do not match the values you profess. Write the impact this may have on others' trust, and one step you will take to close the gap.",
      }),
      lesson({
        inPractice: [
          "Saying, \"I see it differently, and here is why,\" instead of \"That's a stupid idea.\"",
          "Acknowledging, \"I understand why you feel that way,\" before stating your view.",
          "Avoiding name-calling or references to someone's tribe, religion or background in an argument.",
        ],
        practice: "Recall a recent disagreement that became personal. Rewrite what was said using respectful disagreement: focus on the issue, acknowledge the other view and state your position calmly.",
      }),
      lesson({
        inPractice: [
          "At home: speaking respectfully to every family member, including children.",
          "At work: giving credit fairly and admitting your own errors.",
          "In community meetings: ensuring quieter members have a chance to speak.",
        ],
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
        inPractice: [
          "Negative peace: a manager who punishes staff for raising concerns, so complaints stop but resentment grows.",
          "Positive peace: a community that sets up a fair process for resolving land disputes.",
          "Positive peace: a school that addresses the causes of bullying rather than only punishing incidents.",
        ],
        practice: "Think of a family, workplace or community that seems peaceful. Write whether its peace is negative or positive, and what would be needed to move it towards positive peace.",
      }),
      lesson({
        inPractice: [
          "Siblings arguing over shared resources reflects competing interests.",
          "A team dispute caused by unclear instructions reflects miscommunication.",
          "Community tension over decisions made without consultation reflects a power imbalance.",
        ],
        practice: "Choose a conflict you have experienced. Write which of the four sources it came from: competing interests, unmet needs, miscommunication or power imbalance. Then write what addressing that source would require.",
      }),
      lesson({
        inPractice: [
          "A water point dispute between two villages: scarce resources and perceived unfair access.",
          "A workplace conflict caused by a rumour: poor communication.",
          "A youth group split over leadership: unmet needs for recognition and perceived exclusion.",
        ],
        practice: "Choose a conflict in your family, institution or community. Analyse it using the five root causes, noting which are present and how. This begins your Root-Cause Conflict Analysis Case.",
      }),
      lesson({
        inPractice: [
          "Family members who stop speaking for years after a dispute over land.",
          "A team that stops sharing information because of an old disagreement.",
          "A community that refuses to cooperate on a project because of past injustice.",
        ],
        practice: "Identify one unresolved conflict in your life or community. Write the costs it has created for relationships, trust and cooperation, and one safe step that could begin to address it.",
      }),
      lesson({
        inPractice: [
          "Two colleagues who clash over workload agree on a clearer division of tasks.",
          "Neighbours who dispute a boundary agree on a fair line and plant trees together to mark it.",
          "A family conflict leads to a regular family meeting where everyone can speak.",
        ],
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
        inPractice: [
          "Asking, \"Help me understand your concern,\" instead of preparing a counter-argument.",
          "Looking for points of agreement before addressing differences.",
          "Ending a conversation with shared next steps rather than a winner.",
        ],
        practice: "Recall a recent conversation that became an argument. Write how it might have gone differently as a dialogue: what you could have asked, listened for and agreed on.",
      }),
      lesson({
        inPractice: [
          "Saying, \"So you feel frustrated because the decision was made without you. Is that right?\"",
          "Keeping eye contact and putting your phone away during a difficult conversation.",
          "Waiting until the speaker has finished before responding.",
        ],
        practice: "In your next three difficult conversations, practise all four parts of active listening. Afterwards, write how the other person responded and what you learned.",
      }),
      lesson({
        inPractice: [
          "Replacing \"You're so careless!\" with \"When the report had errors, I felt worried, because I need accurate information. Would you be willing to check it again?\"",
          "Using NVC to express frustration to a family member calmly.",
          "Teaching NVC steps to a group as a shared communication tool.",
        ],
        practice: "Think of a frustration you have with someone. Write it first as a blaming statement, then rewrite it using the four NVC steps. If it is appropriate, use the NVC version in a real conversation this week.",
      }),
      lesson({
        inPractice: [
          "Asking, \"What experiences led you to this view?\"",
          "Sharing a personal story that explains why an issue matters to you.",
          "Saying, \"That's a fair point,\" when someone makes one, even if you disagree overall.",
        ],
        practice: "Identify someone whose views differ deeply from yours. Plan a respectful conversation with three open questions you will ask and one personal story you could share. If appropriate, have the conversation and reflect on what you learned.",
      }),
      lesson({
        inPractice: [
          "Opening a meeting by agreeing ground rules with everyone present.",
          "Inviting a quieter participant to share: \"We haven't heard from you yet.\"",
          "Summarising: \"It sounds like you both want the children to be safe. Let's start there.\"",
        ],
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
