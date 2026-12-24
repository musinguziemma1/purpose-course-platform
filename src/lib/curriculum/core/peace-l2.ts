import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose-to-Peace · Level 2: the core teaching of each lesson, one section per strand of its topic. */
export const PEACE_CORE_2: Record<string, LessonCore[]> = {
  "P2P 104": [
    core({
      objectives: [
        "Name your non-negotiable values.",
        "Explain how values guide conduct when emotions run high.",
        "Decide in advance how you will act under provocation.",
      ],
      hook: "In the middle of a heated family argument about an inheritance, a woman's brother insults her in front of everyone. She feels the insult rising in her own throat, and then chooses not to say it. Long before this moment, she decided that respect was a value she would not trade.",
      sections: [
        {
          heading: "Non-negotiable values",
          body: "Values are the principles that matter most to you. Non-negotiable values are the few you will not compromise, whatever the pressure, such as respect, honesty, fairness or non-violence. Naming them clearly matters, because vague values are easily abandoned when someone hurts or provokes you.",
        },
        {
          heading: "Anchors when emotions run high",
          body: "In relationships, values act as anchors. When anger, fear or hurt rise, emotions push us to insult, retaliate or withdraw. Values hold us steady, reminding us how we have decided to behave. The woman who chose not to insult her brother was demonstrating values as relational anchors: her emotion was real, but her value guided her conduct.",
        },
        {
          heading: "Deciding in advance",
          body: "Leading with values means deciding in advance how you will act, so that emotions do not take over in the moment. A person anchored in respect will not insult others even when provoked. A person anchored in fairness will not take revenge even when wronged. Rehearsing likely provocations, such as a family quarrel or a heated meeting, prepares your values to hold.",
        },
        {
          heading: "Stability and credibility",
          body: "Values give stability to relationships and credibility to leaders. People learn that they can disagree with you without fearing humiliation or revenge, which makes honest conversation possible. Over time, a leader who stays anchored in values under pressure becomes someone both sides of a conflict can trust.",
        },
      ],
      check: [
        "How do values act as relational anchors?",
        "Which of your values is most tested when you are angry?",
        "What situation will you rehearse so that your values hold?",
      ],
      insight: "Values decided in advance hold steady when emotions run high.",
    }),
    core({
      objectives: [
        "Name the six pillars of relational peace.",
        "Explain how each pillar contributes to peace.",
        "Practise one pillar deliberately each day.",
      ],
      hook: "Two neighbours of different faiths have shared a boundary for twenty years. They disagree about religion and sometimes about politics. Yet they help at each other's funerals, share tools and settle small disputes over tea. Six habits keep their relationship strong.",
      sections: [
        {
          heading: "Respect",
          body: "Respect honours the dignity of every person, whatever their age, status, faith or background. It shows in greetings, in listening and in how we speak about people who are absent. Respect reduces humiliation, which is one of the most common triggers of conflict. People can tolerate disagreement; they rarely tolerate contempt.",
        },
        {
          heading: "Honesty",
          body: "Honesty builds trust through truthful words and actions. It means keeping promises, admitting mistakes and refusing to deceive, even when a lie would be convenient. Honesty prevents suspicion. Where people cannot trust what others say, every small disagreement can become a crisis.",
        },
        {
          heading: "Fairness",
          body: "Fairness treats people equally and justly, applying the same standards to friends and strangers, insiders and outsiders. It means sharing resources and opportunities justly and hearing both sides before deciding. Fairness prevents resentment, which builds silently until it explodes.",
        },
        {
          heading: "Empathy",
          body: "Empathy seeks to understand others' feelings and experiences from their point of view. It asks, \"What might this feel like for them?\" Empathy does not mean agreeing with everything; it means taking others' experiences seriously. It builds understanding, softens hostility and opens the way to solutions.",
        },
        {
          heading: "Tolerance",
          body: "Tolerance accepts that others may think, believe or live differently, and that they have the right to do so within the law. Working peacefully with neighbours of a different faith, as the two neighbours in the story do, is tolerance in action. Tolerance allows diversity to coexist without demanding that everyone become the same.",
        },
        {
          heading: "Accountability",
          body: "Accountability means owning your actions and making amends when you cause harm. A sincere apology, followed by changed behaviour or repair, restores relationships that would otherwise break. Accountability repairs damage when it happens. Practised together, the six pillars make relationships resilient enough to survive disagreement.",
        },
      ],
      check: [
        "What are the six pillars of relational peace?",
        "Which pillar is shown by working peacefully with neighbours of a different faith?",
        "Which pillar will you practise deliberately this week?",
      ],
      insight: "Respect, honesty, fairness, empathy, tolerance and accountability make relationships resilient.",
    }),
    core({
      objectives: [
        "Recognise hypocrisy in broken promises, bias and double standards.",
        "Explain how hypocrisy destroys credibility.",
        "Explain how hypocrisy sparks resentment and conflict.",
      ],
      hook: "A community leader enforces market rules strictly on one group of traders, fining them for small violations. When his own friends break the same rules, he looks away. Everyone notices. Within months, the fined traders stop cooperating with anything he proposes.",
      sections: [
        {
          heading: "Broken promises",
          body: "Hypocrisy is professing values you do not practise. One of its most common forms is broken promises: commitments made to win support and then forgotten. Every broken promise teaches people that a leader's words cannot be trusted. Leaders who promise less and deliver what they promise build far more credibility than those who promise much and deliver little.",
        },
        {
          heading: "Bias",
          body: "Bias is favouring or disfavouring people because of who they are rather than what they have done. A leader who claims to serve everyone but consistently favours his own clan, church or political group is acting with bias. Those disfavoured notice quickly, even when the bias is never spoken aloud.",
        },
        {
          heading: "Double standards",
          body: "Double standards apply rules strictly to others but loosely to oneself or one's friends. The leader who fines one group of traders while ignoring his friends' violations is practising a double standard. Double standards are especially damaging because they are so visible: everyone can see the rule and everyone can see who escapes it.",
        },
        {
          heading: "Lost credibility and growing resentment",
          body: "Hypocrisy destroys credibility, because people stop believing words that are contradicted by actions. It also sparks resentment, a powerful fuel for conflict. When people feel deceived or treated unfairly, they may withdraw cooperation, protest or retaliate. Leaders who act consistently with the values they profess build trust that can carry communities through difficult times.",
        },
      ],
      check: [
        "What is hypocrisy, according to P2P 104?",
        "What is the likely effect of a leader applying rules differently to his friends?",
        "Where might you be applying a double standard without realising it?",
      ],
      insight: "Hypocrisy spends trust and buys resentment; consistency builds both credibility and peace.",
    }),
    core({
      objectives: [
        "Separate a person's dignity from the point of disagreement.",
        "Use calm, issue-focused language.",
        "Acknowledge the other person's perspective before giving your own.",
      ],
      hook: "At a parish meeting about where to build a new classroom, one member says, \"Only a fool would choose that site.\" The meeting collapses into insults. A week later, another member says, \"I understand your concern about the road. I see it differently, and here is why.\" This time, the meeting finds a solution.",
      sections: [
        {
          heading: "Separating dignity from the disagreement",
          body: "Disagreeing without disrespecting means separating the person's dignity from the point of disagreement. You can challenge an idea, a decision or a behaviour without insulting, mocking or dehumanising the person. The idea may be weak; the person still deserves respect. When disagreements become personal attacks, conflicts escalate quickly.",
        },
        {
          heading: "Focusing on issues",
          body: "Respectful disagreement focuses on issues rather than personalities. Instead of \"You are selfish\", it says, \"This plan seems to benefit one group more than others; can we look at that?\" Focusing on the issue keeps the conversation solvable, because issues can be changed, while attacks on character only make people defensive.",
        },
        {
          heading: "Calm language",
          body: "Calm language lowers the temperature. Avoid absolutes such as \"always\" and \"never\", labels such as \"fool\" or \"liar\" and a raised voice. Speak at a steady pace and choose words you would be comfortable having repeated publicly. Calm language does not weaken your point; it makes it more likely to be heard.",
        },
        {
          heading: "Acknowledging the other perspective",
          body: "Acknowledging the other person's view before giving your own shows respect and lowers defensiveness. \"I understand your concern. I see it differently, and here is why\" is a model of respectful disagreement. When disagreements remain respectful, they can lead to better understanding and better solutions. Peace leaders model this, showing that difference does not have to mean division.",
        },
      ],
      check: [
        "What does disagreeing without disrespecting mean?",
        "Which statement best shows respectful disagreement, and why?",
        "How would you rephrase a recent disagreement so it focused on the issue?",
      ],
      insight: "Challenge the idea, honour the person.",
    }),
    core({
      objectives: [
        "Translate abstract values into observable habits.",
        "Practise values at home, at work and in community meetings.",
        "Prefer small daily habits to occasional grand gestures.",
      ],
      hook: "A man says his values are respect, honesty and fairness. His family, colleagues and neighbours would struggle to say what those words look like in his daily behaviour. Values that cannot be seen cannot build trust.",
      sections: [
        {
          heading: "From abstract ideals to observable habits",
          body: "Living your values daily means translating abstract ideals into observable habits. Respect becomes greeting people warmly and listening without interrupting. Honesty becomes keeping promises and admitting mistakes. Fairness becomes giving everyone a chance to speak. Empathy becomes checking on people who are struggling. A value-to-habit translator, writing each value next to two or three specific behaviours, makes this concrete.",
        },
        {
          heading: "At home",
          body: "Home is where values are tested most often and most honestly. Living values at home might mean speaking respectfully to children and spouses, sharing household decisions fairly, apologising after losing your temper and listening to family members' concerns. Children who see values practised at home carry them into the next generation.",
        },
        {
          heading: "At work",
          body: "At work, values show in punctuality, honest reporting, fair treatment of colleagues and respect for people with less power. A supervisor who listens to junior staff, credits others' ideas and handles complaints fairly makes the workplace safer and more peaceful.",
        },
        {
          heading: "In community meetings",
          body: "In community meetings, values show in how you speak, listen and decide: allowing quieter voices to be heard, avoiding insults, following agreed procedures and keeping commitments made in the meeting. Consistent conduct in meetings builds a reputation for fairness that helps when disputes arise.",
        },
        {
          heading: "Small habits over grand gestures",
          body: "Small daily habits, repeated over time, have more power than occasional grand gestures. A single donation or speech is quickly forgotten; consistent respect, honesty and fairness are remembered. When others see your values consistently in action, trust grows and peace becomes part of your relationships' normal pattern.",
        },
      ],
      check: [
        "How do values become peace, according to the module?",
        "Why do daily habits matter more than occasional grand gestures?",
        "What habit will make one of your values visible this week?",
      ],
      insight: "Values become peace when they become habits others can see.",
    }),
  ],
  "P2P 105": [
    core({
      objectives: [
        "Distinguish negative peace from positive peace.",
        "Explain why silencing complaints delays bigger explosions.",
        "Aim for positive peace in your own context.",
      ],
      hook: "In one workplace, the manager punishes anyone who raises concerns. Complaints stop, and from the outside everything looks calm. Inside, resentment is building. A year later, half the staff walk out on the same day.",
      sections: [
        {
          heading: "Negative peace",
          body: "Negative peace is the absence of open violence or conflict. It may come from silencing complaints, suppressing protests, punishing critics or avoiding difficult issues. The workplace where the manager punishes concerns has negative peace: no open conflict, but no justice either. Negative peace can look stable, but it rests on fear or avoidance.",
        },
        {
          heading: "Positive peace",
          body: "Positive peace is the presence of justice, fairness, trust and wellbeing that allows people to live together in harmony. It comes from addressing the causes of tension: listening to complaints, correcting injustice and building relationships and systems that people trust. Positive peace is harder to build, but it lasts.",
        },
        {
          heading: "Silencing complaints delays explosions",
          body: "Silencing complaints without fixing unfairness only delays bigger explosions. Grievances that are ignored do not disappear; they grow, spread and wait for a trigger. When they finally erupt, the conflict is usually larger and more bitter than it would have been if the complaint had been heard early.",
        },
        {
          heading: "Working for positive peace",
          body: "Peace leaders aim for positive peace. They create safe ways for people to raise concerns, take complaints seriously, address injustice and build relationships across divides. A peace temperature check, asking whether people feel heard, treated fairly and safe to disagree, reveals whether a calm surface hides negative peace.",
        },
      ],
      check: [
        "What is the difference between negative peace and positive peace?",
        "What kind of peace exists where complaints are punished?",
        "Is the calm in your family, workplace or community negative or positive peace?",
      ],
      insight: "Real peace is not silence; it is the presence of justice, fairness and trust.",
    }),
    core({
      objectives: [
        "Describe conflict as natural friction.",
        "Identify competing interests, unmet needs, miscommunication and power imbalances as sources of conflict.",
        "See conflict as a signal of what needs attention.",
      ],
      hook: "Two brothers fight constantly over a family shop. Their mother thinks they simply dislike each other. In fact, one needs income for his children's school fees, the other feels his ideas are never heard and neither has ever said so clearly. The fight is a signal, not the problem itself.",
      sections: [
        {
          heading: "Conflict as natural friction",
          body: "Conflict is natural friction that happens in every family, workplace and community whenever people live and work together. Conflict in itself is not good or bad; what matters is how it is handled. Seeing conflict as natural removes shame and panic, and allows people to approach it calmly and constructively.",
        },
        {
          heading: "Competing interests",
          body: "Competing interests arise when people want different outcomes from the same situation: one brother wants to reinvest profits, the other wants to take them home. Interests are often legitimate on both sides. Naming them clearly is the first step to finding solutions that meet both.",
        },
        {
          heading: "Unmet needs",
          body: "Unmet needs, such as security, income, respect, recognition or belonging, often lie beneath conflict. A person whose need for respect is unmet may react angrily to a small comment. Addressing the need usually calms the conflict more effectively than arguing about the surface issue.",
        },
        {
          heading: "Miscommunication",
          body: "Miscommunication creates conflicts that need never have happened: messages misunderstood, intentions assumed, information missing. Many disputes ease once people simply clarify what they meant. Checking understanding, by asking \"What did you mean by that?\", prevents many unnecessary fights.",
        },
        {
          heading: "Power imbalances",
          body: "Power imbalances arise when one side has more money, status, authority or physical strength than the other. The weaker side may feel unheard or exploited, and the stronger side may not notice. Understanding power helps peace leaders protect vulnerable people and ensure fair processes. When we see conflict as a signal of these underlying causes, we can address them rather than only reacting to surface behaviour.",
        },
      ],
      check: [
        "How does P2P 105 describe conflict?",
        "What are four sources of conflict named in this lesson?",
        "Which source lies behind a conflict you are facing now?",
      ],
      insight: "Conflict is a signal; listen to what it is telling you.",
    }),
    core({
      objectives: [
        "Name the five root causes of everyday conflict.",
        "Recognise that most conflicts have more than one root cause.",
        "Use a conflict tree to separate symptoms from roots.",
      ],
      hook: "Two villages clash repeatedly over access to a single water point. Each fight is blamed on a different incident: a pushed child, a broken jerrycan, an insult. But the incidents are only symptoms. The roots run deeper.",
      sections: [
        {
          heading: "Competition over scarce resources",
          body: "Competition over scarce resources, such as land, water, grazing, jobs or money, sets people against each other. When there is not enough for everyone, every interaction becomes tense. The villages sharing one water point face this root cause most clearly. Responses may include sharing schedules, new water sources or fair allocation agreed by both sides.",
        },
        {
          heading: "Poor communication and misunderstandings",
          body: "Poor communication creates false assumptions: a delay is read as disrespect, silence as hostility, a rumour as fact. Misunderstandings multiply when groups rarely speak directly. Regular, direct communication between parties, ideally with a trusted facilitator, removes many conflicts at the root.",
        },
        {
          heading: "Clashing values and beliefs",
          body: "Clashing values and beliefs make people see the same issue very differently, for example on religion, gender roles, tradition or politics. These conflicts are hard because values feel non-negotiable. Peace leaders do not try to force agreement; they help people understand each other and agree on how to coexist respectfully.",
        },
        {
          heading: "Perceived injustice or exclusion",
          body: "Perceived injustice or exclusion, the sense that one group is treated unfairly or left out of decisions and benefits, produces deep anger and resentment. Even if the injustice is not intended, the perception must be taken seriously. Inclusive decision-making and transparent sharing of benefits address this root.",
        },
        {
          heading: "Unmet emotional needs",
          body: "Unmet emotional needs, such as respect, recognition and belonging, cause people to react strongly to small events. Most conflicts involve more than one root cause: a land dispute may involve scarce resources, historical injustice and unmet needs for respect. A conflict tree, with symptoms as leaves, issues as the trunk and causes as roots, helps leaders address what is really going on, not just visible symptoms.",
        },
      ],
      check: [
        "What are the five root causes of everyday conflict?",
        "Which root cause is most clearly present when two villages clash over one water point?",
        "Why is identifying root causes important before responding to conflict?",
      ],
      insight: "Treat the roots, not just the leaves, and conflicts stop growing back.",
    }),
    core({
      objectives: [
        "Recognise hidden resentment and its effects.",
        "Describe how unresolved conflict divides families and weakens communities.",
        "Identify warning signs of buried conflict and safe first steps.",
      ],
      hook: "Two branches of a family have not spoken for twelve years since a dispute over land. They attend the same church but sit apart. Their children are told not to play together. The original argument lasted an afternoon; its cost has lasted more than a decade.",
      sections: [
        {
          heading: "Hidden resentment",
          body: "Unresolved conflict rarely disappears. It goes underground as hidden resentment, which affects how people speak, cooperate and trust. Resentment colours every new interaction, so that small events trigger large reactions. Because it is hidden, it is often not addressed until it erupts.",
        },
        {
          heading: "Poisoned relationships",
          body: "Resentment poisons relationships slowly. Friends become cold, colleagues stop sharing information and neighbours stop helping each other. In institutions, unresolved conflict reduces teamwork and productivity. People spend energy avoiding each other instead of working together.",
        },
        {
          heading: "Divided families",
          body: "In families, unresolved conflict can lead to years of silence, division over inheritance or broken marriages. It is passed on to children, who inherit the hostility without knowing its cause. When family members have not spoken for years after a dispute, the ongoing costs are real, and safe steps to address it, such as a trusted mediator or elder, should be considered.",
        },
        {
          heading: "Weakened community cooperation",
          body: "In communities, unresolved conflict weakens cooperation: groups refuse to work together on roads, schools or security, and can erupt into violence when triggered. Peace leaders recognise warning signs of buried conflict, such as avoidance, gossip, coldness and sudden outbursts, and work to bring issues into the open safely. Where there is risk of violence, they involve local authorities early.",
        },
      ],
      check: [
        "What is a common cost of unresolved conflict?",
        "What warning signs suggest a conflict has been buried rather than resolved?",
        "What safe first step could address a long-standing conflict you know of?",
      ],
      insight: "The cost of silence usually grows larger than the cost of an honest conversation.",
    }),
    core({
      objectives: [
        "Recognise fight and flight reactions to conflict.",
        "Shift towards collaborative problem-solving.",
        "See how conflict handled well can strengthen relationships.",
      ],
      hook: "Two colleagues have clashed for months over workload. One argues loudly in every meeting; the other avoids the office whenever possible. Finally, they sit down together, list every task and agree on a clearer division. Their working relationship is now better than before the conflict began.",
      sections: [
        {
          heading: "Fight reactions",
          body: "Fight reactions are natural responses to threat: attacking, arguing, blaming or retaliating. They may feel powerful in the moment, but they usually provoke the other side to fight back harder. Fighting tends to escalate conflicts and damage relationships, even when the person fighting has a legitimate concern.",
        },
        {
          heading: "Flight reactions",
          body: "Flight reactions include avoiding, withdrawing, ignoring or giving in to keep the peace. They may feel safe, but they leave the underlying problem unresolved and often allow resentment to grow. Avoidance is sometimes wise, for example when there is a risk of violence, but as a habit it leaves conflicts to fester.",
        },
        {
          heading: "Collaborative problem-solving",
          body: "Collaborative problem-solving means understanding each side's needs and looking together for solutions that address them. The two colleagues who listed tasks and agreed a clearer division turned their conflict into an opportunity for growth. A useful image is \"turning the chairs\": instead of facing each other as opponents, both sides face the problem together.",
        },
        {
          heading: "Growth through conflict",
          body: "Handled collaboratively, conflict can lead to clearer communication, fairer systems and deeper trust. People learn about each other's needs, discover better ways of working and gain confidence that disagreements can be solved. Seeing conflict as an opportunity for growth changes how leaders approach it: with curiosity rather than fear.",
        },
      ],
      check: [
        "What shift does the module encourage in responding to conflict?",
        "Do you tend towards fight or flight, and what does it cost you?",
        "How could you turn the chairs in a current disagreement?",
      ],
      insight: "Face the problem together instead of facing each other as opponents.",
    }),
  ],
  "P2P 201": [
    core({
      objectives: [
        "Distinguish dialogue from debate and argument.",
        "Listen to understand rather than to win.",
        "Look for shared solutions in disagreement.",
      ],
      hook: "In every disagreement, a man focuses on proving his colleague wrong and scoring points. He often wins the argument. He also loses the relationship, and the problem they were arguing about is never solved.",
      sections: [
        {
          heading: "Debate",
          body: "Debate is a structured contest of arguments in which the goal is to win. It has a place in schools, parliaments and courts, where it sharpens thinking and tests ideas. But when debate becomes the way we handle everyday disagreements, every conversation becomes a contest with a winner and a loser.",
        },
        {
          heading: "Argument",
          body: "Argument, in everyday life, often becomes an attempt to prove the other person wrong or even to humiliate them. People interrupt, raise their voices and remember old grievances. Arguments may produce a winner, but they rarely produce understanding or solutions, and they often leave lasting hurt.",
        },
        {
          heading: "Dialogue",
          body: "Dialogue is a conversation in which people listen to understand and to discover shared solutions. Its purpose is understanding, not victory. Participants share their perspectives honestly, listen carefully and look for common ground. Dialogue does not require agreement, but it builds mutual respect and opens the way to solutions that work for everyone.",
        },
        {
          heading: "Shifting from debate to dialogue",
          body: "Shifting to dialogue starts with intention: \"I want to understand, not win.\" Practical steps include asking questions before making points, summarising the other view fairly and saying what you agree with before what you disagree with. The man who scores points would do better to listen to understand and look for shared solutions.",
        },
      ],
      check: [
        "How does dialogue differ from debate?",
        "What would you do differently to turn your next argument into dialogue?",
        "What is one question you could ask to understand someone you disagree with?",
      ],
      insight: "Debate seeks to win; dialogue seeks to understand and to solve together.",
    }),
    core({
      objectives: [
        "Give undivided attention.",
        "Suspend judgement and reflect back what you heard.",
        "Validate emotions to calm conflict.",
      ],
      hook: "A woman has complained for weeks that she was not consulted about a change at work. Nobody seems to hear her. Then a colleague says, \"So you're upset because you weren't consulted. Is that right?\" For the first time, she relaxes. The conflict begins to ease.",
      sections: [
        {
          heading: "Giving undivided attention",
          body: "Active listening begins with undivided attention: putting away the phone, facing the speaker and focusing fully on what they are saying. Divided attention tells people they are not important. Full attention tells them they matter, which often calms emotions before a single word is spoken in reply.",
        },
        {
          heading: "Suspending judgement",
          body: "Suspending judgement means listening to understand before forming conclusions. Most people start preparing their response, or deciding who is right, within seconds. Holding back judgement allows you to hear the whole story, including feelings and needs the speaker may not express directly.",
        },
        {
          heading: "Reflecting back what you heard",
          body: "Reflecting back means summarising the speaker's message to confirm understanding: \"So you're upset because you weren't consulted. Is that right?\" Reflection shows that you have listened, corrects misunderstandings early and helps the speaker clarify their own thoughts. It is one of the simplest and most powerful peacebuilding skills.",
        },
        {
          heading: "Validating emotions",
          body: "Validating emotions means acknowledging how the speaker feels, even if you see the situation differently: \"I can see this has been frustrating for you.\" Validation is not agreement; it is respect. People who feel heard become calmer, more open and more willing to listen in return. Many conflicts begin to ease simply because someone finally listens.",
        },
      ],
      check: [
        "What are the four parts of active listening?",
        "Why does active listening often reduce conflict?",
        "Who in your life needs to feel heard by you this week?",
      ],
      insight: "Many conflicts begin to ease the moment someone feels truly heard.",
    }),
    core({
      objectives: [
        "Replace attacks and generalisations with honest, non-blaming expression.",
        "Use the four steps of Nonviolent Communication.",
        "Turn a complaint into a clear, respectful request.",
      ],
      hook: "\"You always ignore me!\" Words like these are usually meant to express hurt. Instead, they produce defensiveness: \"No, I don't!\" The real need behind the words gets lost in the argument.",
      sections: [
        {
          heading: "Replacing attacks and generalisations",
          body: "Attacks and generalisations, such as \"You always…\", \"You never…\" or \"You are so selfish\", make the listener feel judged and push them to defend themselves. Nonviolent Communication (NVC) replaces them with honest, non-blaming expression. It keeps the honesty while removing the blame, so the message can actually be heard.",
        },
        {
          heading: "Observation",
          body: "The first step is observation: describing what happened without judgement or exaggeration. \"When I wasn't invited to the meeting\" is an observation; \"When you deliberately excluded me\" is a judgement. Clear observations give both people a shared starting point that is hard to dispute.",
        },
        {
          heading: "Feeling",
          body: "The second step is naming your feeling: \"I felt left out\", \"I felt anxious\" or \"I felt hurt\". Feelings describe your inner experience, not the other person's character. Saying \"I felt disrespected\" is closer to a judgement; \"I felt hurt\" is a feeling. Honest feelings invite empathy rather than defence.",
        },
        {
          heading: "Need",
          body: "The third step names the need behind the feeling: \"because I need to be included in decisions that affect my work\". Needs such as respect, inclusion, safety, rest and fairness are shared by everyone, which makes them easier to understand. Naming the need moves the conversation from blame to what would actually help.",
        },
        {
          heading: "Request",
          body: "The fourth step makes a specific, doable request: \"Would you be willing to include me next time?\" A request is not a demand; the other person can say no and discuss alternatives. A full NVC sentence might be: \"When the meeting started late, I felt anxious, because I need to manage my time. Would you be willing to start on time next week?\" NVC helps prevent escalation because it avoids blame and focuses on needs and solutions.",
        },
      ],
      check: [
        "What are the four steps of Nonviolent Communication?",
        "How would you rewrite \"You always ignore me!\" using NVC?",
        "What complaint of yours could become a clear request?",
      ],
      insight: "Say what you observed, felt and needed, then ask; honesty without blame can be heard.",
    }),
    core({
      objectives: [
        "Stay calm when views clash deeply.",
        "Approach differences with curiosity.",
        "Remain respectful while disagreeing strongly.",
      ],
      hook: "At a community dialogue after a tense election, supporters of rival parties sit in the same room for the first time. The air is heavy. Whether this meeting builds bridges or burns them depends less on who is right than on how people speak to each other.",
      sections: [
        {
          heading: "Deep differences",
          body: "Deep differences, whether political, religious, ethnic, generational or personal, touch identity and values, so disagreements feel threatening. People may fear that listening means betraying their group. Recognising this helps peace leaders approach such conversations with patience and care.",
        },
        {
          heading: "Staying calm",
          body: "Calm prevents emotions from taking over. Before and during difficult conversations, use regulation tools: breathe slowly, speak at a steady pace and take breaks when tension rises. A calm person helps others stay calm. If a conversation becomes threatening or unsafe, pause it and involve a facilitator or appropriate authority.",
        },
        {
          heading: "Being curious",
          body: "Curiosity seeks to understand why others think as they do. Open questions such as \"What experiences shaped your view?\" or \"What worries you most about this?\" reveal stories and fears behind positions. Sharing personal stories rather than abstract arguments helps people connect as human beings rather than as representatives of opposing groups.",
        },
        {
          heading: "Remaining respectful",
          body: "Respect honours others' dignity even when you strongly disagree. Avoid labels and stereotypes, acknowledge valid points and thank people for sharing honestly. The goal is not to convert others, but to understand them and find ways to coexist and cooperate. Communities that can talk across differences can solve problems together.",
        },
      ],
      check: [
        "Which approach helps when communicating across deep differences?",
        "What open question could you ask someone whose views differ sharply from yours?",
        "How will you keep a difficult conversation safe?",
      ],
      insight: "Stay calm, stay curious and stay respectful; understanding can grow even without agreement.",
    }),
    core({
      objectives: [
        "Set safe ground rules for dialogue.",
        "Ensure equal voice for all parties.",
        "Summarise common ground and guide towards mutual agreements.",
      ],
      hook: "A community dialogue about grazing land is underway, but one group is doing all the talking. The other group sits silently, arms folded. Unless the facilitator acts, the meeting will end with an agreement only one side believes in.",
      sections: [
        {
          heading: "Setting safe ground rules",
          body: "Facilitating constructive dialogue begins with safe ground rules, agreed at the start: one person speaks at a time, no insults or threats, what is shared stays respectful and everyone gets a turn. Ground rules make people feel safe enough to speak honestly. A good facilitator refers back to them gently whenever they are broken.",
        },
        {
          heading: "Ensuring equal voice",
          body: "Equal voice means every party has fair time to speak and be heard. When one group dominates, the facilitator should invite the quieter group to speak directly, perhaps by going around the circle or using a talking object. Women, youth and minorities may need particular encouragement to speak in some settings.",
        },
        {
          heading: "Summarising common ground",
          body: "As people speak, the facilitator listens for shared interests, such as safety for children, fair access to water or peace at the market, and summarises them aloud: \"It sounds as if everyone wants…\" Naming common ground reminds parties that they are not complete opponents and builds momentum towards agreement.",
        },
        {
          heading: "Guiding towards mutual agreements",
          body: "Finally, the facilitator guides the group towards mutual agreements: clear, practical next steps that each side accepts, with names and dates. Good facilitators stay neutral, keep the conversation respectful and help parties focus on interests rather than positions. Facilitation is a powerful peacebuilding skill for families, workplaces, schools and communities.",
        },
      ],
      check: [
        "What are the key steps in facilitating constructive dialogue?",
        "What should a facilitator do when one group dominates?",
        "Where could you facilitate a dialogue in your own community?",
      ],
      insight: "Safe rules, equal voice and named common ground turn tense meetings into agreements.",
    }),
  ],
};
