import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** YouLead! · Level 2: Actions Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_LEVEL_2: Record<string, AuthoredModule> = {
  "YL 201": {
    lessons: [
      lesson({
        inPractice: [
          "After missing a deadline, asking \"What system would help me plan better?\" instead of \"Why am I always late?\"",
          "In a conflict, asking \"What is my part in this?\" instead of only \"Why are they so difficult?\"",
          "When facing unemployment, asking \"What skills can I build this month?\" instead of \"Why is there no work?\"",
        ],
        practice: "For three days, write down every victim-focused question you notice yourself asking. Next to each, write an empowering alternative. Choose one empowering question to act on this week.",
      }),
      lesson({
        inPractice: [
          "Refusing a bribe even when \"everyone does it\".",
          "Telling the truth about a mistake although it may cost you a reward.",
          "Treating people with respect even when you are tired or frustrated.",
        ],
        practice: "Write your top five values, then mark three of them as non-negotiable. For each non-negotiable value, describe a pressure situation where it might be tested and how you will act. Share one with your roundtable.",
      }),
      lesson({
        inPractice: [
          "Budgeting money for learning and saving before spending on entertainment.",
          "Blocking time for family and health in your weekly schedule.",
          "Reviewing each Sunday whether last week reflected your priorities.",
        ],
        practice: "List your top three priorities. Track your time and spending for three days. Compare the results with your priorities and write one adjustment you will make next week.",
      }),
      lesson({
        inPractice: [
          "Replacing \"I'm terrible at public speaking\" with \"I'm improving with every opportunity.\"",
          "Testing the assumption \"My boss doesn't value me\" by asking for feedback.",
          "Starting the day with a constructive thought instead of scrolling through negative news.",
        ],
        practice: "Identify one negative thought pattern that affects your actions. Write the thought, the evidence for and against it and a more accurate, constructive replacement. Repeat the replacement each time the old thought appears this week.",
      }),
      lesson({
        inPractice: [
          "Mapping a recent decision on paper using the four filters.",
          "Listening to how peers' filters shaped their decisions and noticing patterns.",
          "Choosing one filter to strengthen before the next session.",
        ],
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
        inPractice: [
          "Joining a study or accountability group with peers who share your goals.",
          "Declining invitations that consistently lead to compromise.",
          "Asking a trusted friend to challenge you when they see you drifting.",
        ],
        practice: "List your five closest friends. For each, write whether their influence mainly sharpens or dulls you. Identify one iron-sharpening relationship to strengthen and one boundary to set.",
      }),
      lesson({
        inPractice: [
          "Recognising that fear of public speaking began with being mocked in primary school.",
          "Noticing that a cultural message such as \"people like us don't start businesses\" is limiting your ambition.",
          "Drawing confidence from a past success when facing a new challenge.",
        ],
        practice: "Write down three past experiences, positive or negative, that strongly influence how you act today. For each, write whether the influence is helpful or limiting, and what you will keep or release.",
      }),
      lesson({
        inPractice: [
          "Pausing before responding in anger because you have learned your triggers.",
          "Using a new skill learned in a course to solve a problem at work.",
          "Seeking advice before big decisions rather than acting impulsively.",
        ],
        practice: "Compare how you handled a challenge in the past with how you would handle it now. Write what growth has changed and one area where you want to keep growing over the next three months.",
      }),
      lesson({
        inPractice: [
          "Recognising that your defensiveness at work is linked to past criticism at home.",
          "Talking to a counsellor or mentor about a loss that still affects you.",
          "Using your experience of exclusion to make sure others feel included.",
        ],
        practice: "Gently reflect on one painful experience that still influences your actions. Write how it shows up in your behaviour and one constructive step towards healing, such as a conversation, journaling or seeking support. Only share what you are comfortable sharing.",
      }),
      lesson({
        inPractice: [
          "Sharing one pattern of behaviour and its possible roots with your roundtable.",
          "Listening with empathy as others share, keeping what is shared confidential.",
          "Agreeing one constructive step with your accountability partner.",
        ],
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
        inPractice: [
          "Redirecting a complaining conversation with \"What could we do about it?\"",
          "Declining to pass on gossip about a colleague.",
          "Following people and content that inspire learning rather than outrage.",
        ],
        practice: "For three days, notice the conversations you take part in. Note how many were constructive and how many were gossip, cynicism or complaint. Choose one way to steer conversations more constructively.",
      }),
      lesson({
        inPractice: [
          "Applying for an opportunity you once believed was \"not for people like me\".",
          "Admitting a weakness and asking for help instead of pretending to know everything.",
          "Speaking to yourself with the respect you would show a friend.",
        ],
        practice: "Write down three statements you often believe about yourself. For each, decide whether it reflects inferiority, false pride or a healthy self-image. Rewrite any distorted statement into an accurate one.",
      }),
      lesson({
        inPractice: [
          "Replacing late-night scrolling (cue: boredom in bed) with reading a book.",
          "Building a morning planning habit as a keystone routine.",
          "Tracking a new habit daily for thirty days to make it automatic.",
        ],
        practice: "Identify one bad habit and its cue. Design a replacement routine. Choose one keystone habit to build. Track both for twenty-one days and report your progress to your roundtable.",
      }),
      lesson({
        inPractice: [
          "Agreeing with a friend to check on each other's goals every week.",
          "Having an honest conversation with a family member about a recurring conflict.",
          "Building a supportive partnership with a colleague to improve work quality.",
        ],
        practice: "Identify one relationship that reinforces a positive pattern and one that reinforces a negative pattern. Write one step to strengthen the first and one step to change the influence of the second.",
      }),
      lesson({
        inPractice: [
          "Mapping one daily loop that involves conversation, self-image, habit and relationship.",
          "Asking peers how they have changed a negative loop.",
          "Committing to one change in the loop and tracking it for two weeks.",
        ],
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
        inPractice: [
          "Summarising what someone said (\"So you're saying…\") before responding.",
          "Asking community members what they need before designing a project for them.",
          "Receiving feedback without interrupting or defending yourself.",
        ],
        practice: "In three conversations this week, practise active listening: focus fully, ask one clarifying question and summarise before responding. Write what you learned that you might otherwise have missed.",
      }),
      lesson({
        inPractice: [
          "Setting a consistent bedtime to protect sleep.",
          "Walking or exercising for thirty minutes several times a week.",
          "Talking to someone you trust when stress or sadness builds up.",
        ],
        practice: "Rate your health from 1 to 5 in four areas: sleep, nutrition, exercise and emotional wellbeing. Choose the lowest and commit to one specific improvement for the next fourteen days.",
      }),
      lesson({
        inPractice: [
          "Reframing a rejection as redirection towards a better fit.",
          "Seeing a difficult colleague as someone facing their own pressures, rather than an enemy.",
          "Asking, \"How will this matter in five years?\" when a problem feels overwhelming.",
        ],
        practice: "Choose a current difficulty. Write three different perspectives on it: a fear-based one, an anger-based one and a growth-oriented one. Note how each would lead to different actions, and choose the growth-oriented response.",
      }),
      lesson({
        inPractice: [
          "Writing your dream clearly and placing it where you see it daily.",
          "Breaking a dream into a first year of practical steps.",
          "Choosing to study or save instead of a distraction because of what you are building.",
        ],
        practice: "Write one dream for your future in clear, specific terms. Connect it to your purpose, then write three daily or weekly disciplines it requires. Begin one this week.",
      }),
      lesson({
        inPractice: [
          "Presenting a significant decision to your roundtable and listening to their perspectives.",
          "Checking whether health or stress is clouding your judgement.",
          "Linking your chosen option to your written dream.",
        ],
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
