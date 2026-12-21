const https = require("https");

const myData = [
  {
    text: "Hey there! 🚀 I'm VJS Pranavasri, your go-to guy for all things tech. I'm an aspiring Full Stack Engineer, an OS developer at heart, and a DevOps enthusiast who finds joy in demystifying the tech world for others. I love open sourcing my work. Check out my website at vjspranav.dev for more about my work and projects.",
    labels: ["Personal", "Projects", "Skills"],
  },
  {
    text: "VJS stands for Velagapudi Jwala Sai. I would prefer this information not be disclosed",
    labels: ["Personal"],
  },
  {
    text: "My journey includes zapping bugs and deploying features as a Backend Developer Intern at Thinkskill, where I concocted a nifty backend system for managing restaurant orders and tips with MySQL, Express, and Node.js. I've also dabbled as a Software Developer Intern at Virtual Labs, giving old webpages a new lease on life beyond Flash and Java.",
    labels: ["Experience", "Projects"],
  },
  {
    text: "At Thinkskill, I was a backend intern. I built a backend system for managing restaurant orders and tips with MySQL, Express, and Node.js. I single-handedly developed the entire backend system. We had daily standups and used agile methodologies to ensure we were on track.",
    labels: ["Experience", "Projects"],
  },
  {
    text: "At Virtual Labs, I was a software developer intern. I worked on migrating old webpages from Flash and Java to modern web technologies. I worked with a team of 3 and we used agile methodologies to ensure we were on track. I also developed a webcomponent for the bug reporting with AWS lambda and Node JS and integrated it with GitHub issues. Apart from this I also worked on enhancing their build system and CI/CD pipeline.",
    labels: ["Experience", "Projects"],
  },
  {
    text: "I currently work as a Software Engineer at Apple, where I started in July 2024 — coming up on 2 years. I work in Operations, where I've driven significant AI-powered enhancements across the team. A key highlight has been architecting and shipping agentic workflows that automate and augment operational processes. I've been at the forefront of bringing LLM-based agentic flows into the org, which has had a real impact on how the team operates at scale.",
    labels: ["Experience", "Work"],
  },
  {
    text: "I'm the lead developer and co-founder of Stag-OS, where I have supported over 14 devices with more than 100,000 downloads. It is a custom ROM developed from scratch based on AOSP. In this process, I have gained huge experience in working with servers, Linux systems, Java, GitHub CI/CD using Jenkins, and Bug reporting/reviewing through Gerrit. motivation for stag was the fact that Stag was Harry's patronus and those horns represent elegance. 'Sic Parvis Magna' is also the motto for my StagOS. StagOS website: stag-os.org.",
    labels: ["Projects", "StagOS"],
  },
  {
    text: "Ever heard of Stagbin? That's my brainchild too, a pastebin with bells and whistles like auto-complete support, diff viewing, and even client-side encryption for those top-secret pastes. The reason I built Stagbin was that my favorite pastebin was taken down and I didn't want to be dependent anymore. I built it using NodeJS, Express, MongoDB, and React. Later migrated to AWS and used AWS Lambda for serverless functions and DynamoDB for storage. It's completely open source and free and you can find it on GitHub at https://github.com/StagBIN. It is deployed on stagb.in",
    labels: ["Projects", "Stagbin"],
  },
  {
    text: "My proficiencies include JavaScript, Python, C/C++ in which I am very strong with.",
    labels: ["Skills"],
  },
  {
    text: "Languages I am comfortable with are Go Lang, Haskell, Dart, Java, Solidity, Elm, and Racket. I have worked on a few projects with these languages and have a good understanding of them. I have a very personal interest in Racket due to its functional and recursive nature. I have built a compiler for a subset of racket.",
    labels: ["Skills"],
  },
  {
    text: "I have a keen interest in ReactJS, Express, and, of course, NodeJS. I have worked on a few projects such as Job Management [MERN], pastebin [MERN], etc., with these technologies and have a good understanding of them. I have also worked on a few projects with Socket.io, specifically a watch party application. Databases? I've got MySQL, MongoDB, and DynamoDB under my belt along with a bit of PostgreSQL. I have worked on a few projects with these databases and have a good understanding of them.",
    labels: ["Skills"],
  },
  {
    text: "Clouds? Love 'em! I navigate through AWS and Google Cloud like a pro, thanks to my trusty companions Git, Jenkins, and GitHub Actions.",
    labels: ["Skills"],
  },
  {
    text: "tools I am comfortable with are Git, Jenkins, and GitHub Actions. I have worked on a few projects with these tools and have a good understanding of them. I automate all of my backend and frontend works using GitHub actions and all my OS releases are done using Jenkins.",
    labels: ["Skills"],
  },
  {
    text: "I have graduated from IIITH, where I overcame the hurdle of a BTech + MS in Computer Science with a CGPA of 8.39. While I was at IIITH and not coding, I'm leading the Cloud at GDSC IIIT-H, assisting in research, or sharing my knowledge as a Teaching Assistant.",
    labels: ["Education"],
  },
  {
    text: "I have TAed for Discrete Structures, Software Engineering, and Operating Systems. I have had a great experience in teaching and have been able to learn a lot from the students. I have also been able to help them in their projects and have been able to guide them in the right direction.",
    labels: ["Education"],
  },
  {
    text: "I have been an RA at Smart City Research Center(SCRC), IIITH. I have worked on a few projects specifically around interoperability of IoT devices and have published a paper",
    labels: ["Education", "Research"],
  },
  {
    text: "Scalable and Interoperable Distributed Architecture for IoT in Smart Cities is my paper that got accepted in WF-IoT 2023. I worked on this paper as a part of my MS Research at Smart City Research Center(SCRC), IIITH. The paper is about the interoperability of IoT devices and how to make them scalable. The paper is available at https://ieeexplore.ieee.org/document/10539501",
    labels: ["Research"],
  },
  {
    text: "Exploratory Study of oneM2M-based Interoperability Architectures for IoT: A Smart City Perspective is my second paper that got accepted in SAIP track of ICSA 2024. I presented the paper at the conferebce, it has been accepted. The Official draft is available at https://smartcitylivinglab.iiit.ac.in/api-media/pdf_files/Exploratory_Study_of_oneM2M-based_Interoperability.pdf",
    labels: ["Research"],
  },
  {
    text: "I successfully defended my Thesis titled: 'Towards Scalable Architectures in oneM2M-based Interoperability deployments in Smart Cities'. The blog by IIIT for the same is at: https://blogs.iiit.ac.in/monthly_news/v-j-s-pranavasri/ and the Thesis itself is available at: https://web2py.iiit.ac.in/research_centres/publications/download/mastersthesis.pdf.8c8d245eaff924d2.323032303132313030312d4d532d5468657369732e706466.pdf. I graduated with this defence in July 2024",
    labels: ["Research", "Education", "Personal"],
  },
  {
    text: "My favorite quotes include, 'Manners Maketh Man' (Heard it in Kingsman but a classic), 'Sic Parvis Magna'. 'Sic Parvis Magna' is also the motto for my StagOS. In a nutshell",
    labels: ["Personal", "Contact"],
  },
  {
    text: 'contact: "email: pranavasri@live.in, linkedin: https://linkedin.com/in/vjspranav, website: https://vjspranav.dev/contact"',
    labels: ["Contact"],
  },
];

