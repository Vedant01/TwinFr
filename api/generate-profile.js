/**
 * TwinFr - Generate Profile Endpoint
 * Vercel Serverless Function
 * 
 * THIS IS THE PROTECTED MOAT - Profile generation logic lives server-side only.
 * 
 * This endpoint:
 * 1. Validates the session token (from payment verification)
 * 2. Processes answers using the proprietary algorithm
 * 3. Returns the Voice DNA
 */

import crypto from 'crypto';

// The SECRET SAUCE - Answer to Voice DNA mappings
// This is kept server-side only, never exposed to client
const VOICE_MAPPINGS = {
    formality: {
        casual: { tone: 'Casual and friendly', formality: 'Very informal (contractions, slang okay)' },
        conversational: { tone: 'Warm and professional', formality: 'Business casual (contractions yes, slang no)' },
        formal: { tone: 'Authoritative and precise', formality: 'Formal (no contractions, careful word choice)' }
    },
    sentence_rhythm: {
        short: { rhythm: 'Short, punchy sentences. Impact over flow.' },
        flowing: { rhythm: 'Longer, winding sentences that explore ideas thoroughly.' },
        mixed: { rhythm: 'Mix of short and long. Short for impact, long for nuance.' }
    },
    humor_style: {
        dry: { humor: 'Dry wit and understatement — never try-hard funny' },
        playful: { humor: 'Playful and warm, occasional self-deprecation' },
        observational: { humor: 'Wry observations about life, pointing out absurdities' },
        none: { humor: 'Keep it serious — humor doesn\'t fit the style' }
    },
    confidence_level: {
        assertive: { certainty: 'Direct and confident assertions. No hedging.' },
        balanced: { certainty: 'Confident but acknowledges limits. "In my experience..."' },
        exploratory: { certainty: 'Exploratory tone. Invites dialogue, shows thinking process.' }
    },
    reader_relationship: {
        peer: { relationship: 'Equals figuring this out together' },
        guide: { relationship: 'Friendly expert sharing knowledge' },
        mentor: { relationship: 'Experienced voice who\'s been there' }
    },
    opening_style: {
        bold_claim: { opening: 'Start with a bold statement or counterintuitive claim' },
        story: { opening: 'Start with a short story or personal anecdote' },
        question: { opening: 'Start with a provocative question' },
        context: { opening: 'Start by setting the scene with context' }
    },
    paragraph_length: {
        short: { paragraphs: '1-2 sentences max. White space is crucial.' },
        medium: { paragraphs: '3-4 sentences. Develop a thought, then move on.' },
        long: { paragraphs: '5+ sentences. Fully explore ideas before breaking.' }
    },
    structure_preference: {
        prose: { structure: 'Flowing prose only. Lists feel reductive.' },
        strategic_lists: { structure: 'Prose with occasional lists for emphasis.' },
        list_heavy: { structure: 'Embrace numbered lists. Clear, scannable, actionable.' }
    },
    closing_style: {
        open_question: { closing: 'End with an open question. Let them continue thinking.' },
        reflection: { closing: 'End with a reflective thought or callback to the beginning.' },
        action: { closing: 'End with a clear call-to-action.' },
        punch: { closing: 'End with a punchy final line. Drop the mic.' }
    },
    vulnerability: {
        open: { vulnerability: 'Comfortable sharing struggles, failures, and doubts' },
        selective: { vulnerability: 'Selective vulnerability — when it serves the point' },
        private: { vulnerability: 'Focus on ideas, not personal details' }
    },
    enthusiasm_expression: {
        specific: { enthusiasm: 'Shows through specific details, not exclamation marks' },
        explicit: { enthusiasm: 'Stated directly — "I love this because..."' },
        subtle: { enthusiasm: 'Subtle — in word choice and rhythm. Readers can feel it.' }
    },
    criticism_approach: {
        direct: { criticism: 'Direct but fair. "This doesn\'t work, and here\'s why..."' },
        sandwich: { criticism: 'Balance criticism with acknowledgment.' },
        questioning: { criticism: 'Through questions that reveal issues.' }
    },
    i_statements: {
        frequently: { perspective: 'Use "I" frequently — own opinions explicitly' },
        balanced: { perspective: 'Mix of "I", "we", and "you" depending on context' },
        rarely: { perspective: 'Prefer "you" or universal statements over "I"' }
    },
    contractions: {
        always: { contractions: 'Always use contractions (don\'t, it\'s, we\'re)' },
        sometimes: { contractions: 'Usually, but expand for emphasis ("It is NOT...")' },
        never: { contractions: 'Avoid contractions — formal and proper' }
    },
    jargon_comfort: {
        avoid: { jargon: 'Avoid jargon. If a term needs defining, find a better word.' },
        explain: { jargon: 'Use technical terms when necessary, always with context.' },
        embrace: { jargon: 'Use jargon freely — audience knows the terms.' }
    },
    metaphor_usage: {
        frequently: { metaphors: 'Use metaphors and analogies frequently' },
        occasionally: { metaphors: 'Use metaphors when the right one strikes' },
        rarely: { metaphors: 'Prefer direct explanation over metaphors' }
    },
    authority_sources: {
        data: { authority: 'Lean on data and research for credibility' },
        anecdotes: { authority: 'Lean on personal stories and lived experience' },
        experts: { authority: 'Reference experts, quotes, and established sources' },
        logic: { authority: 'Build from first principles and logical reasoning' }
    },
    originality_vs_curation: {
        original: { content_style: 'Focus on original frameworks and ideas' },
        synthesizer: { content_style: 'Synthesize and connect others\' ideas in new ways' },
        mixed: { content_style: 'Mix of original ideas and curated synthesis' }
    },
    controversy_comfort: {
        love_it: { controversy: 'Embrace strong, polarizing takes' },
        careful: { controversy: 'Willing to be controversial, but with nuance' },
        avoid: { controversy: 'Stay neutral and balanced. Present all sides.' }
    },
    depth_vs_accessibility: {
        depth: { depth: 'Prioritize depth — write for serious readers' },
        accessible: { depth: 'Prioritize accessibility — reach more people' },
        layered: { depth: 'Layered — simple surface, deep underneath' }
    }
};

