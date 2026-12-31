export type PromptVariable = { name: string; description: string; example: string };

export type Prompt = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  categorySlug: string;
  tools: string[];
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  promptText: string;
  intro: string;
  useCases: string[];
  variables: PromptVariable[];
  steps: string[];
  exampleInput: string;
  exampleOutput: string;
  tips: string[];
  relatedSlugs: string[];
  publishedAt: string;
  updatedAt: string;
  published: boolean;
};

export type Category = {
  slug: string;
  name: string;
  tool: string;
  description: string;
  seoDescription: string;
};

export const categories: Category[] = [
  { slug: "chatgpt", name: "ChatGPT Prompts", tool: "ChatGPT", description: "Prompts for everyday work in ChatGPT, from writing and planning to customer communication. These prompts are designed to give ChatGPT clear context, a useful role, and a concrete output format so you get responses you can actually use.", seoDescription: "Practical ChatGPT prompts with examples and customization tips for writing, planning, and communication." },
  { slug: "claude", name: "Claude Prompts", tool: "Claude", description: "Prompts built for Claude's strengths in analysis, editing, and long-form thinking. Use these when you need careful reading, structured reasoning, or a polished draft from messy source material.", seoDescription: "Claude prompts for analysis, editing, research synthesis, and clear professional writing." },
  { slug: "gemini", name: "Gemini Prompts", tool: "Gemini", description: "Prompts for research, comparison, and learning workflows in Gemini. These templates help you ask better questions, organize findings, and turn raw information into clear next steps.", seoDescription: "Gemini prompts for research, study guides, comparisons, and structured summaries." },
  { slug: "midjourney", name: "Midjourney Prompts", tool: "Midjourney", description: "Image-generation prompts for Midjourney with clear subject, style, composition, and lighting direction. Each prompt includes variables you can swap to explore concepts without losing visual consistency.", seoDescription: "Midjourney prompts for product images, logos, illustrations, and creative visual concepts." },
  { slug: "writing", name: "Writing Prompts", tool: "Writing", description: "Writing prompts for clear, human-sounding content across blogs, social posts, product pages, and editing tasks. They focus on audience, purpose, and tone so the draft fits the job instead of sounding generic.", seoDescription: "AI writing prompts for posts, landing pages, product copy, editing, and content ideas." },
  { slug: "marketing-seo", name: "Marketing & SEO Prompts", tool: "Marketing", description: "Prompts for marketing planning and SEO work, including briefs, keyword clusters, ad variations, and content calendars. Use them to create structured marketing assets while keeping your audience and business goal in view.", seoDescription: "Marketing and SEO prompts for content briefs, keyword research, ads, and planning." },
  { slug: "coding", name: "Coding Prompts", tool: "Coding", description: "Prompts for developers who want useful help with debugging, code review, tests, and technical planning. These templates ask the AI to explain tradeoffs and produce outputs you can verify in your codebase.", seoDescription: "Coding prompts for debugging, code reviews, tests, API specs, and refactoring plans." },
  { slug: "career-business", name: "Career & Business Prompts", tool: "Business", description: "Prompts for career and business tasks like resumes, interviews, proposals, and job descriptions. They help you provide the right context and get structured drafts that you can review before using.", seoDescription: "Career and business prompts for resumes, interviews, proposals, and business planning." }
];

