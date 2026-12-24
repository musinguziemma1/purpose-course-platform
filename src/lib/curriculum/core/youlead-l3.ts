import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** YouLead! · Level 3: the core teaching of each lesson, one section per strand of its topic or, for integration lessons, per quality. */
export const YOULEAD_CORE_3: Record<string, LessonCore[]> = {
  "YL 301": [
    core({
      objectives: [
        "Define leadership as influence rather than position.",
        "Explain how influence shapes attitudes, choices and outcomes.",
        "Contrast influence built on relationship and example with coercion.",
      ],
      hook: "In one office, a manager with a senior title is obeyed because people fear him. Down the corridor, a junior colleague with no title is the person everyone goes to for advice, and whose lead they follow. Which of them is really leading?",
      sections: [
        {
          heading: "Leadership is influence",
          body: "Leadership is influence: the capacity to affect what other people think, choose and do. A title gives authority, but authority is not the same as influence. The junior colleague whom others trust and follow is already leading, while the feared manager has power but limited real influence. Seeing leadership this way makes it available to everyone, whatever their age or position.",
        },
        {
          heading: "Attitudes, choices and outcomes",
          body: "Influence works at three levels. It shapes attitudes, such as whether a team feels hopeful or cynical. It shapes choices, such as whether people speak up, cut corners or keep going. And through those choices it shapes outcomes: results achieved, problems solved, people helped or harmed. Every interaction is an opportunity to influence for good or for harm, so the question is not whether you will influence others, but what kind of influence you will have.",
        },
        {
          heading: "Through relationship and example",
          body: "Lasting influence grows through relationship and example. People are influenced by those who know them, listen to them and treat them fairly, and by those whose actions match their words. A class prefect who keeps the rules she enforces, and who knows her classmates by name, gains a hearing that no badge could give her. Relationship opens the door; example proves you are worth following.",
        },
        {
          heading: "Rather than coercion",
          body: "Coercion is getting compliance through fear, threats or pressure. It may produce quick obedience, but it creates resentment, hidden resistance and people who do the minimum when the leader is not watching. Influence produces commitment: people act because they believe in the direction and trust the person leading. This is why responsible leaders rely on persuasion, example and service rather than intimidation.",
        },
      ],
      check: [
        "Why does YL 301 describe leadership as influence rather than position?",
        "What is the difference between coercion and genuine influence?",
        "Where do you already have influence, with or without a title?",
      ],
      insight: "You do not need a title to lead; you need trust, example and the choice to influence for good.",
    }),
    core({
      objectives: [
        "Explain why non-negotiable values are the foundation of leadership.",
        "Describe integrity, fairness, accountability and respect in practice.",
        "Write a personal foundation statement to guide hard decisions.",
      ],
      hook: "A youth leader is asked by a sponsor to report more participants than actually attended, \"just to keep the funding coming\". The pressure is real and the cause is good. What decides her answer is not the moment itself, but the foundation she built long before it.",
      sections: [
        {
          heading: "Values decided before the pressure",
          body: "The foundation of leadership is a small set of non-negotiable values that guide every decision, especially difficult ones. When pressure comes to cut corners, favour friends or hide mistakes, values provide the answer before the pressure arrives. Leaders without this foundation make whatever decision is popular or convenient at the time, and their inconsistency slowly erodes credibility.",
        },
        {
          heading: "Integrity",
          body: "Integrity means being the same person in private as in public, and telling the truth even when it costs you. It is refusing to falsify a report, keeping promises and admitting when you are wrong. Integrity is the value most tested by small temptations, such as a slightly inflated figure or a convenient excuse, and those small tests build or break a leader's reputation.",
        },
        {
          heading: "Fairness",
          body: "Fairness means applying the same standards to everyone, whether they are friends, strangers, supporters or critics. A leader who applies stricter rules to strangers than to her friends violates fairness, even if she never breaks a written rule. Fair leaders make decisions on merit and need, explain their reasons openly and correct unfairness when they discover it.",
        },
        {
          heading: "Accountability",
          body: "Accountability means accepting responsibility for your decisions and their results, and being willing to explain them to others. Accountable leaders report honestly, invite questions and do not shift blame when things go wrong. It turns values from private intentions into commitments that others can check.",
        },
        {
          heading: "Respect",
          body: "Respect means treating every person with dignity, regardless of age, background, status or opinion. It shows in how a leader listens, speaks about absent people and handles disagreement. Respect does not mean agreeing with everyone; it means disagreeing without humiliating. Teams led with respect speak more honestly, and honest teams make better decisions. Values-based leadership builds trust because people know what to expect from you.",
        },
      ],
      check: [
        "Which four values form the foundation of leadership in this lesson?",
        "Which value is violated when rules are applied more strictly to strangers than to friends?",
        "Which of the four values is most tested in your current situation?",
      ],
      insight: "A foundation is built before the storm; values decided in advance hold when pressure comes.",
    }),
    core({
      objectives: [
        "Define servant leadership.",
        "Contrast servant leadership with privilege-based leadership.",
        "Practise putting others' wellbeing and empowerment first.",
      ],
      hook: "After a long event, the team leader is the last to leave: stacking chairs, thanking volunteers and staying late to help a struggling teammate finish their report. Nobody is watching. This is what the heart of leadership looks like.",
      sections: [
        {
          heading: "Wellbeing first",
          body: "Servanthood is the heart of leadership. It means putting the wellbeing of those you serve ahead of your own status, comfort or privilege. Servant leaders notice when a teammate is overwhelmed, unwell or discouraged, and they respond. They ask, \"How can I help my team succeed?\" rather than \"How can my team serve me?\" Staying late to help a struggling team member succeed is a small but clear example.",
        },
        {
          heading: "Empowerment",
          body: "Serving people is not only helping them; it is helping them grow. Servant leaders empower others by sharing information, delegating real responsibility, coaching rather than controlling and celebrating others' success. The aim is a team that becomes more capable, confident and independent, not one that depends on the leader for everything.",
        },
        {
          heading: "Ahead of status, comfort and privilege",
          body: "Privilege-based leadership treats a position as a reward: the best seat, the first meal, the title on the door. Servant leadership treats a position as a responsibility. The difference shows in motive and fruit. Privilege-based leaders seek benefits for themselves and leave tired, resentful teams behind. Servant leaders seek growth for others and leave stronger people and communities behind.",
        },
        {
          heading: "Servanthood is not weakness",
          body: "Some people think servant leaders are pushovers. In reality, servant leadership requires strength, humility and courage. It takes strength to hold high standards while caring for people, humility to do unglamorous tasks and courage to make hard decisions for the team's good rather than your own popularity. A servant leader still leads; they simply lead by lifting others.",
        },
      ],
      check: [
        "What is servant leadership?",
        "How does servant leadership differ from privilege-based leadership in motive and fruit?",
        "What is one way you could serve your team this week?",
      ],
      insight: "The heart of leadership asks, \"How can I help my team succeed?\"",
    }),
    core({
      objectives: [
        "Examine why you want to lead.",
        "Distinguish healthy motives from unhealthy ones.",
        "Align private character with public service so that credibility endures.",
      ],
      hook: "Two candidates run for student council. One wants to fix the broken water points and get students a voice in decisions. The other wants the recognition, the access to resources and the photo on the notice board. Both give good speeches. Their motives will show within a year.",
      sections: [
        {
          heading: "Why do you want to lead?",
          body: "The motives of leadership are the reasons behind wanting to lead. Asking this question honestly is uncomfortable, because most of us have mixed motives. We may genuinely want to serve while also enjoying attention. Mixed motives are normal; unexamined motives are dangerous, because they quietly steer decisions when no one is watching.",
        },
        {
          heading: "Healthy and unhealthy motives",
          body: "Healthy motives include a desire to serve, to solve real problems and to help others grow. Unhealthy motives include a desire for power, recognition, wealth or control for its own sake. A candidate who wants to lead mainly for recognition and access to resources has unhealthy motives that need examination and purification, so that credibility can endure.",
        },
        {
          heading: "Aligning private character with public service",
          body: "Credibility depends on alignment between who you are in private and how you present yourself in public. Leaders whose private motives contradict their public image eventually lose trust when the truth emerges, as it usually does. Aligning motives means checking regularly whether your choices serve the people you lead or mainly yourself, and correcting course when they do not.",
        },
        {
          heading: "Keeping motives healthy",
          body: "Motives need regular examination, not a single check. Practical habits help: journaling about why you made a decision, asking a trusted mentor to challenge you, being transparent about benefits you receive and noticing when you feel jealous of others' success. Inviting others to hold you accountable keeps leadership healthy and protects the trust that makes influence possible.",
        },
      ],
      check: [
        "Why should leaders examine their motives regularly?",
        "What is the difference between a healthy and an unhealthy motive for leading?",
        "What is your strongest motive for wanting to lead, and who could help you examine it?",
      ],
      insight: "Credibility endures when private motives match public service.",
    }),
    core({
      objectives: [
        "Apply the definition, foundation, heart and motives of leadership to one dilemma.",
        "Decide transparently when personal interest competes with service.",
        "Identify the values that should guide such decisions in future.",
      ],
      hook: "A team leader is offered a personal benefit, such as a paid trip or a gift from a supplier, that would quietly disadvantage her team or the people she serves. No rule clearly forbids it, and no one would find out. Four questions from this module reveal what kind of leader she is becoming.",
      sections: [
        {
          heading: "Definition: what influence will this have?",
          body: "If leadership is influence, every decision teaches the team something. Accepting a benefit at the team's expense teaches that leaders look after themselves first. Declining it, or handling it openly, teaches that leaders can be trusted. Ask: if my team knew about this, what would it do to their attitudes and choices?",
        },
        {
          heading: "Foundation: which values apply?",
          body: "Integrity asks whether she could explain the decision openly. Fairness asks whether the benefit disadvantages others. Accountability asks whether she would report it honestly. Respect asks whether it honours the people she serves. When the values point the same way, the decision is clearer than it first seemed.",
        },
        {
          heading: "Heart: whose wellbeing comes first?",
          body: "Servant leadership puts the wellbeing and empowerment of the team ahead of personal comfort or privilege. Asking \"How does this affect the people I serve?\" shifts the focus from what she gains to what they lose. Often the servant choice is to decline the benefit or redirect it towards the team.",
        },
        {
          heading: "Motives and the roundtable",
          body: "Why does she want the benefit? Recognition, comfort and access are understandable desires, but if they are driving the decision, they need examining. The response that best reflects YL 301 is to decline the benefit or address it transparently, guided by integrity, fairness and servanthood. In the roundtable, you will explore a realistic dilemma where personal interest competes with service. Peers will challenge your reasoning, and you will leave with a clearer sense of the values that should guide such decisions.",
        },
      ],
      check: [
        "Which four questions from YL 301 help you decide when personal interest competes with service?",
        "Why is transparency important when a leader is offered a personal benefit?",
        "What dilemma of your own will you bring to the roundtable?",
      ],
      insight: "When self and service compete, choose the response you could explain openly to the people you serve.",
    }),
  ],
  "YL 302": [
    core({
      objectives: [
        "Own results without excuses.",
        "Practise transparency and honest progress reporting.",
        "Learn openly from mistakes.",
      ],
      hook: "After a fundraising event loses money, one leader blames the weather, the venue and two volunteers. Another tells the team, \"The planning was my responsibility. Here is what I have learned and how we will improve.\" Only one of them will be trusted with the next event.",
      sections: [
        {
          heading: "Owning results without excuses",
          body: "Accountability in leadership starts with owning results, good or bad, without excuses. Excuses may contain some truth, since weather and venues do cause problems, but leaders focus on what was within their responsibility and what they will do differently. Saying \"This was my responsibility\" does not mean taking all the blame; it means refusing to hide behind others.",
        },
        {
          heading: "Welcoming transparency",
          body: "Accountable leaders welcome transparency rather than fearing it. They share budgets, decisions and reasons openly, invite questions and surface problems early so that they can be solved. Hiding problems usually makes them bigger. When a leader is transparent, the team feels trusted and is more likely to be honest in return.",
        },
        {
          heading: "Reporting progress honestly",
          body: "Regular, honest progress reports keep everyone aligned: what was planned, what was done, what is behind and what help is needed. An honest report that says \"We are two weeks behind\" is far more useful than a cheerful report that hides the delay. Progress reports turn accountability from a vague promise into a visible habit.",
        },
        {
          heading: "Learning openly from mistakes",
          body: "Every leader makes mistakes. Accountable leaders learn from them openly, naming the mistake, what caused it and what will change. This builds trust and improves performance, because teams feel safe to admit their own mistakes and learn. When leaders shift blame instead, teams become fearful, hide problems and stop learning.",
        },
      ],
      check: [
        "What does accountability in leadership involve?",
        "Why do teams stop learning when leaders shift blame?",
        "What progress could you report more honestly this week?",
      ],
      insight: "Owning mistakes openly makes it safe for everyone to learn.",
    }),
    core({
      objectives: [
        "Move from solo heroism to collaborative synergy.",
        "Build trust and shared goals in a team.",
        "Practise collective responsibility.",
      ],
      hook: "A youth leader insists on doing every task herself: the posters, the budget, the speeches. She is exhausted, and her team feels unused. Talented people are standing by, waiting to be asked.",
      sections: [
        {
          heading: "From solo heroism",
          body: "Solo heroism is the belief that you must do everything yourself to make sure it is done well. It feels responsible, but it exhausts the leader, wastes the team's gifts and limits what can be achieved. It also leaves the work fragile: when the hero is ill or leaves, everything stops. Moving beyond solo heroism is a sign of leadership maturity, not weakness.",
        },
        {
          heading: "To collaborative synergy",
          body: "Collaborative synergy happens when a team achieves more together than its members could separately. Different strengths, ideas and perspectives combine: the creative member designs, the organised member plans, the confident member speaks. The leader's role shifts from doing everything to bringing people together and helping them work well as one.",
        },
        {
          heading: "Trust",
          body: "Synergy depends on trust. Team members must trust that others will do their part, that mistakes will be handled fairly and that honest opinions are welcome. Leaders build trust by keeping their own commitments, recognising each person's contribution, encouraging open communication and treating everyone fairly.",
        },
        {
          heading: "Shared goals and collective responsibility",
          body: "A team needs a clear shared goal that everyone understands and cares about. With it, people coordinate naturally; without it, they pull in different directions. Collective responsibility means the team shares both credit and responsibility: successes are celebrated together, and problems are solved together rather than blamed on one person. A simple team charter of goals, roles and agreements makes this concrete.",
        },
      ],
      check: [
        "What is collaborative synergy?",
        "Why does solo heroism limit what a team can achieve?",
        "What task could you share with a teammate this week?",
      ],
      insight: "Together, a trusting team achieves what no single hero can.",
    }),
    core({
      objectives: [
        "Distinguish genuine passion from hype.",
        "Explain how passion fuels resilience.",
        "Use passion to spark commitment in teammates.",
      ],
      hook: "Through a long, difficult year of setbacks, one leader's quiet conviction keeps volunteers coming back each week. It is not loud speeches. It is the obvious, steady belief that the work matters.",
      sections: [
        {
          heading: "Genuine enthusiasm and conviction",
          body: "Passion in leadership is genuine enthusiasm and conviction about a cause, vision or mission. It grows from purpose and values: you care deeply because you know why the work matters and whom it serves. Passion is visible in how leaders talk about their work, how they prepare and how they persevere.",
        },
        {
          heading: "Passion, not hype",
          body: "Passion is different from hype. Hype is loud but shallow: big promises, exciting slogans and energy that fades as soon as things get hard. Genuine passion is rooted in purpose and values and is sustained over time. It may be quiet, but it is consistent. Teams can tell the difference quickly, and they trust passion far more than hype.",
        },
        {
          heading: "Fuel for resilience",
          body: "Passion fuels resilience. When funding falls through, volunteers leave or plans fail, passionate leaders keep going because their commitment is anchored in why the work matters, not in how easy it is. Leaders cultivate this by staying connected to their purpose and to the people they serve, for example by visiting beneficiaries or rereading why they started.",
        },
        {
          heading: "Sparking commitment in others",
          body: "Passion is contagious. When teammates see a leader's genuine belief, they are inspired to commit more deeply themselves. Leaders spark commitment by sharing stories of impact, connecting each person's task to the bigger purpose and celebrating progress. Passion shared in this way turns a group of volunteers into a committed team.",
        },
      ],
      check: [
        "How does genuine passion differ from hype?",
        "How does passion fuel resilience?",
        "What reminds you why your work matters?",
      ],
      insight: "Genuine passion is rooted in purpose and lasts when hype has faded.",
    }),
    core({
      objectives: [
        "Face uncomfortable truths.",
        "Resist peer and corrupt pressure.",
        "Take decisive action despite uncertainty.",
      ],
      hook: "A team member has been falsifying attendance records to make the programme look more successful. Everyone suspects it; no one says anything. Silence would be easier. Courage would be better.",
      sections: [
        {
          heading: "Facing uncomfortable truths",
          body: "Courage in leadership begins with facing uncomfortable truths: that a project is failing, that a teammate is underperforming or that you have made a mistake. Avoiding the truth may feel kinder in the short term, but problems grow in silence. Courageous leaders name reality honestly and respectfully so that it can be addressed.",
        },
        {
          heading: "Resisting peer and corrupt pressure",
          body: "Pressure to go along with wrongdoing can come from friends, colleagues or people in authority. It might be pressure to falsify a report, accept a bribe or cover for a friend. Refusing to falsify a report even when instructed is an example of courage. When a team member is falsifying records, courageous leadership means addressing it honestly and respectfully and correcting the records.",
        },
        {
          heading: "Decisive action despite uncertainty",
          body: "Leaders rarely have complete information. Courage means making the best decision you can with the information available, rather than waiting forever. Courageous leaders are not reckless: they gather wisdom, consider consequences and then act on their values. If you face threats or danger in resisting wrongdoing, seek support from trusted leaders or proper authorities.",
        },
        {
          heading: "Courage protects every other quality",
          body: "Integrity, fairness, servanthood and passion all give way under pressure without courage. A leader may value honesty but stay silent about fraud because speaking up is frightening. This is why courage protects all other leadership qualities, as well as the team, the mission and the leader's integrity.",
        },
      ],
      check: [
        "What are three forms of courage in leadership?",
        "Why does courage protect all other leadership qualities?",
        "What uncomfortable truth do you need to address?",
      ],
      insight: "Without courage, every other leadership quality gives way under pressure.",
    }),
    core({
      objectives: [
        "Apply accountability, teamwork, passion and courage to one team challenge.",
        "Develop a Team Accountability & Courage Action Plan.",
        "Commit to follow-through reviewed by your accountability partner.",
      ],
      hook: "Your team's project is three weeks behind schedule. Morale is low, and you have discovered that one teammate is cutting corners to catch up. Four qualities from this module will decide whether the team recovers or falls apart.",
      sections: [
        {
          heading: "Accountability",
          body: "Will you own the situation honestly? Start by telling the team and any sponsors the truth about the delay, without excuses, and by naming your own part in it. Then set up a simple, honest progress report so that everyone can see whether recovery is working.",
        },
        {
          heading: "Teamwork",
          body: "Will you rally the team around shared goals? Instead of trying to rescue the project alone, bring the team together, agree on what must be achieved and redistribute tasks according to strengths. Collective responsibility means the recovery belongs to everyone, not to one exhausted hero.",
        },
        {
          heading: "Passion",
          body: "Will you remind everyone why the project matters? When morale is low, reconnecting the team with the people the project serves can restore energy. Share a story of impact or invite a beneficiary to speak. Genuine passion, not hype, helps the team persevere through the hard weeks ahead.",
        },
        {
          heading: "Courage and the roundtable",
          body: "Will you address the corner-cutting directly? A respectful, private conversation that names the behaviour, explains its risks and agrees on a correction protects the project's integrity. In the roundtable, you will develop a Team Accountability & Courage Action Plan for a real or realistic situation. Peers will challenge and refine your plan, and your accountability partner will review your follow-through over the coming weeks.",
        },
      ],
      check: [
        "How do accountability, teamwork, passion and courage work together in a team challenge?",
        "What would you say first to a teammate who is cutting corners?",
        "What situation will your Team Accountability & Courage Action Plan address?",
      ],
      insight: "Teams recover when leaders own the truth, share the load, renew the why and face problems directly.",
    }),
  ],
  "YL 303": [
    core({
      objectives: [
        "Listen deeply before speaking.",
        "Share vision, expectations and feedback with clarity.",
        "Communicate with respect and empathy.",
      ],
      hook: "A leader announces a major change to the team's schedule without asking anyone first. Within a week there is confusion, resentment and two volunteers have quit. The idea was not bad. The communication was.",
      sections: [
        {
          heading: "Listening deeply before speaking",
          body: "Effective leadership communication begins with listening deeply before speaking. Leaders who listen understand their team's concerns, ideas and needs, and often discover problems or solutions they would otherwise miss. Deep listening means giving full attention, asking questions and summarising what you heard before responding. Had the leader in the story consulted the team first, the change could have been shaped together.",
        },
        {
          heading: "Sharing vision, expectations and feedback",
          body: "After listening, leaders share three things. Vision tells people where the team is going and why. Expectations tell each person what is required of them and by when. Feedback tells them how they are doing. Teams that lack any of these become confused, frustrated or complacent. Good leaders communicate all three regularly, not only once.",
        },
        {
          heading: "Clarity",
          body: "Clarity means people understand the message the way you intended. Vague instructions such as \"sort out the event\" create confusion; clear ones say what, who, when and why. A simple check, asking someone to repeat back what they understood, catches misunderstandings early. Clear communication prevents wasted effort and conflict.",
        },
        {
          heading: "Respect and empathy",
          body: "How you communicate matters as much as what you communicate. Respectful communication avoids humiliation, sarcasm and public criticism. Empathetic communication considers how the message will feel to the listener, especially when it is difficult. Feedback delivered with respect and empathy is more likely to be heard and acted on. Harsh feedback or silence creates misunderstanding and frustration.",
        },
      ],
      check: [
        "Where does effective leadership communication begin?",
        "What three things do leaders share after listening?",
        "How could you make your next instruction clearer?",
      ],
      insight: "Listen first, then speak with clarity, respect and empathy.",
    }),
    core({
      objectives: [
        "Identify your sweet spot as a leader.",
        "Admit your blind spots and seek help.",
        "Empower teammates to work in their strengths.",
      ],
      hook: "A visionary leader is brilliant at inspiring people but struggles with planning and deadlines. Instead of pretending, she asks a detail-oriented teammate to manage the timeline. The project runs better than any she has led before.",
      sections: [
        {
          heading: "Knowing your sweet spot",
          body: "Your sweet spot is the area where your skills, passion and energy combine, where you contribute best. It might be inspiring people, organising details, solving problems or building relationships. Knowing your sweet spot lets you invest your time where you add the most value. Feedback from others and noticing what energises you help you find it.",
        },
        {
          heading: "Admitting your blind spots",
          body: "Blind spots are areas where you are weak or unaware of your weakness. Every leader has them. Admitting them is not a failure; it is self-awareness that allows you to seek help and avoid predictable mistakes. Leaders who pretend to be good at everything make poor decisions in their weak areas and lose credibility when the gaps show.",
        },
        {
          heading: "Empowering teammates to shine",
          body: "Leaders identify and empower their teammates' strengths. When people work in their areas of strength, they are more engaged, productive and confident. A team strengths map, listing each person's strengths and matching them to tasks, helps leaders assign work wisely. The visionary leader in the story used her own strength and empowered a teammate's strength at the same time.",
        },
        {
          heading: "Strengths make a stronger team",
          body: "No single person has every strength a team needs. Leaders who try to do everything themselves, or who ignore others' strengths, limit the team's potential. Leaders who combine strengths deliberately build teams where weaknesses are covered and gifts are multiplied, and everyone grows in confidence.",
        },
      ],
      check: [
        "What do the terms sweet spot and blind spot mean?",
        "Why should leaders admit their blind spots?",
        "Which teammate's strength could you empower more?",
      ],
      insight: "Lead from your strengths, admit your gaps and let others shine.",
    }),
    core({
      objectives: [
        "Model punctuality, integrity, humility and hard work.",
        "Close the gap between words and deeds.",
        "Explain why example is more influential than instruction.",
      ],
      hook: "A team leader constantly reminds everyone to be on time, yet often arrives late herself. Slowly, the team starts arriving late too. No one says anything. They simply follow what she does, not what she says.",
      sections: [
        {
          heading: "Being the first",
          body: "Example in leadership means being the first to model the behaviour you expect. If you want punctuality, arrive first. If you want hard work, work hard. If you want honesty, admit your mistakes. People watch what leaders do far more closely than they listen to what leaders say, so a leader's behaviour sets the real standard for the team.",
        },
        {
          heading: "Punctuality, integrity, humility and hard work",
          body: "Four behaviours are especially visible. Punctuality shows respect for others' time. Integrity shows that the rules apply to the leader too. Humility shows in doing unglamorous tasks and accepting feedback. Hard work shows commitment to the mission. When leaders model these consistently, teams adopt them naturally, without constant reminders.",
        },
        {
          heading: "Closing the gap between words and deeds",
          body: "The gap between what leaders say and what they do is where credibility is lost. A leader who demands punctuality but arrives late loses credibility, and standards decline. Closing the gap means checking your own behaviour against your instructions, and fixing the inconsistency before asking others to change.",
        },
        {
          heading: "Why example beats instruction",
          body: "Leading by example is more influential than giving instructions because it demonstrates credibility and shows what is possible. Instructions tell people what to do; example shows them that it can be done and that the leader believes in it. An example pledge, a written commitment to model specific behaviours, helps leaders stay consistent.",
        },
      ],
      check: [
        "Why is leading by example more influential than giving instructions?",
        "What happens to a team when a leader's words and deeds do not match?",
        "Which behaviour will you model first, starting this week?",
      ],
      insight: "Your team follows what you do far more than what you say.",
    }),
    core({
      objectives: [
        "Protect team focus from busywork.",
        "Recognise and prevent mission drift.",
        "Concentrate energy on the vital few actions.",
      ],
      hook: "A youth team spends most of its meetings writing reports nobody reads and planning events nobody asked for. A year later, its main goal of helping young people find work has barely moved. Everyone was busy. Little was achieved.",
      sections: [
        {
          heading: "Busywork",
          body: "Busywork is activity that feels productive but does not advance the mission: endless meetings, unnecessary reports, perfecting details that do not matter. It is attractive because it is easier than the hard, important work. Leaders protect their team's focus by questioning activities and asking, \"Does this move us towards our goal?\"",
        },
        {
          heading: "Mission drift",
          body: "Mission drift is the slow movement away from a team's core purpose. It happens gradually, as the team takes on new projects, follows funding or responds to pressure, until it is doing many things unrelated to why it began. Regular review of activities against the mission helps leaders catch drift early and steer back.",
        },
        {
          heading: "The vital few",
          body: "Leaders concentrate energy on the vital few actions that drive real results. For a youth employment team, that might be skills training, employer connections and mentoring, not reports and ceremonies. Identifying the vital few requires clarity about the mission and the courage to say no to distractions, even good ones.",
        },
        {
          heading: "Maintaining priorities",
          body: "Priorities must be maintained, not just set. This requires communication, so the team knows what matters most, and discipline, so that urgent noise does not take over. A regular vital-few review, asking what we did, what moved the mission and what we should stop, keeps the team focused and its energy where it counts.",
        },
      ],
      check: [
        "What is the difference between busywork and mission drift?",
        "How do leaders identify the vital few actions?",
        "What activity should your team stop or reduce?",
      ],
      insight: "Focus on the vital few, and say no to the busy many.",
    }),
    core({
      objectives: [
        "Apply communication, strengths, example and priorities to a challenging assignment.",
        "Create a Team Alignment & Personal Example Pledge.",
        "Identify gaps with help from peers.",
      ],
      hook: "Your team has a demanding project and a tight deadline. People are unsure what is expected, some are working on tasks that do not suit them and the to-do list keeps growing. Four leadership qualities can turn this confusion into alignment.",
      sections: [
        {
          heading: "Communication",
          body: "Have you listened to the team and clarified expectations? Start by hearing concerns and ideas, then share the vision, each person's responsibilities and the timeline clearly. Check understanding by asking people to repeat back their part. Clear, respectful communication prevents most of the confusion that slows teams down.",
        },
        {
          heading: "Strengths",
          body: "Is each person working in their area of strength? Map the team's strengths and reassign tasks where needed, so that the organiser plans, the creative designs and the confident speaker presents. Admit your own blind spots and ask for help where you need it.",
        },
        {
          heading: "Example",
          body: "Are you modelling the effort and attitude you expect? If you want commitment, be the first to arrive and the last to give up. If you want honesty about problems, admit your own. Under deadline pressure the team watches the leader closely, so your example sets the standard more powerfully than any instruction.",
        },
        {
          heading: "Priorities and the roundtable",
          body: "Is the team focused on the vital few actions? Cut busywork and resist drift so that energy goes where results come from. In the roundtable, you will apply these four qualities to a challenging assignment, real or realistic. Peers will help you identify gaps and refine your approach, and you will create a Team Alignment & Personal Example Pledge, reviewed by your accountability partner.",
        },
      ],
      check: [
        "Which approach best guides a team through a challenging assignment?",
        "Which of the four qualities is weakest in your current team?",
        "What will you commit to in your Personal Example Pledge?",
      ],
      insight: "Aligned teams are built by clear communication, matched strengths, visible example and focused priorities.",
    }),
  ],
  "YL 304": [
    core({
      objectives: [
        "See beyond present limitations.",
        "Paint a clear, inspiring picture of a better future.",
        "Use vision to unite others.",
      ],
      hook: "A youth group meets every week but seems to drift: plenty of talk, little direction. Then a leader describes a clear picture of what they could achieve together within two years. Suddenly, people start showing up early.",
      sections: [
        {
          heading: "Seeing beyond present limitations",
          body: "Vision begins with seeing beyond present limitations, such as lack of money, experience or support, to what could be. It does not ignore reality; it refuses to let current problems be the final word. Leaders with vision ask, \"What would be possible if we worked together?\" rather than \"What is wrong with our situation?\"",
        },
        {
          heading: "A clear, inspiring picture",
          body: "A vision must be clear enough to picture and inspiring enough to care about. \"Improve the community\" is vague. \"In two years, every young person in our parish has access to a skills club and a mentor\" is specific and compelling. A good vision describes the better future in concrete terms, so people can see it and know when they are getting closer.",
        },
        {
          heading: "Uniting others",
          body: "Vision unites people around a shared direction. Without vision, teams drift, argue over details or lose motivation. With a shared vision, people align their efforts, persevere through difficulty and make sacrifices willingly. Leaders communicate vision repeatedly and connect daily work to the bigger picture, so that every task feels part of something meaningful.",
        },
      ],
      check: [
        "What is vision in leadership?",
        "What makes a vision clear and inspiring rather than vague?",
        "What better future could you describe for your community?",
      ],
      insight: "A clear vision turns a drifting group into a united team.",
    }),
    core({
      objectives: [
        "Develop leadership through daily preparation and reflection.",
        "Learn through mentorship.",
        "Use small assignments as training grounds.",
      ],
      hook: "A young person dreams of leading a large organisation one day, but turns down every chance to lead a small project now: \"It's not important enough.\" When the big opportunity arrives, they are not ready for it.",
      sections: [
        {
          heading: "Daily preparation",
          body: "Leadership mastery grows through daily preparation: thinking ahead before meetings, decisions and conversations. What is the goal? Who needs to be involved? What might go wrong? Leaders who prepare make better decisions and handle surprises more calmly. Preparation turns ordinary days into practice sessions.",
        },
        {
          heading: "Reflection",
          body: "Reflection means reviewing what happened: what went well, what could improve and what you learned. A short leadership practice log, written after meetings or events, turns experience into growth. Without reflection, people repeat the same mistakes for years; with it, every experience teaches something.",
        },
        {
          heading: "Mentorship",
          body: "Mentorship accelerates learning through other people's experience. A mentor can help you avoid mistakes, see blind spots and grow faster than trial and error allows. Seek mentors who lead with integrity, ask them specific questions and act on their advice. Later, become a mentor yourself, because teaching others deepens your own learning.",
        },
        {
          heading: "Small assignments as training grounds",
          body: "Small assignments are training grounds. Leading a meeting, a study group or a small project builds skills that prepare you for larger responsibilities. Leaders who practise consistently grow steadily; those who wait for big opportunities often find themselves unprepared when they arrive. Treat every small responsibility as practice for the future you are preparing for.",
        },
      ],
      check: [
        "How is leadership mastery developed, according to YL 304?",
        "Why are small assignments important?",
        "What small assignment could you take on this month?",
      ],
      insight: "Practise now in small things, and you will be ready for big ones.",
    }),
    core({
      objectives: [
        "Measure success by lives uplifted, problems solved and communities strengthened.",
        "Keep attention on the people you serve rather than personal status.",
        "Define real outcomes for your own work.",
      ],
      hook: "At the end of a year, one youth programme proudly reports the number of ceremonies held and photos published. Another reports how many young people found jobs through its training. Both were busy. Only one can show it made a difference.",
      sections: [
        {
          heading: "Lives uplifted",
          body: "The first measure of leadership is people: whose lives are better because of your leadership? This might be students who passed exams after tutoring, young mothers who started businesses or teenagers who stayed out of trouble because of a mentoring club. Leaders who focus on lives uplifted keep their attention on the people they serve.",
        },
        {
          heading: "Problems solved",
          body: "Making a difference means solving real problems, not just discussing them. A broken water point repaired, a dangerous road made safer or a conflict resolved are concrete results. Leaders ask, \"Will this help people?\" rather than \"Will this help me?\" and they measure progress by problems actually solved.",
        },
        {
          heading: "Communities strengthened",
          body: "Beyond individual lives and problems, leadership can strengthen whole communities: building trust, creating lasting groups and institutions and equipping others to lead. A youth club that trains new leaders who start their own clubs makes a difference that outlasts its founder.",
        },
        {
          heading: "Rather than personal status",
          body: "Success is not measured by titles, wealth, photos or fame. The number of young people who found jobs through a programme reflects making a difference far better than the leader's media profile. Leaders who make a difference celebrate real outcomes more than personal recognition, and they set clear impact measures so that progress can be seen.",
        },
      ],
      check: [
        "How should leadership success be measured?",
        "Why are personal status and titles poor measures of leadership?",
        "What outcome will show that your work is making a difference?",
      ],
      insight: "Measure your leadership by the lives, problems and communities it changes.",
    }),
    core({
      objectives: [
        "Offer realistic optimism in hard times.",
        "Encourage people who are discouraged.",
        "Provide practical pathways forward.",
      ],
      hook: "After a flood damages homes and a school, one leader tells the community, \"Don't worry, everything will be fine.\" Another says, \"This loss is real and painful. Here are the first three steps we will take together to rebuild.\" Only the second message gives real hope.",
      sections: [
        {
          heading: "Realistic optimism",
          body: "Hope in leadership begins with realistic optimism: acknowledging real problems honestly while believing that improvement is possible. It is neither denial nor despair. Realistic optimism says, \"This is hard, and we can still make progress.\" People trust leaders who name difficulties honestly far more than leaders who pretend everything is fine.",
        },
        {
          heading: "Encouragement",
          body: "Encouragement lifts people's spirits when they are discouraged. It means noticing effort, celebrating small wins, reminding people of their strengths and standing with them in difficulty. Encouragement is especially important in crisis, when people may feel helpless. A leader's presence and steady words can restore courage to a whole community.",
        },
        {
          heading: "Practical pathways forward",
          body: "Hope needs a path. Practical pathways give people concrete steps they can take: who will do what, where to go for help and what will happen first. Telling people \"everything will be fine\" without a plan can feel dismissive. Three clear first steps turn hope from a feeling into action.",
        },
        {
          heading: "Hope that sustains",
          body: "Genuine hope combines honest acknowledgement of difficulty with credible steps forward. It is not empty positivity. Leaders who communicate hope well help communities persevere through hard times, because people can see both the reality of the problem and a way through it.",
        },
      ],
      check: [
        "What is genuine hope in leadership?",
        "Why can \"everything will be fine\" feel dismissive?",
        "How would you offer hope in three steps to someone you know?",
      ],
      insight: "Real hope names the problem honestly and shows the next step.",
    }),
    core({
      objectives: [
        "Apply vision, practice, making a difference and hope to a community challenge.",
        "Develop a 90-Day Community Impact Initiative Plan.",
        "Move from planning to action with accountability.",
      ],
      hook: "Youth unemployment is one of the hardest challenges in many communities. It can feel too big for any one young leader. But four qualities from this module, combined in a 90-day plan, can turn concern into real impact.",
      sections: [
        {
          heading: "Vision",
          body: "What better future can you describe? Start with a clear, inspiring picture, such as \"In one year, thirty young people in our area have gained skills and found work or started businesses.\" A specific vision unites others and gives your 90 days a direction everyone can understand.",
        },
        {
          heading: "Practice",
          body: "What preparation and small steps will build your capacity? Identify mentors who can advise you, skills you need to develop and small first actions, such as a pilot skills session or a meeting with local employers. Plan time to reflect after each step, recording what worked and what to improve.",
        },
        {
          heading: "Making a difference",
          body: "What outcomes will show real impact? Define measurable results: young people trained, mentors matched, jobs or businesses started. Measuring outcomes, rather than activities or publicity, keeps the initiative focused on lives uplifted and problems solved.",
        },
        {
          heading: "Hope and the roundtable",
          body: "How will you encourage those affected and offer practical pathways? Plan regular encouragement, celebrate small wins and give participants clear next steps. In the roundtable, you will develop a 90-Day Community Impact Initiative Plan. Peers will refine your vision, test your plan and encourage you. Your accountability partner and facilitator will review your progress as you move from planning to action, completing your YouLead! journey.",
        },
      ],
      check: [
        "Which plan best integrates vision, practice, making a difference and hope?",
        "What measurable outcome will your 90-day initiative aim for?",
        "Who will hold you accountable as you move from planning to action?",
      ],
      insight: "Vision, practice, impact and hope together turn concern into change.",
    }),
  ],
};
