import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose Program for Schools · Level 1: Foundation – Understanding Purpose. */
export const SCHOOLS_LEVEL_1: Record<string, AuthoredModule> = {
  "PURP 101": {
    lessons: [
      lesson({
        inPractice: [
          "A student who knows she wants to help sick people sees her biology lessons as preparation, not just homework.",
          "A boy who discovers he loves helping younger children begins to see that teaching or mentoring could be part of his purpose.",
          "A learner who believes his life matters is less likely to waste it on harmful habits.",
        ],
        practice: "Write down three things you are good at, three things you care about and one problem in the world that bothers you. Keep this page safe. These are the first clues to your purpose.",
      }),
      lesson({
        inPractice: [
          "Choosing to revise for a test instead of spending the whole evening on your phone because your friends are.",
          "Saying no when friends pressure you to do something that goes against your values.",
          "Planning your week so that study, rest, family and fun all have their place.",
        ],
        practice: "Think about yesterday. List three things you did because you chose them and three things you did just because others were doing them. Pick one \"drifting\" habit and decide what you will do differently this week.",
      }),
      lesson({
        inPractice: [
          "Interest: you love drawing and designing. Strength: you notice details others miss.",
          "Value: you care deeply about fairness. Aspiration: you dream of defending people who are treated unjustly.",
          "Noticing that friends often come to you for advice, which may be a clue to a strength in listening.",
        ],
        practice: "Draw four boxes labelled interests, strengths, values and aspirations. Fill each with at least three words or phrases. Circle any words that seem connected and write one sentence about what they might say about your purpose.",
      }),
      lesson({
        inPractice: [
          "Paying attention in a lesson you find difficult because you know learning is preparing you for your future.",
          "Standing up for a classmate who is being teased.",
          "Choosing friends who encourage you to do well rather than those who pull you down.",
        ],
        practice: "Choose one area this week (class, friendships or personal conduct) and write one purposeful choice you will make every day in that area. At the end of the week, write what changed.",
      }),
      lesson({
        inPractice: [
          "Keeping a journal where you write your answers to \"Who am I?\" every few weeks and notice how they change.",
          "Talking with a parent, teacher or mentor about what difference they think you could make.",
          "Looking around your school and community to find needs you could help meet.",
        ],
        practice: "Write your answers to two questions: \"Who am I?\" (at least five sentences) and \"What difference can I make?\" (at least three ideas). Share one idea with a friend, parent or teacher this week.",
      }),
    ],
    quiz: [
      q(
        "What is purpose, as explained in this module?",
        [
          "Getting the highest grades in class",
          "The reason you exist and the unique contribution you are meant to make",
          "Becoming popular at school",
          "Doing whatever your friends do",
        ],
        1,
        "Purpose is about why you exist and how your life can make a positive difference.",
      ),
      q(
        "What does it mean to drift through life?",
        [
          "Living without direction, following the crowd or routines without thinking",
          "Planning your future carefully",
          "Making decisions based on your values",
          "Taking responsibility for your actions",
        ],
        0,
        "Drifting means being carried along by others or by habit instead of choosing your direction.",
      ),
      q(
        "Which list shows the four clues to identity in this module?",
        [
          "Clothes, phone, friends and money",
          "Grades, sports, popularity and looks",
          "Interests, natural strengths, core values and aspirations",
          "Parents, teachers, school and town",
        ],
        2,
        "Your interests, strengths, values and aspirations together reveal the shape of your purpose.",
      ),
      q(
        "How does purpose show up in student life?",
        [
          "Only when choosing a career",
          "Only in the final year of school",
          "Only during exams",
          "In daily choices in class, friendships and personal conduct",
        ],
        3,
        "Purpose is lived through small daily choices, not only big future decisions.",
      ),
      q(
        "Which two questions does the module say can shape your future?",
        [
          "\"Who am I?\" and \"What difference can I make?\"",
          "\"How can I be popular?\" and \"What do others think?\"",
          "\"What is the easiest path?\" and \"Who can do it for me?\"",
          "\"How much money will I make?\" and \"What car will I drive?\"",
        ],
        0,
        "These questions help you understand your identity and look beyond yourself to the contribution you can make.",
      ),
    ],
    exam: [
      q(
        "Brian spends every evening doing whatever his friends are doing, even when he has exams the next day. Which concept best describes this?",
        ["Intentional living", "Drifting with the crowd", "Discovering his strengths", "Living with purpose"],
        1,
        "Brian is letting others choose his direction instead of making intentional choices.",
      ),
      q(
        "Aisha loves science, is good at caring for others, values kindness and dreams of working in a hospital. What do these clues suggest?",
        [
          "Her clues point in a similar direction, giving her an early picture of her purpose",
          "She should ignore them until she leaves school",
          "Interests and values are unimportant",
          "Only her exam results matter",
        ],
        0,
        "When interests, strengths, values and aspirations line up, they reveal the shape of a person's purpose.",
      ),
      q(
        "Which of these is the best example of a purposeful decision by a student?",
        [
          "Copying a friend's homework to save time",
          "Skipping class because others are",
          "Choosing to study for a test and helping a friend understand a difficult topic",
          "Spending all free time on social media",
        ],
        2,
        "A purposeful decision is guided by values and future direction, not by convenience or pressure.",
      ),
      q(
        "How can a sense of purpose influence a student's future?",
        [
          "It has no effect until adulthood",
          "It only matters for students with high grades",
          "It removes the need to study",
          "It guides daily choices, motivates learning and helps build character for a meaningful life",
        ],
        3,
        "Purpose shapes the choices, habits and character that create a student's future.",
      ),
    ],
  },

  "PURP 102": {
    lessons: [
      lesson({
        inPractice: [
          "Reminding yourself after a disappointing test that one result does not define who you are.",
          "Treating a classmate from a poorer family with the same respect as anyone else.",
          "Choosing not to judge people by their clothes, phones or popularity.",
        ],
        practice: "Write down three things people often use to measure a student's worth. Next to each, explain why it does not define true value. Then write three qualities you believe make a person truly valuable.",
      }),
      lesson({
        inPractice: [
          "Honesty: admitting you broke something rather than blaming someone else.",
          "Integrity: refusing to cheat in an exam even when you could get away with it.",
          "Empathy: noticing a classmate who looks sad and asking if they are all right.",
        ],
        practice: "Score yourself from 1 to 5 on each pillar: honesty, integrity, respect, empathy and responsibility. Choose your lowest pillar and write one action you will take every day this week to strengthen it.",
      }),
      lesson({
        inPractice: [
          "Doing your fair share in group work rather than leaving it to others.",
          "Speaking respectfully to teachers, even when you disagree.",
          "Refusing to spread gossip about classmates.",
        ],
        practice: "For one week, keep a small record of your conduct. Each day, write one thing you did that built trust and one thing you could have done better. At the end of the week, choose one habit to improve.",
      }),
      lesson({
        inPractice: [
          "Offering to explain a maths problem to a classmate who is struggling.",
          "Washing dishes at home without being asked.",
          "Greeting and helping an elderly neighbour carry their shopping.",
        ],
        practice: "Plan three acts of service for this week: one at school, one at home and one in your community. After completing them, write how each one affected the other person and how it made you feel.",
      }),
      lesson({
        inPractice: [
          "Practising punctuality by arriving early for every class this week.",
          "Choosing one kind word to say to a different person every day.",
          "Owning your mistakes quickly instead of making excuses.",
        ],
        practice: "Choose three personal qualities you want to develop. For each, write why it matters and one daily habit that will build it. Track your habits for two weeks with a simple tick chart.",
      }),
    ],
    quiz: [
      q(
        "According to the module, which of these is a false measure of a student's worth?",
        ["Honesty", "Kindness", "Popularity on social media", "Responsibility"],
        2,
        "Popularity, clothes and exam scores are false measures. True worth comes from dignity and character.",
      ),
      q(
        "Which list shows the five pillars of a person of value in this module?",
        [
          "Honesty, integrity, respect for self and others, empathy and responsibility",
          "Wealth, fame, beauty, intelligence and strength",
          "Grades, sports, music, art and dance",
          "Popularity, confidence, fashion, phones and friends",
        ],
        0,
        "These five qualities hold a person's character together.",
      ),
      q(
        "What does integrity mean?",
        [
          "Being the most popular student",
          "Getting good grades",
          "Always agreeing with friends",
          "Doing the right thing even when no one is watching",
        ],
        3,
        "Integrity means your actions stay right whether or not anyone is watching.",
      ),
      q(
        "What is one result of building a trustworthy reputation at school?",
        [
          "You are given more responsibility and opportunities",
          "You no longer need to study",
          "You never make mistakes",
          "You become the most popular student",
        ],
        0,
        "Teachers and classmates trust reliable, kind students with tasks, projects and opportunities.",
      ),
      q(
        "How do values become character, according to the module?",
        [
          "By memorising definitions",
          "By practising them repeatedly as daily habits",
          "By waiting until adulthood",
          "By telling others about them",
        ],
        1,
        "Character grows when values are practised over and over until they become habits.",
      ),
    ],
    exam: [
      q(
        "Grace feels worthless after failing a test. What would PURP 102 remind her?",
        [
          "Her worth depends on her grades",
          "She should stop trying",
          "One result describes her performance, not her worth as a person",
          "Only popular students have value",
        ],
        2,
        "True worth comes from human dignity and character, not from a single exam score.",
      ),
      q(
        "During an exam, Kevin could easily copy from the student next to him without being caught, but he chooses not to. Which pillar is he showing?",
        ["Integrity", "Popularity", "Competition", "Empathy"],
        0,
        "Integrity means doing what is right even when no one would find out.",
      ),
      q(
        "Which is the best example of adding value at home?",
        [
          "Waiting to be told before helping",
          "Complaining about chores",
          "Spending all evening on your phone",
          "Helping a younger sibling with homework without being asked",
        ],
        3,
        "Adding value means making life better for others, especially through service no one asked for.",
      ),
      q(
        "Why does the module say character growth requires patience?",
        [
          "Because character cannot change",
          "Because it takes time, includes mistakes and grows through continued practice",
          "Because only adults can grow character",
          "Because habits are not important",
        ],
        1,
        "Character develops gradually. Mistakes are part of learning as long as you keep building.",
      ),
    ],
  },

  "PURP 103": {
    lessons: [
      lesson({
        inPractice: [
          "A student who wants to be a teacher because she loves helping others learn.",
          "A student who wants to be an engineer because he wants to bring electricity and water to rural areas.",
          "A student who dreams of a business that creates jobs for young people in her community.",
        ],
        practice: "Write three careers you find interesting. For each, write how it could help other people and what kind of difference it could make in your community.",
      }),
      lesson({
        inPractice: [
          "A student interested in medicine makes sure to take sciences seriously.",
          "A student interested in law practises debating and reads widely.",
          "A student asks a relative who works as an accountant about their job and what subjects helped them.",
        ],
        practice: "Choose one career you are curious about. Find out which subjects and skills it requires. Then write how this information might change the way you study or the subjects you choose.",
      }),
      lesson({
        inPractice: [
          "Interests: you enjoy working with computers. Abilities: you solve problems quickly.",
          "Values: you care about helping farmers. Community need: farmers in your area struggle to reach markets.",
          "Possible direction: developing technology that helps farmers sell their produce.",
        ],
        practice: "Draw a compass with four points labelled interests, abilities, values and community needs. Write at least two answers for each point, then write one or two careers that might fit all four.",
      }),
      lesson({
        inPractice: [
          "Reading for twenty minutes every day to improve your literacy.",
          "Practising maths problems regularly rather than only before exams.",
          "Learning a practical or digital skill during the holidays, such as typing, sewing or basic coding.",
        ],
        practice: "Write down one skill in each area (literacy, numeracy, digital and practical) that you want to improve. Choose one and practise it for at least fifteen minutes every day this week.",
      }),
      lesson({
        inPractice: [
          "A farmer who uses modern methods to grow more food and trains other farmers.",
          "An electrician who brings safe electricity to homes and schools.",
          "A tailor who runs a small business and trains young people in useful skills.",
        ],
        practice: "Choose a career you are interested in. Write how it serves society, who benefits from it and one way someone in that career could make an even bigger positive difference.",
      }),
    ],
    quiz: [
      q(
        "What is the relationship between purpose and career in this module?",
        [
          "A career is only for earning money",
          "Purpose and career have nothing to do with each other",
          "A career can be a vehicle for expressing purpose and serving others",
          "Only some careers can express purpose",
        ],
        2,
        "A career provides income, but it can also be a way to use your gifts to make a positive difference.",
      ),
      q(
        "Why should students start thinking about their careers while still at school?",
        [
          "So they can stop studying",
          "It helps them choose subjects, build better study habits and find mentors",
          "Because they must decide their whole future now",
          "Because career choices can never change",
        ],
        1,
        "Thinking early gives studies direction without requiring every decision to be final.",
      ),
      q(
        "What are the four points of the career compass?",
        [
          "Money, status, location and popularity",
          "Parents, teachers, friends and neighbours",
          "Grades, sports, music and art",
          "Interests, abilities, values and community needs",
        ],
        3,
        "A career that aligns all four points is more likely to bring satisfaction and impact.",
      ),
      q(
        "Why is work ethic important in preparing for a career?",
        [
          "Habits like punctuality, finishing tasks and working hard carry into future careers",
          "Work ethic is only needed after school",
          "Knowledge is more important than work ethic",
          "Work ethic only matters in sports",
        ],
        0,
        "A strong work ethic built at school opens doors and builds trust in any career.",
      ),
      q(
        "Which statement reflects the module's view of careers that serve society?",
        [
          "Only office jobs make a difference",
          "Every honest profession, done with excellence, can serve and transform communities",
          "Farming and trades are less valuable than other careers",
          "Only high-paying careers matter",
        ],
        1,
        "The value of a career comes from how it serves others and how well it is done.",
      ),
    ],
    exam: [
      q(
        "Peter wants to become a lawyer only because his friends say it pays well, though he dislikes reading and debating. Which tool from PURP 103 would help him most?",
        ["Choosing what is popular", "Asking only about salary", "The career compass", "Waiting until after school"],
        2,
        "The career compass helps Peter consider his interests, abilities, values and community needs, not just pay.",
      ),
      q(
        "Which action best shows a student preparing for a career through education and skills?",
        [
          "Learning a practical or digital skill during the holidays and reading every day",
          "Studying only the night before exams",
          "Avoiding difficult subjects",
          "Waiting until university to begin",
        ],
        0,
        "Building literacy, numeracy, digital and practical skills now lays a strong foundation.",
      ),
      q(
        "A student says, \"Farming is not a real career.\" How would the module respond?",
        [
          "Farming is less important than other careers",
          "Only office careers serve society",
          "Farming should be avoided by educated people",
          "Farming feeds the nation and, done with excellence, can transform communities",
        ],
        3,
        "Every honest profession has value because it serves real needs.",
      ),
      q(
        "Why might a student's career interests change over time, and is that a problem?",
        [
          "It means they have failed",
          "Interests often change as students learn more about themselves; thinking early still gives helpful direction",
          "Career interests should never change",
          "It means they should stop planning",
        ],
        1,
        "Thinking early is about direction, not a final decision. Changing interests are a normal part of growing.",
      ),
    ],
  },

  "PURP 104": {
    lessons: [
      lesson({
        inPractice: [
          "A student who believes she was made to lead begins practising leadership by serving in class.",
          "A student who believes his life has a purpose works hard because he wants to be ready for it.",
          "A family that believes their child has a bright future invests in the child's education and character.",
        ],
        practice: "Write what you believe about destiny and purpose. Then write one way this belief could motivate you to work harder or prepare better, starting this week.",
      }),
      lesson({
        inPractice: [
          "Choosing to attend all your classes and pay attention, even when it is boring.",
          "Choosing friends who encourage you rather than those who lead you into trouble.",
          "Choosing to practise your talent regularly rather than wasting it.",
        ],
        practice: "List five choices you made today. For each, write whether it moved you towards your purpose, away from it or neither. Write one choice you will make differently tomorrow.",
      }),
      lesson({
        inPractice: [
          "A student who reads every day becomes a strong communicator, which opens many future opportunities.",
          "A student who chooses friends involved in harmful activities may be drawn into trouble.",
          "A student who sleeps well and eats healthily has more energy to learn and grow.",
        ],
        practice: "Choose one habit you have now: in class, in friendships or in health. Draw a ripple diagram showing how this habit might affect you in one year, five years and ten years. Decide whether to keep it or change it.",
      }),
      lesson({
        inPractice: [
          "Instead of saying \"I'm bad at maths\", asking for help and practising more.",
          "Instead of blaming your circumstances, finding creative ways to study, such as borrowing books.",
          "Instead of waiting for opportunities, looking for them and preparing for them.",
        ],
        practice: "Write down three excuses you often use. For each, write what part is true and what part you can control. Choose one and take a specific action on it this week.",
      }),
      lesson({
        inPractice: [
          "Praying or reflecting about your future while also studying hard for exams.",
          "Setting goals for the year and reviewing them regularly.",
          "Asking a teacher or mentor for advice before making an important decision.",
        ],
        practice: "Write a short plan with two parts: what you are trusting and hoping for in your future, and three specific actions you will take this month to prepare. Share your plan with a parent, teacher or mentor.",
      }),
    ],
    quiz: [
      q(
        "How does this module explain destiny?",
        [
          "As an automatic outcome that requires no effort",
          "As something only lucky people have",
          "As potential design: a seed of possibility that must be developed",
          "As something that cannot be understood",
        ],
        2,
        "Destiny is potential design, not automatic outcome. It must be developed through action.",
      ),
      q(
        "Why do personal choices matter, even when someone believes their life has a purpose?",
        [
          "Because daily decisions can activate or delay purpose",
          "Because choices do not affect the future",
          "Because purpose happens automatically",
          "Because only adults make important choices",
        ],
        0,
        "Free will, effort and daily decisions can move a person towards their purpose or hold them back.",
      ),
      q(
        "What is the ripple effect of today's decisions?",
        [
          "Decisions only affect the present moment",
          "Only big decisions matter",
          "The future cannot be influenced",
          "Small decisions today can have large effects later",
        ],
        3,
        "Habits in class, friendships and health send ripples into your future opportunities.",
      ),
      q(
        "Which attitude does the module encourage students to reject?",
        [
          "Taking responsibility for your effort",
          "\"If it's meant to be, I don't need to try.\"",
          "Asking for help when you struggle",
          "Looking for opportunities",
        ],
        1,
        "This passive attitude prevents action and can steal a person's future.",
      ),
      q(
        "What does \"faith plus action\" mean?",
        [
          "Balancing confidence in a meaningful future with discipline, preparation and wise decisions",
          "Waiting for good things to happen",
          "Rejecting faith and relying only on effort",
          "Avoiding planning",
        ],
        0,
        "Faith gives hope and courage; action prepares the path.",
      ),
    ],
    exam: [
      q(
        "Samuel believes he is destined to become a doctor, so he does not study science seriously. What does PURP 104 teach about his attitude?",
        [
          "He is right, because destiny is automatic",
          "He should change his destiny",
          "Destiny is potential that must be developed through effort; his choices matter",
          "Studying is unrelated to purpose",
        ],
        2,
        "Believing in a purpose should motivate preparation, not replace it.",
      ),
      q(
        "Which choice is most likely to send a positive ripple into a student's future?",
        [
          "Staying up late every night on social media",
          "Building a daily habit of reading and revising",
          "Skipping breakfast regularly",
          "Choosing friends who discourage studying",
        ],
        1,
        "A daily reading and revision habit builds knowledge and skills that open future opportunities.",
      ),
      q(
        "A student says, \"My family is poor, so I can't succeed.\" Which response best reflects the module?",
        [
          "That is true, so there is no point trying",
          "Poverty has no effect on anyone",
          "Ignore the problem completely",
          "Acknowledge the real difficulty, but focus on what you can control, such as effort, attitude and creative solutions",
        ],
        3,
        "Excuses can contain real difficulties, but taking responsibility for what you can control leads forward.",
      ),
      q(
        "Which example best combines faith and action?",
        [
          "Trusting that your future is meaningful while setting goals, studying hard and seeking advice",
          "Waiting for good results without studying",
          "Studying while believing nothing matters",
          "Refusing to plan because the future is unknown",
        ],
        0,
        "Faith and action work together: hope for the future, combined with discipline and preparation.",
      ),
    ],
  },

  "PURP 105": {
    lessons: [
      lesson({
        inPractice: [
          "Valuing learning and therefore completing homework on time.",
          "Valuing family and therefore helping at home without complaining.",
          "Valuing kindness and therefore including a new student in your group.",
        ],
        practice: "Write three values that matter to you. For each one, write a specific action that would show it in your daily life. Do all three actions this week.",
      }),
      lesson({
        inPractice: [
          "Revising for thirty minutes every evening rather than cramming the night before exams.",
          "Arriving on time every day, which builds a reputation for reliability.",
          "Making your bed every morning to start the day with discipline.",
        ],
        practice: "Choose one good habit to start and one bad habit to reduce. Track both for fourteen days with a simple chart, and write what changes you notice.",
      }),
      lesson({
        inPractice: [
          "At home: helping with cooking or cleaning and caring for a younger brother or sister.",
          "At school: studying diligently, arriving on time and encouraging a struggling friend.",
          "In the community: picking up litter, greeting elders respectfully and setting a good example for children.",
        ],
        practice: "Write one purposeful action you will take in each arena this week: home, school and community. At the end of the week, write what you did and how people responded.",
      }),
      lesson({
        inPractice: [
          "Starting your homework on time even when you would rather watch television.",
          "Keeping a promise to help a friend even though you are tired.",
          "Going to sports practice or club activities regularly, not only when you feel like it.",
        ],
        practice: "Think of one commitment you often skip when you are not in the mood. Write why it matters, then decide on a simple rule to keep it (for example, \"I start homework at 5 pm, no matter what\"). Follow the rule for seven days.",
      }),
      lesson({
        inPractice: [
          "\"I will help with one household chore every day without being asked.\"",
          "\"I will arrive at school ten minutes early every day.\"",
          "\"I will encourage one classmate every week.\"",
        ],
        practice: "Write three practical purpose commitments: one for home, one for school and one for your community. Make each clear, realistic and measurable. Create a tracking chart and use it for the next month. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "What does it mean to put purpose into action?",
        [
          "Talking about your values often",
          "Translating your beliefs and values into habits others can see",
          "Waiting until adulthood to live purposefully",
          "Only behaving well when teachers are watching",
        ],
        1,
        "Purpose becomes real when values show up in daily actions.",
      ),
      q(
        "Why are daily habits powerful?",
        [
          "Because small actions repeated over time build character, excellence and trust",
          "Because habits never change",
          "Because one action is enough",
          "Because only big actions matter",
        ],
        0,
        "Repeated actions shape who you become, for good or bad.",
      ),
      q(
        "Which are the three arenas of purposeful living in this module?",
        [
          "Sports, music and art",
          "Morning, afternoon and evening",
          "Home, school and community",
          "Friends, family and phone",
        ],
        2,
        "Purpose should be lived consistently at home, at school and in the community.",
      ),
      q(
        "What is self-discipline?",
        [
          "Doing only what you feel like doing",
          "Being harsh with yourself",
          "Following your moods",
          "Keeping your commitments even when you do not feel motivated",
        ],
        3,
        "Discipline keeps you faithful to commitments when motivation changes.",
      ),
      q(
        "Which is the best example of a personal purpose commitment?",
        [
          "\"I will be better.\"",
          "\"I will read for twenty minutes every evening.\"",
          "\"I will try harder sometimes.\"",
          "\"I will be good.\"",
        ],
        1,
        "Good commitments are clear, realistic and measurable.",
      ),
    ],
    exam: [
      q(
        "Mary is polite at school but rude to her parents at home. What does PURP 105 suggest she needs?",
        [
          "Consistent character across the arenas of home, school and community",
          "More friends at school",
          "Better grades",
          "Less time at home",
        ],
        0,
        "A purposeful life looks the same in every arena, not only where others are watching.",
      ),
      q(
        "John studies only the night before exams and often struggles. What change would the module recommend?",
        [
          "Studying even later at night",
          "Giving up on difficult subjects",
          "Waiting until he feels motivated",
          "Building a consistent daily study habit",
        ],
        3,
        "Small daily study sessions usually build more learning than occasional cramming.",
      ),
      q(
        "Which statement best describes the relationship between motivation and discipline?",
        [
          "Discipline is unnecessary if you are motivated",
          "Motivation and discipline are the same",
          "Motivation gets you started; discipline keeps you going",
          "Only motivated people can be disciplined",
        ],
        2,
        "Moods change, so discipline is needed to stay faithful to commitments.",
      ),
      q(
        "A student misses two days of her tracked commitment. What does the module advise?",
        [
          "Give up, because the commitment has failed",
          "Simply start again; progress, not perfection, is the goal",
          "Make the commitment much harder",
          "Stop tracking so no one knows",
        ],
        1,
        "Missing a day is not failure. Restarting quickly keeps progress going.",
      ),
    ],
  },
};
