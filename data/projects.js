export const projects = [
  {
    slug: "knight-assist",
    title: "Knight Assist: Trusted AI for Rutgers Students",
    tagline:
      "Students use AI constantly but don't trust it. I researched why, then designed a private, source-verified assistant that makes answers easier to check.",
    cover: "",
    tags: ["UX Research", "Interviews", "Figma Prototype", "Usability Testing", "Heuristic Evaluation"],
    role: "UX Researcher & Designer",
    timeline: "1 week (Oct 12–18, 2026)",
    team: "Team of 4",
    tools: "Figma, Miro, paper sketching",
    note: "Academic project for Intro to UX Design at Rutgers. This is a concept, not an official Rutgers product.",
    stats: [
      { value: "19", label: "students interviewed" },
      { value: "3", label: "personas" },
      { value: "5", label: "usability testers" },
      { value: "12", label: "heuristic findings" },
      { value: "1", label: "major pivot" },
    ],
    links: [
      {
        label: "View Figma prototype",
        href: "https://www.figma.com/design/kAGnwyJZANY1ZLGVGoocTd/Knight-Assist-%E2%80%94-Final-5-screens?node-id=0-1&t=iHZtbjFgIuMKel1R-1",
      },
    ],
    sections: [
      {
        heading: "Overview",
        body: "Rutgers asked how students experience AI in coursework and career planning. After interviewing 19 students, we found they rely on AI constantly but don't trust it, and the rules change from class to class. We designed Knight Assist, a free, private, university-run AI assistant that shows verified sources, compares answers across AI tools, and builds each class's AI rules into the chat. We tested it with 4 students and 1 professor, then ran a 12-issue heuristic evaluation.",
      },
      {
        heading: "The challenge",
        body: "Students rely on AI often, but they can't trust it, and the rules keep changing. We set out to solve five problems:",
        bullets: [
          "Keeping student data secure",
          "Letting students customize response type and change it at any time",
          "Giving access to reliable sources",
          "Helping with citations based on each professor's preferences",
          "Centralizing essential tools and resources in one application",
        ],
      },
      {
        heading: "Research: 19 students, one question about trust",
        body: "We ran semi-structured interviews built around four questions: whether and how students use AI, what problems it causes, whether it will change their field, and what builds or breaks their trust. Later sessions added a fifth topic: would students use a Rutgers-run AI tool? We spoke with 19 students across 17 sessions (14 engineering, 3 health and life sciences, 1 computer science, 1 math; 17 undergraduates and 2 graduate or postdoc students).",
        bullets: [
          "18 of 19 use AI for coursework. The one exception pays for a subscription but avoids it over IP and ethics concerns.",
          "10 of 19 described wrong, made-up, or unreliable answers or sources.",
          "Students verify constantly. At least six used more than one AI tool to cross-check.",
          "Answer depth was inconsistent: some got too much information, others too little.",
          "8 of the 9 students we asked said they would use a Rutgers AI tool, if it was free, web-based, coursework-focused, and let them adjust answer length.",
        ],
        quotes: [
          "I trust AI 20%.",
          "It gives too much information I don't need.",
          "It's easy to use as a shortcut instead of a tool.",
        ],
      },
      {
        heading: "Synthesis: from notes to four pain points",
        body: "We grouped every interview note in Miro by AI use, major, pain points, mood, apps, and desired solutions, then clustered the pain points into four themes.",
        bullets: [
          { label: "Trust", text: "Wrong formulas and answers are hard to spot if you don't already know what to look for, so students double-check everything." },
          { label: "Privacy", text: "Worry about research going onto public platforms, and unclear where data comes from or who sees it." },
          { label: "Sources", text: "Unreliable or made-up sources, missing context, and constant cross-referencing on other platforms." },
          { label: "Time efficiency", text: "Hard to get AI to understand the prompt, and hopping between models and apps." },
        ],
      },
      {
        heading: "Define: three students, one shared need",
        body: "We built three personas from the interview patterns: Miles, the step-by-step solver (math); Casey, the nursing student who needs privacy; and the future-proof builder (computer science grad student). Their majors and moods differ, but all three want AI they can trust, keep private, and still learn from.",
        bullets: [
          { label: "Trusted sources", text: "Rutgers-validated sources, and a way to compare answers." },
          { label: "Privacy", text: "A private mode so data stays theirs." },
          { label: "Learn, don't copy", text: "A Think First approach and control over response length." },
          { label: "Clear rules", text: "Each class's AI rules, plus citation help." },
        ],
      },
      {
        heading: "The pivot: from access to trust",
        body: "We first assumed students needed free access to AI. Rutgers already provides that. The research showed the real gap was trust and reliability, so we redirected the whole concept. From there we moved through themes, personas, scenarios, and paper sketches, chose a main wireframe, presented it, applied the feedback, and finalized it ahead of the first prototype.",
      },
      {
        heading: "The solution: Knight Assist",
        body: "Every feature traces back to something we heard in research.",
        bullets: [
          { label: "Private mode", text: "Students worried about where their data goes. Chats aren't saved, never train AI, and can be deleted in one tap." },
          { label: "Sources panel", text: "Students got unreliable or made-up sources. Each source is labeled (From Rutgers Library, Related but older, Unverified) and students choose which to keep." },
          { label: "Compare", text: "Students were cross-checking in other apps. Compare shows side-by-side answers from ChatGPT, Claude, Gemini Pro, and Grok, with source counts and where the tools agree." },
          { label: "Answer-style sliders", text: "Students got too much or too little detail. They set a short-versus-detailed mix with a live preview." },
          { label: "Class AI rules and citations", text: "Rules change by class. Each chat shows that course's AI policy, and citation help follows the professor's preferences." },
          { label: "One home", text: "Tools were scattered. Courses, Chat, Projects, and Collab live in a single app." },
        ],
      },
      {
        heading: "How it compares",
        body: "Other AI tools help you find answers. Knight Assist helps you trust them. In our competitive assessment, it was the only option offering Rutgers Library sources, your class's AI rules, and AI comparison, while also being private, university-run, and built for learning.",
      },
      {
        heading: "Usability testing",
        body: "We tested the prototype with four students and one professor on three tasks: finding trusted sources, comparing AI answers, and checking class rules and citations.",
        bullets: [
          { label: "What worked", text: "Easy navigation, credible sources, helpful Compare and Citation features, security features, and having everything in one app." },
          { label: "Friction", text: "Screens felt cluttered, testers wanted a desktop format, and icons needed tooltips." },
          { label: "Risks", text: "We can't promise every answer is right, so we position it as easier to verify. Professors must add AI rules to syllabi, and privacy must follow FERPA." },
        ],
      },
      {
        heading: "Heuristic evaluation",
        body: "Before real students used it, we checked whether the design keeps its trust promise or quietly breaks it. Each of us reviewed the screens against Nielsen's 10 usability heuristics and rated severity from 0 to 4. We logged 12 findings: 3 at severity 4, 5 at severity 3, and 4 at severity 2.",
        bullets: [
          { label: "Severity 4: User control", text: "No way to stop or correct a prompt after sending. Fix: add a Stop button until the answer finishes." },
          { label: "Severity 4: System status", text: "Onboarding had no clear order. Fix: show Step 1, Step 2 and one clear Next button." },
          { label: "Severity 4: Recognition over recall", text: "Users had to remember what each icon did. Fix: add tooltips and short labels." },
          { label: "Severity 3: Source credibility", text: "Unverified sources appeared next to verified ones, which conflicted with our credibility promise. Fix: group verified sources first and leave unverified ones unchecked by default." },
          { label: "Severity 2: Consent", text: "A Skip button sat beside the Terms checkbox, so users could start without consent. Fix: remove Skip, or make Skip keep Private mode on." },
        ],
        takeaway: "The trust promise was strongest in content (sources, privacy) and weakest in interaction clarity. All three severity-4 issues were about control, order, and labeling, so those come before new features.",
      },
      {
        heading: "Next iteration",
        body: "Every planned change came from a real tester.",
        bullets: [
          "Screens felt cluttered → simplify the layout",
          "Icons were unclear → add labels and tooltips",
          "Testers wanted a desktop version → build a desktop and web app",
          "Class AI rules were missing → add a quick form for professors to enter their AI rules",
        ],
      },
      {
        heading: "Impact and next steps",
        body: "The roadmap is to start small, prove trust, then scale: pilot in one Rutgers course for a semester, connect Rutgers Libraries and Canvas, then open it to every student. These are proposed pilot measures, not results we collected:",
        bullets: [
          "Verification effort: time and number of outside tabs needed to confirm an answer",
          "Source quality: share of answers where students keep a Rutgers Library source",
          "Trust: self-rated trust in AI answers (1 to 5) before and after the semester",
          "Policy clarity: share of pilot-course AI rules entered by professors, and share of students who can state their class's rule",
        ],
      },
      {
        heading: "Reflection",
        bullets: [
          { label: "The first problem isn't always the real one", text: "We assumed students needed free AI access. Research showed the gap was trust. I now validate the problem before designing the solution." },
          { label: "Small details carry big risk in a trust product", text: "A Skip button beside the consent checkbox is a minor layout choice, but it could undermine the whole privacy promise." },
          { label: "Claims have to be ones the product can keep", text: "We can't guarantee every AI answer is correct, so we positioned Knight Assist as making answers easier to verify." },
        ],
      },
    ],
  },
  {
    slug: "project-two",
    title: "Project Two",
    tagline: "Another one-line summary.",
    cover: "",
    tags: ["Mobile App", "User Testing"],
    role: "UX/UI Designer",
    timeline: "6 weeks",
    team: "Team of 4",
    tools: "Figma, FigJam",
    sections: [{ heading: "The problem", body: "Placeholder text." }],
  },
];