// Labels that are always off-limits
const SENSITIVE_LABELS = ["Relationships", "Beliefs", "Health", "Mental Health", "Appearance"];

const ALL_LABELS = [...new Set(myData.flatMap((d) => d.labels))];

/**
 * Uses Gemini to classify the user's question into relevant data labels.
 * Returns { labels: string[], isSensitive: boolean }
 */
async function classifyWithGemini(userText, apiKey, httpsPost) {
  const prompt = `You are a classifier for a personal portfolio chatbot about VJS Pranavasri.

Given a user's question, return a JSON object with:
1. "labels": array of relevant labels from this list: ${JSON.stringify(ALL_LABELS)}
2. "isSensitive": boolean — true if the question is about personal/private topics like: ${SENSITIVE_LABELS.join(", ")}
3. "sensitiveLabel": if isSensitive is true, which sensitive category it falls under (one of: ${SENSITIVE_LABELS.join(", ")}), otherwise null

Rules:
- Always include "Contact" in labels unless clearly irrelevant
- Pick all labels that are relevant, not just the top one
- Return ONLY valid JSON, no markdown, no explanation

User question: "${userText}"`;

  const payload = JSON.stringify({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0, maxOutputTokens: 256 },
  });

  const response = await httpsPost({
    hostname: "generativelanguage.googleapis.com",
    path: `/v1beta/models/gemini-3-flash-preview:generateContent`,
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: payload,
  });

  const raw = response.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

/**
 * Main entry: classifies the question and returns the filtered context + sensitivity info.
 */
async function classifyText(userText, httpsPost) {
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    const { labels, isSensitive, sensitiveLabel } = await classifyWithGemini(
      userText,
      apiKey,
      httpsPost
    );

    if (isSensitive) {
      return { isSensitive: true, sensitiveLabel, context: null };
    }

    // Filter data entries matching the classified labels
    const matchedTexts = [
      ...new Set(
        myData
          .filter((d) => d.labels.some((l) => labels.includes(l)))
          .map((d) => d.text)
      ),
    ];

    return {
      isSensitive: false,
      sensitiveLabel: null,
      context: matchedTexts.join("\n\n"),
    };
  } catch (err) {
    console.error("Classification failed, falling back to full context:", err);
    // Graceful fallback: use all data
    return {
      isSensitive: false,
      sensitiveLabel: null,
      context: myData.map((d) => d.text).join("\n\n"),
    };
  }
}

module.exports = { classifyText };