/**
 * TwinFr Profile Generator v2
 * 
 * NEW APPROACH:
 * 1. Analyze text responses for linguistic patterns
 * 2. Combine with MCQ selections
 * 3. Generate comprehensive Voice DNA with personal brand
 * 
 * TWO OUTPUTS:
 * - Basic Overview (FREE) - Quick summary
 * - Full Voice DNA (PAID) - Comprehensive prompt for LLMs
 */

// =============================================
// TEXT ANALYSIS FUNCTIONS
// =============================================

/**
 * Analyze text for linguistic patterns
 */
function analyzeText(text) {
    if (!text || text.length < 20) {
        return null;
    }

    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/).filter(w => w.length > 0);

    // Average sentence length
    const avgSentenceLength = words.length / Math.max(sentences.length, 1);

    // Contractions usage
    const contractionPattern = /\b(i'm|you're|we're|they're|it's|don't|can't|won't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|couldn't|wouldn't|shouldn't|didn't|doesn't|ain't|let's|that's|there's|here's|who's|what's|where's|when's|how's|i've|you've|we've|they've|i'd|you'd|we'd|they'd|i'll|you'll|we'll|they'll)\b/gi;
    const contractions = (text.match(contractionPattern) || []).length;
    const contractionRate = contractions / words.length;

    // Question marks (indicates questioning style)
    const questions = (text.match(/\?/g) || []).length;

    // Exclamation marks (enthusiasm)
    const exclamations = (text.match(/!/g) || []).length;

    // Dashes (tangential thinking)
    const dashes = (text.match(/[—–-]{1,2}/g) || []).length;

    // First person usage
    const firstPerson = (text.match(/\b(I|me|my|mine|myself)\b/gi) || []).length;
    const firstPersonRate = firstPerson / words.length;

    // Second person (reader engagement)
    const secondPerson = (text.match(/\b(you|your|yours|yourself)\b/gi) || []).length;
    const secondPersonRate = secondPerson / words.length;

    // Parenthetical asides
    const parentheticals = (text.match(/\([^)]+\)/g) || []).length;

    // Hedging language
    const hedges = (text.match(/\b(maybe|perhaps|might|could|possibly|probably|sort of|kind of|somewhat|I think|I believe|I guess|in my opinion)\b/gi) || []).length;

    // Strong assertions
    const assertions = (text.match(/\b(always|never|definitely|absolutely|certainly|obviously|clearly|undoubtedly|must|should)\b/gi) || []).length;

    // Informal markers
    const informal = (text.match(/\b(okay|ok|yeah|yep|nope|gonna|wanna|gotta|kinda|sorta|stuff|thing|things|basically|literally|honestly|actually)\b/gi) || []).length;

    // Extract potential signature phrases (repeated patterns)
    const phrases = extractPhrases(text);

    return {
        avgSentenceLength,
        contractionRate,
        questions,
        exclamations,
        dashes,
        firstPersonRate,
        secondPersonRate,
        parentheticals,
        hedges,
        assertions,
        informal,
        sentenceCount: sentences.length,
        wordCount: words.length,
        phrases
    };
}

/**
 * Extract potential signature phrases
 */
