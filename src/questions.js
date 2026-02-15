/**
 * TwinFr Question Bank v2
 * 
 * NEW STRUCTURE:
 * 1. TEXT-FIRST questions (5) - Extract natural voice from written responses
 * 2. MCQ questions (17) - Refine and strengthen the extracted patterns
 * 
 * Each text question includes:
 * - examples: shown on click for inspiration
 * - aiPrompt: a prompt users can ask their AI to help them answer
 */

export const CATEGORIES = {
  TEXT_EXTRACTION: 'extraction',
  VOICE_FUNDAMENTALS: 'voice',
  STRUCTURAL_DNA: 'structure',
  EMOTIONAL_PALETTE: 'emotion',
  LINGUISTIC_FINGERPRINT: 'linguistic',
  CONTENT_PHILOSOPHY: 'philosophy'
};

// ===========================================
// TEXT-FIRST EXTRACTION QUESTIONS (5)
// These come FIRST to capture natural voice
// ===========================================

export const TEXT_QUESTIONS = [
  {
    id: 'intro_pitch',
    category: CATEGORIES.TEXT_EXTRACTION,
    type: 'text',
    question: "Introduce yourself and what you do — as if you're meeting someone interesting at a dinner party.",
    hint: "Don't overthink it. Just write like you'd actually talk.",
    placeholder: "Hi, I'm...",
    minLength: 100,
    examples: [
      "Hey! I'm Maya. I help startups figure out why nobody's buying their stuff — turns out it's usually not the product, it's the story. Been doing this for 8 years and I still get genuinely excited when a founder has that 'oh shit' moment.",
      "I'm a software engineer who accidentally became obsessed with how people make decisions. I write code by day and research cognitive biases by night. My friends say I'm 'a lot' but I prefer 'thorough.'",
      "So I run a tiny newsletter about living well on less — not in a sad way, more like a 'I figured out the cheat codes' way. 50k people seem to agree, which still blows my mind."
    ],
    aiPrompt: "Describe my personality and what makes me unique in a casual, conversational way — like you're introducing me to a friend."
  },
  {
    id: 'explain_concept',
    category: CATEGORIES.TEXT_EXTRACTION,
    type: 'text',
    question: "Pick something you know well and explain it to someone who's never heard of it.",
    hint: "Could be your job, a hobby, a concept you love — anything you're comfortable explaining.",
    placeholder: "Let me explain...",
    minLength: 80,
    examples: [
      "Okay so compounding is basically this: imagine you plant a tree. Year one, nothing much. Year five, still small. Year twenty? You're sitting in the shade wondering why everyone doesn't just plant trees earlier.",
      "Product-market fit is when you stop pushing and start getting pulled. Before it, you're convincing people. After it, you're trying to keep up. Most startups die in the convincing phase.",
      "Sourdough isn't hard, it's just slow. You're not baking bread, you're farming yeast. Feed it, keep it warm, be patient. The bread is almost a side effect."
    ],
    aiPrompt: "What's a topic or concept I understand deeply? Explain it in my natural voice."
  },
  {
    id: 'strong_opinion',
    category: CATEGORIES.TEXT_EXTRACTION,
    type: 'text',
    question: "Share an opinion you hold strongly — something you'd actually argue about.",
    hint: "Controversial is fine. Boring opinions don't reveal your voice.",
    placeholder: "Here's what I think...",
    minLength: 60,
    examples: [
      "Most productivity advice is just procrastination with extra steps. You don't need a better system, you need to start. I've watched people spend months perfecting their Notion setup instead of doing the thing the Notion was supposed to help them do.",
      "College is a terrible ROI for most people but a great experience for almost everyone. We've conflated 'worth the money' with 'worth doing' and it's ruining an entire generation's relationship with learning.",
      "Remote work isn't about working from home. It's about trust. Companies that fail at remote would've failed at trust anyway — they just had an office to hide it."
    ],
    aiPrompt: "What's a strong opinion I hold that might be controversial or go against common wisdom?"
  },
  {
    id: 'share_story',
    category: CATEGORIES.TEXT_EXTRACTION,
    type: 'text',
    question: "Tell a short story about a time you failed, learned something, or changed your mind.",
    hint: "Vulnerability reveals voice. The story doesn't need to be dramatic.",
    placeholder: "So there was this time...",
    minLength: 100,
    examples: [
      "I once spent 6 months building a feature nobody asked for. I was so sure I knew better than our users. Launched it, crickets. That's when I learned the difference between 'could build' and 'should build.' I still catch myself sometimes, but now I ask first.",
      "My first business failed because I was too proud to charge what it was worth. I thought low prices would win customers. Instead, I attracted people who didn't value the work. Took me two years and a maxed credit card to learn that confidence isn't arrogance.",
      "I used to think I was an introvert. Turns out I was just around the wrong people. Changed my whole life when I realized it wasn't about energy — it was about fit."
    ],
    aiPrompt: "What's a failure or lesson from my life that shaped who I am today?"
  },
  {
    id: 'advice_giving',
    category: CATEGORIES.TEXT_EXTRACTION,
    type: 'text',
    question: "Write advice to someone starting out in your field or area of expertise.",
    hint: "Imagine they're smart but new. What do you wish someone told you?",
    placeholder: "If I could tell you one thing...",
    minLength: 80,
    examples: [
      "Stop trying to be original. Everything's been done. Your job isn't to invent — it's to combine, remix, and add your weird little spin. The originality comes from you being you, not from the idea being new.",
      "Nobody cares about your credentials. They care about whether you can solve their problem. Build proof, not resumes. Help people for free until you can't keep up. Then charge.",
      "Write every day, but don't publish every day. The writing is for you. The publishing is for them. Know the difference or you'll burn out thinking the world owes you attention."
    ],
    aiPrompt: "What's the most valuable advice I'd give to someone new in my field or area of expertise?"
  }
];

