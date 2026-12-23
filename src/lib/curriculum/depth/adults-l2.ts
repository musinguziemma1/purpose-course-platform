import type { LessonDepth } from "../types";
import { depth } from "../content/helpers";

/** Purpose Program for Adults · Level 2: Intermediate – Purpose Discovery and Clarity. */
export const ADULTS_DEPTH_2: Record<string, LessonDepth[]> = {
  "PURP 201": [
    depth({
      deeper:
        "Purpose discovery usually passes through stages. First comes imitation: admiring others and trying to follow their paths. Then comes questioning: noticing that borrowed paths do not quite fit. Then comes exploration: experimenting, reflecting and paying attention to what energises and drains you. Finally comes clarity, which is rarely complete but becomes steadily sharper. Mentors and role models are valuable guides, but their paths are reference points, not templates. Your purpose must be discerned from your own gifts, story and convictions.",
      story:
        "Charles admired his uncle, a successful lawyer, and studied law to follow in his footsteps. He practised for eight years but felt drained. During a period of reflection, he noticed that the parts of his work he loved were mentoring young lawyers and explaining legal concepts to ordinary people. He began teaching part-time at a law school and running community legal-literacy sessions. He eventually became a full-time lecturer. He said, \"I spent years living my uncle's purpose. Now I'm living mine.\" Whose path have you been trying to follow?",
      tool: {
        name: "Energy audit",
        steps: [
          "For two weeks, note at the end of each day the moment you felt most energised and the moment you felt most drained.",
          "Look for patterns: what kinds of activities, people and settings energise you?",
          "Compare these patterns with paths you have admired in others.",
          "Write what the patterns suggest about your own purpose.",
        ],
      },
      pitfalls: [
        "Copying a mentor's path exactly. Learn from them, but discern your own.",
        "Expecting instant clarity. Discovery is a process.",
        "Ignoring what drains you. It is as informative as what energises you.",
      ],
      discussion: [
        "Whose path have you admired and tried to follow? How well did it fit?",
        "What patterns have you noticed in what energises and drains you?",
        "What stage of purpose discovery do you think you are in now?",
      ],
    }),
    depth({
      deeper:
        "Purpose often leaves clues in four places. Gifts are abilities you have naturally, often so easily that you take them for granted. Passions are activities and topics you return to again and again. Burdens are problems that trouble you deeply and will not let you go. Defining experiences are moments, often painful, that shaped your convictions. Each clue alone is incomplete, but together they point in a direction. Discovering purpose is like solving a puzzle: the picture emerges as you connect the pieces.",
      story:
        "Agnes listed her clues. Gifts: organising events and encouraging people. Passion: reading and education. Burden: girls dropping out of school because of early pregnancy. Defining experience: her own sister had dropped out at fifteen. Seeing these together, Agnes realised her purpose was connected to keeping girls in school. She started a mentoring programme for teenage girls in her parish, organising monthly sessions with role models. Within three years, the programme had expanded to five schools. What do your clues point to?",
      tool: {
        name: "Four clues map",
        steps: [
          "Draw four boxes: gifts, passions, burdens and defining experiences.",
          "Fill each box with at least three items.",
          "Draw lines between items that connect across boxes.",
          "Write one sentence describing the direction your connected clues point towards.",
        ],
      },
      pitfalls: [
        "Overlooking gifts because they come easily. Easy for you may be hard for others.",
        "Avoiding burdens because they are uncomfortable. They often point to calling.",
        "Ignoring painful experiences. They frequently shape purpose.",
      ],
      discussion: [
        "Which of the four clues is clearest in your life?",
        "What burden troubles you that you cannot shake?",
        "How has a defining experience shaped your convictions?",
      ],
    }),
    depth({
      deeper:
        "External expectations come from many sources: parents who hope you will follow a respected career, cultural norms about what men and women should do, peers whose lifestyles set a standard and social media that constantly displays others' success. These voices often come from love or genuine concern, and some carry wisdom. But when they override your calling, you may build a life that looks good but feels empty. Honouring others respectfully while following your authentic calling requires courage, clarity and often careful communication.",
      story:
        "Daniel's parents, who had sacrificed greatly for his education, expected him to become a doctor. He felt called to agriculture and dreamed of modernising farming in his home district. He feared disappointing them. He prepared carefully: he researched successful agribusinesses, wrote a clear plan and explained to his parents how his work would honour their sacrifice by creating jobs and food security. They were hesitant but agreed to support a two-year trial. Today, his farm employs twenty people, and his parents proudly show visitors around. How are external expectations shaping your choices?",
      tool: {
        name: "Whose voice is this?",
        steps: [
          "List the major expectations you feel about your life direction.",
          "Next to each, write whose voice it comes from: parents, culture, peers, media or yourself.",
          "Ask: \"Does this expectation align with my gifts, burdens and convictions?\"",
          "For expectations that conflict with your calling, plan a respectful conversation or decision.",
        ],
      },
      pitfalls: [
        "Rejecting all family advice. Some expectations carry genuine wisdom.",
        "Living entirely to please others. It can lead to an empty life.",
        "Making major changes without communication. Explain your decisions respectfully.",
      ],
      discussion: [
        "Which external expectations most influence your choices?",
        "How can we honour family while following our own calling?",
        "Share a time when you chose your calling over others' expectations. What happened?",
      ],
    }),
    depth({
      deeper:
        "Strengths become purpose when they are pointed at real needs. Many talented people never find purpose because their gifts remain self-focused, and many caring people feel frustrated because they lack the skills to help effectively. The sweet spot is where your strengths meet a need you care about. Finding it requires looking outward: noticing problems in your family, workplace and community, and asking where your particular gifts could make a difference. Small experiments, such as volunteering and offering your skills, help test fit.",
      story:
        "Paul was an IT professional who noticed that many small businesses in his town struggled to reach customers. He also cared about youth unemployment. He started a weekend programme teaching young people to build simple websites and social media pages for local businesses. The businesses grew, the youth earned income and Paul found deep satisfaction. He said, \"My skills were always useful. They became purposeful when I pointed them at a need I cared about.\" Where could your strengths meet a real need?",
      tool: {
        name: "Strengths meet needs",
        steps: [
          "List your top five strengths and skills.",
          "List five needs you see in your family, workplace or community.",
          "Draw lines connecting strengths to needs they could address.",
          "Choose one connection and design a small experiment to test it this month.",
        ],
      },
      pitfalls: [
        "Keeping strengths self-focused. Purpose emerges when strengths serve needs.",
        "Trying to solve needs you have no capacity for. Start where your strengths fit.",
        "Assuming you know needs without asking. Listen to those affected.",
      ],
      discussion: [
        "What needs in your community most move you?",
        "Which of your strengths could address one of those needs?",
        "What small experiment could help you test this connection?",
      ],
    }),
    depth({
      deeper:
        "How you practise these habits matters as much as whether you practise them. Journaling is most useful with consistent prompts, such as \"When did I feel most alive this week?\" and \"What frustrated me, and why?\", because consistent prompts make patterns visible. Feedback is most honest when the questions are specific: \"When have you seen me at my best?\" and \"What do you rely on me for?\" invite more useful answers than \"What do you think of me?\" In quiet reflection or prayer, pay attention to what keeps returning: a recurring burden, an idea you cannot shake or a person who keeps coming to mind may be a clue worth following.",
      story:
        "Florence began journaling every Sunday evening, writing about the moment she felt most alive and most drained that week. After three months, she read her entries and noticed a striking pattern: she felt most alive whenever she helped someone solve a family conflict. She asked five friends what they relied on her for; four mentioned her wisdom in relationships. She drew her life map and saw that her own parents' divorce had been a turning point. Clarity emerged: she enrolled in a family counselling course. Which clarity habit could you begin?",
      tool: {
        name: "Life map",
        steps: [
          "Draw a horizontal line representing your life from birth to now.",
          "Mark highs above the line and lows below it, with turning points labelled.",
          "For each, write what it taught you about yourself.",
          "Look for patterns and share your map with a trusted friend or your group.",
        ],
      },
      pitfalls: [
        "Doing clarity exercises once and stopping. Clarity comes through repetition.",
        "Journaling only about events. Write about feelings and insights too.",
        "Avoiding feedback. Trusted others often see what you cannot.",
      ],
      discussion: [
        "Which clarity habit works best for you?",
        "What patterns did your life map reveal?",
        "Whom could you ask for honest feedback about your strengths?",
      ],
    }),
  ],
  "PURP 202": [
    depth({
      deeper:
        "Potential is what you are capable of but have not yet done. Demonstrated capacity is what you have already proven. Many adults underestimate their potential because they judge themselves only by past achievements. But what you have done is the floor of your ability, not the ceiling. Potential is often revealed when circumstances demand more of you, when someone believes in you or when you deliberately stretch yourself. The question is not whether you have potential, but how much of it you will release.",
      story:
        "Rose had worked as a secretary for twenty years and never considered herself a leader. When her organisation's director fell ill, she was asked to manage operations temporarily. She was terrified but accepted. Over six months, she discovered abilities she had never known: negotiating with suppliers, motivating staff and solving complex problems. When the director returned, the board offered Rose a management role. She said, \"I didn't know what I could do until I had to do it.\" What potential might be dormant in you?",
      tool: {
        name: "Potential stretch",
        steps: [
          "List three things you have already proven you can do.",
          "For each, write what a next-level version might look like.",
          "Choose one stretch goal slightly beyond your current capacity.",
          "Take one step towards it this month and note what you discover about yourself.",
        ],
      },
      pitfalls: [
        "Judging potential only by past achievements. Past performance is a floor, not a ceiling.",
        "Waiting for circumstances to force growth. Stretch yourself deliberately.",
        "Comparing your potential with others'. Focus on your own growth.",
      ],
      discussion: [
        "When have you surprised yourself by doing more than you thought possible?",
        "What potential might others see in you that you have not explored?",
        "What stretch goal could you set this month?",
      ],
    }),
    depth({
      deeper:
        "Your inventory includes innate gifts (natural abilities), acquired skills (learned through education and experience), knowledge (what you understand) and opportunities (access to people, places and resources). Many people overlook skills they consider ordinary, such as speaking several languages, managing household budgets or mediating family disputes. Opportunities are also often overlooked: networks, community positions or timing. Taking inventory reveals the unique combination you carry, which no one else holds in quite the same way.",
      story:
        "When Joseph was asked to list his gifts, he wrote only \"good with numbers\". His wife added: \"You speak four languages, you know every farmer in the district, you understand cooperatives and you are trusted by elders.\" Seeing this fuller picture, Joseph realised he was uniquely positioned to help farmers organise marketing cooperatives. He started with one group, using his languages and relationships. Within five years, he was coordinating twelve cooperatives. He said, \"I was sitting on a treasure I didn't know I had.\" What might your inventory reveal?",
      tool: {
        name: "Personal inventory",
        steps: [
          "List innate gifts: what comes naturally to you?",
          "List acquired skills and knowledge: what have you learned through education and experience?",
          "List opportunities: networks, positions, resources and timing.",
          "Ask two people who know you well to add to each list, then identify your unique combination.",
        ],
      },
      pitfalls: [
        "Overlooking ordinary skills. They are often valuable.",
        "Ignoring opportunities. Networks and positions are part of your inventory.",
        "Completing inventory alone. Others see strengths you overlook.",
      ],
      discussion: [
        "What skills do you take for granted that others might value?",
        "What opportunities do you have that you have not fully used?",
        "What unique combination of gifts, skills and opportunities do you carry?",
      ],
    }),
    depth({
      deeper:
        "Barriers often disguise themselves as virtues. Fear calls itself prudence: \"I'm just being realistic.\" Comfort calls itself contentment: \"I'm grateful for what I have.\" Negativity calls itself honesty: \"I'm only saying what everyone thinks.\" Circumstances call themselves destiny: \"This is my lot in life.\" The real virtues exist, which is why the disguises work. One test helps tell them apart: genuine prudence plans a careful next step, while fear refuses any step. Genuine contentment is at peace while still growing, while comfort avoids growth altogether.",
      story:
        "Grace wanted to start a bakery but feared failure, felt comfortable in her steady job and believed she lacked capital. She addressed each barrier: she started by baking for neighbours on weekends to test the market, joined a savings group to build capital and took a short business course. When her weekend sales grew, she left her job with confidence. Her bakery now supplies three schools. She said, \"Every barrier looked like a wall until I found a door in it.\" Which barrier most restricts your potential?",
      tool: {
        name: "Barrier breakthrough plan",
        steps: [
          "Identify your main barrier: fear, comfort, negative attitude or circumstance.",
          "Write the specific way it limits you.",
          "Brainstorm three small ways to weaken or work around it.",
          "Choose one and act on it within a week.",
        ],
      },
      pitfalls: [
        "Waiting for barriers to disappear. Find ways through them.",
        "Treating internal barriers as external facts. Fear and comfort can be challenged.",
        "Facing circumstantial barriers alone. Collective action often helps.",
      ],
      discussion: [
        "Which barrier most restricts your potential?",
        "How have you overcome a barrier in the past?",
        "What collective resources, such as savings groups or networks, could help with circumstantial barriers?",
      ],
    }),
    depth({
      deeper:
        "Potential is liberated through three main channels. Continuous learning builds knowledge and skills through reading, courses and practice. Mentorship accelerates growth by providing guidance, feedback and wisdom from someone further along. Self-discipline ensures consistent effort, turning occasional bursts into steady progress. Together, these channels transform potential into capacity. None is quick; liberation happens over months and years of faithful practice. But the compounding effect is remarkable: small daily efforts become significant achievements over time.",
      story:
        "At 35, Peter wanted to become a project manager but lacked qualifications. He set aside thirty minutes every weekday morning to study, asked a senior project manager to mentor him monthly and tracked his progress in a notebook. After eighteen months, he passed a professional certification and was promoted. He continued the same routine and, five years later, was leading major projects. He said, \"Thirty minutes a day doesn't seem like much. Over five years, it changed my life.\" What daily practice could liberate your potential?",
      tool: {
        name: "Growth trio plan",
        steps: [
          "Learning: choose one skill and a daily or weekly study time.",
          "Mentorship: identify someone you respect and ask for a monthly conversation.",
          "Discipline: track your learning habit for six weeks.",
          "Review progress with your mentor and adjust your plan.",
        ],
      },
      pitfalls: [
        "Learning without applying. Practise what you learn.",
        "Waiting for a mentor to approach you. Ask respectfully.",
        "Expecting quick results. Liberation happens through consistent effort over time.",
      ],
      discussion: [
        "What skill would most liberate your potential?",
        "Who could you ask to mentor you?",
        "What daily habit could you commit to for the next six weeks?",
      ],
    }),
    depth({
      deeper:
        "Stewardship means treating your abilities as entrusted to you for a purpose beyond yourself. A steward develops abilities faithfully and uses them to serve others. This perspective changes motivation: growth is not only for personal success but preparation for those you are meant to serve. It also brings accountability: neglecting or misusing abilities is a failure of stewardship. Many people of faith see their gifts as given by God, to be used for the good of others. Responsible stewardship turns personal growth into community blessing.",
      story:
        "Esther was a gifted singer who earned good money performing at weddings. She began to feel her gift was meant for more. She started a free music programme for children in her neighbourhood, many of whom had no access to arts education. She continued performing but dedicated two afternoons a week to teaching. Several of her students went on to win national competitions, and one became a music teacher. She said, \"My voice was given to me. Teaching is how I give it back.\" How could your abilities serve others?",
      tool: {
        name: "Stewardship question",
        steps: [
          "List your main abilities.",
          "For each, ask: \"Who could benefit if I developed and shared this?\"",
          "Choose one ability and one group to serve.",
          "Plan a regular way to serve, and commit to developing that ability further.",
        ],
      },
      pitfalls: [
        "Using abilities only for personal gain. Stewardship includes service.",
        "Neglecting development. Stewards grow their abilities.",
        "Serving without boundaries. Sustainable stewardship includes rest.",
      ],
      discussion: [
        "How does seeing abilities as entrusted change your motivation?",
        "Who could benefit from one of your abilities?",
        "What would responsible stewardship of your gifts look like this year?",
      ],
    }),
  ],
  "PURP 203": [
    depth({
      deeper:
        "Legacy is often thought of as what we leave behind when we die: wealth, buildings or a famous name. But the most powerful legacies are the impressions we leave in people's lives: values passed on, encouragement given, character modelled. These are built daily, through small actions repeated over years. Every interaction is a legacy moment. This perspective makes legacy urgent and practical: the question is not what you will leave someday, but what you are building today.",
      story:
        "At her grandmother's funeral, Mary listened as dozens of people spoke. No one mentioned her grandmother's possessions. Instead, they spoke of the porridge she shared with hungry children, the prayers she offered for every family in the village and the way she encouraged young mothers. Mary realised her grandmother had built her legacy every single day. On the journey home, Mary asked herself, \"What will people say about me?\" She began calling her own grandchildren every week to encourage them. What legacy are you building today?",
      tool: {
        name: "Eulogy exercise",
        steps: [
          "Imagine your funeral. Write what you hope three people would say: a family member, a colleague and a friend.",
          "Compare these hopes with how you live now.",
          "Identify the biggest gap.",
          "Choose one daily action to close that gap.",
        ],
      },
      pitfalls: [
        "Thinking legacy is only for the wealthy or famous. Everyone builds a legacy.",
        "Postponing legacy-building to later life. It is built daily.",
        "Focusing on material legacy. Values and character outlast possessions.",
      ],
      discussion: [
        "Whose legacy has influenced your life most? How?",
        "What do you hope people will say about you?",
        "What daily action would best build the legacy you want?",
      ],
    }),
    depth({
      deeper:
        "Legacy is built through compounding: small choices repeated over time produce large results. A parent who gives children full attention at meals for twenty years shapes their sense of worth. A professional who keeps small promises builds a reputation for integrity. A leader who consistently prioritises people over convenience shapes an organisation's culture. Negative habits compound too: neglect, broken promises and misplaced priorities accumulate into a legacy of regret. The habits you practise today are writing the story others will tell.",
      story:
        "Two fathers in the same village had very different habits. One spent evenings drinking with friends and rarely spoke with his children. The other came home, ate with his family, helped with homework and talked about values. Twenty years later, the first father's children rarely visited him. The second father's children were successful, close to each other and brought their own children to visit him every weekend. Neither father had made one big decision; their daily habits had compounded. What are your daily habits compounding into?",
      tool: {
        name: "Habit compounding forecast",
        steps: [
          "List five daily habits you currently practise.",
          "For each, imagine its effect if repeated for twenty years.",
          "Circle habits that will produce a legacy you want, and cross out those that will not.",
          "Replace one negative habit with a positive one this month.",
        ],
      },
      pitfalls: [
        "Thinking small habits do not matter. They compound over time.",
        "Focusing only on big decisions. Daily habits shape legacy more.",
        "Waiting to change habits. The sooner you start, the more they compound.",
      ],
      discussion: [
        "What habit from a parent or mentor shaped your life?",
        "Which of your current habits will compound into a legacy you want?",
        "What habit will you change this month?",
      ],
    }),
    depth({
      deeper:
        "Recognition, such as titles, awards, applause and material wealth, is temporary. It fades when you leave a position, when the next achiever arrives or when circumstances change. Lasting contribution is different: lives changed, people developed and communities strengthened continue to bear fruit long after the contributor is gone. Leaders who seek recognition often hoard credit, focus on visible achievements and neglect developing others. Those who seek contribution share credit, invest in people and build things that outlast them.",
      story:
        "A businessman in Kampala built a large company and received many awards. But he made all decisions himself and trained no successors. When he died, the company collapsed within three years. Another businesswoman built a smaller company but invested in training her staff, shared ownership with key employees and funded scholarships. After she retired, her company continued to thrive, and her scholarship recipients became doctors, engineers and teachers. Which kind of legacy are you building?",
      tool: {
        name: "Recognition or contribution check",
        steps: [
          "List your main activities and achievements.",
          "For each, ask: \"Is this mainly for recognition or for lasting contribution?\"",
          "Identify one area where you could shift from recognition to contribution.",
          "Take one action, such as sharing credit, training someone or funding a cause.",
        ],
      },
      pitfalls: [
        "Seeking titles and awards as goals. They fade; contribution lasts.",
        "Hoarding credit. Sharing it builds others and your legacy.",
        "Building things that depend only on you. Develop others to continue the work.",
      ],
      discussion: [
        "What recognition have you received that has since faded?",
        "Who do you know whose contribution continues to bear fruit?",
        "How could you shift one area of your life from recognition to contribution?",
      ],
    }),
    depth({
      deeper:
        "The three pillars are most visible in moments of crisis. People rarely remember who attended their celebrations, but they never forget who showed up at the hospital, the funeral or the time they lost their job. Small, consistent rituals also create lasting memory: a weekly call to an ageing parent, an annual visit to a former teacher, a habit of writing notes of encouragement. What makes these investments memorable is that they are made when they are inconvenient. Showing up when it costs you something is what turns kindness into legacy.",
      story:
        "When Mr. Ochieng, a retired headteacher, turned seventy, former students organised a celebration. Over two hundred people came. They spoke of how he remembered their names years later (relationships), how he refused bribes for admissions (character) and how he paid fees for poor students from his own salary (service). Many were now leaders in their fields. One said, \"He built more than a school; he built us.\" Which pillar of remembrance do you most need to invest in?",
      tool: {
        name: "Three pillars investment",
        steps: [
          "Relationships: schedule regular one-to-one time with the people who matter most.",
          "Character: identify one area where integrity is tested and commit to it.",
          "Service: commit to one long-term act of service.",
          "Review your investment in all three pillars monthly.",
        ],
      },
      pitfalls: [
        "Neglecting relationships for work. People remember how you made them feel.",
        "Compromising character when it is costly. Those moments are remembered most.",
        "Serving occasionally rather than consistently. Long-term service leaves deeper marks.",
      ],
      discussion: [
        "Who do you remember for how they made you feel?",
        "Which pillar is strongest in your life? Which is weakest?",
        "What long-term service commitment could you make?",
      ],
    }),
    depth({
      deeper:
        "Wanting a legacy is not enough; it must be scheduled. Daily pressures, such as work, emergencies and distractions, easily crowd out legacy-building activities. Aligning today with tomorrow requires a clear legacy vision, regular reminders and specific habits built into your calendar. Quarterly reviews help check alignment and adjust. This turns legacy from a vague hope into a practical plan. Your Level 2 output, a written Personal Legacy Vision with Alignment Habits, makes this concrete.",
      story:
        "Charles wrote his legacy vision: \"I want to be remembered as a faithful husband, an engaged father and a mentor to young men.\" He placed it on his bathroom mirror. He added three legacy habits to his calendar: a weekly date with his wife, Saturday mornings with his children and monthly mentoring sessions with two young men. Each quarter, he reviewed how faithfully he had kept them. After a year, his wife said their marriage had never been stronger, and the young men he mentored had both found jobs. What legacy habits will you schedule?",
      tool: {
        name: "Legacy vision and habits",
        steps: [
          "Write a short legacy vision: \"I want to be remembered as...\"",
          "Place it where you will see it every morning.",
          "Add one or more legacy habits to your weekly calendar.",
          "Conduct a quarterly review to check alignment and adjust.",
        ],
      },
      pitfalls: [
        "Writing a vision without habits. Legacy must be scheduled.",
        "Forgetting your vision. Place it where you see it daily.",
        "Never reviewing progress. Quarterly reviews keep you aligned.",
      ],
      discussion: [
        "What does your legacy vision say?",
        "What legacy habits will you add to your calendar?",
        "How will you review your progress, and who will help you?",
      ],
    }),
  ],
  "PURP 204": [
    depth({
      deeper:
        "A purpose statement is a short, clear expression of your purpose that guides daily decisions. It serves three main functions. As a compass, it points you in the right direction when choices arise. As a filter, it helps you decide what to accept and decline. As an anchor, it steadies you during difficult seasons. Without a statement, purpose remains vague and easily crowded out. With one, you have a tool you can use every day to evaluate opportunities, set priorities and remember why you started.",
      story:
        "Annet was invited to join four committees in one month. Each seemed worthwhile, and she felt guilty saying no. She read her purpose statement: \"To use my gifts of teaching and encouragement to help young women lead with confidence.\" Only one committee, a girls' mentorship programme, fitted her statement. She accepted it and declined the others. A year later, she had made a real impact in that programme instead of spreading herself thin across four. She said, \"My statement gave me permission to say no.\" How might a purpose statement guide your decisions?",
      tool: {
        name: "Compass, filter, anchor",
        steps: [
          "Compass: before major decisions, ask, \"Which option moves me in the direction of my purpose?\"",
          "Filter: before accepting commitments, ask, \"Does this fit my purpose?\"",
          "Anchor: during difficult seasons, read your statement to remember why you started.",
          "Practise using your draft statement for these three functions this week.",
        ],
      },
      pitfalls: [
        "Writing a statement and filing it away. Use it daily.",
        "Feeling guilty when your statement leads you to say no. Saying no to good things allows yes to the best.",
        "Expecting a statement to answer every question. It guides; it does not dictate.",
      ],
      discussion: [
        "What decisions would a purpose statement have helped you make recently?",
        "How do you currently decide what to accept and decline?",
        "When might you need your statement as an anchor?",
      ],
    }),
    depth({
      deeper:
        "Each block should be backed by evidence from your life, not only by aspiration. If you write \"compassion\" under Who I am, you should be able to name times you acted with compassion when it cost you something. If you write \"teaching\" under What I bring, others should already come to you to learn. The block most adults find hardest is What I contribute, because it requires naming a specific group of people and a specific change. Precise verbs help: \"equip\", \"restore\", \"protect\" and \"build\" say far more than \"help\". Where evidence is thin, your statement may be describing who you hope to become; that is honest too, as long as you know the difference.",
      story:
        "Joseph struggled to write his statement. He started with: \"To help people.\" His facilitator asked him to work through the blocks. Who are you? \"A man of faith committed to justice and honesty.\" What do you bring? \"Gifts of analysis, speaking and mediation.\" What do you contribute? \"Helping communities resolve land disputes fairly.\" Combined: \"As a man of faith committed to justice, I use my gifts of analysis and mediation to help communities resolve land disputes fairly and peacefully.\" Joseph read it aloud and felt it was truly his. What would your three blocks contain?",
      tool: {
        name: "Three building blocks",
        steps: [
          "Who I am: write your identity and two or three core values.",
          "What I bring: write two or three gifts or strengths.",
          "What I contribute: write the service or impact and whom you serve.",
          "Combine the three into one or two sentences.",
        ],
      },
      pitfalls: [
        "Leaving out one block. All three are needed for a complete statement.",
        "Using generic words. Make each block specific to you.",
        "Forgetting earlier programme work. Draw on your values, gifts and burdens.",
      ],
      discussion: [
        "Which building block is easiest for you to write? Which is hardest?",
        "How does your earlier work in this programme inform your blocks?",
        "Share your combined draft. What feels most true?",
      ],
    }),
    depth({
      deeper:
        "Most weak statements fail in one of four ways. Too broad: \"to help people\" could describe anyone. Too narrow: \"to be the best accountant at my firm\" ends when the job ends. Too grandiose: \"to end poverty in Africa\" is so large it discourages rather than guides. Too borrowed: it sounds like a slogan, a sermon or your mentor's statement rather than your own voice. A useful test is the job-change test: if you lost your current job tomorrow, would your statement still be true? If not, it may describe a role rather than a purpose.",
      story:
        "In a group session, Grace shared her draft: \"To be a blessing to others and fulfil my destiny.\" The group asked: Which others? What kind of blessing? How would this help you decide anything? Grace revised it several times. Her final version: \"To use my gifts of nursing and compassion to support elderly people in my community to live with dignity and joy.\" The group agreed it was clear, memorable and actionable. Grace said, \"My first draft was a nice sentence. This one is a tool.\" How does your draft measure up?",
      tool: {
        name: "Five-quality test",
        steps: [
          "Personal: could this statement describe almost anyone? If yes, make it more specific.",
          "Concise and clear: can you remember it without reading? Are the words specific?",
          "Inspiring: does reading it energise you?",
          "Actionable: could it help you decide between two real options this week?",
        ],
      },
      pitfalls: [
        "Using clichés like \"make a difference\" or \"help people\". Be specific.",
        "Writing a paragraph. Keep it to one or two sentences.",
        "Writing what sounds impressive rather than what is true. Authenticity matters most.",
      ],
      discussion: [
        "What makes a purpose statement memorable?",
        "Share your draft and ask the group to test it against the five qualities.",
        "Which quality is hardest to achieve in your statement?",
      ],
    }),
    depth({
      deeper:
        "Clarity is carved through revision. First drafts are usually vague, long or borrowed. Effective drafting involves writing several quick versions, highlighting the strongest phrases, replacing general words with specific ones and testing drafts with trusted people. Feedback from a spouse, mentor or friend helps reveal whether the statement truly sounds like you. Expect several rounds of revision; each one cuts away what is not truly you. Your Level 2 output is a drafted and refined statement.",
      story:
        "Peter wrote five drafts in ten minutes. He highlighted phrases that resonated: \"equipping young men\", \"integrity and hard work\" and \"breaking cycles of poverty\". He combined them into a draft and shared it with his wife and mentor. His wife said, \"You left out your faith; it's central to who you are.\" His mentor said, \"'Young men' is broad; you mostly work with school leavers.\" After two more revisions, Peter's statement read: \"As a man of faith, I equip school leavers with integrity and practical skills to break cycles of poverty in their families.\" How many revisions will your statement need?",
      tool: {
        name: "Drafting sprint",
        steps: [
          "Write five quick drafts in ten minutes without editing.",
          "Highlight the strongest phrases from each draft.",
          "Combine them into one draft and replace any vague words with specific ones.",
          "Share it with two trusted people, ask for honest feedback and revise.",
        ],
      },
      pitfalls: [
        "Trying to write the perfect statement in one attempt. Revision is essential.",
        "Seeking feedback only from people who will praise you. Ask for honesty.",
        "Revising endlessly without committing. Settle on a working statement and refine it over time.",
      ],
      discussion: [
        "What phrases from your quick drafts resonated most?",
        "What feedback did you receive, and how did it change your statement?",
        "Is your statement ready to use, or does it need another revision?",
      ],
    }),
    depth({
      deeper:
        "A purpose statement becomes powerful when it shapes real decisions: setting annual goals that express it, establishing boundaries that protect it and building daily commitments that live it out. Some decisions will be difficult, such as declining lucrative opportunities that conflict with your purpose or investing time in unglamorous work that serves it. Reading your statement daily, reviewing goals quarterly and sharing it with accountability partners keeps it active. Over time, your statement becomes less a sentence you read and more a life you live.",
      story:
        "After finalising her statement, \"to equip first-generation students to finish school and lead with integrity\", Esther set three annual goals: mentor ten students, start a scholarship fund and train five teachers in mentoring. When a lucrative consulting offer would have consumed her weekends, she declined. She read her statement every morning and reviewed her goals quarterly with a friend. By year's end, she had mentored twelve students, raised funds for three scholarships and trained six teachers. She said, \"My statement stopped being words and started being my life.\" What decisions will your statement shape?",
      tool: {
        name: "Statement to action",
        steps: [
          "Set three annual goals that directly express your purpose statement.",
          "Identify one boundary that protects your purpose, such as declining certain commitments.",
          "Read your statement each morning and choose one action that reflects it.",
          "Review goals and boundaries quarterly with an accountability partner.",
        ],
      },
      pitfalls: [
        "Setting goals unrelated to your statement. Goals should express purpose.",
        "Failing to set boundaries. Without them, other demands crowd out purpose.",
        "Reading your statement without acting on it. Daily action makes it real.",
      ],
      discussion: [
        "What three goals will express your purpose statement this year?",
        "What boundary do you need to protect your purpose?",
        "Who will help you review your progress?",
      ],
    }),
  ],
  "PURP 205": [
    depth({
      deeper:
        "Dominion, in many faith traditions, refers to the responsibility given to humanity to care for and steward the world. It is not domination, control or exploitation. It begins with self-mastery: governing your own emotions, habits, finances and conduct. It extends to responsible care for your sphere of influence: family, work, community and environment. Walking in dominion means taking ownership of what has been entrusted to you, caring for it faithfully and leaving it better than you found it.",
      story:
        "James was a successful businessman but had a violent temper at home, and his family lived in fear. After attending this programme, he recognised that true dominion begins with ruling yourself. He sought counselling, learned to manage his anger and apologised to his wife and children. He also began managing family finances more transparently and caring for his employees' wellbeing. A year later, his wife said, \"Our home is finally a place of peace.\" His business also improved, as staff felt more valued. Where do you most need self-mastery?",
      tool: {
        name: "Sphere stewardship review",
        steps: [
          "Self: rate your mastery of emotions, habits and finances from 1 to 5.",
          "Family: rate how well you care for and protect your family.",
          "Work and community: rate how responsibly you use your influence.",
          "Choose the lowest-rated area and plan one step towards better stewardship.",
        ],
      },
      pitfalls: [
        "Confusing dominion with domination. Stewardship serves; domination controls.",
        "Seeking influence over others before mastering yourself. Self-mastery comes first.",
        "Neglecting the environment as part of your sphere. Care for creation is part of stewardship.",
      ],
      discussion: [
        "What does dominion mean to you after this lesson?",
        "Which area of self-mastery is hardest for you?",
        "How can stewardship transform your family or workplace?",
      ],
    }),
    depth({
      deeper:
        "Power is the ability to influence outcomes. Everyone has some power: parents over children, supervisors over staff, leaders over communities, the wealthy over the poor. Power can be used to build or to harm. Stewards use power with integrity, transparency and service, empowering others to grow. Those who misuse power dominate, humiliate, exploit or hoard control. Signs of misuse include fear in those you lead, lack of honest feedback and decisions that benefit you at others' expense.",
      story:
        "A district official, Mr. Kato, controlled all decisions in his office, shared no information and punished anyone who questioned him. Staff were afraid, and the office performed poorly. When he was transferred, his successor, Mrs. Akello, shared information openly, involved staff in decisions and developed their skills. Within a year, the office's performance improved dramatically, and staff who had been silent began contributing ideas. Same office, same power, different stewardship. How are you using the power you hold?",
      tool: {
        name: "Power use check",
        steps: [
          "List the areas where you hold power: family, work, community and finances.",
          "For each, ask: \"Do people around me feel safe or afraid?\"",
          "Ask: \"Do I share information and decisions, or hoard them?\"",
          "Choose one area to use power more as a steward, and take one action this week.",
        ],
      },
      pitfalls: [
        "Assuming you hold no power. Everyone has influence over someone.",
        "Using power to humiliate or control. Stewards empower.",
        "Ignoring signs of fear in those you lead. Fear signals misuse of power.",
      ],
      discussion: [
        "Where do you hold power, and how do you use it?",
        "Share an example of power used well and power misused.",
        "How can parents, supervisors and leaders use power to empower others?",
      ],
    }),
    depth({
      deeper:
        "Telling a transformation story well takes care. Be honest without being graphic: listeners need to understand the struggle, not relive every detail. Protect others in your story; you can describe how you were hurt without naming or shaming those who hurt you, especially family members. Keep the growth section in the present tense, because transformation is ongoing and nobody is finished. Prepare two versions: a two-minute version for a conversation and a longer one for a group or a talk. Make the impact section concrete, naming the people and change you are working towards, so that your story ends with direction rather than just reflection.",
      story:
        "Moses shared his story at a youth event. Roots: \"I grew up in poverty, dropped out of school and spent years drinking and gambling.\" Growth: \"A mentor believed in me. I returned to school, found faith and learned a trade. Through this programme, I've discovered my gift for encouraging others.\" Future impact: \"I'm starting a programme to help young men leave addiction and build productive lives.\" Several young men approached him afterwards, saying his story gave them hope. What are the three parts of your story?",
      tool: {
        name: "Three-part story",
        steps: [
          "Roots: write two or three paragraphs about where you came from and what you learned.",
          "Growth: write two or three paragraphs about how you are changing now.",
          "Future impact: write one or two paragraphs about the difference you intend to make.",
          "Read it aloud to a trusted person and refine it.",
        ],
      },
      pitfalls: [
        "Hiding painful parts of your past. They often carry the most hope for others.",
        "Exaggerating growth. Honesty makes stories powerful.",
        "Telling only the past. Future impact gives the story direction.",
      ],
      discussion: [
        "What part of your story is hardest to tell?",
        "How has your past become soil for growth?",
        "Who might benefit from hearing your transformation story?",
      ],
    }),
    depth({
      deeper:
        "Ripples do not always spread smoothly. When one person changes, the people around them sometimes resist at first: a spouse may doubt the change will last, old friends may feel judged, relatives may say, \"Who do you think you are now?\" This resistance is normal, because your change unsettles familiar patterns. Ripples spread best through patience and visible results rather than preaching. People are rarely persuaded by being told to change; they are persuaded by watching someone they know live differently, consistently, over time. Humility matters too: a transformed person who looks down on others stops the ripple.",
      story:
        "When Agnes learned financial discipline through her savings group, she began budgeting and saving. Her children learned to save from watching her. Her husband, initially sceptical, joined her savings group. Neighbours noticed the family's improved situation and asked Agnes to teach them. She started a new savings group with twenty women. Within five years, the village had six savings groups, and families had built better homes and paid school fees. One woman's transformation had rippled through a whole community. Where might your transformation ripple?",
      tool: {
        name: "Ripple map",
        steps: [
          "Write one area of personal transformation in the centre of a page.",
          "Draw ripples outward: family, workplace and community.",
          "In each ripple, write how your change could influence others.",
          "Choose one ripple to nurture intentionally this month.",
        ],
      },
      pitfalls: [
        "Thinking your change affects only you. Transformation ripples outward.",
        "Pushing others to change. Influence comes through example, not pressure.",
        "Neglecting your own growth while trying to change others. Keep growing.",
      ],
      discussion: [
        "How has someone else's transformation influenced you?",
        "Where is your transformation already rippling?",
        "Which ripple will you nurture intentionally this month?",
      ],
    }),
    depth({
      deeper:
        "Once your story becomes known, a quiet pressure arrives: the pressure to appear finished. People who share their transformation can feel they must never struggle again. In reality, setbacks will come. When they do, honesty strengthens your story rather than ruining it, because it shows that growth is real and ongoing. Stay accountable to people who know the private version of your life. And know when not to share: when someone is in fresh pain, your story can help, but only if it serves them and does not shift the attention to you.",
      story:
        "After completing Level 2, Florence was invited to share her story at a women's conference. She spoke humbly about her past struggles with depression and her journey to purpose. Afterwards, a young woman approached her in tears, saying she was struggling with the same feelings. Florence did not just give advice; she connected the woman with a counsellor and checked on her weekly. Months later, the young woman was thriving. Florence said, \"My story opened the door. My life kept it open.\" How will you live and share your story?",
      tool: {
        name: "Living my story",
        steps: [
          "Humility: write one way you will remember your roots and stay humble.",
          "Resilience: write how you will respond if you face a setback.",
          "Influence: identify one person who might benefit from hearing your story.",
          "Share your story with that person this month, focusing on hope.",
        ],
      },
      pitfalls: [
        "Sharing your story to boast. Share it to encourage.",
        "Returning to old patterns after setbacks. Respond with patience and faith.",
        "Sharing too much with the wrong audience. Choose wisely what and with whom to share.",
      ],
      discussion: [
        "How will you embody your transformation story daily?",
        "Who would benefit from hearing your story?",
        "What have you learned about yourself through Level 2?",
      ],
    }),
  ],
};
