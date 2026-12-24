import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose Program for Schools · Level 3: Advanced – Purpose, Leadership and Impact. */
export const SCHOOLS_LEVEL_3: Record<string, AuthoredModule> = {
  "PURP 301": {
    lessons: [
      lesson({
        inPractice: [
          "A student without a title who organises classmates to help a struggling friend catch up.",
          "A prefect who listens to students and represents them fairly rather than enjoying power.",
          "A team member who encourages the team after a defeat.",
        ],
        practice: "Write about a student or adult you consider a true leader. Describe what they do, how they treat people and why others follow them. Then write one leadership quality of theirs you want to develop.",
      }),
      lesson({
        inPractice: [
          "Managing your time so that you meet deadlines without last-minute panic.",
          "Taking a deep breath and responding calmly when someone upsets you.",
          "Keeping your word, even in small things such as returning a borrowed book on time.",
        ],
        practice: "Rate your self-leadership from 1 to 5 in four areas: time, temper, study habits and integrity. Choose your weakest area and practise one specific improvement every day for two weeks.",
      }),
      lesson({
        inPractice: [
          "A class representative who follows the same rules they ask others to follow.",
          "A team captain who arrives first and leaves last.",
          "A group leader who admits their mistakes openly.",
        ],
        practice: "Write down three things you often tell others to do. For each, honestly assess whether you do it yourself consistently. Choose one gap and close it this week through your example.",
      }),
      lesson({
        inPractice: [
          "Organising a weekly revision session for classmates before exams.",
          "Helping to settle a disagreement between friends in the dormitory.",
          "Taking the lead in organising household chores with your siblings.",
        ],
        practice: "List three places where you could demonstrate leadership this month: in study, clubs, sport, dormitory or home. Choose one and write a specific plan for leading well there.",
      }),
      lesson({
        inPractice: [
          "Organising a campaign against littering with posters and regular clean-ups.",
          "Starting a \"buddy system\" to help new students settle in.",
          "Working with teachers to create a peer tutoring programme.",
        ],
        practice: "Identify one challenge in your school or community. Write how you would use your leadership abilities to address it: the problem, its causes, who you would involve, your plan and the first step. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does the module define purposeful leadership?",
        [
          "Being the loudest or most popular person",
          "Positive influence combined with responsibility",
          "Holding a formal title",
          "Telling others what to do",
        ],
        1,
        "Leadership is about positive influence and responsibility, not rank, noise or popularity.",
      ),
      q(
        "Why is self-leadership important before leading others?",
        [
          "Because people follow those they can trust, and trust comes from leading yourself well",
          "Because self-leadership is easier",
          "Because leaders do not need discipline",
          "Because only adults can lead others",
        ],
        0,
        "Governing your time, temper, study habits and integrity builds the credibility leadership needs.",
      ),
      q(
        "According to the module, what do peers follow most?",
        ["What you say", "What you post online", "Your title", "What you consistently do"],
        3,
        "Example and character are the fuel of leadership.",
      ),
      q(
        "Which of these is an example of everyday student leadership?",
        [
          "Waiting to become head prefect",
          "Avoiding responsibility",
          "Organising a weekly revision session for classmates",
          "Complaining about problems",
        ],
        2,
        "Leadership opportunities exist in study groups, clubs, dormitories, sports teams and at home.",
      ),
      q(
        "What is the first step in leading positive change?",
        [
          "Identifying the problem clearly",
          "Blaming others",
          "Waiting for someone else to act",
          "Giving up if it is difficult",
        ],
        0,
        "Effective change starts with clearly identifying and understanding the problem.",
      ),
    ],
    exam: [
      q(
        "A class captain always demands punctuality but arrives late himself. What does PURP 301 suggest will happen?",
        [
          "His words will lose power because people follow example more than words",
          "His classmates will become more punctual",
          "His title guarantees respect",
          "Example does not matter in leadership",
        ],
        0,
        "Leaders lose credibility when their actions contradict their words.",
      ),
      q(
        "Grace has no formal title but organises her classmates to help a friend who missed school through illness. What is she demonstrating?",
        ["Popularity", "Self-promotion", "Manipulation", "Purposeful leadership without a title"],
        3,
        "Leadership is positive influence and responsibility, not a title.",
      ),
      q(
        "A student wants to lead others but often loses his temper and misses deadlines. What should he focus on first?",
        ["Seeking a prefect position", "Self-leadership", "Gaining more followers", "Giving speeches"],
        1,
        "Self-leadership, governing time and temper, comes before leading others.",
      ),
      q(
        "Which approach best shows leading positive change in a school with a bullying problem?",
        [
          "Complaining to friends about it",
          "Ignoring it because it does not affect you",
          "Understanding its causes, gathering concerned peers and working with teachers on practical solutions",
          "Waiting for the problem to disappear",
        ],
        2,
        "Change leaders identify problems, involve others and take constructive action together.",
      ),
    ],
  },

  "PURP 302": {
    lessons: [
      lesson({
        inPractice: [
          "Seeing a classmate struggling with a subject and offering to study with them.",
          "Noticing an elderly neighbour carrying heavy items and helping them.",
          "Using your art skills to make a get-well card for a sick classmate.",
        ],
        practice: "Write down one person or group whose needs have moved you recently. Then write one practical way you could use your abilities to help them, and do it within the next week.",
      }),
      lesson({
        inPractice: [
          "A student who volunteers at a children's home becomes more grateful for their own family.",
          "A student who helps organise a school event learns planning and teamwork skills.",
          "A student who tutors others discovers patience and a gift for teaching.",
        ],
        practice: "Think of a time you helped someone. Write how it affected them and how it changed you, using the four qualities of empathy, humility, gratitude and problem-solving.",
      }),
      lesson({
        inPractice: [
          "Picking up litter even when no one is around to see it.",
          "Helping a classmate quietly without telling others about it.",
          "Continuing to serve in a club even after you are not given a leadership title.",
        ],
        practice: "Do one act of service this week that no one else will know about. Afterwards, write how it felt and what it taught you about the difference between serving and seeking applause.",
      }),
      lesson({
        inPractice: [
          "Noticing that the school compound has a litter problem near the dining hall.",
          "Realising that several classmates are struggling with mathematics.",
          "Seeing that an elderly relative needs help with errands or simply wants company.",
        ],
        practice: "Walk around your school and neighbourhood this week with \"service eyes\". List at least five needs you notice, covering hygiene, environment, tutoring, inclusion and elder care. Circle the three you believe students could best address.",
      }),
      lesson({
        inPractice: [
          "Planning a monthly school clean-up with a group of classmates.",
          "Organising a peer tutoring club that meets twice a week.",
          "Collecting books or clothes for a nearby children's home.",
        ],
        practice: "Design a simple service activity with other students to address one need you identified. Include the need, goal, activities, team roles, resources, timeline and how you will measure impact. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does the module describe service?",
        [
          "Helping only when rewarded",
          "Turning compassion and ability into practical help for others",
          "Feeling sorry for people without acting",
          "Something only adults can do",
        ],
        1,
        "Service is purpose in motion: compassion and ability combined in action.",
      ),
      q(
        "Which qualities does service develop in the person who serves?",
        [
          "Pride, competition and popularity",
          "Wealth, power and status",
          "Empathy, humility, gratitude and problem-solving skills",
          "Laziness, selfishness and impatience",
        ],
        2,
        "Service shapes the server by growing empathy, humility, gratitude and problem-solving.",
      ),
      q(
        "What is the difference between true service and seeking applause?",
        [
          "True service helps because you care; seeking applause helps in order to be noticed",
          "There is no difference",
          "Seeking applause is better",
          "True service always needs a reward",
        ],
        0,
        "Recognition may come, but it should not be the reason for serving.",
      ),
      q(
        "Which of these is an inclusion need?",
        [
          "Picking up litter",
          "Planting trees",
          "Cleaning toilets",
          "Students who are lonely, new or left out",
        ],
        3,
        "Inclusion needs involve students who feel lonely, new or excluded.",
      ),
      q(
        "Why does the module encourage working with peers on service actions?",
        [
          "Because working alone is forbidden",
          "Because each person brings different gifts, multiplying impact",
          "So that others can do all the work",
          "To gain popularity",
        ],
        1,
        "Teams combine different gifts and achieve more together.",
      ),
    ],
    exam: [
      q(
        "A student helps clean the classroom only when the teacher is present and stops when the teacher leaves. What does this show?",
        [
          "Seeking applause rather than true service",
          "True service",
          "Strong empathy",
          "Leadership",
        ],
        0,
        "True service continues even when no one is watching.",
      ),
      q(
        "After tutoring younger students for a term, Peter discovers he is patient and enjoys teaching. Which concept does this illustrate?",
        ["Seeking applause", "Spotting needs", "Service shapes the server", "Peer pressure"],
        2,
        "Serving others helps the server grow and discover new strengths.",
      ),
      q(
        "Which would be the best first step in planning a student service action?",
        [
          "Asking for a reward",
          "Starting without a plan",
          "Waiting for teachers to organise everything",
          "Identifying a clear need you want to address",
        ],
        3,
        "A service plan begins with a clear need, then sets goals, activities, roles, resources and a timeline.",
      ),
      q(
        "Which example best shows spotting a need with \"service eyes\"?",
        [
          "Walking past litter without noticing",
          "Noticing that several classmates struggle with maths and suggesting a study group",
          "Ignoring a lonely new student",
          "Complaining about the school compound",
        ],
        1,
        "Spotting needs means noticing what others overlook and thinking about how to help.",
      ),
    ],
  },

  "PURP 303": {
    lessons: [
      lesson({
        inPractice: [
          "A student who fails an exam reviews mistakes, asks for help and performs better next time.",
          "A student who loses a parent channels grief into helping others facing loss.",
          "An athlete who loses a match trains harder and improves.",
        ],
        practice: "Write about a difficult experience you have faced. Describe how you responded, what you learned and how you could \"bounce forward\" even further from it now.",
      }),
      lesson({
        inPractice: [
          "Passive endurance: struggling silently in a subject for the whole year.",
          "Active resilience: asking the teacher for extra help and forming a study group.",
          "Active resilience: talking to a trusted adult when family problems are affecting your studies.",
        ],
        practice: "Think of a current challenge. Write what passive endurance would look like and what active resilience would look like. Choose one active step and take it this week.",
      }),
      lesson({
        inPractice: [
          "After a poor test result, identifying which topics you struggled with and focusing on them.",
          "After being dropped from a team, asking the coach how to improve.",
          "After a broken friendship, reflecting on what you can learn about relationships.",
        ],
        practice: "Choose a recent setback. Answer the four questions: what happened, why, what I can learn and what I will do differently. Then write one sentence that describes the setback as feedback rather than a label.",
      }),
      lesson({
        inPractice: [
          "Positive self-talk: replacing \"I'm useless\" with \"I'm still learning, and I can improve.\"",
          "Adaptable planning: changing your study plan when an unexpected event takes up your time.",
          "Healthy routines: sleeping enough and exercising, especially during exam periods.",
        ],
        practice: "Rate yourself from 1 to 5 on each pillar: purpose, self-talk, planning, routines and mentors. Choose the two lowest and write one action to strengthen each over the next two weeks.",
      }),
      lesson({
        inPractice: [
          "Refusing to cheat during a stressful exam period, even when others are.",
          "Talking to a counsellor or mentor during a difficult family season.",
          "Keeping your goals written somewhere visible to remind you why you keep going.",
        ],
        practice: "Describe a challenge you have faced or observed. Explain how resilience, using the pillars and anchors from this module, could help someone respond to it constructively. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does the module define resilience?",
        [
          "Never facing problems",
          "Recovering from adversity and moving forward with wisdom, courage and renewed focus",
          "Pretending difficulties do not hurt",
          "Avoiding all challenges",
        ],
        1,
        "Resilience is bouncing forward, not avoiding difficulty.",
      ),
      q(
        "What is the difference between active resilience and passive endurance?",
        [
          "Active resilience combines patience with problem-solving and asking for help; passive endurance simply puts up with problems",
          "They are the same",
          "Passive endurance is always better",
          "Active resilience means never being patient",
        ],
        0,
        "Active resilience looks for solutions; passive endurance waits for problems to pass.",
      ),
      q(
        "How should setbacks be viewed, according to the module?",
        [
          "As permanent labels",
          "As proof of failure",
          "As reasons to give up",
          "As temporary feedback for learning and growth",
        ],
        3,
        "Failure is an event, not an identity.",
      ),
      q(
        "Which of these is one of the five pillars of student resilience?",
        ["Popularity", "Avoiding mentors", "Positive self-talk", "Ignoring routines"],
        2,
        "The pillars are clear purpose, positive self-talk, adaptable planning, healthy routines and trusted mentors.",
      ),
      q(
        "What does \"staying anchored under pressure\" involve?",
        [
          "Protecting your values and aspirations during stressful seasons",
          "Giving up goals during difficult times",
          "Compromising values to reduce stress",
          "Avoiding all support",
        ],
        0,
        "Anchors such as purpose, values and relationships keep you steady under pressure.",
      ),
    ],
    exam: [
      q(
        "Esther struggles in mathematics but says nothing and hopes things will improve. Which response would show active resilience?",
        [
          "Continuing to struggle silently",
          "Dropping mathematics",
          "Asking the teacher for help and joining a study group",
          "Blaming the teacher",
        ],
        2,
        "Active resilience seeks solutions and help rather than only enduring.",
      ),
      q(
        "After failing a test, a student says, \"I'm a failure.\" Which reframe best reflects PURP 303?",
        [
          "\"I failed this test, and it shows me what I need to work on.\"",
          "\"I will never succeed.\"",
          "\"Tests don't matter.\"",
          "\"It's someone else's fault.\"",
        ],
        0,
        "Treating failure as feedback rather than a label turns setbacks into lessons.",
      ),
      q(
        "During exams, a student stops sleeping well, skips meals and stops exercising. Which pillar of resilience is weakening?",
        ["Clear purpose", "Trusted mentors", "Adaptable planning", "Healthy routines"],
        3,
        "Healthy routines give physical and emotional strength, especially during stressful seasons.",
      ),
      q(
        "A student facing family conflict is tempted to join friends in harmful behaviour to cope. What does the module recommend?",
        [
          "Joining friends to forget the problem",
          "Staying anchored to values and reaching out to trusted adults for support",
          "Keeping everything secret",
          "Abandoning goals until the conflict ends",
        ],
        1,
        "Under pressure, anchors such as values and supportive relationships keep students steady.",
      ),
    ],
  },

  "PURP 304": {
    lessons: [
      lesson({
        inPractice: [
          "A student remembered by teachers for always helping others in class.",
          "A senior student who made younger students feel welcome and safe.",
          "A student whose honesty set a standard for the whole class.",
        ],
        practice: "Imagine your final day at school. Write what you hope classmates and teachers will say about you. Then write one habit you can start now to build that legacy.",
      }),
      lesson({
        inPractice: [
          "Personal success: scoring top marks in an exam.",
          "Positive legacy: helping three struggling classmates pass the same exam.",
          "Combining both: becoming head of a club and training younger members to lead after you.",
        ],
        practice: "Write two lists: successes I hope to achieve and differences I hope to make in others. Choose one item from the second list and take a step towards it this week.",
      }),
      lesson({
        inPractice: [
          "Integrity: refusing to cheat even when others do.",
          "Reliability: always completing your share of group work on time.",
          "Uplifting others: mentoring a younger student in your club or dormitory.",
        ],
        practice: "Rate yourself from 1 to 5 on each brick: integrity, kindness, reliability, service and uplifting others. Choose one brick to strengthen and write three actions for the next two weeks.",
      }),
      lesson({
        inPractice: [
          "Starting a peer tutoring club that continues after you graduate.",
          "Planting trees in the school compound that future students will enjoy.",
          "Creating a tradition of welcoming and supporting new students.",
        ],
        practice: "Identify one way you could leave your school better than you found it. Write the idea, who you would involve and how you would make sure it continues after you leave.",
      }),
      lesson({
        inPractice: [
          "Writing a short legacy statement and reading it at the start of each week.",
          "Checking at the end of each day: did my actions match my legacy statement?",
          "Making one small change each week to close a gap.",
        ],
        practice: "Describe the legacy you would like to leave at school and in life. Then identify three specific actions you can begin taking now to build that legacy. This forms your module output.",
      }),
    ],
    quiz: [
      q(
        "How does the module describe legacy?",
        [
          "Something that only matters at the end of life",
          "The lasting positive difference you leave in others, built daily through habits",
          "Only the awards you win",
          "Something only famous people have",
        ],
        1,
        "Legacy is built daily, not created at the end of life.",
      ),
      q(
        "What is the difference between personal success and a positive legacy?",
        [
          "Success is what you achieve for yourself; legacy is the positive difference you plant in others",
          "They are the same",
          "Legacy is only about money",
          "Success always lasts longer than legacy",
        ],
        0,
        "Success can be forgotten; the difference made in others continues through them.",
      ),
      q(
        "Which list shows the five bricks of a good legacy?",
        [
          "Fame, wealth, beauty, power and status",
          "Grades, trophies, titles, phones and clothes",
          "Speed, strength, competition, popularity and luck",
          "Integrity, kindness, reliability, service and uplifting those who come after you",
        ],
        3,
        "These five qualities build a strong, lasting legacy.",
      ),
      q(
        "Which is an example of leaving your school better than you found it?",
        [
          "Starting a peer tutoring club that continues after you graduate",
          "Littering the compound",
          "Ignoring new students",
          "Focusing only on your own grades",
        ],
        0,
        "Practical legacies benefit future students long after you leave.",
      ),
      q(
        "What does aligning today's choices with tomorrow's memory involve?",
        [
          "Waiting until adulthood to think about legacy",
          "Ignoring daily behaviour",
          "Regularly checking whether daily actions match the legacy you want to leave",
          "Copying someone else's legacy",
        ],
        2,
        "Honest reflection and small changes close the gap between behaviour and desired legacy.",
      ),
    ],
    exam: [
      q(
        "A top-performing student never helps classmates and is often unkind. What does PURP 304 suggest about her legacy?",
        [
          "Her grades guarantee a strong legacy",
          "Legacy is only about academic success",
          "Her personal success is real, but her legacy is weak without kindness and service",
          "Kindness does not affect legacy",
        ],
        2,
        "Success and legacy are different. Legacy depends on the positive difference planted in others.",
      ),
      q(
        "Which action is most likely to create a lasting school legacy?",
        [
          "Winning a single award",
          "Creating a welcome programme for new students that continues every year",
          "Being popular",
          "Owning expensive items",
        ],
        1,
        "Legacies that keep working after you leave benefit future generations of students.",
      ),
      q(
        "A student wants to be remembered as reliable but often misses group deadlines. What should he do?",
        [
          "Identify the gap and make specific changes to meet commitments consistently",
          "Ignore the gap",
          "Change his legacy goal",
          "Wait until next year",
        ],
        0,
        "Aligning choices with legacy means closing gaps through specific actions.",
      ),
      q(
        "Why should students think about legacy early?",
        [
          "Because legacy is decided by luck",
          "Because only young people have legacies",
          "Because legacy is unimportant later",
          "Because the habits formed now shape the rest of their lives",
        ],
        3,
        "Habits of kindness, integrity and service built at school carry into adulthood.",
      ),
    ],
  },

  "PURP 305": {
    lessons: [
      lesson({
        inPractice: [
          "Addition: helping a classmate with homework.",
          "Multiplication: teaching a classmate how to study effectively, so they can help others too.",
          "Multiplication: training younger club members so the club keeps growing after you leave.",
        ],
        practice: "Write one way you currently add value to others. Then write how you could turn it into multiplication, by equipping someone else to do the same.",
      }),
      lesson({
        inPractice: [
          "Teaching a friend a note-taking method that helped you.",
          "Sharing what you learned about purpose with a younger sibling.",
          "Giving a classmate kind, specific feedback on their presentation.",
        ],
        practice: "Choose one skill or lesson you have learned that could help someone else. Write who you will share it with, how you will share it and when. Do it this week.",
      }),
      lesson({
        inPractice: [
          "Publicly thanking teammates after a group project succeeds.",
          "Recommending a talented but shy classmate for a school role.",
          "Celebrating a friend's achievement without feeling jealous.",
        ],
        practice: "Think of someone whose strengths deserve recognition. This week, find a way to celebrate or create an opportunity for them, such as praising them publicly, recommending them or inviting them to lead.",
      }),
      lesson({
        inPractice: [
          "Helping a younger sibling with homework and talking with them about their goals.",
          "Showing a new student around the school and introducing them to friends.",
          "Encouraging a classmate who lacks confidence to try out for a club or team.",
        ],
        practice: "Identify one person who could benefit from your mentorship: a sibling, new student or classmate. Write how you will support them over the next month, including how often you will meet or check in.",
      }),
      lesson({
        inPractice: [
          "Starting a purpose club or discussion group at school.",
          "Encouraging classmates to set goals and support each other.",
          "Sharing stories of students who have made a positive difference.",
        ],
        practice: "Develop a simple plan showing how you will help at least one other person recognise and develop their potential: who, what you will share, how often and how you will know they are growing. This forms your module output and Level 3 capstone.",
      }),
    ],
    quiz: [
      q(
        "What is the difference between addition and multiplication in this module?",
        [
          "Addition is doing good yourself; multiplication is equipping others to do good",
          "They mean the same thing",
          "Multiplication is only about mathematics",
          "Addition creates more impact than multiplication",
        ],
        0,
        "Multiplication grows impact through the people you equip.",
      ),
      q(
        "What does constructive feedback involve?",
        [
          "Only pointing out mistakes",
          "Mocking someone's work",
          "Pointing out strengths and areas for growth kindly and honestly",
          "Saying everything is perfect",
        ],
        2,
        "Constructive feedback helps people improve with kindness and honesty.",
      ),
      q(
        "What is a shared victory?",
        [
          "Success achieved alone",
          "Success where only the leader is recognised",
          "Winning by defeating friends",
          "Success achieved together, where everyone's strengths are recognised",
        ],
        3,
        "Shared victories celebrate the contributions of many people.",
      ),
      q(
        "What does a peer mentor need most, according to the module?",
        [
          "All the answers",
          "To care, be reliable and share what they have learned",
          "A formal title",
          "To be the oldest student",
        ],
        1,
        "Peer mentors succeed through care, reliability and willingness to share.",
      ),
      q(
        "How is a culture of purpose built?",
        [
          "Through shared values, habits and stories spreading from person to person",
          "Through one person working alone",
          "Through rules only",
          "Through competition between students",
        ],
        0,
        "Individual growth becomes a ripple effect that transforms communities.",
      ),
    ],
    exam: [
      q(
        "Kevin helps classmates with maths every week. How could he move from addition to multiplication?",
        [
          "Stop helping classmates",
          "Help only his best friends",
          "Teach a group of classmates how to tutor others in maths",
          "Do their homework for them",
        ],
        2,
        "Multiplication equips others to help, expanding the impact.",
      ),
      q(
        "After a successful group project, the group leader thanks each member publicly for their contribution. What does this show?",
        ["An individual trophy mindset", "Seeking applause", "Manipulation", "Celebrating a shared victory"],
        3,
        "Recognising everyone's strengths creates shared victory and builds the team.",
      ),
      q(
        "Which example best demonstrates peer mentorship?",
        [
          "Showing a new student around and checking on them regularly during their first term",
          "Ignoring a struggling classmate",
          "Competing with younger students",
          "Helping only when rewarded",
        ],
        0,
        "Peer mentors support others consistently as they settle in and grow.",
      ),
      q(
        "Why is multiplication described as the highest level of purpose in this programme?",
        [
          "Because it brings personal fame",
          "Because it moves beyond what one person can do alone to what many can do together",
          "Because it requires no effort",
          "Because it replaces personal growth",
        ],
        1,
        "Multiplication creates impact far larger than any one person could achieve alone.",
      ),
    ],
  },
};
