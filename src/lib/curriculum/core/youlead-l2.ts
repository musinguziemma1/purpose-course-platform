import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** YouLead! · Level 2: the core teaching of each lesson, one section per strand of its topic or, for integration lessons, per influence. */
export const YOULEAD_CORE_2: Record<string, LessonCore[]> = {
  "YL 201": [
    core({
      objectives: [
        "Recognise victim-focused questions in your own thinking.",
        "Replace them with empowering, solution-focused questions.",
        "Explain how questions direct attention and action.",
      ],
      hook: "After being turned down for a job, one young man asks, \"Why does this always happen to me?\" Another asks, \"What skills do I need to build to be ready next time?\" The rejection was the same. Their next year will not be.",
      sections: [
        {
          heading: "How questions direct action",
          body: "The questions you ask yourself direct your attention, and attention directs action. Your mind works hard to answer whatever question you give it. Ask \"Why am I so useless?\" and it will find reasons. Ask \"What is one thing I can improve?\" and it will find options. Changing your questions is one of the fastest ways to change your behaviour.",
        },
        {
          heading: "Victim-focused questions",
          body: "Victim-focused questions such as \"Why me?\", \"Whose fault is this?\" and \"Why is life so unfair?\" keep you stuck in frustration and blame. They feel natural when you are hurt, and sometimes the unfairness is real. But these questions point attention at what you cannot control, which leaves you feeling powerless and waiting for others to change.",
        },
        {
          heading: "Empowering, solution-focused questions",
          body: "Empowering questions such as \"What can I learn?\", \"What is within my control?\" and \"What is one step I can take now?\" move you towards action. Leaders train themselves to notice victim questions and swap them for empowering ones. This does not deny real problems or injustice. It chooses to focus energy where it can make a difference, which is often where change begins.",
        },
      ],
      check: [
        "How do questions direct attention and action?",
        "What victim-focused question do you ask yourself most often?",
        "What empowering question will you replace it with?",
      ],
      insight: "Change your questions and you change your actions.",
    }),
    core({
      objectives: [
        "Identify your non-negotiable values.",
        "Explain the knowing-doing gap.",
        "Prepare your values to govern conduct under pressure.",
      ],
      hook: "A young woman says honesty is her top value. Yet she tells small lies to avoid minor inconvenience: she says she is on the way when she has not left, or that she did not see a message she ignored. She is not a bad person. She has a gap between knowing and doing.",
      sections: [
        {
          heading: "Non-negotiable values",
          body: "Values are the principles you consider most important, such as honesty, respect, faith, fairness and excellence. Non-negotiable values are the few you will not compromise, whatever the pressure or reward. Naming three to five of them clearly is a leadership decision, because values that are vague are easily traded away in the moment.",
        },
        {
          heading: "The knowing-doing gap",
          body: "The knowing-doing gap is the distance between the values you claim and the way you actually behave. Most people know what is right; the gap appears when doing right is costly, tiring or unpopular. Small gaps, repeated, quietly reshape character. Noticing your own gaps honestly is the first step to closing them.",
        },
        {
          heading: "Values that govern under pressure",
          body: "Closing the gap requires deciding in advance. Rehearse pressure situations: what will you do if a friend asks you to cover for a lie, or a sponsor asks you to inflate figures? When values are clear and decided beforehand, they govern conduct in the moment instead of being debated under stress. Leaders whose actions consistently reflect their values earn deep trust.",
        },
      ],
      check: [
        "What is the knowing-doing gap?",
        "What are your three non-negotiable values?",
        "Which pressure situation will you rehearse in advance?",
      ],
      insight: "Values decided in advance hold firm under pressure.",
    }),
    core({
      objectives: [
        "Examine how time, energy and money reveal real priorities.",
        "Distinguish what matters most from urgent noise.",
        "Realign one resource with a stated priority.",
      ],
      hook: "A young man says family comes first. But he spends every evening out with friends and rarely sees his family. His words say one thing; his calendar says another. Which one tells the truth?",
      sections: [
        {
          heading: "Time",
          body: "Time is the clearest record of priorities. Look at how you spent last week: hours on study, family, rest, service, entertainment and social media. Many people are surprised by the result. Priorities influence actions only when they claim a place in your calendar, ideally your best hours rather than leftovers.",
        },
        {
          heading: "Energy",
          body: "Energy matters as much as time. You can spend an evening with family while giving them only tired, distracted attention. Aligning energy means giving your freshest focus to what matters most: studying when you are alert, being fully present with people you love and protecting rest so that energy is available.",
        },
        {
          heading: "Money",
          body: "Money reveals priorities too. If you say education matters but spend most of your money on airtime and outings, your spending tells a different story. A simple budget that funds priorities first, such as savings, learning, giving and essentials, before wants brings money into line with values.",
        },
        {
          heading: "Rather than urgent noise",
          body: "Urgent noise, such as notifications, distractions and other people's demands, crowds out what matters unless you plan ahead. Aligning actions with priorities means saying no to lesser things and reviewing regularly whether your actions match your words. When they do, you feel focused and purposeful; when they do not, you feel scattered.",
        },
      ],
      check: [
        "Where are your real priorities revealed?",
        "Which resource, time, energy or money, is least aligned with your priorities?",
        "What will you change this week to align it?",
      ],
      insight: "Your calendar and your spending tell the truth about your priorities.",
    }),
    core({
      objectives: [
        "Recognise unhelpful habitual self-talk.",
        "Question assumptions before acting on them.",
        "Choose accurate, constructive mental attitudes.",
      ],
      hook: "\"I'll fail anyway, so why try?\" One thought like this, believed without question, can stop a young person from studying, applying or speaking up. Thoughts quietly steer behaviour all day long.",
      sections: [
        {
          heading: "Habitual self-talk",
          body: "Self-talk is the running commentary in your mind. Negative self-talk such as \"I'm not good enough\" or \"I always mess up\" reduces effort and confidence. You cannot always stop a thought from arriving, but you can choose whether to believe and follow it. Noticing your self-talk is the first step to changing it.",
        },
        {
          heading: "Assumptions",
          body: "Assumptions are conclusions we reach without checking: \"They don't like me\", \"The teacher is against me\", \"No one will support this idea.\" Assumptions shape how we treat people, often creating the very outcome we feared. Leaders test assumptions by asking questions and looking for evidence before acting.",
        },
        {
          heading: "Mental attitudes",
          body: "Mental attitudes such as cynicism, fear or optimism colour every decision. A cynical attitude expects the worst and stops trying; a constructive attitude looks for what can work. Healthy positive thinking is not pretending everything is fine. It is thinking accurately and constructively.",
        },
        {
          heading: "Testing and replacing thoughts",
          body: "When an unhelpful thought appears, test it: Is it true? What is the evidence? What would I tell a friend who thought this? Then replace it with an accurate, constructive thought: \"I failed before because I didn't prepare; this time I have a plan.\" This is a powerful leadership discipline, because leaders' thoughts shape their decisions and their teams.",
        },
      ],
      check: [
        "How do thoughts influence actions?",
        "How would you test the thought \"I'll fail anyway\"?",
        "What constructive thought will you practise this week?",
      ],
      insight: "Think accurately and constructively, and your actions will follow.",
    }),
    core({
      objectives: [
        "Analyse a real decision through questions, values, priorities and thoughts.",
        "Identify which filter most influenced the decision.",
        "Build self-awareness for future decisions.",
      ],
      hook: "A well-paid part-time job is offered to a student in her final year. The money would help her family. The hours would cut deep into her study time. Four hidden filters will shape what she decides, whether she notices them or not.",
      sections: [
        {
          heading: "Questions",
          body: "Is she asking \"What do I gain right now?\" or \"What will serve my purpose and my family best over time?\" The question she asks will decide which options she even considers. An empowering question might be: \"Is there a way to meet the family's need without sacrificing my exams?\"",
        },
        {
          heading: "Values",
          body: "Does the job align with her non-negotiables? If she values both family responsibility and excellence in her studies, she must weigh them honestly rather than letting one silently win. Values clarified in advance help her see what she will and will not compromise.",
        },
        {
          heading: "Priorities",
          body: "What would the job take from her top commitments, such as revision time, rest and health? Mapping the weekly hours makes the cost visible. Perhaps fewer hours, weekend-only work or a start date after exams would honour her priorities better. Seeing the trade-off clearly turns a pressured choice into a deliberate one.",
        },
        {
          heading: "Thoughts and the roundtable",
          body: "Are fear or scarcity driving the decision, such as the thought \"If I refuse, there will never be another chance\"? Testing that thought may reveal more options. In the roundtable, you will analyse one of your real decisions through these four filters. Peers will help you see blind spots, and you will identify which filter most influenced your action. This self-awareness is the foundation for better decisions.",
        },
      ],
      check: [
        "What are the four filters behind decisions?",
        "Which filter most influences your own decisions?",
        "What real decision will you analyse in the roundtable?",
      ],
      insight: "Understanding why you decide is the first step to deciding better.",
    }),
  ],
  "YL 202": [
    core({
      objectives: [
        "Understand how peer influence works.",
        "Select iron-sharpening companions.",
        "Set healthy boundaries against negative pressure.",
      ],
      hook: "A young man's friends mock anyone who studies. Slowly, he stops studying too. He never decided to fail; he decided to belong. That is how powerful peer influence can be.",
      sections: [
        {
          heading: "Peer influence",
          body: "Friends influence actions through example, expectation and pressure. Positive influence encourages growth, honesty, discipline and purpose. Negative influence encourages compromise, risky behaviour, laziness or dishonesty, often through the quiet pressure of wanting to belong. Because influence works slowly, people often notice it only after their habits have already changed.",
        },
        {
          heading: "Iron-sharpening companions",
          body: "Iron-sharpening companions challenge you to grow, tell you the truth and support your purpose. They celebrate your progress, question your excuses and are happy when you succeed. Seeking such friends deliberately, in study groups, clubs, faith communities or service projects, is one of the wisest leadership decisions you can make.",
        },
        {
          heading: "Healthy boundaries",
          body: "Setting boundaries with those who exert negative pressure is also a leadership decision. Boundaries can be respectful: you can remain kind while limiting time, influence or participation. You might still greet old friends warmly but decline invitations that lead to compromise. If any relationship involves threats, abuse or danger, talk to a trusted adult or leader.",
        },
      ],
      check: [
        "What is an iron-sharpening companion?",
        "How can you set a boundary while remaining kind?",
        "Which friendship most supports your purpose, and which pulls against it?",
      ],
      insight: "Choose companions who sharpen you, and set kind boundaries with those who dull you.",
    }),
    core({
      objectives: [
        "Examine how past successes shape present confidence.",
        "Examine how past failures and cultural conditioning shape habits and risk tolerance.",
        "Keep the wisdom of your past and release what limits you.",
      ],
      hook: "A young woman avoids starting a business because her community says, \"People like us aren't entrepreneurs.\" She has never failed at business. She has simply absorbed a message about what is possible.",
      sections: [
        {
          heading: "Past successes",
          body: "Past successes build confidence to try again. A student who once led a successful event is more likely to volunteer for the next one. Successes can also create blind spots, such as overconfidence or reluctance to try new methods. Reflecting on why something succeeded helps you repeat the right things.",
        },
        {
          heading: "Past failures",
          body: "Past failures may create fear of trying. Someone who was laughed at when speaking publicly may avoid it for years. Some caution is wise, but fear based on one painful moment can block growth long after the situation has changed. Asking \"What did I learn, and what is different now?\" loosens fear's grip.",
        },
        {
          heading: "Cultural conditioning",
          body: "Cultural conditioning is the set of messages absorbed from family, community and society about what is possible, appropriate or dangerous. Some messages carry wisdom, such as respect for elders. Others are outdated or limiting, such as beliefs about who can lead or start businesses. Examining these messages honestly gives you choice.",
        },
        {
          heading: "Habits and risk tolerance",
          body: "Together, these experiences shape present habits and how much risk you are willing to take. Leaders reflect on how their history affects their present actions, keeping the wisdom and releasing what limits them. Your past explains you, but it does not have to define you.",
        },
      ],
      check: [
        "How do past experiences shape risk tolerance?",
        "What cultural message about what is possible have you absorbed?",
        "Which lesson from your past will you keep, and which will you release?",
      ],
      insight: "Your past explains you, but it does not have to define you.",
    }),
    core({
      objectives: [
        "Explain how continuous learning expands your options.",
        "Grow in self-awareness of triggers and patterns.",
        "Respond with maturity rather than impulse.",
      ],
      hook: "Two years ago, a youth leader shouted at his team whenever a deadline slipped. Today, under the same pressure, he pauses, asks what happened and responds calmly. Nothing about the pressure has changed. He has.",
      sections: [
        {
          heading: "Continuous learning",
          body: "Continuous learning gives you new options and tools. A leader who learns about conflict resolution has more choices than shouting or avoiding; one who learns budgeting can solve problems that once felt impossible. Each new skill expands the range of wise actions available to you.",
        },
        {
          heading: "Self-awareness",
          body: "Self-awareness means recognising your triggers, patterns and tendencies: what makes you angry, when you procrastinate, how you react to criticism. Once you see a pattern, you can interrupt it. The leader who learned about his triggers could pause before reacting, because he knew what was coming.",
        },
        {
          heading: "Maturity: wiser, calmer responses",
          body: "Maturity is growth showing up in behaviour: responding calmly and wisely rather than impulsively. Mature leaders think about consequences, consider others' feelings and choose responses that build rather than destroy. Personal growth is not only private improvement. It changes how you treat others, how you lead and how you decide, and the people around you benefit.",
        },
      ],
      check: [
        "How does growth change your actions?",
        "What is one trigger you have learned to recognise?",
        "How do you respond differently now compared with two years ago?",
      ],
      insight: "As you grow, your responses become wiser and calmer.",
    }),
    core({
      objectives: [
        "Recognise how unhealed hurt shows up in behaviour.",
        "Understand fear and defensiveness as signs of old wounds.",
        "Transform pain into empathy, resilience and purposeful action.",
      ],
      hook: "Sometimes people react strongly to something small: a joke, a correction, a missed call. Often the reaction is not about the small thing at all. It is about an old wound that the small thing touched.",
      sections: [
        {
          heading: "Unhealed hurt",
          body: "Unhealed pain, such as rejection, loss, betrayal, abuse or humiliation, can influence actions in hidden ways. It may show up as anger, withdrawal, a need to control or difficulty trusting others. Recognising that pain is behind a pattern is not an excuse for harmful behaviour, but it is the first step towards changing it.",
        },
        {
          heading: "Fear and defensiveness",
          body: "Fear and defensiveness are common signs of old wounds. A person who was humiliated for mistakes may hide errors or attack anyone who points them out. A person who was abandoned may avoid close relationships. These responses once protected you, but in leadership they can damage trust and growth.",
        },
        {
          heading: "Processing pain with support",
          body: "Pain does not heal by being ignored. Acknowledging it and talking it through with trusted people, mentors, faith leaders or trained counsellors helps it lose its hidden power. Seeking help is a sign of strength. If pain includes thoughts of harming yourself or ongoing abuse, reach out to a trusted adult or professional immediately.",
        },
        {
          heading: "From pain to purpose",
          body: "When pain is processed, it can be transformed into empathy, resilience and purposeful action. Someone who survived bullying may become a strong advocate for inclusion; someone who lost a parent may support grieving young people. Many leaders' greatest contributions grow out of their own healed wounds.",
        },
      ],
      check: [
        "How can unhealed pain influence behaviour?",
        "Why is seeking help a sign of strength?",
        "How might a painful experience in your life become a source of empathy?",
      ],
      insight: "Healed pain can become a source of empathy and purpose.",
    }),
    core({
      objectives: [
        "Explore how friends, experiences, growth and pain shape one pattern of behaviour.",
        "Choose one constructive response.",
        "Plan follow-through with your accountability partner.",
      ],
      hook: "A gifted young leader avoids taking risks: she never volunteers to lead, never applies for opportunities and never shares her ideas first. On the surface, it looks like shyness. Underneath, four influences may be at work.",
      sections: [
        {
          heading: "Friends",
          body: "Do her peers discourage ambition or mock people who try? A friend group that laughs at effort makes risk-taking feel dangerous. Identifying this influence opens the possibility of seeking iron-sharpening companions who would encourage her to step forward.",
        },
        {
          heading: "Experiences",
          body: "Did a past failure create fear? Perhaps she once led a project that went badly and was criticised harshly. Recognising that experience, and what has changed since, helps her see that one bad outcome years ago does not predict every future attempt. She can keep the lesson and drop the fear.",
        },
        {
          heading: "Growth",
          body: "Has recent learning built new confidence she has not yet acted on? She may have developed skills, maturity and self-awareness that her old fears do not account for. Taking stock of growth, such as new skills, finished courses and feedback received, helps her update her picture of what she can do.",
        },
        {
          heading: "Pain and the roundtable",
          body: "Is there an unhealed hurt behind the fear, such as a parent's harsh words or public humiliation? Seeing the full picture allows a more constructive response. In the roundtable, you will explore how these four influences shape one of your own patterns. Peers will listen respectfully and offer perspective, and you will choose one constructive response, with your accountability partner supporting your follow-through.",
        },
      ],
      check: [
        "Why explore friends, experiences, growth and pain together?",
        "Which pattern of your own behaviour would you like to understand better?",
        "What constructive response will you commit to?",
      ],
      insight: "Understanding the roots of a pattern frees you to choose a better response.",
    }),
  ],
  "YL 203": [
    core({
      objectives: [
        "Recognise how gossip, cynicism and complaint shape thinking.",
        "Steer conversations towards solutions.",
        "Guard what enters your mind.",
      ],
      hook: "A team meeting keeps sliding into complaints about the school, the leaders and the lack of resources. Everyone leaves feeling worse. Then one member asks, \"What could we do about this?\" The mood shifts.",
      sections: [
        {
          heading: "Gossip, cynicism and complaint",
          body: "Gossip spreads distrust, cynicism spreads hopelessness and constant complaint spreads passivity. These conversations can feel bonding in the moment, because shared criticism creates a sense of belonging. But over time they shape how everyone thinks, making a group suspicious, discouraged and less likely to act.",
        },
        {
          heading: "Constructive, solution-oriented dialogue",
          body: "Constructive conversations name problems honestly and then move towards solutions. A simple question such as \"What could we do about this?\" or \"What is working that we can build on?\" can redirect a whole discussion. Leaders steer conversations towards solutions, refuse to spread gossip and speak about absent people as if they were present.",
        },
        {
          heading: "Guarding what enters your mind",
          body: "The conversations you join, the media you consume and the voices you follow online all shape your beliefs and expectations. Guarding your mind means choosing those inputs deliberately: limiting time with constant complainers, unfollowing accounts that breed cynicism and seeking out voices that inspire growth. Over time, the conversations you take part in become the way you think.",
        },
      ],
      check: [
        "How do conversations influence actions?",
        "What question could you use to redirect a complaining conversation?",
        "Which input to your mind will you reduce, and which will you increase?",
      ],
      insight: "The conversations you join become the way you think.",
    }),
    core({
      objectives: [
        "Recognise inferiority and self-doubt.",
        "Recognise false pride.",
        "Act in line with your true dignity and potential.",
      ],
      hook: "A young man never applies for leadership roles because he believes he is \"not leader material\". No one told him this recently. It is a picture of himself he has carried for years.",
      sections: [
        {
          heading: "Inferiority",
          body: "Inferiority is the belief that you are less capable or less valuable than others. It may come from poverty, school results, family comments or comparison with peers. Inferiority makes people hold back from opportunities, accept poor treatment and hide their gifts. It often has little to do with actual ability.",
        },
        {
          heading: "Self-doubt",
          body: "Self-doubt questions whether you can succeed, even when evidence suggests you can. Some doubt is healthy, keeping you humble and prepared. Persistent self-doubt, however, stops you trying. A useful test is to ask: what evidence do I actually have that I cannot do this, and what evidence suggests I can?",
        },
        {
          heading: "False pride",
          body: "False pride is an inflated self-image. It leads to arrogance, refusing advice, underestimating risks and looking down on others. False pride often covers deep insecurity: the person who cannot admit a mistake is frequently the one most afraid of being seen as weak. Like inferiority, it distorts behaviour and leads to poor decisions.",
        },
        {
          heading: "True dignity and potential",
          body: "A healthy self-image is aligned with your true dignity and potential. It is honest about weaknesses and confident about strengths. When you see yourself accurately, you are free to take on challenges, admit mistakes and grow, acting in line with who you truly are rather than who you fear you are.",
        },
      ],
      check: [
        "How do inferiority and false pride each distort behaviour?",
        "What evidence challenges a negative belief you hold about yourself?",
        "What opportunity would you take if you saw yourself accurately?",
      ],
      insight: "See yourself accurately, and you are free to grow.",
    }),
    core({
      objectives: [
        "Explain how micro-actions become automatic character.",
        "Use the habit loop to break a bad habit.",
        "Build a keystone positive routine.",
      ],
      hook: "A young woman scrolls on her phone every night when she feels bored in bed. She sleeps poorly, wakes tired and struggles all day. She has never decided to live this way. A small habit has decided for her.",
      sections: [
        {
          heading: "Micro-actions become character",
          body: "Habits are repeated micro-actions that become automatic over time. Because they run without thinking, they shape character and outcomes more than occasional big decisions do. A habit of keeping small promises builds reliability; a habit of small lies builds dishonesty. What you repeat, you become.",
        },
        {
          heading: "The habit loop",
          body: "Habits develop through a loop: a cue (a trigger), a routine (the action) and a reward (the benefit felt). For the night-time scroller, the cue is boredom in bed, the routine is scrolling and the reward is distraction. Understanding the loop shows you where to intervene.",
        },
        {
          heading: "Breaking bad habits",
          body: "Breaking a bad habit involves identifying the cue and replacing the routine with something healthier that offers a similar reward. The scroller might charge her phone outside the bedroom and keep a book by the bed. Making the bad habit harder and the good habit easier works better than relying on willpower alone.",
        },
        {
          heading: "Keystone positive routines",
          body: "Keystone habits, such as regular exercise, morning planning or daily reading, are especially powerful because they spark positive change in other areas. Someone who starts exercising often sleeps better, eats better and feels more confident. Choosing one keystone habit and keeping it consistently can reshape a whole lifestyle.",
        },
      ],
      check: [
        "What are the three parts of the habit loop?",
        "What is the cue for one of your bad habits?",
        "Which keystone habit will you build?",
      ],
      insight: "Change the routine in the loop, and the habit changes.",
    }),
    core({
      objectives: [
        "Practise mutual accountability.",
        "Communicate honestly and constructively.",
        "Build supportive partnerships in family, work and community.",
      ],
      hook: "Two friends agree to check on each other's goals every week and give honest feedback. A year later, both have achieved more than they would have alone. Relationships can reinforce growth, or reinforce decline.",
      sections: [
        {
          heading: "Mutual accountability",
          body: "Mutual accountability means each person agrees to support and challenge the other's commitments. It is not control or nagging; it is agreed honesty. Asking \"Did you do what you said you would?\" and being willing to answer the same question builds discipline in both people.",
        },
        {
          heading: "Healthy communication",
          body: "Healthy communication is honest, respectful and timely. It means raising concerns early rather than letting resentment build, listening to understand and addressing conflict constructively. Unhealthy relationships reinforce negative patterns through enabling, silence or constant conflict.",
        },
        {
          heading: "Supportive partnerships",
          body: "Supportive partnerships can be built in every sphere: a sibling who studies with you, a colleague who shares ideas, a community group that works on a project together. They require intentional effort: keeping commitments, giving as well as receiving and showing up consistently. Leaders build these partnerships deliberately, knowing they shape both behaviour and impact.",
        },
      ],
      check: [
        "How do healthy relationships reinforce positive behaviour?",
        "What makes accountability different from control?",
        "Who could become your accountability partner this term?",
      ],
      insight: "Supportive partnerships reinforce the person you are becoming.",
    }),
    core({
      objectives: [
        "Identify a loop of conversations, self-image, habits and relationships in your life.",
        "Explore how changing one part affects the whole.",
        "Commit to reshaping one loop with support.",
      ],
      hook: "Someone trying to build discipline keeps failing. It is not only a willpower problem. Their conversations, self-image, habits and relationships are working together in a loop that pulls them back.",
      sections: [
        {
          heading: "Conversations",
          body: "Are they surrounded by talk that encourages discipline or mocks it? If friends joke that studying is for boring people, every effort feels lonely. Changing conversations, by joining people who talk about goals and progress, makes discipline feel normal rather than strange.",
        },
        {
          heading: "Self-image",
          body: "Do they see themselves as capable of change? Someone who believes \"I'm just lazy\" will interpret every slip as proof. A healthier self-image, \"I am someone who is learning discipline\", allows mistakes without giving up. Each kept commitment then becomes evidence for the new identity.",
        },
        {
          heading: "Habits",
          body: "What routines support or undermine them? A late-night phone habit, no fixed study time or skipped breakfasts may be quietly sabotaging their efforts. Using the habit loop of cue, routine and reward to redesign one routine, such as a fixed study hour, can start a positive chain reaction.",
        },
        {
          heading: "Relationships and the roundtable",
          body: "Who holds them accountable? Without anyone checking in, commitments fade quietly. These four elements reinforce one another, for good or ill, so changing one part affects the whole. In the roundtable, you will map one loop in your life and explore how to reshape it. Peers will offer ideas, and your accountability partner will help you track change, because loops take time to reshape.",
        },
      ],
      check: [
        "Why are conversations, self-image, habits and relationships described as loops?",
        "Which part of your loop is easiest to change first?",
        "What loop will you map in the roundtable?",
      ],
      insight: "Change one part of the loop, and the whole loop begins to change.",
    }),
  ],
  "YL 204": [
    core({
      objectives: [
        "Practise active listening to understand rather than to reply.",
        "Learn from feedback.",
        "Listen to community voices before acting.",
      ],
      hook: "A youth leader designs a community project without asking residents what they need. On launch day, few people come. The idea was good; the listening was missing.",
      sections: [
        {
          heading: "Listening to understand, not to reply",
          body: "Active listening means giving full attention to understand another person's meaning and feelings, not merely waiting for your turn to speak. It involves focusing, asking clarifying questions, summarising what you heard and withholding judgement until you understand. People who feel heard become more open, honest and cooperative.",
        },
        {
          heading: "Learning from feedback",
          body: "Listening also means hearing feedback, especially when it is uncomfortable. Leaders who listen to feedback discover blind spots, improve their plans and earn respect for their humility. Asking \"What could I do better?\" and then truly listening is one of the fastest ways to grow.",
        },
        {
          heading: "Listening to community voices",
          body: "Before acting on behalf of others, listen to them. Visiting homes, holding conversations and asking residents, students or members what they need ensures your actions serve real needs. Leaders who listen well make better decisions and resolve conflicts more effectively. Those who do not listen act on assumptions and often miss what matters most.",
        },
      ],
      check: [
        "What is the difference between listening to understand and listening to reply?",
        "When did you last ask for feedback and truly listen?",
        "Whose voices should you hear before your next project?",
      ],
      insight: "Listen before you lead.",
    }),
    core({
      objectives: [
        "Steward physical vitality through exercise and nutrition.",
        "Protect rest and sleep.",
        "Care for emotional wellbeing and seek help when needed.",
      ],
      hook: "A student leader sleeps four hours a night, skips meals and runs on energy drinks. At first, he feels productive. Then he becomes irritable, forgetful and makes poor decisions. His commitment was real; his fuel had run out.",
      sections: [
        {
          heading: "Physical vitality",
          body: "Physical vitality comes from regular movement and exercise. Walking, sport, dancing or simple exercises at home improve energy, mood and concentration. Leaders who stay active cope better with stress and think more clearly. Health is not a reward for finishing your work; it is what makes good work possible.",
        },
        {
          heading: "Rest",
          body: "Rest includes enough sleep and regular breaks. Poor sleep reduces focus, patience and judgement, which are exactly what leaders need. Protecting a consistent bedtime, limiting screens before sleep and taking short breaks during long work sessions all improve performance. Rest is not laziness; it is maintenance.",
        },
        {
          heading: "Nutrition",
          body: "What you eat affects your energy and mood. Regular meals, water, fruit and vegetables support steady energy, while skipping meals or relying on sugary drinks leads to crashes. Simple, affordable choices, such as eating breakfast and drinking water through the day, make a real difference.",
        },
        {
          heading: "Emotional wellbeing",
          body: "Emotional wellbeing means noticing and managing stress, worry and sadness. Unmanaged stress leads to irritability and poor decisions. Talking to trusted people, journaling, prayer or quiet reflection and seeking professional help when needed keep you steady. Stewarding your health is not selfish; it is essential for consistent leadership.",
        },
      ],
      check: [
        "Why is health essential for leadership?",
        "Which area of health are you neglecting most?",
        "What one health habit will you start this week?",
      ],
      insight: "Your health is the fuel for consistent leadership.",
    }),
    core({
      objectives: [
        "Reframe setbacks constructively.",
        "See the bigger picture.",
        "Choose growth-oriented interpretations over fear or anger.",
      ],
      hook: "After a rejection, one young woman says, \"I'm worthless.\" Another says, \"This is redirection towards a better fit.\" Same rejection, different perspective, different next step.",
      sections: [
        {
          heading: "Reframing setbacks",
          body: "Perspective is the way you interpret situations, and different interpretations lead to different decisions. Reframing is the skill of choosing a more helpful interpretation without denying the difficulty. \"I failed\" becomes \"I learned what doesn't work\"; \"They rejected me\" becomes \"This wasn't the right fit, and I can improve my application.\"",
        },
        {
          heading: "Seeing the bigger picture",
          body: "In the moment, setbacks can feel enormous. Stepping back to see the bigger picture helps: will this matter in five years? What else is going well? What might this make possible? A wider view reduces panic and reveals options that are invisible when you are focused on the immediate pain.",
        },
        {
          heading: "Growth instead of fear or anger",
          body: "A fear-based perspective sees threats and reacts defensively. An anger-based perspective sees enemies and reacts aggressively. A growth-oriented perspective sees lessons and opportunities and responds constructively. Asking \"What can this teach me?\" moves you from fear or anger towards growth and wise action.",
        },
      ],
      check: [
        "What is reframing?",
        "How does seeing the bigger picture change your response?",
        "How would you reframe a recent setback?",
      ],
      insight: "Choose the interpretation that leads to wise action.",
    }),
    core({
      objectives: [
        "Clarify inspiring future aspirations.",
        "Connect dreams to daily discipline.",
        "Understand how dreams give meaning to sacrifice.",
      ],
      hook: "A young person with a clear, written dream finds it easier to say no to distractions. It is not that she has more willpower. It is that she knows what she is saying yes to.",
      sections: [
        {
          heading: "Clarifying your dream",
          body: "Dreams are inspiring pictures of who you want to become and what you want to contribute. Vague wishes such as \"I want to be successful\" do little. Clear, specific aspirations connected to your purpose, such as \"I want to run a clinic that serves mothers in my district\", pull you forward. Writing your dream down makes it more concrete.",
        },
        {
          heading: "Daily discipline",
          body: "Dreams influence actions by giving meaning to daily discipline. Studying chemistry tonight is more motivating when you see it as a step towards the clinic. Breaking a dream into yearly, monthly and weekly steps turns it from a distant hope into a daily plan.",
        },
        {
          heading: "Sacrifice with meaning",
          body: "Every significant dream requires sacrifice: time, comfort, money, sometimes popularity. When you know what you are working towards, sacrifice feels purposeful rather than pointless. Leaders keep their dreams visible, on a wall, in a journal or as a phone background, so that daily choices stay connected to the future they are building.",
        },
      ],
      check: [
        "How do clear dreams influence actions?",
        "What is your dream, written in one specific sentence?",
        "What is this week's step towards it?",
      ],
      insight: "A clear dream gives meaning to daily discipline and sacrifice.",
    }),
    core({
      objectives: [
        "Apply listening, health, perspective and dreams to a significant decision.",
        "Recognise holistic vitality as the combination of all four.",
        "Leave with a clearer decision and an action step.",
      ],
      hook: "Choosing a career path, a university course or a major commitment is one of the biggest decisions a young person makes. Making it while exhausted, afraid or unheard is risky. This lesson brings together four influences that support wise decisions.",
      sections: [
        {
          heading: "Listening",
          body: "Have you heard wise counsel from mentors, family and people working in the field? Have you understood the real needs your choice could meet? Listening widely before deciding protects you from acting on assumptions or pressure from a single voice. Ask people who know you well and people who know the path well.",
        },
        {
          heading: "Health",
          body: "Are you rested and well enough to think clearly? Big decisions made during exhaustion, illness or high stress are often driven by panic. Sleeping well, eating properly and managing stress before deciding gives your mind the clarity the decision deserves.",
        },
        {
          heading: "Perspective",
          body: "Are you interpreting your options through fear or through growth? Fear asks, \"What is safest?\" Growth asks, \"What will help me become who I am meant to be, and what will I learn?\" A growth perspective does not ignore risk, but it does not let fear make the final call.",
        },
        {
          heading: "Dreams and the roundtable",
          body: "Which option moves you towards your clarified aspirations? Together, these four influences form holistic vitality. In the roundtable, you will apply them to a significant decision in your life. Peers will help you listen better, reframe more constructively and stay connected to your dreams, and you will leave with a clearer decision and an action step reviewed by your accountability partner.",
        },
      ],
      check: [
        "What does holistic vitality mean?",
        "Which of the four influences do you most often neglect in decisions?",
        "What significant decision will you bring to the roundtable?",
      ],
      insight: "Wise decisions come from listening, health, perspective and dreams working together.",
    }),
  ],
};
