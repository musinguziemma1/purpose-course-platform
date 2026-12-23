import type { AuthoredModule } from "../types";
import { lesson, q } from "./helpers";

/** Purpose-to-Peace · Level 3: Advanced – Community Peace Leadership. */
export const PEACE_LEVEL_3: Record<string, AuthoredModule> = {
  "P2P 202": {
    lessons: [
      lesson({
        hook: "A garden with only one kind of plant is fragile; one disease can destroy it all. A community is similar: its diversity is one of its greatest strengths.",
        teaching: [
          "Diversity refers to the variety of backgrounds, talents, ages, abilities and viewpoints within a community. Too often, difference is seen as a threat. Yet diverse perspectives are sources of wisdom and innovation: people with different experiences notice different problems and propose different solutions.",
          "Valuing diversity means recognising that every group, including elders and youth, women and men, people with disabilities and people of different faiths and ethnicities, brings something valuable. Communities that welcome diversity make better decisions and are more resilient in times of change.",
        ],
        inPractice: [
          "Inviting young people and elders together to plan a community project.",
          "Seeking the views of people with disabilities when designing a public space.",
          "Learning from the farming knowledge of a newly arrived group in your area.",
        ],
        insight: "Difference is not a threat to community; it is one of its richest resources.",
        practice: "List five kinds of diversity present in your community. For each, write one strength or perspective that group brings, and one way it could be better valued.",
      }),
      lesson({
        hook: "Tolerating someone means allowing them to be present. Including them means making sure they truly belong.",
        teaching: [
          "Inclusion is the practice of ensuring that all people have genuine belonging, an equal voice and fair access to opportunities. It goes beyond mere tolerance, which may allow people to be present while keeping them on the margins. Social cohesion is the sense of shared civic trust and solidarity that holds a community together across its differences.",
          "Inclusion and social cohesion strengthen each other. When people feel included, they trust and contribute to their community. When a community is cohesive, it is better able to manage conflict and work towards shared goals. Peace leaders work to move communities from tolerance to genuine belonging.",
        ],
        inPractice: [
          "Ensuring that women and youth are represented in community decision-making.",
          "Making sure newcomers are invited to community events and meetings.",
          "Creating opportunities for different groups to work together on shared goals.",
        ],
        insight: "Peace grows when people move from being tolerated to truly belonging.",
        practice: "Think of a group in your community that is tolerated but not fully included. Write what genuine inclusion would look like for them and one step that could move the community towards it.",
      }),
      lesson({
        hook: "Exclusion rarely begins with violence. It begins with a stereotype, a joke, an unfair decision or a door quietly closed.",
        teaching: [
          "Exclusion has identifiable roots. Stereotyping assumes that all members of a group share certain traits. Bias leads to unfair treatment based on those assumptions. Favouritism gives advantages to one's own group. Marginalisation pushes certain groups to the edges of community life, away from resources and decisions.",
          "The cost of exclusion is high. Excluded people may feel alienated, resentful and powerless. Over time, this can lead to instability, protest and even violent conflict. Prejudice and discrimination undermine peace by breaking trust between groups and denying people their dignity.",
        ],
        inPractice: [
          "Jokes about a particular ethnic group that normalise disrespect.",
          "Jobs consistently given to members of one group, leaving others resentful.",
          "People with disabilities unable to attend meetings held in inaccessible places.",
        ],
        insight: "Exclusion plants seeds of resentment that can grow into conflict.",
        practice: "Identify one example of stereotyping, bias, favouritism or marginalisation you have observed. Write how it affected the people involved and what could be done to address it.",
      }),
      lesson({
        hook: "Inclusion does not happen by good intentions alone. It is built through deliberate practices.",
        teaching: [
          "Inclusive leadership uses practical methods to make sure everyone can participate. Designing accessible meetings means choosing times, places and languages that allow all to attend. Rotating leadership opportunities gives different people the chance to lead. Amplifying quieter voices means actively inviting contributions from those who speak less. Challenging discriminatory norms means speaking up when customs or attitudes exclude people.",
          "Community leaders can also ensure that marginalised groups participate in decisions by consulting them directly, including them on committees and making sure their concerns are reflected in final decisions. Inclusive leadership builds trust and makes decisions more effective and fair.",
        ],
        inPractice: [
          "Holding meetings at times when working women and youth can attend.",
          "Rotating the chairing of community meetings among different groups.",
          "Asking, \"We haven't heard from the youth yet. What do you think?\"",
        ],
        insight: "Inclusion is designed, not assumed.",
        practice: "Choose a group or meeting you are part of. Write three practical changes that would make it more inclusive, using the practices from this lesson. Propose at least one of these changes to the group.",
      }),
      lesson({
        hook: "Bridges are built one plank at a time. Communities divided by history, faith or ethnicity can be reconnected in the same way.",
        teaching: [
          "Building bridges across divides means creating opportunities for different groups to meet, cooperate and build trust. This can include shared community spaces such as markets, sports fields and community centres; joint projects such as clean-ups, health campaigns and savings groups; and inter-group dialogues where people share experiences and concerns.",
          "These activities foster everyday solidarity: a sense that, despite differences, people share a common future. Relationships formed through shared activities often prove more durable than formal agreements alone.",
        ],
        inPractice: [
          "Organising an inter-faith community clean-up.",
          "Forming a savings group with members from different ethnic backgrounds.",
          "Hosting a dialogue where youth from rival areas share their hopes and fears.",
        ],
        insight: "Shared work builds shared trust.",
        practice: "Identify a situation involving social division or exclusion in your community. Propose practical actions to strengthen inclusion and cohesion, including at least one bridge-building activity. Write this as your Action Plan for Inclusive Community Participation, the module output.",
      }),
    ],
    quiz: [
      q(
        "Why does P2P 202 describe diversity as a community asset?",
        [
          "Because diverse perspectives are sources of wisdom and innovation",
          "Because diversity always causes conflict",
          "Because everyone should think the same",
          "Because diversity is only about ethnicity",
        ],
        0,
        "Different experiences lead to different insights and solutions.",
      ),
      q(
        "How does inclusion differ from tolerance?",
        [
          "They are the same",
          "Tolerance is stronger",
          "Inclusion means genuine belonging and equal voice, not just being allowed to be present",
          "Inclusion means ignoring differences",
        ],
        2,
        "Inclusion moves people from the margins to genuine belonging.",
      ),
      q(
        "Which is a root of exclusion identified in the module?",
        ["Equal voice", "Stereotyping", "Rotating leadership", "Shared projects"],
        1,
        "Stereotyping, bias, favouritism and marginalisation are roots of exclusion.",
      ),
      q(
        "Which is a practice of inclusive leadership?",
        [
          "Holding meetings only at times convenient for leaders",
          "Letting the same people always lead",
          "Ignoring quieter voices",
          "Amplifying quieter voices and rotating leadership opportunities",
        ],
        3,
        "Inclusive leadership designs participation for everyone.",
      ),
      q(
        "How do bridge-building activities foster cohesion?",
        [
          "By creating shared spaces, joint projects and dialogues that build everyday solidarity",
          "By keeping groups apart",
          "By focusing only on differences",
          "By replacing all relationships with formal agreements",
        ],
        0,
        "Shared work builds shared trust across divides.",
      ),
    ],
    exam: [
      q(
        "A community holds all meetings during working hours in a place without ramps. Which groups are most likely to be excluded?",
        [
          "No one",
          "Only the leaders",
          "Working women, youth and people with disabilities",
          "Only visitors",
        ],
        2,
        "Inaccessible times and places exclude groups from participation.",
      ),
      q(
        "Jobs in a local project consistently go to members of one group, and resentment grows among others. What is the main issue?",
        ["Favouritism leading to exclusion", "Diversity", "Inclusion", "Social cohesion"],
        0,
        "Favouritism breeds resentment, alienation and instability.",
      ),
      q(
        "A youth leader notices newcomers attend events but are never asked to contribute. How should their situation be described?",
        [
          "Fully included",
          "Positive peace",
          "Bridge-building",
          "Tolerated but not genuinely included",
        ],
        3,
        "Inclusion requires genuine belonging and an equal voice, not only presence.",
      ),
      q(
        "Which action most directly helps marginalised groups participate in community decisions?",
        [
          "Making decisions quickly without consultation",
          "Consulting them directly and including them on decision-making committees",
          "Informing them after decisions are made",
          "Inviting only their leaders occasionally",
        ],
        1,
        "Direct consultation and representation ensure their concerns shape decisions.",
      ),
      q(
        "Which activity is the best example of building bridges across divides?",
        [
          "An inter-faith community clean-up involving members of different groups",
          "Separate events for each group",
          "Avoiding discussion of differences",
          "Competing for resources",
        ],
        0,
        "Joint projects create everyday solidarity and trust.",
      ),
    ],
  },

  "P2P 203": {
    lessons: [
      lesson({
        hook: "Stopping a fight is important. But if the causes remain, the fight will return.",
        teaching: [
          "Conflict resolution focuses on ending an immediate dispute, often through an agreement or compromise. Conflict transformation goes deeper: it seeks to heal relationships, change destructive patterns and address the root injustices that caused the conflict.",
          "Both have value, but transformation creates more lasting peace. A ceasefire between two groups is resolution; working together to address the unfair land allocation that caused their dispute is transformation. Peace leaders aim not only to stop conflict, but to change the conditions that produce it.",
        ],
        inPractice: [
          "Resolution: two families agree to stop arguing about a boundary.",
          "Transformation: the families jointly survey the land, agree a fair boundary and rebuild their relationship.",
          "Transformation: a school addresses the exclusion behind repeated fights, not only the fights themselves.",
        ],
        insight: "Resolution stops the fire; transformation removes the fuel.",
        practice: "Think of a conflict that was \"resolved\" but keeps returning. Write what resolution achieved and what transformation would require: relationships to heal, patterns to change and injustices to address.",
      }),
      lesson({
        hook: "Doctors diagnose before they prescribe. Peacebuilders must understand a conflict before they try to solve it.",
        teaching: [
          "Joint root-cause analysis means working with the parties to map the conflict together. This includes identifying the actors (who is involved), triggers (what sparks incidents), historical grievances (past events that shape present feelings), resource pressures (competition for land, water or jobs) and shared underlying interests (what both sides ultimately need).",
          "Understanding underlying causes before developing solutions is important because solutions that ignore root causes rarely last. When parties analyse the conflict together, they also begin to see each other's perspectives and discover shared interests, which builds the foundation for collaboration.",
        ],
        inPractice: [
          "Drawing a conflict map showing all groups involved and their relationships.",
          "Listing historical events that each side mentions as sources of grievance.",
          "Identifying a shared interest, such as both groups needing safe access to water.",
        ],
        insight: "Understand the roots before you prescribe the remedy.",
        practice: "Choose a community conflict. Map its actors, triggers, historical grievances, resource pressures and shared interests. Note what you learned that a quick solution might have missed.",
      }),
      lesson({
        hook: "When each side holds tightly to its position, agreement seems impossible. When they focus on their underlying needs, solutions begin to appear.",
        teaching: [
          "Collaborative problem-solving rests on three principles. Separate people from the problem: treat the conflict as a shared challenge rather than a personal battle. Focus on shared needs rather than rigid positions: a position is what someone demands, and a need or interest is why they demand it. Generate win-win options: brainstorm solutions that meet the needs of all parties.",
          "Collaboration helps individuals and groups address shared challenges because it draws on everyone's ideas and builds ownership of the outcome. Solutions created together are more likely to be accepted and sustained than solutions imposed by one side.",
        ],
        inPractice: [
          "Positions: \"We need this land for grazing\" and \"We need it for farming.\" Shared need: livelihoods for both groups.",
          "Win-win option: agreeing seasonal use or designated areas for both activities.",
          "Speaking about \"our problem\" rather than \"your fault\".",
        ],
        insight: "Look past positions to needs, and solutions multiply.",
        practice: "Choose a disagreement you know. Write each party's position and the underlying need behind it. Then brainstorm three win-win options that could meet both sets of needs.",
      }),
      lesson({
        hook: "Agreements made by a few people in a closed room often fail in the open community. Lasting solutions need many hands.",
        teaching: [
          "Stakeholder ownership and co-creation mean engaging everyone affected by a conflict in designing and implementing solutions. This includes elders, who often carry history and authority; youth, who bring energy and are frequently affected; women, whose perspectives are often overlooked; local leaders, who can mobilise support; and directly affected parties, who must live with the outcome.",
          "When stakeholders help shape solutions, they are more likely to support and sustain them. Excluding key groups risks agreements that are ignored or rejected. Co-creation builds legitimacy and commitment.",
        ],
        inPractice: [
          "Including women's groups in negotiations over water access.",
          "Inviting youth representatives to help design a community security plan.",
          "Holding open community meetings to review a proposed agreement before finalising it.",
        ],
        insight: "Solutions stick when the people who live with them help create them.",
        practice: "For a conflict you are analysing, list all stakeholder groups. For each, write what they bring and how they could be meaningfully involved in creating and implementing a solution.",
      }),
      lesson({
        hook: "Signing an agreement is not the end of peacebuilding. In many ways, it is the beginning.",
        teaching: [
          "Rebuilding trust and sustaining agreements requires deliberate follow-up. Transparent follow-up commitments make clear who will do what and by when. Mutual accountability ensures that all parties keep their promises and address breaches fairly. Early-warning check-ins are regular meetings or contacts to detect new tensions before they escalate.",
          "Trust is rebuilt gradually through kept promises and consistent behaviour. Agreements that include follow-up mechanisms are far more likely to last. Peace leaders stay involved after the agreement, supporting implementation and helping parties navigate challenges.",
        ],
        inPractice: [
          "Agreeing monthly check-in meetings between previously conflicting groups.",
          "Publishing a simple list of commitments and responsible people.",
          "Creating a small committee to address any breaches quickly and fairly.",
        ],
        insight: "Peace agreements live or die by their follow-up.",
        practice: "Describe a community conflict and outline how you would use collaborative problem-solving to address its causes and consequences, including stakeholder involvement and follow-up mechanisms to sustain the agreement. Write this as your Collaborative Conflict Transformation Strategy, the module output.",
      }),
    ],
    quiz: [
      q(
        "How does conflict transformation differ from conflict resolution?",
        [
          "Transformation heals relationships, changes destructive patterns and addresses root injustices; resolution ends the immediate dispute",
          "They are the same",
          "Resolution goes deeper than transformation",
          "Transformation ignores root causes",
        ],
        0,
        "Resolution stops the fire; transformation removes the fuel.",
      ),
      q(
        "Which elements are mapped in a joint root-cause analysis?",
        [
          "Only who is to blame",
          "Only recent incidents",
          "Actors, triggers, historical grievances, resource pressures and shared interests",
          "Only the leaders' opinions",
        ],
        2,
        "A full map reveals what quick solutions might miss.",
      ),
      q(
        "What is the difference between a position and an underlying need?",
        [
          "They are the same",
          "A position is what someone demands; a need is why they demand it",
          "A need is always unreasonable",
          "A position is always more important",
        ],
        1,
        "Focusing on needs opens the way to win-win solutions.",
      ),
      q(
        "Why should affected stakeholders help design solutions?",
        [
          "Because it delays decisions",
          "Because leaders lack ideas",
          "Because it guarantees agreement",
          "Because solutions they help create are more likely to be accepted and sustained",
        ],
        3,
        "Co-creation builds legitimacy and commitment.",
      ),
      q(
        "Which is a mechanism for sustaining agreements?",
        [
          "Early-warning check-ins",
          "Ending all contact after signing",
          "Keeping commitments secret",
          "Ignoring breaches",
        ],
        0,
        "Regular check-ins detect tensions before they escalate.",
      ),
    ],
    exam: [
      q(
        "Two groups sign a ceasefire, but the unfair land allocation behind their conflict remains. What has been achieved?",
        [
          "Full conflict transformation",
          "Resolution of the immediate dispute, but not transformation",
          "Positive peace",
          "Social cohesion",
        ],
        1,
        "Without addressing root injustice, the conflict is likely to return.",
      ),
      q(
        "Herders say, \"We need this land for grazing.\" Farmers say, \"We need it for crops.\" What should a collaborative problem-solver focus on?",
        [
          "Deciding who is right",
          "Ignoring both groups",
          "Supporting the stronger group",
          "The shared underlying need for livelihoods, and options such as seasonal or designated use",
        ],
        3,
        "Focusing on needs rather than positions generates win-win options.",
      ),
      q(
        "A peace agreement is drafted by a few leaders without consulting women or youth, and it is widely ignored. What principle was neglected?",
        ["Stakeholder ownership and co-creation", "Emotional regulation", "Negative peace", "Self-awareness"],
        0,
        "Excluding key groups weakens legitimacy and commitment.",
      ),
      q(
        "Before proposing a solution, a mediator maps the actors, triggers and historical grievances with both groups. Why is this important?",
        [
          "To decide who to punish",
          "To delay the process",
          "Because solutions that ignore root causes rarely last, and shared analysis builds understanding",
          "Because it is a legal requirement",
        ],
        2,
        "Joint root-cause analysis lays the foundation for lasting collaboration.",
      ),
      q(
        "After an agreement, previously conflicting groups meet monthly to review commitments. What is this an example of?",
        [
          "Mutual accountability and early-warning check-ins",
          "Negative peace",
          "Favouritism",
          "Avoidance",
        ],
        0,
        "Follow-up mechanisms rebuild trust and sustain agreements.",
      ),
    ],
  },

  "P2P 204": {
    lessons: [
      lesson({
        hook: "Many communities wait for government, donors or outsiders to solve their peace challenges. Mobilised communities discover that much of the solution is already within them.",
        teaching: [
          "Community mobilisation is the process of awakening shared ownership so that communities solve peace challenges together, rather than waiting passively for external rescuers. It involves raising awareness, building relationships, organising people and taking collective action.",
          "Mobilisation is important for peacebuilding because lasting peace depends on local commitment. External support can help, but communities that own their peace efforts are more resilient, more creative and better able to sustain progress when outside help ends.",
        ],
        inPractice: [
          "Residents organising night patrols and dialogue sessions after rising tension.",
          "A village forming a peace committee to resolve local disputes.",
          "Youth groups organising awareness campaigns against violence.",
        ],
        insight: "Communities that own their peace are communities that keep it.",
        practice: "Identify one peace challenge in your community. Write who currently responds to it, how the community could take more ownership and what resources the community already has to address it.",
      }),
      lesson({
        hook: "Advocacy can inflame or it can heal. The difference lies in how it is done.",
        teaching: [
          "Peace advocacy means raising awareness about peace challenges, presenting solutions respectfully to decision-makers and working to shift harmful social norms. Constructive advocacy uses evidence, respectful dialogue and practical proposals rather than hostility or incitement.",
          "Advocacy can address community conflict by bringing hidden issues to light, influencing policies and changing attitudes. For example, advocates might raise awareness about gender-based violence, present proposals to local councils for fair resource distribution or challenge norms that encourage revenge.",
        ],
        inPractice: [
          "Presenting a written proposal to the local council for a community dialogue forum.",
          "Running a radio programme on peaceful conflict resolution.",
          "Engaging religious leaders to speak against retaliation after an incident.",
        ],
        insight: "Constructive advocacy changes minds without making enemies.",
        practice: "Choose a peace issue in your community. Write a short advocacy message for decision-makers that explains the issue, offers a practical solution and is respectful in tone.",
      }),
      lesson({
        hook: "No single group can build peace alone. Coalitions bring together the strengths of many.",
        teaching: [
          "Stakeholder mapping identifies all the groups and individuals who influence or are affected by a peace challenge. Coalition building brings them together around shared goals. Key partners may include different generations (elders and youth), faith traditions, local councils, schools, savings groups such as CESAs (community savings groups) and statutory offices such as police and social services.",
          "Each stakeholder plays a role. Elders provide wisdom and legitimacy. Youth bring energy and reach. Faith leaders shape values. Councils provide authority. Schools educate. Savings groups build trust and economic cooperation. Statutory offices provide protection and services. Together, they create a powerful network for peace.",
        ],
        inPractice: [
          "Mapping all groups affected by a land conflict and their relationships.",
          "Bringing faith leaders from different traditions together for a joint peace message.",
          "Partnering with a savings group to fund a small peace initiative.",
        ],
        insight: "Peace is stronger when many hands hold it together.",
        practice: "Identify the key stakeholders who should be involved in a community peace initiative. For each, write the role they could play and how you would approach them.",
      }),
      lesson({
        hook: "Many community initiatives start with enthusiasm and fade within months. Sustaining participation takes deliberate effort.",
        teaching: [
          "Sustaining grassroots participation requires four practices. Build trust through honesty, reliability and respect for every participant. Celebrate quick wins, small visible successes that show progress and keep people motivated. Rotate responsibilities so that leadership is shared and no one burns out. Maintain transparent communication about decisions, resources and progress.",
          "Community members are encouraged to take part when they see that their contribution matters, that leaders are trustworthy and that progress is real. Participation grows when people feel ownership and appreciation.",
        ],
        inPractice: [
          "Publicly thanking volunteers after each community activity.",
          "Sharing a simple monthly update on what has been achieved and what is next.",
          "Rotating the chair of the peace committee every six months.",
        ],
        insight: "People stay involved when they trust the process and see the progress.",
        practice: "Think of a community group or initiative you know. Write which of the four practices it does well and which it neglects, and propose one change to sustain participation.",
      }),
      lesson({
        hook: "Every community peace initiative begins as a vision. Turning that vision into reality requires a clear, practical plan.",
        teaching: [
          "Designing a community peace initiative means moving from vision to a practical, low-cost action plan. A good plan identifies the issue, the intended participants, the key activities, the resources needed, a timeline and clear indicators of success: measurable signs that the initiative is making a difference.",
          "Low-cost initiatives are often the most sustainable, because they depend on community resources rather than outside funding. Examples include dialogue forums, peace clubs, joint community projects and awareness campaigns. Clear indicators, such as the number of disputes resolved, participants involved or incidents reduced, help track progress and keep the initiative accountable.",
        ],
        inPractice: [
          "Issue: youth involvement in violence. Activity: a weekly sports and dialogue programme.",
          "Indicator: number of youth participating and reduction in reported incidents.",
          "Resources: a community field, volunteer coaches and support from local leaders.",
        ],
        insight: "A clear plan turns a peace vision into peace on the ground.",
        practice: "Develop a brief outline of a community peace initiative, identifying the issue, intended participants, key activities, stakeholders, timeline, indicators of success and expected contribution to peace. Write this as your 90-Day Community Peace Initiative Plan, the module output and level capstone.",
      }),
    ],
    quiz: [
      q(
        "What is community mobilisation?",
        [
          "Waiting for external organisations to solve problems",
          "Awakening shared ownership so communities solve peace challenges together",
          "Moving people out of a community",
          "Relying only on government",
        ],
        1,
        "Communities that own their peace efforts are more resilient.",
      ),
      q(
        "What characterises constructive peace advocacy?",
        [
          "Raising awareness and presenting solutions respectfully, without inciting hostility",
          "Using anger to force change",
          "Spreading rumours to gain attention",
          "Avoiding decision-makers",
        ],
        0,
        "Constructive advocacy changes minds without making enemies.",
      ),
      q(
        "Which of these is a stakeholder in community peacebuilding named in P2P 204?",
        ["Only foreign donors", "Only the police", "Only political parties", "Savings groups such as CESAs"],
        3,
        "Partners include generations, faith traditions, councils, schools, savings groups and statutory offices.",
      ),
      q(
        "Which practice helps sustain grassroots participation?",
        [
          "Keeping decisions secret",
          "Letting one person do everything",
          "Celebrating quick wins and maintaining transparent communication",
          "Ignoring volunteers",
        ],
        2,
        "Trust, quick wins, rotated responsibilities and transparency keep people involved.",
      ),
      q(
        "What should a community peace initiative plan include?",
        [
          "The issue, participants, activities, resources, timeline and indicators of success",
          "Only a vision statement",
          "Only a budget request",
          "Only a list of problems",
        ],
        0,
        "A practical plan turns vision into measurable action.",
      ),
    ],
    exam: [
      q(
        "After tensions rise, residents form a peace committee and organise dialogue sessions instead of waiting for outside help. What is this?",
        ["Community mobilisation", "Negative peace", "Favouritism", "Passive waiting"],
        0,
        "Shared local ownership is the heart of mobilisation.",
      ),
      q(
        "A youth group wants the local council to create a dialogue forum. Which approach reflects constructive advocacy?",
        [
          "Organising an angry protest that blames council members personally",
          "Spreading rumours about the council",
          "Presenting a respectful written proposal backed by community voices and evidence",
          "Ignoring the council",
        ],
        2,
        "Constructive advocacy presents solutions respectfully to decision-makers.",
      ),
      q(
        "Why might a peace initiative involve faith leaders from different traditions?",
        [
          "Because faith leaders control all resources",
          "To exclude other groups",
          "Because religion always causes conflict",
          "Because they shape values and can deliver a shared peace message across communities",
        ],
        3,
        "Coalitions draw on each stakeholder's particular strengths.",
      ),
      q(
        "A peace club starts strong but participation drops after three months. Which change would most likely help?",
        [
          "Celebrating small wins, rotating responsibilities and sharing regular updates",
          "Reducing communication",
          "Letting one leader make all decisions",
          "Ending the club",
        ],
        0,
        "These practices sustain grassroots participation.",
      ),
      q(
        "Which is the best indicator of success for a youth peace initiative?",
        [
          "The organiser's popularity",
          "The number of youth participating and a reduction in reported incidents",
          "The size of the budget",
          "The number of speeches given",
        ],
        1,
        "Clear, measurable indicators track real contribution to peace.",
      ),
    ],
  },
};
