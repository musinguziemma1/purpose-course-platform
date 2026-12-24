import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose Program for Schools · Level 2: the core teaching of each lesson, one section per strand of its topic. */
export const SCHOOLS_CORE_2: Record<string, LessonCore[]> = {
  "PURP 201": [
    core({
      objectives: [
        "Recognise wishful thinking and last-minute panic.",
        "Explain what purposeful planning is.",
        "Describe how planning gives you control and calm.",
      ],
      hook: "Have you ever stayed up all night before an exam, panicking because you left everything until the last minute? Most students have. Purposeful planning is the way out of that cycle.",
      sections: [
        {
          heading: "Wishful thinking",
          body: "Wishful thinking sounds like \"I hope I pass\" or \"It will work out somehow.\" It feels comfortable because it does not ask you to do anything today. But hoping is not preparing. A student who only hopes is leaving the result to chance, and chance is not a reliable friend at exam time.",
        },
        {
          heading: "Last-minute panic",
          body: "Last-minute panic happens when deadlines arrive before preparation. It looks like cramming all night, rushing assignments and borrowing notes at the last moment. Panic causes stress, poor sleep and weaker results. It also crowds out rest, family time and fun, because everything becomes an emergency.",
        },
        {
          heading: "Intentional direction",
          body: "Purposeful planning means thinking ahead and deciding how you will reach what matters to you. It replaces \"I hope I pass\" with \"Here is how I will prepare.\" It connects your daily activities to your purpose and goals. Writing all your test and assignment dates at the start of term is a simple first step.",
        },
        {
          heading: "Why planning helps",
          body: "Planning gives you control. Instead of reacting to deadlines and surprises, you prepare for them. Students who plan tend to feel calmer, perform better and have more time for rest, family and friends, because they are not always rushing to catch up. A student who always studies the night before exams should start by scheduling regular study well before them.",
        },
      ],
      check: [
        "What is the difference between wishful thinking and purposeful planning?",
        "How does last-minute panic affect your results and your rest?",
        "What is one thing you could plan this week instead of leaving it to the last minute?",
      ],
      insight: "A plan turns hope into direction.",
    }),
    core({
      objectives: [
        "Turn a wish into a specific, measurable goal.",
        "Check that a goal is realistic and time-bound.",
        "Connect your goals to your values and purpose.",
      ],
      hook: "\"I want to do better at school\" is a wish. \"I want to raise my maths mark from 55% to 70% by the end of term\" is a goal you can work towards.",
      sections: [
        {
          heading: "Specific and measurable",
          body: "A specific goal is clear about exactly what you want: not \"read more\" but \"read two novels this term\". A measurable goal lets you track progress, so you know whether you are getting closer. Marks, numbers of pages or days practised are all ways to measure. If you cannot measure it, you cannot tell whether you are succeeding.",
        },
        {
          heading: "Realistic and time-bound",
          body: "A realistic goal is possible with effort. Improving a mark by fifteen points with consistent study is realistic; jumping from 40% to 100% in a week is not. A time-bound goal has a deadline, such as \"by the end of term\". Deadlines create focus and help you plan the steps in between.",
        },
        {
          heading: "Aligned with your values",
          body: "Purpose-driven goals are connected to your values, so achieving them matters to you. \"Volunteer once a month at a children's home, because I value caring for others\" is value-aligned. Understanding your purpose helps you choose meaningful goals. If you sense you are called to help people through medicine, a goal to improve in biology has real meaning, and goals with meaning are easier to keep.",
        },
      ],
      check: [
        "What makes a goal specific and measurable?",
        "Why do goals need deadlines?",
        "Write one academic goal for this term that passes all the checks.",
      ],
      insight: "Goals connected to your purpose carry their own motivation.",
    }),
    core({
      objectives: [
        "Explain the difference between a goal and an action plan.",
        "Break a goal into daily and weekly steps.",
        "Add a timeline and resources to your plan.",
      ],
      hook: "A goal is like a destination on a map. An action plan is the route: the turns, roads and stops that get you there. Knowing where you want to go is a great start, but without a route you can wander for a long time.",
      sections: [
        {
          heading: "Goal versus action plan",
          body: "A goal describes what you want to achieve. An action plan describes how you will achieve it. \"Pass the English exam with a good mark\" is a goal. \"Write one practice essay every week and learn five new words every day\" is part of the action plan. Without a plan, a goal stays a wish.",
        },
        {
          heading: "Daily and weekly steps",
          body: "Daily and weekly action steps make big goals manageable. If your goal is to improve in maths, your plan might include practising ten problems every evening, asking the teacher one question each week and doing a past paper every Saturday. Each small step moves you closer, and you can tick it off when it is done.",
        },
        {
          heading: "Timelines and resources",
          body: "A good plan sets a timeline for each step, such as finishing a topic by a certain week, and lists the resources you need: books, past papers, a dictionary, time, materials or help from teachers and classmates. Knowing what you need in advance helps you ask for it early instead of discovering it is missing at the last minute.",
        },
      ],
      check: [
        "What is the difference between a goal and an action plan?",
        "What daily step would help your most important goal?",
        "What resources will you need, and whom will you ask for help?",
      ],
      insight: "Goals tell you where you are going; action plans tell you how to get there.",
    }),
    core({
      objectives: [
        "Distinguish important, urgent and distracting activities.",
        "Put important tasks first.",
        "Fit fun around what matters most.",
      ],
      hook: "Your phone buzzes, a friend wants to chat, a show is starting and your homework is due tomorrow. Everything seems to want your attention at once. Which comes first, and how do you decide?",
      sections: [
        {
          heading: "What is important",
          body: "Important activities matter for your purpose and goals: studying, sleeping enough, helping at home and practising your skills. They are not always exciting, and they rarely shout for attention. That is why they are easy to push aside, even though they build your future.",
        },
        {
          heading: "What is merely urgent",
          body: "Urgent activities demand attention now: a message that seems to need an instant reply, a friend calling you outside, a game that is about to start. Some urgent things are also important, like a family emergency. Many are not; they are simply loud. Learning to pause and ask \"Does this really matter?\" is a powerful skill.",
        },
        {
          heading: "What is distracting",
          body: "Distractions pull your attention away but add little value: endless scrolling, watching one more video, chatting during study time. They often feel harmless but can steal hours each week. Turning off phone notifications during study time is one of the simplest ways to protect your attention.",
        },
        {
          heading: "Putting first things first",
          body: "Prioritisation is deciding what to do first and what can wait. Students who prioritise well put important tasks first and fit less important activities around them, such as finishing homework before going on social media. This does not mean never having fun. It means making sure fun does not crowd out what matters most.",
        },
      ],
      check: [
        "What is the difference between important and urgent?",
        "Which distraction takes most of your time?",
        "What will you finish first tomorrow before any entertainment?",
      ],
      insight: "Put first things first, and fun still has its place.",
    }),
    core({
      objectives: [
        "Manage study hours wisely.",
        "Budget and save pocket money.",
        "Care for school materials as resources entrusted to you.",
      ],
      hook: "Your school fees, books, uniform and pocket money often come from your family's hard work and sacrifice. How you manage them says a lot about your character.",
      sections: [
        {
          heading: "Study hours",
          body: "Time is one of your most valuable resources. Stewarding it means making a weekly timetable that includes study, rest, chores and free time, and then following it. A timetable helps you use small pockets of time well, such as reviewing notes for twenty minutes after supper, instead of losing them without noticing.",
        },
        {
          heading: "Pocket money",
          body: "Stewarding pocket money means spending it wisely instead of all at once. A simple budget divides money into needs, wants, saving and giving. Saving part of your pocket money, even a small amount, builds a habit that will help you manage larger amounts later. Faithfulness with small resources prepares you to manage greater ones.",
        },
        {
          heading: "School materials",
          body: "Books, uniforms, pens, calculators and other materials cost money and often reflect your family's sacrifice. Caring for them by covering books, labelling belongings and not wasting paper shows gratitude and responsibility. Losing or damaging them carelessly affects not only you but also the people who provided them.",
        },
      ],
      check: [
        "Why does faithfulness with small resources matter?",
        "How would you divide your pocket money in a simple budget?",
        "Which of your school materials needs better care?",
      ],
      insight: "Faithfulness with small things prepares you for bigger things.",
    }),
  ],
  "PURP 202": [
    core({
      objectives: [
        "Explain what stewardship of gifts means.",
        "Describe the three parts of stewardship: caring, developing and using.",
        "Avoid taking your gifts for granted.",
      ],
      hook: "Imagine someone gave you a seed that could grow into a fruit tree. You could leave it in your pocket, or you could plant it, water it and share its fruit. Your gifts are like that seed.",
      sections: [
        {
          heading: "Caring for your gifts",
          body: "Stewardship begins with caring for what you have been given. Your gifts, talents and potential were given to you; you did not create them yourself. Caring for them means valuing them, protecting them from harm and being grateful for them, instead of ignoring them or comparing them to other people's gifts.",
        },
        {
          heading: "Developing your gifts",
          body: "A good steward develops their gifts. A talent for drawing grows with practice; a gift for languages grows with reading and speaking. Every student has gifts, even if they have not discovered them all yet. Developing them takes time and effort, but it turns potential into real ability.",
        },
        {
          heading: "Using your gifts responsibly",
          body: "Stewardship also means using your gifts responsibly, especially to help others. A good steward does not take gifts for granted or use them only for themselves. Stewardship asks three questions: What have I been given? How am I developing it? How am I using it to help others? Taking these questions seriously turns gifts into contribution.",
        },
      ],
      check: [
        "What does stewardship of gifts mean?",
        "What are the three questions stewardship asks?",
        "Which of your gifts needs more development?",
      ],
      insight: "Gifts grow when they are cared for, developed and shared.",
    }),
    core({
      objectives: [
        "Recognise five kinds of strength.",
        "Identify your own strengths beyond exam results.",
        "Value the different strengths of others.",
      ],
      hook: "Some students think they are not good at anything because they are not top of the class. But strengths come in many forms, and the world needs all of them.",
      sections: [
        {
          heading: "Academic strengths",
          body: "Academic strengths include ability in subjects such as mathematics, science, history or languages. Students with academic strengths may enjoy solving problems, remembering facts or writing essays. These strengths are valuable, but they are only one kind among many.",
        },
        {
          heading: "Creative strengths",
          body: "Creative strengths include art, music, drama, writing and design. Creative students see the world in fresh ways and can communicate ideas through pictures, songs and stories. A student who designs posters for a school health campaign is using a creative strength to serve.",
        },
        {
          heading: "Athletic strengths",
          body: "Athletic strengths include sport, dance and physical skill: speed, coordination, strength and teamwork on the field. Athletics also builds discipline, perseverance and the ability to work with others, which are useful in every part of life. A student who struggles in class may shine on the sports field, and both kinds of strength deserve respect.",
        },
        {
          heading: "Interpersonal strengths",
          body: "Interpersonal strengths include communication, empathy, encouraging others, resolving conflicts and leading. Students with these strengths make others feel welcome and help groups work well together. These strengths are often overlooked but are needed in every family, school and workplace.",
        },
        {
          heading: "Practical strengths",
          body: "Practical strengths include building, fixing, cooking, farming, sewing and organising. Practical students make things work. Everyone has a different mix of strengths, and a school, family or community works best when people use their different strengths together.",
        },
      ],
      check: [
        "What are the five kinds of strength?",
        "What would you say to a friend who thinks they have no strengths?",
        "Which two kinds of strength do you have most?",
      ],
      insight: "Strengths come in many forms, and the world needs all of them.",
    }),
    core({
      objectives: [
        "Explain why talent without discipline fades.",
        "Describe how practice, coaching and perseverance multiply talent.",
        "Plan how to multiply one of your gifts.",
      ],
      hook: "A very talented footballer rarely trains. A less talented teammate trains every day. By the end of the season, the teammate has overtaken him. How did that happen?",
      sections: [
        {
          heading: "Talent without discipline fades",
          body: "Talent is a starting point, not a finish line. A gifted footballer who never trains, or a gifted writer who never writes, will be overtaken by those who work hard. Without discipline, talent stays small or even shrinks, because skills that are not used grow weaker.",
        },
        {
          heading: "Practice",
          body: "Practice builds skill through repetition. Every time you practise a song, a maths method or a football move, your brain and body get better at it. Practice is often boring, but it is how ordinary ability becomes excellent ability. Ten minutes of focused practice every day usually beats two hours once a week.",
        },
        {
          heading: "Coaching",
          body: "Coaching and mentorship help you improve faster by learning from people with experience. A coach notices mistakes you cannot see and shows you better ways. Asking a teacher for feedback on your essay, or an older student for tips, is a form of coaching.",
        },
        {
          heading: "Perseverance",
          body: "Perseverance keeps you going when progress feels slow or when you fail. Many excellent people failed many times before succeeding. Together, practice, coaching and perseverance multiply your natural gifts. This is the multiplier effect: effort turns talent into excellence.",
        },
      ],
      check: [
        "What is the multiplier effect?",
        "Why can a hard-working student overtake a more talented one?",
        "Who could coach you in one of your gifts?",
      ],
      insight: "Practice, coaching and perseverance multiply talent into excellence.",
    }),
    core({
      objectives: [
        "Recognise four dangers to your gifts.",
        "Explain the consequences of neglect and misuse.",
        "Choose to use your gifts humbly and kindly.",
      ],
      hook: "Gifts can be wasted in two ways: by not using them, or by using them to hurt others. A clever student who never studies and a clever student who helps others cheat are both wasting a gift. Both have consequences.",
      sections: [
        {
          heading: "Laziness",
          body: "Laziness means not putting in the effort to develop your gifts. A student with a gift for writing who never practises, or a talented athlete who skips training, lets their gift weaken. Gifts that are not developed fade over time and leave behind regret.",
        },
        {
          heading: "Fear-driven hiding",
          body: "Fear-driven hiding means not using your gifts because you are afraid of failure or of what others will think. A student who sings beautifully but refuses to sing in public because she fears being laughed at is hiding her gift. Courage grows by taking small steps, such as singing in a small group first.",
        },
        {
          heading: "Pride",
          body: "Pride means believing you are better than others because of your gifts. Proud students may look down on classmates, refuse help or stop learning because they think they know enough. Pride damages friendships and stops growth. Remember that your gifts were given to you, so there is no reason to boast about them.",
        },
        {
          heading: "Using gifts to bully or cheat",
          body: "Misuse means using your abilities to harm others, such as using cleverness to cheat, helping others cheat or using strength or quick words to bully. Misused gifts damage relationships, trust and your own character. The healthiest path is to develop your gifts humbly and use them to build others up.",
        },
      ],
      check: [
        "What are the four dangers to your gifts?",
        "How can a student overcome fear-driven hiding?",
        "Why is using cleverness to help others cheat a misuse of gifts?",
      ],
      insight: "Develop your gifts humbly and use them to build others up.",
    }),
    core({
      objectives: [
        "Use your strengths to help classmates.",
        "Use your strengths to help family and the school community.",
        "Plan one way to turn a gift into service.",
      ],
      hook: "A candle loses nothing by lighting another candle. In the same way, you lose nothing by using your gifts to help others. In fact, your gifts grow brighter.",
      sections: [
        {
          heading: "Serving classmates",
          body: "You can use your gifts to help classmates: explaining a difficult maths topic, helping someone improve their reading, encouraging a nervous friend before a presentation or including someone who is left out. When you help others learn, you often understand the subject better yourself.",
        },
        {
          heading: "Serving family",
          body: "At home, gifts for service might mean helping younger siblings with homework, fixing things around the house, cooking for the family or using your patience to care for a grandparent. Practical help at home is a real way of using your strengths responsibly.",
        },
        {
          heading: "Serving the school community",
          body: "In the school community, you might draw posters for a school event, coach younger students in sport, lead a club or help organise a clean-up. Service does not have to be big or formal. When you use your gifts to serve, they grow stronger, you gain confidence and you often discover new strengths you did not know you had.",
        },
      ],
      check: [
        "Why does serving others help your own gifts grow?",
        "How could you use one of your gifts at home this week?",
        "What school activity could use your strengths?",
      ],
      insight: "Your gifts grow brighter when you use them to serve.",
    }),
  ],
  "PURP 203": [
    core({
      objectives: [
        "Explain the power of association.",
        "Recognise how friends shape habits and choices.",
        "Choose close friends carefully while being kind to everyone.",
      ],
      hook: "\"Show me your friends and I will show you your future.\" This old saying is especially true at school, where friends spend hours together every day.",
      sections: [
        {
          heading: "Friends shape your thoughts",
          body: "The people we spend time with influence what we think is normal, funny, important or acceptable. If your friends value learning, you will probably value it too. If they think rules are silly, you may start to think so as well. Over time, you tend to become more like the people closest to you.",
        },
        {
          heading: "Friends shape your habits",
          body: "Friends also shape habits: how seriously you take homework, how you spend weekends, what you do online and how you speak. A student whose new friends often skip class may start doing the same. Association works slowly, so it is easy not to notice the change until it has already happened.",
        },
        {
          heading: "Choosing friends wisely",
          body: "This is why choosing friends carefully is one of the most important decisions a student can make. Good friends encourage you towards your purpose; harmful friendships pull you away from it. Being kind to everyone does not mean you must be close to everyone. You can be friendly to all while choosing your closest friends wisely.",
        },
      ],
      check: [
        "What does the power of association mean?",
        "How can friends change your habits without you noticing?",
        "How can you be kind to everyone but close to only some?",
      ],
      insight: "You tend to become like the people you spend the most time with.",
    }),
    core({
      objectives: [
        "Identify the signs of a healthy relationship.",
        "Identify the signs of a harmful relationship.",
        "Know when and how to ask a trusted adult for help.",
      ],
      hook: "Some relationships make you feel stronger, braver and better. Others leave you feeling small, pressured or confused. Learning to tell them apart protects your future.",
      sections: [
        {
          heading: "Encouragement",
          body: "In a healthy relationship, people encourage you. They support your goals, celebrate your successes and say things like \"I know you can do it. Let's study together.\" They want you to grow, even when it means you spend time on studies or other friends. Encouragement leaves you feeling capable.",
        },
        {
          heading: "Accountability",
          body: "Healthy relationships include accountability. A true friend will challenge you when you are going wrong, such as telling you honestly that a choice could hurt you, and will accept the same from you. Accountability is not nagging; it comes from caring about each other's future.",
        },
        {
          heading: "Respect",
          body: "Respect means valuing each other and each other's boundaries. In a respectful relationship, you can say no without being punished, have other friends without jealousy and keep your own opinions. No one touches you in ways you do not want or reads your messages without permission. Respect makes a relationship feel safe.",
        },
        {
          heading: "Manipulation",
          body: "Manipulation is trying to control you through guilt or tricks, such as \"If you were really my friend, you would lie to the teacher for me\" or \"Give me your lunch money or I won't talk to you.\" Manipulation makes you feel confused and responsible for the other person's feelings.",
        },
        {
          heading: "Mockery and coercion",
          body: "Mockery means putting you down, laughing at your dreams or appearance, or making fun of you in front of others. Coercion means pressuring or forcing you to do things you do not want to do. Warning signs include threats, being asked to keep secrets that scare you and being kept away from family. A harmful relationship can be with a friend, classmate, romantic partner or someone older. If you feel afraid, ashamed or pressured, tell a trusted adult such as a parent, teacher or counsellor.",
        },
      ],
      check: [
        "What are three signs of a healthy relationship?",
        "What are three signs of a harmful relationship?",
        "Who are the trusted adults you could talk to if you felt unsafe?",
      ],
      insight: "A true friend builds you up; a harmful one breaks you down.",
    }),
    core({
      objectives: [
        "Recognise positive and negative peer influence.",
        "Decide your values in advance.",
        "Practise saying no respectfully but clearly.",
      ],
      hook: "\"Come on, everyone is doing it. Don't be boring.\" These words have led many students into trouble. Knowing how to respond before you hear them makes all the difference.",
      sections: [
        {
          heading: "Positive and negative influence",
          body: "Peer influence is the effect that people your age have on your decisions. It can be positive, such as friends encouraging you to study, join a club or help others. It can also be negative, pushing you towards truancy, dishonesty, alcohol, drugs, unsafe relationships or other risky behaviour.",
        },
        {
          heading: "Deciding in advance",
          body: "Standing firm in your values is much easier when you decide in advance what you will and will not do. If you have already decided \"I don't skip class\" or \"I don't drink\", you do not have to work it out under pressure. Remembering your purpose and goals gives you a reason to stay firm.",
        },
        {
          heading: "Saying no and going",
          body: "When pressure comes, say no respectfully but clearly: \"No, thanks, that's not for me.\" You do not need a long explanation. If the pressure continues, leave the situation. It also helps to have friends who share your values and to avoid places where pressure is likely. If anyone threatens you or makes you feel unsafe, tell a trusted adult.",
        },
      ],
      check: [
        "What is the difference between positive and negative peer influence?",
        "Why is it easier to say no when you have decided in advance?",
        "What exact words will you use to say no to pressure?",
      ],
      insight: "Decide your values before the pressure comes.",
    }),
    core({
      objectives: [
        "Name the five pillars of strong relationships.",
        "Practise active listening and empathy.",
        "Set and respect healthy boundaries.",
      ],
      hook: "Strong friendships do not happen by accident. Like a house, they stand on pillars that both friends build together. When one pillar is weak, the friendship starts to wobble, however much fun you have together.",
      sections: [
        {
          heading: "Trust",
          body: "Trust means being reliable and honest. Trusted friends keep secrets that are safe to keep, keep promises and tell the truth. Trust takes time to build and can be broken quickly by lies or gossip. Without trust, a friendship cannot be close. (A secret that puts someone in danger is never safe to keep; share it with a trusted adult.)",
        },
        {
          heading: "Active listening",
          body: "Active listening means truly paying attention when others speak: looking at them, not interrupting and asking questions to understand. Many people listen only to reply, or keep checking their phones while a friend is talking. Active listening shows respect and helps friends feel understood.",
        },
        {
          heading: "Empathy and loyalty",
          body: "Empathy means understanding and caring about how others feel. Loyalty means standing by people in good and difficult times, such as defending a friend who is being gossiped about. Loyalty does not mean supporting wrong behaviour; a loyal friend may also say, \"I care about you, and this choice is not good for you.\"",
        },
        {
          heading: "Healthy boundaries",
          body: "Healthy boundaries mean knowing and respecting limits, both yours and others'. A boundary might be refusing to share private information, saying no to activities that go against your values or limiting time with people who are a bad influence. \"I'm not comfortable with that, so I won't do it\" is a healthy boundary. Good friends respect your boundaries.",
        },
      ],
      check: [
        "What are the five pillars of strong relationships?",
        "What does active listening look like?",
        "What is one healthy boundary you could set?",
      ],
      insight: "Strong friendships stand on trust, listening, empathy, loyalty and boundaries.",
    }),
    core({
      objectives: [
        "Appreciate the role of family support.",
        "Choose wise peers.",
        "Seek trusted adult mentors.",
      ],
      hook: "No one grows strong alone. A young tree is often tied to a stake to help it grow straight. Your purpose circle is the support that helps you grow straight and strong.",
      sections: [
        {
          heading: "Family support",
          body: "Family members who love and support you are the first part of your purpose circle. Parents, guardians, grandparents, aunts, uncles and older siblings often sacrifice a great deal for your education and future. Appreciating them, by thanking them, listening to their advice and helping at home, strengthens this support.",
        },
        {
          heading: "Wise peers",
          body: "Wise peers are friends who share your values and encourage you. They study with you, celebrate your progress and warn you when you are going wrong. They are happy when you succeed, not jealous. One or two wise friends can make a bigger difference than a large group of careless ones.",
        },
        {
          heading: "Trusted adult mentors",
          body: "Trusted adult mentors, such as teachers, coaches, faith leaders or relatives, can guide you with experience you do not yet have. Asking a respected teacher for advice about your future is a strong step. Choose mentors who are respectful, safe and want the best for you, and always meet in safe, public places such as school or home.",
        },
      ],
      check: [
        "Which three groups make up a purpose circle?",
        "How can you show appreciation for your family's support?",
        "Which trusted adult could you ask for advice about your future?",
      ],
      insight: "A strong purpose circle helps you grow straight and strong.",
    }),
  ],
  "PURP 204": [
    core({
      objectives: [
        "Explain influence as everyday example.",
        "Recognise who is influenced by you.",
        "Take your conduct seriously because others are watching.",
      ],
      hook: "You do not need a badge or title to be a leader. Somewhere, right now, someone is watching how you behave and learning from it.",
      sections: [
        {
          heading: "What influence is",
          body: "Influence is the effect your words and actions have on others. It can make others braver, kinder and more hard-working, or it can make them careless, unkind or dishonest. Everyone has influence, whether they realise it or not. The question is not whether you influence others, but what kind of influence you have.",
        },
        {
          heading: "Everyday example",
          body: "Many students think influence belongs only to prefects, captains and leaders. But influence is mostly about everyday example. Younger siblings copy how you speak to your parents. Classmates notice whether you cheat or work honestly. Friends are affected by your choices. A student who is not a prefect can still influence many people.",
        },
        {
          heading: "Taking conduct seriously",
          body: "Understanding that everyone influences someone helps you take your conduct seriously. Your purpose is not only about what you achieve; it is also about the kind of influence you have on the people around you. Ask yourself: if someone copied everything I did today, would they become better or worse?",
        },
      ],
      check: [
        "What is influence?",
        "Why do you not need a title to have influence?",
        "Who copies or watches you, at home or at school?",
      ],
      insight: "Everyone influences someone.",
    }),
    core({
      objectives: [
        "Explain how conduct spreads through a peer group.",
        "Recognise both positive and negative ripples.",
        "Start a positive ripple in your class.",
      ],
      hook: "One student starts clapping, then another, then the whole hall joins in. Behaviour spreads, and it can spread goodness or harm.",
      sections: [
        {
          heading: "Honesty and kindness spread",
          body: "Honesty encourages honesty. When one student admits a mistake, others feel safer telling the truth. Kindness encourages kindness. A single act of kindness, such as sharing lunch or helping someone who dropped their books, can start a chain reaction of goodness through a class.",
        },
        {
          heading: "Diligence spreads",
          body: "Diligence, meaning steady hard work, also spreads. When a few students take studies seriously, others are encouraged to work harder. Study groups often begin when one student invites others to revise together, and soon the whole class benefits. Effort, like laughter, is contagious.",
        },
        {
          heading: "Carelessness spreads too",
          body: "Carelessness, rudeness and dishonesty spread as well, often faster than we expect. A single act of bullying can make it seem acceptable to others; one student littering can make others think it does not matter. This means your choices affect more than just you. Being aware of the ripple effect helps you choose conduct that makes your school a better place.",
        },
      ],
      check: [
        "What is the ripple effect of conduct?",
        "Why can bad behaviour spread quickly?",
        "What positive ripple will you start this week?",
      ],
      insight: "Your conduct sends ripples through everyone around you.",
    }),
    core({
      objectives: [
        "Distinguish positive influence from manipulation.",
        "Lead by integrity, respect and service.",
        "Recognise fear, gossip and coercion as manipulation.",
      ],
      hook: "Two class leaders both get students to follow them. One does it through respect and example; the other through threats and rumours. Only one is a true leader.",
      sections: [
        {
          heading: "Leading by integrity",
          body: "Positive influence starts with integrity: being honest, keeping your word and doing what you ask others to do. People follow leaders they trust. A class monitor who follows the rules herself has more influence than one who demands rules she does not keep.",
        },
        {
          heading: "Leading by respect and service",
          body: "Positive influencers treat everyone with respect and look for ways to serve, such as helping classmates, listening to their ideas and making sure everyone is included. People follow them because they feel valued, not because they are afraid. Positive influence helps others grow and make their own good choices.",
        },
        {
          heading: "Fear, gossip and coercion",
          body: "Manipulation is influencing others through fear, gossip, threats or pressure. A class leader who gets classmates to obey by threatening to spread rumours about them is manipulating. Manipulation may get quick results, but it damages relationships and trust. A manipulator controls people for their own benefit.",
        },
      ],
      check: [
        "What is the difference between positive influence and manipulation?",
        "Why do people follow leaders who serve them?",
        "Have you ever influenced someone through fear or gossip? What could you do instead?",
      ],
      insight: "Lead through respect and service, never through fear.",
    }),
    core({
      objectives: [
        "Define moral courage.",
        "Stand up for fairness and inclusion.",
        "Make right choices when they are unpopular.",
      ],
      hook: "Classmates are laughing at a student being mocked. You feel uncomfortable, but speaking up might make them laugh at you too. What do you do?",
      sections: [
        {
          heading: "Standing up for fairness",
          body: "Moral courage means standing up for what is right even when it is difficult, unpopular or risky. Standing up for fairness might mean speaking up when someone is treated unfairly, refusing to join in mockery or telling a teacher about bullying. When a student calmly says \"That's not funny\" and sits with the one being mocked, that is moral courage.",
        },
        {
          heading: "Standing up for inclusion",
          body: "Inclusion means making sure no one is left out because they are new, different, shy, poor or living with a disability. Moral courage can be as simple as inviting someone to join your group, sitting with someone who is alone or choosing them for your team. These quiet acts can change how a whole class treats people.",
        },
        {
          heading: "Making right choices when unpopular",
          body: "Sometimes moral courage means making the right choice yourself when others do not: refusing to cheat, refusing to skip class or refusing to share hurtful messages. Moral courage does not mean being aggressive or self-righteous. It means acting with fairness, kindness and firmness. Small acts of courage can change the culture of a whole school.",
        },
      ],
      check: [
        "What is moral courage?",
        "What is one quiet way to include someone who is left out?",
        "What will you do the next time someone is being mocked?",
      ],
      insight: "Small acts of courage can change a whole school.",
    }),
    core({
      objectives: [
        "Explain what a change agent is.",
        "Find practical ways to uplift peers, siblings and school culture.",
        "Plan one small change and involve others.",
      ],
      hook: "Every school has problems: litter, unkindness, students struggling alone. Most people complain. A change agent asks, \"What can I do about it?\"",
      sections: [
        {
          heading: "Uplifting peers",
          body: "A change agent actively helps make things better. With peers, this might mean starting a study group, encouraging a discouraged classmate or helping new students settle in. These actions lift others up and show that one student can make a real difference.",
        },
        {
          heading: "Uplifting siblings",
          body: "At home, you can be a change agent for your siblings: helping with homework, being a good example, encouraging their dreams and protecting them from bad influences. Younger siblings often look up to older ones and copy what they see, so your influence at home is powerful.",
        },
        {
          heading: "Improving school culture",
          body: "School culture is the way things are usually done at your school. You can help improve it by organising a clean-up day, encouraging kindness, starting a reading club or speaking respectfully about others. Start small, involve others and keep going. You do not need to fix everything at once; over time, your efforts can shape the culture around you.",
        },
      ],
      check: [
        "What is a change agent?",
        "What problem at your school could you help improve?",
        "Whom would you invite to help you?",
      ],
      insight: "Change agents start small, involve others and keep going.",
    }),
  ],
  "PURP 205": [
    core({
      objectives: [
        "Explain what a purpose lifestyle is.",
        "Describe purpose as a daily operating system.",
        "Connect everything learned in this level into daily life.",
      ],
      hook: "A phone's operating system runs quietly in the background, shaping everything the phone does. A purpose lifestyle works the same way: purpose shapes everything you do, every day.",
      sections: [
        {
          heading: "Not an occasional thought",
          body: "Many students think about purpose only during special lessons, assemblies or events, and then forget it. A purpose lifestyle is different. It means purpose is not just an idea you remember sometimes, but something that guides your everyday choices: how you study, speak, spend your time and treat others.",
        },
        {
          heading: "A daily operating system",
          body: "When purpose is your operating system, it runs in the background of everything. You plan your week with your goals in mind, use your gifts to help others, choose friends wisely and use your influence well, without needing to be reminded. A simple morning and evening routine helps keep purpose at the centre of each day.",
        },
        {
          heading: "Bringing it all together",
          body: "This lifestyle brings together everything you have learned in this level: purposeful planning, stewarding your gifts, choosing relationships wisely and using your influence well. When these become part of who you are, not just things you know, you are living a purpose lifestyle.",
        },
      ],
      check: [
        "What is a purpose lifestyle?",
        "How is purpose like a phone's operating system?",
        "What would a purposeful morning routine look like for you?",
      ],
      insight: "Let purpose run quietly behind everything you do.",
    }),
    core({
      objectives: [
        "Explain alignment of values, habits and relationships.",
        "Notice when they are out of line.",
        "Make small adjustments to bring them together.",
      ],
      hook: "A three-legged stool only stands when all three legs are the same length. Your life is similar: values, habits and relationships need to line up.",
      sections: [
        {
          heading: "Values: what you believe",
          body: "Values are what you believe is right and important: kindness, honesty, hard work, respect, faith. They are the first leg of the stool. Knowing your values is important, but values only matter when they show up in what you do and whom you choose to walk with.",
        },
        {
          heading: "Habits: how you act",
          body: "Habits are how you act every day. If you value kindness but often join friends in mocking others online, your values and habits are not aligned. When habits contradict values, you may feel guilty or confused. Changing one habit can bring them back into line.",
        },
        {
          heading: "Relationships: whom you walk with",
          body: "Relationships are the people you spend time with. If your close friends constantly pull you away from your values, it will be very hard to live by them. When values, habits and relationships are aligned, your beliefs, your actions and the people you walk with all point in the same direction, and you feel more confident, consistent and peaceful. Checking alignment regularly helps you notice where to change a habit or set a boundary.",
        },
      ],
      check: [
        "What does alignment of values, habits and relationships mean?",
        "How do you feel when your actions do not match your values?",
        "Which leg of your stool needs adjusting?",
      ],
      insight: "When values, habits and relationships line up, life stands firm.",
    }),
    core({
      objectives: [
        "Live with the same integrity in class and at home.",
        "Stay consistent during holidays.",
        "Use social media in line with your character.",
      ],
      hook: "Some students behave well at school but differently at home, or study hard during term but stop completely in the holidays. Others present one image in person and another online. Purpose asks you to be the same person everywhere: consistency across environments, including holidays and online spaces.",
      sections: [
        {
          heading: "In class and at home",
          body: "Integrity means being the same person in class and at home. If you are respectful to teachers but rude to your parents, or helpful at school but lazy at home, your character is not yet consistent. True character shows in every place, especially where no one is grading you.",
        },
        {
          heading: "During holidays",
          body: "Holidays are for rest and fun, but they should not erase your growth. A student who studies hard during term but stops completely in the holidays often forgets much of what he learned. Reading a little each day, learning a practical skill and keeping good habits during holidays keeps you growing.",
        },
        {
          heading: "On social media",
          body: "What you post, comment on and share reflects your character and can affect your reputation for years, because online content is hard to delete. A purpose lifestyle includes posting respectfully, refusing to join online bullying, protecting your privacy and being careful about the content you watch. Before you post, ask: would I be happy for my parents, teachers or future employer to see this?",
        },
      ],
      check: [
        "Why does consistency matter across different places?",
        "How can you keep growing during the holidays?",
        "What question should you ask before posting online?",
      ],
      insight: "Be the same person in class, at home, on holiday and online.",
    }),
    core({
      objectives: [
        "Recognise four common lifestyle obstacles.",
        "Prepare a response to each obstacle.",
        "Use an if-then plan to stay on track.",
      ],
      hook: "Every journey has obstacles. The students who succeed are not the ones who never face problems, but the ones who prepare for them.",
      sections: [
        {
          heading: "Setbacks",
          body: "Setbacks such as poor marks, failures or disappointments can make you want to give up. After failing a test, some students say, \"I'm just not meant to succeed.\" A better view is to treat setbacks as lessons rather than final verdicts: ask what went wrong, adjust your plan and try again.",
        },
        {
          heading: "Peer pressure",
          body: "Peer pressure can push you away from your values, especially when you are tired or want to fit in. Prepare responses in advance, such as \"No, thanks, I'm going home to study\", so that you do not have to think of them under pressure. Spending time with friends who share your values also reduces pressure.",
        },
        {
          heading: "Phone and media distractions",
          body: "Phones and media can steal hours of time and focus without you noticing. Set clear limits, such as no phone during study time, keeping the phone in another room at night or turning off notifications. Limits work best when they are planned, not decided in the moment of temptation.",
        },
        {
          heading: "Loss of motivation",
          body: "Sometimes motivation simply disappears and purpose feels unimportant. That is normal. When motivation is low, rely on your habits and remind yourself why your purpose matters. An if-then plan helps: \"If I don't feel like studying, then I will start with just five minutes.\"",
        },
      ],
      check: [
        "What are the four lifestyle obstacles?",
        "How should a setback be viewed?",
        "Write one if-then plan for your biggest obstacle.",
      ],
      insight: "Prepare for obstacles before they arrive.",
    }),
    core({
      objectives: [
        "Explain what accountability means.",
        "Choose trusted mentors and peers to review your progress.",
        "Commit to continuous growth.",
      ],
      hook: "Even top athletes have coaches who check their progress. Having someone who asks how you are doing helps you keep going when it would be easy to stop.",
      sections: [
        {
          heading: "Accountability partners",
          body: "Accountability means inviting trusted people to check on your progress and help you stay on track. This could be a parent, teacher, mentor or close friend who shares your values. Choose someone who will encourage you and also tell you the truth when you are slipping.",
        },
        {
          heading: "Reviewing progress regularly",
          body: "Regular reviews, weekly or monthly, help you notice what is working, what is not and what to change. Simple questions help: What did I do well? Where did I struggle? What will I do differently next week? Reviewing your commitments monthly with a mentor keeps your growth on track.",
        },
        {
          heading: "Continuous growth",
          body: "Continuous growth means never thinking you have \"arrived\". There is always more to learn, more character to build and more ways to serve. Students who keep growing, with the support of mentors and peers, are well prepared to live purposefully for the rest of their lives.",
        },
      ],
      check: [
        "What is accountability?",
        "Who could be your accountability partner?",
        "Which three questions will you use for your weekly review?",
      ],
      insight: "With trusted partners, you keep growing.",
    }),
  ],
};
