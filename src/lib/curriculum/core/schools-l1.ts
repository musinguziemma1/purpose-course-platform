import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose Program for Schools · Level 1: the core teaching of each lesson, one section per strand of its topic. */
export const SCHOOLS_CORE_1: Record<string, LessonCore[]> = {
  "PURP 101": [
    core({
      objectives: [
        "Explain in your own words what purpose means.",
        "Understand that every person has a unique contribution to make.",
        "See how purpose gives meaning to school life.",
      ],
      hook: "Every object in your classroom was made for a reason. A chair is for sitting, a pen is for writing, a blackboard is for teaching. If objects have a reason for existing, what about you?",
      sections: [
        {
          heading: "Why you exist",
          body: "Purpose is the reason you exist. It is bigger than one exam, one subject or one job you might do one day. Your purpose is about who you are becoming and how your life can make a positive difference to other people. You do not need to know your whole purpose today. Discovering it is a journey that starts now, while you are at school, and continues through your whole life.",
        },
        {
          heading: "Your unique contribution",
          body: "No one else has exactly your mix of gifts, interests, experiences and personality. That means there is a contribution only you can make. One student might be great at encouraging friends, another at solving maths problems, another at drawing, organising or caring for animals. Each of these can grow into a way of serving others. Your contribution matters, even if it looks different from your friends'.",
        },
        {
          heading: "Why purpose matters at school",
          body: "Purpose gives meaning to what you do every day. When you know why you are studying, building friendships and growing your character, school stops feeling like a list of tasks and becomes preparation for a life that counts. A student who understands that learning to read well will one day help them serve others studies with more energy than one who is only trying to avoid punishment.",
        },
      ],
      check: [
        "What is purpose, in your own words?",
        "Why can no one else make exactly the same contribution as you?",
        "How could knowing your purpose change the way you study?",
      ],
      insight: "You were made for a reason, and your contribution matters.",
    }),
    core({
      objectives: [
        "Recognise the signs of drifting.",
        "Explain what intentional living means for a student.",
        "Practise making one choice on purpose instead of following the crowd.",
      ],
      hook: "A small boat with no one steering does not stay still. It drifts wherever the wind and water push it. Students can drift too, and they often do not notice until they are far from where they wanted to be.",
      sections: [
        {
          heading: "Following crowds",
          body: "Drifting often looks like following the crowd: doing whatever your friends do, wearing what they wear, going where they go and laughing at what they laugh at. A student who spends every evening doing what his friends are doing, even with exams the next day, is drifting. Belonging to a group is good, but when the group makes all your decisions, you are no longer steering your own life.",
        },
        {
          heading: "Routines without thinking",
          body: "Drifting can also look like repeating routines without thinking: waking up, going to school, coming home, watching videos, sleeping and starting again, without ever asking what you are building. Routines are useful when you choose them. They become drifting when they happen to you instead of being chosen by you.",
        },
        {
          heading: "Peer pressure",
          body: "Peer pressure is when friends or classmates push you to do something, such as skip class, cheat, bully someone or try something harmful. It can be loud (\"Come on, everyone is doing it!\") or quiet (fear of being left out). Giving in to peer pressure is one of the fastest ways to drift. Saying \"No, thanks\" or walking away takes courage, but it keeps you in charge of your life. If pressure ever makes you feel unsafe, tell a trusted adult.",
        },
        {
          heading: "Choosing your direction",
          body: "Intentional living means choosing your direction on purpose. You think about what matters, make decisions based on your values and take responsibility for your actions. It does not mean being unfriendly or different just to stand out. It means being the one who decides what your life will be about, even when that means making a different choice from your friends.",
        },
      ],
      check: [
        "What are three ways a student can drift?",
        "Why does giving in to peer pressure lead to drifting?",
        "What is one choice you will make on purpose this week?",
      ],
      insight: "Don't drift where others push you; steer towards what matters.",
    }),
    core({
      objectives: [
        "Name the four clues to identity.",
        "Explore your own interests, strengths, values and aspirations.",
        "See how the clues together point towards purpose.",
      ],
      hook: "Detectives solve mysteries by collecting clues. You can discover who you are the same way, by noticing four important clues in your own life.",
      sections: [
        {
          heading: "Interests: what you enjoy",
          body: "Interests are the subjects and activities you enjoy and keep returning to. Maybe you love science experiments, football, music, stories, drawing or taking things apart to see how they work. Interests give you energy. Notice what you choose to do in your free time, and which lessons make the time pass quickly.",
        },
        {
          heading: "Natural strengths: what you do well",
          body: "Natural strengths are the things you do well, often without much effort. You might be good at explaining things to friends, organising games, running, remembering facts or making people feel welcome. Sometimes others notice your strengths before you do, so ask a parent, teacher or friend what they think you are good at.",
        },
        {
          heading: "Core values: what matters most",
          body: "Core values are the beliefs that matter most to you, such as honesty, fairness, kindness, hard work or faith. You can spot your values by noticing what makes you upset when it is broken. If cheating makes you angry, you probably value fairness. If seeing someone left out bothers you, you probably value kindness.",
        },
        {
          heading: "Aspirations: your hopes and dreams",
          body: "Aspirations are your hopes and dreams for the future: what you want to become, do or change. Each clue tells you something, but together they tell much more. A student who loves science, is good at caring for others, values kindness and dreams of working in a hospital has clues that point in a similar direction. That gives an early picture of her purpose.",
        },
      ],
      check: [
        "What are the four clues to identity?",
        "How can you discover your core values?",
        "Where do two of your clues point in the same direction?",
      ],
      insight: "When your clues point the same way, you begin to see the shape of your purpose.",
    }),
    core({
      objectives: [
        "Apply purpose to choices in class.",
        "Apply purpose to friendships.",
        "Apply purpose to your personal conduct.",
      ],
      hook: "Purpose is not only about big decisions in the future. It shows up today, in the classroom, at break time and on the way home.",
      sections: [
        {
          heading: "In class",
          body: "In class, purpose shows in how seriously you take learning, how you treat teachers and whether you do your own work honestly. Paying attention, asking questions when you do not understand and completing homework are purposeful choices. Choosing to study for a test and helping a friend understand a difficult topic is a great example of purpose in action.",
        },
        {
          heading: "In friendships",
          body: "In friendships, purpose shows in who you choose to spend time with and how you treat others. Friends who encourage you to grow help your purpose; friends who pull you into trouble hold it back. Purpose also shows in how you treat classmates who are not your friends, including those who are new, shy or left out.",
        },
        {
          heading: "In personal conduct",
          body: "Personal conduct is how you behave: your words, habits and the way you handle difficulties. Purposeful students tell the truth, control their temper, keep their promises and take responsibility when they make mistakes. They try to behave the same way whether a teacher is watching or not.",
        },
        {
          heading: "Small choices add up",
          body: "Small daily choices add up. A student who chooses honesty, effort and kindness every day is building the character a meaningful life needs. Purpose is not just one big decision you make once; it is a series of small decisions you make every day, in every place.",
        },
      ],
      check: [
        "How does purpose show up in class?",
        "How can friendships help or hold back your purpose?",
        "Which small choice tomorrow will show your purpose?",
      ],
      insight: "Purpose is lived in small choices every day.",
    }),
    core({
      objectives: [
        "Ask and reflect on the question \"Who am I?\"",
        "Ask and reflect on the question \"What difference can I make?\"",
        "Understand why your answers may change as you grow.",
      ],
      hook: "Some questions can be answered in one word. Others are worth asking again and again for your whole life. Two of these can shape your future more than almost anything else.",
      sections: [
        {
          heading: "\"Who am I?\"",
          body: "The question \"Who am I?\" helps you understand your identity: your strengths, values, interests and story. It is not answered by your name, class or what you own. It is answered by what you care about, how you treat people and what you are good at. Taking time to think about this helps you make choices that fit who you really are, instead of copying others.",
        },
        {
          heading: "\"What difference can I make?\"",
          body: "The question \"What difference can I make?\" helps you look beyond yourself to the needs of others and the contribution your life could bring. You do not have to wait until you are grown up. You can make a difference now by helping a classmate, caring for the environment, encouraging a younger child or serving at home. Small differences today prepare you for bigger ones later.",
        },
        {
          heading: "Answers that grow with you",
          body: "Your answers to these questions may change as you learn more about yourself, and that is normal. What matters is that you keep asking, reflecting and acting on what you discover. Students who ask good questions about their lives tend to make wiser decisions about their future, because they are thinking for themselves.",
        },
      ],
      check: [
        "Which two questions can shape your future?",
        "What difference could you make this week, at home or at school?",
        "Why is it normal for your answers to change?",
      ],
      insight: "Keep asking \"Who am I?\" and \"What difference can I make?\"",
    }),
  ],
  "PURP 102": [
    core({
      objectives: [
        "Recognise false measures of worth.",
        "Explain where true worth comes from.",
        "Respond to a disappointing result without losing your sense of worth.",
      ],
      hook: "After results are announced, some students walk out feeling like champions and others feel worthless. But did anyone's true value change between morning and afternoon?",
      sections: [
        {
          heading: "Exam scores",
          body: "Exam scores matter: they show what you have learned and can open doors. But a score describes your performance on one test, on one day. It does not describe your worth as a person. A student who fails a test still has dignity, gifts and a future. The right response to a poor result is to learn and improve, not to believe you are worthless.",
        },
        {
          heading: "Clothes and phones",
          body: "Clothes, shoes, phones and other possessions can make some students feel important and others feel ashamed. These things can change quickly; a new phone becomes old in a year. Your family's money does not decide your value. A person with an old phone and a kind heart is worth far more than a person with an expensive phone who treats others badly.",
        },
        {
          heading: "Popularity",
          body: "Popularity, at school or on social media, can feel like proof that you matter. But popularity is fickle: people who cheer for you today may ignore you tomorrow. Counting likes and followers can make you anxious and lead you to act in ways that are not really you. Popularity on social media is a false measure of worth.",
        },
        {
          heading: "Where true worth comes from",
          body: "True worth comes from being human and from your character: who you are and how you treat others. Every person has dignity, whatever their grades or background. Your value grows as you become honest, kind, responsible and helpful. These qualities cannot be bought, and they cannot be taken away by a bad result.",
        },
      ],
      check: [
        "Name three false measures of worth.",
        "What would you say to a friend who feels worthless after failing a test?",
        "What qualities make a person truly valuable?",
      ],
      insight: "One result describes your performance, not your worth.",
    }),
    core({
      objectives: [
        "Name the five pillars of a person of value.",
        "Give an example of each pillar in school life.",
        "Explain why the pillars need each other.",
      ],
      hook: "A house stands on strong pillars. Remove one, and the roof begins to sag. People of value also stand on pillars, and each one matters.",
      sections: [
        {
          heading: "Honesty",
          body: "Honesty means telling the truth even when it is hard: admitting you broke something, owning up to a late assignment or giving back extra change at the shop. Honest students are trusted, and trust is precious. Lies may get you out of trouble for a moment, but they damage trust for much longer.",
        },
        {
          heading: "Integrity",
          body: "Integrity means doing the right thing even when no one is watching. A student who could easily copy during an exam without being caught, but chooses not to, is showing integrity. So is a student who does a fair share of group work when the teacher is not checking. Integrity is about being the same person in private as in public.",
        },
        {
          heading: "Respect for self and others",
          body: "Respect means treating yourself and everyone around you with dignity. Respect for others shows in how you speak to teachers, classmates, cleaners and younger children. Respect for yourself shows in looking after your body, refusing to let others mistreat you and making choices that protect your future.",
        },
        {
          heading: "Empathy",
          body: "Empathy means understanding and caring about how others feel. It is noticing the classmate who is sad, imagining how it feels to be new or left out, and responding with kindness, perhaps by asking \"Are you okay?\" or inviting them to join your group. Empathy makes you a better friend, leader and helper.",
        },
        {
          heading: "Responsibility",
          body: "Responsibility means owning your actions and doing what you are supposed to do: completing homework, doing chores and keeping promises. The pillars support each other. A student who is honest but not respectful may hurt people with the truth. A student who is kind but not responsible may let people down. Building all five makes you someone others can trust.",
        },
      ],
      check: [
        "What are the five pillars of a person of value?",
        "What is the difference between honesty and integrity?",
        "Which pillar do you most want to strengthen this term?",
      ],
      insight: "People of value stand on honesty, integrity, respect, empathy and responsibility.",
    }),
    core({
      objectives: [
        "Explain how speech, kindness, teamwork and reliability build a reputation.",
        "Recognise behaviours that damage a reputation.",
        "Plan one way to strengthen your reputation at school.",
      ],
      hook: "Your reputation is what people say about you when you are not in the room. You cannot control everything they say, but you build it every day by how you behave.",
      sections: [
        {
          heading: "Speech",
          body: "How you speak to classmates and teachers shows who you are. Kind, respectful and encouraging words build trust. Gossip, insults and rude replies damage it quickly. A useful rule is: if you would not say it to the person's face, do not say it behind their back.",
        },
        {
          heading: "Kindness",
          body: "Kindness shows in how you treat people who cannot do anything for you: the student sitting alone, the new learner, the one others tease. Standing up for someone who is being bullied, or simply sitting with them, takes courage. Kind students make school safer and better for everyone.",
        },
        {
          heading: "Teamwork",
          body: "Group work shows your attitude clearly. Do you do your share, listen to others' ideas and help the group succeed? Or do you leave others to do the work and take the credit? Good team members are chosen again and again for projects, clubs and leadership roles.",
        },
        {
          heading: "Reliability",
          body: "Reliability means keeping your word: arriving on time, finishing tasks and following through on promises. A good reputation takes time to build but can be damaged quickly. Students with a trustworthy reputation are given more responsibility and opportunities. Teachers trust them with tasks, and friends rely on them.",
        },
      ],
      check: [
        "What four things build a trustworthy reputation at school?",
        "Why does gossip damage your own reputation?",
        "What will you do this week to show you are reliable?",
      ],
      insight: "Kindness and reliability build a reputation that opens doors.",
    }),
    core({
      objectives: [
        "Identify ways to add value to peers.",
        "Identify ways to add value to teachers and family.",
        "Plan a week of small acts of service.",
      ],
      hook: "You do not need to be older, richer or famous to make a difference. A kind word, a helping hand or a job done without being asked can change someone's day. You can add value today, right where you are.",
      sections: [
        {
          heading: "Adding value to peers",
          body: "At school, adding value might mean helping a classmate understand a topic, encouraging someone who is discouraged, including someone who is left out or sharing notes with a friend who was sick. These small acts make school a better place and build friendships based on trust.",
        },
        {
          heading: "Adding value to teachers",
          body: "You can add value to teachers by arriving prepared, listening, helping keep the classroom clean and tidy, and offering to help with tasks. Teachers work hard for many students. A student who makes their job easier, rather than harder, is adding real value to the whole class.",
        },
        {
          heading: "Adding value to family",
          body: "At home, adding value might mean helping with chores without being asked, caring for younger siblings, helping a brother or sister with homework or being respectful to parents and grandparents. Families work better when everyone contributes, not just the adults.",
        },
        {
          heading: "Why small acts matter",
          body: "Small acts of service matter. They build your character, strengthen relationships and show that you are a person of value. You can also add value in your community, by helping elderly neighbours or joining clean-up activities. When students add value where they are, whole classrooms and families become better places.",
        },
      ],
      check: [
        "What is one way to add value to a classmate?",
        "What is the best way to add value at home without being asked?",
        "Which small act of service will you do each day this week?",
      ],
      insight: "Small acts of service, right where you are, make you a person of value.",
    }),
    core({
      objectives: [
        "Explain how values become character through habits.",
        "Choose a character quality to develop.",
        "Respond wisely when you make mistakes in your growth.",
      ],
      hook: "Knowing that honesty is good does not make you honest, just as knowing about football does not make you a good player. Character, like skill, grows through practice.",
      sections: [
        {
          heading: "From values to habits",
          body: "Intentional character growth means choosing the qualities you want to develop and practising them every day. You become honest by telling the truth again and again, especially when it is difficult. You become patient by waiting calmly many times. Habits turn values into character.",
        },
        {
          heading: "Choosing what to grow",
          body: "Choose one quality at a time, such as punctuality, kindness, honesty or self-control. Decide on a small, clear action: \"I will arrive at school before the bell every day\" or \"I will say something encouraging to one person each day.\" Track it on a chart or in your journal so that you can see your progress.",
        },
        {
          heading: "Patience with yourself",
          body: "Character growth takes time and patience. You will sometimes fail, and that is part of learning. What matters is that you keep trying, learn from your mistakes and keep building. The student you are becoming is shaped by the habits you practise today.",
        },
      ],
      check: [
        "How do values become character?",
        "Which quality will you practise this week, and what is your daily action?",
        "What should you do when you fail to keep a good habit?",
      ],
      insight: "Character is built one small habit at a time.",
    }),
  ],
  "PURP 103": [
    core({
      objectives: [
        "Explain how a career can express purpose.",
        "Understand why money matters but is not everything.",
        "Give examples of careers that serve society.",
      ],
      hook: "When adults ask, \"What do you want to be when you grow up?\", most students answer with a job title. A better question might be: \"How do you want to serve people through your work?\"",
      sections: [
        {
          heading: "What a career is",
          body: "A career is the work you do over a long period of your life. It might be one job or several connected jobs, such as a nurse who later trains other nurses. Your career will take up many of your adult hours, so choosing it wisely matters. A career can be much more than a way to earn money.",
        },
        {
          heading: "A vehicle for purpose",
          body: "A career can be a vehicle for expressing your purpose: a way to use your gifts to serve others and make a positive difference. A doctor heals, a farmer feeds a nation, an engineer builds safe roads and a teacher shapes young minds. Each of these careers carries purpose because it serves people.",
        },
        {
          heading: "Money and meaning",
          body: "Earning money is important, because it helps you support yourself and your family. There is nothing wrong with wanting a good income. But when a career is chosen only for money, it can feel empty. When it is connected to purpose, it brings meaning as well as income, and that makes hard days easier to face.",
        },
      ],
      check: [
        "What is a career?",
        "How can a career be a vehicle for purpose?",
        "Whom would you like to serve through your future work?",
      ],
      insight: "A good career brings both income and meaning.",
    }),
    core({
      objectives: [
        "Explain how career thinking helps with subject choices.",
        "Explain how it improves study habits.",
        "Plan to find a mentor in a field that interests you.",
      ],
      hook: "Some students choose their subjects in a rush, based on friends or which teacher they like. Later they discover that the career they want required different subjects.",
      sections: [
        {
          heading: "Subject selection",
          body: "Some careers need particular subjects. Medicine needs sciences; engineering needs mathematics and physics; law needs strong languages and reading. Thinking about careers early helps you choose subjects wisely, so that doors stay open rather than closing before you are ready.",
        },
        {
          heading: "Study habits",
          body: "When you can see where your learning is leading, study has more meaning. A student who wants to become a nurse knows why biology matters, and one who dreams of building bridges knows why mathematics matters. Career clarity motivates better study habits, because effort feels connected to a future you care about.",
        },
        {
          heading: "Mentorship",
          body: "Thinking early helps you look for mentors: adults already working in fields that interest you. A mentor can tell you what the work is really like, which subjects matter and how they got there. You could interview a relative, a neighbour or a family friend about their job.",
        },
        {
          heading: "Direction without pressure",
          body: "Thinking early does not mean you must decide everything now. Your interests may change as you learn more about yourself, and that is normal. But having some direction helps you make better choices and prepare for opportunities instead of being surprised by them.",
        },
      ],
      check: [
        "Why is it helpful to think about careers while still at school?",
        "How can career clarity improve your study habits?",
        "Whom could you interview about their career?",
      ],
      insight: "Early direction keeps doors open.",
    }),
    core({
      objectives: [
        "Name the four points of the career compass.",
        "Use the compass to evaluate a career idea.",
        "Avoid choosing a career only for popularity or money.",
      ],
      hook: "A compass helps a traveller find the right direction. A career compass helps you find work that fits who you are and how you want to serve.",
      sections: [
        {
          heading: "Interests: what you enjoy",
          body: "The first point is interests: the subjects and activities you enjoy. Someone who loves animals might consider veterinary work or farming; someone who enjoys stories might consider teaching, journalism or writing. Work connected to your interests keeps you motivated for years. Interests often change as you learn more about yourself, and that is normal; thinking about careers early still gives you helpful direction.",
        },
        {
          heading: "Abilities: what you do well",
          body: "The second point is abilities: what you do well. You might enjoy music but have stronger abilities in numbers, or enjoy sport and be gifted at organising teams. Your school reports and teachers' comments can help you see your abilities. Careers that use them help you succeed and grow in confidence.",
        },
        {
          heading: "Values: what you believe is important",
          body: "The third point is values: what you believe is important, such as helping others, honesty, fairness or creativity. A career that matches your values feels right, while one that goes against them causes stress. Someone who values helping people may feel unhappy in a job that only focuses on profit.",
        },
        {
          heading: "Community needs: the problems around you",
          body: "The fourth point is community needs: the problems and opportunities around you that your work could address, such as health, food, clean water or technology. Choosing a career only because it is popular, because friends chose it or because it seems to pay well can lead to disappointment. The best choices fit all four points.",
        },
      ],
      check: [
        "What are the four points of the career compass?",
        "Why is choosing a career only because friends chose it risky?",
        "Which career idea fits at least three points of your compass?",
      ],
      insight: "The best career choices fit who you are and how you want to serve.",
    }),
    core({
      objectives: [
        "Describe the basic skills every career needs.",
        "Explain why work ethic matters as much as knowledge.",
        "Plan to build one new skill during the holidays.",
      ],
      hook: "A builder prepares strong foundations before putting up walls. Your education and skills now are the foundation for your future career.",
      sections: [
        {
          heading: "Literacy and numeracy",
          body: "Literacy (reading and writing well) and numeracy (working confidently with numbers) are needed in almost every career. A farmer needs to read about seeds and calculate profits; a mechanic needs to read manuals and measure accurately. Reading every day and practising maths builds a foundation for any future.",
        },
        {
          heading: "Digital skills",
          body: "Digital skills help you work in a world shaped by technology: typing, using spreadsheets, searching for reliable information, staying safe online and using phones and computers for learning rather than only entertainment. These skills are useful in offices, farms, shops and hospitals alike.",
        },
        {
          heading: "Practical skills",
          body: "Practical skills, such as fixing things, cooking, farming, sewing or building, are valuable in many careers and in everyday life. They also build confidence and independence. The school holidays are a good time to learn a practical skill from a parent, relative or neighbour.",
        },
        {
          heading: "Work ethic",
          body: "Work ethic is just as important as knowledge. It means being punctual, finishing tasks, working hard and doing your best even when it is difficult. Students who develop a strong work ethic at school carry it into their careers, where it opens doors and builds trust.",
        },
      ],
      check: [
        "Why are literacy and numeracy needed in almost every career?",
        "What does a strong work ethic look like at school?",
        "Which skill will you learn during the next holiday?",
      ],
      insight: "Skills and work ethic built now become the foundation of your career.",
    }),
    core({
      objectives: [
        "Explain how different professions serve society.",
        "Challenge the idea that only some careers are respectable.",
        "Map the careers that serve your own community.",
      ],
      hook: "Imagine a town with doctors but no farmers, or teachers but no builders. It would not work. Every honest profession plays a part in keeping communities healthy and strong.",
      sections: [
        {
          heading: "Farming and trades",
          body: "Farmers feed the nation; without them, no one else could work. Builders, electricians, plumbers, mechanics and tailors create and maintain the homes, schools, roads and machines we depend on. These careers require real skill and can be deeply purposeful. A student who says \"Farming is not a real career\" has forgotten where every meal comes from.",
        },
        {
          heading: "Medicine and teaching",
          body: "Health workers care for the sick, deliver babies and protect communities from disease. Teachers shape minds and prepare every other profession; every doctor, farmer and engineer once sat in a classroom. These careers involve serving people at important moments in their lives and carry great responsibility.",
        },
        {
          heading: "Business",
          body: "Business people create jobs and provide goods and services, from small market stalls and shops to large companies. Honest business helps families earn income and communities grow. A shop owner who charges fair prices, treats customers kindly and pays workers on time is serving society too.",
        },
        {
          heading: "Every honest profession counts",
          body: "Some students feel pressure to choose only certain \"respectable\" careers. Yet the value of a career comes from how it serves others and how well it is done. A purposeful mechanic or farmer can make as great a difference as anyone in an office, if they work with excellence and integrity.",
        },
      ],
      check: [
        "How do farmers and tradespeople serve society?",
        "What makes a career valuable, according to this lesson?",
        "Which careers keep your community running?",
      ],
      insight: "Every honest profession, done with excellence, can transform communities.",
    }),
  ],
  "PURP 104": [
    core({
      objectives: [
        "Explain what predestination means.",
        "Understand destiny as potential design rather than automatic outcome.",
        "See how belief in purpose should encourage action.",
      ],
      hook: "A seed holds the possibility of a great tree. But if it is never planted or watered, it stays a seed forever. Many people think of destiny like this.",
      sections: [
        {
          heading: "What predestination means",
          body: "Predestination is the belief that a person's life has a design or plan made in advance, often understood as coming from God. Many families and faith traditions believe this. It can give you confidence and hope, because it tells you that you matter and that your life is not random.",
        },
        {
          heading: "Destiny as potential design",
          body: "This module explores destiny as potential design rather than automatic outcome. Your life may have a meaningful plan, but that plan is like a seed that must be planted, watered and cared for. The design gives possibility; your choices help it grow. Destiny is not something that happens to you while you sit still.",
        },
        {
          heading: "Belief that leads to action",
          body: "Believing your life has a purpose should encourage you to act, prepare and grow, not to sit back and wait. A student who believes she is meant to help people should study, practise kindness and develop her gifts. Belief in a good future is a reason to work hard, not a reason to relax.",
        },
      ],
      check: [
        "What does predestination mean?",
        "Why is destiny described as a seed?",
        "How should believing in your purpose affect how you act?",
      ],
      insight: "Destiny is a seed that grows through your choices.",
    }),
    core({
      objectives: [
        "Explain free will, effort and daily decisions.",
        "Describe how choices activate or delay purpose.",
        "Check one decision against your purpose.",
      ],
      hook: "A student believes he is destined to become a doctor, so he does not take science seriously. Will his destiny carry him there anyway?",
      sections: [
        {
          heading: "Free will",
          body: "Free will means you have the ability to choose. Even if you believe your life has a purpose, you still decide what to do each day: whether to study or not, whom to befriend, how to spend your time. You are not a passenger in your own life; you are responsible for the steps you take.",
        },
        {
          heading: "Effort",
          body: "Effort means working hard to develop your gifts. Talent without effort stays small. A student who wants to become a doctor must study science seriously; believing in the dream is not enough. Destiny is potential that must be developed through effort.",
        },
        {
          heading: "Daily decisions",
          body: "Daily decisions about studying, friendships and habits can either activate your purpose, helping it grow, or delay it, holding you back. Think of purpose as a road and your choices as steps along it. Good choices move you forward; poor choices may take you off course or slow you down.",
        },
      ],
      check: [
        "What is free will?",
        "How can daily decisions activate or delay purpose?",
        "Which decision this week will move you forward on your road?",
      ],
      insight: "You are not a passenger in your life; your choices move you forward.",
    }),
    core({
      objectives: [
        "Explain the ripple effect of decisions.",
        "Connect class, friendship and health habits to future opportunities.",
        "Choose one habit that will send a positive ripple into your future.",
      ],
      hook: "Drop a small stone into a pond and watch the ripples spread wider and wider. Small decisions you make today can spread into your future in the same way, and small decisions today can have large effects later.",
      sections: [
        {
          heading: "Habits in class",
          body: "Listening, completing homework, asking questions and revising regularly affect your results and future opportunities. A daily habit of reading and revising sends a positive ripple into your future, opening doors to further education and careers. Skipping work sends ripples too, but in the wrong direction.",
        },
        {
          heading: "Friendships",
          body: "Friends influence your values, behaviour and choices more than you might realise. Friends who encourage learning and kindness help you grow. Friends who pull you into skipping school, bullying or risky behaviour can send ripples of harm through your future. Choosing friends wisely is one of the most important decisions you make.",
        },
        {
          heading: "Health habits",
          body: "Sleep, food, exercise and avoiding harmful substances such as alcohol and drugs affect your energy, concentration and wellbeing for years to come. A student who sleeps well and eats breakfast learns better. Habits formed now, healthy or unhealthy, often continue into adult life.",
        },
        {
          heading: "Looking ahead",
          body: "Many adults look back and see how decisions they made as students shaped their lives. Some wish they had studied harder, chosen better friends or looked after their health. Understanding the ripple effect helps you make wiser decisions now, so that your future self will thank you.",
        },
      ],
      check: [
        "What is the ripple effect?",
        "How can friendships send ripples into your future?",
        "Which habit will you start that your future self will thank you for?",
      ],
      insight: "Small decisions today send ripples into your future.",
    }),
    core({
      objectives: [
        "Recognise passive attitudes and common excuses.",
        "Focus on what you can control.",
        "Turn one excuse into an action.",
      ],
      hook: "\"If it's meant to be, I don't need to try.\" It sounds relaxed and confident. But it is one of the most dangerous attitudes a student can have.",
      sections: [
        {
          heading: "Passivity",
          body: "Passivity means waiting for things to happen without taking action. It might sound like \"If I'm meant to pass, I'll pass\" or \"Someone will sort it out.\" Passive students often miss opportunities because they wait instead of preparing. Good things rarely happen to people who do nothing.",
        },
        {
          heading: "Excuses",
          body: "Excuses are the reasons we give for not acting: \"I'm not smart enough\", \"My family is poor\", \"The teacher doesn't like me.\" Some excuses contain real difficulties, and it is right to admit them. But they become harmful when they stop us from trying. An excuse ends the conversation; a solution starts it.",
        },
        {
          heading: "Focusing on what you can control",
          body: "Rejecting passivity means taking responsibility for what you can control. You cannot control everything, but you can control your effort, your attitude and your choices. A student from a poor family can still borrow books, form a study group or ask a teacher for help. Students who reject excuses often achieve far more than they expected.",
        },
      ],
      check: [
        "What is wrong with the attitude \"If it's meant to be, I don't need to try\"?",
        "When does a real difficulty become an excuse?",
        "Which excuse will you turn into an action this week?",
      ],
      insight: "Admit the difficulty, then act on what you can control.",
    }),
    core({
      objectives: [
        "Explain what faith plus action means.",
        "Balance confidence in the future with preparation.",
        "Make a plan that combines trust and effort.",
      ],
      hook: "A bird needs two wings to fly. With only one, it goes round in circles. Faith and action are like two wings for your future.",
      sections: [
        {
          heading: "Faith: confidence in a meaningful future",
          body: "Faith gives you hope and courage. It is the confidence that your life has meaning and that your efforts are worthwhile, even when things are hard. Faith helps you keep going after a disappointing result, believe that you can improve and stay calm when the future feels uncertain.",
        },
        {
          heading: "Action: discipline and preparation",
          body: "Action is what you do to prepare and grow: studying, practising, setting goals, asking for advice and building good habits. Faith without action can become waiting without working. A student who trusts her future but never studies is flying with one wing.",
        },
        {
          heading: "Wise decision-making",
          body: "When you combine faith and action, you work hard while trusting that your efforts have meaning. You plan for your future while staying open to new directions. You make wise decisions, seek advice from trusted adults and leave room for the outcomes you cannot control. Action without faith can become worry and fear; together, they help you fly.",
        },
      ],
      check: [
        "What happens when faith has no action?",
        "What happens when action has no faith?",
        "What is one way you will combine faith and action this term?",
      ],
      insight: "Faith and action are two wings: you need both to fly.",
    }),
  ],
  "PURP 105": [
    core({
      objectives: [
        "Explain how beliefs and values become visible habits.",
        "Give examples of values shown in daily actions.",
        "Match one of your actions more closely to your values.",
      ],
      hook: "People cannot see your values directly. They can only see what you do. Purpose in action is about making your values visible.",
      sections: [
        {
          heading: "Beliefs and values",
          body: "Beliefs and values are what you think is right and important: respect, hard work, kindness, honesty, faith. They live inside you. They matter, but on their own they are invisible. Saying \"I value kindness\" is easy; showing it every day is what counts.",
        },
        {
          heading: "Observable daily habits",
          body: "Purpose in action means translating your values into habits that others can see. If you value respect, it shows in how you speak to people. If you value hard work, it shows in how you approach your studies. If you value kindness, it shows in how you treat those who are left out. Your habits are your values made visible.",
        },
        {
          heading: "Matching what you do with what you believe",
          body: "Living purposefully is not about perfect behaviour or big speeches. It is about matching what you do with what you believe, day after day. When your actions line up with your values, people trust you, and you grow in confidence and character. When they do not, it is a sign that a new habit is needed.",
        },
      ],
      check: [
        "Why are values invisible until they become actions?",
        "What habit shows that someone values respect?",
        "Which of your values is not yet visible in your daily habits?",
      ],
      insight: "Your habits are your values made visible.",
    }),
    core({
      objectives: [
        "Explain how small repeated actions build character.",
        "Explain how consistency builds excellence and trust.",
        "Replace one bad habit with a good one.",
      ],
      hook: "A student who studies a little every day usually learns more than one who studies all night before exams. The secret is not talent but consistency.",
      sections: [
        {
          heading: "Habits build character",
          body: "Daily habits are actions you repeat so often that they become automatic. Values become character when you practise them repeatedly as daily habits. Good habits, such as being punctual, kind and honest, build character over time. Bad habits, such as procrastinating, gossiping or wasting time, slowly damage your progress. What you repeat, you become.",
        },
        {
          heading: "Consistency builds excellence",
          body: "Consistency is doing the right things regularly, not just when you feel like it. Musicians, athletes and top students become excellent through daily practice. A student who studies only the night before exams often struggles, while one who builds a daily study habit learns more deeply and remembers longer.",
        },
        {
          heading: "Consistency builds trust",
          body: "People rely on those who behave the same way every day. A friend who is kind only sometimes is hard to trust; one who is kind every day becomes someone others depend on. A prefect who keeps rules every day, not only when teachers are near, earns real respect. Consistency in small things shows that you can be trusted with bigger things.",
        },
      ],
      check: [
        "How do small repeated actions build character?",
        "Why does daily study work better than last-minute study?",
        "Which bad habit will you replace, and with what?",
      ],
      insight: "What you repeat, you become.",
    }),
    core({
      objectives: [
        "Describe purposeful living at home.",
        "Describe purposeful living at school and in the community.",
        "Aim for consistent character across all three arenas.",
      ],
      hook: "Some students are polite at school but rude at home, or helpful at home but careless in the community. Purpose asks you to be the same person of value wherever you go.",
      sections: [
        {
          heading: "At home",
          body: "At home, purpose looks like respect for parents and family members, sharing chores without complaining and caring for younger siblings. It means listening when parents speak, helping without being asked and being patient with brothers and sisters. Home is where character is tested most often.",
        },
        {
          heading: "At school",
          body: "At school, purpose looks like diligent study, punctuality and encouraging your classmates. It means doing your best work, arriving on time, following rules, looking after school property and helping others succeed rather than putting them down. It also means treating every teacher and worker at school with respect.",
        },
        {
          heading: "In the community",
          body: "In the community, purpose looks like caring for the environment, being kind to elders and being a positive role model for younger children. Picking up litter, greeting elders respectfully and setting a good example on the way home are all ways of living purposefully in public.",
        },
        {
          heading: "One person everywhere",
          body: "Living purposefully in all three arenas builds consistent character. A student who is polite at school but rude to her parents at home is not yet fully living her purpose. Character is not a uniform you put on for one place and take off in another. The goal is to be the same person of value wherever you go.",
        },
      ],
      check: [
        "What are the three arenas of purposeful living?",
        "What does purpose look like at home?",
        "In which arena is your character least consistent?",
      ],
      insight: "Be the same person of value at home, at school and in the community.",
    }),
    core({
      objectives: [
        "Explain the difference between moods and commitments.",
        "Describe self-discipline as a muscle that grows.",
        "Use a simple trick to start when you don't feel like it.",
      ],
      hook: "Some days you wake up full of energy. Other days you would rather stay in bed. If you only do the right thing on good days, you will only do it half the time.",
      sections: [
        {
          heading: "Moods change",
          body: "Moods change from day to day and even hour to hour. Tiredness, weather, problems at home or with friends can all affect how you feel. That is normal. The problem is letting moods decide whether you keep your commitments. If you only study when you feel motivated, you will be inconsistent.",
        },
        {
          heading: "Self-discipline is a muscle",
          body: "Self-discipline is the ability to keep your commitments even when you do not feel like it. It is like a muscle: the more you use it, the stronger it becomes. Each time you study when you would rather not, or finish a chore you wanted to skip, your discipline grows.",
        },
        {
          heading: "Remembering why",
          body: "Discipline is not about being harsh with yourself. It is about remembering why your commitments matter and acting on them anyway. Motivation gets you started; discipline keeps you going. Starting with just five minutes often helps, because once you begin, it is easier to continue.",
        },
      ],
      check: [
        "Why is it risky to let moods decide your actions?",
        "How does self-discipline grow like a muscle?",
        "What will you do the next time you don't feel like studying?",
      ],
      insight: "Motivation gets you started; discipline keeps you going.",
    }),
    core({
      objectives: [
        "Write clear, realistic and measurable commitments.",
        "Track your commitments.",
        "Restart well after missing a day.",
      ],
      hook: "\"I will read more\" is a wish. \"I will read for twenty minutes every evening\" is a commitment you can actually keep and check.",
      sections: [
        {
          heading: "Writing good commitments",
          body: "Personal purpose commitments are specific, actionable habits you decide to practise. Good commitments are clear (you know exactly what to do), realistic (you can actually do them) and measurable (you can tell whether you did them). \"I will help with dishes every evening after supper\" is clear, realistic and measurable.",
        },
        {
          heading: "Tracking your progress",
          body: "Tracking your commitments helps you see your progress and stay accountable. A simple chart on your wall, a page in your journal or a partner who checks in with you can make a big difference. Seeing a row of ticks grow is encouraging and helps you keep going.",
        },
        {
          heading: "Starting again",
          body: "Everyone misses a day sometimes, because of illness, visitors or simply forgetting. When you miss one, or even two, do not give up. Simply start again the next day. Progress, not perfection, is the goal. A habit kept most days is far better than a perfect habit abandoned after one mistake.",
        },
      ],
      check: [
        "What three qualities make a good commitment?",
        "How can tracking help you keep a commitment?",
        "What should you do if you miss two days in a row?",
      ],
      insight: "Progress, not perfection, is the goal.",
    }),
  ],
};