function extractPhrases(text) {
    const phrases = [];

    // Look for common patterns
    const patterns = [
        /here's the thing[:\s]/gi,
        /the thing is[:\s]/gi,
        /let me [a-z]+/gi,
        /I (always|never|usually|often) [a-z]+/gi,
        /but (here's|wait|seriously)/gi,
        /so basically/gi,
        /look,/gi,
        /honestly,/gi,
        /the point is/gi,
        /what I mean is/gi,
        /in other words/gi,
        /to be (fair|honest|clear)/gi
    ];

    patterns.forEach(pattern => {
        const matches = text.match(pattern);
        if (matches) {
            phrases.push(...matches.map(m => m.trim()));
        }
    });

    return [...new Set(phrases)].slice(0, 5);
}

/**
 * Derive voice traits from text analysis
 */
function deriveTraitsFromText(analysis) {
    if (!analysis) return {};

    const traits = {};

    // Sentence rhythm
    if (analysis.avgSentenceLength < 10) {
        traits.rhythm = 'Short, punchy sentences that hit hard';
    } else if (analysis.avgSentenceLength < 18) {
        traits.rhythm = 'Medium-length sentences with good flow';
    } else {
        traits.rhythm = 'Longer, exploratory sentences that develop ideas fully';
    }

    // Formality from contractions + informal markers
    const informalityScore = analysis.contractionRate * 100 + analysis.informal;
    if (informalityScore > 8) {
        traits.formality = 'Very casual — conversational, uses colloquialisms';
    } else if (informalityScore > 4) {
        traits.formality = 'Casual but clear — contractions yes, accessible language';
    } else if (informalityScore > 2) {
        traits.formality = 'Professional warmth — polished but personable';
    } else {
        traits.formality = 'Formal and precise — careful word choice';
    }

    // Confidence from assertions vs hedges
    const confidenceRatio = analysis.assertions / Math.max(analysis.hedges, 1);
    if (confidenceRatio > 2) {
        traits.confidence = 'Highly assertive — makes bold claims';
    } else if (confidenceRatio > 1) {
        traits.confidence = 'Confident with occasional qualifiers';
    } else if (confidenceRatio > 0.5) {
        traits.confidence = 'Balanced — acknowledges uncertainty';
    } else {
        traits.confidence = 'Exploratory — invites dialogue, shows thinking';
    }

    // Reader engagement
    if (analysis.secondPersonRate > 0.03) {
        traits.readerFocus = 'Highly reader-focused — speaks directly to "you"';
    } else if (analysis.secondPersonRate > 0.01) {
        traits.readerFocus = 'Balanced engagement with reader';
    } else {
        traits.readerFocus = 'More introspective — focuses on ideas over reader';
    }

    // Self-reference style
    if (analysis.firstPersonRate > 0.05) {
        traits.perspective = 'Personal and first-person heavy — owns opinions';
    } else if (analysis.firstPersonRate > 0.02) {
        traits.perspective = 'Good balance of personal and universal';
    } else {
        traits.perspective = 'More universal voice — less "I" focused';
    }

    // Thinking style from dashes + parentheticals
    if (analysis.dashes > 3 || analysis.parentheticals > 2) {
        traits.thinkingStyle = 'Tangential thinker — uses asides and digressions';
    }

    // Enthusiasm
    if (analysis.exclamations > 2) {
        traits.enthusiasm = 'Expressive enthusiasm — uses exclamation marks';
    }

    // Questions as rhetorical device
    if (analysis.questions > 2) {
        traits.rhetoricalDevice = 'Uses questions as engagement tool';
    }

    return traits;
}

// =============================================
// MCQ MAPPINGS
// =============================================

const MCQ_MAPPINGS = {
    formality: {
        very_casual: { formality_mcq: 'Very casual — slang ok, fragments ok' },
        casual: { formality_mcq: 'Casual but clear — conversational polish' },
        professional_warm: { formality_mcq: 'Professional warmth — competent and approachable' },
        formal: { formality_mcq: 'Formal — precise, authoritative' }
    },
    sentence_rhythm: {
        short: { rhythm_mcq: 'Short, punchy — ideas need space' },
        flowing: { rhythm_mcq: 'Long, flowing — connected thoughts' },
        varied: { rhythm_mcq: 'Deliberately varied — short for impact, long for nuance' },
        medium: { rhythm_mcq: 'Consistent medium length' }
    },
    humor_style: {
        dry: { humor: 'Dry wit and understatement — never try-hard' },
        playful: { humor: 'Playful and warm, occasional self-deprecation' },
        observational: { humor: 'Wry observations about life' },
        sarcastic: { humor: 'Sharp, sometimes edgy humor' },
        none: { humor: 'Keeps it serious — humor doesn\'t fit' }
    },
    confidence_level: {
        very_assertive: { confidence_mcq: 'Direct assertions, no hedging' },
        confident: { confidence_mcq: 'Confident but acknowledges limits' },
        exploratory: { confidence_mcq: 'Exploratory, invites dialogue' },
        humble: { confidence_mcq: 'Qualifying, humble tone' }
    },
    opening_style: {
        bold_claim: { opening: 'Bold statement or counterintuitive claim' },
        story: { opening: 'Short story or personal anecdote' },
        question: { opening: 'Provocative question' },
        context: { opening: 'Sets the scene with context' },
        direct: { opening: 'No preamble, straight to point' }
    },
    paragraph_length: {
        very_short: { paragraphs: '1-2 sentences — lots of white space' },
        short: { paragraphs: '2-3 sentences — quick and digestible' },
        medium: { paragraphs: '3-5 sentences — room to develop' },
        long: { paragraphs: '5+ sentences — deep exploration' }
    },
    structure_preference: {
        prose_only: { structure: 'Flowing prose only' },
        strategic_lists: { structure: 'Prose with rare lists for emphasis' },
        balanced: { structure: 'Mix of prose and lists' },
        list_heavy: { structure: 'Embraces numbered lists' }
    },
    closing_style: {
        open_question: { closing: 'Open question — let them keep thinking' },
        callback: { closing: 'Callback/reflection — tie to beginning' },
        action: { closing: 'Clear call to action' },
        punch: { closing: 'Punchy final line — drop the mic' },
        fade: { closing: 'Soft, gentle conclusion' }
    },
    vulnerability: {
        very_open: { vulnerability: 'Openly shares struggles and doubts' },
        selective: { vulnerability: 'Strategic vulnerability — when it serves the point' },
        private: { vulnerability: 'Focuses on ideas, not personal details' },
        never: { vulnerability: 'Strictly objective, never personal' }
    },
    enthusiasm_expression: {
        specifics: { enthusiasm_style: 'Through specifics, not exclamation marks' },
        explicit: { enthusiasm_style: 'Says it directly — "This is incredible"' },
        rhythm: { enthusiasm_style: 'In rhythm — faster pace, shorter sentences' },
        restrained: { enthusiasm_style: 'Restrained — lets content speak' }
    },
    criticism_approach: {
        direct_fair: { criticism: 'Direct but fair — "This doesn\'t work because..."' },
        sandwich: { criticism: 'Acknowledge + critique — sees both sides' },
        questioning: { criticism: 'Through questions — "Have we considered...?"' },
        diplomatic: { criticism: 'Very diplomatic — softens edges' },
        blunt: { criticism: 'Blunt — no sugarcoating' }
    },
    contractions: {
        always: { contractions: 'Always uses contractions' },
        usually: { contractions: 'Usually, expands for emphasis' },
        mixed: { contractions: 'Depends on context' },
        rarely: { contractions: 'Rarely — more formal' }
    },
    jargon_comfort: {
        avoid: { jargon: 'Avoids jargon — plain language always' },
        explain: { jargon: 'Uses + explains technical terms' },
        selective: { jargon: 'Adjusts for audience' },
        embrace: { jargon: 'Uses freely — precision > accessibility' }
    },
    metaphor_usage: {
        constantly: { metaphors: 'Constantly — main explaining tool' },
        frequently: { metaphors: 'Often — when right one strikes' },
        occasionally: { metaphors: 'Sometimes — for complex ideas' },
        rarely: { metaphors: 'Rarely — prefers direct explanation' }
    },
    authority_sources: {
        data: { authority: 'Data and research — numbers don\'t lie' },
        experience: { authority: 'Personal experience — lived proof' },
        experts: { authority: 'Expert references — stands on giants\' shoulders' },
        logic: { authority: 'First principles — reasons it out' },
        mixed: { authority: 'Mix of all — whatever fits' }
    },
    controversy_comfort: {
        embrace: { controversy: 'Embraces strong, polarizing takes' },
        careful: { controversy: 'Controversial with nuance and care' },
        balanced: { controversy: 'Presents all sides — stays neutral' },
        avoid: { controversy: 'Avoids hot takes' }
    },
    depth_accessibility: {
        depth: { depth: 'Depth first — for serious readers' },
        accessible: { depth: 'Accessibility first — reach more people' },
        layered: { depth: 'Layered — simple surface, deep underneath' },
        depends: { depth: 'Adjusts per topic' }
    }
};

// =============================================
// PROFILE GENERATION
// =============================================

/**
 * Generate FREE Basic Overview
 * Quick summary that's free for everyone
 */
export function generateBasicOverview(answers, userName = 'User') {
    const textAnswers = {
        intro: answers.intro_pitch || '',
        explain: answers.explain_concept || '',
        opinion: answers.strong_opinion || '',
        story: answers.share_story || '',
        advice: answers.advice_giving || ''
    };

    // Combine all text for analysis
    const allText = Object.values(textAnswers).join(' ');
    const analysis = analyzeText(allText);
    const textTraits = deriveTraitsFromText(analysis);

    // Get key MCQ traits
    const mcqTraits = {};
    Object.entries(answers).forEach(([qId, answerId]) => {
        if (MCQ_MAPPINGS[qId] && MCQ_MAPPINGS[qId][answerId]) {
            Object.assign(mcqTraits, MCQ_MAPPINGS[qId][answerId]);
        }
    });

    // Generate one-paragraph summary
    const formality = textTraits.formality || mcqTraits.formality_mcq || 'conversational';
    const rhythm = textTraits.rhythm || mcqTraits.rhythm_mcq || 'varied';
    const confidence = textTraits.confidence || mcqTraits.confidence_mcq || 'balanced';

    return `**${userName}'s Voice in a Nutshell:**

Your writing is ${formality.toLowerCase()}. You tend toward ${rhythm.toLowerCase()}. When making points, you're ${confidence.toLowerCase()}. ${mcqTraits.humor ? `Humor style: ${mcqTraits.humor}.` : ''} ${textTraits.readerFocus ? textTraits.readerFocus + '.' : ''} ${mcqTraits.opening ? `You often start with: ${mcqTraits.opening.toLowerCase()}.` : ''} ${mcqTraits.closing ? `You end with: ${mcqTraits.closing.toLowerCase()}.` : ''}

*Upgrade for the full Voice DNA prompt you can paste into any AI.*`;
}

/**
 * Generate PAID Full Voice DNA
 * Comprehensive prompt for LLMs
 */
export function generateFullVoiceDNA(answers, userName = 'User') {
    const textAnswers = {
        intro: answers.intro_pitch || '',
        explain: answers.explain_concept || '',
        opinion: answers.strong_opinion || '',
        story: answers.share_story || '',
        advice: answers.advice_giving || ''
    };

    // Deep text analysis
    const allText = Object.values(textAnswers).join(' ');
    const analysis = analyzeText(allText);
    const textTraits = deriveTraitsFromText(analysis);

    // MCQ traits
    const mcqTraits = {};
    Object.entries(answers).forEach(([qId, answerId]) => {
        if (MCQ_MAPPINGS[qId] && MCQ_MAPPINGS[qId][answerId]) {
            Object.assign(mcqTraits, MCQ_MAPPINGS[qId][answerId]);
        }
    });

    // Extract signature phrases
    const phrases = analysis?.phrases || [];
    const customTransitions = answers.transition_style || '';
    const customPhrases = answers.favorite_phrases || '';

    // Build comprehensive profile
    const date = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    return `# Voice DNA Profile — ${userName}
Generated by TwinFr | ${date}

---

## 🎭 IDENTITY & BRAND ESSENCE

**Who You Are (Based on Your Words):**
${textAnswers.intro ? `> "${textAnswers.intro.slice(0, 300)}${textAnswers.intro.length > 300 ? '...' : ''}"` : '(No intro provided)'}

**Your Core Perspective:**
${textTraits.perspective || 'Balanced personal and universal voice'}

**Your Relationship With Readers:**
${textTraits.readerFocus || mcqTraits.reader_relationship || 'Engaging but not overbearing'}

---

## 🗣️ VOICE CHARACTERISTICS

### Tone & Formality
- **Base Tone:** ${textTraits.formality || mcqTraits.formality_mcq || 'Conversational professional'}
- **Humor Style:** ${mcqTraits.humor || 'Light when appropriate'}
- **Emotional Temperature:** ${mcqTraits.vulnerability || 'Selective vulnerability'} 

### Confidence & Authority
- **Assertion Style:** ${textTraits.confidence || mcqTraits.confidence_mcq || 'Confident with acknowledgment of limits'}
- **Authority Source:** ${mcqTraits.authority || 'Mix of experience and reasoning'}
- **Controversy Comfort:** ${mcqTraits.controversy || 'Nuanced when needed'}

### Rhythm & Flow
- **Sentence Pattern:** ${textTraits.rhythm || mcqTraits.rhythm_mcq || 'Varied for effect'}
- **Paragraph Length:** ${mcqTraits.paragraphs || '2-4 sentences typical'}
- **Use of Dashes/Asides:** ${textTraits.thinkingStyle || 'Occasional tangents'}

---

## 📐 STRUCTURAL PATTERNS

### Openings
**Preferred Opening Style:** ${mcqTraits.opening || 'Hook or bold claim'}

**Example from Your Writing:**
${textAnswers.opinion ? `> "${textAnswers.opinion.split('.')[0]}."` : '(See your opinion piece)'}

### Closings
**Preferred Closing Style:** ${mcqTraits.closing || 'Reflective or open question'}

### Structure Preferences
- **Lists vs Prose:** ${mcqTraits.structure || 'Prose with strategic lists'}
- **White Space:** ${mcqTraits.paragraphs?.includes('1-2') || mcqTraits.paragraphs?.includes('2-3') ? 'Generous' : 'Moderate'}

---

## ✍️ LINGUISTIC FINGERPRINT

### Signature Phrases
${phrases.length > 0 ? phrases.map(p => `- "${p}"`).join('\n') : '- (Extracted from your writing patterns)'}
${customTransitions ? `- Custom: ${customTransitions}` : ''}
${customPhrases ? `- Favorites: ${customPhrases}` : ''}

### Language Choices
- **Contractions:** ${mcqTraits.contractions || 'Uses naturally'}
- **Jargon/Technical Terms:** ${mcqTraits.jargon || 'Explains when used'}
- **Metaphors/Analogies:** ${mcqTraits.metaphors || 'When they clarify'}

### Detected Patterns
- **First Person Rate:** ${analysis ? (analysis.firstPersonRate > 0.04 ? 'High — owns opinions with "I"' : analysis.firstPersonRate > 0.02 ? 'Moderate' : 'Low — more universal') : 'Moderate'}
- **Question Usage:** ${analysis?.questions > 2 ? 'Frequent — uses for engagement' : 'Occasional'}
- **Exclamation Usage:** ${analysis?.exclamations > 2 ? 'Expressive enthusiasm' : 'Restrained'}

---

## 💭 CONTENT PHILOSOPHY

### How You Explain Things
**Example of Your Explanatory Style:**
${textAnswers.explain ? `> "${textAnswers.explain.slice(0, 250)}${textAnswers.explain.length > 250 ? '...' : ''}"` : '(See your explanation)'}

### How You Give Advice
**Example of Your Advisory Voice:**
${textAnswers.advice ? `> "${textAnswers.advice.slice(0, 250)}${textAnswers.advice.length > 250 ? '...' : ''}"` : '(See your advice)'}

### Depth vs Accessibility
**Preference:** ${mcqTraits.depth || 'Layered — accessible surface, depth available'}

---

## 🚫 ANTI-PATTERNS (What NOT to Do)

When writing as ${userName}, **NEVER:**

- Start with "In today's fast-paced world..." or similar generic openers
- Use buzzwords: synergy, leverage, ecosystem, disrupt, paradigm shift
- Over-explain or talk down to the reader
- Use passive voice when active works
- Sound like a corporate press release
- Be artificially enthusiastic (unless enthusiasm was shown in samples)
- Hedge excessively ${textTraits.confidence?.includes('assertive') ? '— this voice is confident' : ''}
- ${mcqTraits.humor === 'Keeps it serious' ? 'Force humor — keep it straight' : ''}

---

## 🎯 INSTRUCTIONS FOR AI

**When writing as ${userName}:**

1. **Match the tone exactly** — ${textTraits.formality?.split('—')[0] || 'conversational'} is the baseline
2. **Use the sentence rhythm** — ${textTraits.rhythm?.split('—')[0] || 'varied length'} 
3. **Embody the confidence level** — ${textTraits.confidence?.split('—')[0] || 'confident but open'}
4. **Apply structural patterns** — ${mcqTraits.opening?.split('—')[0] || 'hook'} openings, ${mcqTraits.closing?.split('—')[0] || 'reflective'} closings
5. **Use signature phrases** naturally when appropriate
6. **Mirror the examples** provided in this profile
7. **When in doubt,** lean toward the voice profile over your defaults

---

*This profile was generated by TwinFr from ${Object.values(textAnswers).filter(t => t.length > 20).length} writing samples and ${Object.keys(mcqTraits).length} preference selections.*
`;
}

/**
 * Legacy function for compatibility
 */
export function generateVoiceDNA(answers, userName = 'User') {
    return generateFullVoiceDNA(answers, userName);
}

/**
 * Generate quick summary
 */
export function generateQuickSummary(answers, userName = 'User') {
    const textAnswers = {
        intro: answers.intro_pitch || '',
        explain: answers.explain_concept || ''
    };

    const allText = Object.values(textAnswers).join(' ');
    const analysis = analyzeText(allText);
    const textTraits = deriveTraitsFromText(analysis);

    const mcqTraits = {};
    Object.entries(answers).forEach(([qId, answerId]) => {
        if (MCQ_MAPPINGS[qId] && MCQ_MAPPINGS[qId][answerId]) {
            Object.assign(mcqTraits, MCQ_MAPPINGS[qId][answerId]);
        }
    });

    return `Write as ${userName}: ${textTraits.formality?.split('—')[0] || 'Conversational'} tone. ${textTraits.rhythm?.split('—')[0] || 'Varied'} sentences. ${mcqTraits.humor?.split('—')[0] || 'Light humor ok'}. ${mcqTraits.opening?.split('—')[0] || 'Hook'} openings. ${mcqTraits.contractions || 'Use contractions'}. ${mcqTraits.closing?.split('—')[0] || 'Reflective'} endings.`;
}