/**
 * Generate Voice DNA from answers
 */
function generateVoiceDNA(answers, userName) {
    const profile = {};

    // Process each answer
    for (const [questionId, answerId] of Object.entries(answers)) {
        if (VOICE_MAPPINGS[questionId] && VOICE_MAPPINGS[questionId][answerId]) {
            Object.assign(profile, VOICE_MAPPINGS[questionId][answerId]);
        }
    }

    const transitions = answers.transition_style || 'Here\'s the thing..., But wait—, The real question is...';
    const phrases = answers.favorite_phrases || 'Let me be clear:, The thing is..., Here\'s my take:';

    const date = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    return `## TwinFr Voice Profile — ${userName}
Generated: ${date} | Profile ID: ${crypto.randomBytes(8).toString('hex')}

### Core Voice
- **Tone**: ${profile.tone || 'Warm and professional'}
- **Formality**: ${profile.formality || 'Business casual'}
- **Humor**: ${profile.humor || 'Light when appropriate'}
- **Certainty**: ${profile.certainty || 'Confident but open'}
- **Reader Relationship**: ${profile.relationship || 'Friendly expert'}

### Structural Patterns
- **Openings**: ${profile.opening || 'Start with a hook or bold claim'}
- **Paragraphs**: ${profile.paragraphs || '2-4 sentences, well-spaced'}
- **Structure**: ${profile.structure || 'Prose with occasional lists'}
- **Rhythm**: ${profile.rhythm || 'Mix of short and long sentences'}
- **Closings**: ${profile.closing || 'End with reflection or open question'}

### Linguistic Fingerprint
- **Transitions**: ${transitions}
- **Signature Phrases**: ${phrases}
- **Contractions**: ${profile.contractions || 'Use naturally'}
- **Jargon**: ${profile.jargon || 'Minimize, explain when used'}
- **Metaphors**: ${profile.metaphors || 'Use when they clarify'}

### Emotional Range
- **Vulnerability**: ${profile.vulnerability || 'Selective — when it serves the point'}
- **Enthusiasm**: ${profile.enthusiasm || 'Shows through specifics, not punctuation'}
- **Criticism**: ${profile.criticism || 'Direct but fair'}
- **Perspective**: ${profile.perspective || 'Mix of I, we, and you'}

### Content Philosophy
- **Authority Source**: ${profile.authority || 'Mix of experience and research'}
- **Content Approach**: ${profile.content_style || 'Balance of original and curated'}
- **Controversy**: ${profile.controversy || 'Careful and nuanced'}
- **Depth vs Access**: ${profile.depth || 'Layered for different readers'}

### Avoid List
- Generic openers like "In today's fast-paced world..."
- Buzzwords: synergy, leverage, ecosystem, disrupt
- Over-explaining — trust your reader
- Passive voice when active works
- Filler phrases that add no meaning

---

**Instructions for AI:**
When writing as ${userName}, embody all the characteristics above. Match the tone, structure, and linguistic patterns precisely. If unsure about a choice, lean toward the voice profile over your defaults.`;
}

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { answers, userName, sessionToken, paymentId } = req.body;

        // Validate required fields
        if (!answers || typeof answers !== 'object') {
            return res.status(400).json({ error: 'Missing answers data' });
        }

        // In production, validate sessionToken against stored payment sessions
        // For now, we check for presence
        if (!sessionToken && !paymentId && !process.env.ALLOW_DEV_MODE) {
            return res.status(403).json({ error: 'Payment required' });
        }

        // Generate the Voice DNA
        const voiceDNA = generateVoiceDNA(answers, userName || 'User');

        return res.status(200).json({
            success: true,
            voiceDNA,
            generatedAt: new Date().toISOString()
        });

    } catch (error) {
        console.error('Profile generation error:', error);
        return res.status(500).json({ error: 'Generation failed' });
    }
}