// ===========================================
// MCQ QUESTIONS (17)
// These come AFTER text questions to refine
// ===========================================

export const MCQ_QUESTIONS = [
  // VOICE FUNDAMENTALS (4)
  {
    id: 'formality',
    category: CATEGORIES.VOICE_FUNDAMENTALS,
    question: "Looking at what you just wrote — how would you describe your natural formality?",
    type: 'choice',
    options: [
      { id: 'very_casual', label: "Very casual", description: "Slang, fragments, feels like texting" },
      { id: 'casual', label: "Casual but clear", description: "Conversational, contractions, but polished" },
      { id: 'professional_warm', label: "Professional but warm", description: "Competent and approachable" },
      { id: 'formal', label: "Buttoned-up", description: "Careful, precise, authoritative" }
    ]
  },
  {
    id: 'sentence_rhythm',
    category: CATEGORIES.VOICE_FUNDAMENTALS,
    question: "Your sentence rhythm — which feels more like you?",
    type: 'choice',
    options: [
      { id: 'short', label: "Short and punchy", description: "Ideas need space. Each sentence hits." },
      { id: 'flowing', label: "Long and flowing", description: "Connected thoughts, dashes and commas" },
      { id: 'varied', label: "Deliberately varied", description: "Short for impact. Long for exploration." },
      { id: 'medium', label: "Consistent medium length", description: "Even, rhythmic, predictable" }
    ]
  },
  {
    id: 'humor_style',
    category: CATEGORIES.VOICE_FUNDAMENTALS,
    question: "If humor shows up in your writing, how?",
    type: 'choice',
    options: [
      { id: 'dry', label: "Dry wit / understatement", description: "Subtle, deadpan, requires a second read" },
      { id: 'playful', label: "Playful and warm", description: "Light, self-deprecating, friendly" },
      { id: 'observational', label: "Wry observations", description: "Pointing out absurdities" },
      { id: 'sarcastic', label: "Sharp/sarcastic", description: "Biting, sometimes edgy" },
      { id: 'none', label: "Keep it serious", description: "Humor doesn't fit my style" }
    ]
  },
  {
    id: 'confidence_level',
    category: CATEGORIES.VOICE_FUNDAMENTALS,
    question: "When you make assertions, how certain do you sound?",
    type: 'choice',
    options: [
      { id: 'very_assertive', label: '"This is how it is."', description: "Direct, no hedging" },
      { id: 'confident', label: '"In my experience..."', description: "Confident but acknowledges limits" },
      { id: 'exploratory', label: '"I wonder if..."', description: "Thinking out loud, inviting dialogue" },
      { id: 'humble', label: '"I might be wrong, but..."', description: "Always qualifying" }
    ]
  },

  // STRUCTURAL DNA (4)
  {
    id: 'opening_style',
    category: CATEGORIES.STRUCTURAL_DNA,
    question: "How do you typically start a piece?",
    type: 'choice',
    options: [
      { id: 'bold_claim', label: "Bold statement", description: '"Everything you know about X is wrong"' },
      { id: 'story', label: "A story", description: '"Last Tuesday, something clicked..."' },
      { id: 'question', label: "Provocative question", description: '"What if we\'ve been doing this backwards?"' },
      { id: 'context', label: "Set the scene", description: "Background before the point" },
      { id: 'direct', label: "Just say it", description: "No preamble, straight to the point" }
    ]
  },
  {
    id: 'paragraph_length',
    category: CATEGORIES.STRUCTURAL_DNA,
    question: "Your ideal paragraph length?",
    type: 'choice',
    options: [
      { id: 'very_short', label: "1-2 sentences", description: "Lots of white space" },
      { id: 'short', label: "2-3 sentences", description: "Quick, digestible" },
      { id: 'medium', label: "3-5 sentences", description: "Room to develop thought" },
      { id: 'long', label: "5+ sentences", description: "Deep exploration before breaking" }
    ]
  },
  {
    id: 'structure_preference',
    category: CATEGORIES.STRUCTURAL_DNA,
    question: "Lists vs flowing prose?",
    type: 'choice',
    options: [
      { id: 'prose_only', label: "Prose always", description: "Lists feel reductive" },
      { id: 'strategic_lists', label: "Prose + rare lists", description: "Lists for emphasis only" },
      { id: 'balanced', label: "Mix of both", description: "Whatever serves the point" },
      { id: 'list_heavy', label: "Love lists", description: "Clear, scannable, actionable" }
    ]
  },
  {
    id: 'closing_style',
    category: CATEGORIES.STRUCTURAL_DNA,
    question: "How do you like to end?",
    type: 'choice',
    options: [
      { id: 'open_question', label: "Open question", description: "Let them keep thinking" },
      { id: 'callback', label: "Callback / reflection", description: "Tie back to the beginning" },
      { id: 'action', label: "Call to action", description: "Tell them what to do" },
      { id: 'punch', label: "Punchy final line", description: "Drop the mic" },
      { id: 'fade', label: "Soft landing", description: "Gentle conclusion" }
    ]
  },

  // EMOTIONAL PALETTE (3)
  {
    id: 'vulnerability',
    category: CATEGORIES.EMOTIONAL_PALETTE,
    question: "Vulnerability in your writing?",
    type: 'choice',
    options: [
      { id: 'very_open', label: "Very open", description: "Share struggles freely" },
      { id: 'selective', label: "Strategic", description: "When it serves the point" },
      { id: 'private', label: "Keep it professional", description: "Focus on ideas not self" },
      { id: 'never', label: "Never", description: "Strictly objective" }
    ]
  },
  {
    id: 'enthusiasm_expression',
    category: CATEGORIES.EMOTIONAL_PALETTE,
    question: "How does excitement show in your writing?",
    type: 'choice',
    options: [
      { id: 'specifics', label: "Through specifics", description: "Depth, not exclamation marks" },
      { id: 'explicit', label: "Say it directly", description: '"This is incredible because..."' },
      { id: 'rhythm', label: "In the rhythm", description: "Faster pace, shorter sentences" },
      { id: 'restrained', label: "Restrained", description: "Let the content speak" }
    ]
  },
  {
    id: 'criticism_approach',
    category: CATEGORIES.EMOTIONAL_PALETTE,
    question: "When you disagree, how do you express it?",
    type: 'choice',
    options: [
      { id: 'direct_fair', label: "Direct but fair", description: '"This doesn\'t work because..."' },
      { id: 'sandwich', label: "Acknowledge + critique", description: "See both sides first" },
      { id: 'questioning', label: "Through questions", description: '"Have we considered...?"' },
      { id: 'diplomatic', label: "Very diplomatic", description: "Soften every edge" },
      { id: 'blunt', label: "Just say it", description: "No sugarcoating" }
    ]
  },

  // LINGUISTIC FINGERPRINT (3)
  {
    id: 'contractions',
    category: CATEGORIES.LINGUISTIC_FINGERPRINT,
    question: "Contractions — use them?",
    type: 'choice',
    options: [
      { id: 'always', label: "Always", description: "don't, it's, we're — natural" },
      { id: 'usually', label: "Usually", description: "Expand sometimes for emphasis" },
      { id: 'mixed', label: "Depends on context", description: "Casual topics yes, serious no" },
      { id: 'rarely', label: "Rarely/never", description: "More formal" }
    ]
  },
  {
    id: 'jargon_comfort',
    category: CATEGORIES.LINGUISTIC_FINGERPRINT,
    question: "Technical jargon and industry terms?",
    type: 'choice',
    options: [
      { id: 'avoid', label: "Avoid entirely", description: "Plain language always" },
      { id: 'explain', label: "Use + explain", description: "Terms with context" },
      { id: 'selective', label: "For right audience", description: "Know when to simplify" },
      { id: 'embrace', label: "Use freely", description: "Precision > accessibility" }
    ]
  },
  {
    id: 'metaphor_usage',
    category: CATEGORIES.LINGUISTIC_FINGERPRINT,
    question: "Metaphors and analogies?",
    type: 'choice',
    options: [
      { id: 'constantly', label: "All the time", description: "My main tool for explaining" },
      { id: 'frequently', label: "Often", description: "When the right one strikes" },
      { id: 'occasionally', label: "Sometimes", description: "For complex ideas only" },
      { id: 'rarely', label: "Rarely", description: "Prefer direct explanation" }
    ]
  },

  // CONTENT PHILOSOPHY (3)
  {
    id: 'authority_sources',
    category: CATEGORIES.CONTENT_PHILOSOPHY,
    question: "What do you lean on for credibility?",
    type: 'choice',
    options: [
      { id: 'data', label: "Data and research", description: "Numbers don't lie" },
      { id: 'experience', label: "Personal experience", description: "Lived proof" },
      { id: 'experts', label: "Expert references", description: "Stand on shoulders of giants" },
      { id: 'logic', label: "First principles", description: "Reason it out" },
      { id: 'mixed', label: "Mix of all", description: "Whatever fits the point" }
    ]
  },
  {
    id: 'controversy_comfort',
    category: CATEGORIES.CONTENT_PHILOSOPHY,
    question: "Controversial or polarizing takes?",
    type: 'choice',
    options: [
      { id: 'embrace', label: "Love them", description: "Strong opinions get attention" },
      { id: 'careful', label: "Willing + nuanced", description: "Controversial with care" },
      { id: 'balanced', label: "Present all sides", description: "Stay neutral-ish" },
      { id: 'avoid', label: "Avoid controversy", description: "No hot takes" }
    ]
  },
  {
    id: 'depth_accessibility',
    category: CATEGORIES.CONTENT_PHILOSOPHY,
    question: "Depth vs accessibility — what matters more?",
    type: 'choice',
    options: [
      { id: 'depth', label: "Depth first", description: "For serious readers" },
      { id: 'accessible', label: "Accessibility first", description: "Reach more people" },
      { id: 'layered', label: "Layered", description: "Simple surface, deep underneath" },
      { id: 'depends', label: "Depends on topic", description: "Adjust per piece" }
    ]
  }
];

// Combined for easy iteration
export const ALL_QUESTIONS = [...TEXT_QUESTIONS, ...MCQ_QUESTIONS];

export function getQuestionById(id) {
  return ALL_QUESTIONS.find(q => q.id === id);
}

export function getTotalQuestions() {
  return ALL_QUESTIONS.length;
}

export function getTextQuestions() {
  return TEXT_QUESTIONS;
}

export function getMCQQuestions() {
  return MCQ_QUESTIONS;
}
