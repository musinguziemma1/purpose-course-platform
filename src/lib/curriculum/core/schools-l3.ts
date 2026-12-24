import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose Program for Schools · Level 3: the core teaching of each lesson, one section per strand of its topic. */
export const SCHOOLS_CORE_3: Record<string, LessonCore[]> = {
  "PURP 301": [
    core({
      objectives: [
        "Define purposeful leadership as positive influence and responsibility.",
        "Explain why rank, noise and popularity are not leadership.",
        "Recognise leadership without a title.",
      ],
      hook: "Picture the loudest student in class, the most popular one and the one with the prefect badge. Now picture the student others actually turn to when something goes wrong. Are they the same person? Often they are not.",
      sections: [
        {
          heading: "Leadership is positive influence",
          body: "Purposeful leadership means helping others move in a good direction. A leader encourages, organises and sets an example that makes others better. A student with no formal title who organises classmates to help a friend who missed school through illness is showing real leadership. You can lead without a title, and you can have a title without truly leading.",
        },
        {
          heading: "Leadership is responsibility",
          body: "Leaders take responsibility for the outcome. When a group project goes badly, a true leader asks \"What could I have done better?\" instead of blaming others. Responsibility also means caring for the people you lead: making sure everyone is included, heard and treated fairly. Leadership is a duty to serve, not a privilege to enjoy.",
        },
        {
          heading: "Not rank, noise or popularity",
          body: "Rank is a position, such as prefect or captain. Noise is shouting, showing off or giving orders. Popularity is being liked by many people. None of these makes someone a leader on its own. Purposeful leaders do not lead for attention; they lead because they care about people and want to make a positive difference. When you know your purpose and values, you can lead others towards good goals.",
        },
      ],
      check: [
        "How does this module define purposeful leadership?",
        "Why are rank, noise and popularity not the same as leadership?",
        "Where could you lead this week without a title?",
      ],
      insight: "Leadership is positive influence and responsibility, not rank or noise.",
    }),
    core({
      objectives: [
        "Explain why self-leadership comes before leading others.",
        "Describe four areas of self-leadership.",
        "Choose one area of self-leadership to strengthen.",
      ],
      hook: "A student wants to lead others but often loses his temper, misses deadlines and breaks promises. His classmates like him, but they do not follow him. Before he can lead them, he must learn to lead himself.",
      sections: [
        {
          heading: "Governing your time",
          body: "Self-leadership starts with time. A student who manages their own time does homework without being reminded, arrives punctually and plans ahead for tests. Leaders who cannot manage their own time cannot organise a group, because they are always rushing to catch up. A simple weekly timetable is the first tool of self-leadership.",
        },
        {
          heading: "Governing your temper",
          body: "Leaders face frustration: group members who do not do their share, unfair decisions, disagreements. A leader who shouts, insults or sulks loses respect quickly. Governing your temper means pausing before reacting, naming your feelings and choosing a calm response. It is not about never being angry; it is about not letting anger take charge.",
        },
        {
          heading: "Governing your study habits",
          body: "Good study habits, such as revising regularly, completing assignments and asking questions, show that you can lead yourself in the most important task of student life. Classmates notice who is diligent. A student who leads a study group but never studies alone will not be trusted for long.",
        },
        {
          heading: "Governing your integrity",
          body: "Integrity means keeping your word and being honest even when it is costly. People follow those they can trust, and trust comes from leading yourself well. These four areas of self-leadership create the credibility that leadership requires. Before guiding peers, make sure you can guide yourself.",
        },
      ],
      check: [
        "Why must self-leadership come before leading others?",
        "Which four areas of your life does self-leadership govern?",
        "Which area will you work on first?",
      ],
      insight: "Lead yourself first, and others will trust you to lead them.",
    }),
    core({
      objectives: [
        "Explain why peers follow example more than words.",
        "Describe the values that shape good leadership.",
        "Close a gap between what you say and what you do.",
      ],
      hook: "A class captain always demands punctuality but arrives late himself. Every time he says \"Be on time\", his classmates quietly roll their eyes. His words have lost their power.",
      sections: [
        {
          heading: "Example speaks louder than words",
          body: "Peers follow what you consistently do more than what you say. If you ask others to be on time but are always late, your words lose power. If you work hard, treat everyone with respect and keep your promises, people trust and follow you, often without being asked. Example is the most powerful leadership tool a student has.",
        },
        {
          heading: "The values behind good leadership",
          body: "Values such as honesty, fairness, kindness and responsibility shape the quality of your leadership. An honest leader can be believed. A fair leader treats friends and others equally. A kind leader makes people feel valued. A responsible leader can be relied on. These values turn a position into real leadership.",
        },
        {
          heading: "Character over time",
          body: "Leaders with strong character build teams that trust one another. Leaders with weak character may gain followers for a while, through popularity or fear, but they lose respect when their true behaviour is revealed. Character is shown over weeks and months, not in one good speech. Every day is a chance to match your actions to your words.",
        },
      ],
      check: [
        "Why do peers follow what you do more than what you say?",
        "Which values shape good leadership?",
        "Where is there a gap between what you say and what you do?",
      ],
      insight: "People follow your example long before they follow your words.",
    }),
    core({
      objectives: [
        "Recognise leadership opportunities in everyday student life.",
        "Describe what good leadership looks like in groups, clubs, dormitories, teams and at home.",
        "Take on one small leadership role.",
      ],
      hook: "You do not need to wait until you are head prefect to practise leadership. Every day offers small places to lead, and each one prepares you for bigger ones.",
      sections: [
        {
          heading: "Study groups and clubs",
          body: "Leading a study group means organising sessions, making sure everyone understands and keeping the group focused. Organising a weekly revision session for classmates is a clear example of everyday leadership. In clubs, leadership might mean planning activities, welcoming new members and sharing responsibilities fairly.",
        },
        {
          heading: "Dormitories",
          body: "In boarding schools, dormitory life offers many chances to lead: keeping peace when roommates disagree, encouraging tidiness, helping new students settle in and protecting younger students from bullying. A dormitory leader who is fair and kind can make dormitory life safe and happy for everyone.",
        },
        {
          heading: "Sports teams",
          body: "On a sports team, leadership means encouraging teammates, staying positive when losing, playing fairly and setting an example in training. A team leader who praises effort and supports struggling players often does more for the team than the most skilled player.",
        },
        {
          heading: "Family chores",
          body: "At home, leadership can mean organising siblings to finish chores, taking responsibility without being asked and helping younger ones learn. Each small leadership role builds skills you will use for life: communication, organisation, problem-solving and teamwork.",
        },
      ],
      check: [
        "What does leadership look like in a study group?",
        "How can you lead at home?",
        "Which small leadership role will you take on this term?",
      ],
      insight: "Small places offer big practice for leadership.",
    }),
    core({
      objectives: [
        "Identify challenges in your school or neighbourhood.",
        "Follow simple steps to lead constructive change.",
        "Work respectfully with adults and peers.",
      ],
      hook: "Every school and neighbourhood has problems: litter, bullying, poor study habits, lonely new students. Most people complain. Leaders ask, \"What can we do about it?\"",
      sections: [
        {
          heading: "Identifying the challenge",
          body: "The first step in leading positive change is identifying the problem clearly. \"The school is bad\" is too vague. \"New students are often left alone during their first weeks\" is clear. A clear problem can be understood and addressed. Look around your school and neighbourhood and listen to what people struggle with.",
        },
        {
          heading: "Understanding causes",
          body: "Next, understand why the problem exists. Is litter caused by a lack of bins, by habit or by not caring? Is bullying happening in particular places or times? Talking to students, teachers and parents helps you understand causes, which leads to better solutions.",
        },
        {
          heading: "Mobilising others",
          body: "Change is easier together. Gather other students who care about the problem, share your ideas and give everyone a role. Work respectfully with teachers, parents and community leaders; they can offer permission, resources and advice. In a school with a bullying problem, a good approach is understanding its causes, gathering concerned peers and working with teachers on practical solutions.",
        },
        {
          heading: "Acting and persevering",
          body: "Plan practical solutions and take action together: placing bins, starting a welcome programme, holding a kindness week. Progress may be slow, and some people may not support you at first. Effective change leaders keep going, learn from what does not work and celebrate small wins along the way.",
        },
      ],
      check: [
        "What is the first step in leading positive change?",
        "Why is it important to understand the causes of a problem?",
        "Which problem at your school would you like to lead change on?",
      ],
      insight: "Leaders turn complaints into constructive action.",
    }),
  ],
  "PURP 302": [
    core({
      objectives: [
        "Explain service as compassion plus ability in action.",
        "Recognise opportunities to serve.",
        "Understand why service is central to purpose.",
      ],
      hook: "Feeling sorry for someone is a good start. But feeling sorry does not carry heavy books, explain a maths problem or clean a dirty classroom. Service turns caring into doing.",
      sections: [
        {
          heading: "Compassion",
          body: "Compassion is caring about others' needs: noticing a classmate who is struggling, feeling concerned about a sick neighbour or being moved by children who cannot afford books. Compassion is the starting point of service, because we only help when we first care. It begins with paying attention to people around you.",
        },
        {
          heading: "Ability",
          body: "Ability is the skills and resources you have: knowledge in a subject, strength to carry things, patience to listen, art skills, time on weekends. Everyone has some ability to offer. Service happens when compassion meets ability: when you use what you have to meet a need you care about.",
        },
        {
          heading: "Purpose in motion",
          body: "Service is purpose in motion, because purpose becomes visible when you use your life to benefit others. Purpose is never only about yourself. Your gifts, education and character become most meaningful when they are used to make a positive difference in other people's lives. A simple pattern helps: see the need, feel compassion, then act.",
        },
      ],
      check: [
        "How does service combine compassion and ability?",
        "Why is service called purpose in motion?",
        "What need around you could you serve this week?",
      ],
      insight: "Service is caring turned into doing.",
    }),
    core({
      objectives: [
        "Describe how service develops empathy, humility, gratitude and problem-solving.",
        "Explain how service strengthens communities.",
        "Reflect on how service has shaped you.",
      ],
      hook: "After tutoring younger students for a term, a student discovers that he is patient and enjoys teaching. He set out to help others, and found that service was changing him too.",
      sections: [
        {
          heading: "Empathy",
          body: "When you serve, you meet people whose lives are different from yours: a sick elder, a struggling learner, a family without enough. Seeing their situation up close helps you understand how others feel. Empathy grows not from reading about needs but from spending time with people who have them.",
        },
        {
          heading: "Humility",
          body: "Service teaches humility: realising you are not more important than others and that every person has dignity. Cleaning a compound, serving food or helping someone weaker reminds you that no task is beneath you. Humble people are easier to work with and learn faster.",
        },
        {
          heading: "Gratitude",
          body: "Serving people with fewer resources often makes you more grateful for what you have: food, family, school fees, health. Gratitude improves happiness and reduces complaining. Many students return from service activities with a new appreciation for things they used to take for granted.",
        },
        {
          heading: "Problem-solving",
          body: "Service develops problem-solving skills: how to organise a clean-up with few tools, how to explain a topic in a different way, how to raise money for a need. These practical skills are valuable for life. Service also strengthens communities: schools become kinder, neighbourhoods cleaner and safer, and people feel cared for.",
        },
      ],
      check: [
        "What four qualities does service develop in the server?",
        "How does service strengthen a community?",
        "How has helping someone changed you?",
      ],
      insight: "Service shapes the server as much as it helps the served.",
    }),
    core({
      objectives: [
        "Distinguish true service from seeking applause.",
        "Serve faithfully when no one is watching.",
        "Respond well to recognition without depending on it.",
      ],
      hook: "A student helps clean the classroom only when the teacher is present and stops as soon as the teacher leaves. Is that service, or a performance?",
      sections: [
        {
          heading: "True service",
          body: "True service is helping others because you genuinely care, not because you want praise, marks or attention. A student who quietly helps a classmate understand a lesson, picks up litter when no one is around or helps at home without being asked is showing true service. The motive is love for people, not reward.",
        },
        {
          heading: "Seeking applause",
          body: "Seeking applause means helping in order to be noticed: posting about good deeds for likes, helping only when teachers or prefects are watching, or serving only when it improves your reputation. Such service often stops when the audience leaves. It may look good, but it does not build character.",
        },
        {
          heading: "Recognition in its place",
          body: "There is nothing wrong with being recognised for good work. Awards and thanks can encourage others to serve. But recognition should not be the reason you serve. Students who serve faithfully, even when no teacher, prefect or crowd is watching, build genuine character and earn deep trust over time. Try doing one secret act of service each day this week.",
        },
      ],
      check: [
        "What is the difference between true service and seeking applause?",
        "Why does applause-seeking service often stop when no one is watching?",
        "What secret act of service could you do tomorrow?",
      ],
      insight: "True service does not need an audience.",
    }),
    core({
      objectives: [
        "Identify five kinds of need at school and home.",
        "Practise noticing needs with \"service eyes\".",
        "Choose one need to act on.",
      ],
      hook: "Needs are all around us, but we walk past them every day without noticing. Learning to see them is the first step to serving.",
      sections: [
        {
          heading: "Hygiene and environmental needs",
          body: "Hygiene needs include clean toilets, working handwashing stations and good sanitation, which protect everyone from disease. Environmental needs include litter, planting trees, saving water and caring for the school compound. Students can help by keeping facilities clean, reminding others to wash hands and organising clean-ups.",
        },
        {
          heading: "Peer tutoring needs",
          body: "Some classmates struggle with particular subjects. Noticing that several classmates struggle with maths and suggesting a study group is a great example of spotting a need with service eyes. Peer tutoring helps both the learner and the tutor, who understands the subject more deeply by explaining it.",
        },
        {
          heading: "Inclusion needs",
          body: "Inclusion needs include students who are lonely, new, shy, different or left out. They may sit alone at lunch or never get picked for teams. Including them, by inviting them to sit with you, join your group or play, meets a real need that is often invisible to busy students.",
        },
        {
          heading: "Elder-care needs",
          body: "Elderly family members and neighbours may need help fetching water, carrying shopping, reading letters or simply someone to talk to. Spotting needs requires attention and empathy. Look around, ask people what they need and notice who is struggling. The more you practise noticing, the more opportunities you will find to serve.",
        },
      ],
      check: [
        "What are five kinds of need at school and home?",
        "What is an inclusion need?",
        "Which need have you noticed that you could act on?",
      ],
      insight: "Service begins with eyes that notice needs.",
    }),
    core({
      objectives: [
        "Plan a student service action step by step.",
        "Work with peers using different gifts.",
        "Measure the difference your service makes.",
      ],
      hook: "Many great service ideas never happen because no one makes a plan. A small, well-planned project often achieves more than a big idea that stays in someone's head.",
      sections: [
        {
          heading: "Need and goal",
          body: "Start by identifying a clear need you want to address, such as litter near the school gate or younger students struggling to read. Then set a goal: what will be different after your service? \"Twenty Primary Three learners will read a short book by the end of term\" is a clear goal you can work towards.",
        },
        {
          heading: "Activities, people and roles",
          body: "Decide what you will do, who will be involved and what each person's role is. Working together multiplies impact because each person brings different gifts: one can organise, another can design posters, another can speak to teachers. Clear roles prevent confusion and make sure everyone contributes.",
        },
        {
          heading: "Resources and timeline",
          body: "List the resources you need, such as books, gloves, bags, permission or a small budget, and where you will get them. Set a timeline with dates for each step. Ask teachers or parents early for help with resources and permission, so your project is safe and supported.",
        },
        {
          heading: "Measuring the difference",
          body: "Decide how you will know you have made a difference: fewer pieces of litter, improved reading scores, happier new students. Measuring helps you learn and improve next time. Starting small is fine. A well-planned small project that is completed is far better than a big idea that never happens.",
        },
      ],
      check: [
        "What is the first step in planning a service action?",
        "Why does working with peers multiply impact?",
        "How will you measure the difference your project makes?",
      ],
      insight: "A small project well planned beats a big idea never started.",
    }),
  ],
  "PURP 303": [
    core({
      objectives: [
        "Define resilience as bouncing forward from adversity.",
        "Describe the roles of wisdom, courage and renewed focus.",
        "Explain why resilience matters for purpose.",
      ],
      hook: "A ball dropped on the ground bounces back up. Resilient people do something even better: they bounce forward, wiser and stronger than before.",
      sections: [
        {
          heading: "Facing adversity",
          body: "Adversity means difficulty: failing an exam, losing a friend, family struggles, illness, loss or unfair treatment. Everyone faces adversity at some point. Resilience is not about never facing problems or never feeling hurt. It is about how you respond when difficulties come. Feeling sad, angry or afraid is normal; resilience is what you do next.",
        },
        {
          heading: "Wisdom and courage",
          body: "Resilient students respond with wisdom: they think about what happened, learn from it and seek good advice. They also respond with courage: they try again, speak up and face fears instead of hiding. Wisdom without courage stays stuck in thinking; courage without wisdom repeats mistakes. Together they help you move forward.",
        },
        {
          heading: "Renewed focus",
          body: "After a difficulty, resilient students refocus on their purpose and goals. Instead of giving up, they adjust their plans and keep moving. Every meaningful goal involves obstacles. Without resilience, students give up when things become hard. With resilience, they learn from difficulties and keep moving towards their purpose.",
        },
      ],
      check: [
        "What is resilience?",
        "Why is it normal to feel hurt even if you are resilient?",
        "What difficulty have you bounced forward from?",
      ],
      insight: "Resilience is bouncing forward with wisdom, courage and focus.",
    }),
    core({
      objectives: [
        "Distinguish active resilience from passive endurance.",
        "Use creative problem-solving.",
        "Ask for help when you need it.",
      ],
      hook: "A student struggles in mathematics but says nothing and hopes things will improve. Weeks pass and nothing changes. Is she being patient, or stuck?",
      sections: [
        {
          heading: "Passive endurance",
          body: "Passive endurance means simply putting up with difficult situations without looking for solutions. It can look like patience or strength, but it often leaves problems unsolved and makes them worse over time. A student who struggles silently in a subject, hoping it will get better on its own, is enduring passively.",
        },
        {
          heading: "Patience",
          body: "Patience is still important. Some situations cannot change quickly, such as a family illness, a difficult season at home or a slow improvement in a subject. Active resilience stays patient with the parts of a situation that cannot change quickly, without giving up on the parts that can.",
        },
        {
          heading: "Creative problem-solving",
          body: "Active resilience asks questions: What can I change? What can I learn? What could I try differently? Creative solutions might include a new study method, joining a study group, using free time differently or finding a quiet place to work. Small changes often unlock big improvements.",
        },
        {
          heading: "Asking for help",
          body: "Asking for help is a sign of strength, not weakness. Speaking to a teacher, finding a study partner, talking to a parent or seeking counselling are all active steps. For the student struggling in maths, asking the teacher for help and joining a study group would show active resilience. If a problem feels too heavy to carry alone, always tell a trusted adult.",
        },
      ],
      check: [
        "What is the difference between active resilience and passive endurance?",
        "When is patience the right response?",
        "Whom could you ask for help with a current difficulty?",
      ],
      insight: "Be patient with what cannot change, and active with what can.",
    }),
    core({
      objectives: [
        "Treat failure as temporary feedback.",
        "Reject permanent labels such as \"I'm a failure\".",
        "Use four questions to learn from setbacks.",
      ],
      hook: "After failing a test, one student says, \"I'm a failure.\" Another says, \"I failed this test, and it shows me what I need to work on.\" Same result, very different futures.",
      sections: [
        {
          heading: "Failure as temporary feedback",
          body: "A poor result tells you what needs to change, not who you are. It is feedback: information about which topics you have not mastered, which methods did not work or how much more practice you need. Feedback is temporary; once you act on it, the situation can change.",
        },
        {
          heading: "Rejecting permanent labels",
          body: "Labels such as \"I'm stupid\", \"I'm bad at maths\" or \"I'm a failure\" turn one moment into a permanent identity. They are untrue and harmful, because they make you stop trying. Replace them with accurate statements: \"I haven't mastered this yet.\" The word \"yet\" reminds you that growth is possible.",
        },
        {
          heading: "Four questions for learning",
          body: "To learn from a setback, ask: What happened? Why did it happen? What can I learn? What will I do differently? Writing the answers down turns disappointment into a plan. Many successful people failed many times before they succeeded, and they learned something each time. Setbacks become stepping stones rather than roadblocks.",
        },
      ],
      check: [
        "Why is failure called temporary feedback?",
        "How would you reword the label \"I'm bad at maths\"?",
        "What are the four questions for learning from a setback?",
      ],
      insight: "Failure is feedback, not a label.",
    }),
    core({
      objectives: [
        "Name the five pillars of student resilience.",
        "Explain how the pillars support one another.",
        "Strengthen one pillar during a calm season.",
      ],
      hook: "Resilience is not something you either have or lack. It is built, like a house, on pillars you can strengthen before the storm arrives.",
      sections: [
        {
          heading: "Clear purpose",
          body: "Clear purpose gives you a reason to keep going. When you know why your studies and goals matter, difficulties feel worth facing. A student who wants to become a nurse to care for her community has a reason to keep studying biology after a poor result.",
        },
        {
          heading: "Positive self-talk",
          body: "Positive self-talk means speaking to yourself with encouragement rather than criticism. Instead of \"I always mess up\", try \"That was hard, but I can learn from it.\" The words you say to yourself shape how you feel and what you do next. Speak to yourself as you would to a good friend.",
        },
        {
          heading: "Adaptable planning",
          body: "Adaptable planning means adjusting your plans when circumstances change. If illness makes you miss a week of school, you make a new catch-up plan rather than giving up. Plans are tools, not prisons; resilient students change the route without abandoning the destination.",
        },
        {
          heading: "Healthy routines",
          body: "Healthy routines, such as enough sleep, good food, exercise and rest, give you physical and emotional strength. During stressful times such as exams, students often stop sleeping well, skip meals and stop exercising, which weakens resilience exactly when they need it most. Protect your routines during hard seasons.",
        },
        {
          heading: "Trusted mentors",
          body: "Trusted mentors, such as parents, teachers, counsellors or faith leaders, provide guidance, support and perspective. They remind you that problems can be solved and help you see options you missed. These five pillars work together: when one is weak, the others help you stand. Building them during calm seasons prepares you for difficult ones.",
        },
      ],
      check: [
        "What are the five pillars of student resilience?",
        "What happens to healthy routines during exams, and why does it matter?",
        "Which pillar will you strengthen this month?",
      ],
      insight: "Build your resilience pillars before the storm arrives.",
    }),
    core({
      objectives: [
        "Recognise stressful school and family seasons.",
        "Identify your personal anchors.",
        "Protect your values and goals under pressure.",
      ],
      hook: "A ship in a storm stays safe because of its anchor. Without one, the waves push it onto the rocks. You also need anchors for the stormy seasons of life.",
      sections: [
        {
          heading: "Stressful seasons",
          body: "Stressful seasons include exams, family conflict, illness, financial difficulty, moving home and loss. During these times, it is tempting to compromise values, abandon goals or turn to harmful ways of coping, such as joining friends in risky behaviour, using substances or withdrawing from everyone.",
        },
        {
          heading: "Your anchors",
          body: "Your anchors are your purpose, your values, your faith or deepest convictions, and your supportive relationships. Writing them down on a small card and keeping it in your book or bag can help you remember them when pressure rises. Anchors do not stop the storm, but they keep you from drifting.",
        },
        {
          heading: "Staying steady",
          body: "To stay steady, remind yourself of your anchors, keep healthy routines and reach out for help. A student facing family conflict who is tempted to cope through harmful behaviour should instead stay anchored to their values and talk to a trusted adult. Pressure does not have to push you off course; it can strengthen your roots.",
        },
      ],
      check: [
        "What are some stressful seasons students face?",
        "What are your personal anchors?",
        "Whom would you reach out to during a stressful season?",
      ],
      insight: "Anchors keep you steady when pressure rises.",
    }),
  ],
  "PURP 304": [
    core({
      objectives: [
        "Define legacy as the lasting positive difference you leave in others.",
        "Explain why legacy is built daily.",
        "See why students should think about legacy early.",
      ],
      hook: "Years after you leave school, people will remember you for something. Maybe kindness, maybe unkindness; maybe reliability, maybe carelessness. You are deciding what that will be today.",
      sections: [
        {
          heading: "What legacy is",
          body: "Legacy is the lasting positive difference you leave in the lives of others. It is not only about famous people or old age. Every student leaves a legacy at school: in the friends they encouraged, the classmates they helped, the example they set for younger students and the culture they helped create.",
        },
        {
          heading: "Built daily through habits",
          body: "Many people think of legacy as something that only matters at the end of life. But legacy is built daily through consistent habits: how you treat people, how you work and how you use your gifts. A single kind act is good; a habit of kindness becomes a legacy.",
        },
        {
          heading: "Why start early",
          body: "Students should begin thinking about legacy early because the habits formed now shape the rest of their lives. A student who builds a legacy of kindness, integrity and service at school is likely to carry it into adulthood. It is much easier to build good habits now than to change bad ones later.",
        },
      ],
      check: [
        "What is legacy?",
        "Why is legacy built daily rather than at the end of life?",
        "What would you like your classmates to remember about you?",
      ],
      insight: "Legacy starts today, in small daily habits.",
    }),
    core({
      objectives: [
        "Distinguish personal success from a positive legacy.",
        "Value both, while recognising which lasts longer.",
        "Combine your own success with helping others succeed.",
      ],
      hook: "A top-performing student wins every prize but never helps classmates and is often unkind. Another student gets good but not top marks and helps many classmates pass. Who leaves the stronger legacy?",
      sections: [
        {
          heading: "Personal success",
          body: "Personal success is what you achieve for yourself: good grades, awards, positions and achievements. These are good and worth working for. They open doors, build confidence and reward effort. Purpose does not ask you to give up success; it asks what your success is for.",
        },
        {
          heading: "Positive legacy",
          body: "A positive legacy is the difference you plant in others: the people you encouraged, helped, taught or inspired. Success can be forgotten; trophies gather dust and records are broken. But the positive difference you make in someone's life continues through them, often for many years.",
        },
        {
          heading: "Success plus legacy",
          body: "The most meaningful lives combine personal success with a commitment to helping others succeed too. A top student who tutors classmates, a sports star who coaches younger players and a prefect who mentors new students all turn their success into legacy. The top-performing student who is unkind has real success, but her legacy is weak without kindness and service.",
        },
      ],
      check: [
        "What is the difference between personal success and legacy?",
        "Why does legacy last longer than success?",
        "How could you use one of your successes to help others?",
      ],
      insight: "Success is what you achieve; legacy is what you plant in others.",
    }),
    core({
      objectives: [
        "Name the five bricks of a good legacy.",
        "Explain what happens when a brick is missing.",
        "Strengthen one brick this week.",
      ],
      hook: "A wall built with missing bricks has gaps that weaken the whole structure. A legacy is built the same way, brick by brick.",
      sections: [
        {
          heading: "Integrity",
          body: "Integrity means being honest and doing what is right, even when no one is watching. Students remembered for integrity are trusted long after they leave school. Integrity is the brick that holds the others in place, because without it, kindness and service can look fake.",
        },
        {
          heading: "Kindness",
          body: "Kindness means treating others with care and respect, especially those who are weaker, newer or different. Classmates often remember how someone made them feel far longer than what that person achieved. A legacy of kindness makes a school a warmer place for years.",
        },
        {
          heading: "Reliability",
          body: "Reliability means being someone others can count on: keeping promises, meeting deadlines and showing up. A talented student who is unreliable leaves a weaker legacy than a steady one. Group members, teachers and friends remember who they could depend on. Reliability turns good intentions into trust.",
        },
        {
          heading: "Service",
          body: "Service means using your gifts to help others: tutoring classmates, helping at home, joining clean-ups, supporting school events. Service leaves visible fruit in other people's lives, such as a classmate who passed or a cleaner compound, and that fruit becomes part of your legacy.",
        },
        {
          heading: "Uplifting those who come after you",
          body: "Uplifting the next generation means helping younger students and siblings grow: mentoring them, sharing advice and setting a good example. Each brick strengthens your legacy, and missing bricks leave gaps. A student who is successful but unkind leaves a weaker legacy than one who builds all five bricks consistently.",
        },
      ],
      check: [
        "What are the five bricks of a good legacy?",
        "Why is integrity the brick that holds the others in place?",
        "Which brick is weakest in your life?",
      ],
      insight: "Build your legacy brick by brick: integrity, kindness, reliability, service and uplifting others.",
    }),
    core({
      objectives: [
        "Identify practical legacies students can leave at school.",
        "Describe legacies in peer culture, cleanliness, academic support and inclusion.",
        "Plan a legacy that will continue after you leave.",
      ],
      hook: "Some students leave school and are quickly forgotten. Others leave something that continues for years: a club, a tradition, a kinder culture. What will you leave behind?",
      sections: [
        {
          heading: "Peer culture",
          body: "Peer culture is how students usually treat each other. You can leave a legacy by helping make your school kinder and more respectful: refusing to join in mockery, standing up to bullying and encouraging others. When a group of students sets a new standard of respect, younger students often continue it.",
        },
        {
          heading: "Cleanliness",
          body: "A clean, green school is healthier and more pleasant for everyone. Organising tree planting, starting a cleanliness rota, setting up rubbish bins or creating a school garden can leave a visible legacy. Trees planted today may shade students for decades.",
        },
        {
          heading: "Academic support",
          body: "Starting a peer tutoring club, reading club or study group that continues after you graduate is a powerful legacy. It helps many students you will never meet. Writing simple study guides or organising revision sessions for younger classes also supports learning long after you leave.",
        },
        {
          heading: "Inclusion",
          body: "Creating a welcome programme for new students that continues every year is a legacy that changes how people feel at your school. Inclusion legacies make sure no student feels alone or left out. Student legacies do not need to be huge; what matters is that they last.",
        },
      ],
      check: [
        "What are four areas where students can leave a school legacy?",
        "Why is a peer tutoring club a lasting legacy?",
        "What legacy would you like to leave at your school?",
      ],
      insight: "Leave your school better than you found it.",
    }),
    core({
      objectives: [
        "Write the legacy you want to leave.",
        "Compare it honestly with your current behaviour.",
        "Choose specific actions to close the gaps.",
      ],
      hook: "A student wants to be remembered as reliable, but often misses group deadlines. There is a gap between the story he wants told and the one he is writing.",
      sections: [
        {
          heading: "Writing your legacy",
          body: "Start by writing down the legacy you want to leave: how you want classmates, teachers, family and younger students to remember you. Be specific: \"a friend who always encouraged others\", \"a student who could be trusted\", \"someone who helped new students feel welcome\". This becomes your legacy statement.",
        },
        {
          heading: "Finding the gaps",
          body: "Compare your legacy statement with your current behaviour. If you want to be remembered as kind but often speak harshly, there is a gap. If you want to be remembered as reliable but often miss commitments, there is a gap. Finding gaps is not about feeling bad; it is about seeing clearly what to work on.",
        },
        {
          heading: "Closing the gaps",
          body: "Closing the gaps requires honest reflection and small changes. The student who misses deadlines might use a planner and start tasks earlier. Choose one or two specific actions at a time. Review your legacy statement regularly, perhaps every month, because legacy is built over time through daily choices.",
        },
      ],
      check: [
        "What is a legacy statement?",
        "What is one gap between the legacy you want and your current behaviour?",
        "What specific action will you take to close it?",
      ],
      insight: "Make today's choices match the story you want told.",
    }),
  ],
  "PURP 305": [
    core({
      objectives: [
        "Distinguish addition from multiplication.",
        "Explain how equipping others multiplies impact.",
        "Plan to move from addition to multiplication.",
      ],
      hook: "If you help one person each week, you help fifty-two people in a year. If you teach four people to help others, and each of them teaches four more, the number grows far beyond what you could reach alone.",
      sections: [
        {
          heading: "Addition: doing good yourself",
          body: "Addition means doing good yourself: helping a classmate, cleaning the compound, encouraging a friend. Each good act adds value, and addition is important. But there is a limit to how much one person can do, because you have only so much time and energy.",
        },
        {
          heading: "Multiplication: equipping others",
          body: "Multiplication means equipping others to do good, so that your impact grows through them. A student who helps classmates with maths every week is adding. If he teaches a group of classmates how to tutor others, he is multiplying: now many people are helping. Teaching, encouraging and developing others creates an expanding chain of positive influence.",
        },
        {
          heading: "The highest level of purpose",
          body: "Multiplication is the highest level of purpose in this programme because it moves beyond what one person can do alone to what many can do together. Leaders, teachers, parents and mentors who multiply create an impact much larger than any one person could achieve. Ask yourself: whom can I teach to do what I do?",
        },
      ],
      check: [
        "What is the difference between addition and multiplication?",
        "How could a student who tutors classmates move to multiplication?",
        "Whom could you teach to do something good that you do?",
      ],
      insight: "Doing good adds; equipping others to do good multiplies.",
    }),
    core({
      objectives: [
        "Share study skills, purpose lessons and kindness with others.",
        "Give constructive feedback.",
        "Encourage others to build confidence.",
      ],
      hook: "Some of the most important people in our lives are those who believed in us and taught us something useful. You can be that person for someone else.",
      sections: [
        {
          heading: "Sharing study skills",
          body: "Developing others means sharing what you know. If you have learned how to make a revision timetable, summarise notes or prepare for exams, share these skills with classmates or younger siblings. Sharing skills builds capacity: it gives others tools they can use for the rest of their lives.",
        },
        {
          heading: "Sharing purpose lessons and kindness",
          body: "You can share lessons from this programme, such as setting goals, choosing friends wisely or staying resilient, with friends and family. Acts of kindness also teach by example. When others see you living purposefully, they are encouraged to try it themselves.",
        },
        {
          heading: "Encouragement",
          body: "Encouragement builds confidence. Telling a classmate \"You explained that really well\" or \"I can see you've improved\" can give them energy to keep going. Many students give up not because they lack ability but because no one encouraged them. Be generous with sincere encouragement.",
        },
        {
          heading: "Constructive feedback",
          body: "Constructive feedback means helping someone improve by pointing out strengths and areas for growth in a kind, honest and helpful way. Good feedback says, \"Here is what you did well, and here is how you could make it even better.\" It is specific, not vague, and it focuses on the work, not on attacking the person.",
        },
      ],
      check: [
        "What skills could you share with others?",
        "Why is encouragement so powerful?",
        "What two parts does good constructive feedback include?",
      ],
      insight: "Share what you know and believe in others.",
    }),
    core({
      objectives: [
        "Distinguish an individual trophy from a shared victory.",
        "Celebrate peers' strengths.",
        "Create space for others to shine.",
      ],
      hook: "After a successful group project, one leader takes all the credit. Another thanks each member publicly for their contribution. Which group will want to work together again?",
      sections: [
        {
          heading: "Individual trophies",
          body: "An individual trophy is success you achieve alone. It is good to work hard and be recognised. But when students focus only on their own trophies, they may compete unfairly, refuse to help others or take credit for group work. This damages relationships and teamwork.",
        },
        {
          heading: "Shared victories",
          body: "A shared victory is success achieved together, where everyone's strengths are recognised. When a group leader thanks each member publicly, everyone feels valued and motivated. Shared victories build trust and make future teamwork stronger, because people know their contribution will be seen.",
        },
        {
          heading: "Celebrating others' strengths",
          body: "Purposeful students celebrate the strengths of their peers instead of feeling threatened by them. Saying \"Your drawing made our poster great\" or \"Thank you for organising us\" shows maturity. Celebrating others does not make you smaller; it makes the whole team stronger.",
        },
        {
          heading: "Creating space for others to shine",
          body: "Creating opportunities for others to succeed is a mark of leadership. It might mean letting someone else present the group's work, praising a teammate's contribution or recommending a classmate for an opportunity. When others succeed, the whole community benefits.",
        },
      ],
      check: [
        "What is the difference between an individual trophy and a shared victory?",
        "How can you celebrate a peer's strengths?",
        "How could you create space for someone else to shine this week?",
      ],
      insight: "Shared victories build stronger teams than individual trophies.",
    }),
    core({
      objectives: [
        "Describe peer mentorship.",
        "Support younger siblings, new students and classmates who lack confidence.",
        "Develop the qualities of a good peer mentor.",
      ],
      hook: "Do you remember your first week at a new school, feeling lost and unsure? Imagine how different it would have been if an older student had shown you around and checked on you.",
      sections: [
        {
          heading: "Younger siblings",
          body: "Peer mentorship can start at home. Younger siblings need guidance with homework, friendships and choices. Listening to them, encouraging their dreams and sharing what you have learned can shape their future. Your example matters, because they often copy what you do.",
        },
        {
          heading: "New students",
          body: "New students may feel lonely, confused or afraid. Showing a new student around and checking on them regularly during their first term is excellent peer mentorship. Introducing them to friends, explaining school routines and inviting them to activities helps them settle quickly.",
        },
        {
          heading: "Classmates who lack confidence",
          body: "Some classmates struggle with confidence or studies. A peer mentor listens, encourages, shares study tips and helps them discover their potential. Peer mentors do not need to have all the answers; they need to care, be reliable and be willing to share what they have learned. If a peer shares something worrying, such as abuse or thoughts of self-harm, tell a trusted adult straight away.",
        },
        {
          heading: "What mentoring builds in you",
          body: "Peer mentorship builds the mentor's character too. It develops patience, communication, empathy and leadership, because you learn to explain clearly and listen carefully. Many students discover that helping others grow gives them a deep sense of purpose and confidence in their own abilities.",
        },
      ],
      check: [
        "What does a peer mentor need most?",
        "How could you mentor a new student?",
        "What should you do if a peer shares something worrying?",
      ],
      insight: "A caring, reliable peer mentor can change someone's school life.",
    }),
    core({
      objectives: [
        "Explain how a culture of purpose is built.",
        "Contribute through shared values, habits and stories.",
        "Plan one way to strengthen purpose culture in your class.",
      ],
      hook: "When one student lives purposefully, it makes a difference. When many students do, the whole school changes. That is the power of culture.",
      sections: [
        {
          heading: "Shared values",
          body: "Culture is built through shared values: what a group believes is important. When students agree that honesty, kindness and effort matter, these values begin to guide how everyone behaves. You can help by speaking about these values and living them consistently.",
        },
        {
          heading: "Shared habits",
          body: "Culture is also built through shared habits: what a group usually does. A class where students arrive on time, help each other and keep the room clean has a culture of responsibility. Starting purpose-focused activities, such as goal-setting sessions, service days or study groups, creates habits others can join.",
        },
        {
          heading: "Shared stories",
          body: "Stories shape culture. When students share and celebrate examples of purposeful behaviour, such as a classmate who stood up for someone or a group that completed a service project, others are inspired. Celebrating purposeful behaviour tells everyone what the community values.",
        },
        {
          heading: "From individuals to community",
          body: "Building a culture of purpose turns individual growth into a ripple effect that transforms classrooms and communities. When students who have learned about purpose share it, live it and encourage others, the whole environment changes. Over time, purpose becomes not just something individuals have, but something the community lives.",
        },
      ],
      check: [
        "How is a culture of purpose built?",
        "Which shared habit could you start in your class?",
        "What story of purposeful behaviour could you celebrate?",
      ],
      insight: "When many live purposefully, purpose becomes the culture.",
    }),
  ],
};