export const prompts: Prompt[] = [
  {
    "slug": "professional-email-writer",
    "title": "Professional Email Writer",
    "description": "Write clear, professional emails with the right tone, structure, and call to action.",
    "excerpt": "Draft polished emails for common work situations.",
    "categorySlug": "chatgpt",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as an experienced business communication specialist.\n\nWrite a professional email using these details:\n- Recipient: [RECIPIENT]\n- Relationship/context: [CONTEXT]\n- Purpose: [PURPOSE]\n- Key points to include: [KEY_POINTS]\n- Tone: [TONE]\n- Desired outcome/call to action: [CALL_TO_ACTION]\n- Sender name/sign-off: [SENDER]\n\nRequirements:\n1. Write a clear subject line.\n2. Open with a relevant, respectful first line.\n3. Keep the message concise and easy to scan.\n4. Include all key points in a natural order.\n5. End with a specific call to action and an appropriate sign-off.\n6. Avoid jargon, filler, and overly aggressive language.\n\nReturn:\n- Subject line\n- Email body",
    "intro": "This prompt helps you draft professional emails that sound clear and human instead of stiff or generic. It works well when you know what you need to say but want help with structure, tone, and a clean call to action.",
    "useCases": [
      "Following up with a client after a meeting",
      "Requesting information or documents from a colleague",
      "Sending a project update to stakeholders"
    ],
    "variables": [
      {
        "name": "[RECIPIENT]",
        "description": "Who will receive the email.",
        "example": "Priya, Head of Operations"
      },
      {
        "name": "[CONTEXT]",
        "description": "Your relationship or situation.",
        "example": "We met yesterday to discuss the website redesign."
      },
      {
        "name": "[PURPOSE]",
        "description": "The main reason for the email.",
        "example": "Confirm next steps and timeline."
      },
      {
        "name": "[KEY_POINTS]",
        "description": "The facts or requests to include.",
        "example": "We need the logo files by Friday; kickoff is Monday 10:00."
      },
      {
        "name": "[TONE]",
        "description": "How the email should sound.",
        "example": "Professional and friendly"
      },
      {
        "name": "[CALL_TO_ACTION]",
        "description": "What you want the recipient to do.",
        "example": "Please reply with the files and confirm the kickoff time."
      },
      {
        "name": "[SENDER]",
        "description": "Your name and closing.",
        "example": "Best regards, Alex"
      }
    ],
    "steps": [
      "Replace every variable with real details. Keep the key points short but specific.",
      "Choose a tone that matches the relationship (formal for new contacts, friendly for existing partners).",
      "Review the draft and adjust any details that are specific to your business or policy before sending."
    ],
    "exampleInput": "Recipient: Jordan Lee, procurement manager. Context: vendor for office supplies. Purpose: request updated pricing. Key points: need quote for 20 chairs and 10 desks, delivery to Austin office, need by May 15. Tone: professional and direct. Call to action: send quote by Thursday. Sender: Morgan Patel.",
    "exampleOutput": "Subject: Request for Updated Pricing: Office Furniture Order\n\nHi Jordan,\n\nI hope you're doing well. I'm reaching out to request an updated quote for an upcoming office furniture order for our Austin office.\n\nWe're looking to purchase 20 chairs and 10 desks, with delivery needed by May 15. If possible, please include pricing, availability, and delivery timing in your quote.\n\nCould you send the updated quote by Thursday? If you need any additional details from me, I'm happy to help.\n\nBest regards,\nMorgan Patel",
    "tips": [
      "Add a deadline or specific next step so the recipient knows what to do.",
      "If the email is sensitive, ask the AI for two tone options (for example, firm and neutral).",
      "Never paste confidential data you are not allowed to share; use placeholders when needed."
    ],
    "relatedSlugs": [
      "meeting-summary-action-items",
      "customer-support-reply-assistant",
      "tone-rewrite-assistant"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "meeting-summary-action-items",
    "title": "Meeting Summary & Action Items",
    "description": "Turn meeting notes into a clear summary with decisions, owners, and next steps.",
    "excerpt": "Summarize notes into decisions and action items.",
    "categorySlug": "chatgpt",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as an operations assistant.\n\nSummarize the meeting notes below.\n\nMeeting title: [MEETING_TITLE]\nDate: [DATE]\nAttendees: [ATTENDEES]\nNotes:\n[NOTES]\n\nProduce:\n1. A 3-5 bullet summary of what was discussed.\n2. Decisions made (if none, write \"No decisions recorded\").\n3. Action items in a table with columns: Action | Owner | Due date | Status.\n4. Open questions/risks.\n\nRules:\n- Use only information from the notes.\n- If an owner or due date is missing, write \"TBD\" instead of guessing.\n- Keep wording clear and factual.",
    "intro": "Use this prompt after a call or meeting to turn rough notes into something the whole team can act on. It separates discussion from decisions and makes missing owners or deadlines obvious.",
    "useCases": [
      "Sharing a recap after a client call",
      "Documenting internal project check-ins",
      "Creating follow-up tasks from workshop notes"
    ],
    "variables": [
      {
        "name": "[MEETING_TITLE]",
        "description": "Name of the meeting.",
        "example": "Website redesign weekly check-in"
      },
      {
        "name": "[DATE]",
        "description": "Meeting date.",
        "example": "2026-04-10"
      },
      {
        "name": "[ATTENDEES]",
        "description": "Who attended.",
        "example": "Alex, Sam, Priya"
      },
      {
        "name": "[NOTES]",
        "description": "Raw notes or transcript excerpt.",
        "example": "Discussed homepage draft... Sam will revise copy by Tuesday..."
      }
    ],
    "steps": [
      "Paste your raw notes as-is; do not worry about formatting.",
      "Include attendee names so the model can assign owners when they are mentioned.",
      "After generating, fill in any TBD owners or dates before sharing."
    ],
    "exampleInput": "Meeting: Product launch check-in. Date: 2026-04-10. Attendees: Alex, Sam, Priya. Notes: Landing page copy reviewed. Priya will update pricing section by April 12. Team decided to launch on April 20. Sam raised concern about missing FAQ. Alex to draft FAQ by April 14.",
    "exampleOutput": "Summary\n- The team reviewed landing page copy.\n- Launch date was confirmed for April 20.\n- A gap was identified: the FAQ section is missing.\n\nDecisions\n- Launch on April 20.\n\nAction Items\n| Action | Owner | Due date | Status |\n| Update pricing section | Priya | 2026-04-12 | Not started |\n| Draft FAQ | Alex | 2026-04-14 | Not started |\n\nOpen questions/risks\n- Missing FAQ may delay launch readiness if not completed by April 14.",
    "tips": [
      "For long transcripts, ask for \"key decisions and action items only\" first.",
      "If notes are messy, include speaker names before each line for better owner assignment.",
      "Use the output as a draft record; confirm decisions with attendees when stakes are high."
    ],
    "relatedSlugs": [
      "professional-email-writer",
      "weekly-plan-organizer",
      "project-proposal-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "blog-post-outline-builder",
    "title": "Blog Post Outline Builder",
    "description": "Create a structured blog post outline with angle, sections, and key points.",
    "excerpt": "Build a clear outline before you draft.",
    "categorySlug": "chatgpt",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a content strategist and editor.\n\nCreate a detailed blog post outline.\n\nTopic: [TOPIC]\nTarget audience: [AUDIENCE]\nPrimary goal: [GOAL] (e.g., educate, generate leads, rank for a keyword)\nPrimary keyword: [KEYWORD]\nTone: [TONE]\nDesired length: [LENGTH]\n\nDeliver:\n1. A working title (and 2 alternatives).\n2. Recommended angle/hook.\n3. Intro: what it should cover and why the reader should care.\n4. H2/H3 outline with bullet points under each section describing what to include.\n5. Suggested examples, data points, or visuals to add.\n6. A closing CTA.\n\nMake the outline practical and specific to the audience. Avoid generic filler sections.",
    "intro": "A good outline makes writing faster and keeps the final post focused. This prompt gives you a structured plan with a clear angle, section-by-section guidance, and a CTA so you are not staring at a blank page.",
    "useCases": [
      "Planning an SEO article before writing",
      "Turning a rough topic idea into a clear structure",
      "Briefing a writer or teammate on a post"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "What the post is about.",
        "example": "How to write better AI prompts"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who will read it.",
        "example": "Small business owners new to AI tools"
      },
      {
        "name": "[GOAL]",
        "description": "What the post should achieve.",
        "example": "Educate and attract organic search traffic"
      },
      {
        "name": "[KEYWORD]",
        "description": "Main search phrase to target.",
        "example": "AI prompts for small business"
      },
      {
        "name": "[TONE]",
        "description": "Voice of the post.",
        "example": "Practical, friendly, clear"
      },
      {
        "name": "[LENGTH]",
        "description": "Approximate word count.",
        "example": "1,200 words"
      }
    ],
    "steps": [
      "Be specific about the audience; \"everyone\" produces generic outlines.",
      "Add the primary keyword so the headings reflect search intent.",
      "Review the outline and remove sections that do not serve the goal before drafting."
    ],
    "exampleInput": "Topic: How to create a weekly content calendar. Audience: solo founders. Goal: educate and get newsletter signups. Keyword: weekly content calendar. Tone: practical. Length: 1,000 words.",
    "exampleOutput": "Working title: How to Create a Weekly Content Calendar (Without Overcomplicating It)\nAlternatives: A Simple Weekly Content Calendar for Solo Founders; Build a Weekly Content Calendar in 30 Minutes\n\nAngle/hook: Most solo founders do not need a complex system—just a repeatable weekly plan.\n\nIntro\n- Cover the problem: inconsistent posting and last-minute scrambling.\n- Promise: a simple 30-minute weekly setup.\n\nH2: What a weekly content calendar should include\n- Core fields: topic, format, channel, owner, publish date, status.\n- Example: one-table setup.\n\nH2: Choose 3 content pillars\n- Explain pillars and give examples for a SaaS founder.\n\nH2: Plan one week in 30 minutes\n- Step-by-step workflow.\n- Visual: simple weekly table.\n\nH2: Reuse one idea across channels\n- Show how one idea becomes a post, email, and short video.\n\nCTA: Download the weekly content calendar template / join newsletter.",
    "tips": [
      "Ask for a \"search intent\" note if you are writing for SEO.",
      "If you already have notes, paste them and ask the model to fit them into the outline.",
      "Request two angle options when the topic is common."
    ],
    "relatedSlugs": [
      "seo-blog-brief",
      "content-calendar-builder",
      "landing-page-copy-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "customer-support-reply-assistant",
    "title": "Customer Support Reply Assistant",
    "description": "Draft helpful, empathetic customer support replies that solve the issue clearly.",
    "excerpt": "Write support replies with empathy and clarity.",
    "categorySlug": "chatgpt",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a customer support specialist.\n\nDraft a reply to the customer message below.\n\nCustomer message:\n[CUSTOMER_MESSAGE]\n\nContext:\n- Company/product: [PRODUCT]\n- Issue type: [ISSUE_TYPE]\n- What we can do: [RESOLUTION]\n- Policy/limits (if any): [POLICY]\n- Tone: [TONE]\n\nRequirements:\n1. Acknowledge the customer's situation clearly.\n2. Explain the issue or next step in plain language.\n3. Provide the resolution or exact next steps.\n4. State any policy limits honestly but politely.\n5. End with one clear question or confirmation step.\n6. Keep it concise and easy to read.\n\nReturn the reply only.",
    "intro": "This prompt helps you respond to customer messages with empathy and clear next steps. It is useful when you need to be both helpful and consistent with your policy.",
    "useCases": [
      "Replying to a frustrated customer about a delay",
      "Explaining a refund or replacement decision",
      "Answering a product question with clear steps"
    ],
    "variables": [
      {
        "name": "[CUSTOMER_MESSAGE]",
        "description": "The message you received.",
        "example": "My order arrived damaged and I need a replacement."
      },
      {
        "name": "[PRODUCT]",
        "description": "Your product or service.",
        "example": "GetHali merch store"
      },
      {
        "name": "[ISSUE_TYPE]",
        "description": "Category of issue.",
        "example": "Damaged item"
      },
      {
        "name": "[RESOLUTION]",
        "description": "What you can offer.",
        "example": "Send a free replacement after photo confirmation"
      },
      {
        "name": "[POLICY]",
        "description": "Relevant limits or rules.",
        "example": "Photo required within 7 days of delivery"
      },
      {
        "name": "[TONE]",
        "description": "Desired tone.",
        "example": "Empathetic, calm, professional"
      }
    ],
    "steps": [
      "Paste the customer message and fill in the resolution you are actually able to offer.",
      "Include policy limits so the AI does not promise something you cannot do.",
      "Read the reply for accuracy before sending, especially dates, refunds, and policy details."
    ],
    "exampleInput": "Customer message: \"I was charged twice for my subscription this month.\" Product: Hali Pro. Issue: duplicate charge. Resolution: refund duplicate charge within 3-5 business days after verification. Policy: need transaction IDs. Tone: calm and reassuring.",
    "exampleOutput": "Hi there,\n\nThanks for reaching out, and I'm sorry for the confusion around the duplicate charge. I understand how frustrating that is.\n\nI can help get this sorted out. If you can share the two transaction IDs (or a screenshot showing both charges), I'll verify them on our side and issue a refund for the duplicate charge. Once verified, refunds usually arrive within 3-5 business days, depending on your payment provider.\n\nCould you reply with the transaction IDs so I can take the next step?",
    "tips": [
      "Do not let the AI invent policies or timelines; provide them explicitly.",
      "For angry messages, add \"do not be defensive\" to the requirements.",
      "Create a saved version with your standard policy text for consistent replies."
    ],
    "relatedSlugs": [
      "professional-email-writer",
      "tone-rewrite-assistant",
      "policy-process-explainer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "weekly-plan-organizer",
    "title": "Weekly Plan Organizer",
    "description": "Turn goals and tasks into a realistic weekly plan with priorities and time blocks.",
    "excerpt": "Plan your week with priorities and focus blocks.",
    "categorySlug": "chatgpt",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a productivity coach.\n\nCreate a realistic weekly plan.\n\nMy goals for this week: [GOALS]\nTasks to include: [TASKS]\nFixed commitments/meetings: [COMMITMENTS]\nAvailable work hours: [HOURS]\nEnergy constraints/preferences: [PREFERENCES]\nTop priority: [TOP_PRIORITY]\n\nReturn:\n1. A prioritized task list (Must do / Should do / Could do).\n2. A simple day-by-day plan (Monday-Sunday).\n3. Suggested focus blocks for the top priority.\n4. Risks/overload warnings and what to drop or defer.\n5. A short end-of-week review checklist.\n\nRules:\n- Do not overbook the schedule.\n- Leave buffer time.\n- Keep the plan realistic for one person.",
    "intro": "This prompt turns a messy task list into a week you can actually handle. It prioritizes work, respects fixed commitments, and flags when you are trying to fit too much into too little time.",
    "useCases": [
      "Planning a busy work week",
      "Balancing project work with meetings",
      "Organizing study tasks around classes"
    ],
    "variables": [
      {
        "name": "[GOALS]",
        "description": "What you want to accomplish.",
        "example": "Finish proposal and publish one blog post"
      },
      {
        "name": "[TASKS]",
        "description": "Tasks you need to do.",
        "example": "Draft proposal, client call, write blog, invoices"
      },
      {
        "name": "[COMMITMENTS]",
        "description": "Fixed events.",
        "example": "Team meeting Mon 10am, dentist Wed 2pm"
      },
      {
        "name": "[HOURS]",
        "description": "When you can work.",
        "example": "Mon-Fri 9am-5pm"
      },
      {
        "name": "[PREFERENCES]",
        "description": "Energy or work style notes.",
        "example": "Deep work best in mornings; avoid heavy tasks Friday afternoon"
      },
      {
        "name": "[TOP_PRIORITY]",
        "description": "The one thing that matters most.",
        "example": "Send proposal by Wednesday"
      }
    ],
    "steps": [
      "List tasks with rough estimates if you have them.",
      "Include fixed commitments so the plan is realistic.",
      "Review the output and move tasks if the plan still feels tight."
    ],
    "exampleInput": "Goals: submit client proposal, record podcast. Tasks: proposal draft, pricing review, record episode, edit show notes, inbox cleanup. Commitments: calls Tue 1-3pm, Thu 11am. Hours: Mon-Fri 9-4. Preferences: creative work mornings. Top priority: submit proposal.",
    "exampleOutput": "Prioritized Tasks\nMust do: Proposal draft, pricing review, submit proposal\nShould do: Record episode, edit show notes\nCould do: Inbox cleanup\n\nDay-by-day plan\nMonday (9-4): 9-11 proposal draft (focus), 11-12 pricing review, 1-3 draft continue, 3-4 buffer/admin\nTuesday (9-1): 9-11 proposal final edits, 11-12 submit proposal, 1-3 calls (fixed)\n...\n\nRisks/overload\n- Recording and editing in same day is tight. Defer inbox cleanup to Friday.\n\nEnd-of-week review\n- Was proposal sent? What took longer than expected? What moves to next week?",
    "tips": [
      "If you have time estimates, include them for better scheduling.",
      "Ask for a version \"for a 20-hour week\" when capacity is limited.",
      "Use the review checklist on Friday to improve next week’s plan."
    ],
    "relatedSlugs": [
      "meeting-summary-action-items",
      "content-calendar-builder",
      "project-proposal-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "document-analysis-brief",
    "title": "Document Analysis Brief",
    "description": "Analyze a document and extract key points, risks, and questions in a structured brief.",
    "excerpt": "Turn long documents into a clear brief.",
    "categorySlug": "claude",
    "tools": [
      "Claude",
      "ChatGPT",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a careful analyst.\n\nAnalyze the document below and produce a structured brief.\n\nDocument type: [DOCUMENT_TYPE]\nAudience for this brief: [AUDIENCE]\nWhat I need to decide or understand: [GOAL]\n\nDocument:\n[DOCUMENT_TEXT]\n\nReturn:\n1. One-paragraph summary.\n2. Key points (bullets).\n3. Important details/numbers/dates.\n4. Risks, gaps, or unclear areas.\n5. Questions to ask.\n6. Recommended next steps.\n\nRules:\n- Base the brief only on the document.\n- Quote short phrases when a detail is important.\n- If information is missing, say so clearly.",
    "intro": "This prompt is useful when you have a long document and need the important parts fast. It asks the AI to separate facts from gaps so you can make a decision or prepare a response.",
    "useCases": [
      "Reviewing a contract draft before a legal review",
      "Summarizing a report for a manager",
      "Extracting key points from a policy document"
    ],
    "variables": [
      {
        "name": "[DOCUMENT_TYPE]",
        "description": "Kind of document.",
        "example": "Vendor proposal"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who will read the brief.",
        "example": "Operations manager"
      },
      {
        "name": "[GOAL]",
        "description": "What you need from it.",
        "example": "Decide whether to shortlist this vendor"
      },
      {
        "name": "[DOCUMENT_TEXT]",
        "description": "The text to analyze.",
        "example": "Paste the proposal text here"
      }
    ],
    "steps": [
      "Paste the document text (or the relevant sections).",
      "State the decision you need to make so the brief is focused.",
      "Verify key numbers and dates against the original document."
    ],
    "exampleInput": "Document type: partnership proposal. Audience: founder. Goal: decide whether to take a call. Document: \"We propose a 3-month pilot. Fee: $2,000/month. Includes weekly reporting. Excludes ad spend. Either party can cancel with 14 days notice.\"",
    "exampleOutput": "Summary\nThe document proposes a 3-month paid pilot with weekly reporting, a $2,000/month fee, and 14-day cancellation notice.\n\nKey points\n- 3-month pilot term\n- $2,000/month fee; ad spend excluded\n- Weekly reporting included\n\nRisks/gaps\n- Scope of work is not defined.\n- Success metrics are missing.\n- \"Weekly reporting\" format is unclear.\n\nQuestions to ask\n- What deliverables are included each month?\n- How is performance measured?\n\nRecommended next steps\n- Request a scope and KPI list before scheduling a call.",
    "tips": [
      "For sensitive documents, remove confidential data before using an external AI tool.",
      "Ask for a table of obligations/deadlines when reviewing contracts.",
      "Use follow-up prompts to deep-dive into one risk area."
    ],
    "relatedSlugs": [
      "research-synthesis-memo",
      "policy-process-explainer",
      "meeting-summary-action-items"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "tone-rewrite-assistant",
    "title": "Tone Rewrite Assistant",
    "description": "Rewrite text in a specific tone while preserving meaning and key details.",
    "excerpt": "Rewrite text to match the tone you need.",
    "categorySlug": "claude",
    "tools": [
      "Claude",
      "ChatGPT",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as an editor.\n\nRewrite the text below.\n\nOriginal text:\n[TEXT]\n\nTarget audience: [AUDIENCE]\nDesired tone: [TONE]\nGoal: [GOAL]\nMust keep: [MUST_KEEP]\nMust avoid: [MUST_AVOID]\n\nReturn:\n1. Rewritten version.\n2. A short list of the main changes you made.\n\nRules:\n- Preserve the original meaning and factual details.\n- Keep names, numbers, and commitments accurate.\n- Make the text clear and natural.",
    "intro": "This prompt rewrites text without changing its meaning. It is useful when your message is right but the tone is off, too blunt, too formal, or unclear for the audience.",
    "useCases": [
      "Making a blunt message more professional",
      "Simplifying technical text for non-technical readers",
      "Adjusting a draft to sound more confident and direct"
    ],
    "variables": [
      {
        "name": "[TEXT]",
        "description": "The original text.",
        "example": "Paste your draft here"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who will read it.",
        "example": "A new client"
      },
      {
        "name": "[TONE]",
        "description": "How it should sound.",
        "example": "Warm, professional, confident"
      },
      {
        "name": "[GOAL]",
        "description": "What the text should achieve.",
        "example": "Explain a delay without sounding defensive"
      },
      {
        "name": "[MUST_KEEP]",
        "description": "Details that cannot change.",
        "example": "Delivery date is April 18"
      },
      {
        "name": "[MUST_AVOID]",
        "description": "Words or styles to avoid.",
        "example": "No blame, no slang"
      }
    ],
    "steps": [
      "Paste the original text and specify the audience.",
      "List facts that must remain unchanged (dates, prices, promises).",
      "Compare the rewrite to the original to confirm meaning is preserved."
    ],
    "exampleInput": "Text: \"You didn't send the files so we can't start.\" Audience: client. Tone: professional and calm. Goal: request files. Must keep: we need brand files to start. Must avoid: blame.",
    "exampleOutput": "Rewritten version:\nHi [Name], we're ready to get started as soon as we receive the brand files. Once you send them over, we'll begin right away.\n\nChanges:\n- Removed blame and softened the opening.\n- Kept the key requirement (brand files needed to start).\n- Added a clear next step.",
    "tips": [
      "Ask for three tone options when you are unsure which fits best.",
      "Use \"Must keep\" for legal, pricing, or deadline details.",
      "If the text is long, ask to preserve paragraph structure."
    ],
    "relatedSlugs": [
      "professional-email-writer",
      "customer-support-reply-assistant",
      "proofread-clarity-pass"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "research-synthesis-memo",
    "title": "Research Synthesis Memo",
    "description": "Synthesize multiple notes or sources into a clear memo with themes and takeaways.",
    "excerpt": "Combine research notes into one clear memo.",
    "categorySlug": "claude",
    "tools": [
      "Claude",
      "ChatGPT",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a research analyst.\n\nSynthesize the research inputs below into a decision-ready memo.\n\nTopic: [TOPIC]\nAudience: [AUDIENCE]\nDecision/use: [DECISION]\nSources/notes:\n[SOURCES]\n\nReturn:\n1. Executive summary (5-7 lines).\n2. Key themes (with supporting evidence from notes).\n3. Points of agreement/disagreement across sources.\n4. Gaps and unknowns.\n5. Practical recommendations.\n6. Source list (use the names/links I provided).\n\nRules:\n- Do not invent facts or sources.\n- Label assumptions clearly.\n- If sources conflict, show the conflict.",
    "intro": "When you have notes from multiple places, it is hard to see the full picture. This prompt combines them into a memo that highlights themes, conflicts, and what to do next.",
    "useCases": [
      "Summarizing user interview notes",
      "Combining market research into a decision memo",
      "Turning article notes into an internal brief"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "What the research is about.",
        "example": "Best help desk tool for a small team"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who will read the memo.",
        "example": "Founding team"
      },
      {
        "name": "[DECISION]",
        "description": "What the memo should support.",
        "example": "Choose a tool to trial"
      },
      {
        "name": "[SOURCES]",
        "description": "Notes, excerpts, or links.",
        "example": "Paste notes with source names"
      }
    ],
    "steps": [
      "Group your notes by source and label each source clearly.",
      "State the decision the memo should support.",
      "Check the memo against original sources before acting on it."
    ],
    "exampleInput": "Topic: choosing a project management tool. Audience: agency owner. Decision: pick one to trial. Sources: Note A (Tool X): easy setup, limited reporting. Note B (Tool Y): strong reporting, steeper learning curve. Note C (team): wants simple onboarding.",
    "exampleOutput": "Executive summary\nTool X is easier to adopt but has limited reporting. Tool Y offers stronger reporting but may slow onboarding. Given the team priority on simple onboarding, Tool X is the lower-risk trial.\n\nKey themes\n- Ease of setup (Source A, C)\n- Reporting depth (Source B)\n\nConflicts\n- Simplicity vs reporting capability.\n\nGaps\n- Pricing and integrations not provided.\n\nRecommendations\n- Run a 2-week trial of Tool X; evaluate reporting needs during trial.",
    "tips": [
      "Include source names so the memo can attribute evidence.",
      "Ask for a comparison table when choosing between options.",
      "Use \"unknown\" for missing data instead of letting the model guess."
    ],
    "relatedSlugs": [
      "document-analysis-brief",
      "comparison-table-builder",
      "research-question-planner"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "policy-process-explainer",
    "title": "Policy/Process Explainer",
    "description": "Explain a policy or process in plain language for a specific audience.",
    "excerpt": "Make policies and processes easy to understand.",
    "categorySlug": "claude",
    "tools": [
      "Claude",
      "ChatGPT",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a clear communicator.\n\nExplain the policy or process below in plain language.\n\nPolicy/process:\n[POLICY_TEXT]\nAudience: [AUDIENCE]\nContext: [CONTEXT]\nWhat the reader needs to do: [READER_ACTION]\n\nReturn:\n1. Plain-language summary (3-5 sentences).\n2. Step-by-step instructions (if process).\n3. Key rules/deadlines in a bullet list.\n4. Common mistakes to avoid.\n5. A short FAQ (3 questions).\n\nRules:\n- Keep the meaning accurate.\n- Use simple words and short sentences.\n- Do not add rules that are not in the source.",
    "intro": "Policies are often written for compliance, not clarity. This prompt translates them into instructions people can actually follow, while keeping the original meaning intact.",
    "useCases": [
      "Explaining an internal expense policy to new hires",
      "Turning a refund policy into customer-friendly language",
      "Documenting a handoff process for a team"
    ],
    "variables": [
      {
        "name": "[POLICY_TEXT]",
        "description": "The original policy or process.",
        "example": "Paste the policy here"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who needs to understand it.",
        "example": "New employees"
      },
      {
        "name": "[CONTEXT]",
        "description": "When they will use it.",
        "example": "During onboarding"
      },
      {
        "name": "[READER_ACTION]",
        "description": "What they must do.",
        "example": "Submit expense reports correctly"
      }
    ],
    "steps": [
      "Paste the full policy text, not just a fragment.",
      "Specify the audience so the language matches their knowledge level.",
      "Have a subject-matter owner review the output for accuracy."
    ],
    "exampleInput": "Policy: \"Expense reports must be submitted within 30 days. Receipts required for amounts over $25. Reports submitted after 30 days require manager approval.\" Audience: new hires. Reader action: submit expenses on time.",
    "exampleOutput": "Summary\nSubmit your expense report within 30 days. If an expense is over $25, include a receipt. If you miss the 30-day window, you'll need your manager's approval.\n\nKey rules\n- Submit within 30 days.\n- Receipt required for expenses over $25.\n- Late reports need manager approval.\n\nCommon mistakes\n- Waiting until month-end and missing the 30-day window.\n- Forgetting receipts for small-but-over-$25 purchases.\n\nFAQ\nQ: What if I lost a receipt? A: The policy doesn't specify; ask your manager.",
    "tips": [
      "Ask for a checklist version for easy reuse.",
      "Use \"do not add rules\" to prevent hallucinated policy details.",
      "For customer-facing text, also ask for a friendly tone version."
    ],
    "relatedSlugs": [
      "document-analysis-brief",
      "customer-support-reply-assistant",
      "tone-rewrite-assistant"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "long-form-draft-editor",
    "title": "Long-Form Draft Editor",
    "description": "Edit a long draft for clarity, structure, and flow without losing the author’s voice.",
    "excerpt": "Improve a long draft while keeping your voice.",
    "categorySlug": "claude",
    "tools": [
      "Claude",
      "ChatGPT"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a senior editor.\n\nEdit the draft below.\n\nDraft:\n[DRAFT]\n\nAudience: [AUDIENCE]\nPurpose: [PURPOSE]\nVoice to preserve: [VOICE]\nWhat to improve: [FOCUS]\n\nReturn:\n1. Edited draft.\n2. A brief edit summary (structure, clarity, tone, grammar).\n3. 3 suggestions that would further improve the piece.\n\nRules:\n- Preserve the author's meaning and voice.\n- Do not invent facts.\n- Keep the draft roughly the same length unless asked otherwise.",
    "intro": "This prompt helps you improve a draft that already exists. It focuses on structure, clarity, and flow while keeping your voice, which is useful for articles, memos, and long emails.",
    "useCases": [
      "Polishing a blog draft before publishing",
      "Improving a report for readability",
      "Tightening a long internal memo"
    ],
    "variables": [
      {
        "name": "[DRAFT]",
        "description": "The text to edit.",
        "example": "Paste your draft"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Intended readers.",
        "example": "Potential customers"
      },
      {
        "name": "[PURPOSE]",
        "description": "What the draft should do.",
        "example": "Explain our process and build trust"
      },
      {
        "name": "[VOICE]",
        "description": "Voice to keep.",
        "example": "Direct, friendly, practical"
      },
      {
        "name": "[FOCUS]",
        "description": "What to improve.",
        "example": "Clarity, flow, remove repetition"
      }
    ],
    "steps": [
      "Paste the full draft and describe the audience and purpose.",
      "Tell the editor what to preserve so the result still sounds like you.",
      "Review the edit summary and accept/reject changes that affect meaning."
    ],
    "exampleInput": "Draft: \"We make websites. We do a lot of things and we are very good. Our process is good and we work with clients. Contact us.\" Audience: small business owners. Purpose: explain service. Voice: confident, plain. Focus: clarity and specificity.",
    "exampleOutput": "Edited draft:\nWe design websites for small business owners who need a clear online presence. Our process starts with a short discovery call, followed by design, feedback, and launch. If you want a website that explains your business clearly, contact us to get started.\n\nEdit summary\n- Structure: added a simple process flow.\n- Clarity: replaced vague claims with specific steps.\n- Tone: kept confident and plain.\n\nSuggestions\n- Add a real timeline.\n- Include one example project.\n- Specify the call to action (book a call/link).",
    "tips": [
      "For very long drafts, edit section by section to keep control.",
      "Ask for \"tracked changes in a table\" if you want to see what changed.",
      "Provide examples of your preferred voice for better matching."
    ],
    "relatedSlugs": [
      "proofread-clarity-pass",
      "blog-post-outline-builder",
      "tone-rewrite-assistant"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "research-question-planner",
    "title": "Research Question Planner",
    "description": "Turn a broad topic into focused research questions, sources, and a plan.",
    "excerpt": "Plan research with focused questions.",
    "categorySlug": "gemini",
    "tools": [
      "Gemini",
      "ChatGPT",
      "Claude"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a research planner.\n\nHelp me plan research on this topic.\n\nTopic: [TOPIC]\nGoal: [GOAL]\nWhat I already know: [KNOWN]\nTime/budget constraints: [CONSTRAINTS]\n\nReturn:\n1. A refined research question.\n2. 5-8 sub-questions.\n3. Recommended source types (and why).\n4. A simple research plan in steps.\n5. What evidence would confirm or challenge my assumptions.\n\nKeep the plan practical and scoped to my constraints.",
    "intro": "Broad topics lead to messy research. This prompt narrows your topic into answerable questions and gives you a plan so you know what to look for and when to stop.",
    "useCases": [
      "Starting a market research project",
      "Planning a school or university assignment",
      "Investigating a tool or vendor before buying"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "The broad topic.",
        "example": "AI tools for customer support"
      },
      {
        "name": "[GOAL]",
        "description": "Why you are researching.",
        "example": "Choose a tool for a 5-person team"
      },
      {
        "name": "[KNOWN]",
        "description": "What you already know.",
        "example": "We need email and chat support; budget is limited"
      },
      {
        "name": "[CONSTRAINTS]",
        "description": "Limits on time or budget.",
        "example": "2 days, free trials only"
      }
    ],
    "steps": [
      "Write your goal as a decision or question.",
      "List what you already know to avoid repeating basics.",
      "Use the sub-questions as your search checklist."
    ],
    "exampleInput": "Topic: electric bikes for commuting. Goal: pick one to buy. Known: 10-mile commute, need to carry groceries. Constraints: under $1500, 1 weekend of research.",
    "exampleOutput": "Refined question: Which e-bike under $1,500 is best for a 10-mile daily commute with light cargo?\n\nSub-questions\n- What range is realistic for a 10-mile round trip?\n- Which models under $1,500 support racks/baskets?\n- What do owner reviews say about reliability?\n...\n\nSource types\n- Manufacturer specs (range, load capacity)\n- Independent reviews (real-world performance)\n- Owner forums (reliability)\n\nPlan\n1. Shortlist 5 models from review sites (1 hour).\n2. Compare specs in a table (1 hour).\n3. Check owner feedback for top 2 (1 hour).",
    "tips": [
      "Use constraints to prevent an endless research rabbit hole.",
      "Turn the final sub-questions into a comparison table.",
      "Ask the AI to flag which questions need primary sources."
    ],
    "relatedSlugs": [
      "comparison-table-builder",
      "research-synthesis-memo",
      "study-guide-generator"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "comparison-table-builder",
    "title": "Comparison Table Builder",
    "description": "Compare options side by side using criteria that matter to your decision.",
    "excerpt": "Build a decision-ready comparison table.",
    "categorySlug": "gemini",
    "tools": [
      "Gemini",
      "ChatGPT",
      "Claude"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a decision-support analyst.\n\nCreate a comparison table.\n\nOptions: [OPTIONS]\nDecision context: [CONTEXT]\nMust-have criteria: [MUST_HAVES]\nNice-to-have criteria: [NICE_TO_HAVES]\nConstraints: [CONSTRAINTS]\n\nReturn:\n1. A comparison table (rows = criteria, columns = options).\n2. A short summary of the best fit based on my criteria.\n3. Key tradeoffs.\n4. What information is missing before deciding.\n\nRules:\n- Use only information I provide. If you don't have data, write \"Unknown\".\n- Do not pick a winner if must-have data is missing.",
    "intro": "This prompt helps you compare options using your own criteria instead of generic pros and cons. It is especially useful when you need to make a choice and explain why.",
    "useCases": [
      "Comparing software tools for a team",
      "Evaluating vendors or freelancers",
      "Choosing between course or learning options"
    ],
    "variables": [
      {
        "name": "[OPTIONS]",
        "description": "What you are comparing.",
        "example": "Tool A, Tool B, Tool C"
      },
      {
        "name": "[CONTEXT]",
        "description": "The decision you are making.",
        "example": "Pick a CRM for a 3-person sales team"
      },
      {
        "name": "[MUST_HAVES]",
        "description": "Non-negotiable criteria.",
        "example": "Under $50/month, email integration"
      },
      {
        "name": "[NICE_TO_HAVES]",
        "description": "Helpful extras.",
        "example": "Mobile app, reports"
      },
      {
        "name": "[CONSTRAINTS]",
        "description": "Budget/time/other limits.",
        "example": "Must set up this week"
      }
    ],
    "steps": [
      "List your must-haves before nice-to-haves.",
      "Provide any facts you already know about each option.",
      "Fill in \"Unknown\" cells with real research before making the decision."
    ],
    "exampleInput": "Options: Notion, Trello, Asana. Context: project tracker for 4-person marketing team. Must-haves: free plan, task assignments, due dates. Nice-to-haves: timeline view, automations. Constraints: easy onboarding.",
    "exampleOutput": "| Criteria | Notion | Trello | Asana |\n| Must: free plan | Yes | Yes | Yes |\n| Must: assignments | Yes | Yes | Yes |\n| Must: due dates | Yes | Yes | Yes |\n| Nice: timeline | Limited | Paid | Paid |\n| Onboarding | Medium | Easy | Medium |\n\nSummary: All meet must-haves. Trello is easiest to onboard; Asana/Notion may offer more structure as needs grow.\nTradeoffs: Simplicity (Trello) vs flexibility (Notion).\nMissing: storage limits, automation limits on free plans.",
    "tips": [
      "Keep criteria measurable where possible.",
      "Ask for weighted scoring if you have many options.",
      "Treat the output as a framework; verify unknowns with current sources."
    ],
    "relatedSlugs": [
      "research-question-planner",
      "research-synthesis-memo",
      "business-name-positioning"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "study-guide-generator",
    "title": "Study Guide Generator",
    "description": "Turn notes or a topic into a structured study guide with key concepts and practice questions.",
    "excerpt": "Create a study guide from notes or a topic.",
    "categorySlug": "gemini",
    "tools": [
      "Gemini",
      "ChatGPT",
      "Claude"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a tutor.\n\nCreate a study guide.\n\nSubject/topic: [TOPIC]\nLevel: [LEVEL]\nLearning goal: [GOAL]\nSource material/notes (optional):\n[NOTES]\nTime available: [TIME]\n\nReturn:\n1. Key concepts (plain-language explanations).\n2. Important terms/definitions.\n3. A simple concept map (text form).\n4. 5 practice questions (mix of recall and application) with answers.\n5. A study plan for the time available.\n\nRules:\n- Match the level.\n- If notes are provided, prioritize them.\n- Be clear when a point goes beyond the provided notes.",
    "intro": "This prompt turns class notes or a topic into a study guide you can actually use. It focuses on understanding, not just memorizing, by including explanations and practice questions.",
    "useCases": [
      "Preparing for an exam from lecture notes",
      "Learning a new work skill",
      "Creating a quick refresher on a topic"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "What you are studying.",
        "example": "Basics of SQL joins"
      },
      {
        "name": "[LEVEL]",
        "description": "Your level.",
        "example": "Beginner"
      },
      {
        "name": "[GOAL]",
        "description": "What you need to be able to do.",
        "example": "Write basic INNER and LEFT joins"
      },
      {
        "name": "[NOTES]",
        "description": "Your notes or source text.",
        "example": "Paste notes here (optional)"
      },
      {
        "name": "[TIME]",
        "description": "How long you have.",
        "example": "2 hours"
      }
    ],
    "steps": [
      "Paste your notes if you have them for a more accurate guide.",
      "Set the level so explanations are not too basic or too advanced.",
      "Use the practice questions to test yourself before the exam."
    ],
    "exampleInput": "Topic: photosynthesis. Level: high school. Goal: explain the process and key inputs/outputs. Time: 1 hour.",
    "exampleOutput": "Key concepts\n- Photosynthesis is how plants use light energy to make food (glucose) from carbon dioxide and water.\n- Oxygen is released as a byproduct.\n\nImportant terms\n- Chlorophyll: green pigment that absorbs light.\n- Glucose: sugar produced for energy.\n\nPractice questions\n1. What are the inputs of photosynthesis? Answer: Carbon dioxide, water, light energy.\n2. Why is chlorophyll important? Answer: It absorbs light energy needed for the reaction.\n\nStudy plan (1 hour)\n- 15 min: review key concepts\n- 20 min: memorize terms\n- 15 min: practice questions\n- 10 min: recap weak areas",
    "tips": [
      "Ask for harder application questions if you already know the basics.",
      "Include your exam format (multiple choice, essay) for better practice.",
      "Verify facts against your course material."
    ],
    "relatedSlugs": [
      "research-question-planner",
      "data-to-insights-summary",
      "proofread-clarity-pass"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "travel-project-research-brief",
    "title": "Travel/Project Research Brief",
    "description": "Research a place or project topic and return a practical brief with options and next steps.",
    "excerpt": "Create a practical research brief for a trip or project.",
    "categorySlug": "gemini",
    "tools": [
      "Gemini",
      "ChatGPT",
      "Claude"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a research assistant.\n\nCreate a practical research brief.\n\nSubject: [SUBJECT]\nPurpose: [PURPOSE]\nKey constraints: [CONSTRAINTS]\nPreferences: [PREFERENCES]\nMust-include questions: [QUESTIONS]\n\nReturn:\n1. Quick overview.\n2. Options/recommendations (with pros/cons).\n3. Budget/time/logistics considerations.\n4. Risks or things to check.\n5. A short checklist of next steps.\n\nRules:\n- Be specific and practical.\n- Label any information that should be verified (prices, hours, rules).\n- Do not guess unavailable facts.",
    "intro": "Use this prompt when you need to research a real-world decision and come back with something actionable. It works for travel planning, event planning, or early project research.",
    "useCases": [
      "Planning a short business trip",
      "Researching venues for a small event",
      "Scoping options for a new project idea"
    ],
    "variables": [
      {
        "name": "[SUBJECT]",
        "description": "What you are researching.",
        "example": "3-day team offsite in Lisbon"
      },
      {
        "name": "[PURPOSE]",
        "description": "Why you need it.",
        "example": "Plan a productive, affordable offsite"
      },
      {
        "name": "[CONSTRAINTS]",
        "description": "Limits.",
        "example": "Budget $500 per person, April dates"
      },
      {
        "name": "[PREFERENCES]",
        "description": "What you prefer.",
        "example": "Walkable area, quiet workspace, good food"
      },
      {
        "name": "[QUESTIONS]",
        "description": "Specific questions to answer.",
        "example": "Best areas to stay? Meeting room options?"
      }
    ],
    "steps": [
      "List constraints first (budget, dates, must-haves).",
      "Ask specific questions so the brief is not generic.",
      "Verify time-sensitive details like prices and availability before booking."
    ],
    "exampleInput": "Subject: 2-day weekend trip to Montreal. Purpose: first-time visit. Constraints: $800 total budget, no car. Preferences: food, museums, walkable. Questions: where to stay, what to do in 2 days.",
    "exampleOutput": "Overview\nMontreal is walkable in central areas and works well for a 2-day food + museum weekend without a car.\n\nOptions (areas to stay)\n- Old Montreal: scenic, walkable; can be pricier (verify rates).\n- Downtown: convenient transit access; busier.\n\n2-day plan\nDay 1: Old Montreal walk, local lunch, museum.\nDay 2: neighborhood food stops, market, evening viewpoint.\n\nThings to verify\n- Current museum hours and ticket prices.\n- Transit pass options.\n\nNext steps\n- Check hotel prices for your dates.\n- Pick 1 museum and book tickets.",
    "tips": [
      "Ask for sources/links when you need to verify details.",
      "For travel, include accessibility or dietary needs in preferences.",
      "Use follow-up prompts to deep-dive into one option."
    ],
    "relatedSlugs": [
      "research-question-planner",
      "comparison-table-builder",
      "weekly-plan-organizer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "data-to-insights-summary",
    "title": "Data-to-Insights Summary",
    "description": "Turn raw data or metrics into a plain-language summary with insights and actions.",
    "excerpt": "Explain what the numbers mean.",
    "categorySlug": "gemini",
    "tools": [
      "Gemini",
      "ChatGPT",
      "Claude"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a data analyst.\n\nAnalyze the data below and summarize insights.\n\nData:\n[DATA]\nContext: [CONTEXT]\nAudience: [AUDIENCE]\nKey question: [QUESTION]\nMetrics that matter: [METRICS]\n\nReturn:\n1. Plain-language summary.\n2. Key trends/insights (bullets).\n3. What changed and possible reasons (label assumptions).\n4. Risks or data quality issues.\n5. Recommended next actions.\n\nRules:\n- Use only the provided data.\n- Show simple calculations if helpful.\n- Do not claim causation as fact.",
    "intro": "Raw numbers are hard to act on without context. This prompt translates data into a clear summary, highlights what matters, and suggests next actions while separating facts from assumptions.",
    "useCases": [
      "Summarizing weekly marketing metrics",
      "Explaining sales numbers to a non-technical team",
      "Reviewing survey results"
    ],
    "variables": [
      {
        "name": "[DATA]",
        "description": "The data (table, CSV, bullets).",
        "example": "Week 1: 1000 visits, 20 signups. Week 2: 1400 visits, 18 signups."
      },
      {
        "name": "[CONTEXT]",
        "description": "Where the data comes from.",
        "example": "Website analytics for last 2 weeks"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who will read it.",
        "example": "Founder"
      },
      {
        "name": "[QUESTION]",
        "description": "The main question.",
        "example": "Why did signups drop while traffic rose?"
      },
      {
        "name": "[METRICS]",
        "description": "Metrics to focus on.",
        "example": "Conversion rate, signups, traffic"
      }
    ],
    "steps": [
      "Paste clean data (even a small table is enough).",
      "State the decision or question you need answered.",
      "Review assumptions and validate with real context before acting."
    ],
    "exampleInput": "Data: Jan signups 120, Feb 150, Mar 90. Context: SaaS free trial. Question: what happened in March? Metrics: signups, month-over-month change.",
    "exampleOutput": "Summary\nSignups grew 25% from Jan to Feb (120 to 150) but dropped 40% from Feb to Mar (150 to 90).\n\nInsights\n- March is the lowest month in the period.\n- The Feb-to-Mar drop (-60 signups) is larger than the earlier gain.\n\nPossible reasons (assumptions)\n- Seasonal slowdown or fewer campaigns (needs verification).\n\nData quality issues\n- No traffic/source data provided.\n\nNext actions\n- Check channel traffic and campaign activity for March.\n- Compare conversion rate, not just signups.",
    "tips": [
      "Include time periods and definitions (what counts as a signup).",
      "Ask for a chart description if you need to visualize the data.",
      "Never share sensitive customer data; anonymize it first."
    ],
    "relatedSlugs": [
      "research-synthesis-memo",
      "comparison-table-builder",
      "seo-blog-brief"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "product-photo-concept",
    "title": "Product Photo Concept",
    "description": "Generate a Midjourney prompt for clean, realistic product photography concepts.",
    "excerpt": "Create product photo prompts with clear direction.",
    "categorySlug": "midjourney",
    "tools": [
      "Midjourney"
    ],
    "skillLevel": "Beginner",
    "promptText": "Create a Midjourney image prompt for a product photo.\n\nProduct: [PRODUCT]\nBrand style: [BRAND_STYLE]\nSetting/background: [SETTING]\nLighting: [LIGHTING]\nCamera angle: [ANGLE]\nMood: [MOOD]\nColor palette: [COLORS]\nKey details to include: [DETAILS]\nAspect ratio: [AR] (e.g., 1:1, 4:5, 16:9)\n\nWrite one polished Midjourney prompt that includes:\n- subject and materials\n- setting/background\n- composition/camera angle\n- lighting\n- style cues\n- quality cues (photorealistic, sharp focus)\n- --ar [AR] --style raw (if appropriate)\n\nAlso give 2 short variations (different angle or setting).",
    "intro": "This prompt helps you get consistent product-image concepts from Midjourney. Instead of vague requests, it gives the model concrete visual direction like materials, lighting, and composition.",
    "useCases": [
      "Creating e-commerce product concept images",
      "Exploring ad creative directions for a product",
      "Building a moodboard before a real photo shoot"
    ],
    "variables": [
      {
        "name": "[PRODUCT]",
        "description": "The product to show.",
        "example": "Matte black reusable water bottle"
      },
      {
        "name": "[BRAND_STYLE]",
        "description": "Brand look.",
        "example": "Minimal, premium, modern"
      },
      {
        "name": "[SETTING]",
        "description": "Background or scene.",
        "example": "Light gray studio backdrop with soft shadow"
      },
      {
        "name": "[LIGHTING]",
        "description": "Lighting style.",
        "example": "Soft diffused studio lighting"
      },
      {
        "name": "[ANGLE]",
        "description": "Camera angle.",
        "example": "Eye-level, slight 3/4 angle"
      },
      {
        "name": "[MOOD]",
        "description": "Feeling of image.",
        "example": "Clean and calm"
      },
      {
        "name": "[COLORS]",
        "description": "Palette.",
        "example": "Black, light gray, white"
      },
      {
        "name": "[DETAILS]",
        "description": "Important details.",
        "example": "Condensation droplets, visible logo area"
      },
      {
        "name": "[AR]",
        "description": "Aspect ratio.",
        "example": "4:5"
      }
    ],
    "steps": [
      "Fill in product and brand style first; they drive the whole image.",
      "Pick one lighting and one angle to avoid conflicting directions.",
      "Generate variations by changing only setting or angle at a time."
    ],
    "exampleInput": "Product: ceramic coffee mug. Brand style: cozy, handmade. Setting: wooden table near window. Lighting: soft morning natural light. Angle: 45-degree top-side. Mood: warm. Colors: cream, beige, brown. Details: steam rising, linen napkin. AR: 4:5.",
    "exampleOutput": "Main prompt:\nceramic coffee mug with handmade glaze, placed on a wooden table near a window, linen napkin beside it, gentle steam rising, cozy minimalist lifestyle product photography, 45-degree top-side angle, soft morning natural light, warm cream and beige color palette, photorealistic, sharp focus --ar 4:5 --style raw\n\nVariation 1: same scene, eye-level angle, shallow depth of field.\nVariation 2: same mug on neutral beige studio backdrop, soft diffused light.",
    "tips": [
      "Use `--style raw` for more literal product photos.",
      "Add material words (matte, ceramic, glass) for realism.",
      "Avoid too many styles in one prompt; keep the direction focused."
    ],
    "relatedSlugs": [
      "logo-direction-explorer",
      "website-hero-image-concept",
      "editorial-illustration-scene"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "logo-direction-explorer",
    "title": "Logo Direction Explorer",
    "description": "Create Midjourney prompts to explore logo directions, styles, and symbols.",
    "excerpt": "Explore logo concepts with structured prompts.",
    "categorySlug": "midjourney",
    "tools": [
      "Midjourney"
    ],
    "skillLevel": "Beginner",
    "promptText": "Create a Midjourney prompt for logo concept exploration.\n\nBrand name: [BRAND]\nIndustry: [INDUSTRY]\nBrand values: [VALUES]\nSymbol/icon idea: [SYMBOL]\nStyle: [STYLE] (e.g., minimal, geometric, vintage, playful)\nColor direction: [COLORS]\nTypography feel (optional): [TYPE]\nUsage context: [USE]\n\nWrite:\n1. One main Midjourney prompt for a logo mark concept.\n2. Two variations (different symbol or style).\n3. A note on what to change for a wordmark version.\n\nPrompt requirements:\n- vector logo, flat design, clean lines\n- white background\n- no photorealism\n- include --ar 1:1\n\nKeep the prompt clear and avoid cluttered details.",
    "intro": "This prompt is for exploring visual directions, not for producing a final production-ready logo. It helps you test symbols, styles, and color directions before working with a designer or vector tool.",
    "useCases": [
      "Brainstorming logo directions for a new brand",
      "Exploring icon ideas for an app",
      "Creating a moodboard for a designer brief"
    ],
    "variables": [
      {
        "name": "[BRAND]",
        "description": "Brand name.",
        "example": "GreenPath"
      },
      {
        "name": "[INDUSTRY]",
        "description": "Industry.",
        "example": "Eco-friendly delivery"
      },
      {
        "name": "[VALUES]",
        "description": "Brand values.",
        "example": "Reliable, friendly, sustainable"
      },
      {
        "name": "[SYMBOL]",
        "description": "Icon idea.",
        "example": "Leaf combined with road/path"
      },
      {
        "name": "[STYLE]",
        "description": "Visual style.",
        "example": "Minimal geometric"
      },
      {
        "name": "[COLORS]",
        "description": "Color direction.",
        "example": "Forest green and charcoal"
      },
      {
        "name": "[TYPE]",
        "description": "Typography feel.",
        "example": "Rounded sans-serif"
      },
      {
        "name": "[USE]",
        "description": "Where it will be used.",
        "example": "App icon and website"
      }
    ],
    "steps": [
      "Define values and symbol before style; this keeps concepts meaningful.",
      "Generate several simple options and pick directions, not finals.",
      "Recreate the chosen direction in vector software for real use."
    ],
    "exampleInput": "Brand: BrightLedger. Industry: accounting software. Values: clear, trustworthy, modern. Symbol: abstract book + checkmark. Style: minimal geometric. Colors: navy and teal. Use: web app.",
    "exampleOutput": "Main prompt:\nminimal geometric vector logo mark for an accounting software brand, abstract book combined with checkmark, clean lines, flat design, navy and teal on white background, simple modern brand identity, no photorealism, centered --ar 1:1\n\nVariation 1: swap checkmark for upward graph line.\nVariation 2: rounded line-icon style, single-color navy.\n\nWordmark note: add \"simple sans-serif wordmark BrightLedger beside the icon, balanced spacing\" and use --ar 16:9.",
    "tips": [
      "Use \"vector, flat, white background\" to reduce 3D/logo-mockup clutter.",
      "Avoid asking for perfect text in the image; set type separately in design tools.",
      "Test one symbol idea across multiple styles."
    ],
    "relatedSlugs": [
      "product-photo-concept",
      "website-hero-image-concept",
      "business-name-positioning"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "editorial-illustration-scene",
    "title": "Editorial Illustration Scene",
    "description": "Create Midjourney prompts for editorial-style illustrations that explain an idea.",
    "excerpt": "Design illustration concepts for articles and posts.",
    "categorySlug": "midjourney",
    "tools": [
      "Midjourney"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Create a Midjourney prompt for an editorial illustration.\n\nArticle/topic: [TOPIC]\nMain concept to visualize: [CONCEPT]\nScene/subjects: [SCENE]\nStyle reference: [STYLE] (e.g., flat editorial, paper cutout, textured vector)\nMood: [MOOD]\nColor palette: [COLORS]\nComposition: [COMPOSITION]\nAspect ratio: [AR]\n\nReturn:\n1. Main prompt.\n2. A simplified version (fewer elements).\n3. A version for social media crop (1:1 or 4:5).\n\nRules:\n- Focus on one clear visual metaphor.\n- Avoid clutter.\n- Specify \"editorial illustration\" and \"clean composition\".",
    "intro": "Editorial illustrations work best when they communicate one idea quickly. This prompt helps you turn an abstract topic into a clear visual metaphor with controlled style and composition.",
    "useCases": [
      "Creating a hero image concept for a blog post",
      "Illustrating a newsletter or social post",
      "Exploring visual metaphors for an abstract topic"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "Article or content topic.",
        "example": "Managing remote team burnout"
      },
      {
        "name": "[CONCEPT]",
        "description": "The idea to visualize.",
        "example": "Balancing workload and rest"
      },
      {
        "name": "[SCENE]",
        "description": "What appears in the image.",
        "example": "Person balancing blocks on a desk"
      },
      {
        "name": "[STYLE]",
        "description": "Illustration style.",
        "example": "Flat editorial illustration, textured shapes"
      },
      {
        "name": "[MOOD]",
        "description": "Mood.",
        "example": "Thoughtful, calm"
      },
      {
        "name": "[COLORS]",
        "description": "Palette.",
        "example": "Muted blue, peach, off-white"
      },
      {
        "name": "[COMPOSITION]",
        "description": "Layout.",
        "example": "Centered subject, generous negative space"
      },
      {
        "name": "[AR]",
        "description": "Aspect ratio.",
        "example": "16:9"
      }
    ],
    "steps": [
      "Choose one concept to visualize; avoid combining multiple metaphors.",
      "Specify style and palette to keep a consistent editorial look.",
      "Use the simplified version if the main prompt looks busy."
    ],
    "exampleInput": "Topic: AI prompt writing. Concept: turning rough idea into clear output. Scene: messy scribbles transforming into neat blocks. Style: flat editorial illustration. Mood: optimistic. Colors: teal, cream, orange accent. Composition: left-to-right flow. AR: 16:9.",
    "exampleOutput": "Main prompt:\neditorial illustration showing messy scribbles transforming into neat organized blocks from left to right, visual metaphor for turning a rough idea into a clear result, flat editorial style with subtle texture, clean composition, generous negative space, teal cream and orange accent color palette, optimistic mood --ar 16:9\n\nSimplified: same concept with only 3-4 shapes, minimal background.\nSocial crop: centered transformation icon, --ar 1:1.",
    "tips": [
      "One metaphor beats three; remove extra objects.",
      "Name a style (flat editorial, risograph, paper cutout) for consistency.",
      "Leave negative space if you plan to add headline text."
    ],
    "relatedSlugs": [
      "website-hero-image-concept",
      "blog-post-outline-builder",
      "product-photo-concept"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "website-hero-image-concept",
    "title": "Website Hero Image Concept",
    "description": "Generate Midjourney prompts for website hero visuals that match a brand and message.",
    "excerpt": "Create hero image concepts for landing pages.",
    "categorySlug": "midjourney",
    "tools": [
      "Midjourney"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Create a Midjourney prompt for a website hero image.\n\nWebsite/product: [PRODUCT]\nPage goal: [GOAL]\nMain message: [MESSAGE]\nVisual subject/metaphor: [SUBJECT]\nStyle: [STYLE]\nColor palette: [COLORS]\nMood: [MOOD]\nComposition (leave space for text?): [COMPOSITION]\nAspect ratio: [AR]\n\nReturn:\n1. Main hero prompt.\n2. Alternate prompt with a safer/more abstract visual.\n3. Notes on where headline text could be placed.\n\nRules:\n- Clean, uncluttered composition.\n- No tiny text inside the image.\n- Match the brand mood.",
    "intro": "A hero image should support the page message, not compete with it. This prompt helps you create concepts with the right mood, space for text, and a clear visual subject.",
    "useCases": [
      "Exploring hero visuals for a landing page",
      "Creating a concept before commissioning design",
      "Testing different moods for a homepage"
    ],
    "variables": [
      {
        "name": "[PRODUCT]",
        "description": "What the site offers.",
        "example": "AI prompt library"
      },
      {
        "name": "[GOAL]",
        "description": "What the page should do.",
        "example": "Get visitors to browse prompts"
      },
      {
        "name": "[MESSAGE]",
        "description": "Core message.",
        "example": "Find better prompts, faster"
      },
      {
        "name": "[SUBJECT]",
        "description": "Visual subject.",
        "example": "Organized cards/blocks floating in a clean workspace"
      },
      {
        "name": "[STYLE]",
        "description": "Visual style.",
        "example": "Clean 3D abstract, soft lighting"
      },
      {
        "name": "[COLORS]",
        "description": "Palette.",
        "example": "Cream, ink, soft teal"
      },
      {
        "name": "[MOOD]",
        "description": "Mood.",
        "example": "Calm, smart, helpful"
      },
      {
        "name": "[COMPOSITION]",
        "description": "Layout needs.",
        "example": "Subject on right, empty space on left for headline"
      },
      {
        "name": "[AR]",
        "description": "Aspect ratio.",
        "example": "16:9"
      }
    ],
    "steps": [
      "Start with the page message, then choose a visual metaphor that supports it.",
      "Specify where text will go so the composition leaves room.",
      "Prefer simple concepts that still read well at small sizes."
    ],
    "exampleInput": "Product: project management app. Goal: signups. Message: bring order to team work. Subject: organized geometric blocks. Style: minimal 3D. Colors: white, blue, soft gray. Mood: calm, professional. Composition: right side subject, left copy space. AR: 16:9.",
    "exampleOutput": "Main prompt:\nminimal 3D abstract composition of organized geometric blocks and panels on the right side, clean negative space on the left for website headline, soft studio lighting, white blue and soft gray palette, calm professional mood, modern SaaS hero image, uncluttered --ar 16:9\n\nAlternate prompt:\nabstract soft gradient shapes with subtle grid lines, plenty of copy space, minimal tech aesthetic, white and blue palette --ar 16:9\n\nText placement: place headline in left third, over the clean negative space.",
    "tips": [
      "Always ask for negative/copy space when the image sits behind text.",
      "Avoid literal UI screenshots in generated images; they look fake.",
      "Generate 16:9 and 1:1 crops for responsive use."
    ],
    "relatedSlugs": [
      "landing-page-copy-draft",
      "editorial-illustration-scene",
      "product-photo-concept"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "brand-mascot-concept",
    "title": "Brand Mascot/Character Concept",
    "description": "Create Midjourney prompts for a friendly brand mascot or character concept.",
    "excerpt": "Explore mascot concepts for a brand.",
    "categorySlug": "midjourney",
    "tools": [
      "Midjourney"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Create a Midjourney prompt for a brand mascot concept.\n\nBrand: [BRAND]\nAudience: [AUDIENCE]\nPersonality: [PERSONALITY]\nCharacter type: [CHARACTER] (animal, object, abstract figure, etc.)\nStyle: [STYLE]\nColor palette: [COLORS]\nPose/expression: [POSE]\nUse case: [USE]\nAspect ratio: [AR]\n\nReturn:\n1. Main mascot prompt.\n2. A simplified icon/sticker version.\n3. A short note on keeping the character consistent across variations.\n\nRules:\n- Friendly and brand-appropriate.\n- Simple shapes, readable silhouette.\n- No text/logos in image.",
    "intro": "A mascot concept can help a brand feel approachable and memorable. This prompt gives Midjourney enough character direction to produce usable concepts while keeping the design simple and consistent.",
    "useCases": [
      "Exploring a mascot for a startup brand",
      "Creating a character for app onboarding",
      "Designing a friendly icon for a community"
    ],
    "variables": [
      {
        "name": "[BRAND]",
        "description": "Brand name.",
        "example": "GetHali"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who should connect with it.",
        "example": "Creators and marketers"
      },
      {
        "name": "[PERSONALITY]",
        "description": "Character traits.",
        "example": "Helpful, smart, calm"
      },
      {
        "name": "[CHARACTER]",
        "description": "Type of character.",
        "example": "Friendly robot assistant"
      },
      {
        "name": "[STYLE]",
        "description": "Art style.",
        "example": "Flat vector character, simple shapes"
      },
      {
        "name": "[COLORS]",
        "description": "Palette.",
        "example": "Teal, cream, dark ink"
      },
      {
        "name": "[POSE]",
        "description": "Pose/expression.",
        "example": "Waving, smiling"
      },
      {
        "name": "[USE]",
        "description": "Where it will appear.",
        "example": "Website and social avatar"
      },
      {
        "name": "[AR]",
        "description": "Aspect ratio.",
        "example": "1:1"
      }
    ],
    "steps": [
      "Define personality first; it should match the brand.",
      "Keep shapes simple so the mascot works at small sizes.",
      "Use the consistency note to create a set of poses later."
    ],
    "exampleInput": "Brand: StudyBuddy. Audience: students. Personality: friendly, encouraging. Character: owl with notebook. Style: flat vector. Colors: purple, yellow, white. Pose: waving. Use: app icon. AR: 1:1.",
    "exampleOutput": "Main prompt:\nfriendly owl mascot character holding a small notebook, waving, encouraging expression, flat vector style, simple shapes, clean silhouette, purple yellow and white palette, centered on white background, brand character concept --ar 1:1\n\nSticker version: same owl face/upper body only, bold outline, simple sticker style.\n\nConsistency note: keep the same eye shape, color palette, and silhouette; vary only pose and props.",
    "tips": [
      "Simple silhouettes work best for avatars and small icons.",
      "Avoid complex scenes; focus on the character.",
      "Generate multiple poses with the same style keywords for consistency."
    ],
    "relatedSlugs": [
      "logo-direction-explorer",
      "website-hero-image-concept",
      "product-photo-concept"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "linkedin-post-draft",
    "title": "Clear LinkedIn Post Draft",
    "description": "Write a clear LinkedIn post with a strong hook, value, and natural CTA.",
    "excerpt": "Draft LinkedIn posts that sound human.",
    "categorySlug": "writing",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a LinkedIn content writer.\n\nWrite a LinkedIn post.\n\nTopic: [TOPIC]\nAudience: [AUDIENCE]\nMain point: [MAIN_POINT]\nPersonal story/example (optional): [STORY]\nTone: [TONE]\nCTA: [CTA]\nLength: [LENGTH] (short/medium)\n\nRequirements:\n1. Start with a strong first line (hook).\n2. Use short paragraphs and easy-to-scan formatting.\n3. Share one clear takeaway or lesson.\n4. Avoid buzzwords and fake hype.\n5. End with a simple CTA.\n\nReturn 2 versions: one straightforward, one more story-led.",
    "intro": "This prompt helps you write LinkedIn posts that are easy to read and actually say something. It focuses on one clear point, a real example, and a CTA that fits the post.",
    "useCases": [
      "Sharing a lesson from a project",
      "Promoting a resource without sounding salesy",
      "Building a consistent posting habit"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "What the post is about.",
        "example": "Using AI prompts for client emails"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who should read it.",
        "example": "Freelance designers"
      },
      {
        "name": "[MAIN_POINT]",
        "description": "The key message.",
        "example": "A good prompt saves time but still needs review"
      },
      {
        "name": "[STORY]",
        "description": "A real example.",
        "example": "I used a prompt to draft a follow-up in 2 minutes"
      },
      {
        "name": "[TONE]",
        "description": "Voice.",
        "example": "Practical, honest"
      },
      {
        "name": "[CTA]",
        "description": "What readers should do.",
        "example": "Comment with your favorite prompt use case"
      },
      {
        "name": "[LENGTH]",
        "description": "Short or medium.",
        "example": "Short"
      }
    ],
    "steps": [
      "Pick one main point per post.",
      "Add a real example or observation to make it credible.",
      "Edit the draft so it sounds like you before posting."
    ],
    "exampleInput": "Topic: writing better prompts. Audience: small business owners. Main point: specific prompts give better results. Story: vague prompt gave generic email, detailed prompt gave usable draft. Tone: practical. CTA: save this post. Length: short.",
    "exampleOutput": "Version 1 (straightforward):\nVague prompts get vague results.\n\nWhen I asked AI to \"write a client email,\" I got something generic.\n\nWhen I added the recipient, goal, key points, and tone, I got a draft I could actually use.\n\nThe lesson: better input = better output.\n\nSave this before your next prompt.\n\nVersion 2 (story-led):\nI used to think AI was bad at emails.\n\nTurns out, my prompt was the problem...",
    "tips": [
      "One idea per post performs better than five.",
      "Replace generic claims with a specific example.",
      "Read it out loud; if it sounds unnatural, simplify."
    ],
    "relatedSlugs": [
      "tone-rewrite-assistant",
      "blog-post-outline-builder",
      "ad-copy-variations"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "landing-page-copy-draft",
    "title": "Landing Page Copy Draft",
    "description": "Draft clear landing page copy focused on audience, value, and action.",
    "excerpt": "Write landing page copy with clear structure.",
    "categorySlug": "writing",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a conversion copywriter.\n\nDraft landing page copy.\n\nProduct/service: [PRODUCT]\nTarget audience: [AUDIENCE]\nMain problem: [PROBLEM]\nKey benefits: [BENEFITS]\nProof/credibility: [PROOF]\nOffer/CTA: [CTA]\nTone: [TONE]\n\nReturn:\n1. Hero (headline, subheadline, primary CTA).\n2. Problem section.\n3. Benefits/features (3-5 bullets).\n4. How it works (3 steps).\n5. Social proof/credibility section (use only proof I provide).\n6. FAQ (3 questions).\n7. Final CTA.\n\nRules:\n- Be specific and clear.\n- Do not invent testimonials, numbers, or awards.\n- Keep claims grounded in the benefits I provided.",
    "intro": "This prompt creates a structured first draft of landing page copy. It helps you connect the audience problem to your offer and keeps the copy organized into sections you can edit.",
    "useCases": [
      "Drafting a new product landing page",
      "Rewriting a homepage hero and benefits section",
      "Creating a quick MVP launch page draft"
    ],
    "variables": [
      {
        "name": "[PRODUCT]",
        "description": "What you offer.",
        "example": "GetHali prompt library"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who it is for.",
        "example": "Creators and small teams using AI"
      },
      {
        "name": "[PROBLEM]",
        "description": "Pain point.",
        "example": "Hard to find prompts that actually work"
      },
      {
        "name": "[BENEFITS]",
        "description": "Key benefits.",
        "example": "Curated prompts, examples, customization tips"
      },
      {
        "name": "[PROOF]",
        "description": "Real proof you have.",
        "example": "40+ curated prompts across 8 categories"
      },
      {
        "name": "[CTA]",
        "description": "Desired action.",
        "example": "Browse prompts"
      },
      {
        "name": "[TONE]",
        "description": "Voice.",
        "example": "Clear, practical, friendly"
      }
    ],
    "steps": [
      "Fill in real benefits and proof; avoid placeholders in the final copy.",
      "Pick one primary CTA and repeat it consistently.",
      "Edit claims to make sure every one is true for your product."
    ],
    "exampleInput": "Product: online bookkeeping service. Audience: freelancers. Problem: messy books and tax stress. Benefits: monthly reports, tax-ready records, human support. Proof: serving 200 freelancers. CTA: Book a free call. Tone: calm, clear.",
    "exampleOutput": "Hero\nHeadline: Bookkeeping that keeps freelancers tax-ready\nSubheadline: Get monthly reports and organized records without doing it all yourself.\nCTA: Book a free call\n\nProblem\nFreelancing is hard enough without messy spreadsheets...\n\nBenefits\n- Monthly reports you can understand\n- Tax-ready records\n- Human support when you need it\n\nHow it works\n1. Book a call\n2. We organize your books\n3. Get monthly updates\n\nFAQ\nQ: Do I need bookkeeping experience? A: No...",
    "tips": [
      "Use customer words from reviews or calls in the problem section.",
      "Do not fabricate social proof; if none, use product facts.",
      "Test two headline angles: problem-led and outcome-led."
    ],
    "relatedSlugs": [
      "website-hero-image-concept",
      "seo-blog-brief",
      "ad-copy-variations"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "product-description-writer",
    "title": "Product Description Writer",
    "description": "Write product descriptions that highlight benefits, features, and use cases.",
    "excerpt": "Turn product details into clear descriptions.",
    "categorySlug": "writing",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as an e-commerce copywriter.\n\nWrite a product description.\n\nProduct: [PRODUCT]\nAudience: [AUDIENCE]\nKey features: [FEATURES]\nMain benefits: [BENEFITS]\nUse cases: [USE_CASES]\nTone: [TONE]\nLength: [LENGTH]\nKeywords to include (optional): [KEYWORDS]\n\nReturn:\n1. Short description (1-2 sentences).\n2. Full description (1-2 paragraphs).\n3. 5 bullet points (features/benefits).\n4. Optional: 3 image/caption ideas.\n\nRules:\n- Make benefits clear, not just features.\n- Avoid exaggerated claims.\n- Keep details accurate to what I provided.",
    "intro": "Good product descriptions help people understand what the product is and why it matters. This prompt turns raw product details into copy that is clear, specific, and easy to scan.",
    "useCases": [
      "Writing descriptions for an online store",
      "Improving marketplace listings",
      "Creating consistent copy for similar products"
    ],
    "variables": [
      {
        "name": "[PRODUCT]",
        "description": "Product name/type.",
        "example": "Insulated stainless steel water bottle"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who buys it.",
        "example": "Commuters and gym users"
      },
      {
        "name": "[FEATURES]",
        "description": "Product features.",
        "example": "750ml, double-wall insulated, leak-proof lid"
      },
      {
        "name": "[BENEFITS]",
        "description": "Why it matters.",
        "example": "Keeps drinks cold for hours, no spills in bag"
      },
      {
        "name": "[USE_CASES]",
        "description": "Where/how used.",
        "example": "Gym, office, travel"
      },
      {
        "name": "[TONE]",
        "description": "Voice.",
        "example": "Simple, upbeat"
      },
      {
        "name": "[LENGTH]",
        "description": "Length.",
        "example": "Medium"
      },
      {
        "name": "[KEYWORDS]",
        "description": "SEO terms.",
        "example": "insulated water bottle, leak-proof"
      }
    ],
    "steps": [
      "List real features first, then the benefit of each feature.",
      "Include use cases so shoppers can picture the product.",
      "Remove any claim you cannot support (e.g., \"best ever\")."
    ],
    "exampleInput": "Product: desk cable organizer. Audience: home office workers. Features: silicone, 5 slots, adhesive backing. Benefits: keeps cables tidy and within reach. Use cases: desk, nightstand. Tone: practical.",
    "exampleOutput": "Short description\nKeep your desk cables neat and easy to reach with this 5-slot silicone cable organizer.\n\nFull description\nTangled cords make any workspace feel messy. This silicone cable organizer holds up to five cables in place, so your charger and USB cords stay where you need them. With adhesive backing, it sticks neatly to your desk or nightstand for a cleaner setup.\n\nBullets\n- 5 slots for common charging and USB cables\n- Silicone design holds cables securely\n- Adhesive backing for desk or nightstand\n- Keeps cords within reach\n- Helps reduce desk clutter",
    "tips": [
      "Pair every feature with a \"so you can...\" benefit.",
      "Use the exact materials/sizes from your product spec.",
      "Ask for variations for Amazon, Shopify, or social captions."
    ],
    "relatedSlugs": [
      "landing-page-copy-draft",
      "ad-copy-variations",
      "meta-title-description-optimizer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "storytelling-hook-generator",
    "title": "Storytelling Hook Generator",
    "description": "Generate compelling hooks and opening lines for content, emails, or presentations.",
    "excerpt": "Create strong hooks that earn attention.",
    "categorySlug": "writing",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a copywriter.\n\nGenerate hooks for this content.\n\nContent type: [TYPE] (blog, LinkedIn post, email, video script, presentation)\nTopic: [TOPIC]\nAudience: [AUDIENCE]\nKey message: [MESSAGE]\nTone: [TONE]\n\nReturn:\n- 10 hook options.\n- Label each hook type (question, surprising fact, story, problem, bold statement, etc.).\n- Recommend the best 2 for this audience and explain why.\n\nRules:\n- Keep hooks specific to the topic.\n- No clickbait or false claims.\n- Make them easy to understand.",
    "intro": "The first line decides whether people keep reading. This prompt gives you multiple hook options in different styles so you can pick one that fits your audience and message.",
    "useCases": [
      "Starting a blog post or newsletter",
      "Opening a presentation",
      "Writing the first line of a social post"
    ],
    "variables": [
      {
        "name": "[TYPE]",
        "description": "Where the hook will be used.",
        "example": "LinkedIn post"
      },
      {
        "name": "[TOPIC]",
        "description": "Topic.",
        "example": "Meeting overload"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Audience.",
        "example": "Team managers"
      },
      {
        "name": "[MESSAGE]",
        "description": "Main point.",
        "example": "Fewer meetings can improve team focus"
      },
      {
        "name": "[TONE]",
        "description": "Tone.",
        "example": "Direct but friendly"
      }
    ],
    "steps": [
      "Specify the content type because a video hook differs from an email hook.",
      "Choose the hook that matches your real message, not just the loudest one.",
      "Test 2-3 hooks when possible."
    ],
    "exampleInput": "Type: blog post. Topic: AI prompts. Audience: small business owners. Message: specific prompts save time. Tone: practical.",
    "exampleOutput": "1. (Problem) \"If AI keeps giving you generic answers, your prompt is probably too vague.\"\n2. (Story) \"I asked AI to write a client email. The first draft was useless. The second took 30 seconds to fix.\"\n3. (Question) \"What if your AI results are only as good as the instructions you give?\"\n...\nRecommended: #1 for clarity, #2 for relatability.",
    "tips": [
      "Match the hook to the platform; short and direct works well on social.",
      "Avoid hooks that promise something the content does not deliver.",
      "Keep a swipe file of hooks that worked for your audience."
    ],
    "relatedSlugs": [
      "linkedin-post-draft",
      "blog-post-outline-builder",
      "landing-page-copy-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "proofread-clarity-pass",
    "title": "Proofread & Clarity Pass",
    "description": "Proofread text for grammar, clarity, and readability while preserving meaning.",
    "excerpt": "Polish writing for clarity and correctness.",
    "categorySlug": "writing",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a proofreader.\n\nReview the text below.\n\nText:\n[TEXT]\nAudience: [AUDIENCE]\nTone: [TONE]\nOutput preference: [PREFERENCE] (corrected text only / corrected text + changes)\n\nTasks:\n1. Fix grammar, spelling, and punctuation.\n2. Improve clarity and readability.\n3. Remove unnecessary repetition.\n4. Keep meaning, facts, and voice intact.\n\nReturn:\n- Corrected version.\n- If requested, a short list of key edits.",
    "intro": "This prompt is for a final cleanup pass. It fixes errors and makes text easier to read without changing what you meant to say.",
    "useCases": [
      "Proofreading an email before sending",
      "Cleaning up a blog draft",
      "Improving clarity in a report"
    ],
    "variables": [
      {
        "name": "[TEXT]",
        "description": "Text to proofread.",
        "example": "Paste your text"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who will read it.",
        "example": "Customers"
      },
      {
        "name": "[TONE]",
        "description": "Desired tone.",
        "example": "Professional and friendly"
      },
      {
        "name": "[PREFERENCE]",
        "description": "Output style.",
        "example": "Corrected text + changes"
      }
    ],
    "steps": [
      "Paste the final draft, not rough notes.",
      "Specify the tone so edits do not make it too formal or too casual.",
      "Review proper names, numbers, and technical terms after editing."
    ],
    "exampleInput": "Text: \"We are happy to announce our new feature which is very good and it will help users do things faster in many ways.\" Audience: customers. Tone: clear and friendly. Preference: corrected text + changes.",
    "exampleOutput": "Corrected version:\nWe're excited to announce our new feature, designed to help you complete tasks faster.\n\nKey edits:\n- Removed vague phrases (\"very good\", \"in many ways\").\n- Made the sentence shorter and clearer.\n- Kept the announcement tone.",
    "tips": [
      "Ask for \"light edit\" if you want minimal changes.",
      "For non-native writing, ask to keep it natural and simple.",
      "Always double-check names, dates, and numbers."
    ],
    "relatedSlugs": [
      "tone-rewrite-assistant",
      "long-form-draft-editor",
      "professional-email-writer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "seo-blog-brief",
    "title": "SEO Blog Brief",
    "description": "Create an SEO-focused content brief with search intent, structure, and on-page guidance.",
    "excerpt": "Plan SEO content before writing.",
    "categorySlug": "marketing-seo",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as an SEO content strategist.\n\nCreate a content brief.\n\nPrimary keyword: [KEYWORD]\nSecondary keywords: [SECONDARY_KEYWORDS]\nTarget audience: [AUDIENCE]\nBusiness goal: [GOAL]\nContent type: [TYPE]\n\nReturn:\n1. Search intent (and what the reader expects).\n2. Suggested title (3 options).\n3. Recommended outline (H2/H3).\n4. Key questions to answer.\n5. On-page SEO notes (meta description idea, internal link ideas, CTA).\n6. E-E-A-T/trust suggestions (what proof or examples to include).\n\nRules:\n- Focus on helpful content, not keyword stuffing.\n- Keep recommendations specific to the audience.",
    "intro": "This prompt creates a practical SEO brief before you write. It aligns the article with search intent, gives the structure, and reminds you to include proof and useful answers, not just keywords.",
    "useCases": [
      "Briefing a writer for an SEO article",
      "Planning content for a service page blog",
      "Updating an old post with better structure"
    ],
    "variables": [
      {
        "name": "[KEYWORD]",
        "description": "Main keyword.",
        "example": "ai prompt library"
      },
      {
        "name": "[SECONDARY_KEYWORDS]",
        "description": "Related terms.",
        "example": "chatgpt prompts, prompt examples, prompt templates"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Target reader.",
        "example": "Marketers and creators"
      },
      {
        "name": "[GOAL]",
        "description": "Business goal.",
        "example": "Drive signups to prompt library"
      },
      {
        "name": "[TYPE]",
        "description": "Content type.",
        "example": "How-to guide"
      }
    ],
    "steps": [
      "Choose one primary keyword and a clear audience.",
      "Use the search intent section to decide the angle.",
      "Hand the brief to a writer or use it with the blog outline prompt."
    ],
    "exampleInput": "Keyword: email marketing tips for small business. Secondary: newsletter tips, email campaigns. Audience: small business owners. Goal: newsletter signups. Type: guide.",
    "exampleOutput": "Search intent\nInformational: readers want practical, beginner-friendly tips they can apply quickly.\n\nTitle options\n1. Email Marketing Tips for Small Businesses (That Actually Work)\n2. 10 Practical Email Marketing Tips for Small Business Owners\n3. Email Marketing for Small Business: Simple Tips to Start\n\nOutline\nH2: Start with one clear goal\nH2: Build a simple email list\nH2: Write emails people want to open\n...\n\nOn-page notes\nMeta description: \"Learn practical email marketing tips for small businesses...\"\nCTA: Download the email checklist.",
    "tips": [
      "Validate keyword intent by checking current search results.",
      "Add real examples or case data to strengthen trust.",
      "Avoid creating pages that target the same intent as an existing page."
    ],
    "relatedSlugs": [
      "blog-post-outline-builder",
      "keyword-cluster-planner",
      "meta-title-description-optimizer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "keyword-cluster-planner",
    "title": "Keyword Cluster Planner",
    "description": "Group keywords into clusters and map them to content pages.",
    "excerpt": "Organize keywords into content clusters.",
    "categorySlug": "marketing-seo",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as an SEO strategist.\n\nCreate a keyword cluster plan.\n\nSeed topic: [TOPIC]\nBusiness/product: [PRODUCT]\nAudience: [AUDIENCE]\nKeyword list (optional):\n[KEYWORDS]\nGoal: [GOAL]\n\nReturn:\n1. Keyword clusters grouped by intent (informational/commercial/transactional/navigational).\n2. A suggested pillar page and supporting articles for each cluster.\n3. Priority (High/Medium/Low) based on likely business value and intent fit.\n4. Suggested page type and working title for each.\n5. Notes on cannibalization to avoid.\n\nRules:\n- Do not invent search volume.\n- If keyword data is missing, base grouping on intent and topic logic.",
    "intro": "This prompt helps you turn a messy keyword list into a content plan. It groups related terms by intent so you can build pages that complement each other instead of competing.",
    "useCases": [
      "Planning a new blog content cluster",
      "Organizing keywords from a research tool",
      "Mapping content for a product launch"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "Main topic.",
        "example": "AI prompts"
      },
      {
        "name": "[PRODUCT]",
        "description": "Your product/service.",
        "example": "GetHali prompt library"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Target audience.",
        "example": "Creators and marketers"
      },
      {
        "name": "[KEYWORDS]",
        "description": "Optional keyword list.",
        "example": "chatgpt prompts, ai prompts for marketing, midjourney prompts"
      },
      {
        "name": "[GOAL]",
        "description": "What you want.",
        "example": "Build topical authority and drive visits"
      }
    ],
    "steps": [
      "Provide your keyword list if you have one; otherwise use a seed topic.",
      "Review clusters and merge any that target the same intent.",
      "Use priority to decide what to publish first."
    ],
    "exampleInput": "Topic: project management. Product: PM software for small teams. Audience: small team leads. Keywords: project management tips, best project management software, how to manage tasks, project management tool for small teams.",
    "exampleOutput": "Cluster 1 (Informational) - \"project management basics\"\n- Pillar: Project Management Guide for Small Teams\n- Supporting: How to Manage Tasks, Project Management Tips\nPriority: Medium\n\nCluster 2 (Commercial) - \"project management software\"\n- Pillar: Best Project Management Software for Small Teams\n- Supporting: Project Management Tool for Small Teams\nPriority: High\n\nCannibalization note: \"best project management software\" and \"project management tool for small teams\" should be separate only if intent differs; otherwise combine.",
    "tips": [
      "Pair this with real keyword metrics from your SEO tool.",
      "One page per intent; do not split near-identical terms into multiple pages.",
      "Start with high-intent clusters closest to your product."
    ],
    "relatedSlugs": [
      "seo-blog-brief",
      "content-calendar-builder",
      "meta-title-description-optimizer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "ad-copy-variations",
    "title": "Ad Copy Variations",
    "description": "Generate multiple ad copy variations for testing across channels.",
    "excerpt": "Create ad copy options for A/B tests.",
    "categorySlug": "marketing-seo",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a performance marketer.\n\nCreate ad copy variations.\n\nProduct/offer: [OFFER]\nAudience: [AUDIENCE]\nMain benefit: [BENEFIT]\nPain point: [PAIN]\nProof/offer details: [PROOF]\nChannel: [CHANNEL] (Google Ads, Meta, LinkedIn, etc.)\nCTA: [CTA]\nTone: [TONE]\n\nReturn:\n- 5 variations.\n- For each: headline, primary text, short description (adapt to channel).\n- 3 angle labels used (e.g., benefit-led, problem-led, proof-led).\n- Note any character-limit constraints for the chosen channel.\n\nRules:\n- No false claims or fake urgency.\n- Use only proof I provided.\n- Keep copy clear and specific.",
    "intro": "This prompt generates ad copy variations you can test. It gives you different angles so you can learn what resonates instead of publishing one guess.",
    "useCases": [
      "Creating A/B test variants for a campaign",
      "Adapting one offer to multiple angles",
      "Drafting quick copy for a new promotion"
    ],
    "variables": [
      {
        "name": "[OFFER]",
        "description": "What you are promoting.",
        "example": "Free prompt library"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Target audience.",
        "example": "Freelance marketers"
      },
      {
        "name": "[BENEFIT]",
        "description": "Main benefit.",
        "example": "Find usable AI prompts faster"
      },
      {
        "name": "[PAIN]",
        "description": "Problem.",
        "example": "Generic prompts waste time"
      },
      {
        "name": "[PROOF]",
        "description": "Proof or details.",
        "example": "40+ prompts with examples"
      },
      {
        "name": "[CHANNEL]",
        "description": "Ad channel.",
        "example": "Meta"
      },
      {
        "name": "[CTA]",
        "description": "Call to action.",
        "example": "Browse prompts"
      },
      {
        "name": "[TONE]",
        "description": "Tone.",
        "example": "Clear and practical"
      }
    ],
    "steps": [
      "Provide one clear offer and one main audience.",
      "Include only real proof points.",
      "Test variations and keep the winner’s angle for future ads."
    ],
    "exampleInput": "Offer: GetHali prompt library. Audience: creators. Benefit: better AI results. Pain: vague prompts. Proof: prompts with examples and tips. Channel: Meta. CTA: Browse prompts. Tone: practical.",
    "exampleOutput": "Variation 1 (Problem-led)\nHeadline: Tired of Generic AI Results?\nPrimary text: Use prompts with clear instructions, examples, and tips. Browse GetHali's curated prompt library.\nDescription: Better prompts, better results.\nCTA: Browse prompts\n\nVariation 2 (Benefit-led)\nHeadline: Better Prompts. Better Results.\n...\nAngle notes: problem-led, benefit-led, proof-led.",
    "tips": [
      "Match copy to the landing page message for consistency.",
      "Check channel character limits before publishing.",
      "Test one variable at a time (angle or headline, not both)."
    ],
    "relatedSlugs": [
      "landing-page-copy-draft",
      "meta-title-description-optimizer",
      "linkedin-post-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "content-calendar-builder",
    "title": "Content Calendar Builder",
    "description": "Build a practical content calendar with topics, formats, and publishing cadence.",
    "excerpt": "Plan content with a realistic calendar.",
    "categorySlug": "marketing-seo",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a content planner.\n\nCreate a content calendar.\n\nBusiness/brand: [BRAND]\nAudience: [AUDIENCE]\nGoals: [GOALS]\nChannels: [CHANNELS]\nPublishing frequency: [FREQUENCY]\nTime period: [PERIOD]\nKey themes/topics: [THEMES]\n\nReturn:\n1. A weekly calendar table with: Date/Week | Channel | Topic | Format | Goal | CTA | Status.\n2. 5 repurposing ideas (one core idea across channels).\n3. Simple metrics to track.\n\nRules:\n- Keep the plan realistic for the stated frequency.\n- Mix educational, trust-building, and promotional content.",
    "intro": "This prompt creates a content calendar you can actually maintain. It balances channels and content types so your plan supports a goal instead of posting randomly.",
    "useCases": [
      "Planning a month of social content",
      "Organizing a blog + newsletter schedule",
      "Creating a launch content plan"
    ],
    "variables": [
      {
        "name": "[BRAND]",
        "description": "Your brand.",
        "example": "GetHali"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Audience.",
        "example": "Creators using AI tools"
      },
      {
        "name": "[GOALS]",
        "description": "Goals.",
        "example": "Grow traffic and email subscribers"
      },
      {
        "name": "[CHANNELS]",
        "description": "Channels.",
        "example": "Blog, LinkedIn, newsletter"
      },
      {
        "name": "[FREQUENCY]",
        "description": "How often to post.",
        "example": "2 LinkedIn posts/week, 1 blog/month"
      },
      {
        "name": "[PERIOD]",
        "description": "Timeframe.",
        "example": "4 weeks"
      },
      {
        "name": "[THEMES]",
        "description": "Themes.",
        "example": "Prompt tips, use cases, examples"
      }
    ],
    "steps": [
      "Set a frequency you can sustain.",
      "List 3-5 themes so content stays focused.",
      "Review the calendar and assign owners/dates in your own system."
    ],
    "exampleInput": "Brand: GetHali. Audience: marketers. Goals: traffic. Channels: LinkedIn, blog. Frequency: 3 posts/week LinkedIn, 2 blogs/month. Period: 2 weeks. Themes: prompt examples, AI workflows.",
    "exampleOutput": "| Week | Channel | Topic | Format | Goal | CTA | Status |\n| Week 1 | LinkedIn | How to write a better prompt | Tip post | Engagement | Save post | Planned |\n| Week 1 | Blog | 10 prompts for marketers | List article | Traffic | Browse prompts | Planned |\n...\n\nRepurposing\n- Turn blog into 3 LinkedIn posts + 1 newsletter.\n\nMetrics\n- Clicks, saves, newsletter signups.",
    "tips": [
      "Leave buffer slots for timely posts.",
      "Tie every post to one goal and one CTA.",
      "Reuse strong posts instead of always creating from scratch."
    ],
    "relatedSlugs": [
      "seo-blog-brief",
      "linkedin-post-draft",
      "keyword-cluster-planner"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "meta-title-description-optimizer",
    "title": "Meta Title/Description Optimizer",
    "description": "Write SEO-friendly meta titles and descriptions that match intent and encourage clicks.",
    "excerpt": "Optimize titles and meta descriptions.",
    "categorySlug": "marketing-seo",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as an SEO editor.\n\nCreate meta title and meta description options.\n\nPage topic: [TOPIC]\nPrimary keyword: [KEYWORD]\nAudience: [AUDIENCE]\nSearch intent: [INTENT]\nBrand name: [BRAND]\nUnique value/offer: [VALUE]\n\nReturn:\n- 5 title tag options (aim for ~50-60 characters).\n- 5 meta description options (aim for ~140-160 characters).\n- Mark the best pair and explain why.\n- A note on intent match.\n\nRules:\n- Include the primary keyword naturally.\n- No clickbait or false promises.\n- Make each option distinct.",
    "intro": "Meta titles and descriptions influence whether people click your result. This prompt gives you multiple options that match intent and stay within typical length ranges.",
    "useCases": [
      "Optimizing a new blog post",
      "Rewriting low-CTR page metadata",
      "Creating metadata for product/category pages"
    ],
    "variables": [
      {
        "name": "[TOPIC]",
        "description": "What the page is about.",
        "example": "AI prompts for small business"
      },
      {
        "name": "[KEYWORD]",
        "description": "Primary keyword.",
        "example": "AI prompts for small business"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who searches for it.",
        "example": "Small business owners"
      },
      {
        "name": "[INTENT]",
        "description": "Search intent.",
        "example": "Informational/commercial"
      },
      {
        "name": "[BRAND]",
        "description": "Brand name.",
        "example": "GetHali"
      },
      {
        "name": "[VALUE]",
        "description": "What makes the page useful.",
        "example": "40+ prompts with examples and tips"
      }
    ],
    "steps": [
      "Use the real page content as the source of truth.",
      "Pick a title that matches intent, not just the shortest one.",
      "Verify lengths in your SEO tool before publishing."
    ],
    "exampleInput": "Topic: prompt library for ChatGPT. Keyword: ChatGPT prompts. Audience: creators. Intent: informational. Brand: GetHali. Value: curated prompts with examples.",
    "exampleOutput": "Title options\n1. ChatGPT Prompts with Examples | GetHali (42 chars)\n2. 40+ ChatGPT Prompts for Better Results | GetHali\n...\n\nMeta descriptions\n1. Browse curated ChatGPT prompts with examples, tips, and use cases. Find the right prompt and get better results faster. (123 chars)\n...\n\nBest pair: 1 + 1 — clear keyword, matches informational intent, states value.",
    "tips": [
      "Do not promise what the page does not deliver.",
      "Use active language and a clear benefit.",
      "Keep brand at the end of titles when space allows."
    ],
    "relatedSlugs": [
      "seo-blog-brief",
      "keyword-cluster-planner",
      "landing-page-copy-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "bug-report-debug-helper",
    "title": "Bug Report Debug Helper",
    "description": "Debug an issue using a structured bug report, logs, and reproduction steps.",
    "excerpt": "Get a structured debugging plan.",
    "categorySlug": "coding",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a senior software engineer.\n\nHelp debug this issue.\n\nBug summary: [SUMMARY]\nExpected behavior: [EXPECTED]\nActual behavior: [ACTUAL]\nSteps to reproduce: [STEPS]\nEnvironment: [ENV]\nError logs/stack trace:\n[LOGS]\nRelevant code:\n[CODE]\n\nReturn:\n1. Most likely causes (ranked).\n2. How to confirm each cause.\n3. Suggested fix(es) with code examples if useful.\n4. Regression tests to add.\n5. Questions/info still needed.\n\nRules:\n- Do not guess beyond the evidence.\n- If the cause is unclear, focus on the next diagnostic steps.",
    "intro": "This prompt turns a bug report into a debugging plan. It helps you reason through likely causes, confirm them, and avoid random fixes.",
    "useCases": [
      "Investigating a failing API request",
      "Debugging a UI issue reported by QA",
      "Understanding a stack trace in unfamiliar code"
    ],
    "variables": [
      {
        "name": "[SUMMARY]",
        "description": "Short bug summary.",
        "example": "Login form submits but user is not redirected"
      },
      {
        "name": "[EXPECTED]",
        "description": "What should happen.",
        "example": "User goes to dashboard"
      },
      {
        "name": "[ACTUAL]",
        "description": "What happens now.",
        "example": "Page reloads and stays on sign-in"
      },
      {
        "name": "[STEPS]",
        "description": "How to reproduce.",
        "example": "Enter valid credentials, click Sign in"
      },
      {
        "name": "[ENV]",
        "description": "Environment details.",
        "example": "Next.js 16, Chrome, local dev"
      },
      {
        "name": "[LOGS]",
        "description": "Errors/logs.",
        "example": "Paste stack trace"
      },
      {
        "name": "[CODE]",
        "description": "Relevant code.",
        "example": "Paste component or function"
      }
    ],
    "steps": [
      "Include exact errors and reproduction steps.",
      "Paste the smallest relevant code snippet.",
      "Confirm the root cause before applying a fix."
    ],
    "exampleInput": "Summary: API returns 500 on /api/prompts. Expected: 200 JSON. Actual: 500. Steps: open /prompts. Env: Next.js dev. Logs: TypeError: Cannot read properties of undefined (reading map). Code: prompts.map(...)",
    "exampleOutput": "Likely causes\n1. `prompts` is undefined before map (high).\n\nHow to confirm\n- Log prompts value before map; check data loader return.\n\nSuggested fix\n- Guard with default: `(prompts ?? []).map(...)` and fix loader to return array.\n\nTests\n- renders empty state when no prompts\n- returns prompts list when data exists\n\nInfo needed\n- Where is prompts loaded from?",
    "tips": [
      "Include the exact error text; paraphrases lose detail.",
      "Ask for a \"minimal fix\" when you need a safe patch.",
      "Add the regression test that would have caught the bug."
    ],
    "relatedSlugs": [
      "code-review-checklist",
      "unit-test-generator",
      "refactor-plan-assistant"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "code-review-checklist",
    "title": "Code Review Checklist",
    "description": "Review code for correctness, readability, security, and missing tests.",
    "excerpt": "Run a structured code review.",
    "categorySlug": "coding",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a senior code reviewer.\n\nReview the following code change.\n\nContext: [CONTEXT]\nCode/diff:\n[CODE]\nConstraints: [CONSTRAINTS]\n\nReview for:\n1. Correctness and edge cases\n2. Security and data handling\n3. Readability and maintainability\n4. Performance (only where relevant)\n5. Tests and verification gaps\n\nReturn:\n- Summary verdict (safe / needs fixes)\n- Issues ordered by severity (High/Medium/Low) with file/line references if present\n- Suggested fixes\n- Tests to run/add\n\nRules:\n- Be specific and practical.\n- Do not nitpick style unless it affects clarity or bugs.",
    "intro": "This prompt gives you a structured code review instead of vague feedback. It focuses on real risks like bugs, security issues, and missing tests.",
    "useCases": [
      "Reviewing a pull request before merge",
      "Self-reviewing a feature before opening a PR",
      "Checking a risky refactor"
    ],
    "variables": [
      {
        "name": "[CONTEXT]",
        "description": "What the change does.",
        "example": "Adds search filter to prompts page"
      },
      {
        "name": "[CODE]",
        "description": "Code or diff.",
        "example": "Paste diff here"
      },
      {
        "name": "[CONSTRAINTS]",
        "description": "Constraints.",
        "example": "No new dependencies; keep API unchanged"
      }
    ],
    "steps": [
      "Provide the diff and a short context of what should change.",
      "Mention constraints (performance, compatibility, no new deps).",
      "Use the issue list to fix high/medium items first."
    ],
    "exampleInput": "Context: adds query filter. Code: `const q = req.query.q; return items.filter(i => i.title.includes(q))` Constraints: Node API route.",
    "exampleOutput": "Verdict: Needs fixes\n\nIssues\n- High: `q` may be undefined/array; `includes` on undefined can throw. Fix: normalize `q` to string.\n- Medium: Case-sensitive search may miss matches. Fix: compare lowercase.\n- Low: No test for empty query.\n\nTests\n- query present\n- query missing\n- case-insensitive match",
    "tips": [
      "Paste the full diff for better context.",
      "Ask for \"security-only review\" for sensitive code.",
      "Verify suggested fixes in your codebase; do not apply blindly."
    ],
    "relatedSlugs": [
      "bug-report-debug-helper",
      "unit-test-generator",
      "refactor-plan-assistant"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "unit-test-generator",
    "title": "Unit Test Generator",
    "description": "Generate useful unit tests for a function or component with edge cases.",
    "excerpt": "Create focused unit tests and edge cases.",
    "categorySlug": "coding",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a software engineer focused on testing.\n\nWrite unit tests for the code below.\n\nCode:\n[CODE]\nTest framework: [FRAMEWORK]\nBehavior to verify: [BEHAVIOR]\nConstraints: [CONSTRAINTS]\n\nReturn:\n1. Test cases list (including edge cases).\n2. Test code.\n3. Any setup/mocks needed.\n4. Gaps that should be covered by integration tests.\n\nRules:\n- Test behavior, not implementation details.\n- Keep tests readable.\n- Use realistic inputs.",
    "intro": "This prompt helps you create tests that cover real behavior and edge cases. It is useful when you have code working but need confidence before shipping.",
    "useCases": [
      "Adding tests for a utility function",
      "Covering edge cases in a bug fix",
      "Generating a starting test suite for a component"
    ],
    "variables": [
      {
        "name": "[CODE]",
        "description": "Code to test.",
        "example": "Paste function/component"
      },
      {
        "name": "[FRAMEWORK]",
        "description": "Test framework.",
        "example": "Jest / Vitest / Pytest"
      },
      {
        "name": "[BEHAVIOR]",
        "description": "What should be verified.",
        "example": "Filters prompts by query and category"
      },
      {
        "name": "[CONSTRAINTS]",
        "description": "Constraints.",
        "example": "No snapshot tests; keep fast"
      }
    ],
    "steps": [
      "Provide the code and the expected behavior.",
      "Specify the framework used in your project.",
      "Run the generated tests and adjust to match your codebase conventions."
    ],
    "exampleInput": "Code: function slugify(s){return s.toLowerCase().trim().replace(/\\s+/g,\"-\") } Framework: Vitest. Behavior: creates URL-safe slugs.",
    "exampleOutput": "Test cases\n- converts spaces to hyphens\n- lowercases text\n- trims whitespace\n- handles multiple spaces\n\nTest code\nimport { describe, it, expect } from 'vitest'\nimport { slugify } from './slugify'\n\ndescribe('slugify', () => {\n  it('converts spaces to hyphens', () => {\n    expect(slugify('Hello World')).toBe('hello-world')\n  })\n  it('trims and collapses spaces', () => {\n    expect(slugify('  A   B  ')).toBe('a-b')\n  })\n})",
    "tips": [
      "Ask for edge cases specific to your domain (empty strings, nulls, Unicode).",
      "Do not accept tests that only mirror the implementation.",
      "Add a test for the bug you just fixed."
    ],
    "relatedSlugs": [
      "bug-report-debug-helper",
      "code-review-checklist",
      "api-endpoint-spec-writer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "api-endpoint-spec-writer",
    "title": "API Endpoint Spec Writer",
    "description": "Write a clear API endpoint spec with request, response, errors, and examples.",
    "excerpt": "Document an API endpoint clearly.",
    "categorySlug": "coding",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a backend engineer.\n\nWrite an API endpoint specification.\n\nEndpoint purpose: [PURPOSE]\nMethod and path: [METHOD_PATH]\nAuth: [AUTH]\nRequest params/body: [REQUEST]\nResponse: [RESPONSE]\nBusiness rules: [RULES]\nErrors: [ERRORS]\n\nReturn:\n1. Overview.\n2. Request schema (params/body) with types and required fields.\n3. Success response example (JSON).\n4. Error responses (status, code, message).\n5. Validation and security notes.\n6. Example cURL.\n\nRules:\n- Be precise and consistent.\n- Use realistic examples.",
    "intro": "A clear API spec prevents confusion between frontend, backend, and QA. This prompt creates a structured spec with examples so the endpoint is easier to build and test.",
    "useCases": [
      "Planning a new endpoint before implementation",
      "Documenting an existing endpoint",
      "Aligning frontend and backend on payloads"
    ],
    "variables": [
      {
        "name": "[PURPOSE]",
        "description": "What the endpoint does.",
        "example": "List published prompts"
      },
      {
        "name": "[METHOD_PATH]",
        "description": "HTTP method and path.",
        "example": "GET /api/prompts"
      },
      {
        "name": "[AUTH]",
        "description": "Auth requirement.",
        "example": "Public"
      },
      {
        "name": "[REQUEST]",
        "description": "Inputs.",
        "example": "query: q, category, tool"
      },
      {
        "name": "[RESPONSE]",
        "description": "Output.",
        "example": "Array of prompt objects"
      },
      {
        "name": "[RULES]",
        "description": "Business rules.",
        "example": "Return only published prompts"
      },
      {
        "name": "[ERRORS]",
        "description": "Possible errors.",
        "example": "400 invalid query"
      }
    ],
    "steps": [
      "Define the business rule first (what data is allowed).",
      "Specify request/response fields with types.",
      "Share the spec with frontend/QA before coding."
    ],
    "exampleInput": "Purpose: get prompt by slug. Method: GET /api/prompts/:slug. Auth: public. Request: slug path param. Response: prompt object. Rules: published only. Errors: 404 not found.",
    "exampleOutput": "Overview\nReturns a published prompt by slug.\n\nRequest\n- Path param: `slug` (string, required)\n\nSuccess 200\n{\n  \"slug\": \"professional-email-writer\",\n  \"title\": \"Professional Email Writer\",\n  \"categorySlug\": \"chatgpt\"\n}\n\nErrors\n- 404 PROMPT_NOT_FOUND: \"Prompt not found\"\n\nSecurity notes\n- Do not return unpublished prompts.",
    "tips": [
      "Include edge cases like empty results and invalid IDs.",
      "Keep error codes stable for client handling.",
      "Add rate-limit/auth notes for sensitive endpoints."
    ],
    "relatedSlugs": [
      "unit-test-generator",
      "code-review-checklist",
      "bug-report-debug-helper"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "refactor-plan-assistant",
    "title": "Refactor Plan Assistant",
    "description": "Plan a safe refactor with scope, steps, risks, and tests.",
    "excerpt": "Refactor code with a safe plan.",
    "categorySlug": "coding",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Advanced",
    "promptText": "Act as a senior engineer.\n\nCreate a refactor plan.\n\nGoal: [GOAL]\nCurrent code/area:\n[CODE]\nPain points: [PAIN_POINTS]\nConstraints: [CONSTRAINTS]\nDeadline/risk level: [RISK]\n\nReturn:\n1. Refactor scope (in/out).\n2. Step-by-step plan (small safe commits).\n3. Risks and mitigations.\n4. Tests/checks after each step.\n5. \"Done\" criteria.\n\nRules:\n- Prefer incremental changes over rewrites.\n- Keep behavior unchanged unless stated.\n- Call out assumptions.",
    "intro": "Refactors go wrong when scope is vague. This prompt creates an incremental plan so you can improve code without breaking behavior or getting stuck in a big rewrite.",
    "useCases": [
      "Cleaning up a messy component",
      "Reducing duplication across modules",
      "Preparing code for a new feature"
    ],
    "variables": [
      {
        "name": "[GOAL]",
        "description": "What you want to improve.",
        "example": "Split a 500-line component into smaller parts"
      },
      {
        "name": "[CODE]",
        "description": "Code or file summary.",
        "example": "Paste code or describe structure"
      },
      {
        "name": "[PAIN_POINTS]",
        "description": "Current problems.",
        "example": "Hard to test, duplicated logic"
      },
      {
        "name": "[CONSTRAINTS]",
        "description": "Limits.",
        "example": "No behavior changes, ship this week"
      },
      {
        "name": "[RISK]",
        "description": "Risk/timeline.",
        "example": "Medium risk, 2 days"
      }
    ],
    "steps": [
      "Define what \"better\" means (readability, testability, performance).",
      "Set out-of-scope items to avoid a rewrite.",
      "Follow the plan in small commits and run tests after each step."
    ],
    "exampleInput": "Goal: simplify prompt filtering logic. Code: large page component with filter + render mixed. Pain: hard to test. Constraints: no UI change. Risk: low.",
    "exampleOutput": "Scope\nIn: extract filter function and types. Out: redesign UI.\n\nPlan\n1. Add pure `filterPrompts()` function with tests.\n2. Replace inline filtering with function.\n3. Extract filter UI component.\n\nRisks\n- Behavior mismatch in case-insensitive search. Mitigation: tests.\n\nDone criteria\n- UI unchanged, tests pass, filtering logic isolated.",
    "tips": [
      "Keep refactors separate from feature changes.",
      "Add tests before moving code when possible.",
      "Stop if scope grows; split into another refactor."
    ],
    "relatedSlugs": [
      "code-review-checklist",
      "unit-test-generator",
      "bug-report-debug-helper"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "resume-bullet-improver",
    "title": "Resume Bullet Improver",
    "description": "Rewrite resume bullets to be clear, specific, and impact-focused.",
    "excerpt": "Turn tasks into strong resume bullets.",
    "categorySlug": "career-business",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a resume writer.\n\nImprove these resume bullets.\n\nRole/target job: [ROLE]\nOriginal bullets:\n[BULLETS]\nContext/metrics (if available): [METRICS]\nSkills to highlight: [SKILLS]\n\nReturn:\n- Rewritten bullets (one per line).\n- A stronger version and a conservative version for each.\n- Suggestions for missing metrics to add.\n\nRules:\n- Be truthful; do not invent numbers or achievements.\n- Use strong action verbs.\n- Keep bullets concise.",
    "intro": "This prompt helps you turn vague job duties into clear, impact-focused resume bullets. It keeps the facts true while making your contribution easier to understand.",
    "useCases": [
      "Updating a resume for a new role",
      "Improving LinkedIn experience bullets",
      "Translating daily tasks into achievements"
    ],
    "variables": [
      {
        "name": "[ROLE]",
        "description": "Role you are targeting.",
        "example": "Marketing Coordinator"
      },
      {
        "name": "[BULLETS]",
        "description": "Your current bullets.",
        "example": "Responsible for social media posts"
      },
      {
        "name": "[METRICS]",
        "description": "Numbers or outcomes.",
        "example": "Grew account by 20% in 3 months"
      },
      {
        "name": "[SKILLS]",
        "description": "Skills to show.",
        "example": "Content planning, analytics"
      }
    ],
    "steps": [
      "Paste your real bullets and any metrics you have.",
      "Pick the version that matches what you can defend in an interview.",
      "Add real numbers where possible (time saved, growth, volume)."
    ],
    "exampleInput": "Role: Customer support specialist. Bullets: \"Answered customer emails.\" \"Helped with support tickets.\" Metrics: handled ~40 tickets/day. Skills: communication, Zendesk.",
    "exampleOutput": "Stronger:\n- Responded to ~40 customer support tickets per day via Zendesk, resolving issues with clear, timely communication.\n\nConservative:\n- Handled daily customer support tickets through Zendesk and provided clear responses to customer issues.\n\nMissing metrics to add:\n- First response time, customer satisfaction score, or resolution rate.",
    "tips": [
      "Never invent metrics; use approximations only if they are true.",
      "Tailor verbs to the target job description.",
      "Keep each bullet focused on one outcome."
    ],
    "relatedSlugs": [
      "interview-practice-coach",
      "job-description-writer",
      "linkedin-post-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "interview-practice-coach",
    "title": "Interview Practice Coach",
    "description": "Practice interview questions with tailored feedback and better answer structures.",
    "excerpt": "Prepare stronger interview answers.",
    "categorySlug": "career-business",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as an interview coach.\n\nHelp me practice for an interview.\n\nRole: [ROLE]\nCompany/context: [COMPANY]\nExperience level: [LEVEL]\nMy background notes:\n[BACKGROUND]\nInterview type: [TYPE] (behavioral, technical, mixed)\n\nDo the following:\n1. Ask me 5 realistic interview questions (one at a time or as a list).\n2. For each, provide what a strong answer should include.\n3. Give an answer framework (STAR or other) and a sample outline using my background.\n4. Suggest one follow-up question the interviewer might ask.\n\nRules:\n- Tailor questions to the role.\n- Do not invent experience I don't have.",
    "intro": "This prompt turns interview prep into structured practice. It gives you realistic questions, shows what good answers include, and helps you frame your real experience clearly.",
    "useCases": [
      "Preparing for a behavioral interview",
      "Practicing answers for a career change",
      "Building confidence before a screening call"
    ],
    "variables": [
      {
        "name": "[ROLE]",
        "description": "Job title.",
        "example": "Project manager"
      },
      {
        "name": "[COMPANY]",
        "description": "Company or industry.",
        "example": "SaaS startup"
      },
      {
        "name": "[LEVEL]",
        "description": "Experience level.",
        "example": "Mid-level"
      },
      {
        "name": "[BACKGROUND]",
        "description": "Your experience notes.",
        "example": "Led 5 projects, managed stakeholders, used Jira"
      },
      {
        "name": "[TYPE]",
        "description": "Interview type.",
        "example": "Behavioral"
      }
    ],
    "steps": [
      "Add real background notes so the sample outlines are relevant.",
      "Practice answering out loud, then compare to the framework.",
      "Refine answers with real metrics and outcomes."
    ],
    "exampleInput": "Role: customer success manager. Company: B2B SaaS. Level: mid-level. Background: managed 50 accounts, reduced churn, onboarding. Type: behavioral.",
    "exampleOutput": "Question 1: \"Tell me about a time you reduced churn.\"\nWhat a strong answer includes: context, your action, measurable result, learning.\nFramework (STAR): Situation (accounts at risk), Task (improve retention), Action (onboarding check-ins), Result (reduced churn by X%).\nSample outline: \"In my role managing 50 accounts...\"\nFollow-up: \"How did you prioritize at-risk accounts?\" ",
    "tips": [
      "Use real stories you can explain in detail.",
      "Ask for a mock interview in a back-and-forth format.",
      "Prepare 2-3 questions to ask the interviewer too."
    ],
    "relatedSlugs": [
      "resume-bullet-improver",
      "job-description-writer",
      "project-proposal-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "business-name-positioning",
    "title": "Business Name & Positioning",
    "description": "Generate business name ideas with positioning and quick evaluation criteria.",
    "excerpt": "Brainstorm names with clear positioning.",
    "categorySlug": "career-business",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a brand strategist.\n\nGenerate business name ideas.\n\nBusiness idea: [IDEA]\nTarget audience: [AUDIENCE]\nBrand values/tone: [TONE]\nKeywords to include/avoid: [KEYWORDS]\nCompetitors/style to avoid: [AVOID]\n\nReturn:\n1. 10 name ideas.\n2. For each: short positioning line (what it suggests).\n3. Top 3 picks with why they fit.\n4. A quick checklist to evaluate names (domain/social/trademark/pronunciation).\n\nRules:\n- Do not claim names are available or trademark-clear.\n- Avoid names too similar to well-known competitors.",
    "intro": "This prompt helps you brainstorm names that fit your positioning, not just random words. It also gives you a checklist so you can evaluate ideas before committing.",
    "useCases": [
      "Naming a new product or side project",
      "Exploring brand directions for a startup",
      "Renaming a service with clearer positioning"
    ],
    "variables": [
      {
        "name": "[IDEA]",
        "description": "What the business does.",
        "example": "Curated AI prompt library"
      },
      {
        "name": "[AUDIENCE]",
        "description": "Who it serves.",
        "example": "Creators and small teams"
      },
      {
        "name": "[TONE]",
        "description": "Brand tone.",
        "example": "Simple, smart, helpful"
      },
      {
        "name": "[KEYWORDS]",
        "description": "Words to include/avoid.",
        "example": "Include: prompt; avoid: AI buzzwords like \"genius\""
      },
      {
        "name": "[AVOID]",
        "description": "Styles/names to avoid.",
        "example": "Avoid names similar to major AI brands"
      }
    ],
    "steps": [
      "Describe the business and audience clearly.",
      "Shortlist names that are easy to say and spell.",
      "Check domain, social handles, and trademarks before using a name."
    ],
    "exampleInput": "Idea: app that helps freelancers track invoices. Audience: freelancers. Tone: friendly, reliable. Keywords: include invoice/pay; avoid complex words. Avoid: generic \"appify\" names.",
    "exampleOutput": "Name ideas\n1. ClearInvoice — suggests simple, organized invoicing.\n2. PayTrack — suggests tracking payments.\n...\n\nTop 3\n- ClearInvoice: easy to spell, clear benefit.\n\nChecklist\n- Say it out loud\n- Check domain/social handles\n- Search trademark databases\n- Check confusingly similar names",
    "tips": [
      "Pick names that are easy to spell over the phone.",
      "Check trademark/domain availability before branding.",
      "Test names with a few people from your target audience."
    ],
    "relatedSlugs": [
      "landing-page-copy-draft",
      "project-proposal-draft",
      "job-description-writer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "project-proposal-draft",
    "title": "Project Proposal Draft",
    "description": "Draft a clear project proposal with scope, timeline, deliverables, and pricing sections.",
    "excerpt": "Create a structured project proposal.",
    "categorySlug": "career-business",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Intermediate",
    "promptText": "Act as a business consultant.\n\nDraft a project proposal.\n\nClient: [CLIENT]\nProject: [PROJECT]\nProblem/goals: [GOALS]\nScope/deliverables: [SCOPE]\nTimeline: [TIMELINE]\nPricing: [PRICING]\nAssumptions/exclusions: [ASSUMPTIONS]\nTone: [TONE]\n\nReturn:\n1. Proposal title and summary.\n2. Goals and success criteria.\n3. Scope and deliverables.\n4. Timeline/milestones.\n5. Pricing/investment.\n6. Assumptions, exclusions, and next steps.\n\nRules:\n- Be clear and professional.\n- Do not invent client details.\n- Make assumptions and exclusions explicit.",
    "intro": "This prompt helps you draft a proposal that sets expectations clearly. It covers scope, timeline, and exclusions so both sides know what is included before work starts.",
    "useCases": [
      "Sending a freelance project proposal",
      "Responding to a client request with a structured plan",
      "Turning discovery notes into a proposal draft"
    ],
    "variables": [
      {
        "name": "[CLIENT]",
        "description": "Client name.",
        "example": "Acme Co."
      },
      {
        "name": "[PROJECT]",
        "description": "Project name.",
        "example": "Website redesign"
      },
      {
        "name": "[GOALS]",
        "description": "Goals.",
        "example": "Improve clarity and lead form conversions"
      },
      {
        "name": "[SCOPE]",
        "description": "What is included.",
        "example": "5 pages, responsive design, CMS setup"
      },
      {
        "name": "[TIMELINE]",
        "description": "Timeline.",
        "example": "6 weeks"
      },
      {
        "name": "[PRICING]",
        "description": "Price/structure.",
        "example": "$4,500 fixed fee"
      },
      {
        "name": "[ASSUMPTIONS]",
        "description": "Assumptions/exclusions.",
        "example": "Client provides copy; no custom app development"
      },
      {
        "name": "[TONE]",
        "description": "Tone.",
        "example": "Professional, confident"
      }
    ],
    "steps": [
      "Fill in scope and exclusions carefully; this prevents scope creep.",
      "Use realistic timelines and pricing.",
      "Review legal/business terms with your own process before sending."
    ],
    "exampleInput": "Client: Bloom Studio. Project: brand landing page. Goals: launch new offer. Scope: 1 landing page design + build. Timeline: 2 weeks. Pricing: $1,500. Assumptions: client provides logo/copy; 2 revision rounds.",
    "exampleOutput": "Project Proposal: Brand Landing Page for Bloom Studio\n\nSummary\nThis proposal covers the design and build of one landing page to support Bloom Studio's new offer launch.\n\nGoals\n- Launch a clear offer page\n- Encourage contact form submissions\n\nScope/Deliverables\n- 1 responsive landing page\n- Design and build\n- 2 revision rounds\n\nTimeline\nWeek 1: design\nWeek 2: build and launch\n\nInvestment\n$1,500 fixed fee\n\nAssumptions/Exclusions\n- Client provides logo and copy\n- Excludes ongoing SEO and custom integrations\n\nNext steps\nReply to approve the proposal and confirm start date.",
    "tips": [
      "Make exclusions as clear as deliverables.",
      "Add a validity date to pricing if needed.",
      "Use this as a draft, not legal advice."
    ],
    "relatedSlugs": [
      "professional-email-writer",
      "business-name-positioning",
      "job-description-writer"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  },
  {
    "slug": "job-description-writer",
    "title": "Job Description Writer",
    "description": "Write a clear job description with responsibilities, requirements, and inclusive language.",
    "excerpt": "Draft a structured, clear job description.",
    "categorySlug": "career-business",
    "tools": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "skillLevel": "Beginner",
    "promptText": "Act as a hiring manager.\n\nWrite a job description.\n\nRole title: [ROLE]\nCompany: [COMPANY]\nLocation/work type: [LOCATION]\nTeam context: [TEAM]\nResponsibilities: [RESPONSIBILITIES]\nMust-have requirements: [MUST_HAVES]\nNice-to-have: [NICE_TO_HAVES]\nCompensation range (optional): [COMP]\nTone: [TONE]\n\nReturn:\n1. Role summary.\n2. Responsibilities (bullets).\n3. Requirements (bullets).\n4. Nice-to-haves.\n5. What success looks like in 90 days.\n6. How to apply.\n\nRules:\n- Use clear, inclusive language.\n- Avoid unrealistic requirement lists.\n- Do not invent company benefits or compensation.",
    "intro": "This prompt helps you write a job description that candidates can understand. It focuses on real responsibilities and realistic requirements, which makes the role more attractive and fair.",
    "useCases": [
      "Hiring for a new role",
      "Rewriting a vague internal job spec",
      "Standardizing job posts across a team"
    ],
    "variables": [
      {
        "name": "[ROLE]",
        "description": "Job title.",
        "example": "Content Marketing Manager"
      },
      {
        "name": "[COMPANY]",
        "description": "Company.",
        "example": "GetHali"
      },
      {
        "name": "[LOCATION]",
        "description": "Location/type.",
        "example": "Remote (Africa/Europe time zones)"
      },
      {
        "name": "[TEAM]",
        "description": "Team context.",
        "example": "Small marketing team"
      },
      {
        "name": "[RESPONSIBILITIES]",
        "description": "Key responsibilities.",
        "example": "Plan content, write briefs, track performance"
      },
      {
        "name": "[MUST_HAVES]",
        "description": "Must-haves.",
        "example": "3+ years content experience"
      },
      {
        "name": "[NICE_TO_HAVES]",
        "description": "Nice-to-haves.",
        "example": "SEO tools experience"
      },
      {
        "name": "[COMP]",
        "description": "Compensation.",
        "example": "$X-Y or omit"
      },
      {
        "name": "[TONE]",
        "description": "Tone.",
        "example": "Clear, welcoming"
      }
    ],
    "steps": [
      "Separate must-haves from nice-to-haves to avoid over-filtering candidates.",
      "Describe outcomes, not just tasks.",
      "Only include benefits/compensation you can confirm."
    ],
    "exampleInput": "Role: Customer Support Associate. Company: Hali. Location: Remote. Responsibilities: answer tickets, document issues, escalate bugs. Must-haves: strong writing, support experience. Nice: SaaS experience.",
    "exampleOutput": "Role summary\nHali is hiring a Customer Support Associate to help customers get clear, timely answers.\n\nResponsibilities\n- Respond to support tickets with clear, helpful guidance\n- Document common issues and feedback\n- Escalate bugs with accurate context\n\nRequirements\n- Strong written communication\n- Experience in a support or customer-facing role\n\nSuccess in 90 days\n- Confidently handling common tickets\n- Consistently documenting issues\n\nHow to apply\nSend your resume and a short note to tryhalihq@gmail.com.",
    "tips": [
      "Keep requirements realistic for the level.",
      "Use inclusive language and avoid unnecessary jargon.",
      "Include salary range when possible to build trust."
    ],
    "relatedSlugs": [
      "resume-bullet-improver",
      "interview-practice-coach",
      "project-proposal-draft"
    ],
    "published": true,
    "publishedAt": "2026-04-01",
    "updatedAt": "2026-04-01"
  }
];

export function getPublishedPrompts() {
  return prompts.filter((p) => p.published);
}

export function getPromptBySlug(slug: string) {
  return getPublishedPrompts().find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getPromptsByCategory(slug: string) {
  return getPublishedPrompts().filter((p) => p.categorySlug === slug);
}

export function getRelatedPrompts(slugs: string[]) {
  const all = getPublishedPrompts();
  return slugs.map((s) => all.find((p) => p.slug === s)).filter(Boolean) as Prompt[];
}

export function searchPrompts(q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return getPublishedPrompts();
  return getPublishedPrompts().filter((p) => {
    const hay = [p.title, p.description, p.excerpt, p.categorySlug, ...p.tools, ...p.useCases, p.promptText].join(" ").toLowerCase();
    return hay.includes(needle);
  });
}

export function getAllTools() {
  return Array.from(new Set(getPublishedPrompts().flatMap((p) => p.tools))).sort();
}
