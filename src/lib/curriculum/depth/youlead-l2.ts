import type { LessonDepth } from "../types";
import { depth } from "../content/helpers";

/** YouLead! · Level 2: Actions Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_DEPTH_2: Record<string, LessonDepth[]> = {
  "YL 201": [
    depth({
      deeper:
        "Questions act like a torch in a dark room: they light up some things and leave others in shadow. \"Why me?\" lights up unfairness and blame. \"What can I do?\" lights up options and resources. Leaders also use questions to lead others. Instead of giving instructions, they ask, \"What do you think we should do?\" or \"What would make this better?\" Such questions build ownership and reveal ideas that would otherwise stay hidden. Good questions are often more powerful than good answers.",
      story:
        "Brian lost his job when the factory where he worked closed. For weeks he asked, \"Why did this happen to me?\" and felt more hopeless each day. A friend challenged him to ask different questions: \"What skills do I have? Who needs them? What can I learn this month?\" Brian listed his skills in machine repair, visited three small workshops and offered to fix equipment for a fee. Within two months, he was earning more than before. His circumstances had not changed first; his questions had. What question are you asking that keeps you stuck?",
      tool: {
        name: "Question swap",
        steps: [
          "Notice a victim question you are asking, such as \"Why is this so unfair?\"",
          "Write it down, then write an empowering version: \"What is within my control here?\"",
          "Answer the empowering question with at least three options.",
          "Choose one option and act on it within 24 hours.",
        ],
      },
      pitfalls: [
        "Using empowering questions to deny real injustice. Name injustice honestly, then ask what you can do.",
        "Asking empowering questions without acting on the answers. Questions should lead to action.",
        "Asking others \"Why did you do that?\" in a blaming tone. Ask \"What happened?\" to invite honesty.",
      ],
      discussion: [
        "What victim questions do young people in our community commonly ask?",
        "Share an empowering question that changed how you responded to a challenge.",
        "How could leaders use questions instead of instructions to build ownership in a team?",
      ],
    }),
    depth({
      deeper:
        "The knowing-doing gap grows wider under pressure: when we are tired, afraid, tempted or surrounded by people who do not share our values. Closing it requires three things: clarity (knowing exactly what your values mean in practice), preparation (deciding in advance how you will act in likely pressure situations) and support (people who share your values and will hold you accountable). Leaders who close this gap become trusted, because others know their values will not bend under pressure.",
      story:
        "Halima worked in procurement at a district office. A supplier offered her a \"thank you\" envelope to approve an inflated invoice. She had prepared for this moment: she had written \"honesty\" as a non-negotiable and decided she would always say, \"I can't accept this, and I'll need to report it.\" She did exactly that. Her supervisor supported her, and the supplier was blacklisted. Some colleagues mocked her, but her reputation for integrity later earned her a promotion. Which value of yours is most likely to be tested this year?",
      tool: {
        name: "Pressure rehearsal",
        steps: [
          "Name one non-negotiable value.",
          "Describe a realistic pressure situation where it might be tested.",
          "Write the exact words you will say and the action you will take.",
          "Rehearse it with a peer or accountability partner until it feels natural.",
        ],
      },
      pitfalls: [
        "Assuming you will do the right thing without preparation. Pressure weakens good intentions.",
        "Choosing too many non-negotiables. Focus on three that truly matter.",
        "Judging others harshly while excusing your own gaps. Start with yourself.",
      ],
      discussion: [
        "Where is the knowing-doing gap widest for young people in our community?",
        "Share a time when you acted on your values under pressure. What helped?",
        "What pressure situation would you like to rehearse with the roundtable?",
      ],
    }),
    depth({
      deeper:
        "Time, energy and money are the three main resources every leader manages. Each one reveals your true priorities. Many young people find their money disappears on small, daily expenses and their time on scrolling and socialising, leaving little for learning, saving or building. Aligning resources with priorities starts with honest tracking, followed by deliberate choices: paying yourself first through saving, scheduling priorities before free time and protecting your best energy for your most important work.",
      story:
        "Sharon said her priority was to start a hair salon, but each month her money went on airtime, outings and clothes. Her accountability partner suggested she track every shilling for a month. Sharon was shocked to see she spent UGX 150,000 on data and outings. She cut that by half, saved the difference in her VSLA group and spent two evenings a week learning new styles from an experienced stylist. A year later, she opened a small salon. What would your bank statement and calendar say your priorities are?",
      tool: {
        name: "Resource reality check",
        steps: [
          "Track your time, money and energy for seven days.",
          "Sort your spending and hours into three groups: priorities, necessities and distractions.",
          "Choose one distraction to reduce and redirect that resource to a priority.",
          "Review weekly with your accountability partner.",
        ],
      },
      pitfalls: [
        "Claiming priorities you never fund with time or money. Resources reveal real priorities.",
        "Cutting all enjoyment. Rest and fun are part of a healthy life; just keep them in proportion.",
        "Waiting for more income before managing money well. Good habits start with small amounts.",
      ],
      discussion: [
        "What did your resource tracking reveal about your real priorities?",
        "Which resource is hardest for you to manage: time, energy or money?",
        "How could savings groups or peers help young people align money with priorities?",
      ],
    }),
    depth({
      deeper:
        "Thoughts often run automatically, shaped by past experiences, culture and repetition. Some are helpful; others are distorted. Common distortions include all-or-nothing thinking (\"If I'm not perfect, I'm a failure\"), mind-reading (\"They think I'm stupid\") and catastrophising (\"This will ruin everything\"). Leaders learn to catch these thoughts, test them against evidence and replace them with accurate, constructive ones. This is not wishful thinking; it is clear thinking, and it leads to wiser actions.",
      story:
        "Before every presentation at work, Kenneth thought, \"Everyone will see I don't know what I'm doing.\" His hands shook, and he avoided opportunities to present. His mentor asked him to test the thought: What evidence supports it? What evidence contradicts it? Kenneth realised colleagues had often praised his ideas. He replaced the thought with \"I know my material, and I'm improving each time.\" He volunteered to present at the next meeting. It went well. What thought is holding you back?",
      tool: {
        name: "Thought test",
        steps: [
          "Catch: write down the thought that is affecting your action.",
          "Test: list the evidence for and against it.",
          "Replace: write a more accurate, constructive thought.",
          "Act: take one action based on the new thought.",
        ],
      },
      pitfalls: [
        "Believing every thought is true. Thoughts are not facts; test them.",
        "Replacing negative thoughts with unrealistic positive ones. Aim for accurate thoughts.",
        "Feeding your mind with constant negativity. What you consume shapes what you think.",
      ],
      discussion: [
        "What negative thought patterns are common among young people?",
        "Share a thought you tested and replaced. What changed?",
        "How does what you watch, read and listen to affect your thoughts?",
      ],
    }),
    depth({
      deeper:
        "Every action is shaped by four internal filters: the questions you ask, the values you hold, the priorities you set and the thoughts you think. Usually these filters work unseen. The roundtable makes them visible. By mapping a real decision through all four, you discover which filter had the most influence and which one led you astray. Peers often notice patterns you cannot see yourself. Over time, this practice builds the self-awareness needed to make wiser decisions automatically.",
      story:
        "In a YouLead! roundtable in Masaka, Joseph mapped his recent decision to borrow money from a lender to buy a motorcycle. Questions: he had asked, \"How can I look successful?\" Values: he valued independence but also financial responsibility. Priorities: his savings plan had been ignored. Thoughts: \"I'll figure out repayments later.\" Peers helped him see that the questions and thoughts had overridden his values. He renegotiated the loan, made a repayment plan and asked his accountability partner to check monthly. Which filter most influences your decisions?",
      tool: {
        name: "Four-filter decision map",
        steps: [
          "Write a recent decision in the centre of a page.",
          "Draw four boxes around it: questions, values, priorities and thoughts.",
          "In each box, write what influenced your decision.",
          "Circle the filter that had the most influence, and choose one filter to strengthen before the next session.",
        ],
      },
      pitfalls: [
        "Mapping only decisions that went well. Learn most from those that went badly.",
        "Judging peers' decisions. Help them see their filters; do not condemn their choices.",
        "Mapping without committing to change. End with one filter to strengthen.",
      ],
      discussion: [
        "Which filter most influenced the decision you mapped?",
        "What patterns do you notice across the decisions shared in this roundtable?",
        "Which filter will you strengthen before the next session, and how?",
      ],
    }),
  ],
  "YL 202": [
    depth({
      deeper:
        "\"As iron sharpens iron, so one person sharpens another.\" Iron-sharpening friends challenge you to grow, tell you hard truths and celebrate your progress. Draining friends pull you towards compromise, mock your goals or only call when they need something. Most friendships are mixed, but leaders choose their closest circle carefully. Setting boundaries, such as declining certain invitations or limiting time with some people, is not unkind; it protects your purpose. You can still be kind to everyone while choosing whom you allow closest.",
      story:
        "Peter's friends spent every weekend drinking at a trading centre. He wanted to build a carpentry business but kept wasting Saturdays. He joined a youth business club where members shared ideas and checked each other's progress. He still greeted his old friends but declined most weekend invitations. Within a year, he had five regular clients. One old friend later asked to join the club. Peter said, \"I didn't abandon my friends. I chose a direction, and some of them followed.\" Who sharpens you?",
      tool: {
        name: "Friendship circles",
        steps: [
          "Draw three circles: inner, middle and outer.",
          "Place friends in the circle that matches how much influence you want them to have.",
          "Identify one iron-sharpening friendship to strengthen.",
          "Identify one boundary you need to set, and decide how to set it kindly.",
        ],
      },
      pitfalls: [
        "Cutting people off harshly. Boundaries can be set with kindness.",
        "Choosing only friends who agree with you. Iron-sharpening friends sometimes challenge you.",
        "Thinking you are immune to influence. Everyone becomes like the people they spend time with.",
      ],
      discussion: [
        "What makes a friend iron-sharpening rather than draining?",
        "What boundary do you need to set with a friend or group?",
        "How can you be an iron-sharpening friend to others?",
      ],
    }),
    depth({
      deeper:
        "Past experiences create mental shortcuts. A success can build confidence; a failure can create fear. Cultural messages, such as \"Girls don't lead\" or \"People from our village don't go to university\", can quietly limit ambition. These shortcuts were often useful once, but they may no longer serve you. Leaders examine their past honestly: which lessons to keep, which fears to challenge and which cultural messages to question. The past explains how you became who you are; it does not have to decide who you become.",
      story:
        "Agnes grew up hearing that women in her family did not start businesses; they married and supported their husbands' work. When she wanted to start a juice-processing business, she felt guilty and afraid. Her mentor helped her trace the fear to this family message. Agnes respected her family but decided the message did not have to define her. She started small, selling at the weekly market. Her mother eventually became her biggest customer and supporter. What message from your past is shaping your present?",
      tool: {
        name: "Past to present map",
        steps: [
          "List three experiences or messages from your past that still influence you.",
          "For each, write how it helps you and how it might limit you.",
          "Choose one limiting influence to challenge.",
          "Take one small action this week that goes against that limiting message.",
        ],
      },
      pitfalls: [
        "Blaming the past for everything. Your past explains you; your choices define you.",
        "Rejecting your culture entirely. Keep the wisdom; question the limits.",
        "Ignoring past successes. They are evidence of what you can do.",
      ],
      discussion: [
        "What cultural message has influenced your ambitions, positively or negatively?",
        "How has a past failure shaped your willingness to take risks?",
        "What past success could remind you of your capability?",
      ],
    }),
    depth({
      deeper:
        "Growth changes how we act. As we learn more about ourselves, we become aware of our triggers, strengths and blind spots. As we gain new skills, we have more options when facing problems. As we mature, we respond more calmly and wisely. Growth is not automatic with age; it requires intentional learning, reflection and feedback. Leaders seek growth deliberately, through reading, courses, mentors and honest reflection on their experiences.",
      story:
        "Five years ago, Charles would have shouted at staff when things went wrong at his restaurant. After attending a leadership course and working with a mentor, he learned to pause, ask questions and solve problems with his team. When a supplier delivered spoiled food before a big event, Charles calmly gathered his team, found an alternative supplier and turned the problem into a lesson about checking deliveries. His staff said he was like a different person. How has growth changed the way you act?",
      tool: {
        name: "Then and now reflection",
        steps: [
          "Think of a situation you handle differently now compared with five years ago.",
          "Write how you responded then and how you respond now.",
          "Identify what helped you grow: a lesson, a mentor, an experience or a course.",
          "Choose one area where you want to grow next, and plan how.",
        ],
      },
      pitfalls: [
        "Assuming growth happens automatically with age. It requires intention.",
        "Learning without reflecting. Reflection turns experience into wisdom.",
        "Comparing your growth with others'. Compare yourself with who you were.",
      ],
      discussion: [
        "How have you grown in the past few years?",
        "What has helped you grow most: people, experiences or learning?",
        "What area of growth would most improve your leadership now?",
      ],
    }),
    depth({
      deeper:
        "Unhealed pain often shows up in our actions as defensiveness, anger, withdrawal, control or mistrust. A harmless comment can trigger a strong reaction because it touches an old wound. Recognising this is the first step. Healing usually requires talking about the pain with someone trusted, such as a mentor, counsellor or faith leader, and sometimes professional help. When pain is processed, it can become a source of empathy, resilience and purpose. Many leaders serve most powerfully in areas where they once suffered.",
      story:
        "Moses often became angry when his supervisor gave him feedback. He realised this was linked to his father, who had harshly criticised him as a child. With a counsellor's help, he began to process that pain. Over time, he could receive feedback calmly. He also began mentoring young men who had grown up with harsh fathers, helping them build confidence. He said, \"My pain used to control me. Now it helps me understand others.\" How might your pain be influencing your actions?",
      tool: {
        name: "Pain to purpose path",
        steps: [
          "Notice: identify a strong reaction that seems bigger than the situation.",
          "Trace: ask, \"Where have I felt this before?\"",
          "Talk: share it with a trusted mentor, counsellor or faith leader.",
          "Transform: when you are ready, consider how this experience could help you support others.",
        ],
      },
      pitfalls: [
        "Ignoring pain and hoping it will go away. Unhealed pain affects actions.",
        "Using pain as an excuse for hurting others. Pain explains; it does not excuse.",
        "Rushing to use pain for purpose before healing. Seek support first.",
      ],
      discussion: [
        "How can unhealed pain show up in leadership?",
        "Who are safe people to talk with about pain in our community?",
        "How have you seen someone transform pain into purpose?",
      ],
    }),
    depth({
      deeper:
        "Friends, experiences, growth and pain often combine to create patterns of behaviour. A habit of avoiding conflict might come from a painful past, be reinforced by friends who avoid hard conversations and persist because you have not yet learned another way. In the roundtable, you share one pattern and explore its roots. This requires trust and confidentiality: what is shared in the roundtable stays in the roundtable. Listening with empathy, without judging or fixing, helps people feel safe to explore.",
      story:
        "In a YouLead! roundtable in Lira, Esther shared that she always said yes to every request, even when overwhelmed. Exploring the roots, she recognised that as a child she had felt valued only when helping. Her friends also relied on her heavily. She had never learned to say no. Peers listened without judging and shared similar patterns. Esther agreed to practise saying no once a week and to discuss it with her accountability partner. A month later, she felt less exhausted and more respected. What pattern would you like to understand?",
      tool: {
        name: "Pattern roots exploration",
        steps: [
          "Share: describe one pattern of behaviour you want to understand.",
          "Explore: consider how friends, experiences, growth and pain might contribute to it.",
          "Listen: peers respond with empathy and questions, not judgement or quick fixes.",
          "Commit: agree one constructive step with your accountability partner.",
        ],
      },
      pitfalls: [
        "Breaking confidentiality. What is shared in the roundtable stays there.",
        "Trying to fix others' problems quickly. Listen first and ask questions.",
        "Going deeper than is safe. If serious trauma arises, refer to a counsellor.",
      ],
      discussion: [
        "What pattern did you explore, and what roots did you discover?",
        "How did it feel to be listened to without judgement?",
        "What constructive step have you agreed with your accountability partner?",
      ],
    }),
  ],
  "YL 203": [
    depth({
      deeper:
        "What you talk about, and what you listen to, gradually shapes what you believe. Constant complaints breed cynicism. Gossip erodes trust. Outrage-driven media increases anger and fear. Constructive conversations, by contrast, focus on solutions, learning and possibilities. Leaders guard their conversations by redirecting complaints towards action, refusing to spread gossip and choosing media that informs and inspires. They also start conversations that move people forward: \"What could we do?\" and \"What have you been learning?\"",
      story:
        "Every lunch break, a group of young teachers at a school in Mbale complained about pay, students and the administration. One teacher, Annet, noticed that she left these conversations feeling hopeless. She began redirecting: \"What could we do about this?\" At first, colleagues were surprised. But soon the group started a teachers' savings club and organised extra lessons that improved results and earned them a bonus. Annet said, \"We had the same problems, but different conversations.\" What conversations shape your convictions?",
      tool: {
        name: "Conversation redirect",
        steps: [
          "Notice when a conversation becomes gossip, cynicism or complaint.",
          "Acknowledge the concern: \"That does sound frustrating.\"",
          "Redirect: \"What could we do about it?\" or \"What is within our control?\"",
          "If gossip continues, politely decline to participate or change the subject.",
        ],
      },
      pitfalls: [
        "Thinking listening to gossip is harmless. It shapes your view of others.",
        "Shutting down legitimate concerns. Acknowledge them, then redirect.",
        "Consuming media that feeds anger without informing you. Choose your inputs wisely.",
      ],
      discussion: [
        "What kinds of conversations most often drain your energy or hope?",
        "How can you redirect a complaining conversation without seeming judgemental?",
        "What media or content inspires you to act constructively?",
      ],
    }),
    depth({
      deeper:
        "Self-image is often built from labels given in childhood: \"the slow one\", \"the troublemaker\", \"the one who will never amount to much\". Labels like these can stick for decades. But self-image follows evidence. Every time you do something your old label says you cannot do, you create evidence for a new picture of yourself. That is why small wins matter so much: finishing a course, keeping a commitment or speaking up once in a meeting slowly rewrites the story you believe about yourself. Choose actions that give you evidence of who you are becoming.",
      story:
        "Kato grew up in a poor village and believed that scholarships were \"for children from rich families\". When a teacher encouraged him to apply for a national scholarship, he almost refused. His teacher said, \"Your background is not your limit.\" Kato applied, wrote honestly about his life and was awarded the scholarship. At university, he met many students from backgrounds like his. He realised the limit had been in his self-image, not his ability. What opportunity has your self-image stopped you from pursuing?",
      tool: {
        name: "Self-image audit",
        steps: [
          "Write three things you believe about yourself that limit you.",
          "For each, write evidence that challenges it.",
          "Write three true statements about your dignity and potential.",
          "Act on one: apply for an opportunity, ask for help or take a step you have been avoiding.",
        ],
      },
      pitfalls: [
        "Confusing humility with low self-image. Humility is honest; low self-image is distorted.",
        "Hiding weaknesses to look strong. Admitting them shows healthy self-image.",
        "Speaking to yourself harshly. Speak to yourself with the respect you would show a friend.",
      ],
      discussion: [
        "What beliefs about yourself have limited your choices?",
        "How can false pride damage leadership?",
        "What opportunity will you pursue that your old self-image would have avoided?",
      ],
    }),
    depth({
      deeper:
        "Habits follow a loop: a cue triggers a routine that delivers a reward. For example, boredom (cue) leads to scrolling (routine), which gives brief entertainment (reward). To change a habit, keep the cue and reward but change the routine: when bored, read a book or call a friend. Keystone habits, such as morning planning, regular exercise or daily reflection, have a ripple effect on other areas of life. Tracking a new habit daily for thirty days helps make it automatic.",
      story:
        "Every night, Juliet scrolled social media in bed for two hours, then woke up tired. She identified the cue (lying in bed bored) and the reward (relaxation). She replaced scrolling with reading a novel, keeping her phone charging in another room. After a month, she was sleeping better, reading two books a month and waking with energy. She then added a morning planning habit. Her productivity at work improved noticeably. What habit loop would you like to change?",
      tool: {
        name: "Habit loop redesign",
        steps: [
          "Identify a habit you want to change and its cue, routine and reward.",
          "Keep the cue and reward, but choose a new, healthier routine.",
          "Make the new routine easy and the old one harder, such as moving your phone.",
          "Track the new habit daily for thirty days.",
        ],
      },
      pitfalls: [
        "Trying to remove bad habits without replacing them. Replace the routine.",
        "Changing too many habits at once. Focus on one keystone habit.",
        "Giving up after a slip. Return to the new habit the next day.",
      ],
      discussion: [
        "What habit loop most affects your productivity or wellbeing?",
        "What keystone habit could have a ripple effect in your life?",
        "How can your accountability partner help you track a new habit?",
      ],
    }),
    depth({
      deeper:
        "The relationships we nurture shape our behaviour. Supportive relationships provide encouragement, honest feedback and accountability. Unhealthy relationships may enable bad habits or discourage growth. Healthy communication, which includes honesty, respect and active listening, keeps relationships strong. Mutual accountability, where people agree to check on each other's goals, helps both grow. Leaders invest intentionally in relationships at home, work and in the community, because these relationships will, in turn, shape them.",
      story:
        "Daniel and his wife argued frequently about money. They agreed to try a new approach: every Sunday evening, they sat down together for thirty minutes to review the week's spending, discuss upcoming expenses and share one appreciation for each other. At first it felt awkward, but soon the arguments decreased and they began saving together for a plot of land. Daniel said, \"Our relationship changed our finances, and our finances changed our relationship.\" Which relationship needs more intentional investment?",
      tool: {
        name: "Relationship check-in",
        steps: [
          "Choose one important relationship: family, work or friendship.",
          "Agree a regular time to talk, such as weekly.",
          "Share one appreciation, one concern and one goal each.",
          "Agree how you will support each other until the next check-in.",
        ],
      },
      pitfalls: [
        "Assuming relationships will stay strong without investment. They need regular care.",
        "Avoiding difficult conversations. Honest communication strengthens relationships.",
        "Expecting accountability from others without offering it. Make it mutual.",
      ],
      discussion: [
        "Which relationships most influence your actions?",
        "What makes accountability between friends or partners work well?",
        "Which relationship will you invest in more intentionally this month?",
      ],
    }),
    depth({
      deeper:
        "Conversations, self-image, habits and relationships often form a loop that reinforces itself. For example, conversations with cynical friends lower your self-image, which leads to habits of avoidance, which keep you close to the same friends. Positive loops work the same way. In the roundtable, you map one daily loop involving all four. Peers share how they changed negative loops. You then commit to changing one part of the loop, knowing that changing one part often shifts the whole loop.",
      story:
        "In a YouLead! roundtable in Hoima, Ronald mapped his loop: evenings with friends who complained about unemployment (conversation) made him feel hopeless (self-image), so he stopped applying for jobs (habit) and spent more time with the same friends (relationships). Peers shared how they had broken similar loops. Ronald chose to change one part: he joined a job-seekers' group that met twice a week. Within two months, his conversations, self-image and habits had all shifted, and he had found work. What loop could you change?",
      tool: {
        name: "Loop map",
        steps: [
          "Draw a circle with four points: conversations, self-image, habits and relationships.",
          "Describe how each point influences the next in one of your daily loops.",
          "Ask peers how they have changed a similar loop.",
          "Choose one point to change, and track that change for thirty days.",
        ],
      },
      pitfalls: [
        "Trying to change all four parts at once. Change one, and the loop shifts.",
        "Mapping only negative loops. Notice positive loops too, and strengthen them.",
        "Committing without tracking. Track your change for thirty days.",
      ],
      discussion: [
        "Which loop did you map, and where does it start?",
        "Which point in your loop is easiest to change?",
        "How will you and your accountability partner track your change?",
      ],
    }),
  ],
  "YL 204": [
    depth({
      deeper:
        "Listening happens at different levels. At the shallowest level, you listen in order to reply. Deeper, you listen to understand the content of what is said. Deeper still, you listen for the feelings and needs behind the words. Leaders also listen to silence: who in the room is not speaking, and why? Women, young people, minorities and people with less power are often the quietest in meetings, yet they may see problems others miss. Good leaders create safe ways for quieter voices to be heard, such as small groups, anonymous suggestions or one-to-one conversations.",
      story:
        "A youth group planned to build a football pitch for their village. Before starting, their leader, Grace, suggested asking the community what they needed most. Many young women said they needed a safe space to learn tailoring and hairdressing. Parents said they needed help with children's homework. The group adjusted their plans: they built a multipurpose space for skills training and homework clubs, with a small pitch beside it. Participation was far greater than expected. What might you learn if you listened before acting?",
      tool: {
        name: "Listen before you lead",
        steps: [
          "Before starting a project or decision, list the people affected.",
          "Ask them open questions: \"What do you need? What concerns you? What ideas do you have?\"",
          "Summarise what you heard and check you understood correctly.",
          "Adjust your plans based on what you learned, and tell people how their input shaped the decision.",
        ],
      },
      pitfalls: [
        "Assuming you know what people need. Ask them.",
        "Listening only to people who agree with you. Seek diverse voices.",
        "Interrupting or defending yourself when receiving feedback. Listen fully first.",
      ],
      discussion: [
        "When did you feel truly listened to? How did it affect you?",
        "Why do leaders often skip listening before acting?",
        "Whose voices are most often unheard in your community?",
      ],
    }),
    depth({
      deeper:
        "Young leaders face particular health risks. A culture of hustle praises working all night and never resting. Alcohol and other substances are often used to relieve stress. Mental health is still surrounded by stigma, with messages such as \"men don't cry\" or \"just pray harder\". Watch for warning signs of burnout: constant exhaustion, growing cynicism about the people you serve and feeling detached from work you once loved. Protect sleep as a non-negotiable, find healthy ways to relieve stress, and remember that seeking help from a counsellor or doctor is an act of strength and responsibility.",
      story:
        "Isaac was a passionate youth leader who worked long hours, slept little and often skipped meals. After a year, he became sick and exhausted, and had to step back from all his activities for two months. During his recovery, he learned to set a consistent bedtime, eat regular meals, exercise three times a week and talk to a counsellor when stress built up. When he returned, he led with more energy and patience than before. He said, \"Taking care of myself made me a better leader.\" How are you caring for your health?",
      tool: {
        name: "Leadership health check",
        steps: [
          "Rate yourself from 1 to 5 in four areas: sleep, nutrition, exercise and emotional wellbeing.",
          "Choose the lowest area.",
          "Set one small, specific goal to improve it this week, such as a fixed bedtime.",
          "If stress or sadness is building up, talk to someone you trust or a professional.",
        ],
      },
      pitfalls: [
        "Treating exhaustion as a badge of honour. Rest is part of good leadership.",
        "Ignoring emotional health. Talking about stress is a sign of strength.",
        "Making unrealistic health goals. Start small and build.",
      ],
      discussion: [
        "How does your health affect your leadership?",
        "What health habit is hardest for you to maintain?",
        "How can young leaders support each other's wellbeing?",
      ],
    }),
    depth({
      deeper:
        "Perspective is the lens through which you interpret events. The same situation, such as a rejection, a conflict or a setback, can be seen as a disaster or an opportunity, an attack or a misunderstanding, a dead end or a redirection. Leaders practise choosing growth-oriented perspectives by asking: \"How will this matter in five years?\", \"What might this be teaching me?\" and \"What might the other person be facing?\" Changing perspective does not change the facts, but it changes how you respond to them.",
      story:
        "When Ruth's business proposal was rejected by a funding programme, she was devastated. Her mentor asked her to look at it differently: \"What can you learn from the feedback? Is this a no, or a not yet?\" Ruth read the feedback carefully, improved her financial plan and applied to a different programme. She was accepted and later said the first rejection had made her proposal much stronger. She now sees rejections as redirections. What setback might look different from another perspective?",
      tool: {
        name: "Perspective shift",
        steps: [
          "Describe a frustrating situation in one sentence.",
          "Ask: \"How will this matter in five years?\"",
          "Ask: \"What might this be teaching me?\" and \"What might the other person be facing?\"",
          "Write a new interpretation and one action based on it.",
        ],
      },
      pitfalls: [
        "Using perspective to ignore real problems. Reframe, then address what needs fixing.",
        "Assuming the worst about others' intentions. Consider their pressures.",
        "Letting short-term emotions decide long-term actions. Step back first.",
      ],
      discussion: [
        "Share a setback that later turned out to be a redirection.",
        "How does perspective affect the way leaders handle conflict?",
        "What situation in your life needs a perspective shift right now?",
      ],
    }),
    depth({
      deeper:
        "Dreams are clear, inspiring pictures of the future you want to create. A vague dream, such as \"I want to be successful\", has little power. A clear dream, such as \"I want to run a poultry business that employs ten young people in my village within five years\", pulls you forward. It gives meaning to daily discipline and sacrifice. Dreams become powerful when written down, broken into practical steps and reviewed regularly. They also inspire others when shared, attracting support and partnerships.",
      story:
        "Fatuma dreamed of opening a nursery school in her village, where many children had no access to early education. She wrote her dream on a card and placed it above her bed. She broke it into steps: train as a teacher, save money, find a space and register the school. Each time she was tempted to spend her savings, she looked at her card. After four years, she opened her nursery school with twenty children. Today it has over a hundred. What dream pulls you forward?",
      tool: {
        name: "Dream to first year",
        steps: [
          "Write your dream clearly: what, where, for whom and by when.",
          "Break it into five major milestones.",
          "Plan the first year of practical steps towards the first milestone.",
          "Place your dream where you see it daily and review your progress monthly.",
        ],
      },
      pitfalls: [
        "Keeping dreams vague. Clear dreams pull you forward.",
        "Dreaming without planning. Dreams need practical steps.",
        "Keeping dreams secret from everyone. Sharing them with trusted people attracts support.",
      ],
      discussion: [
        "What is your dream, and how clearly can you describe it?",
        "What sacrifices are you willing to make for your dream?",
        "How can dreams inspire daily discipline?",
      ],
    }),
    depth({
      deeper:
        "Significant decisions benefit from listening, health, perspective and dreams working together. Listening ensures you hear others' wisdom. Good health ensures stress and fatigue are not clouding your judgement. Perspective helps you see the bigger picture. Dreams help you choose the option that moves you towards your future. In the roundtable, you present a significant decision, listen to peers' perspectives, check whether health or stress is affecting you and link your choice to your written dream. This lesson also prepares you for your Level 2 action record.",
      story:
        "In a YouLead! roundtable in Kabale, Collins presented a decision: whether to accept a job in Kampala or continue building his farming business at home. Peers listened and asked questions. He admitted he was exhausted and stressed, which made the city job seem like an escape. Looking at his written dream, to run a farm that employs young people in his district, he realised the city job would move him away from it. He decided to stay, rest and seek a mentor for his business. What significant decision could you bring to the roundtable?",
      tool: {
        name: "Decision roundtable",
        steps: [
          "Present: describe your decision and options in two minutes.",
          "Listen: peers share perspectives and ask questions while you listen without defending.",
          "Check: ask yourself whether health or stress is clouding your judgement.",
          "Link: choose the option that best fits your written dream, and agree next steps with your accountability partner.",
        ],
      },
      pitfalls: [
        "Making big decisions while exhausted. Rest first if possible.",
        "Listening only to confirm what you already want. Be open to other perspectives.",
        "Choosing options that move you away from your dream. Keep it in view.",
      ],
      discussion: [
        "What decision did you bring, and what perspectives helped you most?",
        "How did checking your health and stress affect your thinking?",
        "How does your decision connect to your written dream?",
      ],
    }),
  ],
};
