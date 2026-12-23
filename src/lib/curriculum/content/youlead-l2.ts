import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** YouLead! · Level 2: Actions Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_LEVEL_2: Record<string, AuthoredModule> = {
  "YL 201": {
    lessons: [
      lesson({
        hook: "\"Why does this always happen to me?\" and \"What can I learn and do right now?\" Both are questions. They lead to completely different actions.",
        teaching: [
          "The questions you ask yourself direct your attention, and attention directs action. Victim-focused questions such as \"Why me?\", \"Whose fault is this?\" and \"Why is life so unfair?\" keep you stuck in frustration and blame. Empowering, solution-focused questions such as \"What can I learn?\", \"What is within my control?\" and \"What is one step I can take now?\" move you towards action.",
          "Changing your questions is one of the fastest ways to change your behaviour. Leaders train themselves to notice victim questions and replace them with empowering ones. This does not deny real problems or injustice. It chooses to focus energy where it can make a difference.",
        ],
        inPractice: [
          "After missing a deadline, asking \"What system would help me plan better?\" instead of \"Why am I always late?\"",
          "In a conflict, asking \"What is my part in this?\" instead of only \"Why are they so difficult?\"",
          "When facing unemployment, asking \"What skills can I build this month?\" instead of \"Why is there no work?\"",
        ],
        insight: "Change your questions and you will change your direction.",
        practice: "For three days, write down every victim-focused question you notice yourself asking. Next to each, write an empowering alternative. Choose one empowering question to act on this week.",
      }),
      lesson({
        hook: "Most people know what is right. The gap between knowing and doing is where character is tested.",
        teaching: [
          "Values are the principles you consider most important, such as honesty, respect, faith, fairness and excellence. The \"knowing-doing gap\" is the distance between the values you claim and the way you actually behave. Under pressure, when it is costly, tiring or unpopular, many people act against their stated values.",
          "Closing the gap requires identifying your non-negotiable values in advance: the values you will not compromise whatever the pressure. When values are clear and decided beforehand, they govern conduct in the moment. Leaders whose actions consistently reflect their values earn deep trust.",
        ],
        inPractice: [
          "Refusing a bribe even when \"everyone does it\".",
          "Telling the truth about a mistake although it may cost you a reward.",
          "Treating people with respect even when you are tired or frustrated.",
        ],
        insight: "Values that are not lived under pressure are only preferences.",
        practice: "Write your top five values, then mark three of them as non-negotiable. For each non-negotiable value, describe a pressure situation where it might be tested and how you will act. Share one with your roundtable.",
      }),
      lesson({
        hook: "If someone looked at your calendar and bank statement, what would they say your priorities are?",
        teaching: [
          "Priorities influence actions only when they are reflected in how you spend your time, energy and money. Many people claim that family, health or purpose come first, but their schedules and spending tell a different story. Urgent noise, such as notifications, distractions and others' demands, often crowds out what truly matters.",
          "Aligning actions with priorities means deliberately giving your best resources to what matters most. It involves planning ahead, saying no to lesser things and reviewing regularly whether your actions match your stated priorities. When they do, you feel focused and purposeful; when they do not, you feel scattered.",
        ],
        inPractice: [
          "Budgeting money for learning and saving before spending on entertainment.",
          "Blocking time for family and health in your weekly schedule.",
          "Reviewing each Sunday whether last week reflected your priorities.",
        ],
        insight: "Your priorities are not what you say; they are where your time, energy and money go.",
        practice: "List your top three priorities. Track your time and spending for three days. Compare the results with your priorities and write one adjustment you will make next week.",
      }),
      lesson({
        hook: "Before every action there is a thought. Change the thought, and you begin to change the action.",
        teaching: [
          "Thoughts influence actions through habitual self-talk, assumptions and mental attitudes. Negative self-talk (\"I'll fail anyway\") reduces effort. Assumptions (\"They don't like me\") shape how you treat people. Mental attitudes such as cynicism or optimism colour every decision.",
          "You cannot always stop a thought from arriving, but you can choose whether to believe and follow it. Recognising unhelpful thought patterns, questioning them and replacing them with truthful, constructive thoughts is a powerful leadership discipline. Positive thinking is not pretending everything is fine; it is thinking accurately and constructively.",
        ],
        inPractice: [
          "Replacing \"I'm terrible at public speaking\" with \"I'm improving with every opportunity.\"",
          "Testing the assumption \"My boss doesn't value me\" by asking for feedback.",
          "Starting the day with a constructive thought instead of scrolling through negative news.",
        ],
        insight: "Guard your thoughts, because they become your actions.",
        practice: "Identify one negative thought pattern that affects your actions. Write the thought, the evidence for and against it and a more accurate, constructive replacement. Repeat the replacement each time the old thought appears this week.",
      }),
      lesson({
        hook: "Every decision you make passes through four filters: the questions you ask, the values you hold, the priorities you set and the thoughts you think.",
        teaching: [
          "Consider a decision such as whether to accept a well-paid job that conflicts with your studies. Questions: are you asking \"What do I gain now?\" or \"What will serve my purpose?\" Values: does the job align with your non-negotiables? Priorities: what will it take from your top commitments? Thoughts: are fear or scarcity driving the decision?",
          "In the roundtable, you will analyse a real decision through these four filters. Peers will help you see blind spots, and you will identify which filter most influenced your action. This builds self-awareness, the foundation for making better decisions in the future.",
        ],
        inPractice: [
          "Mapping a recent decision on paper using the four filters.",
          "Listening to how peers' filters shaped their decisions and noticing patterns.",
          "Choosing one filter to strengthen before the next session.",
        ],
        insight: "Understanding why you act is the first step to acting better.",
        practice: "Identify a recent decision you made. Analyse how your questions, values, priorities and thoughts influenced it. Write what you would change if you faced the same decision again, and share it with your accountability partner.",
      }),
    ],
    quiz: [
      q(
        "Which is an empowering, solution-focused question?",
        [
          "\"Why does this always happen to me?\"",
          "\"Whose fault is this?\"",
          "\"What can I learn and do right now?\"",
          "\"Why is life so unfair?\"",
        ],
        2,
        "Empowering questions direct attention to learning and action.",
      ),
      q(
        "What is the \"knowing-doing gap\"?",
        [
          "The distance between the values you claim and how you actually behave",
          "The difference between education and experience",
          "The time between learning and testing",
          "The gap between leaders and followers",
        ],
        0,
        "Closing this gap means letting non-negotiable values govern conduct under pressure.",
      ),
      q(
        "According to YL 201, where are your real priorities revealed?",
        [
          "In what you say",
          "In your social media posts",
          "In your goals list",
          "In how you spend your time, energy and money",
        ],
        3,
        "Priorities shape actions only when time, energy and money reflect them.",
      ),
      q(
        "How does the module describe healthy positive thinking?",
        [
          "Pretending everything is fine",
          "Thinking accurately and constructively",
          "Ignoring problems",
          "Avoiding all negative emotions",
        ],
        1,
        "Positive thinking means questioning unhelpful thoughts and replacing them with truthful, constructive ones.",
      ),
      q(
        "What are the four filters behind decisions explored in YL 201?",
        [
          "Questions, values, priorities and thoughts",
          "Money, status, fame and power",
          "Friends, family, school and work",
          "Luck, timing, talent and connections",
        ],
        0,
        "These mental and moral filters shape every choice.",
      ),
    ],
    exam: [
      q(
        "After being turned down for a job, Daniel asks, \"What skills do I need to build to be ready next time?\" What is he doing?",
        [
          "Asking a victim-focused question",
          "Avoiding the issue",
          "Using an empowering, solution-focused question",
          "Blaming the employer",
        ],
        2,
        "Empowering questions move attention towards learning and action.",
      ),
      q(
        "Mary says honesty is her top value but lies to avoid minor inconvenience. What does YL 201 call this?",
        ["The knowing-doing gap", "A growth mindset", "Positive thinking", "Healthy priorities"],
        0,
        "Her stated value and her conduct do not match, which is the knowing-doing gap.",
      ),
      q(
        "A young man says family comes first but spends every evening out with friends and rarely sees his family. What should he do?",
        [
          "Change his stated priority to friends",
          "Ignore the mismatch",
          "Spend even more time out",
          "Review his time and deliberately align it with his stated priority",
        ],
        3,
        "Priorities influence actions only when time and energy reflect them.",
      ),
      q(
        "Which response best handles the thought \"I'll fail anyway, so why try\"?",
        [
          "Accept it as true",
          "Question the evidence and replace it with an accurate, constructive thought",
          "Avoid all challenges",
          "Pretend there is no risk",
        ],
        1,
        "Recognising and questioning unhelpful thoughts allows constructive action.",
      ),
      q(
        "Why does analysing decisions through the four filters build leadership?",
        [
          "It increases self-awareness about why you act, helping you act better",
          "It removes the need for values",
          "It proves others wrong",
          "It replaces accountability",
        ],
        0,
        "Self-awareness of your filters is the foundation of better decisions.",
      ),
    ],
  },

  "YL 202": {
    lessons: [
      lesson({
        hook: "\"As iron sharpens iron, so one person sharpens another.\" The right friends make you sharper. The wrong ones make you duller.",
        teaching: [
          "Friends and peer groups influence actions powerfully through example, expectation and pressure. Positive influence encourages growth, honesty, discipline and purpose. Negative influence encourages compromise, risky behaviour, laziness or dishonesty, often through the subtle pressure of wanting to belong.",
          "Iron-sharpening companions challenge you to grow, tell you the truth and support your purpose. Choosing such companions, and setting healthy boundaries with those who exert negative pressure, is a leadership decision. Boundaries can be respectful: you can remain kind while limiting time, influence or participation.",
        ],
        inPractice: [
          "Joining a study or accountability group with peers who share your goals.",
          "Declining invitations that consistently lead to compromise.",
          "Asking a trusted friend to challenge you when they see you drifting.",
        ],
        insight: "Choose friends who sharpen you, because you are becoming like them.",
        practice: "List your five closest friends. For each, write whether their influence mainly sharpens or dulls you. Identify one iron-sharpening relationship to strengthen and one boundary to set.",
      }),
      lesson({
        hook: "A child bitten by a dog may fear all dogs as an adult. Our past experiences quietly shape how we act today, often without our noticing.",
        teaching: [
          "Past successes, failures and cultural conditioning shape present habits and risk tolerance. A past success may build confidence to try again. A past failure may create fear of trying. Cultural conditioning, the messages absorbed from family, community and society, influences what we think is possible, appropriate or dangerous.",
          "Understanding these influences gives you choice. Some lessons from the past are wise and worth keeping. Others are outdated or distorted and need to be re-examined. Leaders reflect on how their history affects their present actions, keeping the wisdom and releasing what limits them.",
        ],
        inPractice: [
          "Recognising that fear of public speaking began with being mocked in primary school.",
          "Noticing that a cultural message such as \"people like us don't start businesses\" is limiting your ambition.",
          "Drawing confidence from a past success when facing a new challenge.",
        ],
        insight: "Your past explains you, but it does not have to define you.",
        practice: "Write down three past experiences, positive or negative, that strongly influence how you act today. For each, write whether the influence is helpful or limiting, and what you will keep or release.",
      }),
      lesson({
        hook: "Think about how you would have handled conflict five years ago compared with today. Growth changes not only what you know, but how you act.",
        teaching: [
          "Growth influences actions through continuous learning, self-awareness and maturity. As you learn, you gain new options and tools. As you grow in self-awareness, you recognise your triggers and patterns. As you mature, you respond more calmly and wisely rather than reacting impulsively.",
          "This means personal growth is not only private improvement. It changes how you treat others, how you lead and how you make decisions. A growing leader becomes more patient, wise and effective over time, and the people around them benefit.",
        ],
        inPractice: [
          "Pausing before responding in anger because you have learned your triggers.",
          "Using a new skill learned in a course to solve a problem at work.",
          "Seeking advice before big decisions rather than acting impulsively.",
        ],
        insight: "As you grow, your actions grow wiser.",
        practice: "Compare how you handled a challenge in the past with how you would handle it now. Write what growth has changed and one area where you want to keep growing over the next three months.",
      }),
      lesson({
        hook: "Hurt people often hurt people. But healed people can help people.",
        teaching: [
          "Unhealed pain such as hurt, rejection, loss or betrayal can influence actions in hidden ways. It may show up as fear, defensiveness, anger, withdrawal or a need to control. People sometimes react strongly to small things because they touch an old wound.",
          "Pain does not have to be destructive. When it is acknowledged and processed, often with the help of trusted people or counsellors, pain can be transformed into empathy, resilience and purposeful action. Many leaders' greatest contributions grow out of their own healed wounds.",
        ],
        inPractice: [
          "Recognising that your defensiveness at work is linked to past criticism at home.",
          "Talking to a counsellor or mentor about a loss that still affects you.",
          "Using your experience of exclusion to make sure others feel included.",
        ],
        insight: "Pain processed with honesty can become a source of compassion and purpose.",
        practice: "Gently reflect on one painful experience that still influences your actions. Write how it shows up in your behaviour and one constructive step towards healing, such as a conversation, journaling or seeking support. Only share what you are comfortable sharing.",
      }),
      lesson({
        hook: "Friends, experiences, growth and pain together form the social and personal history behind your actions. Understanding them gives you more freedom to choose.",
        teaching: [
          "Consider a young leader who avoids taking risks. Friends: do peers discourage ambition? Experiences: did a past failure create fear? Growth: has recent learning built new confidence? Pain: is there an unhealed hurt behind the fear? Seeing the full picture allows a more constructive response.",
          "In the roundtable, you will explore how these four influences shape one of your patterns of behaviour. Peers will listen respectfully and offer perspective. You will choose one constructive response, with your accountability partner supporting your follow-through.",
        ],
        inPractice: [
          "Sharing one pattern of behaviour and its possible roots with your roundtable.",
          "Listening with empathy as others share, keeping what is shared confidential.",
          "Agreeing one constructive step with your accountability partner.",
        ],
        insight: "When you understand what shapes you, you gain the power to reshape your responses.",
        practice: "Explain how an experience of pain or disappointment has influenced your behaviour, and describe how you can respond constructively. Write one action you will take and review it with your accountability partner.",
      }),
    ],
    quiz: [
      q(
        "What is an \"iron-sharpening\" companion?",
        [
          "A friend who always agrees with you",
          "A friend who challenges you to grow, tells you the truth and supports your purpose",
          "A friend who pressures you to take risks",
          "A friend you compete with",
        ],
        1,
        "Iron-sharpening companions make you better through honest challenge and support.",
      ),
      q(
        "How do past experiences influence present actions?",
        [
          "They have no effect",
          "They always help",
          "Past successes, failures and cultural conditioning shape habits and risk tolerance",
          "They only affect children",
        ],
        2,
        "Understanding these influences lets you keep wisdom and release limiting patterns.",
      ),
      q(
        "How does growth influence actions?",
        [
          "Through learning, self-awareness and maturity that lead to wiser, calmer responses",
          "By making people more impulsive",
          "By removing all challenges",
          "It does not influence actions",
        ],
        0,
        "Growth changes how you respond, treat others and decide.",
      ),
      q(
        "How can unhealed pain influence behaviour?",
        [
          "It always makes people kinder",
          "It has no effect on adults",
          "It only affects health",
          "It can show up as fear, defensiveness, anger or withdrawal",
        ],
        3,
        "Unhealed pain often drives hidden reactions; processed pain can become empathy.",
      ),
      q(
        "What is the purpose of exploring friends, experiences, growth and pain together?",
        [
          "To understand what shapes your actions so you can choose better responses",
          "To blame others for your behaviour",
          "To relive painful memories",
          "To compare yourself with peers",
        ],
        0,
        "Seeing the full picture gives more freedom to reshape your responses.",
      ),
    ],
    exam: [
      q(
        "Kevin's friends mock anyone who studies, and his grades have dropped. Which response reflects YL 202?",
        [
          "Stop studying to fit in",
          "Seek iron-sharpening companions and set healthy boundaries with negative influences",
          "Argue with his friends constantly",
          "Ignore the problem",
        ],
        1,
        "Choosing sharpening companions and setting boundaries protects purpose.",
      ),
      q(
        "A young woman avoids starting a business because her community says \"people like us aren't entrepreneurs.\" Which influence is at work?",
        ["Growth", "Cultural conditioning from past experiences", "Iron-sharpening friendship", "Self-discipline"],
        1,
        "Cultural messages absorbed over time can limit what people believe is possible.",
      ),
      q(
        "A leader who once shouted at his team now pauses and responds calmly after learning about his triggers. What explains the change?",
        ["Pain", "Peer pressure", "Growth in self-awareness and maturity", "Luck"],
        2,
        "Growth leads to wiser, calmer responses.",
      ),
      q(
        "Which response best transforms pain into purposeful action?",
        [
          "Hiding the pain and reacting angrily",
          "Avoiding all relationships",
          "Pretending nothing happened",
          "Processing the pain with support and using the experience to help others",
        ],
        3,
        "Processed pain can become empathy, resilience and purpose.",
      ),
      q(
        "Which statement best summarises the module's view of the past?",
        [
          "Your past explains you, but it does not have to define you",
          "Your past determines your future completely",
          "The past should be ignored",
          "Only positive experiences matter",
        ],
        0,
        "Understanding the past gives you the freedom to choose new responses.",
      ),
    ],
  },

  "YL 203": {
    lessons: [
      lesson({
        hook: "The conversations you have, and the ones you listen to, are quietly shaping your mind every day.",
        teaching: [
          "Conversations influence actions by shaping beliefs, attitudes and expectations. Gossip, cynicism and constant complaint create negativity, distrust and passivity. Constructive, solution-oriented dialogue creates hope, clarity and action. Over time, the conversations you take part in become the way you think.",
          "Guarding what enters your mind includes choosing your conversations, the media you consume and the voices you give attention to. Leaders steer conversations towards solutions, refuse to spread gossip and seek out voices that inspire growth.",
        ],
        inPractice: [
          "Redirecting a complaining conversation with \"What could we do about it?\"",
          "Declining to pass on gossip about a colleague.",
          "Following people and content that inspire learning rather than outrage.",
        ],
        insight: "Your conversations are shaping your convictions.",
        practice: "For three days, notice the conversations you take part in. Note how many were constructive and how many were gossip, cynicism or complaint. Choose one way to steer conversations more constructively.",
      }),
      lesson({
        hook: "People rarely act beyond the way they see themselves. Your self-image sets the ceiling on what you attempt.",
        teaching: [
          "Self-image is the picture you hold of yourself: your abilities, worth and potential. A negative self-image, shaped by inferiority and self-doubt, holds people back from opportunities. A false pride, an inflated self-image, leads to arrogance and poor decisions. Both distort behaviour.",
          "A healthy self-image is aligned with your true dignity and potential. It is honest about weaknesses and confident about strengths. When you see yourself accurately, you are free to take on challenges, admit mistakes and grow, acting in line with who you truly are.",
        ],
        inPractice: [
          "Applying for an opportunity you once believed was \"not for people like me\".",
          "Admitting a weakness and asking for help instead of pretending to know everything.",
          "Speaking to yourself with the respect you would show a friend.",
        ],
        insight: "Act in line with your true dignity and potential, not your fears or your pride.",
        practice: "Write down three statements you often believe about yourself. For each, decide whether it reflects inferiority, false pride or a healthy self-image. Rewrite any distorted statement into an accurate one.",
      }),
      lesson({
        hook: "You do not rise to the level of your goals; you fall to the level of your habits.",
        teaching: [
          "Habits are repeated micro-actions that become automatic over time. They develop through a loop: a cue (a trigger), a routine (the action) and a reward (the benefit felt). Because habits run automatically, they shape character and outcomes more than occasional decisions do.",
          "Breaking bad habits involves identifying the cue and replacing the routine. Building good habits involves making them easy, consistent and rewarding. Keystone habits, such as regular exercise, morning planning or daily reading, are especially powerful because they spark positive change in other areas too.",
        ],
        inPractice: [
          "Replacing late-night scrolling (cue: boredom in bed) with reading a book.",
          "Building a morning planning habit as a keystone routine.",
          "Tracking a new habit daily for thirty days to make it automatic.",
        ],
        insight: "Small habits, repeated daily, become the architecture of your character.",
        practice: "Identify one bad habit and its cue. Design a replacement routine. Choose one keystone habit to build. Track both for twenty-one days and report your progress to your roundtable.",
      }),
      lesson({
        hook: "Relationships can lift you into your best patterns or drag you into your worst. They rarely leave you unchanged.",
        teaching: [
          "Relationships reinforce patterns of behaviour. Healthy relationships, with mutual accountability, clear communication and genuine support, reinforce positive habits and growth. Unhealthy relationships reinforce negative patterns through enabling, conflict or neglect.",
          "Cultivating supportive partnerships in family, work and community requires intentional effort: honest communication, keeping commitments, giving and receiving accountability, and addressing conflict constructively. Leaders build these partnerships deliberately, knowing they shape both their behaviour and their impact.",
        ],
        inPractice: [
          "Agreeing with a friend to check on each other's goals every week.",
          "Having an honest conversation with a family member about a recurring conflict.",
          "Building a supportive partnership with a colleague to improve work quality.",
        ],
        insight: "The relationships you cultivate will cultivate you.",
        practice: "Identify one relationship that reinforces a positive pattern and one that reinforces a negative pattern. Write one step to strengthen the first and one step to change the influence of the second.",
      }),
      lesson({
        hook: "Conversations, self-image, habits and relationships form daily loops. Each one feeds the others.",
        teaching: [
          "Consider someone trying to build discipline. Conversations: are they surrounded by talk that encourages or mocks discipline? Self-image: do they see themselves as capable of change? Habits: what routines support or undermine them? Relationships: who holds them accountable? These loops reinforce each other, for good or ill.",
          "In the roundtable, you will identify one loop in your life and explore how to strengthen or change it. Peers will offer ideas and encouragement. Your accountability partner will help you track change, because loops take time to reshape.",
        ],
        inPractice: [
          "Mapping one daily loop that involves conversation, self-image, habit and relationship.",
          "Asking peers how they have changed a negative loop.",
          "Committing to one change in the loop and tracking it for two weeks.",
        ],
        insight: "Change one part of the loop, and the whole loop begins to change.",
        practice: "Identify one habit or relationship that influences your actions, and explain how you can strengthen or change its influence. Record your plan and review it with your accountability partner.",
      }),
    ],
    quiz: [
      q(
        "How do conversations influence actions?",
        [
          "They have no lasting effect",
          "They shape beliefs, attitudes and expectations over time",
          "Only formal conversations matter",
          "They influence only children",
        ],
        1,
        "Gossip and cynicism create negativity; constructive dialogue creates hope and action.",
      ),
      q(
        "Which describes a healthy self-image?",
        [
          "Seeing yourself as inferior",
          "Believing you are better than everyone",
          "Avoiding any self-reflection",
          "An honest view of weaknesses and confidence in strengths, aligned with true dignity",
        ],
        3,
        "A healthy self-image avoids both inferiority and false pride.",
      ),
      q(
        "What is the habit loop described in YL 203?",
        ["Cue, routine and reward", "Plan, act and forget", "Think, wish and hope", "Start, stop and restart"],
        0,
        "Habits form through a repeated cycle of cue, routine and reward.",
      ),
      q(
        "What is a keystone habit?",
        [
          "A habit that is hard to break",
          "Any bad habit",
          "A habit that sparks positive change in other areas of life",
          "A habit practised once a year",
        ],
        2,
        "Keystone habits such as exercise or morning planning create a ripple of positive change.",
      ),
      q(
        "How do healthy relationships influence behaviour?",
        [
          "They reinforce positive patterns through accountability, communication and support",
          "They have no influence",
          "They always enable bad habits",
          "They replace the need for personal effort",
        ],
        0,
        "The relationships you cultivate reinforce your patterns of behaviour.",
      ),
    ],
    exam: [
      q(
        "A team meeting keeps sliding into complaints. One member asks, \"What could we do about this?\" What is she modelling?",
        ["Gossip", "Cynicism", "Constructive, solution-oriented conversation", "Passivity"],
        2,
        "Steering conversation towards solutions creates hope and action.",
      ),
      q(
        "John never applies for leadership roles because he believes he is \"not leader material\". What is most likely limiting him?",
        ["A negative self-image", "False pride", "A keystone habit", "Healthy relationships"],
        0,
        "A self-image shaped by inferiority sets a low ceiling on what he attempts.",
      ),
      q(
        "Sarah scrolls on her phone every night when she feels bored in bed and sleeps poorly. What does the habit loop suggest?",
        [
          "Ignore the habit",
          "Stop sleeping in bed",
          "Use willpower alone without changing anything",
          "Identify the cue (boredom in bed) and replace the routine with something healthier",
        ],
        3,
        "Breaking bad habits involves recognising the cue and replacing the routine.",
      ),
      q(
        "Which is the best example of a supportive partnership?",
        [
          "Friends who excuse each other's broken commitments",
          "Friends who agree to check on each other's goals weekly and give honest feedback",
          "A colleague who avoids all conflict",
          "A relationship based only on entertainment",
        ],
        1,
        "Mutual accountability and honest communication reinforce positive patterns.",
      ),
      q(
        "Why does YL 203 describe conversations, self-image, habits and relationships as loops?",
        [
          "Because they are unrelated",
          "Because they never change",
          "Because they reinforce one another, so changing one part affects the whole",
          "Because only one of them matters",
        ],
        2,
        "These daily loops feed each other; change one part and the whole loop begins to change.",
      ),
    ],
  },

  "YL 204": {
    lessons: [
      lesson({
        hook: "Most people listen while waiting for their turn to speak. Leaders listen to understand, and it changes everything they do next.",
        teaching: [
          "Active listening means giving full attention to understand another person's meaning and feelings, not merely waiting to reply. It involves focusing, asking clarifying questions, summarising what you have heard and withholding judgement until you understand.",
          "Listening influences actions because it shapes your understanding of situations. Leaders who listen well make better decisions, resolve conflicts more effectively and learn from feedback and community voices. Those who do not listen act on assumptions and often miss what matters most.",
        ],
        inPractice: [
          "Summarising what someone said (\"So you're saying…\") before responding.",
          "Asking community members what they need before designing a project for them.",
          "Receiving feedback without interrupting or defending yourself.",
        ],
        insight: "Listen to understand, and your actions will meet real needs.",
        practice: "In three conversations this week, practise active listening: focus fully, ask one clarifying question and summarise before responding. Write what you learned that you might otherwise have missed.",
      }),
      lesson({
        hook: "A car with no fuel cannot travel far, however good the driver. Your health is the fuel that sustains your leadership.",
        teaching: [
          "Health influences actions through physical vitality, rest, nutrition and emotional wellbeing. Poor sleep reduces focus and patience. Poor nutrition reduces energy. Unmanaged stress leads to irritability and poor decisions. Leaders who neglect their health eventually lead poorly or burn out.",
          "Stewarding your health is not selfish; it is essential for consistent leadership. Regular exercise, adequate sleep, balanced eating, rest and attention to emotional wellbeing, including seeking help when needed, keep you able to serve others well over the long term.",
        ],
        inPractice: [
          "Setting a consistent bedtime to protect sleep.",
          "Walking or exercising for thirty minutes several times a week.",
          "Talking to someone you trust when stress or sadness builds up.",
        ],
        insight: "Take care of yourself so that you can keep taking care of others.",
        practice: "Rate your health from 1 to 5 in four areas: sleep, nutrition, exercise and emotional wellbeing. Choose the lowest and commit to one specific improvement for the next fourteen days.",
      }),
      lesson({
        hook: "Two people experience the same setback. One sees the end of the road; the other sees a turning point. Perspective makes the difference.",
        teaching: [
          "Perspective is the way you interpret situations. Different perspectives lead to different decisions. A fear-based perspective sees threats and reacts defensively. An anger-based perspective sees enemies and reacts aggressively. A growth-oriented perspective sees lessons and opportunities and responds constructively.",
          "Reframing is the skill of choosing a more helpful interpretation. It involves stepping back, seeing the bigger picture and asking what the situation might teach or make possible. Reframing does not deny difficulty; it chooses an interpretation that leads to wise action.",
        ],
        inPractice: [
          "Reframing a rejection as redirection towards a better fit.",
          "Seeing a difficult colleague as someone facing their own pressures, rather than an enemy.",
          "Asking, \"How will this matter in five years?\" when a problem feels overwhelming.",
        ],
        insight: "Change the way you look at things, and the things you look at begin to change.",
        practice: "Choose a current difficulty. Write three different perspectives on it: a fear-based one, an anger-based one and a growth-oriented one. Note how each would lead to different actions, and choose the growth-oriented response.",
      }),
      lesson({
        hook: "A clear dream is like a magnet: it pulls you forward through early mornings, hard work and sacrifice.",
        teaching: [
          "Dreams are inspiring future aspirations: pictures of who you want to become and what you want to contribute. Clear dreams influence motivation and actions by giving meaning to daily discipline. When you know what you are working towards, sacrifice feels purposeful rather than pointless.",
          "Dreams must be clarified to be powerful. Vague wishes do little; clear, specific aspirations connected to your purpose pull you forward. Leaders keep their dreams visible, break them into steps and let them shape daily choices.",
        ],
        inPractice: [
          "Writing your dream clearly and placing it where you see it daily.",
          "Breaking a dream into a first year of practical steps.",
          "Choosing to study or save instead of a distraction because of what you are building.",
        ],
        insight: "A clear dream turns daily discipline into meaningful progress.",
        practice: "Write one dream for your future in clear, specific terms. Connect it to your purpose, then write three daily or weekly disciplines it requires. Begin one this week.",
      }),
      lesson({
        hook: "Listening, health, perspective and dreams together create holistic vitality: the energy, clarity and drive to lead well over time.",
        teaching: [
          "Consider a significant decision, such as choosing a career path. Listening: have you heard wise counsel and understood real needs? Health: are you rested and well enough to think clearly? Perspective: are you interpreting options through fear or growth? Dreams: which option moves you towards your clarified aspirations?",
          "In the roundtable, you will apply these four influences to a significant decision in your life. Peers will help you listen better, reframe more constructively and stay connected to your dreams. You will leave with a clearer decision and an action step reviewed by your accountability partner.",
        ],
        inPractice: [
          "Presenting a significant decision to your roundtable and listening to their perspectives.",
          "Checking whether health or stress is clouding your judgement.",
          "Linking your chosen option to your written dream.",
        ],
        insight: "When you listen well, stay healthy, see clearly and dream boldly, your decisions grow wiser.",
        practice: "Describe how listening, health, perspective and dreams can work together to influence a significant decision in your life. Write your decision and one action step, and review it with your accountability partner. This completes your Level 2 commitments.",
      }),
    ],
    quiz: [
      q(
        "What does active listening involve?",
        [
          "Waiting for your turn to speak",
          "Listening to understand: focusing, clarifying, summarising and withholding judgement",
          "Agreeing with everything",
          "Interrupting to give advice",
        ],
        1,
        "Active listening seeks understanding, which leads to better actions.",
      ),
      q(
        "Why does YouLead! describe health as essential for leadership?",
        [
          "Because healthy leaders are more popular",
          "Because health is only a private matter",
          "Because physical and emotional wellbeing fuel consistent leadership",
          "Because health replaces skill",
        ],
        2,
        "Poor sleep, nutrition and unmanaged stress reduce a leader's ability to serve well.",
      ),
      q(
        "What is perspective, according to YL 204?",
        [
          "The way you interpret situations, which leads to different decisions",
          "A fixed fact about a situation",
          "Other people's opinions",
          "The same for everyone",
        ],
        0,
        "Fear, anger and growth perspectives lead to very different responses.",
      ),
      q(
        "How do clear dreams influence actions?",
        [
          "They make discipline unnecessary",
          "They have no effect on daily life",
          "They replace planning",
          "They give meaning to daily discipline and pull you forward through sacrifice",
        ],
        3,
        "A clear dream turns daily discipline into meaningful progress.",
      ),
      q(
        "What does the module call the combination of listening, health, perspective and dreams?",
        ["Holistic vitality", "Positional power", "Fixed mindset", "Passive endurance"],
        0,
        "Together they create the energy, clarity and drive to lead well over time.",
      ),
    ],
    exam: [
      q(
        "A youth leader designs a community project without asking residents what they need, and few attend. Which influence was neglected?",
        ["Health", "Listening", "Dreams", "Self-image"],
        1,
        "Listening to community voices ensures actions meet real needs.",
      ),
      q(
        "A student leader sleeps four hours a night and becomes irritable and makes poor decisions. What does YL 204 recommend?",
        [
          "Work even harder",
          "Ignore the tiredness",
          "Steward health by improving sleep and rest",
          "Delegate all decisions permanently",
        ],
        2,
        "Health is the fuel for consistent leadership.",
      ),
      q(
        "After a rejection, Esther says, \"This is redirection towards a better fit.\" What skill is she using?",
        ["Reframing perspective", "Active listening", "A keystone habit", "Avoidance"],
        0,
        "Reframing chooses a growth-oriented interpretation that leads to wise action.",
      ),
      q(
        "Why might a young person with a clear, written dream find it easier to say no to distractions?",
        [
          "Because dreams remove all temptation",
          "Because dreams are more fun than distractions",
          "Because others will force them",
          "Because the dream gives meaning to the discipline and sacrifice required",
        ],
        3,
        "A clear dream pulls you forward and makes discipline purposeful.",
      ),
      q(
        "Which approach best uses all four influences in a major decision?",
        [
          "Deciding quickly while exhausted and anxious",
          "Seeking counsel, checking wellbeing, choosing a growth perspective and aligning with your dream",
          "Following only the most popular option",
          "Ignoring others' perspectives",
        ],
        1,
        "Listening, health, perspective and dreams together produce wiser decisions.",
      ),
    ],
  },
};
