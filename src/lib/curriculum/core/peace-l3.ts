import type { LessonCore } from "../types";
import { core } from "../content/helpers";

/** Purpose-to-Peace · Level 3: the core teaching of each lesson, one section per strand of its topic. */
export const PEACE_CORE_3: Record<string, LessonCore[]> = {
  "P2P 202": [
    core({
      objectives: [
        "Recognise the many forms of diversity in your community.",
        "Explain how diverse perspectives produce wisdom and innovation.",
        "Notice whose voices are missing from decisions.",
      ],
      hook: "A village committee plans a new market using only the views of older men. The design looks good on paper. Then the market opens: there is no shade for mothers with babies, no space for young traders and steps that wheelchair users cannot climb. Every missing voice became a missing solution.",
      sections: [
        {
          heading: "Varied backgrounds and viewpoints",
          body: "Diversity refers to the variety within a community: different ethnicities, faiths, languages, economic situations, political views and life experiences. Too often, difference is seen as a threat. Yet people with different backgrounds notice different problems, because they live different realities. A community that hears only one kind of voice sees only part of the picture.",
        },
        {
          heading: "Ages, talents and abilities",
          body: "Diversity also includes age, talent and ability. Elders carry memory, wisdom and authority. Youth bring energy, new skills and familiarity with technology. People with disabilities understand barriers others never notice. Every group, including women and men, brings something valuable. Valuing diversity means recognising these contributions rather than treating some groups as passive recipients.",
        },
        {
          heading: "A source of wisdom",
          body: "Diverse perspectives are sources of wisdom. Decisions tested by many viewpoints are more likely to work for everyone and less likely to create resentment. The market designed with only one group's views failed because the wisdom of mothers, young traders and people with disabilities was never invited. A missing voices check, asking \"Who is not here, and what would they say?\", prevents such failures.",
        },
        {
          heading: "A source of innovation and resilience",
          body: "Diversity also drives innovation: when people with different experiences combine ideas, they find solutions no single group would have imagined. Communities that welcome diversity make better decisions and are more resilient in times of change, because they can draw on a wider range of knowledge, skills and relationships.",
        },
      ],
      check: [
        "Why does P2P 202 describe diversity as a community asset?",
        "Whose voices are usually missing from decisions in your community?",
        "What problem might be solved better with more diverse input?",
      ],
      insight: "Every missing voice is a missing piece of the solution.",
    }),
    core({
      objectives: [
        "Distinguish inclusion from mere tolerance.",
        "Describe genuine belonging, equal voice and shared civic trust.",
        "Explain how inclusion and social cohesion strengthen each other.",
      ],
      hook: "Newcomers to a youth group are allowed to attend every event. They are never asked to speak, plan or lead. After a few months, most stop coming. They were tolerated, but they never belonged.",
      sections: [
        {
          heading: "Beyond mere tolerance",
          body: "Tolerance allows people to be present while keeping them on the margins. It is better than hostility, but it is not enough. Newcomers who attend events but are never asked to contribute are tolerated but not genuinely included. Tolerance says, \"You may stay.\" Inclusion says, \"You belong, and we need you.\"",
        },
        {
          heading: "Genuine belonging",
          body: "Genuine belonging means people feel accepted, valued and part of the group, not guests in someone else's space. It shows in small things: being greeted by name, being invited to share ideas, being trusted with responsibility. People who belong contribute more, defend the group's values and stay through difficult times.",
        },
        {
          heading: "Equal voice",
          body: "Inclusion requires equal voice: everyone has a fair chance to speak, be heard and influence decisions, and fair access to opportunities. Equal voice does not mean everyone gets their way, but it means no group's views are automatically dismissed. When some groups never influence decisions, belonging remains incomplete.",
        },
        {
          heading: "Shared civic trust and social cohesion",
          body: "Social cohesion is the sense of shared civic trust and solidarity that holds a community together across its differences. Inclusion and cohesion strengthen each other: when people feel included, they trust and contribute to their community; when a community is cohesive, it manages conflict better and works towards shared goals. Peace leaders move communities from tolerance to genuine belonging.",
        },
      ],
      check: [
        "How does inclusion differ from tolerance?",
        "What would show that someone genuinely belongs in your group?",
        "Where is your community on the ladder from tolerance to belonging?",
      ],
      insight: "Tolerance lets people stay; inclusion makes them belong.",
    }),
    core({
      objectives: [
        "Recognise stereotyping, bias, favouritism and marginalisation.",
        "Explain how exclusion breeds alienation, resentment and instability.",
        "Spot patterns of exclusion early.",
      ],
      hook: "In a local water project, jobs consistently go to members of one group. No rule says so; it simply keeps happening. Among other groups, resentment grows quietly, then loudly. Soon the project itself is being sabotaged.",
      sections: [
        {
          heading: "Stereotyping",
          body: "Stereotyping assumes that all members of a group share certain traits: that young people are lazy, that a particular ethnic group is dishonest, that women cannot lead. Stereotypes are often repeated as jokes or common sense, which makes them hard to challenge. But they deny people the chance to be seen as individuals.",
        },
        {
          heading: "Bias",
          body: "Bias turns stereotypes into unfair treatment: choosing one candidate over another, listening more to some voices or judging some people more harshly. Bias is often unconscious; people may sincerely believe they are fair. Checking decisions against clear criteria and seeking others' views helps reveal hidden bias.",
        },
        {
          heading: "Favouritism",
          body: "Favouritism gives advantages to one's own group in jobs, contracts, opportunities or protection. When jobs in a project consistently go to one group, the main issue is favouritism leading to exclusion. Even when favouritism comes from loyalty rather than malice, those left out experience it as injustice.",
        },
        {
          heading: "Marginalisation",
          body: "Marginalisation pushes certain groups to the edges of community life, away from resources, services and decisions. It may affect women, youth, people with disabilities, minorities, refugees or the very poor. Marginalised groups often stop participating, which can make their exclusion look like their own choice.",
        },
        {
          heading: "The cost: alienation, resentment and instability",
          body: "The cost of exclusion is high. Excluded people may feel alienated, resentful and powerless. Over time, this can lead to instability, protest and even violent conflict, as people conclude that the system will never treat them fairly. Prejudice and discrimination undermine peace by breaking trust between groups and denying people their dignity.",
        },
      ],
      check: [
        "Which roots of exclusion are identified in P2P 202?",
        "What is the main issue when jobs consistently go to one group?",
        "Which pattern of exclusion can you see in your own community?",
      ],
      insight: "Exclusion plants the seeds of resentment; inclusion removes them.",
    }),
    core({
      objectives: [
        "Design meetings that everyone can attend.",
        "Rotate leadership and amplify quieter voices.",
        "Challenge discriminatory norms and involve marginalised groups in decisions.",
      ],
      hook: "A community holds every meeting at ten in the morning on a weekday, in a hall with steps and no ramp. Then the leaders wonder why working women, young people and people with disabilities never come. The exclusion was built into the plan.",
      sections: [
        {
          heading: "Designing accessible meetings",
          body: "Accessible meetings choose times, places and languages that allow everyone to attend. Meetings held during working hours in a place without ramps are most likely to exclude working women, youth and people with disabilities. Inclusive leaders vary meeting times, choose accessible venues, provide interpretation where needed and consider childcare and transport.",
        },
        {
          heading: "Rotating leadership opportunities",
          body: "Rotating leadership gives different people the chance to chair meetings, lead projects and represent the group. It develops new leaders, prevents a small circle from controlling everything and signals that everyone's leadership is welcome. Rotation should include groups who rarely lead, such as women and youth.",
        },
        {
          heading: "Amplifying quieter voices",
          body: "Some people speak less because of culture, confidence, language or past experience of being dismissed. Inclusive leaders actively invite their contributions: going around the circle, using small groups, asking directly and giving credit to ideas from unexpected sources. Amplifying quieter voices often brings the most valuable insights to the surface.",
        },
        {
          heading: "Challenging discriminatory norms",
          body: "Some customs and attitudes exclude people, for example norms that keep women from speaking in public meetings or that treat people with disabilities as burdens. Inclusive leaders speak up respectfully when norms exclude, explain the cost of exclusion and model a different way. Change is often gradual, but it begins with someone willing to name the problem.",
        },
        {
          heading: "Involving marginalised groups in decisions",
          body: "The most direct way to help marginalised groups participate is to consult them directly and include them on decision-making committees, then make sure their concerns are reflected in final decisions. Consultation without influence is not inclusion. An inclusive meeting checklist helps leaders check access, voice and influence every time.",
        },
      ],
      check: [
        "Which practices of inclusive leadership does P2P 202 describe?",
        "Who is most likely to be excluded by weekday meetings in an inaccessible hall?",
        "What will you change about the next meeting you organise or attend?",
      ],
      insight: "Inclusion is designed in, not hoped for.",
    }),
    core({
      objectives: [
        "Create shared spaces where groups meet.",
        "Organise joint projects across divides.",
        "Use inter-group dialogue to build everyday solidarity.",
      ],
      hook: "After years of suspicion between faith communities in a town, a youth group organises a joint clean-up of the main market. Muslims, Catholics, Anglicans and Pentecostals work side by side for a morning. By lunchtime, people who had never spoken are sharing water and jokes.",
      sections: [
        {
          heading: "Shared community spaces",
          body: "Shared spaces such as markets, sports fields, health centres, schools and community halls are places where different groups meet naturally. When these spaces are safe and welcoming to everyone, they become places where familiarity grows and stereotypes weaken. Peace leaders protect shared spaces and resist efforts to divide them by group.",
        },
        {
          heading: "Joint projects",
          body: "Joint projects bring groups together to achieve something they all care about: clean-ups, health campaigns, savings groups, road repairs or tree planting. Working side by side on a shared goal builds trust in ways that speeches cannot. An inter-faith community clean-up involving members of different groups is a strong example of building bridges across divides.",
        },
        {
          heading: "Inter-group dialogues",
          body: "Inter-group dialogues create safe spaces for people from different groups to share experiences, fears and hopes. Well-facilitated dialogues, using ground rules and equal voice, help people understand why others feel as they do. Dialogue is especially valuable after tension or violence, when misunderstandings and grief are high.",
        },
        {
          heading: "Everyday solidarity",
          body: "These activities foster everyday solidarity: a sense that, despite differences, people share a common future. Relationships formed through shared activities often prove more durable than formal agreements alone, because people have experienced cooperation directly. A bridge-building project plan helps leaders design activities that bring groups together regularly, not just once.",
        },
      ],
      check: [
        "How do bridge-building activities foster cohesion?",
        "Which activity is the best example of building bridges across divides, and why?",
        "What joint project could bring divided groups in your area together?",
      ],
      insight: "People who work side by side find it harder to see each other as enemies.",
    }),
  ],
  "P2P 203": [
    core({
      objectives: [
        "Distinguish conflict resolution from conflict transformation.",
        "Explain why healing relationships and changing patterns matter.",
        "Aim to address root injustices, not only immediate disputes.",
      ],
      hook: "Two groups sign a ceasefire after clashes over land. Everyone celebrates. But the unfair land allocation that caused the clashes remains unchanged. Within two years, the fighting returns, worse than before.",
      sections: [
        {
          heading: "Ending the immediate fight",
          body: "Conflict resolution focuses on ending an immediate dispute, often through an agreement, ceasefire or compromise. Resolution is valuable and sometimes urgent, because it stops harm. But if nothing else changes, the conditions that produced the conflict remain. A ceasefire that leaves the unfair land allocation untouched resolves the immediate dispute without transforming it.",
        },
        {
          heading: "Healing relationships",
          body: "Conflict transformation goes deeper. It seeks to heal relationships damaged by conflict: rebuilding trust, acknowledging harm, offering apologies and creating opportunities for former opponents to cooperate. Healing takes time and often requires patient facilitation, but it makes future conflicts less likely to turn violent.",
        },
        {
          heading: "Changing destructive patterns",
          body: "Transformation also changes destructive patterns: habits of retaliation, rumour-spreading, exclusion or avoiding difficult conversations. These patterns keep conflicts cycling. Replacing them with dialogue, fair processes and early problem-solving changes how the community handles future disagreements.",
        },
        {
          heading: "Addressing root injustices",
          body: "Finally, transformation addresses the root injustices that caused the conflict, such as unfair land allocation, exclusion from decisions or unequal access to resources. Working together to correct these injustices creates lasting peace. Peace leaders aim not only to stop conflict, but to change the conditions that produce it. A \"now and next\" plan separates immediate steps from deeper change.",
        },
      ],
      check: [
        "How does conflict transformation differ from conflict resolution?",
        "What has been achieved when a ceasefire leaves the original injustice in place?",
        "What pattern in your community would need to change for peace to last?",
      ],
      insight: "Resolution stops the fight; transformation changes the conditions that cause it.",
    }),
    core({
      objectives: [
        "Map actors, triggers and historical grievances with the parties.",
        "Identify resource pressures and shared underlying interests.",
        "Understand causes before developing solutions.",
      ],
      hook: "A mediator is invited to settle repeated clashes between two neighbouring communities. Instead of proposing a solution at the first meeting, she asks both groups to map the conflict with her. By the end, each side understands the other in a way they never had before.",
      sections: [
        {
          heading: "Actors",
          body: "Joint root-cause analysis begins by identifying the actors: everyone involved in or affected by the conflict. This includes the main parties, but also elders, youth, women, local officials, businesses and outside influencers. Some actors fuel the conflict; others could help resolve it. Mapping them shows where influence lies.",
        },
        {
          heading: "Triggers",
          body: "Triggers are the events that spark incidents: a cow straying into a garden, a disputed boundary marker, an insult at a funeral or an election result. Triggers are not root causes, but knowing them helps communities prevent incidents and respond quickly when tensions rise.",
        },
        {
          heading: "Historical grievances",
          body: "Historical grievances are past events that shape present feelings, such as earlier violence, land taken decades ago or a broken agreement. Grievances may be invisible to outsiders but feel very real to those who carry them. Acknowledging them respectfully is often necessary before parties can move forward.",
        },
        {
          heading: "Resource pressures",
          body: "Resource pressures, meaning competition for land, water, grazing, jobs or money, often lie beneath conflicts. Population growth, drought or economic hardship can intensify them. Solutions that do not address resource pressures, for example through fair sharing or new resources, rarely last.",
        },
        {
          heading: "Shared underlying interests",
          body: "Finally, the analysis looks for shared underlying interests: what both sides ultimately need, such as safety, livelihoods, respect or a future for their children. When parties analyse the conflict together, they begin to see each other's perspectives and discover these shared interests. Because solutions that ignore root causes rarely last, this shared analysis builds the foundation for collaboration.",
        },
      ],
      check: [
        "Which elements are mapped in a joint root-cause analysis?",
        "Why should root causes be understood before proposing solutions?",
        "What shared interest might two conflicting groups you know have in common?",
      ],
      insight: "Map the conflict together before you try to solve it together.",
    }),
    core({
      objectives: [
        "Separate people from the problem.",
        "Focus on shared needs rather than rigid positions.",
        "Generate win-win options with all parties.",
      ],
      hook: "Herders say, \"We need this land for grazing.\" Farmers say, \"We need it for crops.\" As long as each side repeats its demand, there is no solution. When a facilitator asks what each side actually needs, new options appear.",
      sections: [
        {
          heading: "Separating people from the problem",
          body: "Collaborative problem-solving begins by separating people from the problem. Instead of seeing the other side as the enemy, both sides treat the conflict as a shared challenge. Language helps: \"How can we solve the grazing problem?\" rather than \"How can we stop the herders?\" When people feel respected, they are more willing to work on the problem together.",
        },
        {
          heading: "Shared needs rather than rigid positions",
          body: "A position is what someone demands; a need, or interest, is why they demand it. Herders demand the land because they need pasture and water for their animals. Farmers demand it because they need to grow food. Both share an underlying need for livelihoods. Focusing on needs rather than positions reveals options that rigid demands hide.",
        },
        {
          heading: "Generating win-win options",
          body: "Once needs are clear, the parties brainstorm options that meet the needs of all. For herders and farmers, options might include seasonal grazing after harvest, designated grazing corridors, shared water points or compensation agreements. Good brainstorming separates generating ideas from judging them, so creative options are not dismissed too early.",
        },
        {
          heading: "Why collaboration lasts",
          body: "Collaboration helps individuals and groups address shared challenges because it draws on everyone's ideas and builds ownership of the outcome. Solutions created together are more likely to be accepted and sustained than solutions imposed by one side. A positions-to-interests exercise, asking \"Why do you want that?\" until needs emerge, is a practical first step.",
        },
      ],
      check: [
        "What is the difference between a position and an underlying need?",
        "What should a collaborative problem-solver focus on in the herders and farmers dispute?",
        "What win-win option could address a conflict you know?",
      ],
      insight: "Look beneath the demand to the need, and new solutions appear.",
    }),
    core({
      objectives: [
        "Identify all stakeholders affected by a conflict.",
        "Engage elders, youth, women, local leaders and affected parties in solutions.",
        "Explain why co-created agreements are more likely to stick.",
      ],
      hook: "A peace agreement between two communities is drafted by a handful of male leaders in a closed meeting. Women and youth are never consulted. When the agreement is announced, it is widely ignored, and young men continue the clashes.",
      sections: [
        {
          heading: "Elders",
          body: "Elders often carry history, cultural authority and the respect needed to legitimise agreements. They remember past conflicts and agreements and can explain the roots of current tensions. Their endorsement can persuade communities to accept compromises. Engaging elders respectfully, while ensuring they do not exclude other voices, strengthens any peace process.",
        },
        {
          heading: "Youth",
          body: "Youth bring energy and reach, and they are frequently the people most directly involved in clashes. Agreements made without them may be ignored by the very people who need to change behaviour. Including youth in designing and implementing solutions turns potential spoilers into peace champions.",
        },
        {
          heading: "Women",
          body: "Women's perspectives are often overlooked, even though women are deeply affected by conflict and frequently hold communities together through it. They may see causes and solutions that men miss, such as the impact on children, markets and water collection. Including women in peace processes makes agreements more complete and more durable.",
        },
        {
          heading: "Local leaders and directly affected parties",
          body: "Local leaders, such as councillors, religious leaders and community officials, can mobilise support and provide legitimacy. Directly affected parties, the families and groups who must live with the outcome, must have a real voice in shaping it. An agreement imposed on them is unlikely to hold.",
        },
        {
          heading: "Why co-created agreements stick",
          body: "When stakeholders help shape solutions, they are more likely to support and sustain them. The agreement drafted without women and youth was ignored because stakeholder ownership and co-creation were neglected. A stakeholder circle, mapping everyone affected and planning how each will be involved, helps leaders avoid this mistake. Co-creation builds legitimacy and commitment.",
        },
      ],
      check: [
        "Why should affected stakeholders help design solutions?",
        "What principle was neglected when an agreement drafted without women or youth was ignored?",
        "Which stakeholder group is most often left out of decisions in your community?",
      ],
      insight: "Agreements stick when the people who must keep them helped make them.",
    }),
    core({
      objectives: [
        "Establish transparent follow-up commitments.",
        "Practise mutual accountability between parties.",
        "Use early-warning check-ins to detect new tensions.",
      ],
      hook: "Two groups that once clashed now meet every month to review the commitments in their agreement. Small issues, such as a broken fence or a late payment, are raised and solved at these meetings before they grow. Three years on, the peace is holding.",
      sections: [
        {
          heading: "Transparent follow-up commitments",
          body: "Agreements fail most often in the weeks and months after they are signed. Transparent follow-up commitments make clear who will do what and by when, and they are shared openly with everyone affected. An agreement follow-up card listing each commitment, the responsible person and the deadline helps everyone track progress.",
        },
        {
          heading: "Mutual accountability",
          body: "Mutual accountability means all parties keep their promises and address breaches fairly. It is not one side policing the other; both sides agree to be held to account. Monthly meetings where groups review commitments together, as in the story, are an example of mutual accountability.",
        },
        {
          heading: "Early-warning check-ins",
          body: "Early-warning check-ins are regular meetings or contacts designed to detect new tensions before they escalate: rumours, incidents, unmet commitments or rising frustration. Small problems raised early can be solved quickly. If check-ins reveal threats of violence or crime, they should be reported promptly to the appropriate authorities.",
        },
        {
          heading: "Rebuilding trust gradually",
          body: "Trust is rebuilt gradually through kept promises and consistent behaviour, not through signatures alone. Each commitment honoured adds to the trust account; each broken promise withdraws from it. Peace leaders stay involved after the agreement, supporting implementation and helping parties navigate challenges, because agreements with follow-up mechanisms are far more likely to last.",
        },
      ],
      check: [
        "Which mechanisms help sustain peace agreements?",
        "What is the purpose of early-warning check-ins?",
        "How would you design follow-up for an agreement in your community?",
      ],
      insight: "Peace is not signed once; it is kept, month by month, through follow-up and kept promises.",
    }),
  ],
  "P2P 204": [
    core({
      objectives: [
        "Define community mobilisation.",
        "Awaken shared ownership of peace challenges.",
        "Move communities from waiting for rescuers to acting together.",
      ],
      hook: "After tensions rise between youth from two villages, residents could wait for police, politicians or a non-governmental organisation to arrive. Instead, they form a peace committee and organise dialogue sessions themselves. Within months, the tension has eased.",
      sections: [
        {
          heading: "Awakening shared ownership",
          body: "Community mobilisation is the process of awakening shared ownership, so that people see a peace challenge as \"our problem\" rather than someone else's. Ownership grows when people understand the problem, see how it affects them and believe they can make a difference. Raising awareness through meetings, conversations and stories is often the first step.",
        },
        {
          heading: "Solving peace challenges together",
          body: "Mobilisation brings people together to take collective action: building relationships, organising groups such as peace committees and acting on shared plans. Residents who form a peace committee and organise dialogue sessions are practising community mobilisation. Collective action draws on local knowledge, relationships and resources that outsiders lack.",
        },
        {
          heading: "Rather than waiting for external rescuers",
          body: "Many communities wait passively for external rescuers such as government, donors or organisations to solve their problems. External support can help, and serious crimes and violence must always be reported to the authorities. But communities that own their peace efforts are more resilient, more creative and better able to sustain progress when outside help ends.",
        },
        {
          heading: "From concern to action",
          body: "Mobilisation turns concern into action through a simple path: name the issue, gather people who care, agree on a first step and act together. Starting small, with one dialogue, one meeting or one joint project, builds confidence for larger efforts. Lasting peace depends on local commitment, and mobilisation is how that commitment is built.",
        },
      ],
      check: [
        "What is community mobilisation?",
        "Why are communities that own their peace efforts more resilient?",
        "What peace challenge in your community could be mobilised around?",
      ],
      insight: "Lasting peace is built by communities that stop waiting and start acting together.",
    }),
    core({
      objectives: [
        "Raise awareness about peace challenges responsibly.",
        "Present solutions respectfully to decision-makers.",
        "Work to shift harmful social norms without inciting hostility.",
      ],
      hook: "A youth group wants the local council to create a regular dialogue forum. One member suggests a loud protest outside the council office. Another suggests a written proposal backed by community voices and evidence. Which approach is more likely to work, and to keep the peace?",
      sections: [
        {
          heading: "Raising awareness",
          body: "Peace advocacy begins by raising awareness about peace challenges, bringing hidden issues to light. This might mean sharing facts about gender-based violence, land disputes or youth unemployment through meetings, radio, posters or social media. Responsible awareness-raising uses accurate information and avoids exaggeration or blaming whole groups.",
        },
        {
          heading: "Presenting solutions respectfully to decision-makers",
          body: "Constructive advocates present practical solutions to decision-makers such as councils, chiefs, school boards or religious leaders. A respectful written proposal backed by community voices and evidence is far more effective than hostility. An advocacy one-pager stating the problem, the evidence, the proposed solution and the request helps decision-makers say yes.",
        },
        {
          heading: "Shifting harmful social norms",
          body: "Advocacy also works to shift harmful social norms, such as norms that encourage revenge, tolerate violence against women or exclude certain groups. Norms change through respected voices, personal stories, community dialogue and visible examples of a better way. Change is gradual, so advocates need patience and persistence.",
        },
        {
          heading: "Without inciting hostility",
          body: "Constructive advocacy uses evidence, respectful dialogue and practical proposals rather than hostility or incitement. Advocacy that insults, threatens or blames whole groups may win attention, but it deepens division and can provoke violence. Peace advocates criticise policies and practices, not people's dignity, and they keep channels of dialogue open with those they seek to influence.",
        },
      ],
      check: [
        "What characterises constructive peace advocacy?",
        "Why is a respectful written proposal often more effective than hostility?",
        "What harmful norm in your community would you like to help shift?",
      ],
      insight: "Advocate for change with evidence and respect, and keep the door to dialogue open.",
    }),
    core({
      objectives: [
        "Map stakeholders who influence or are affected by a peace challenge.",
        "Identify the roles of different partners.",
        "Build a coalition around shared goals.",
      ],
      hook: "A peace initiative in a divided town struggles for a year with only a handful of volunteers. Then its leaders map every group with influence: elders, youth, faith leaders, the council, schools, savings groups and the police. Six months later, the initiative has a coalition, and real momentum.",
      sections: [
        {
          heading: "Mapping stakeholders",
          body: "Stakeholder mapping identifies all the groups and individuals who influence or are affected by a peace challenge. An influence and interest grid helps: who has high influence, who is most affected and who could block or support the work? Mapping reveals potential partners that leaders might otherwise overlook.",
        },
        {
          heading: "Across generations",
          body: "Partnering across generations combines the wisdom and legitimacy of elders with the energy and reach of youth. Elders can open doors and endorse initiatives; youth can mobilise peers and use new communication tools. Initiatives that include only one generation miss half their potential.",
        },
        {
          heading: "Faith traditions",
          body: "Faith leaders shape values and are trusted voices in many communities. Involving leaders from different traditions allows them to deliver a shared peace message across communities, showing that peace is a common value rather than one group's agenda. Inter-faith partnerships are especially powerful where divisions follow religious lines.",
        },
        {
          heading: "Local councils and statutory offices",
          body: "Local councils provide authority, resources and the ability to change policies. Statutory offices, such as police, social services and probation, provide protection and services, especially where violence, crime or abuse is involved. Partnering with them ensures that serious cases are handled properly and that community efforts are supported by official structures.",
        },
        {
          heading: "Schools and savings groups (CESAs)",
          body: "Schools educate the next generation and can host peace clubs and dialogue. Savings groups such as CESAs, community savings groups, build trust and economic cooperation among members, often across group lines. Each stakeholder plays a role; together, they form a coalition, a powerful network for peace that no single group could build alone.",
        },
      ],
      check: [
        "Which stakeholders does P2P 204 name for community peacebuilding?",
        "Why might a peace initiative involve faith leaders from different traditions?",
        "Which stakeholder is missing from your current peace efforts?",
      ],
      insight: "No single group can build peace alone; coalitions can.",
    }),
    core({
      objectives: [
        "Build trust among participants.",
        "Celebrate quick wins and rotate responsibilities.",
        "Maintain transparent communication to sustain participation.",
      ],
      hook: "A peace club starts with forty enthusiastic members. Three months later, only eight attend. Nothing dramatic went wrong. People simply stopped seeing progress, the same three people did everything and no one knew what was happening between meetings.",
      sections: [
        {
          heading: "Building trust",
          body: "Sustaining grassroots participation starts with trust. Participants need to believe that leaders are honest, reliable and respectful of every member. Trust is built by keeping commitments, handling money transparently, listening to concerns and treating everyone fairly. Without trust, people quietly drift away.",
        },
        {
          heading: "Celebrating quick wins",
          body: "Quick wins are small, visible successes that show progress: a dispute resolved, a dialogue held, a joint project completed. Celebrating them, through announcements, thank-you moments or simple gatherings, keeps people motivated and shows that their effort matters. Long-term goals need short-term proof.",
        },
        {
          heading: "Rotating responsibilities",
          body: "When the same few people do everything, they burn out and others feel unneeded. Rotating responsibilities, such as chairing meetings, organising events and keeping records, shares leadership, develops new leaders and gives every member a reason to stay involved.",
        },
        {
          heading: "Transparent communication",
          body: "Transparent communication about decisions, resources and progress keeps everyone informed and trusting. Regular updates, through meetings, notice boards, messaging groups or radio, prevent rumours and show that the initiative is active. For a struggling peace club, celebrating small wins, rotating responsibilities and sharing regular updates would most likely restore participation.",
        },
      ],
      check: [
        "Which practices help sustain grassroots participation?",
        "What would you change first in a peace club whose numbers are falling?",
        "How will you keep participants informed between meetings?",
      ],
      insight: "People stay involved when they trust the leaders, see progress, share the work and know what is happening.",
    }),
    core({
      objectives: [
        "Move from a peace vision to a practical action plan.",
        "Design a low-cost initiative that relies on community resources.",
        "Set clear indicators of success.",
      ],
      hook: "A group of young people wants to reduce clashes between youth from neighbouring villages. They have energy, ideas and almost no money. What they need now is not a bigger budget, but a clear, practical plan with a way to know whether it is working.",
      sections: [
        {
          heading: "From vision to a practical plan",
          body: "Designing a community peace initiative means moving from vision to practical action. A good plan identifies the issue it addresses, the intended participants, the key activities, the resources needed and a realistic timeline. Writing these down clarifies thinking, helps recruit partners and makes the initiative accountable.",
        },
        {
          heading: "Low-cost by design",
          body: "Low-cost initiatives are often the most sustainable, because they depend on community resources such as volunteers, shared spaces and local knowledge, rather than outside funding that may end. Examples include dialogue forums, peace clubs, joint community projects, sports events and awareness campaigns. Starting small and growing with success is wiser than waiting for large grants.",
        },
        {
          heading: "Clear indicators of success",
          body: "Indicators of success are measurable signs that the initiative is making a difference: the number of disputes resolved, participants involved or incidents reduced. For a youth peace initiative, the number of youth participating and a reduction in reported incidents are strong indicators. Indicators should measure real change, not just activity.",
        },
        {
          heading: "Tracking progress and staying accountable",
          body: "Indicators help track progress, adjust plans and keep the initiative accountable to the community and partners. Review them regularly, share results openly and celebrate improvements. A peace initiative plan with clear indicators turns good intentions into measurable impact, completing your Purpose-to-Peace journey as a peace leader ready to act.",
        },
      ],
      check: [
        "What should a community peace initiative plan include?",
        "What is the best indicator of success for a youth peace initiative?",
        "What low-cost peace initiative will you design for your community?",
      ],
      insight: "A clear, low-cost plan with honest indicators turns a peace vision into measurable change.",
    }),
  ],
};
