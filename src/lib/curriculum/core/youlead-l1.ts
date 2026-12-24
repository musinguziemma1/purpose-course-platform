import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** YouLead! · Level 1: the core teaching of each lesson, one section per strand of its topic or, for integration lessons, per value. */
export const YOULEAD_CORE_1: Record<string, LessonCore[]> = {
  "YL 101": [
    core({
      objectives: [
        "Explain personal agency and why leaders claim it.",
        "Use decision-making filters before important choices.",
        "Trace the long-term ripple effect of a daily choice.",
      ],
      hook: "Two young people grow up on the same street with the same limited options. Ten years later, one is leading a youth savings group and the other is still waiting for someone to give him a break. Neither chose his starting point. Both chose what to do with it.",
      sections: [
        {
          heading: "Personal agency",
          body: "Personal agency is the recognition that you have the power to choose, even when your options are limited. You cannot control your family's income, the job market or every decision others make. But you can choose how you respond, what you pursue and whom you become. Leaders claim this power instead of handing it to circumstances, peers or moods. The moment you say \"I have no choice\", you stop leading your own life.",
        },
        {
          heading: "Decision-making filters",
          body: "Good decision-makers use filters before they choose. Four simple ones work in most situations: Does this align with my values? Will it matter in five years? Who will it affect? What would someone I respect do? A young leader who asks these questions before accepting an invitation slows down impulsive choices and makes wise ones more likely. Filters are especially useful when friends are pushing for a quick yes.",
        },
        {
          heading: "The long-term ripple effect",
          body: "Every daily choice creates a ripple. Choosing to study instead of scrolling, to keep a promise instead of breaking it, or to save a little instead of spending it all seems small on one day. Repeated over months and years, those choices compound into skills, reputation and opportunities, or into regret. Leaders think beyond today and ask: if I made this choice every day for a year, where would it take me?",
        },
      ],
      check: [
        "What is personal agency, and why do leaders claim it?",
        "What four filters can you use before an important decision?",
        "Which daily choice, repeated for a year, would most change your direction?",
      ],
      insight: "You may not choose your circumstances, but you always choose your response.",
    }),
    core({
      objectives: [
        "Distinguish a growth mindset from a fixed mindset.",
        "Practise curiosity and intentional learning.",
        "Build a habit of continuous self-improvement.",
      ],
      hook: "After failing a leadership assessment, a young man tells himself, \"I'm just not a leader.\" His friend failed the same assessment and asked, \"What do I need to learn?\" A year later, only one of them is leading.",
      sections: [
        {
          heading: "Growth mindset versus fixed mindset",
          body: "A growth mindset is the belief that abilities can be developed through effort, learning and feedback. A fixed mindset assumes talent and intelligence are set at birth. People with a fixed mindset avoid challenges in case they reveal limitations. People with a growth mindset take on challenges, persist through difficulty and see failure as information. The phrase \"I can't do this yet; what do I need to learn?\" captures the growth mindset.",
        },
        {
          heading: "Curiosity",
          body: "Curiosity drives growth. Curious leaders ask questions, explore ideas outside their comfort zone and want to understand how things work and why people think differently. They read widely, ask experienced people about their journeys and notice what others overlook. Curiosity keeps learning enjoyable instead of a chore.",
        },
        {
          heading: "Intentional learning",
          body: "Intentional learning means choosing what to learn and making a plan to learn it: reading a book a month, taking a short course, finding a mentor or practising a skill weekly. Growth that is left to chance rarely happens. A simple plan names one skill, one resource, one practice habit and one person who can give feedback.",
        },
        {
          heading: "Continuous self-improvement",
          body: "Continuous self-improvement means regularly reviewing what is working and what is not, then adjusting. A short weekly review, asking \"What did I learn? What will I do better?\", keeps growth moving. For a leader, growth is not optional: you cannot lead others further than you have grown yourself.",
        },
      ],
      check: [
        "How does a growth mindset respond to failure differently from a fixed mindset?",
        "What is one skill you will learn intentionally this term?",
        "Why can't leaders take others further than they have grown?",
      ],
      insight: "You cannot lead others further than you have grown yourself.",
    }),
    core({
      objectives: [
        "Choose constructive responses under pressure.",
        "Practise gratitude in difficult seasons.",
        "Develop realistic optimism amid setbacks and change.",
      ],
      hook: "A team faces a sudden setback: their sponsor pulls out a week before the event. One leader complains and blames. Another says, \"Let's see what we can learn and how we can adjust.\" Same situation, different attitude, different outcome.",
      sections: [
        {
          heading: "Constructive responses",
          body: "Attitude is the mental and emotional posture you bring to situations. Under pressure, a constructive attitude asks, \"What can I learn? What can I do?\" A destructive attitude complains, blames and gives up. Choosing a constructive response starts with pausing before reacting, even for a few seconds, and asking which response would actually help the situation and the people in it.",
        },
        {
          heading: "Gratitude",
          body: "Gratitude means noticing what is good, even in difficulty: a teammate who stayed, a lesson learned, resources that remain. It is not pretending problems do not exist. Gratitude shifts attention from what is missing to what is available, and that shift often reveals solutions. Leaders who express gratitude to their teams also build loyalty and morale.",
        },
        {
          heading: "Optimism amid setbacks and change",
          body: "Optimism is the expectation that effort can make things better. It is not blind positivity; it is realistic hope that looks at problems honestly and still believes progress is possible. In times of change, such as a new school, a new role or a family move, optimism helps you adapt instead of resisting. Leaders' attitudes are contagious: a team often mirrors the attitude of the person leading it.",
        },
      ],
      check: [
        "What question does a constructive attitude ask under pressure?",
        "How can gratitude help you find solutions?",
        "Whose attitude do you tend to mirror, and who mirrors yours?",
      ],
      insight: "A team often mirrors the attitude of the person leading it.",
    }),
    core({
      objectives: [
        "Distinguish wishful intentions from commitment.",
        "Build reliability through follow-through.",
        "Commit wisely and finish what you start.",
      ],
      hook: "Many young people start projects with excitement: a club, a business, a fitness plan. Few finish. The difference between those who lead and those who only intend is follow-through.",
      sections: [
        {
          heading: "From wishful intentions to commitment",
          body: "Wishful intentions sound like \"I'll try\" or \"I hope to\". They feel good but cost nothing. Commitment is the decision to follow through on what you have promised or started, even when motivation fades. The clearest difference is action: commitment shows up on time, finishes the task and keeps the promise, especially when it is inconvenient.",
        },
        {
          heading: "Follow-through and reliability",
          body: "Reliability is built through consistent follow-through. Each kept promise builds trust; each broken one erodes it. Consistently attending sessions and finishing tasks even when motivation fades demonstrates commitment far better than any speech. Leaders who finish what they start earn the confidence of others and are trusted with greater responsibility.",
        },
        {
          heading: "Finishing what you start, and committing wisely",
          body: "Finishing requires planning for the hard middle of a project, when excitement has gone and the end is not yet in sight. Commitment also means committing wisely: not over-promising, counting the cost before saying yes and declining what you cannot do well. A leader who says yes to everything and finishes little is less trustworthy than one who commits to fewer things and completes them.",
        },
      ],
      check: [
        "What is the clearest difference between intention and commitment?",
        "How does follow-through build reliability?",
        "What have you started that you need to finish?",
      ],
      insight: "Commitment is proven by follow-through, not by promises.",
    }),
    core({
      objectives: [
        "Apply choices, growth, attitude and commitment to one real decision.",
        "Use the roundtable to think a decision through with peers.",
        "Set a follow-through check with an accountability partner.",
      ],
      hook: "Values are easy to agree with in a classroom. They are tested when a real decision lands on your desk: a demanding leadership role, a tempting shortcut, a commitment that suddenly becomes inconvenient. This lesson brings the four values together in one such decision.",
      sections: [
        {
          heading: "Choices: what will you decide?",
          body: "Picture a young person offered a demanding leadership role, such as chairing a youth group during an exam year. The first question is the choice itself: accept, decline or negotiate a smaller role. Run it through the decision filters: does it fit your values, will it matter in five years and who will it affect, including your family and studies?",
        },
        {
          heading: "Growth: what could you learn?",
          body: "A growth lens asks whether the role is a chance to learn: to build organisational skills, confidence and relationships. It also asks what support you would need, such as a mentor or training. A role that stretches you can accelerate growth, as long as you are honest about what it will demand.",
        },
        {
          heading: "Attitude: how will you approach it?",
          body: "Whatever you decide, attitude shapes the outcome. Accepting with fear and complaint drains you and your team. Declining with resentment damages relationships. Approaching the decision with gratitude for being asked and optimism about what is possible keeps doors open and earns respect.",
        },
        {
          heading: "Commitment and the roundtable",
          body: "If you accept, will you follow through when it becomes hard? In the roundtable, you will bring one real decision and work through all four values with your peers, who will ask questions you might not ask yourself. You will leave with one concrete commitment, and your accountability partner will check your follow-through. This is how values move from understanding to practice.",
        },
      ],
      check: [
        "How do the four values change the way you weigh a big decision?",
        "What real decision will you bring to the roundtable?",
        "When will your accountability partner check your follow-through?",
      ],
      insight: "Values become leadership when they are tested together in real decisions.",
    }),
  ],
  "YL 102": [
    core({
      objectives: [
        "Describe the four foundations of healthy relationships.",
        "Practise active listening.",
        "Take shared accountability for a relationship.",
      ],
      hook: "Every team, family and movement is held together by relationships. When trust breaks, even the best plans fail. Leaders who know how to build healthy relationships can achieve what talented loners cannot.",
      sections: [
        {
          heading: "Trust",
          body: "Trust grows when people are consistently honest and reliable. It is built slowly, through kept promises, truthful words and confidences protected, and it can be broken quickly by a single betrayal. Without trust, people hold back information, avoid risks and protect themselves rather than the team. Trust is the ground everything else stands on.",
        },
        {
          heading: "Mutual respect",
          body: "Respect means valuing others' dignity, opinions and boundaries, including people who disagree with you, are younger than you or have less status. Respect shows in how you speak, how you handle disagreement and whether you keep your word to people who cannot reward you. Relationships without respect become manipulation or competition.",
        },
        {
          heading: "Active listening",
          body: "Active listening means paying full attention to understand, not just to reply: putting the phone away, summarising what you heard and asking a follow-up question. Most conflicts in teams come from people feeling unheard. A leader who listens well learns more, makes better decisions and makes people feel valued.",
        },
        {
          heading: "Shared accountability",
          body: "Shared accountability means each person owns their part in the relationship: admitting mistakes, keeping commitments and raising concerns honestly. Healthy relationships challenge you, support you and help you see blind spots. Unhealthy ones drain energy, encourage compromise and limit growth. Leaders invest intentionally in relationships, because teams and communities are built on them.",
        },
      ],
      check: [
        "What are the four foundations of healthy relationships?",
        "What does active listening look like in practice?",
        "Which relationship in your life needs more of your investment?",
      ],
      insight: "Teams and communities are built on trust, respect, listening and shared accountability.",
    }),
    core({
      objectives: [
        "Define character as aligning private conduct with public standards.",
        "Explain how honesty and consistency earn trust.",
        "Audit one area where private and public conduct differ.",
      ],
      hook: "A talented young leader is admired on stage and online. Privately, his friends know he breaks promises and tells half-truths. For a while, the applause continues. Then one story comes out, and everything changes.",
      sections: [
        {
          heading: "Private conduct and public standards",
          body: "Character is the alignment of private conduct with public standards. A person of character behaves the same way in private as in public: the same honesty at home as on stage, the same respect online as in meetings. Gaps between the two eventually show, because what is practised in private shapes who you become.",
        },
        {
          heading: "Honesty",
          body: "Honesty means telling the truth even when it costs you: admitting a mistake, giving accurate reports and refusing to exaggerate. Small lies, repeated, make a person untrustworthy even when they tell the truth. Honest leaders can be believed, which makes their words powerful.",
        },
        {
          heading: "Consistency",
          body: "Consistency means being predictable in your values: keeping promises, treating everyone fairly and behaving the same way regardless of who is watching. A leader who is generous one week and harsh the next leaves people anxious and guarded. People follow consistent leaders willingly because they know what to expect.",
        },
        {
          heading: "Earning trust and credibility",
          body: "Character earns trust and credibility, which are the currency of leadership. A talented leader who is admired publicly but known privately for broken promises puts his credibility at risk. A leader with strong character builds lasting credibility, and that credibility opens doors talent alone cannot.",
        },
      ],
      check: [
        "How does YouLead! define character?",
        "Why do small lies damage trust so much?",
        "Where is there a gap between your private and public conduct?",
      ],
      insight: "Character is who you are when no one is watching, and it decides whether you are trusted.",
    }),
    core({
      objectives: [
        "Explain what forgiveness is and what it is not.",
        "Practise humility and reconciliation.",
        "Break cycles of retaliation.",
      ],
      hook: "A teammate badly hurts you, perhaps by spreading a rumour or taking credit for your work. Everything in you wants to hit back. What you do next could start a cycle of revenge or end one.",
      sections: [
        {
          heading: "Releasing resentment",
          body: "Forgiveness means releasing resentment and the desire for revenge towards someone who has wronged you. It does not mean pretending the wrong did not happen, excusing harmful behaviour or always restoring trust immediately. It means choosing not to let bitterness control you. Resentment harms the person carrying it far more than the person it is aimed at.",
        },
        {
          heading: "Humility",
          body: "Forgiveness involves humility: recognising that we all need forgiveness at times. Remembering your own mistakes makes it easier to extend grace to others. Humility also means being willing to apologise for your own part in a conflict, even when the other person was more wrong.",
        },
        {
          heading: "Reconciliation",
          body: "Reconciliation means rebuilding relationships where possible, often through an honest conversation that names the hurt and agrees a way forward. A young woman hurt by a teammate who chooses not to retaliate and talks with her honestly is practising forgiveness and reconciliation. Where someone remains unsafe, forgiveness can happen without restoring closeness.",
        },
        {
          heading: "Breaking cycles of retaliation",
          body: "Retaliation creates cycles: you hurt me, I hurt you back, you hurt me more. These cycles damage families, teams and whole communities, sometimes for generations. Forgiveness breaks the cycle. Leaders who forgive create environments where people can admit mistakes and grow, rather than hiding them out of fear.",
        },
      ],
      check: [
        "What does forgiveness mean, and what does it not mean?",
        "How can humility make forgiveness easier?",
        "Is there a cycle of retaliation in your life you could break?",
      ],
      insight: "Forgiveness breaks the cycle that revenge keeps turning.",
    }),
    core({
      objectives: [
        "Recognise inherent human dignity.",
        "Avoid both arrogance and insecurity.",
        "Lead from wholeness rather than validation-seeking.",
      ],
      hook: "A leader changes her decisions every time someone complains. Another refuses to admit any mistake. They look like opposites, but both are struggling with the same thing: an unsteady sense of self-worth.",
      sections: [
        {
          heading: "Inherent human dignity",
          body: "Healthy self-worth begins with recognising your inherent dignity and value as a human being. Your worth does not depend on grades, followers, titles or wealth. It does not rise with praise or fall with criticism. Recognising this in yourself also helps you see it in everyone else, including people others overlook.",
        },
        {
          heading: "Neither arrogance nor insecurity",
          body: "Arrogance inflates self-worth by looking down on others: boasting, dismissing advice and refusing to admit mistakes. Insecurity deflates it by constantly seeking approval: people-pleasing, fearing criticism and changing positions to be liked. Both distort leadership. Healthy self-worth is steady, somewhere between the two.",
        },
        {
          heading: "Leading from wholeness",
          body: "Leading from wholeness rather than validation-seeking means making decisions based on values, not on the need to be liked. A leader who makes decisions mainly to be liked and changes them whenever anyone complains is showing insecure self-worth. Leaders with healthy self-worth can admit mistakes, celebrate others' success and accept feedback, because their identity is not threatened.",
        },
      ],
      check: [
        "Where does healthy self-worth come from?",
        "How do arrogance and insecurity each distort leadership?",
        "Which decisions have you made mainly to be liked?",
      ],
      insight: "Lead from wholeness, not from the need to be liked.",
    }),
    core({
      objectives: [
        "Apply relationships, character, forgiveness and self-worth to one conflict.",
        "Plan a response that strengthens rather than damages trust.",
        "Practise the response in a roundtable role-play.",
      ],
      hook: "Conflict is one of the most revealing moments in leadership. When a team member publicly criticises your decision, everything this module has taught is tested at once.",
      sections: [
        {
          heading: "Relationships: protect trust and respect",
          body: "The first question is how to protect the relationship. Responding with a public counter-attack may win the moment but damage trust with the whole team. Asking to talk privately, listening actively to understand the criticism and acknowledging any valid points protects respect on both sides.",
        },
        {
          heading: "Character: respond honestly and consistently",
          body: "Character asks whether your response matches your values. Will you tell the truth about your decision, including what you might have got wrong? Will you treat the critic the same way you would want to be treated? A response consistent with your stated values builds credibility with everyone watching.",
        },
        {
          heading: "Forgiveness: release resentment",
          body: "Public criticism can sting. Forgiveness means not carrying that sting into future decisions, such as excluding the person or waiting for revenge. You can disagree firmly and still release resentment, so that the relationship can move forward and the team does not split into camps.",
        },
        {
          heading: "Self-worth and the roundtable",
          body: "Self-worth asks whether you respond from security or from defensiveness and a need to win. A secure leader can say, \"You may be right about part of this; let's look at it together.\" In the roundtable, you will role-play a realistic conflict, test different responses with your peers and commit to how you will handle the next one. Your accountability partner will help you follow through.",
        },
      ],
      check: [
        "Why is conflict such a revealing leadership moment?",
        "How would a secure leader respond to public criticism?",
        "What real or realistic conflict will you bring to the roundtable?",
      ],
      insight: "Conflict reveals whether your relationships, character, forgiveness and self-worth are real.",
    }),
  ],
  "YL 103": [
    core({
      objectives: [
        "Replace blame and excuses with ownership.",
        "Practise accountability for mistakes.",
        "Build a record of dependable follow-through.",
      ],
      hook: "When a project fails, most people look for someone to blame: the teammate who was late, the sponsor who withdrew, the teacher who gave unclear instructions. Leaders look in the mirror first.",
      sections: [
        {
          heading: "From blame and excuses to ownership",
          body: "Responsibility means owning your decisions, mistakes and obligations instead of blaming circumstances or others. Blame says, \"It wasn't my fault.\" Excuses say, \"I couldn't help it.\" Ownership asks, \"What is my part, and what can I do about it?\" Even when others share the fault, owning your part frees you to act instead of waiting for others to change.",
        },
        {
          heading: "Accountability",
          body: "Accountability means being answerable for your actions: admitting mistakes openly and working to fix them. When a project fails, a responsible leader might say, \"I didn't check the figures properly; I'll correct them and put a review step in place.\" That sentence names the mistake, takes action and prevents it happening again.",
        },
        {
          heading: "Dependable follow-through",
          body: "Responsibility shows itself through dependable follow-through: doing what you said you would do, on time, without being chased. People quickly learn who they can depend on. In leadership, responsibility builds trust, because people know the leader will own outcomes rather than shift blame.",
        },
      ],
      check: [
        "What is the difference between blame, excuses and ownership?",
        "What three things does an accountable response to a mistake include?",
        "Where in your life are you blaming circumstances instead of owning your part?",
      ],
      insight: "Leaders own outcomes instead of shifting blame.",
    }),
    core({
      objectives: [
        "Define courage as acting rightly in the face of fear.",
        "Resist peer pressure and take wise risks.",
        "Hold difficult conversations with respect.",
      ],
      hook: "In a meeting, everyone stays silent about an unfair decision. One young woman raises her hand and respectfully voices her concern. Her heart is pounding. That is what courage feels like.",
      sections: [
        {
          heading: "Facing fear",
          body: "Courage is not the absence of fear; it is acting rightly in spite of it. Fear of embarrassment, rejection or failure stops many young people from speaking up, trying new things or standing for what is right. Courage starts by naming the fear and then taking the right action anyway, often in small steps.",
        },
        {
          heading: "Peer pressure",
          body: "Moral courage means standing up for what is right when it is unpopular: refusing to join wrongdoing, defending someone treated unfairly or saying no when friends push for a harmful choice. Peer pressure is strongest when you are alone in disagreeing. Deciding your values in advance makes it easier to stand firm.",
        },
        {
          heading: "Risk",
          body: "Leadership involves risk: starting a project that might fail, applying for a role you might not get, challenging an unfair practice. Courage does not mean recklessness. It weighs risks wisely, prepares well and then acts. Wise courage asks: is this right, is it worth the risk and have I prepared?",
        },
        {
          heading: "Difficult conversations",
          body: "Some of the hardest courage is in conversations: giving honest feedback, confronting a friend's harmful behaviour or admitting your own wrong. Courage in conversation is respectful, specific and calm. Courage grows through practice, and leaders who show it inspire others to do the same.",
        },
      ],
      check: [
        "How is courage different from recklessness?",
        "What makes it easier to stand firm against peer pressure?",
        "What difficult conversation have you been avoiding?",
      ],
      insight: "Courage is acting rightly while still afraid.",
    }),
    core({
      objectives: [
        "Spot unmet needs early.",
        "Step forward constructively without waiting to be asked.",
        "Solve problems while respecting others' roles.",
      ],
      hook: "Everyone in the youth group notices that new members stop coming after a few weeks. Everyone talks about it. No one does anything, until one person decides to design a welcome plan.",
      sections: [
        {
          heading: "Spotting unmet needs early",
          body: "Initiative begins with noticing: the new member sitting alone, the broken system everyone works around, the community problem that has become normal. Leaders train themselves to see what others overlook and to ask, \"What is missing here, and why?\" The earlier a need is noticed, the easier it is to address.",
        },
        {
          heading: "Stepping forward constructively",
          body: "Initiative means stepping forward to address a need without waiting for prompts or permission. It differs from waiting for direction, which depends on others to notice and act. Constructive initiative is thoughtful: it talks to the relevant people, proposes a practical solution and respects others' roles rather than taking over.",
        },
        {
          heading: "Solving problems without waiting",
          body: "A good pattern is to notice, propose and act: describe the problem clearly, suggest a solution, offer to help carry it out and then follow through. Noticing a community need, talking to the relevant people and proposing a practical solution is constructive initiative in action. Leaders who take initiative become known as problem-solvers and are trusted with greater responsibility.",
        },
      ],
      check: [
        "How does initiative differ from waiting for direction?",
        "What makes initiative constructive rather than pushy?",
        "What unmet need around you could you step forward on?",
      ],
      insight: "Leaders notice, propose and act without waiting to be asked.",
    }),
    core({
      objectives: [
        "Distinguish vital long-term commitments from urgent noise.",
        "Align daily energy with core values.",
        "Protect time for what matters most.",
      ],
      hook: "A student spends most evenings responding to messages and scrolling, and has little time left for study, family or rest. Nothing she does is terrible. But the important things are slowly disappearing.",
      sections: [
        {
          heading: "Vital long-term commitments",
          body: "Vital commitments are the things that matter most over time: health, key relationships, learning, faith and purpose. They are rarely urgent, which is why they are easily neglected. A leader who neglects health or family for a project may succeed briefly but pay heavily later.",
        },
        {
          heading: "Urgent noise",
          body: "Urgent noise includes notifications, minor demands, other people's last-minute requests and constant distractions. It feels pressing but adds little lasting value. Without clear priorities, urgent noise fills your days and important commitments are pushed aside without a conscious decision.",
        },
        {
          heading: "Aligning daily energy with core values",
          body: "Aligning daily energy with core values means putting your best time and attention into what matters most. Choose your three most important priorities each week, schedule them first and protect that time by turning off notifications and saying no to some requests. Review weekly whether your schedule matches your values, and adjust where it does not.",
        },
      ],
      check: [
        "What is the difference between vital commitments and urgent noise?",
        "What are your three most important priorities this week?",
        "Which source of urgent noise will you reduce?",
      ],
      insight: "Give your best energy to what matters most, not to what shouts loudest.",
    }),
    core({
      objectives: [
        "Apply responsibility, courage, initiative and priorities to a failing project.",
        "Commit to one concrete action.",
        "Prove action values through follow-through.",
      ],
      hook: "Your group's project is failing, the deadline is close and no one is acting. Everyone is waiting for someone else. This is exactly the kind of moment these four action values were made for.",
      sections: [
        {
          heading: "Responsibility: own your part",
          body: "Start with your own part. Did you miss a task, stay silent about a problem or wait for others? Owning your part, without blaming teammates, gives you credibility to lead the recovery. It also models accountability for others, who may then own their parts too.",
        },
        {
          heading: "Courage: speak honestly",
          body: "Someone needs to say clearly what is going wrong. That takes courage, because honesty might upset people or expose mistakes. Speaking respectfully and specifically, focusing on the problem rather than attacking people, opens the way for solutions instead of defensiveness.",
        },
        {
          heading: "Initiative: propose a solution",
          body: "Do not wait to be asked. Propose a practical recovery plan: what must be done, by whom and by when, and what can be dropped to save time. Offer to take on a meaningful part yourself, not just to hand out tasks. Initiative turns honest diagnosis into movement.",
        },
        {
          heading: "Priorities and the roundtable",
          body: "Focus the team's limited time and energy on what matters most for the deadline, not on blame or side issues. In the roundtable, you will explore a realistic failing project, test responses with peers and commit to one concrete action you will take in a real situation. Your accountability partner will review your follow-through, because action values are proven in action.",
        },
      ],
      check: [
        "How do the four action values work together in a crisis?",
        "Why must responsibility come first?",
        "What concrete action will you commit to in the roundtable?",
      ],
      insight: "Action values are proven when you step forward and act.",
    }),
  ],
  "YL 104": [
    core({
      objectives: [
        "Cultivate curiosity and active listening.",
        "Receive correction gracefully.",
        "Learn from every experience, success and failure.",
      ],
      hook: "A senior leader dismisses feedback from junior team members and keeps repeating the same mistakes. Everyone can see the problem except him. Teachability is what he is missing.",
      sections: [
        {
          heading: "Curiosity",
          body: "Teachable people are curious: they ask questions, want to understand other perspectives and are willing to change their minds when they meet better ideas. Curiosity keeps a leader learning long after formal education ends. Asking \"Why do you see it that way?\" opens more doors than defending your own view.",
        },
        {
          heading: "Active listening",
          body: "Teachability requires listening to understand, not just to reply. It means letting people finish, asking clarifying questions and considering what is true in what they say, even when you disagree. Leaders who listen learn things that leaders who talk will never hear.",
        },
        {
          heading: "Receiving correction gracefully",
          body: "Receiving correction gracefully means thanking the person, listening without defending, asking questions and owning what is true. It is hard, because correction can feel like an attack on your worth. Leaders with secure self-worth can receive it as a gift. A teachable leader creates a culture where others feel safe to give honest feedback.",
        },
        {
          heading: "Learning from every experience",
          body: "Every experience, success or failure, carries lessons. After an event, a teachable leader asks: what went well, what did not and what will I do differently? An unteachable leader becomes isolated, repeats mistakes and loses the trust of those who see what they refuse to see.",
        },
      ],
      check: [
        "What does teachability involve?",
        "How should you respond when someone corrects you?",
        "What did your last success or failure teach you?",
      ],
      insight: "Teachable leaders keep growing; unteachable leaders keep repeating mistakes.",
    }),
    core({
      objectives: [
        "Master impulses and emotions.",
        "Build habits and schedules that support commitments.",
        "Keep commitments when motivation fades.",
      ],
      hook: "A young woman wants to improve her grades but studies only when she feels motivated. Some weeks she studies a lot; most weeks, hardly at all. Her intentions are good. What she needs is self-discipline.",
      sections: [
        {
          heading: "Mastering impulses",
          body: "Self-discipline begins with impulses: the urge to check your phone, buy something you do not need or say something you will regret. Mastering impulses does not mean never feeling them. It means creating a pause between the urge and the action, long enough to choose wisely.",
        },
        {
          heading: "Mastering emotions",
          body: "Emotions such as anger, boredom and discouragement can derail commitments. Disciplined leaders notice their emotions, name them and choose how to respond rather than letting feelings decide. A leader who manages anger in a tense meeting earns far more respect than one who explodes.",
        },
        {
          heading: "Habits and schedules",
          body: "Self-discipline becomes easier with good structures. A fixed study routine, a regular wake-up time and a weekly plan reduce the number of decisions you must make each day. Making good choices easy, such as putting your phone in another room while studying, and bad choices harder, supports discipline.",
        },
        {
          heading: "When motivation fades",
          body: "Motivation comes and goes; commitments remain. Self-discipline is the bridge between intention and action: it turns \"I want to\" into \"I do\". Starting with just five minutes often overcomes resistance. Disciplined leaders are reliable, and their consistency earns trust.",
        },
      ],
      check: [
        "How does self-discipline bridge intention and action?",
        "What structure would make your most important habit easier?",
        "What will you do the next time motivation fades?",
      ],
      insight: "Self-discipline turns intention into consistent action.",
    }),
    core({
      objectives: [
        "Respond constructively to disappointment and failure.",
        "Stay steady under pressure.",
        "Keep your core values when it would be easier to abandon them.",
      ],
      hook: "After losing a student election, one candidate congratulates the winner and keeps serving in the club. Another quits and complains. The loss was the same; the resilience was not.",
      sections: [
        {
          heading: "Disappointment",
          body: "Disappointment comes when hopes are not met: a role you did not get, a plan that did not work, a person who let you down. Resilient people do not pretend disappointment does not hurt. They acknowledge the pain, talk about it with people they trust and then decide how to move forward.",
        },
        {
          heading: "Failure",
          body: "Failure is an event, not an identity. Resilient leaders review failures honestly, learn from them and try again, often bouncing forward stronger than before. A candidate who loses an election and keeps serving shows that her commitment was to the cause, not just the title.",
        },
        {
          heading: "Pressure",
          body: "Pressure from exams, deadlines, family expectations or leadership responsibilities can push people to breaking point. Resilience under pressure is supported by clear purpose, healthy relationships, a growth mindset and self-care such as rest, exercise and time with supportive people.",
        },
        {
          heading: "Not abandoning core values",
          body: "Under pressure, there is temptation to cut corners, give up or lash out. Resilience is protected by values: resilient leaders stay anchored to who they are, even in the storm. Bouncing back by cheating or betraying others is not resilience; it is surrender of a different kind.",
        },
      ],
      check: [
        "How do resilient people handle disappointment?",
        "What supports resilience under pressure?",
        "Why is bouncing back by abandoning values not true resilience?",
      ],
      insight: "Resilient leaders bounce forward without abandoning who they are.",
    }),
    core({
      objectives: [
        "Distinguish leading by example from positional control.",
        "Recognise how your example shapes others.",
        "Multiply positive values in the people around you.",
      ],
      hook: "A new team leader never gives a speech about punctuality. She simply arrives early every day. Within a month, the whole team is arriving on time.",
      sections: [
        {
          heading: "Visible example",
          body: "Influence is the capacity to affect others' thoughts, values and actions. In YouLead!, influence is leading by visible example. People are far more influenced by what you consistently do than by your instructions. Your punctuality, respect and effort teach more than any speech about them.",
        },
        {
          heading: "Not positional control",
          body: "Positional control means using a title to make people comply. It may produce obedience while the leader is watching, but it rarely changes hearts. When the leader leaves, the behaviour often stops. Influence through example works even when you are not in the room, because people have chosen to follow it.",
        },
        {
          heading: "Multiplying positive values",
          body: "Positive influence multiplies values in others. When you live with integrity, discipline and kindness, others see and often imitate you, and then influence others in turn. Over time, your example shapes the culture of your team, family or community. This is the highest form of leadership: helping others become better people.",
        },
      ],
      check: [
        "How does influence through example differ from positional control?",
        "What behaviour of yours are others most likely to copy?",
        "What value would you most like to multiply in your team?",
      ],
      insight: "Lead by example, and your values multiply in others.",
    }),
    core({
      objectives: [
        "Apply teachability, self-discipline, resilience and influence to a personal challenge.",
        "Plan a response others could learn from.",
        "Commit to it in the roundtable.",
      ],
      hook: "You fail an important exam, or receive tough feedback at work. It hurts. How you respond will shape your next season, and others are watching to see what you do.",
      sections: [
        {
          heading: "Teachability: learn from it",
          body: "Start by asking what the challenge can teach you. What feedback is true? What would a mentor see that you are missing? Approaching the challenge with curiosity rather than defensiveness turns pain into progress and opens the way to improvement. Ask someone you trust for an honest view.",
        },
        {
          heading: "Self-discipline: build the habits",
          body: "Learning must turn into action. Self-discipline means building the habits needed to improve: a revision schedule, a skill practice plan or a new way of working. Without discipline, lessons remain good intentions. Decide on one habit and when you will practise it.",
        },
        {
          heading: "Resilience: bounce forward",
          body: "Resilience means acknowledging the disappointment, refusing to quit and staying anchored to your values. It might mean resitting the exam, asking for a second chance or trying a different route to the same goal. Resilience keeps you moving when giving up would be easier.",
        },
        {
          heading: "Influence and the roundtable",
          body: "Your response teaches others how to handle setbacks. In the roundtable, you will bring a real challenge and explore how all four sustaining values can shape your response. Peers will offer perspective and encouragement, and you will commit to a specific response, knowing that others are learning from your example as you go.",
        },
      ],
      check: [
        "Why are these four called sustaining values?",
        "How can your response to a challenge influence others?",
        "What real challenge will you bring to the roundtable?",
      ],
      insight: "How you respond to challenges teaches others how to respond to theirs.",
    }),
  ],
};
