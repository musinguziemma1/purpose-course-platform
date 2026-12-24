import type { LessonDepth } from "../types";
import { depth } from "../content/helpers";

/** YouLead! · Level 3: Leadership Index. Four topic lessons and one roundtable integration lesson per module. */
export const YOULEAD_DEPTH_3: Record<string, LessonDepth[]> = {
  "YL 301": [
    depth({
      story:
        "Two supervisors at a factory in Jinja managed similar teams. Mr. Wasswa gave orders, threatened penalties and checked constantly. His team worked when he was present and slowed when he left. Ms. Nakato learned her team's names and challenges, explained the reasons behind decisions and worked alongside them during busy periods. Her team met targets even when she was away. When a promotion came, the company chose Ms. Nakato. Which supervisor was truly leading?",
      tool: {
        name: "Influence inventory",
        steps: [
          "List the people you lead or influence.",
          "For each, ask: \"Do they follow me because they have to, or because they want to?\"",
          "Identify one relationship where your influence is mainly positional.",
          "Plan one action this week to build trust there, such as listening, helping or explaining your reasons.",
        ],
      },
      pitfalls: [
        "Relying on your title to get results. Titles create compliance, not commitment.",
        "Thinking leadership requires a formal role. Influence is available to everyone.",
        "Using fear or threats to control people. Coercion damages trust and long-term results.",
      ],
      discussion: [
        "Who has influenced you most without having authority over you?",
        "Why does coercion produce only short-term results?",
        "Where is your influence mainly positional, and how could you change that?",
      ],
    }),
    depth({
      story:
        "Esther led a youth cooperative that received a large government grant. A local politician offered to help with paperwork if she gave contracts to his relatives. Esther refused, explaining that all contracts would go through open bidding, as the cooperative's constitution required. The politician was angry and spread rumours about her. But members trusted her because they had seen her apply the same rules to everyone, including her own cousin, who had lost a bid. The cooperative thrived. What values form your leadership foundation?",
      tool: {
        name: "Foundation statement",
        steps: [
          "Choose four values that will anchor your leadership.",
          "For each, write what it looks like in practice: \"Fairness means I apply the same rules to friends and strangers.\"",
          "Share your statement with your team or mentor.",
          "Before major decisions, check them against your foundation statement.",
        ],
      },
      pitfalls: [
        "Listing values without defining what they mean in practice. Make them specific.",
        "Applying values only when convenient. Foundations matter most under pressure.",
        "Keeping your values private. Sharing them invites accountability.",
      ],
      discussion: [
        "Which leadership value is most often compromised in your community?",
        "Share a time when a leader's values held firm under pressure.",
        "What four values will form your leadership foundation?",
      ],
    }),
    depth({
      story:
        "During a community health campaign in a remote district, the team leader, Dr. Achieng, could have stayed in the comfortable district hotel. Instead, she slept in the same simple lodgings as her volunteers, ate with them and walked the same long distances. When a volunteer fell sick, she covered his shifts herself. The team worked with exceptional dedication, reaching more households than any other team. A volunteer said, \"She served us, so we served the community with all our hearts.\" How could you serve those you lead?",
      tool: {
        name: "Servant leader questions",
        steps: [
          "Ask each team member: \"What is getting in the way of your best work?\"",
          "Ask: \"What do you need from me to succeed?\"",
          "Act on at least one obstacle or need within a week.",
          "Share credit publicly and take responsibility for failures yourself.",
        ],
      },
      pitfalls: [
        "Confusing servanthood with weakness. Servant leaders still make hard decisions.",
        "Serving to be praised. True servanthood is focused on others' good.",
        "Neglecting your own health while serving. Sustainable service requires self-care.",
      ],
      discussion: [
        "Who is the best servant leader you have known? What did they do?",
        "How does servant leadership challenge traditional views of leadership in our culture?",
        "What obstacle could you remove for someone you lead this week?",
      ],
    }),
    depth({
      story:
        "When Joseph was nominated for chairman of his district youth council, he felt excited about the title, the allowances and the recognition. His mentor asked, \"If there were no allowance and no title, would you still want to serve these young people?\" Joseph reflected honestly and realised he did care about youth unemployment but had been distracted by status. He accepted the role with a renewed focus, refused an expensive car allowance and directed funds to skills training. His credibility grew. What are your real motives for leading?",
      tool: {
        name: "Motive check",
        steps: [
          "Before taking on a role, ask: \"Am I seeking to serve or to be seen?\"",
          "Ask: \"Would I still do this without recognition or reward?\"",
          "Invite a mentor to challenge your motives honestly.",
          "Revisit these questions every few months while in the role.",
        ],
      },
      pitfalls: [
        "Assuming your motives are pure without examination. Most leaders have mixed motives.",
        "Pursuing roles for status. Status-driven leadership eventually loses credibility.",
        "Surrounding yourself with flatterers. Seek people who will challenge you.",
      ],
      discussion: [
        "What motives drive people to seek leadership in our community?",
        "How can unhealthy motives show up in leadership decisions?",
        "Who could help you examine your motives honestly?",
      ],
    }),
    depth({
      story:
        "In a YouLead! roundtable in Kampala, Grace presented a dilemma: as leader of a youth savings group, she was offered a loan at a lower interest rate than other members. Accepting would benefit her family, but it would be unfair. Peers asked: How does this fit your definition of leadership? Your foundation values? Your servant heart? Your motives? Grace decided to decline and propose a fair loan policy for everyone. She wrote her personal leadership principle: \"I will never use my position for advantages others cannot access.\" What principle will guide you?",
      tool: {
        name: "Self or service dilemma",
        steps: [
          "Present: describe a dilemma where personal interest and service conflict.",
          "Examine: peers ask one question each about definition, foundation, heart and motives.",
          "Decide: choose the option that best serves those you lead.",
          "Principle: write a personal leadership principle and share it with your accountability partner.",
        ],
      },
      pitfalls: [
        "Choosing unrealistic dilemmas. Real or realistic dilemmas produce real learning.",
        "Judging peers' honest struggles. Help them think, do not condemn.",
        "Writing principles you will not keep. Make them specific and achievable.",
      ],
      discussion: [
        "Which of the four elements is hardest for you in practice?",
        "What dilemmas between self and service do leaders in our community commonly face?",
        "What personal leadership principle have you written, and how will you keep it?",
      ],
    }),
  ],
  "YL 302": [
    depth({
      story:
        "A youth-led recycling project in Mukono missed its collection target by forty percent. The coordinator, Simon, could have blamed bad weather or lazy volunteers. Instead, he presented the results honestly to the team and sponsors: \"I underestimated the transport costs and planned poorly. Here's what I've learned and what we'll change.\" The sponsors appreciated his honesty and renewed their support. Team members began sharing their own mistakes openly. The next quarter, the project exceeded its target. How transparent are you about your results?",
      tool: {
        name: "Transparent progress report",
        steps: [
          "What we planned: state the goals clearly.",
          "What happened: report results honestly, including shortfalls.",
          "What I learned: own your part in any problems.",
          "What we will change: describe specific adjustments and ask for feedback.",
        ],
      },
      pitfalls: [
        "Reporting only successes. Honest reporting builds deeper trust.",
        "Blaming circumstances or team members. Own your decisions first.",
        "Becoming defensive when questioned. Welcome accountability.",
      ],
      discussion: [
        "How do leaders in our community respond to failure?",
        "What makes it hard to report problems honestly?",
        "How can leaders create teams where people feel safe to admit mistakes?",
      ],
    }),
    depth({
      story:
        "Brian founded a youth tutoring programme and did everything himself: recruiting tutors, scheduling sessions, raising funds and teaching. After a year, he was exhausted and the programme was stuck at thirty students. A mentor suggested he build a team. Brian recruited four volunteers, asked each about their strengths and gave them clear roles: scheduling, fundraising, tutor training and community outreach. Within a year, the programme served two hundred students. Brian said, \"I stopped being the hero and started building heroes.\" Where are you trying to do it all yourself?",
      tool: {
        name: "Team charter",
        steps: [
          "Agree the team's shared goal together.",
          "Identify each member's strengths and assign roles accordingly.",
          "Agree how decisions will be made and how members will communicate.",
          "Set a regular time to review progress and celebrate successes together.",
        ],
      },
      pitfalls: [
        "Doing everything yourself. Solo heroism limits impact.",
        "Imposing goals on the team. Shared goals build commitment.",
        "Taking credit for team success. Celebrate collectively.",
      ],
      discussion: [
        "Where are you trying to be a solo hero?",
        "What makes a team work well together?",
        "How could you involve your team more in setting goals?",
      ],
    }),
    depth({
      story:
        "Volunteers at a youth reading programme in Fort Portal were losing motivation after months of difficult work. The leader, Annet, invited a former student, Daniel, to speak. Daniel described how learning to read had helped him finish school and get a job. The volunteers were moved to tears. Annet then shared her own reason for starting: her younger brother had dropped out because he could not read. The team's commitment was renewed. What genuine passion drives your leadership?",
      tool: {
        name: "Connect to your why",
        steps: [
          "Write the reason you care about your cause, in one honest paragraph.",
          "Collect one story of a person your work has helped.",
          "Share your why and the story with your team at the next meeting.",
          "Schedule regular moments to reconnect the team with the people they serve.",
        ],
      },
      pitfalls: [
        "Faking enthusiasm. People detect forced passion.",
        "Letting passion override wisdom. Passionate leaders still need careful planning.",
        "Burning out from unbalanced passion. Sustain passion with rest and support.",
      ],
      discussion: [
        "What cause are you genuinely passionate about, and why?",
        "How can leaders keep teams passionate through long, difficult projects?",
        "How do you balance passion with rest and wisdom?",
      ],
    }),
    depth({
      story:
        "A project officer at an NGO, Sarah, was instructed by her manager to inflate beneficiary numbers in a donor report. She refused politely, explaining that she could not sign a false report. She also raised the issue through the organisation's whistleblowing policy. It was a frightening time, and she worried about losing her job. An investigation followed, the manager was disciplined and the organisation strengthened its reporting systems. Sarah was later promoted. What form of courage does your leadership require right now?",
      tool: {
        name: "Courageous conversation plan",
        steps: [
          "Name the issue specifically and the value at stake.",
          "Prepare your opening: state facts, express concern and invite dialogue.",
          "Anticipate responses and plan how to stay calm and respectful.",
          "Identify support: a mentor, ally or formal channel if the risk is high.",
        ],
      },
      pitfalls: [
        "Avoiding difficult issues to keep peace. Avoidance damages teams over time.",
        "Being harsh in the name of courage. Courage and respect belong together.",
        "Taking high risks without support. Use safe reporting channels and allies.",
      ],
      discussion: [
        "Which form of courage, moral, relational or decisional, is hardest for you?",
        "What pressures make leaders compromise their courage?",
        "What difficult conversation do you need to have, and how will you prepare?",
      ],
    }),
    depth({
      story:
        "In a YouLead! roundtable in Mbale, Ivan presented a challenge: his youth football club was losing members because of conflicts between the coach and players. Peers asked: How are you holding people accountable? How united is the team? What is the team's passion? What courageous conversation is needed? Ivan role-played a conversation with the coach. He then held the real meeting, agreed new team rules with players and coach together and set monthly reviews. Membership stabilised within two months. What team challenge could you bring?",
      tool: {
        name: "Team challenge roundtable",
        steps: [
          "Present: describe your team challenge in two minutes.",
          "Analyse: peers ask about accountability, teamwork, passion and courage.",
          "Practise: role-play the courageous conversation you need to have.",
          "Plan: set specific actions and review dates with your accountability partner.",
        ],
      },
      pitfalls: [
        "Blaming team members without examining your own leadership. Start with yourself.",
        "Avoiding the courageous conversation after practising it. Set a date.",
        "Planning without review dates. Accountability requires follow-up.",
      ],
      discussion: [
        "Which of the four qualities is most needed in your team challenge?",
        "What did you learn from role-playing the courageous conversation?",
        "When will you review your action plan with your accountability partner?",
      ],
    }),
  ],
  "YL 303": [
    depth({
      story:
        "A youth group in Gulu planned a community event, but members kept arriving at different times and bringing the wrong materials. The leader, Patrick, realised he had communicated plans only verbally in rushed meetings. He began holding short planning meetings where he first listened to concerns, then summarised decisions, assigned clear responsibilities and sent a written summary on WhatsApp afterwards. The next event ran smoothly. Members said they finally understood what was expected. How clearly do you communicate?",
      tool: {
        name: "Listen, decide, confirm",
        steps: [
          "Listen: before deciding, ask the team for concerns and ideas.",
          "Decide: make the decision and explain the reasons clearly.",
          "Assign: state who will do what, by when.",
          "Confirm: send a short written summary after the meeting.",
        ],
      },
      pitfalls: [
        "Announcing decisions without listening first. People support what they help shape.",
        "Assuming verbal instructions are enough. Confirm in writing.",
        "Giving vague or harsh feedback. Be specific and respectful.",
      ],
      discussion: [
        "What communication mistakes have you seen leaders make?",
        "How do you prefer to receive feedback?",
        "How could you improve communication in a team you belong to?",
      ],
    }),
    depth({
      story:
        "Charles was a visionary youth leader who inspired people but struggled with budgets and detailed planning. His projects often ran over budget. He admitted this weakness at a team meeting and asked Lydia, a detail-oriented accountant, to manage finances. He also ran a strengths exercise where each member shared what they did best. Roles were reassigned accordingly. The team's next project finished on time and within budget. Charles said, \"My weakness became Lydia's opportunity to shine.\" What is your sweet spot, and what are your blind spots?",
      tool: {
        name: "Team strengths map",
        steps: [
          "Each member lists three strengths and one weakness.",
          "Share the lists as a team, and add strengths others see in each person.",
          "Assign roles or tasks based on strengths.",
          "Identify gaps where no one is strong, and plan how to fill them.",
        ],
      },
      pitfalls: [
        "Trying to be strong at everything. Lead from your strengths.",
        "Hiding weaknesses. Admitting them invites others to help.",
        "Ignoring team members' strengths. Empower others to shine.",
      ],
      discussion: [
        "What is your leadership sweet spot?",
        "What blind spot have others helped you see?",
        "How could your team make better use of each member's strengths?",
      ],
    }),
    depth({
      story:
        "The leader of a youth construction cooperative, Kato, insisted on safety rules, but he often skipped wearing a helmet himself. Workers followed his example, and an accident occurred. Kato was shaken. He apologised to the team, began wearing full safety gear every day and was the first to arrive for safety briefings. Within weeks, compliance across the team rose dramatically. He said, \"My instructions meant nothing until my example matched them.\" Where does your example contradict your instructions?",
      tool: {
        name: "Example pledge",
        steps: [
          "List the three behaviours you most want your team to show.",
          "Honestly rate how consistently you model each one.",
          "Write a pledge: \"For the next month, I will model...\"",
          "Share it with your team and ask them to hold you accountable.",
        ],
      },
      pitfalls: [
        "Expecting standards you do not meet. Your example speaks louder.",
        "Hiding your mistakes. Admit them first to build a culture of honesty.",
        "Leading from a distance during hard tasks. Work alongside your team.",
      ],
      discussion: [
        "How has a leader's example influenced your behaviour?",
        "Where is the gap between your words and deeds widest?",
        "What example pledge will you make for the next month?",
      ],
    }),
    depth({
      story:
        "A youth NGO in Kampala held weekly meetings, produced many reports and ran several small activities, but its main goal, helping young people find jobs, was not improving. A new director, Ruth, asked: \"What three actions most directly help young people find jobs?\" The team identified employer partnerships, skills training and job-readiness coaching. They cancelled two programmes that were not advancing the mission and focused resources on the three actions. Job placements tripled within a year. What busywork is distracting your team?",
      tool: {
        name: "Vital few review",
        steps: [
          "Write your team's mission in one sentence.",
          "List all current activities and rate each from 1 to 5 on how much it advances the mission.",
          "Stop or reduce activities rated 1 or 2.",
          "Agree the team's three most important actions each week.",
        ],
      },
      pitfalls: [
        "Confusing busyness with progress. Measure results, not activity.",
        "Adding new activities without stopping old ones. Protect focus.",
        "Drifting from the mission gradually. Review alignment monthly.",
      ],
      discussion: [
        "What busywork distracts your team from its mission?",
        "How do you decide what to stop doing?",
        "What are your team's vital few actions this month?",
      ],
    }),
    depth({
      story:
        "In a YouLead! roundtable in Masaka, a group of four leaders worked on a shared assignment: organising a youth career fair. They mapped strengths: Grace was a strong communicator, Joseph was organised, Halima had business contacts and Peter was creative. They drafted a communication plan with weekly updates and clear deadlines. Each made an example pledge, such as always meeting deadlines. They agreed three priorities: securing employers, attracting youth and organising logistics. The fair attracted twenty employers and five hundred young people. What assignment could your roundtable take on?",
      tool: {
        name: "Project alignment plan",
        steps: [
          "Strengths: map each team member's strengths to the project's tasks.",
          "Communication: agree how and when the team will share updates.",
          "Example: each member makes a personal example pledge for the project.",
          "Priorities: agree the three most important actions and review them weekly.",
        ],
      },
      pitfalls: [
        "Assigning tasks without considering strengths. Match people to tasks.",
        "Communicating irregularly. Agree a clear rhythm of updates.",
        "Making pledges without accountability. Review them as a team.",
      ],
      discussion: [
        "How did mapping strengths change the way tasks were assigned?",
        "What communication plan will keep your team aligned?",
        "What example pledge did you make, and how will you keep it?",
      ],
    }),
  ],
  "YL 304": [
    depth({
      story:
        "In a village in Kasese, youth unemployment was high and many young people had left for the city. A young leader, Moses, shared a vision at a community meeting: \"In five years, every young person in this village will have a skill, a savings group and a reason to stay.\" He described it vividly: tailoring shops, poultry farms and a busy youth centre. People were inspired. Elders donated land, and youth formed groups. Five years later, much of the vision had become reality. What vision could unite people in your community?",
      tool: {
        name: "Vision picture",
        steps: [
          "Describe the current reality honestly: what is the problem?",
          "Imagine the future: what will be different in five years?",
          "Write a vision statement in one or two inspiring sentences.",
          "Share it with others, invite their input and refine it together.",
        ],
      },
      pitfalls: [
        "Creating a vision alone. Shared visions build ownership.",
        "Keeping vision vague. Make it clear and specific.",
        "Sharing vision once. Repeat it often through stories and examples.",
      ],
      discussion: [
        "What future would you like to see for young people in your community?",
        "How can leaders make a vision feel shared rather than imposed?",
        "What vision statement would you write for your community initiative?",
      ],
    }),
    depth({
      story:
        "Agnes dreamed of becoming a community leader but felt unprepared. Her mentor suggested she practise with small assignments: chairing her church youth meeting, organising a neighbourhood clean-up and leading a savings group discussion. After each task, she spent ten minutes writing what worked and what she would change. She met her mentor monthly. After two years, when she was elected to the parish council, she was ready. She said, \"I didn't become a leader overnight. I practised every week.\" What small assignment could you practise this month?",
      tool: {
        name: "Leadership practice log",
        steps: [
          "Before each leadership task, prepare: set goals and anticipate challenges.",
          "After each task, spend ten minutes reflecting: what went well, what could improve?",
          "Write one lesson learned in your log.",
          "Review your log monthly with a mentor.",
        ],
      },
      pitfalls: [
        "Waiting for a big role before practising. Start small now.",
        "Practising without reflecting. Reflection turns experience into learning.",
        "Learning alone. Mentors accelerate growth.",
      ],
      discussion: [
        "What small leadership assignments could you take on this month?",
        "How do you usually reflect after leading something?",
        "Who could mentor you in your leadership growth?",
      ],
    }),
    depth({
      story:
        "Two youth groups in a district received similar funding. The first held large, well-publicised events with politicians and media. The second quietly trained thirty young people in tailoring and helped them start businesses. A year later, the first group had many photos but few lasting results. The second group's members were earning income and training others. When new funding was available, donors chose the second group. What difference are you making, beyond visibility?",
      tool: {
        name: "Impact measure",
        steps: [
          "Name the change you want to see in people's lives.",
          "Choose two or three indicators that show that change, such as jobs found or children back in school.",
          "Collect simple data and stories regularly.",
          "Share results with your team and community, celebrating real impact.",
        ],
      },
      pitfalls: [
        "Measuring activities instead of outcomes. Count lives changed, not events held.",
        "Choosing projects for visibility. Choose them for community benefit.",
        "Ignoring stories. Stories show the human side of impact.",
      ],
      discussion: [
        "How do leaders in our community usually measure success?",
        "What difference would you like your leadership to make?",
        "What indicators could show the impact of your work?",
      ],
    }),
    depth({
      story:
        "After floods destroyed crops and homes in a village in Bududa, residents felt hopeless. A young leader, Joseph, called a community meeting. He acknowledged the loss and grief honestly. Then he shared a story of a nearby village that had recovered after similar floods. He proposed three first steps: a shared food store, a volunteer rebuilding team and contact with district disaster officials. People began to organise. Within months, homes were being rebuilt and new crops planted. How can you offer hope to people facing discouragement?",
      tool: {
        name: "Hope in three steps",
        steps: [
          "Acknowledge: name the difficulty and the pain honestly.",
          "Encourage: share a story of others who overcame a similar challenge.",
          "Act: outline two or three practical first steps people can take now.",
          "Follow up: return regularly to share progress and renew hope.",
        ],
      },
      pitfalls: [
        "Offering false optimism that ignores real pain. Be honest first.",
        "Giving hope without practical steps. Hope needs a plan.",
        "Losing your own hope. Seek support from mentors and peers.",
      ],
      discussion: [
        "What challenges are causing discouragement in your community?",
        "How has someone given you hope during a difficult time?",
        "What practical steps could offer hope in a situation you know?",
      ],
    }),
    depth({
      story:
        "In the final YouLead! roundtable in Arua, Fatuma presented her vision: a youth-led recycling initiative to reduce plastic waste and create jobs. Peers helped her break it into 90 days: weeks 1–4, community consultations and recruiting volunteers; weeks 5–8, setting up collection points; weeks 9–12, selling recycled materials and reporting results. She agreed to measure kilograms collected and income generated, and to share monthly stories of progress. Her accountability partner committed to monthly check-ins. Six months later, the initiative employed eight young people. What community challenge will your 90-day plan address?",
      tool: {
        name: "90-day initiative plan",
        steps: [
          "Vision: state your community challenge and the change you want to see.",
          "Practice: break the initiative into three 30-day phases with specific actions.",
          "Impact: choose indicators to measure progress and how you will collect data.",
          "Hope: plan how you will communicate progress and encourage the community, and agree check-ins with your accountability partner.",
        ],
      },
      pitfalls: [
        "Planning too much for 90 days. Focus on achievable steps.",
        "Forgetting to measure impact. Indicators show whether your initiative works.",
        "Stopping after the programme ends. Keep your accountability relationships going.",
      ],
      discussion: [
        "What community challenge does your initiative address, and what is your vision?",
        "What are the key steps in your first 30 days?",
        "How will you measure impact and communicate hope to your community?",
      ],
    }),
  ],
};
