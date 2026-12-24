import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose Program for Adults · Level 3: the core teaching of each lesson, one section per strand of its topic. */
export const ADULTS_CORE_3: Record<string, LessonCore[]> = {
  "PURP 301": [
    core({
      objectives: [
        "Distinguish purpose (why) from vision (what and where).",
        "Explain what happens when either is missing.",
        "Begin to give your purpose the shape of a vision.",
      ],
      hook: "A man says his purpose is \"to bring hope to young people\". Ask him what that looks like in five years and he falls silent. His purpose is real. What he lacks is a vision that gives it a shape and a destination.",
      sections: [
        {
          heading: "Purpose: the foundation",
          body: "Purpose is the foundation of a life: why you exist and what you are fundamentally for. It is broad and stable, often expressed in a phrase such as \"to nurture\", \"to bring justice\" or \"to equip others\". Purpose rarely changes over a lifetime. It answers the question \"Why?\" and gives meaning to everything built on top of it, in the same way a foundation decides what kind of building can stand.",
        },
        {
          heading: "Vision: the destination and the blueprint",
          body: "Vision is the destination and the blueprint: what specific future you are building and where you intend to go. It answers \"What?\" and \"Where?\" for a particular season. If your purpose is to equip young people, your vision might be a mentorship centre serving one hundred school leavers a year in your town. Purpose stays constant; vision gives it a concrete form that can change and grow from one season to the next.",
        },
        {
          heading: "Why each needs the other",
          body: "Purpose without vision can remain abstract: a beautiful conviction with no concrete expression, like the man who cannot describe what bringing hope would look like. Vision without purpose can become ambition for its own sake, chasing goals that do not connect to who you are and leaving you empty when they are reached. When vision grows out of purpose, every goal has meaning and every effort has direction.",
        },
      ],
      check: [
        "How does purpose differ from vision?",
        "What happens when someone has purpose but no vision?",
        "What concrete picture could give shape to your purpose in the next five years?",
      ],
      insight: "Purpose is the why; vision is the what and where that gives it shape.",
    }),
    core({
      objectives: [
        "Describe the three powers of a clear vision.",
        "Use vision to filter distractions.",
        "Apply vision to a difficult choice you face.",
      ],
      hook: "Two people climb the same hill on a misty morning. One can see the summit; the other cannot. Both feel the same steep slope, but only one knows why the climb is worth it.",
      sections: [
        {
          heading: "Vision creates energy",
          body: "A compelling picture of the future motivates action and perseverance. When you can see what you are building, early mornings, extra study and sacrifices feel purposeful rather than burdensome. Vision also energises others: teams, families and communities rally around a clear picture far more readily than around vague intentions. When energy runs low, returning to the picture of what you are building often restores it.",
        },
        {
          heading: "Vision filters distractions",
          body: "When you know where you are going, you can recognise what is irrelevant to the journey. Many invitations, projects and trends are not bad; they simply do not belong on your road. Without vision, people tend to drift, react and scatter their energy across many unrelated activities. With vision, their efforts become focused and cumulative, each one building on the last.",
        },
        {
          heading: "Vision guides difficult choices",
          body: "When options compete, such as two job offers, two uses of savings or two invitations on the same weekend, vision gives you a question to ask: which one moves me towards the future I am building? Clear sight does not remove obstacles, but it makes them worth facing, because you know what lies beyond them. It turns hard choices from guesses into decisions.",
        },
      ],
      check: [
        "What are the three powers of a clear vision?",
        "Which current activity might your vision tell you to drop?",
        "How could vision help you with a choice you are facing now?",
      ],
      insight: "Clear sight makes obstacles worth facing.",
    }),
    core({
      objectives: [
        "Distinguish an aspiration from a defined vision.",
        "Add specifics that turn a hope into a vision.",
        "Rewrite one aspiration as a defined vision.",
      ],
      hook: "\"I wish things were better in my community.\" Almost everyone has said something like this. Few have turned it into a picture specific enough to plan around.",
      sections: [
        {
          heading: "Aspiration: a general hope",
          body: "An aspiration is a general hope or desire. It expresses longing but lacks specifics: what exactly will change, for whom, by when and how. \"I want to help young people\" or \"I wish our church did more for the poor\" are aspirations. They are a good starting point because they show what you care about, but they cannot be planned, resourced or measured. Many aspirations are carried for decades without ever producing action.",
        },
        {
          heading: "Defined vision: a concrete picture",
          body: "A defined vision is a concrete picture of a future state. It describes what will be different, who will benefit, roughly when it will happen and what it will look like when achieved. \"Within three years, I will run a weekend coding club teaching forty secondary students a year\" is a defined vision. Someone hearing it can picture it, help with it and tell whether it has been achieved.",
        },
        {
          heading: "Moving from one to the other",
          body: "Moving from aspiration to vision requires specificity. Ask four questions of your hope: What exactly will change? For whom? By when? What will it look like when it is done? \"I want to help young people\" becomes \"Within five years, I will run a mentorship programme that walks fifty young people a year through career and character development.\" The defined vision can be planned, communicated, resourced and measured. The aspiration cannot.",
        },
      ],
      check: [
        "What is the main difference between an aspiration and a defined vision?",
        "What four questions turn an aspiration into a vision?",
        "Rewrite one of your aspirations as a defined vision.",
      ],
      insight: "A vision you can picture is a vision you can plan.",
    }),
    core({
      objectives: [
        "Explain how vision determines daily priorities.",
        "Practise saying a respectful no to good but misaligned opportunities.",
        "Align your calendar with your vision.",
      ],
      hook: "A leader with a clear vision is offered a prestigious board seat in an unrelated field. It would bring status and connections. It would also take two days a month from the work her vision depends on. What should she do?",
      sections: [
        {
          heading: "Vision sets priorities",
          body: "Once you have a clear picture of the future, every request, opportunity and habit can be measured against it. Activities that move you towards the vision deserve a yes and protected time in your calendar. This makes priorities less about mood or pressure and more about direction. The question \"Does this move me towards the vision?\" becomes a daily tool for deciding what comes first.",
        },
        {
          heading: "The respectful no",
          body: "Activities that pull you away, even good ones, often deserve a respectful no. Saying no to good things in order to say yes to the best things can disappoint people and require sacrifice. A respectful no explains briefly, thanks the person and, where possible, suggests someone better suited. The leader offered the board seat can weigh it against her vision and decline graciously if it would pull her focus away.",
        },
        {
          heading: "From paper into life",
          body: "Without this discipline, vision remains a dream while time is consumed by lesser things. Alignment shows up in a calendar: protected blocks for vision work, fewer commitments that scatter attention and regular review of where hours actually go. Aligning priorities is how vision moves from paper into life, one week at a time.",
        },
      ],
      check: [
        "How does vision help you decide what to say yes to?",
        "How can you say no respectfully to a good opportunity?",
        "Which block of time this week will you protect for your vision?",
      ],
      insight: "Saying no to good things makes room for the best things.",
    }),
    core({
      objectives: [
        "Describe the change you want to see in your life, family and sphere of influence.",
        "Write your future picture vividly and in the present tense.",
        "Connect your future picture to your purpose.",
      ],
      hook: "Architects do not begin with bricks. They begin with a drawing of the finished building. Crafting your future picture is drawing the building before you lay the next brick.",
      sections: [
        {
          heading: "Your life",
          body: "Begin with the change you want to see in yourself: the person you will have become, the skills you will have developed and the habits you will be living. Perhaps you will be disciplined in health, skilled in leadership and known for patience. Be specific enough that you could recognise this future self if you met them.",
        },
        {
          heading: "Your family",
          body: "Next, picture your family: the relationships, stability and values you hope to see. You might picture children who trust you, a marriage of mutual respect, a household free of debt or a family that serves others together. Family is often where vision is most tested and most rewarding, so it deserves careful thought.",
        },
        {
          heading: "Your sphere of influence",
          body: "Then picture your sphere of influence: the people served, problems solved and contributions made through your work, faith community or neighbourhood. This might be a business employing twenty people, a youth programme in your parish or a reformed department at work. This part of the picture connects your growth to the good of others.",
        },
        {
          heading: "Writing it vividly",
          body: "A good future picture is vivid, specific and connected to purpose. Write it in the present tense, as if it has already happened: \"I lead a thriving mentorship programme\", not \"I hope to start one.\" Writing in the present tense makes the vision tangible and easier to translate into the concrete steps needed to reach it.",
        },
      ],
      check: [
        "Which three areas should a future picture describe?",
        "Why write your future picture in the present tense?",
        "Write one present-tense sentence describing your sphere of influence five years from now.",
      ],
      insight: "A vivid future picture shows you the next step to take today.",
    }),
  ],
  "PURP 302": [
    core({
      objectives: [
        "Name the five principles of vision execution.",
        "Explain how the principles depend on one another.",
        "Identify which principle you most need to strengthen.",
      ],
      hook: "Many people have a vision. Far fewer see it fulfilled. The difference is usually not the quality of the idea but how consistently a handful of principles are practised.",
      sections: [
        {
          heading: "Clarity",
          body: "You must know exactly what you are pursuing. A vague vision produces scattered effort and makes it hard for others to help. Clarity means being able to describe the destination simply and specifically, so that you and others can tell whether you are moving towards it.",
        },
        {
          heading: "Ownership and commitment",
          body: "You must take personal responsibility for the vision rather than waiting for others, the government or the right sponsor. Ownership says, \"This is mine to pursue.\" Commitment means staying with it when enthusiasm fades. Clarity without commitment produces good plans that are never pursued.",
        },
        {
          heading: "Preparation",
          body: "You must develop the skills, resources and relationships the vision requires. A vision for a farming enterprise needs agricultural knowledge, capital and market contacts. Commitment without preparation produces enthusiasm that fails under pressure. Preparation often happens quietly, long before the vision becomes visible.",
        },
        {
          heading: "Focus",
          body: "You must concentrate effort rather than scattering it. Pursuing five visions at once usually means none succeed, because time, money and attention are divided too thinly. Focus means doing fewer things with greater depth and protecting the time and resources your main vision needs from competing demands, including attractive side projects.",
        },
        {
          heading: "Endurance",
          body: "You must persist through the long, slow middle, where progress is hard to see. Most visions take longer than expected. Focus without endurance produces bursts of effort that fade. Vision moves forward when all five principles are practised consistently, over years rather than weeks.",
        },
      ],
      check: [
        "What are the five principles of vision execution?",
        "What happens when clarity is present but commitment is missing?",
        "Which principle is weakest in your current pursuit of vision?",
      ],
      insight: "Vision moves forward when clarity, ownership, preparation, focus and endurance work together.",
    }),
    core({
      objectives: [
        "Break a five-year vision into annual goals.",
        "Set quarterly milestones and weekly habits.",
        "Use the breakdown to make progress visible.",
      ],
      hook: "A five-year vision can feel like a mountain seen from its base: inspiring, but overwhelming. The way up is not one giant leap but a path of manageable steps.",
      sections: [
        {
          heading: "Five-year vision to annual goals",
          body: "Start with the five-year vision: the destination. Then ask what must be true at the end of each year for the vision to be on track. If your vision is a mentorship programme for fifty young people a year, year one might be completing training and piloting with five mentees; year two might be recruiting ten mentors. Annual goals turn a distant destination into yearly checkpoints.",
        },
        {
          heading: "Annual goals to quarterly milestones",
          body: "Divide each annual goal into quarterly milestones: specific achievements every three months. For the pilot year, the first quarter might be designing the curriculum, the second recruiting the first five mentees and the third running sessions. Quarterly milestones are close enough to feel urgent and far enough apart to allow real progress.",
        },
        {
          heading: "Milestones to weekly habits",
          body: "Finally, translate milestones into weekly habits: the regular actions that move you forward, such as two hours of curriculum writing every Saturday or one recruitment conversation each week. Weekly habits build quarterly milestones, milestones achieve annual goals and goals fulfil the vision. When the vision feels too big, you only need to ask: what is this week's habit, and have I done it?",
        },
      ],
      check: [
        "What directly builds quarterly milestones?",
        "What would your first annual goal be for your current vision?",
        "What weekly habit will move you towards your next milestone?",
      ],
      insight: "Weekly habits build milestones; milestones build goals; goals fulfil the vision.",
    }),
    core({
      objectives: [
        "Describe the costs of committing to a vision.",
        "Explain why saying no to good ideas is often the hardest cost.",
        "Count the cost of your own vision in advance.",
      ],
      hook: "Before building a house, a wise builder counts the cost. If he does not, he may lay the foundation and leave it unfinished. Visions are abandoned for the same reason every day.",
      sections: [
        {
          heading: "Sacrifice",
          body: "Pursuing a genuine vision requires sacrifice of time, money, comfort and sometimes relationships. Evenings may go to study, savings to investment and leisure to work. Some friends may not understand. Naming these sacrifices honestly helps you decide whether the vision is worth it and prepares you to pay the price willingly rather than resentfully.",
        },
        {
          heading: "Discipline",
          body: "Commitment requires discipline: doing what is needed consistently, even when it is tedious. Much of the work behind a vision is unglamorous, such as keeping records, following up, repeating the same task many times. Discipline carries you through the ordinary days when inspiration is absent.",
        },
        {
          heading: "Saying no to competing good ideas",
          body: "The hardest cost is often saying no to competing good ideas. Good opportunities can distract as much as bad ones, because they are harder to refuse. A new business idea, an attractive partnership or an invitation to lead something else can each pull focus from the vision you have committed to. Protecting your vision means declining some things you would genuinely enjoy.",
        },
        {
          heading: "Counting the cost in advance",
          body: "Counting the cost in advance protects you from discouragement. When you know what the vision will demand, you are less surprised when sacrifice arrives. Many visions fail not because the cost was too high, but because it was never counted, and the person gave up when it appeared.",
        },
      ],
      check: [
        "What are the main costs of commitment to a vision?",
        "Why can good opportunities be as distracting as bad ones?",
        "What sacrifice will your vision require in the next year?",
      ],
      insight: "Count the cost before you start, and you are less likely to stop.",
    }),
    core({
      objectives: [
        "Identify four common vision killers.",
        "Apply a response to each vision killer.",
        "Prepare for valley seasons between planting and harvest.",
      ],
      hook: "Visions rarely die in one blow. They are worn down by delay, criticism, setbacks and long seasons where nothing seems to grow. Knowing these enemies in advance helps you outlast them.",
      sections: [
        {
          heading: "Procrastination",
          body: "Procrastination delays action until momentum is lost. It often sounds reasonable: \"I'll start when I have more money\" or \"I'm waiting for the right time.\" A woman with a clear vision who keeps waiting for the perfect moment may never begin. Procrastination is defeated by starting with small, specific actions today, such as one phone call or one page written, rather than waiting for ideal conditions.",
        },
        {
          heading: "Criticism",
          body: "Criticism comes from others and from your own inner voice. It raises doubts and discourages effort. Not all criticism is wrong; some contains wisdom you need. The skill is to filter it: learn from what is true and release what is not. Consider who is speaking, whether they understand your vision and whether their point holds up on reflection.",
        },
        {
          heading: "Setbacks",
          body: "Failures, losses and closed doors can make you question the whole vision. An entrepreneur whose product launch fails may conclude his vision was wrong. Setbacks are better treated as information and redirection than as final verdicts. Ask what the setback teaches and what adjustment it suggests, rather than whether to abandon everything.",
        },
        {
          heading: "Valley seasons",
          body: "Valley seasons are the periods between planting and harvest, when effort seems unrewarded and progress is invisible. They are a normal part of every significant vision. Valley seasons call for patience, faithfulness and remembering that roots grow before fruit appears. Many visions are abandoned just before the harvest.",
        },
      ],
      check: [
        "What are the four vision killers?",
        "How should a setback be viewed, according to this lesson?",
        "Which vision killer are you facing now, and what is your response?",
      ],
      insight: "Roots grow before fruit appears; do not abandon the field in the valley season.",
    }),
    core({
      objectives: [
        "Describe three rhythms that sustain momentum.",
        "Set up accountability and review rhythms.",
        "Build a learning loop from your experiences.",
      ],
      hook: "Starting a vision is exciting. Sustaining it over years is where most people struggle. Momentum is not kept by willpower alone but by rhythms that keep you moving.",
      sections: [
        {
          heading: "Accountability rhythms",
          body: "Accountability rhythms are regular check-ins with a mentor, partner or group who will ask about your progress. Knowing that someone will ask what you did this month keeps you honest and helps you notice drift early. The best accountability partners are both encouraging and willing to ask hard questions.",
        },
        {
          heading: "Progress reviews",
          body: "Progress reviews are scheduled times, weekly, monthly and quarterly, to assess what has been achieved, what has not and what needs to change. A weekly review keeps habits on track; a monthly review checks milestones; a quarterly review asks whether the plan still fits the vision. Reviews help you adjust before small problems become large.",
        },
        {
          heading: "Continuous learning loops",
          body: "Continuous learning loops mean that each experience, success or failure, is used to improve your approach. After each milestone or setback, ask: what worked, what did not and what will I do differently? Writing the answers down turns experience into wisdom and ensures you keep growing rather than repeating mistakes.",
        },
        {
          heading: "Protection from drift and burnout",
          body: "These three rhythms protect you from both drift and burnout. Accountability keeps you honest, reviews keep you on course and learning keeps you improving. They also reveal when you need rest. Over years, these rhythms turn a written vision into a lived reality.",
        },
      ],
      check: [
        "What are the three rhythms that sustain momentum?",
        "Who could be your accountability partner for your vision?",
        "What did your last setback teach you?",
      ],
      insight: "Rhythms of accountability, review and learning turn a written vision into a lived one.",
    }),
  ],
  "PURP 303": [
    core({
      objectives: [
        "Define emergence and sonship as used in this module.",
        "Describe the move from immaturity and passivity to responsible stewardship.",
        "Identify one area where you need to step into greater responsibility.",
      ],
      hook: "A child receives food, shelter and direction. A mature son or daughter in the family receives trust: the keys to the house, a share in decisions, responsibility for others. Emergence is the journey from one to the other.",
      sections: [
        {
          heading: "Out of immaturity and passivity",
          body: "Emergence means stepping out of immaturity and passivity. Immaturity shows itself in blaming others, avoiding responsibility, needing constant supervision and reacting emotionally. Passivity shows itself in waiting for others to act, for opportunities to arrive or for someone else to fix problems. Both keep a person dependent and small, regardless of age or position.",
        },
        {
          heading: "Into responsible, accountable stewardship",
          body: "Emergence means stepping into responsible, accountable stewardship: taking ownership of your life, your choices and what has been entrusted to you. It means moving from receiving only to contributing, from being managed to managing well. Responsibility is not a burden imposed from outside; it is a sign of maturity that others can recognise and trust.",
        },
        {
          heading: "Sonship: a mature identity",
          body: "Sonship, as used in this module, describes a mature identity, one that knows it belongs, carries the family's values and is trusted with responsibility. It is not about gender or age, but about maturity. Positioning for emergence means deliberately growing in character, competence and accountability, so that when opportunities for influence arrive, you are ready. Emergence is not a sudden promotion; it is the visible result of a long, hidden process of maturing.",
        },
      ],
      check: [
        "What does emergence mean in this module?",
        "Why is sonship about maturity rather than gender or age?",
        "Where are you still waiting passively when you should be taking responsibility?",
      ],
      insight: "Emergence is the visible result of a long, hidden process of maturing.",
    }),
    core({
      objectives: [
        "Explain why secure identity is the foundation of maturity.",
        "Recognise how insecurity and pride distort responsibility.",
        "Understand the danger of premature exposure.",
      ],
      hook: "Many gifted people have risen quickly and fallen just as fast. Their talent was real. Their platform simply grew faster than their character.",
      sections: [
        {
          heading: "Secure identity",
          body: "Secure identity is the foundation of maturity. When you know who you are, rooted in your values, purpose and sense of belonging, you are less shaken by others' opinions, success or failure. You can receive praise without becoming proud and criticism without collapsing. Secure people can celebrate others' success because they are not competing for worth.",
        },
        {
          heading: "Insecurity",
          body: "Insecurity seeks constant approval and fears failure. Insecure leaders may avoid hard decisions, surround themselves with flatterers or feel threatened by capable team members. Insecurity distorts responsibility because decisions are made to protect self-image rather than to serve others well.",
        },
        {
          heading: "Pride",
          body: "Pride seeks to prove superiority and resists correction. Proud leaders may take credit, dismiss advice and refuse to admit mistakes. Pride often hides insecurity underneath. Like insecurity, it distorts how a person handles responsibility, making them dangerous to the people they lead.",
        },
        {
          heading: "Premature exposure",
          body: "Secure identity also protects you from premature exposure: stepping into visibility or responsibility before your character can sustain it. A talented young leader offered national visibility after one successful project, but with little experience and an unsettled character, should be cautious. Identity and maturity must grow together with influence, or influence will eventually expose what character cannot support.",
        },
      ],
      check: [
        "How does secure identity protect a person from insecurity and pride?",
        "What is premature exposure, and why is it dangerous?",
        "Is your character growing as fast as your responsibilities?",
      ],
      insight: "Influence should never outgrow character.",
    }),
    core({
      objectives: [
        "Describe the purpose of hidden preparation.",
        "Explain why faithfulness in small things prepares for larger ones.",
        "Make the most of your current season of preparation.",
      ],
      hook: "Before a tree bears fruit, it spends years growing roots no one can see. Many people resent their hidden seasons, not realising this is where future impact is formed.",
      sections: [
        {
          heading: "Honing skills",
          body: "Hidden preparation is the season when skills are developed out of the spotlight. It may look like learning under someone else's leadership, repeating tasks until they are mastered or studying in the evenings while others relax. Skills built in this season become the competence you will rely on when greater responsibility arrives.",
        },
        {
          heading: "Shaping character",
          body: "Hidden seasons also shape character. Serving without recognition tests motives. Waiting for promotion tests patience. Working under a difficult supervisor tests humility and self-control. These pressures, uncomfortable as they are, deepen character in ways that public success never could.",
        },
        {
          heading: "Faithfulness in small assignments",
          body: "Faithfulness in small assignments is the training ground for larger ones. The way you handle a small team, a modest budget or a minor responsibility reveals how you will handle greater ones. Doing a small assignment with excellence and learning from it builds a track record of trustworthiness that eventually opens doors.",
        },
      ],
      check: [
        "What is developed during hidden preparation?",
        "Why does faithfulness in small assignments matter?",
        "What small assignment could you do with greater excellence this month?",
      ],
      insight: "Faithfulness in small assignments prepares you for larger ones.",
    }),
    core({
      objectives: [
        "Distinguish a genuine door of service from a status-driven opportunity.",
        "Apply discernment questions to opportunities.",
        "Combine preparation and courage to seize the right opportunities.",
      ],
      hook: "Opportunities come in two kinds. Some are doors of service that fit your purpose. Others are glittering detours that offer status but lead away from it. Telling them apart is one of the most important skills of a maturing leader.",
      sections: [
        {
          heading: "Discernment",
          body: "Recognising genuine opportunities requires discernment: the ability to evaluate options wisely rather than reacting to excitement or flattery. Discernment slows down long enough to ask good questions, seek counsel and consider long-term consequences. It is especially needed when an opportunity looks impressive.",
        },
        {
          heading: "Genuine doors of service",
          body: "A genuine door of service usually aligns with your purpose and vision, uses your gifts, meets a real need and can be pursued with integrity. A helpful test is to ask: does this align with my purpose, use my gifts, meet a real need and keep my integrity? If the answer is yes to all four, the opportunity deserves serious consideration.",
        },
        {
          heading: "Status-driven opportunities",
          body: "A status-driven opportunity may offer visibility, prestige or money, but it pulls you away from purpose or requires you to compromise your values. Such opportunities are tempting because they feed ego and promise recognition. Chasing status often leads to roles that do not fit, drain energy and damage integrity.",
        },
        {
          heading: "Readiness and courage",
          body: "Seizing opportunities requires readiness and courage. When a genuine door opens, preparation allows you to walk through it confidently. Hesitation can cause opportunities to pass. The combination of discernment, preparation and courage allows you to step into the right opportunities at the right time.",
        },
      ],
      check: [
        "What four questions help discern a genuine door of service?",
        "How can you recognise a status-driven opportunity?",
        "What opportunity in front of you needs discernment right now?",
      ],
      insight: "Walk through doors of service; resist detours of status.",
    }),
    core({
      objectives: [
        "Describe humility, accountability and servant-heartedness as foundations of influence.",
        "Recognise the temptations that come with growing influence.",
        "Build accountability structures around your influence.",
      ],
      hook: "A respected leader gradually stops accepting feedback and surrounds himself only with people who agree. No single moment marks his decline, but slowly his influence becomes unhealthy.",
      sections: [
        {
          heading: "Humility",
          body: "Humility recognises that influence is a gift and a responsibility, not a reward for superiority. Humble leaders remember where they came from, credit others and stay teachable. Humility does not mean thinking poorly of yourself; it means thinking accurately about yourself and generously about others.",
        },
        {
          heading: "Accountability",
          body: "Accountability means remaining answerable to others, inviting feedback and accepting correction. A leader who stops accepting feedback and listens only to those who agree is losing accountability, even if no one has noticed yet. Healthy leaders build accountability structures around themselves: boards, mentors, peers and honest friends.",
        },
        {
          heading: "Servant-heartedness",
          body: "Servant-heartedness means using influence to meet the needs of others and to help them grow. A servant leader asks, \"What do the people I lead need from me?\" rather than \"What can they do for me?\" This orientation keeps influence focused on impact rather than privilege.",
        },
        {
          heading: "The temptations of influence",
          body: "As influence grows, so does the temptation to become proud, isolated or self-serving. Leaders who keep their influence healthy remain close to the people they serve and keep returning to their purpose. Influence used this way multiplies impact; influence misused destroys trust and harms people.",
        },
      ],
      check: [
        "Which three qualities support responsible use of influence?",
        "What is a warning sign that a leader's accountability is weakening?",
        "Who holds you accountable for how you use your influence?",
      ],
      insight: "Influence stays healthy when it stays humble, accountable and serving.",
    }),
  ],
  "PURP 304": [
    core({
      objectives: [
        "Explain why time is the currency of purpose.",
        "Distinguish being busy from being purposeful.",
        "Assess what your schedule is building.",
      ],
      hook: "Money lost can sometimes be regained. Time spent is gone forever. Every hope, relationship and contribution in your life will be paid for in this one currency.",
      sections: [
        {
          heading: "Time as currency",
          body: "Time is the currency of purpose. Everything you hope to accomplish, every relationship you hope to build and every contribution you hope to make will be paid for in time. How you spend it reveals what you truly value more clearly than anything you say. Looking at last week's calendar honestly is one of the best ways to see your real priorities.",
        },
        {
          heading: "The irreversibility of time",
          body: "Because time is irreversible, it deserves careful stewardship. A child's early years, a parent's last years and the season when a business opportunity is open will not return. Recognising irreversibility is not meant to create anxiety but clarity: some things cannot be postponed indefinitely without being lost.",
        },
        {
          heading: "Busy versus purposeful",
          body: "Being busy is not the same as being purposeful. Many people fill their days with activity yet make little progress on what matters most, because their time is directed by urgency and pressure rather than priorities. Purposeful people are not necessarily less busy, but their time is directed by priorities. The question is not \"How full is my schedule?\" but \"What is my schedule building?\"",
        },
      ],
      check: [
        "Why is time called the currency of purpose?",
        "What is the difference between being busy and being purposeful?",
        "What did your schedule build last week?",
      ],
      insight: "Ask not how full your schedule is, but what it is building.",
    }),
    core({
      objectives: [
        "Distinguish the important from the merely urgent.",
        "Identify chronic time-wasters.",
        "Schedule important tasks first and protect that time.",
      ],
      hook: "The phone rings, a message arrives, a colleague needs something now. By evening, you have been busy all day and have not touched the one task that mattered most.",
      sections: [
        {
          heading: "Urgent tasks",
          body: "Urgent tasks demand immediate attention: phone calls, messages, interruptions, last-minute requests. Some are genuinely important, such as a family emergency. Many are not; they are simply loud. If urgency decides your schedule, your days will be shaped by other people's priorities rather than your own.",
        },
        {
          heading: "Important tasks",
          body: "Important tasks contribute to your purpose and long-term goals: planning, learning, relationship building, health and vision work. They are rarely urgent until it is too late, such as when neglected health becomes illness or a neglected relationship breaks down. Important tasks must be scheduled deliberately because they will not demand attention on their own.",
        },
        {
          heading: "Scheduling priorities first",
          body: "Effective scheduling places important tasks in your calendar first and protects that time, ideally during your best hours of energy. Urgent but unimportant tasks are then fitted around them, delegated or batched together. Protecting two hours each morning for vision work, for example, can transform progress over a year.",
        },
        {
          heading: "Eliminating chronic time-wasters",
          body: "Chronic time-wasters consume time without adding value: excessive social media, unproductive meetings, unnecessary television and constant task-switching. Tracking your time for a week often reveals hours lost to them. Eliminating or reducing these creates space for what matters without adding more hours to the day.",
        },
      ],
      check: [
        "What is the difference between urgent and important tasks?",
        "Why must important tasks be scheduled deliberately?",
        "Which chronic time-waster will you reduce this week?",
      ],
      insight: "Schedule what matters first, or urgency will fill your days.",
    }),
    core({
      objectives: [
        "Describe the four vital relational circles.",
        "Explain what is lost when a circle is missing.",
        "Map and strengthen your own relational circles.",
      ],
      hook: "No one fulfils their purpose alone. The people around you can accelerate your growth or quietly hold you back, and a purposeful life needs relationships in every direction.",
      sections: [
        {
          heading: "Mentors: above you",
          body: "Mentors are people further along the journey who offer wisdom, guidance and correction. They help you avoid mistakes, see blind spots and make better decisions. Without mentors, you repeat avoidable errors and learn everything the hard way. Mentors can be formal or informal, and you may need different mentors for different areas of life.",
        },
        {
          heading: "Peers: beside you",
          body: "Peers, or iron-sharpeners, are people at a similar stage who challenge and encourage you. They understand your pressures because they share them, and they can speak honestly as equals. Without peers, you lack honest challenge and can become isolated or complacent.",
        },
        {
          heading: "Mentees: below you",
          body: "Mentees are people you invest in, passing on what you have learned. Mentoring others multiplies your impact and often deepens your own learning. A person who has mentors, peers and family but invests in no one else is missing this circle, and their learning ends with them.",
        },
        {
          heading: "Community and family: around you",
          body: "Community and family surround you, providing belonging, support and accountability. They are the people who know you over time, celebrate with you and carry you through difficulty. Without them, even successful people can feel alone. Deliberately building all four circles strengthens your capacity to fulfil your purpose.",
        },
      ],
      check: [
        "What are the four vital relational circles?",
        "What is lost when you have no mentees?",
        "Which circle in your life is weakest, and how will you strengthen it?",
      ],
      insight: "Purpose grows in relationships above, beside, below and around you.",
    }),
    core({
      objectives: [
        "Recognise relationships that inspire growth and those that breed compromise.",
        "Set respectful boundaries that protect purpose.",
        "Apply relational discernment to a current relationship.",
      ],
      hook: "\"Show me your friends and I will show you your future\" is an old saying with real wisdom. Relationships shape habits, values and direction more than most people realise.",
      sections: [
        {
          heading: "Relationships that inspire growth",
          body: "Some relationships inspire growth. They encourage your best, challenge your thinking, support your purpose and celebrate your progress. After time with such people, you leave more hopeful, focused or motivated. These relationships deserve investment and protection.",
        },
        {
          heading: "Relationships that breed compromise or distraction",
          body: "Other relationships breed compromise or distraction. They pull you towards habits, values or priorities that conflict with your purpose: heavy drinking, gossip, dishonest deals, constant entertainment or endless complaining. A friend who repeatedly draws you into such habits may care about you, but the relationship is costing you something important.",
        },
        {
          heading: "Relational discernment",
          body: "Relational discernment is the ability to recognise the difference honestly. It requires looking at patterns over time rather than single moments, and asking: who am I becoming in this relationship? It also requires honesty about your own contribution, since you may influence others negatively too.",
        },
        {
          heading: "Boundaries with love",
          body: "Boundaries protect purpose. They are not walls that shut people out, but limits that define how much time, influence and access different relationships receive. Some relationships may need less of your time; some may need clearer expectations; a few may need to end. Boundaries can be set with love and respect, but they must be set.",
        },
      ],
      check: [
        "How can you tell whether a relationship inspires growth or breeds compromise?",
        "What is the purpose of a relational boundary?",
        "Which relationship in your life needs a clearer boundary?",
      ],
      insight: "Boundaries set with love protect your purpose.",
    }),
    core({
      objectives: [
        "Conduct a weekly time audit.",
        "Schedule intentional time with key relationships.",
        "Bring calendar and community into alignment with purpose.",
      ],
      hook: "Purpose is lived in hours and in relationships. If either drifts, purpose drifts with it. Two simple weekly habits can keep both on course.",
      sections: [
        {
          heading: "The weekly time audit",
          body: "A weekly time audit is a short review of how you spent your time, compared with your priorities. Set aside fifteen to thirty minutes at the end of each week. Look at your calendar and notes, ask where your hours went and compare them with what you said mattered. This reveals drift early and lets you adjust before weeks turn into months.",
        },
        {
          heading: "Intentional relational investment",
          body: "Intentional relational investment means scheduling time for mentors, peers, mentees and family rather than leaving relationships to chance. A monthly lunch with a mentor, a fortnightly call with a peer, a regular session with a mentee and protected family time each weekend are examples. Relationships that are only given leftover time often weaken.",
        },
        {
          heading: "Bringing both together",
          body: "These habits are simple but powerful. Combining a weekly time audit with scheduled time for key people aligns both calendar and community with your purpose. Over a year, this can transform the direction of your life, because purpose is lived in the hours you spend and the people you spend them with.",
        },
      ],
      check: [
        "What is a weekly time audit?",
        "Which key relationships need a scheduled place in your calendar?",
        "When will you do your first weekly time audit?",
      ],
      insight: "Purpose is lived in hours and relationships; align both every week.",
    }),
  ],
  "PURP 305": [
    core({
      objectives: [
        "Define true relevance.",
        "Explain how purpose strengthens relevance.",
        "Recognise the signs of losing relevance.",
      ],
      hook: "An organisation that once served its community brilliantly keeps running the same programmes year after year. The community's needs have changed. Slowly, people stop coming, and no one inside understands why.",
      sections: [
        {
          heading: "Connected to real human problems",
          body: "True relevance means staying connected to real human problems. A relevant person understands the needs of the people around them: what keeps them awake at night, what they struggle with and what they hope for. This requires listening, observing and spending time with the people you serve rather than assuming you already know.",
        },
        {
          heading: "Offering practical, timely solutions",
          body: "Relevance also means offering practical, timely solutions. Understanding a problem is not enough; you must contribute something useful at the right time. A relevant person keeps their skills current and responds to the challenges of their time. Relevance is not fashion or popularity; it is usefulness to real people with real needs.",
        },
        {
          heading: "How relevance is lost",
          body: "Purpose strengthens relevance, because when you are clear about whom you serve, you naturally pay attention to their needs. People and organisations lose relevance when they stop listening, stop learning or keep offering yesterday's solutions to today's problems. The fix is rarely abandoning purpose; it is adapting how purpose is expressed.",
        },
      ],
      check: [
        "How does this module define true relevance?",
        "What causes people and organisations to lose relevance?",
        "What has changed recently in the needs of the people you serve?",
      ],
      insight: "Relevance is usefulness to real people with real needs.",
    }),
    core({
      objectives: [
        "Distinguish visibility, influence and impact.",
        "Explain why impact endures when visibility fades.",
        "Evaluate your own pursuit of impact.",
      ],
      hook: "A leader has a large online following and frequent media appearances. Yet when asked whose life has changed because of her work, she struggles to answer. She has visibility, perhaps influence, but limited impact.",
      sections: [
        {
          heading: "Visibility: being seen",
          body: "Visibility is being seen: having an audience, a title, a following or public attention. It can be useful, because it can draw support to a cause. But visibility alone produces nothing lasting. Social noise and titles fade quickly as attention moves to the next person or trend.",
        },
        {
          heading: "Influence: affecting others",
          body: "Influence is the ability to affect what others think and do. It can exist with or without visibility; a quiet mentor may influence more deeply than a celebrity. Influence is valuable, but it can also be used for shallow or harmful ends. It becomes meaningful when it leads to real change.",
        },
        {
          heading: "Impact: the difference made",
          body: "Impact is the actual positive difference made: lives transformed, problems solved and communities strengthened. Unlike visibility, impact endures, because it continues in the people and places changed. Purposeful people pursue impact first, welcoming visibility and influence when these serve the impact but not confusing them with it.",
        },
        {
          heading: "The question that matters",
          body: "The question to ask is not \"How many people know me?\" but \"Whose life is better because of what I do?\" This question keeps attention on substance rather than appearance. It can be uncomfortable, but it is the clearest measure of whether your work is truly purposeful.",
        },
      ],
      check: [
        "What is the difference between visibility, influence and impact?",
        "Why does impact endure when visibility fades?",
        "Whose life is better because of what you do?",
      ],
      insight: "Pursue impact first; visibility and influence should serve it.",
    }),
    core({
      objectives: [
        "Name the five engines of impact.",
        "Explain how the engines reinforce one another.",
        "Identify which engine you most need to strengthen.",
      ],
      hook: "A vehicle with one weak engine can still move, but slowly and unreliably. Impact works similarly: it depends on several engines running together.",
      sections: [
        {
          heading: "Purpose clarity",
          body: "Purpose clarity means knowing why you exist and whom you serve. It directs every other engine. Without it, competence, innovation and effort can be spent on things that do not matter, however impressive they look. Clarity helps you choose where to focus, what to ignore and how to measure whether your work is succeeding.",
        },
        {
          heading: "Continuous competence and excellence",
          body: "Continuous competence and excellence means keeping your skills sharp and doing your work well. Purpose without competence produces good intentions with weak results. In a changing world, competence must be renewed regularly through learning and practice.",
        },
        {
          heading: "Servant attitude",
          body: "A servant attitude puts the needs of others at the centre. It keeps competence from becoming self-serving and ensures that skills are directed towards people's real good. Competence without a servant attitude can produce impressive work that benefits only the worker.",
        },
        {
          heading: "Creative innovation",
          body: "Creative innovation means finding new and better solutions to old problems. It might be a new way to deliver services, reach people or use scarce resources, such as mobile money for a savings group or radio lessons for remote learners. Innovation keeps impact growing and relevant, especially when old approaches no longer work.",
        },
        {
          heading: "Ethical stewardship",
          body: "Ethical stewardship means managing resources, relationships and influence with integrity. Innovation without ethics can cause harm, such as an entrepreneur who cuts corners on safety to increase profit. When all five engines run together, impact becomes significant and sustainable.",
        },
      ],
      check: [
        "What are the five engines of impact?",
        "What happens when innovation runs without ethical stewardship?",
        "Which engine is weakest in your work?",
      ],
      insight: "Impact becomes significant and sustainable when all five engines run together.",
    }),
    core({
      objectives: [
        "Identify your four spheres of influence.",
        "List needs and opportunities in each sphere.",
        "Choose actions where you already have influence.",
      ],
      hook: "Many people wait for a bigger platform before they try to make a difference. Meanwhile, they already have influence in places they overlook every day.",
      sections: [
        {
          heading: "Family",
          body: "Family is the sphere where you often have the most influence and the deepest responsibility. Needs here might include children's education and values, care for elderly parents, financial stability or reconciliation between relatives. Actions might include regular family meetings, mentoring a niece or nephew or leading the family in saving together.",
        },
        {
          heading: "Workplace or enterprise",
          body: "In your workplace or enterprise, you have relationships, access and responsibility. Needs might include better systems, staff development, ethical practices or improved customer service. Actions might include mentoring a junior colleague, proposing a process improvement or modelling integrity in a difficult situation.",
        },
        {
          heading: "Faith and civic life",
          body: "Faith communities and civic structures, such as local councils, associations and parent groups, offer platforms for service. Needs might include youth programmes, transparent leadership or support for vulnerable members. Actions might include joining a committee, starting a programme or holding leaders accountable respectfully.",
        },
        {
          heading: "Community",
          body: "Your wider community, including your neighbourhood, village or town, has needs you can see: unemployment, sanitation, security, education. A practical map lists the people you can influence, the needs present and the actions you could take. Starting where you already have influence is usually more effective than waiting for a larger platform.",
        },
      ],
      check: [
        "What are the four spheres of influence?",
        "What need in your workplace could you address this month?",
        "Why is it usually better to start where you already have influence?",
      ],
      insight: "Start making a difference where you already have influence.",
    }),
    core({
      objectives: [
        "Describe four practices that sustain relevance.",
        "Adapt the form of your contribution as seasons change.",
        "Plan to mentor the next generation.",
      ],
      hook: "Some leaders hold on to positions long after they have stopped being useful in them. Others remain valued for decades because they keep learning, listening and preparing others.",
      sections: [
        {
          heading: "Continuous learning",
          body: "Continuous learning keeps your knowledge and skills current. Technologies, markets and community needs change constantly. Leaders who stop learning soon offer outdated solutions. Reading, training, asking younger people questions and trying new approaches all keep you relevant.",
        },
        {
          heading: "Humility",
          body: "Humility keeps you open to new ideas and correction. It allows you to admit when an approach no longer works and to learn from people younger or less experienced than you. Pride, by contrast, makes people defend old methods long after they have stopped serving anyone.",
        },
        {
          heading: "Listening",
          body: "Listening keeps you connected to the changing needs of the people you serve. Regular conversations, feedback and time spent among the people you serve reveal shifts before they become crises. Leaders who stop listening often discover too late that the world has moved on.",
        },
        {
          heading: "Mentoring the next generation",
          body: "Mentoring the next generation ensures that your impact continues beyond your own season. As seasons change, the way you serve may change, from doing to developing, from building to advising. A senior professional who trains a younger colleague to take over her responsibilities is sustaining relevance. The purposeful person adapts the form of their contribution while keeping the purpose constant.",
        },
      ],
      check: [
        "What four practices sustain relevance across seasons?",
        "How might your contribution change form in the next season of life?",
        "Whom could you begin mentoring this year?",
      ],
      insight: "Keep your purpose constant and let the form of your contribution grow with each season.",
    }),
  ],
};
