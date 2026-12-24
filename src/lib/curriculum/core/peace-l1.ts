import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose-to-Peace · Level 1: the core teaching of each lesson, one section per strand of its topic. */
export const PEACE_CORE_1: Record<string, LessonCore[]> = {
  "P2P 101": [
    core({
      objectives: [
        "Notice your own thoughts and emotional triggers in conflict.",
        "Recognise biases that shape how you judge people.",
        "Identify your habitual conflict style and its effects.",
      ],
      hook: "Every time a community leader's decisions are questioned at a meeting, he becomes defensive, raises his voice and the disagreement escalates. He blames the people asking questions. The pattern will not change until he notices what is happening inside him.",
      sections: [
        {
          heading: "Thoughts",
          body: "Self-awareness begins with noticing your thoughts, especially the quick interpretations you make in tense moments. \"They are trying to embarrass me\" or \"She never respects my ideas\" are thoughts, not facts, yet they drive behaviour. When you catch these thoughts and ask whether they are accurate, you gain a moment of choice before you respond.",
        },
        {
          heading: "Emotional triggers",
          body: "A trigger is something that provokes a strong emotional reaction: being interrupted, criticised in public, ignored or questioned about your decisions. Triggers often connect to past experiences, which is why a small event can produce a big reaction. A leader who becomes defensive whenever his decisions are questioned needs first to become aware of that trigger. You cannot manage what you do not notice; once you know your triggers, you can prepare for them.",
        },
        {
          heading: "Biases",
          body: "A bias is a tendency to favour or judge people or ideas unfairly, often without realising it. We may trust people from our own clan, church or political group more quickly, or assume the worst about people who look, speak or vote differently. Biases distort how we hear complaints and settle disputes. Recognising your biases allows you to correct them and treat people fairly.",
        },
        {
          heading: "Habitual conflict styles",
          body: "Your conflict style is your usual way of responding to disagreement. Avoiding withdraws from the issue. Giving in sacrifices your own needs to keep the peace. Competing pushes to win. Compromising splits the difference. Collaborating works with the other person to find a solution that meets both sets of needs. Each style has its place, but a habitual style used everywhere causes problems. Knowing your default lets you choose a more constructive response instead of reacting automatically.",
        },
      ],
      check: [
        "What does self-awareness include, according to P2P 101?",
        "What is an emotional trigger, and what is one of yours?",
        "Which conflict style do you use most often, and when does it fail you?",
      ],
      insight: "You cannot manage what you do not notice; self-awareness is the first step in peace leadership.",
    }),
    core({
      objectives: [
        "Explain how family upbringing and culture shape interpretation.",
        "Recognise how trauma and core beliefs colour how we see others.",
        "Name your own lens before judging someone else's actions.",
      ],
      hook: "A woman grew up in a home where silence meant someone was angry. Now, when her quiet colleague says little at work, she assumes he is upset with her and becomes cold in return. Her colleague is simply a quiet person. Two people are now in conflict over something that never happened.",
      sections: [
        {
          heading: "Family upbringing",
          body: "Family upbringing teaches us what is normal, respectful or threatening. In some homes, raised voices are ordinary conversation; in others, they signal danger. In some, children never question elders; in others, debate is encouraged. We carry these lessons into adult relationships, often assuming that everyone shares them. The woman who learned that silence means anger is interpreting her colleague through her family's code.",
        },
        {
          heading: "Culture",
          body: "Culture shapes our expectations about roles, communication and conflict: who speaks first, how directly disagreement is expressed, how elders, women and young people should be treated. When people from different cultures or communities meet, the same behaviour can mean very different things. Direct speech may feel honest to one person and insulting to another. Understanding cultural differences prevents many misunderstandings.",
        },
        {
          heading: "Trauma",
          body: "Trauma from violence, loss, displacement or abuse can make people hyper-alert to danger or rejection. A person who has lived through conflict may react strongly to raised voices or crowds, not because the present situation is dangerous, but because it resembles the past. Peace leaders respond to such reactions with patience. Where trauma is severe, they encourage people to seek support from trained counsellors or health workers.",
        },
        {
          heading: "Core beliefs",
          body: "Core beliefs are deep convictions about ourselves and others, such as \"People cannot be trusted\", \"Our group is always treated unfairly\" or \"I must always win\". They colour every interaction. These influences are not wrong in themselves; they are part of who we are. But when we are unaware of them, we misread others' intentions and react to old wounds instead of present realities. Naming your lens helps you see others more clearly and fairly.",
        },
      ],
      check: [
        "How can identity, beliefs and lived experience affect conflict?",
        "What did your family teach you about conflict?",
        "Which core belief might be colouring how you see someone right now?",
      ],
      insight: "Know your lens, and you will see others more clearly and fairly.",
    }),
    core({
      objectives: [
        "Create a pause between stimulus and response.",
        "Recognise defensive reactions under pressure.",
        "Use practical tools to choose calm, constructive responses.",
      ],
      hook: "A community meeting about land boundaries is getting louder. Accusations are flying, and two men are on their feet. The chairperson says calmly, \"Let's take five minutes before we continue.\" When the meeting resumes, the tone has changed.",
      sections: [
        {
          heading: "Pausing between stimulus and response",
          body: "Emotional regulation is the ability to manage your emotions so that they inform your decisions without controlling them. Its heart is the pause: the space between what happens to you (the stimulus) and what you do about it (the response). In that pause, you can choose. The chairperson who calls a five-minute break is using emotional regulation, for himself and for the whole meeting.",
        },
        {
          heading: "Defensive reaction",
          body: "Under pressure, many people react defensively: shouting, withdrawing, blaming or saying things they later regret. Defensive reactions feel protective in the moment but usually escalate conflict, because the other person reacts defensively in turn. Recognising your early warning signs, such as a racing heart, tight jaw or rising voice, helps you catch a reaction before it takes over.",
        },
        {
          heading: "Practical regulation tools",
          body: "Simple tools create the pause: breathing slowly, counting to ten, naming the emotion (\"I feel angry\"), stepping away briefly or asking a question instead of making an accusation. The STOP tool is one example: Stop, Take a breath, Observe what is happening inside and around you, then Proceed with a chosen response. These tools work best when practised in calm moments, so they are ready in tense ones.",
        },
        {
          heading: "Calm, constructive choice",
          body: "The goal of regulation is not to suppress emotion but to respond constructively. Anger may signal a real injustice that needs addressing; regulation helps you address it in a way that can be heard. Over time, this skill transforms relationships at home, at work and in the community, because people learn that disagreements with you will be handled safely.",
        },
      ],
      check: [
        "What is the purpose of emotional regulation?",
        "What are your early warning signs that a defensive reaction is coming?",
        "Which regulation tool will you practise this week?",
      ],
      insight: "In the pause between stimulus and response lies the choice to build peace.",
    }),
    core({
      objectives: [
        "Identify your strengths as a peace leader.",
        "Use strengths without pride.",
        "Own limitations without defensiveness.",
      ],
      hook: "A community leader knows he has a quick temper. When a tense negotiation between two families is scheduled, he asks a calmer colleague to chair it, while he handles the logistics. The negotiation succeeds, partly because he knew his limits.",
      sections: [
        {
          heading: "Leveraging strengths",
          body: "Every person has strengths that can serve peace, such as patience, listening, courage, organisation or the ability to explain things simply. Knowing your strengths lets you offer them confidently: the good listener can sit with grieving families, the organiser can bring groups together, the courageous person can speak up against injustice. Strengths are gifts to be used in service.",
        },
        {
          heading: "Without pride",
          body: "Strengths become dangerous when they turn into pride. A gifted speaker may dominate meetings; a respected elder may stop listening to younger voices. Pride makes others feel small, which in turn breeds resentment and conflict. Using strengths without pride means offering them humbly, giving credit to others and remembering that every strength has limits.",
        },
        {
          heading: "Owning limitations",
          body: "Every person also has limitations, such as impatience, quick temper, difficulty with criticism or bias towards certain groups. Owning them means acknowledging them honestly, asking for help and avoiding situations where your weaknesses could cause harm. The quick-tempered leader who asks a calmer colleague to chair the negotiation shows responsible ownership of a limitation.",
        },
        {
          heading: "Without defensiveness",
          body: "When others point out our limitations, the natural reaction is to defend ourselves. But defensiveness blocks learning and damages trust. Peace leaders practise receiving feedback calmly: thanking the person, considering whether it is true and choosing what to change. Neither boasting nor denial builds trust; honest self-knowledge does, and it contributes directly to responsible behaviour.",
        },
      ],
      check: [
        "What does balancing strengths and limitations mean?",
        "Which of your strengths can most serve peace?",
        "Which limitation do you need to own more openly?",
      ],
      insight: "Use your strengths humbly and own your limits honestly; both build trust.",
    }),
    core({
      objectives: [
        "Explain how personal wellbeing supports peaceful responses.",
        "Practise self-acceptance and accountability.",
        "Understand how inner peace creates safety for others.",
      ],
      hook: "A community mediator is exhausted, carrying unresolved grief and quick to snap at her family. She keeps saying yes to every dispute she is asked to settle. Her commitment is admirable, but her own lack of peace is starting to leak into the conflicts she is trying to calm.",
      sections: [
        {
          heading: "Personal wellbeing",
          body: "Personal wellbeing, including rest, emotional health, physical health and a sense of purpose, makes it easier to respond calmly. A tired, stressed or grieving person has less patience and is more easily triggered. Peace leaders protect their wellbeing through sleep, time with supportive people, prayer or reflection and seeking help when burdens become too heavy.",
        },
        {
          heading: "Self-acceptance",
          body: "Self-acceptance means recognising your worth while acknowledging your flaws. People who do not accept themselves often try to prove their value through winning arguments, controlling others or seeking status, all of which fuel conflict. Self-acceptance reduces the need to prove yourself, freeing you to listen, admit mistakes and let others be right.",
        },
        {
          heading: "Accountability",
          body: "Accountability means owning your mistakes and making amends. When a peace leader says, \"I was wrong to speak harshly; I am sorry, and I will do better,\" trust grows. Leaders who never admit fault teach others to hide their mistakes too. Accountability turns inner peace into outward integrity that others can see and rely on.",
        },
        {
          heading: "Creating safety for others",
          body: "When you cultivate inner peace, others feel safer around you. They are more willing to share honestly, disagree respectfully and resolve conflicts. This is why personal wellbeing is not selfish for a peace leader: inner peace helps create safety and trust for others. Your own wellbeing is part of your contribution to a peaceful family, workplace and community.",
        },
      ],
      check: [
        "How does inner peace relate to outer peace?",
        "Why is personal wellbeing not selfish for a peace leader?",
        "What will you do this week to protect your own wellbeing?",
      ],
      insight: "Inner peace makes you a safe place for others to bring their conflicts.",
    }),
  ],
  "P2P 102": [
    core({
      objectives: [
        "Distinguish passive wishing for peace from purpose-led peacebuilding.",
        "Recognise that you have a role to play in building peace.",
        "Draft a Personal Peacebuilding Purpose Statement.",
      ],
      hook: "Many people in a divided town say, \"I wish there was peace here.\" Few of them do anything differently. One shopkeeper decides that her purpose includes building bridges between customers from rival groups. Her shop becomes one of the few places where both sides talk.",
      sections: [
        {
          heading: "From passive wishing",
          body: "Passive wishing for peace hopes that someone else, such as the government, elders or religious leaders, will create it. It is understandable, because conflict can feel too big for one person. But wishing alone changes nothing. People who only wish for peace may still spread rumours, take sides or stay silent in the face of injustice, unaware that they are part of the problem.",
        },
        {
          heading: "To intentional, purpose-led peacebuilding",
          body: "Purpose acts as a peace compass. It moves people from passive wishing to intentional peacebuilding: understanding that they have a role to play and choosing to act on it. Purpose-led peacebuilders ask, \"What can I do, with who I am and where I am, to contribute to harmony, justice and reconciliation?\" The shopkeeper's decision turned her ordinary workplace into a peace space.",
        },
        {
          heading: "Purpose in everyday choices",
          body: "Purpose for peace gives meaning to everyday choices: how you speak about other groups, how you treat people who differ from you, what you share online and how you respond to division in your family or workplace. Peace is built less by dramatic acts than by thousands of daily choices made with intention.",
        },
        {
          heading: "Your Personal Peacebuilding Purpose Statement",
          body: "A Personal Peacebuilding Purpose Statement is a clear expression of the role you are called to play in building peace, connected to your gifts and values. For example: \"I use my gift of listening and my commitment to fairness to help young people in my parish resolve conflicts without violence.\" Writing it down makes your purpose concrete and helps you return to it when division tempts you.",
        },
      ],
      check: [
        "How does purpose act as a peace compass?",
        "What is a Personal Peacebuilding Purpose Statement?",
        "What role could you play in building peace where you live?",
      ],
      insight: "Peace grows when people stop wishing for it and start building it on purpose.",
    }),
    core({
      objectives: [
        "Map your natural gifts that can serve peace.",
        "Connect your values to your peace commitment.",
        "Recognise how your experiences equip you for peacebuilding.",
      ],
      hook: "A man known for organising weddings and funerals notices that two youth groups in his area are close to fighting. He uses the same gift to organise a football tournament that brings them together. He did not need new skills. He needed to see his existing gift as a tool for peace.",
      sections: [
        {
          heading: "Natural gifts",
          body: "Natural gifts contribute to peace in different ways. A listener helps people feel heard, which often calms anger. An organiser brings people together, as the man with the football tournament did. A mediator helps parties find agreement. A teacher spreads understanding and challenges prejudice. An encourager gives hope to those who feel defeated. Each gift is needed; none is more important than the others.",
        },
        {
          heading: "Values",
          body: "Values such as fairness, compassion, respect, justice and faith shape why you care about peace and how you pursue it. A person who values fairness may focus on resolving disputes over land or resources; one who values compassion may support victims of violence. Naming your values helps you choose peace work that you will sustain over time.",
        },
        {
          heading: "Experiences",
          body: "Your experiences, including conflicts you have lived through, can give you empathy and insight. Someone who grew up in a divided home may understand family mediation deeply; someone who was displaced may connect with refugees. Painful experiences, once processed, can become sources of understanding rather than bitterness.",
        },
        {
          heading: "Your unique contribution",
          body: "Together, your gifts, values and experiences form your unique contribution to peace. A peace inventory grid, listing each and noting where they overlap, often reveals a clear calling. The question is not whether you have something to offer, but which of your gifts the people around you need most right now.",
        },
      ],
      check: [
        "Which gifts can serve peace, according to P2P 102?",
        "How can painful experiences become a source of peacebuilding?",
        "What does your peace inventory reveal about your contribution?",
      ],
      insight: "Your gifts, values and experiences are already tools for peace.",
    }),
    core({
      objectives: [
        "Explain the role of formal institutions in peace and justice.",
        "Explain why sustainable peace begins in everyday places.",
        "Accept peacebuilding as a personal responsibility.",
      ],
      hook: "A community member says, \"Peace is the government's job, not mine.\" Yet the dispute that later divided his village began in a market argument, grew through rumours at the borehole and hardened in family conversations. No court was involved until it was too late.",
      sections: [
        {
          heading: "The role of formal institutions",
          body: "Formal institutions such as courts, police, local councils, government offices and international bodies play an essential role in maintaining peace and justice. They enforce laws, protect rights and handle serious crimes. Violence, crime, abuse and threats to safety must be reported to the proper authorities; everyday peacebuilders support institutions, they do not replace them.",
        },
        {
          heading: "Homes and schools",
          body: "Many conflicts start, and can be prevented, in homes and schools. Children learn how to handle disagreement by watching adults. Families that resolve disputes respectfully raise children who do the same. Schools that teach respect, include every learner and address bullying early prevent future community conflict.",
        },
        {
          heading: "Markets and neighbourhoods",
          body: "Markets, boreholes, places of worship and neighbourhoods are where people from different groups meet daily. They are also where rumours spread and small disputes over prices, boundaries or noise begin. Everyday peacebuilders in these places, such as the trader who refuses to repeat gossip or the neighbour who mediates a quarrel, stop small sparks from becoming fires.",
        },
        {
          heading: "Peace as personal responsibility",
          body: "Peacebuilding is a personal responsibility, not only the work of institutions. When ordinary people refuse to spread rumours, mediate small disputes, include those who are excluded and model respect, they prevent many conflicts from growing. Institutions are strongest when communities are already committed to peace, and that commitment is built by everyday peacebuilders.",
        },
      ],
      check: [
        "Why does the module say sustainable peace begins in everyday places?",
        "Which situations must always be referred to formal authorities?",
        "Where in your daily life could you act as an everyday peacebuilder?",
      ],
      insight: "Institutions keep the peace; everyday peacebuilders make it possible.",
    }),
    core({
      objectives: [
        "Recognise social challenges that inflame conflict.",
        "Resist division and rumour-mongering.",
        "Choose constructive action instead of retaliation.",
      ],
      hook: "A young woman receives a message on her phone: members of another ethnic group are said to be planning an attack tonight. Her thumb hovers over the forward button. In that moment, she can either spread fear or stop it.",
      sections: [
        {
          heading: "Social challenges",
          body: "Social challenges such as political tension, ethnic division, land disputes, unemployment and misinformation can easily inflame conflict. They create frustration and fear that divisive voices exploit. Peace leaders do not ignore these challenges; they understand them, so they can recognise when tension is being stirred and respond wisely.",
        },
        {
          heading: "Resisting division",
          body: "Division grows when people are encouraged to see others only as members of a group: \"them\" versus \"us\". Purpose clarity helps you resist. When you know you are called to build peace, you refuse to join divisive talk, challenge stereotypes gently and keep relationships across group lines, even when it is unpopular.",
        },
        {
          heading: "Refusing rumour-mongering",
          body: "Rumour-mongering spreads unverified and often harmful stories. In tense times, a single forwarded message can trigger panic or violence. The responsible response is to verify information before sharing it and to refuse to spread unverified rumours. Ask: Who sent this? Is there evidence? Who could be harmed if it is false? If a message describes a real threat, report it to the police or local authorities rather than forwarding it.",
        },
        {
          heading: "Refusing retaliation",
          body: "Retaliation, responding to harm with harm, creates cycles of violence that can last generations. Purpose gives you a reason to choose differently from the crowd: seeking justice through proper channels, supporting victims and responding with constructive action rather than revenge. Refusing retaliation is not weakness; it takes great strength.",
        },
      ],
      check: [
        "How does purpose clarity help in responding to social challenges?",
        "What questions should you ask before forwarding an alarming message?",
        "What would refusing retaliation look like in your community?",
      ],
      insight: "Purpose gives you a reason to choose peace when the crowd chooses division.",
    }),
    core({
      objectives: [
        "Map your sphere of influence.",
        "Identify concrete opportunities to promote harmony.",
        "Move from awareness to a first action.",
      ],
      hook: "A teacher feels she cannot change the tensions in her region. Then she maps the people she meets every week: forty students, their parents, her colleagues, her church group and a neighbourhood savings circle. She realises she reaches more than two hundred people regularly.",
      sections: [
        {
          heading: "Your sphere of influence",
          body: "Your sphere of influence is the people and places you already reach regularly: family, friends, colleagues, neighbours, community groups and online networks. Most people underestimate it. Mapping it in circles, from the closest relationships outwards, shows how many lives your attitudes and actions touch every week.",
        },
        {
          heading: "Concrete opportunities for harmony",
          body: "Within your sphere are concrete opportunities to promote harmony: mediating a dispute between neighbours, welcoming a newcomer, organising a dialogue between groups, correcting a rumour in a family group chat or simply modelling respect in how you speak about others. Opportunities are often small and close at hand.",
        },
        {
          heading: "Where you live and work",
          body: "Peacebuilding does not require leaving your life to join a distant programme. The best place to start is right where you live and work, among people who already know and trust you. A trader can build peace in a market, a teacher in a classroom, a parent at home and a youth in a sports team.",
        },
        {
          heading: "From awareness to action",
          body: "Stepping into your sphere means moving from awareness to action: identify specific opportunities, choose one and act this week. Connect it to your Personal Peacebuilding Purpose Statement. Small, consistent acts of peacebuilding, repeated across many people, transform communities over time.",
        },
      ],
      check: [
        "What is your sphere of influence?",
        "Why are small, consistent acts of peacebuilding important?",
        "What is one concrete opportunity for harmony you will act on this week?",
      ],
      insight: "Peace spreads through ordinary people acting within the reach they already have.",
    }),
  ],
  "P2P 103": [
    core({
      objectives: [
        "Explain why trust is the currency of peace.",
        "Explain why integrity is the foundation of trust.",
        "Recognise how unethical leadership costs a community.",
      ],
      hook: "In one village, people accept the chief's ruling on a land dispute even though half of them disagree, because they trust that he is honest. In the next village, every decision is suspected, and disputes end in fights. The difference is not the law. It is trust.",
      sections: [
        {
          heading: "Ethical leadership",
          body: "Ethical leadership is leading according to moral principles: doing what is right, fair and honest, especially when it is difficult. Ethical leaders consider how their decisions affect everyone, not only themselves or their supporters. In conflict-prone communities, ethical leadership is not a luxury; it is the basis on which peace can be built.",
        },
        {
          heading: "Trust is the currency of peace",
          body: "Trust is the currency of peace. Communities with high trust resolve conflicts through dialogue, because people believe that leaders and neighbours will act in good faith. Communities with low trust are prone to suspicion, division and violence, because every decision is assumed to hide an agenda. Like money, trust is earned slowly and can be spent quickly.",
        },
        {
          heading: "Integrity is the foundation of trust",
          body: "Integrity, consistently acting with honesty and fairness, is the foundation of trust. When leaders keep their word, tell the truth and treat everyone fairly, people believe their words and accept their decisions, even when they disagree. The trusted chief in the story has built that foundation over years of honest decisions.",
        },
        {
          heading: "The cost of unethical leadership",
          body: "When leaders act unethically, through lies, favouritism or corruption, they spend trust they may never regain, and the community pays the price in conflict. Rebuilding trust takes far longer than losing it. Peace leaders protect trust carefully, because they know it is the currency every future agreement will depend on.",
        },
      ],
      check: [
        "Why does P2P 103 describe trust as the currency of peace?",
        "How does integrity build trust?",
        "What deposits could you make in your community's trust account?",
      ],
      insight: "Trust is earned slowly through integrity and spent quickly through dishonesty.",
    }),
    core({
      objectives: [
        "Name the five pillars of peace-building character.",
        "Explain how each pillar strengthens peace.",
        "Use the pillars to check a real decision.",
      ],
      hook: "A local leader publishes a full account of how community funds for a new borehole were spent: every receipt, every payment. Rumours of theft, which had been growing for months, stop within a week.",
      sections: [
        {
          heading: "Honesty",
          body: "Honesty means telling the truth and refusing deception, even when the truth is uncomfortable or costly. Honest leaders admit problems, correct false information and do not make promises they cannot keep. Honesty builds trust, which is the currency of peace; one discovered lie can undo years of good work.",
        },
        {
          heading: "Fairness and impartiality",
          body: "Fairness and impartiality mean treating everyone equally, without favouring friends, family, clan, religion or political group. Impartial leaders apply the same rules to all and decide disputes on the facts. Fairness prevents resentment, which is one of the deepest roots of conflict. People can accept losing a fair process; they rarely accept losing a rigged one.",
        },
        {
          heading: "Transparency",
          body: "Transparency means being open about decisions and resources: how money is spent, how choices are made and who benefits. The leader who published the borehole accounts demonstrated transparency, and it reduced suspicion immediately. Secrecy breeds rumours; openness starves them.",
        },
        {
          heading: "Humility",
          body: "Humility means recognising that you do not have all the answers and serving rather than dominating. Humble leaders listen to critics, include voices that are usually ignored, such as women, youth and minorities, and change their minds when presented with good evidence. Humility opens space for dialogue, because people feel safe to speak.",
        },
        {
          heading: "Accountability",
          body: "Accountability means answering for your actions and accepting correction. Accountable leaders explain their decisions, welcome oversight and make amends when they get things wrong. Accountability ensures mistakes are corrected before they grow into grievances. When any of the five pillars is missing, conflict finds an opening.",
        },
      ],
      check: [
        "What are the five pillars of peace-building character?",
        "Which pillar did the leader who published the funds account demonstrate?",
        "Which pillar is weakest in your own leadership?",
      ],
      insight: "When any pillar of character is missing, conflict finds an opening.",
    }),
    core({
      objectives: [
        "Recognise how prejudice and nepotism fuel conflict.",
        "Recognise how broken trust and abuse of power fuel conflict.",
        "Identify warning signs early and remove sparks of conflict.",
      ],
      hook: "A newly appointed project leader gives every job on a road project to members of his own clan. Within a month, young men from neighbouring clans are protesting at the site, and the protest turns violent. The road was meant to connect communities. Instead, it divided them.",
      sections: [
        {
          heading: "Prejudice",
          body: "Prejudice is judging people negatively because of their group: their ethnicity, religion, gender, politics or origin. It shows up in jokes, stereotypes, exclusion and unequal treatment. Prejudice creates division and hostility, because the people judged feel humiliated and unsafe. Peace leaders refuse prejudice in their own speech and challenge it respectfully in others.",
        },
        {
          heading: "Nepotism",
          body: "Nepotism is favouring relatives or friends in jobs, contracts or opportunities. It breeds resentment among those excluded, who feel the system is rigged against them. The project leader who gave all the jobs to his clan fuelled conflict through nepotism and favouritism. Fair, open selection processes remove this spark.",
        },
        {
          heading: "Broken trust",
          body: "Broken trust, through lies, broken promises or corruption, makes people suspicious of leaders and institutions. Once trust is broken, even good decisions are doubted, and rumours fill the gap. Leaders who keep their word, admit mistakes and repair broken promises protect their communities from the suspicion that feeds conflict.",
        },
        {
          heading: "Abuse of power",
          body: "Abuse of power is using authority to harm, exploit or silence others: threatening critics, demanding bribes, grabbing land or using position for personal gain. It can provoke resistance and violence, because people who feel powerless may see force as their only option. Abuse of power should be reported through proper channels, such as oversight bodies, courts or trusted authorities, to protect those at risk.",
        },
      ],
      check: [
        "What is nepotism, and why does it fuel conflict?",
        "Which unethical conduct most likely caused the road project protests?",
        "What warning signs of unethical conduct should peace leaders watch for?",
      ],
      insight: "Leaders who refuse prejudice, nepotism, dishonesty and abuse of power remove the sparks that ignite conflict.",
    }),
    core({
      objectives: [
        "Practise the same ethical standards in private as in public.",
        "Understand why character is tested most in private.",
        "Use the unseen audience test to check your conduct.",
      ],
      hook: "A politician campaigns loudly against corruption and wins votes for it. Privately, he accepts bribes to award contracts. When the truth emerges, not only does he lose credibility, but people stop believing anyone who speaks against corruption.",
      sections: [
        {
          heading: "Values in private dealings",
          body: "Values-to-action consistency means practising the same ethical standards in private dealings as in public leadership. It means being honest in personal business, fair to family members and staff and respectful to people with no power to reward you. A leader who preaches fairness in public but cheats a worker in private is not consistent.",
        },
        {
          heading: "Character is tested in private",
          body: "Character is tested most in private, where there is no audience to impress. People notice how leaders behave when they think no one important is looking: how they treat a waiter, a house worker or a child. These small, private behaviours reveal what a leader truly values.",
        },
        {
          heading: "The cost of inconsistency",
          body: "Leaders whose private conduct contradicts their public message lose credibility, and their peace efforts lose power. The politician who campaigns against corruption but accepts bribes breaks values-to-action consistency, and his hypocrisy also damages the cause he claimed to champion, making it harder for honest leaders to be believed.",
        },
        {
          heading: "The unseen audience test",
          body: "A simple test helps: imagine that the people you serve could see what you are doing right now. Would you be comfortable? Would your actions match what you say in public? Asking this regularly, and inviting a trusted friend to hold you accountable, keeps private conduct and public leadership aligned.",
        },
      ],
      check: [
        "What does values-to-action consistency mean?",
        "Why is character tested most in private?",
        "Where is the gap between your private and public conduct largest?",
      ],
      insight: "Be the same person in private that you are in public, and your peace work will carry weight.",
    }),
    core({
      objectives: [
        "Recognise ethical dilemmas when interests collide.",
        "Choose principle over convenience, tribe, friendship or personal gain.",
        "Use guiding questions to make principled decisions.",
      ],
      hook: "A respected mediator is helping two families settle a land dispute. The evening before the final meeting, one family sends a generous gift to her home. Accepting it would be easy, polite in some cultures and no one else need know. What should she do?",
      sections: [
        {
          heading: "When interests collide",
          body: "Ethical dilemmas arise when doing the right thing conflicts with other interests. A leader may be pressured to favour a relative, cover up a friend's wrongdoing or accept a gift that compromises their independence. Dilemmas are hard precisely because the competing interests, such as loyalty, kindness and need, often feel good in themselves.",
        },
        {
          heading: "Convenience and personal gain",
          body: "Convenience tempts us to take the easy path: avoiding a difficult conversation, ignoring a problem or bending a rule to save time. Personal gain tempts us with money, gifts or advancement. The mediator offered a generous gift by one party faces both. The ethical response is to decline it, explaining politely, to protect her impartiality.",
        },
        {
          heading: "Tribe and friendship",
          body: "Loyalty to tribe, clan, church or friends is a strong value in many communities. It becomes an ethical problem when it leads us to treat others unfairly: hiring only our own people, protecting a friend who has done wrong or taking sides in a dispute because of who is involved. Principled leaders remain loyal without letting loyalty override fairness.",
        },
        {
          heading: "Choosing principle: four questions",
          body: "Four questions help leaders choose principle over convenience. What is fair to everyone involved? What would I do if this decision were made public? What do my values require? Who could advise me wisely? Leaders who make principled decisions in dilemmas build lasting trust, even when those decisions are costly in the short term.",
        },
      ],
      check: [
        "What should guide a leader in an ethical dilemma?",
        "Why should a mediator decline a gift from one party?",
        "Which of the four questions do you find most helpful, and why?",
      ],
      insight: "When interests collide, choose principle; trust built on it lasts.",
    }),
  ],
};
