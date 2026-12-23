import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose-to-Peace · Level 1: Foundation – Personal Peace Leadership. */
export const PEACE_LEVEL_1: Record<string, AuthoredModule> = {
  "P2P 101": {
    lessons: [
      lesson({
        hook: "Many conflicts we blame on others begin quietly inside us: a trigger we did not notice, an assumption we did not question or a reaction we did not choose.",
        teaching: [
          "Self-awareness is the ability to understand your own thoughts, emotional triggers, biases and habitual conflict styles. A trigger is something that provokes a strong emotional reaction, such as being interrupted, criticised or ignored. A bias is a tendency to favour or judge people or ideas unfairly. A conflict style is your usual way of responding to disagreement: avoiding, giving in, competing, compromising or collaborating.",
          "Self-awareness is the foundation of personal peace leadership. You cannot manage what you do not notice. When you know your triggers, you can prepare for them. When you recognise your biases, you can correct them. When you understand your conflict style, you can choose a more constructive response instead of reacting automatically.",
        ],
        inPractice: [
          "Noticing that you become defensive whenever someone questions your decisions.",
          "Recognising that you tend to avoid conflict until it explodes.",
          "Becoming aware that you judge people from a certain background before you know them.",
        ],
        insight: "Peace with others begins with honest awareness of yourself.",
        practice: "Write down three situations that trigger strong reactions in you, one bias you have noticed in yourself and your usual conflict style. Bring these to your next peer dialogue for discussion.",
      }),
      lesson({
        hook: "Two people witness the same event and tell completely different stories about it. Often, the difference lies not in what happened, but in who they are.",
        teaching: [
          "Our identity, beliefs and lived experience shape how we interpret others' actions. Family upbringing teaches us what is normal, respectful or threatening. Culture shapes our expectations about roles, communication and conflict. Trauma can make us hyper-alert to danger or rejection. Core beliefs, such as \"People cannot be trusted\" or \"I must always win\", colour every interaction.",
          "These influences are not wrong in themselves; they are part of who we are. But when we are unaware of them, we may misread others' intentions, react to old wounds instead of present realities and escalate conflicts unnecessarily. Understanding our own lens helps us see others more clearly and fairly.",
        ],
        inPractice: [
          "Realising that you interpret silence as anger because of how conflict was handled in your family.",
          "Recognising that a cultural belief about age affects how you treat younger colleagues.",
          "Understanding that a past betrayal makes you suspicious of new friendships.",
        ],
        insight: "We do not see others as they are; we often see them as we are.",
        practice: "Reflect on one belief from your upbringing or culture that affects how you respond to conflict. Write where it came from, how it helps you and how it may sometimes lead you to misread others.",
      }),
      lesson({
        hook: "Between what happens to you and how you respond, there is a space. In that space lies your power to choose peace.",
        teaching: [
          "Emotional regulation is the ability to manage your emotions so that they inform your decisions without controlling them. Under pressure, many people react defensively by shouting, withdrawing, blaming or saying things they later regret. Emotional regulation creates a pause between stimulus and response.",
          "Practical tools help: breathing slowly, counting to ten, naming the emotion (\"I feel angry\"), stepping away briefly or asking a question instead of making an accusation. These moments of pause allow you to move from defensive reaction to calm, constructive choice. Over time, this skill can transform relationships at home, at work and in the community.",
        ],
        inPractice: [
          "Taking three slow breaths before responding to a provocative comment.",
          "Saying, \"I need a few minutes to think,\" during a heated discussion.",
          "Naming your emotion silently: \"I'm feeling disrespected right now.\"",
        ],
        insight: "The pause between reaction and response is where peace is chosen.",
        practice: "Choose one regulation tool (breathing, counting, naming the emotion or stepping away). Practise it every time you feel a strong emotion this week, and record what happened when you used it.",
      }),
      lesson({
        hook: "Pride hides weaknesses and exaggerates strengths. Insecurity hides strengths and exaggerates weaknesses. Peace leaders see both honestly.",
        teaching: [
          "Every person has strengths, such as patience, listening, courage or organisation, and limitations, such as impatience, quick temper or difficulty with criticism. Balance means using your strengths without pride and owning your limitations without defensiveness.",
          "This balance contributes to responsible behaviour. Leaders who know their strengths can offer them confidently in service of peace. Leaders who own their limitations can ask for help, accept correction and avoid situations where their weaknesses could cause harm. Neither boasting nor denial builds trust; honest self-knowledge does.",
        ],
        inPractice: [
          "Offering your gift of listening to help two colleagues resolve a misunderstanding.",
          "Admitting, \"I can be impatient, so please tell me if I interrupt.\"",
          "Asking a calmer colleague to lead a tense meeting where your temper might be tested.",
        ],
        insight: "Knowing your strengths makes you useful; owning your limits makes you trustworthy.",
        practice: "List three strengths and three limitations that affect how you handle relationships and conflict. For one limitation, write a practical step you will take to manage it responsibly.",
      }),
      lesson({
        hook: "A person at war with themselves often brings that war into every room they enter. A person at peace creates safety for others.",
        teaching: [
          "Inner peace and outer peace are connected. Personal wellbeing, including rest, emotional health and a sense of purpose, makes it easier to respond calmly. Self-acceptance reduces the need to prove yourself through conflict. Accountability, owning your mistakes and making amends, builds trust in relationships.",
          "When you cultivate inner peace, others feel safer around you. They are more willing to share honestly, disagree respectfully and resolve conflicts. Peace leaders understand that their own wellbeing is not selfish; it is part of their contribution to a peaceful family, workplace and community.",
        ],
        inPractice: [
          "Taking regular rest so that exhaustion does not turn into irritability.",
          "Apologising sincerely when your words have hurt someone.",
          "Creating space in conversations for others to speak without fear of attack.",
        ],
        insight: "Peace flows outward from a settled heart.",
        practice: "Identify one personal attitude or behaviour that could affect your relationships. Write how greater self-awareness could help you address it, and create your Personal Self-Awareness & Conflict-Trigger Management Plan with your triggers, early warning signs and chosen responses. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "What does self-awareness include, according to P2P 101?",
        [
          "Knowing other people's weaknesses",
          "Understanding your own thoughts, emotional triggers, biases and conflict styles",
          "Avoiding all emotions",
          "Always agreeing with others",
        ],
        1,
        "Self-awareness is the foundation of personal peace leadership.",
      ),
      q(
        "How can identity, beliefs and lived experience affect conflict?",
        [
          "They shape how we interpret others' actions, sometimes leading us to misread them",
          "They have no influence on conflict",
          "They always make us more peaceful",
          "They only affect children",
        ],
        0,
        "Upbringing, culture, trauma and core beliefs colour our interpretations.",
      ),
      q(
        "What is the purpose of emotional regulation?",
        [
          "To suppress all emotions permanently",
          "To win every argument",
          "To create a pause between stimulus and response, enabling calm, constructive choices",
          "To avoid all difficult conversations",
        ],
        2,
        "Regulation moves us from defensive reaction to constructive choice.",
      ),
      q(
        "What does balancing strengths and limitations mean?",
        [
          "Hiding weaknesses and exaggerating strengths",
          "Focusing only on weaknesses",
          "Ignoring both strengths and weaknesses",
          "Using strengths without pride and owning limitations without defensiveness",
        ],
        3,
        "Honest self-knowledge builds trust and responsible behaviour.",
      ),
      q(
        "How does inner peace relate to outer peace?",
        [
          "Personal wellbeing, self-acceptance and accountability help create safety for others",
          "They are unrelated",
          "Inner peace is selfish",
          "Outer peace must come first",
        ],
        0,
        "Peace flows outward from a settled heart.",
      ),
    ],
    exam: [
      q(
        "Moses always becomes defensive when his decisions are questioned and often escalates disagreements. What should he develop first?",
        ["Self-awareness of his triggers", "Stronger arguments", "More authority", "Avoidance of all meetings"],
        0,
        "Recognising triggers allows him to prepare and respond differently.",
      ),
      q(
        "A woman raised in a home where silence meant anger assumes her quiet colleague is angry with her. What is happening?",
        [
          "Her colleague is definitely angry",
          "Her lived experience is shaping her interpretation of her colleague's behaviour",
          "She has excellent emotional regulation",
          "Silence always means anger",
        ],
        1,
        "Our backgrounds can lead us to misread others' intentions.",
      ),
      q(
        "During a heated community meeting, a leader says, \"Let's take five minutes before we continue.\" Which skill is he using?",
        ["Avoidance", "Bias", "Emotional regulation", "Competition"],
        2,
        "Creating a pause allows calmer, more constructive responses.",
      ),
      q(
        "A quick-tempered leader asks a calmer colleague to chair a tense negotiation. What does this show?",
        [
          "Weakness and lack of leadership",
          "Avoidance of responsibility",
          "Pride",
          "Responsible ownership of a limitation",
        ],
        3,
        "Owning limitations without defensiveness leads to responsible behaviour.",
      ),
      q(
        "Why does P2P 101 say personal wellbeing is not selfish for a peace leader?",
        [
          "Because inner peace helps create safety and trust for others",
          "Because peace leaders should only focus on themselves",
          "Because wellbeing replaces accountability",
          "Because others are responsible for our peace",
        ],
        0,
        "A peace leader's wellbeing is part of their contribution to peaceful relationships.",
      ),
    ],
  },

  "P2P 102": {
    lessons: [
      lesson({
        hook: "Almost everyone wishes for peace. Far fewer decide to build it. Purpose turns a wish into a direction.",
        teaching: [
          "Purpose acts as a peace compass. Without purpose, people may wish for peace while waiting for others to create it. With purpose, they move from passive wishing to intentional, purpose-led peacebuilding: understanding that they have a role to play and choosing to act on it.",
          "Discovering your purpose for peace means identifying how your life can contribute to harmony, justice and reconciliation in your relationships and community. It gives meaning to everyday choices: how you speak, how you treat people who differ from you and how you respond to division.",
        ],
        inPractice: [
          "A teacher who sees her purpose as forming young people who resolve disagreements respectfully.",
          "A trader who uses his position in the market to calm disputes between vendors.",
          "A youth who commits to countering hate speech among friends online.",
        ],
        insight: "Peace is not only something we wish for; it is something we are called to build.",
        practice: "Write one paragraph describing what peace would look like in your family, workplace or community, and one sentence describing the role you believe you are called to play in building it.",
      }),
      lesson({
        hook: "Peacebuilding does not need everyone to have the same gifts. It needs everyone to bring the gifts they have.",
        teaching: [
          "An inventory for peace maps how your natural gifts, values and experiences can serve peace. Gifts such as listening, organising, mediating, teaching and encouraging all contribute differently. A good listener helps people feel heard. An organiser brings people together. A mediator helps parties find agreement. A teacher spreads understanding. An encourager gives hope.",
          "Your values, such as fairness, compassion and respect, shape why you care about peace. Your experiences, including conflicts you have lived through, can give you empathy and insight. Together, these form your unique contribution to peace.",
        ],
        inPractice: [
          "Using your gift of listening to support a friend in a family dispute.",
          "Using organising skills to bring rival youth groups together for a sports event.",
          "Drawing on your experience of displacement to support refugees in your community.",
        ],
        insight: "Your gifts, values and experiences are the tools you bring to peace.",
        practice: "Create your peace inventory with three lists: my gifts, my values and my experiences relevant to peace. Circle the items that connect, and write one sentence describing your unique contribution.",
      }),
      lesson({
        hook: "Courts, governments and peace agreements matter, but they cannot create peace in a home, a classroom or a market. That work belongs to ordinary people.",
        teaching: [
          "Formal institutions such as courts, police, government offices and international bodies play an important role in maintaining peace and justice. But sustainable peace also begins in everyday places: homes, schools, markets, places of worship and neighbourhoods. Everyday peacebuilders are the people who prevent, calm and resolve conflict in daily life.",
          "Peacebuilding is a personal responsibility, not only the work of institutions. When ordinary people refuse to spread rumours, mediate small disputes, include those who are excluded and model respect, they prevent many conflicts from growing. Institutions are strongest when communities are already committed to peace.",
        ],
        inPractice: [
          "A mother teaching her children to resolve quarrels with words rather than fists.",
          "A neighbour helping two families settle a boundary dispute before it reaches the courts.",
          "A school prefect stopping bullying before it becomes violence.",
        ],
        insight: "Sustainable peace is built first where people live, not only where laws are made.",
        practice: "List three everyday places where you spend time. For each, write one way conflict could arise there and one way you could act as an everyday peacebuilder.",
      }),
      lesson({
        hook: "In times of tension, rumours spread faster than facts and anger spreads faster than understanding. Purpose helps you stand firm.",
        teaching: [
          "Social challenges such as political tension, ethnic division, land disputes, unemployment and misinformation can easily inflame conflict. Rumour-mongering spreads unverified and often harmful stories. Retaliation, responding to harm with harm, creates cycles of violence.",
          "Purpose clarity helps you resist these forces. When you know you are called to build peace, you are more likely to verify information before sharing it, to refuse to join divisive talk and to respond to harm with constructive action rather than revenge. Purpose gives you a reason to choose differently from the crowd.",
        ],
        inPractice: [
          "Checking a shocking message before forwarding it to others.",
          "Changing the subject or speaking up when friends use divisive language about another group.",
          "Encouraging dialogue rather than revenge after a community incident.",
        ],
        insight: "Purpose gives you the strength to resist division when it is easier to join it.",
        practice: "Think of a recent rumour, divisive comment or call for retaliation you encountered. Write how you responded and how your purpose for peace could guide a better response next time.",
      }),
      lesson({
        hook: "You do not need to travel far to make peace. Your sphere of influence, the people and places you already reach, is your first field of service.",
        teaching: [
          "Your sphere of influence includes the people you interact with regularly: family, friends, colleagues, neighbours, community groups and online networks. Within it are concrete opportunities to promote harmony, such as mediating a dispute, welcoming a newcomer, organising a dialogue or simply modelling respect.",
          "Stepping into your sphere of influence means moving from awareness to action. Identify specific opportunities, choose one and act. Small, consistent acts of peacebuilding, repeated across many people, transform communities.",
        ],
        inPractice: [
          "Organising a conversation between neighbours who have stopped speaking.",
          "Starting a peace club at your school or place of worship.",
          "Using your social media to share messages of unity and accurate information.",
        ],
        insight: "Start where you are; your sphere of influence is your peace assignment.",
        practice: "Describe how you could use your abilities and influence to address a peace-related challenge in your community. Write your Personal Peacebuilding Purpose Statement and one Community Action Idea you will begin within the next month. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does purpose act as a peace compass?",
        [
          "It replaces the need for action",
          "It moves people from passive wishing for peace to intentional, purpose-led peacebuilding",
          "It only applies to government leaders",
          "It makes conflict impossible",
        ],
        1,
        "Purpose turns a general wish for peace into a personal direction for action.",
      ),
      q(
        "Which of these is a gift that can serve peace, according to P2P 102?",
        ["Mediating", "Spreading rumours", "Retaliating", "Avoiding everyone"],
        0,
        "Listening, organising, mediating, teaching and encouraging all contribute to peace.",
      ),
      q(
        "Why does the module say sustainable peace begins in everyday places?",
        [
          "Because institutions are unimportant",
          "Because only governments can make peace",
          "Because homes, schools, markets and neighbourhoods are where many conflicts start and can be prevented",
          "Because everyday conflicts never matter",
        ],
        2,
        "Everyday peacebuilders prevent and resolve conflicts before they grow.",
      ),
      q(
        "How does purpose clarity help in responding to social challenges?",
        [
          "It encourages joining divisive talk",
          "It removes all social challenges",
          "It makes retaliation easier",
          "It helps people resist division, rumour-mongering and retaliation",
        ],
        3,
        "Purpose gives a reason to choose differently from the crowd.",
      ),
      q(
        "What is your sphere of influence?",
        [
          "The people and places you already reach regularly",
          "Only people in government",
          "Only your online followers",
          "Places far from where you live",
        ],
        0,
        "Your sphere of influence is your first field of peace service.",
      ),
    ],
    exam: [
      q(
        "A community member says, \"Peace is the government's job, not mine.\" How would P2P 102 respond?",
        [
          "Agree, since only institutions can build peace",
          "Peacebuilding is also a personal responsibility, beginning in homes, schools, markets and neighbourhoods",
          "Peace is impossible anyway",
          "Only religious leaders build peace",
        ],
        1,
        "Institutions matter, but sustainable peace needs everyday peacebuilders.",
      ),
      q(
        "A young woman receives an alarming message accusing another ethnic group of planning violence. What response reflects P2P 102?",
        [
          "Forward it immediately to warn others",
          "Add her own comments and share it",
          "Ignore all messages forever",
          "Verify the information before sharing and refuse to spread unverified rumours",
        ],
        3,
        "Purpose clarity helps resist rumour-mongering, which fuels conflict.",
      ),
      q(
        "A man with a gift for organising brings rival youth groups together for a football tournament. What is he doing?",
        [
          "Using his gifts in service of peace",
          "Avoiding conflict",
          "Retaliating",
          "Relying on formal institutions",
        ],
        0,
        "An inventory for peace shows how personal gifts can serve harmony.",
      ),
      q(
        "Which statement best describes a Personal Peacebuilding Purpose Statement?",
        [
          "A list of complaints about community leaders",
          "A legal document",
          "A clear expression of the role you are called to play in building peace, connected to your gifts and values",
          "A summary of government policy",
        ],
        2,
        "The statement links your gifts, values and experiences to your contribution to peace.",
      ),
      q(
        "Why are small, consistent acts of peacebuilding important?",
        [
          "Because they are easy and unimportant",
          "Because, repeated across many people, they can transform communities",
          "Because they replace institutions",
          "Because large acts are always harmful",
        ],
        1,
        "Everyday actions in many spheres of influence add up to community-wide change.",
      ),
    ],
  },

  "P2P 103": {
    lessons: [
      lesson({
        hook: "When people trust their leaders, disagreements can be managed peacefully. When trust collapses, even small disputes can become violent.",
        teaching: [
          "Ethical leadership is leading according to moral principles: doing what is right, fair and honest, especially when it is difficult. Trust is the currency of peace: communities with high trust resolve conflicts through dialogue, while communities with low trust are prone to suspicion, division and violence.",
          "Integrity is the foundation of trust. When leaders consistently act with honesty and fairness, people believe their words and accept their decisions, even when they disagree. When leaders act unethically, they spend trust they may never regain, and the community pays the price in conflict.",
        ],
        inPractice: [
          "A local council chair who publishes how community funds are spent.",
          "A religious leader who treats members from all backgrounds equally.",
          "A youth leader who keeps promises made to the group.",
        ],
        insight: "Trust is the currency of peace, and integrity is how it is earned.",
        practice: "Think of a leader you trust and one you do not. Write what each has done to build or lose trust, and what this teaches you about ethical leadership and peace.",
      }),
      lesson({
        hook: "Peace-building character is not a single quality. It rests on several pillars that hold each other up.",
        teaching: [
          "This module identifies five pillars of peace-building character. Honesty means telling the truth and refusing deception. Fairness and impartiality mean treating everyone equally, without favouring friends, family or tribe. Transparency means being open about decisions and resources. Humility means recognising that you do not have all the answers and serving rather than dominating. Accountability means answering for your actions and accepting correction.",
          "Each pillar strengthens peace. Honesty builds trust. Fairness prevents resentment. Transparency reduces suspicion. Humility opens space for dialogue. Accountability ensures mistakes are corrected. When any pillar is missing, conflict finds an opening.",
        ],
        inPractice: [
          "Honesty: admitting a mistake in how relief items were distributed.",
          "Impartiality: hiring the most qualified candidate, not a relative.",
          "Transparency: explaining publicly how a difficult decision was made.",
        ],
        insight: "Character built on five strong pillars can hold a community together under pressure.",
        practice: "Rate yourself from 1 to 5 on each pillar: honesty, fairness, transparency, humility and accountability. Choose the weakest pillar and write one action you will take this week to strengthen it.",
      }),
      lesson({
        hook: "Many conflicts that look like ethnic, political or religious disputes are, at their root, about unfairness, broken trust or abuse of power.",
        teaching: [
          "Unethical conduct fuels conflict. Prejudice, judging people negatively because of their group, creates division and hostility. Nepotism, favouring relatives or friends in jobs, contracts or opportunities, breeds resentment among those excluded. Broken trust, through lies, broken promises or corruption, makes people suspicious of leaders and institutions. Abuse of power, using authority to harm, exploit or silence others, can provoke resistance and violence.",
          "Understanding these patterns helps peace leaders recognise warning signs early. Leaders who refuse prejudice, avoid nepotism, keep their word and use power responsibly remove many of the sparks that ignite conflict.",
        ],
        inPractice: [
          "A community erupts in protest after jobs at a new project go only to the leader's clan.",
          "Residents refuse to cooperate with a leader who has repeatedly broken promises.",
          "Prejudiced comments by an official deepen tension between two groups.",
        ],
        insight: "Unfairness is one of the most reliable seeds of conflict.",
        practice: "Identify a conflict you know about, local or national. Write which forms of unethical conduct, such as prejudice, nepotism, broken trust or abuse of power, may have contributed to it, and what ethical leadership could have done differently.",
      }),
      lesson({
        hook: "Some leaders speak beautifully about justice in public but treat people unfairly in private. Eventually, the private story becomes public.",
        teaching: [
          "Values-to-action consistency means practising the same ethical standards in private dealings as in public leadership. It means being honest in personal business, fair to family members and staff, and respectful to people with no power to reward you.",
          "Consistency matters because character is tested most in private. People watch how leaders behave when they think no one important is looking. Leaders whose private conduct contradicts their public message lose credibility, and their peace efforts lose power.",
        ],
        inPractice: [
          "Paying workers fairly and on time, even when no one is checking.",
          "Treating your domestic worker with the same respect you show visitors.",
          "Refusing a private bribe while publicly campaigning against corruption.",
        ],
        insight: "What you do in private gives power, or emptiness, to what you say in public.",
        practice: "Identify one area where your private conduct may not match your public values. Write a specific change you will make to bring them into alignment, and share it with an accountability partner.",
      }),
      lesson({
        hook: "The hardest ethical decisions are not between right and wrong, but between what is right and what is convenient, popular or personally rewarding.",
        teaching: [
          "Ethical dilemmas arise when interests collide: when doing the right thing conflicts with convenience, loyalty to your tribe or friends, or personal gain. For example, a leader may be pressured to favour a relative, cover up a friend's wrongdoing or accept a gift that compromises their independence.",
          "Navigating dilemmas requires choosing principle over convenience. Helpful questions include: What is fair to everyone involved? What would I do if this were made public? What do my values require? Who could advise me? Leaders who make principled decisions in dilemmas build lasting trust, even if those decisions are costly in the short term.",
        ],
        inPractice: [
          "Declining to give a contract to a friend's company when another bid is better.",
          "Reporting a colleague's corruption despite friendship.",
          "Refusing a gift from a party involved in a dispute you are mediating.",
        ],
        insight: "Principle chosen over convenience is the moment leadership earns its trust.",
        practice: "Describe a situation in which a leader must make a difficult ethical decision, and explain how you would respond using the questions from this lesson. Write your Personal Ethical Leadership Covenant: five commitments you will keep when interests collide. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "Why does P2P 103 describe trust as the currency of peace?",
        [
          "Because high trust allows conflicts to be resolved through dialogue, while low trust breeds suspicion and violence",
          "Because trust can be bought",
          "Because trust is unimportant in leadership",
          "Because peace depends only on laws",
        ],
        0,
        "Integrity earns trust, and trust allows peaceful resolution of conflicts.",
      ),
      q(
        "Which list shows the five pillars of peace-building character?",
        [
          "Wealth, power, fame, charm and authority",
          "Speed, strength, competition, loyalty and secrecy",
          "Honesty, fairness/impartiality, transparency, humility and accountability",
          "Popularity, influence, connections, status and titles",
        ],
        2,
        "These pillars together strengthen trust and peace.",
      ),
      q(
        "What is nepotism?",
        [
          "Treating everyone equally",
          "Being transparent about decisions",
          "Admitting mistakes",
          "Favouring relatives or friends in jobs, contracts or opportunities",
        ],
        3,
        "Nepotism breeds resentment among those excluded and fuels conflict.",
      ),
      q(
        "What does values-to-action consistency mean?",
        [
          "Practising the same ethical standards in private as in public",
          "Behaving well only in public",
          "Changing values depending on the audience",
          "Having different rules for friends",
        ],
        0,
        "Character is tested most in private, and consistency builds credibility.",
      ),
      q(
        "What should guide a leader in an ethical dilemma?",
        [
          "Convenience",
          "Principle over convenience, tribe, friendship or personal gain",
          "Loyalty to friends above all",
          "Whatever is most popular",
        ],
        1,
        "Principled decisions build lasting trust, even when costly.",
      ),
    ],
    exam: [
      q(
        "After a leader gives all project jobs to his own clan, protests break out. Which unethical conduct most likely fuelled the conflict?",
        ["Transparency", "Humility", "Nepotism and favouritism", "Accountability"],
        2,
        "Favouring one's own group breeds resentment and conflict.",
      ),
      q(
        "A local leader publishes a full account of how community funds were spent. Which pillar is she demonstrating?",
        ["Transparency", "Prejudice", "Abuse of power", "Nepotism"],
        0,
        "Transparency reduces suspicion and strengthens trust.",
      ),
      q(
        "A politician campaigns against corruption but privately accepts bribes. What principle is broken?",
        ["Emotional regulation", "Inclusion", "Positive peace", "Values-to-action consistency"],
        3,
        "Private conduct that contradicts public values destroys credibility.",
      ),
      q(
        "A mediator is offered a generous gift by one party in a dispute. What is the ethical response?",
        [
          "Accept it quietly",
          "Decline it to protect impartiality",
          "Accept it and favour that party",
          "Accept it and tell no one",
        ],
        1,
        "Accepting gifts from a party compromises fairness and trust.",
      ),
      q(
        "Which question best helps a leader navigate an ethical dilemma?",
        [
          "\"What would I do if this decision were made public?\"",
          "\"How can I benefit most?\"",
          "\"What will my friends prefer?\"",
          "\"How can I avoid being noticed?\"",
        ],
        0,
        "Asking whether a decision could withstand public scrutiny tests its integrity.",
      ),
    ],
  },
};
