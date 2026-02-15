/**
 * TwinFr - Main Application v2
 * Your AI Writing Twin Generator
 * 
 * UPDATED FLOW:
 * 1. Text-first questions (5) with examples on click
 * 2. MCQ refinement questions (17)
 * 3. FREE basic overview
 * 4. PAID full Voice DNA download
 */

import './style.css';
import { TEXT_QUESTIONS, MCQ_QUESTIONS, getTotalQuestions } from './questions.js';
import { generateBasicOverview, generateFullVoiceDNA, generateQuickSummary } from './profile-generator.js';
import { saveSession, loadSession, clearSession, updateSession } from './storage.js';
import { isPaymentConfigured, initiatePayment, devModeBypass } from './payment.js';

// App State
const state = {
  screen: 'landing', // landing | questions | generating | results | download
  phase: 'text', // text | mcq
  currentQuestion: 0,
  answers: {},
  userName: '',
  email: '',
  isPaid: false,
  basicOverview: '',
  fullVoiceDNA: ''
};

// DOM Elements cache
let app;

// All questions in order
const ALL_QUESTIONS = [...TEXT_QUESTIONS, ...MCQ_QUESTIONS];

/**
 * Initialize the application
 */
function init() {
  app = document.getElementById('app');

  // Check for existing session
  const session = loadSession();
  if (session && session.answers && Object.keys(session.answers).length > 0) {
    Object.assign(state, {
      userName: session.userName || '',
      email: session.email || '',
      answers: session.answers || {},
      currentQuestion: session.currentQuestion || 0,
      isPaid: session.isPaid || false
    });

    // Determine phase
    if (state.currentQuestion >= TEXT_QUESTIONS.length) {
      state.phase = 'mcq';
    }

    // If completed, go to results
    if (state.currentQuestion >= getTotalQuestions()) {
      state.basicOverview = generateBasicOverview(state.answers, state.userName);
      if (state.isPaid) {
        state.fullVoiceDNA = generateFullVoiceDNA(state.answers, state.userName);
      }
      state.screen = 'results';
    } else if (state.currentQuestion > 0) {
      state.screen = 'questions';
    }
  }

  render();
}

/**
 * Main render function
 */
function render() {
  switch (state.screen) {
    case 'landing':
      renderLanding();
      break;
    case 'questions':
      renderQuestion();
      break;
    case 'generating':
      renderGenerating();
      break;
    case 'results':
      renderResults();
      break;
    case 'download':
      renderDownload();
      break;
  }
}

/**
 * Render Landing Screen
 */
function renderLanding() {
  app.innerHTML = `
    <div class="screen active landing">
      <div class="landing__logo">TWINFR</div>
      
      <h1 class="landing__headline">Your AI Writing Twin</h1>
      
      <p class="subhead landing__subhead">
        No writing samples needed. Answer questions, write a few sentences, and get your Voice DNA—a prompt that makes any AI write exactly like you.
      </p>
      
      <div class="landing__features">
        <span class="landing__feature">5 writing prompts + 17 quick refinements</span>
        <span class="landing__feature">Free overview, full DNA for $5</span>
        <span class="landing__feature">Works with ChatGPT, Claude, Gemini</span>
      </div>
      
      <button class="btn btn--primary btn--large" id="start-btn">
        Discover Your Voice
      </button>
      
      ${state.currentQuestion > 0 ? `
        <button class="btn btn--secondary" id="resume-btn" style="margin-top: var(--space-md);">
          Resume Progress (${state.currentQuestion}/${getTotalQuestions()})
        </button>
      ` : ''}
    </div>
  `;

  document.getElementById('start-btn').addEventListener('click', () => {
    state.screen = 'questions';
    state.phase = 'text';
    state.currentQuestion = 0;
    state.answers = {};
    render();
  });

  const resumeBtn = document.getElementById('resume-btn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      state.screen = 'questions';
      render();
    });
  }
}

/**
 * Render Question Screen
 */
function renderQuestion() {
  const question = ALL_QUESTIONS[state.currentQuestion];
  if (!question) {
    // All questions complete
    state.screen = 'generating';
    render();
    return;
  }

  const progress = ((state.currentQuestion) / getTotalQuestions()) * 100;
  const currentAnswer = state.answers[question.id];
  const isTextQuestion = question.type === 'text';

  // Determine phase label
  const phaseLabel = state.currentQuestion < TEXT_QUESTIONS.length
    ? `Writing Prompt ${state.currentQuestion + 1} of ${TEXT_QUESTIONS.length}`
    : `Quick Question ${state.currentQuestion - TEXT_QUESTIONS.length + 1} of ${MCQ_QUESTIONS.length}`;

  let contentHTML = '';

  if (isTextQuestion) {
    // TEXT QUESTION with examples
    contentHTML = `
      <div class="question-hint">${question.hint || ''}</div>
      
      <div class="text-input-area">
        <textarea 
          class="input textarea" 
          id="text-answer"
          placeholder="${question.placeholder || 'Type your answer...'}"
          minlength="${question.minLength || 50}"
        >${currentAnswer || ''}</textarea>
        
        <div class="textarea-footer">
          <span class="char-count" id="char-count">${(currentAnswer || '').length} characters</span>
          <button class="btn-examples" id="show-examples">
            💡 Need inspiration?
          </button>
        </div>
      </div>
      
      ${question.aiPrompt ? `
        <div class="ai-prompt-tip">
          <strong>Ask your AI:</strong> "${question.aiPrompt}"
        </div>
      ` : ''}
      
      <button class="btn btn--primary" id="text-submit" ${!currentAnswer || currentAnswer.length < (question.minLength || 50) ? 'disabled' : ''}>
        Continue
      </button>
      
      <!-- Examples Modal -->
      <div class="examples-modal" id="examples-modal">
        <div class="examples-modal__content">
          <button class="examples-modal__close" id="close-examples">×</button>
          <h3>Examples for Inspiration</h3>
          <p class="examples-info">These show the kind of response we're looking for. Write in YOUR voice, not theirs!</p>
          ${question.examples ? question.examples.map((ex, i) => `
            <div class="example-card">
              <span class="example-number">${i + 1}</span>
              <p>"${ex}"</p>
            </div>
          `).join('') : ''}
        </div>
      </div>
    `;
  } else {
    // MCQ QUESTION
    contentHTML = `
      <div class="options-grid">
        ${question.options.map(opt => `
          <button class="option-pill ${currentAnswer === opt.id ? 'option-pill--selected' : ''}" 
                  data-answer="${opt.id}">
            <div class="option-pill__indicator"></div>
            <div class="option-pill__content">
              <h4>${opt.label}</h4>
              ${opt.description ? `<p>${opt.description}</p>` : ''}
            </div>
          </button>
        `).join('')}
      </div>
    `;
  }

  app.innerHTML = `
    <div class="progress-bar">
      <div class="progress-bar__fill" style="width: ${progress}%"></div>
    </div>
    
    <div class="screen active question-screen">
      <div class="container">
        <div class="question-card card">
          <p class="question-meta">${phaseLabel}</p>
          <h2 class="question-text">${question.question}</h2>
          
          ${contentHTML}
          
          <div class="question-nav">
            ${state.currentQuestion > 0 ? `
              <button class="btn btn--secondary" id="prev-btn">← Back</button>
            ` : '<div></div>'}
            
            ${!isTextQuestion ? `<span class="skip-link" id="skip-btn">Skip for now</span>` : '<div></div>'}
          </div>
        </div>
      </div>
    </div>
  `;

  // TEXT QUESTION event listeners
  if (isTextQuestion) {
    const textArea = document.getElementById('text-answer');
    const textSubmit = document.getElementById('text-submit');
    const charCount = document.getElementById('char-count');
    const minLength = question.minLength || 50;

    textArea.addEventListener('input', (e) => {
      const value = e.target.value;
      state.answers[question.id] = value;
      charCount.textContent = `${value.length} characters${value.length < minLength ? ` (need ${minLength - value.length} more)` : ''}`;
      textSubmit.disabled = value.length < minLength;
    });

    textSubmit.addEventListener('click', () => {
      nextQuestion();
    });

    // Examples modal
    const modal = document.getElementById('examples-modal');
    document.getElementById('show-examples').addEventListener('click', () => {
      modal.classList.add('active');
    });
    document.getElementById('close-examples').addEventListener('click', () => {
      modal.classList.remove('active');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  // MCQ event listeners
  document.querySelectorAll('.option-pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
      const answerId = e.currentTarget.dataset.answer;
      selectAnswer(question.id, answerId);
    });
  });

  // Navigation
  const prevBtn = document.getElementById('prev-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      state.currentQuestion = Math.max(0, state.currentQuestion - 1);
      state.phase = state.currentQuestion < TEXT_QUESTIONS.length ? 'text' : 'mcq';
      saveProgress();
      render();
    });
  }

  const skipBtn = document.getElementById('skip-btn');
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      nextQuestion();
    });
  }
}

/**
 * Select an answer and move to next question
 */
function selectAnswer(questionId, answerId) {
  state.answers[questionId] = answerId;

  // Brief delay for visual feedback
  setTimeout(() => {
    nextQuestion();
  }, 200);
}

/**
 * Move to next question
 */
function nextQuestion() {
  state.currentQuestion++;

  // Update phase
  if (state.currentQuestion >= TEXT_QUESTIONS.length) {
    state.phase = 'mcq';
  }

  saveProgress();

  if (state.currentQuestion >= getTotalQuestions()) {
    state.screen = 'generating';
  }

  render();
}

/**
 * Save progress to storage
 */
function saveProgress() {
  updateSession({
    userName: state.userName,
    email: state.email,
    answers: state.answers,
    currentQuestion: state.currentQuestion,
    isPaid: state.isPaid
  });
}

/**
 * Render Generating Screen
 */
function renderGenerating() {
  app.innerHTML = `
    <div class="screen active">
      <div class="generating">
        <div class="loading-spinner"></div>
        <p class="generating__text">Analyzing your voice patterns...</p>
      </div>
    </div>
  `;

  // Generate basic overview (free)
  setTimeout(() => {
    state.basicOverview = generateBasicOverview(state.answers, state.userName || 'You');
    state.screen = 'results';
    render();
  }, 2000);
}

/**
 * Render Results Screen (FREE overview)
 */
function renderResults() {
  const basicOverview = state.basicOverview || generateBasicOverview(state.answers, state.userName || 'You');

  app.innerHTML = `
    <div class="screen active results">
      <div class="container">
        <div class="results__header">
          <h2 class="results__title">Your Voice, Decoded</h2>
          <p class="results__subtitle">Here's a quick snapshot of your writing style</p>
        </div>
        
        <div class="overview-card card">
          <div class="overview-content" id="overview-content">
            ${marked(basicOverview)}
          </div>
        </div>
        
        <div class="upgrade-section card card--elevated">
          <div class="upgrade-icon">📄</div>
          <h3>Get Your Full Voice DNA</h3>
          <p>A comprehensive prompt with your complete writing identity, linguistic patterns, and examples for any AI to write exactly like you.</p>
          
          <ul class="upgrade-features">
            <li>✓ Complete voice analysis from your text samples</li>
            <li>✓ Detected phrases and patterns</li>
            <li>✓ Structural preferences + examples</li>
            <li>✓ Anti-patterns (what NOT to do)</li>
            <li>✓ Ready-to-paste AI instructions</li>
          </ul>
          
          <div class="upgrade-cta">
            ${!isPaymentConfigured() ? `
              <p class="dev-note">⚠️ Dev Mode: Payment not configured</p>
              <button class="btn btn--gold btn--large" id="dev-unlock-btn">
                Unlock Full DNA (Dev Mode)
              </button>
            ` : `
              <div class="price">$5</div>
              <p class="price-note">One-time • Regenerate anytime</p>
              <button class="btn btn--gold btn--large" id="pay-btn">
                Download Full Voice DNA
              </button>
            `}
          </div>
        </div>
        
        <div class="quick-copy-section">
          <h3>Quick Copy (Free)</h3>
          <div class="quick-copy-box">
            <code id="quick-summary">${generateQuickSummary(state.answers, state.userName || 'User')}</code>
            <button class="btn btn--secondary btn--small" id="copy-quick">Copy</button>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: var(--space-2xl);">
          <button class="btn btn--secondary" id="restart-btn">
            Start Over
          </button>
        </div>
      </div>
    </div>
  `;

  // Payment button
  const payBtn = document.getElementById('pay-btn');
  if (payBtn) {
    payBtn.addEventListener('click', () => {
      initiatePayment(
        { userName: state.userName, email: state.email },
        (response) => {
          state.isPaid = true;
          state.fullVoiceDNA = generateFullVoiceDNA(state.answers, state.userName || 'User');
          saveProgress();
          state.screen = 'download';
          render();
        },
        (error) => {
          alert('Payment failed: ' + error.message);
        }
      );
    });
  }

  // Dev mode unlock
  const devBtn = document.getElementById('dev-unlock-btn');
  if (devBtn) {
    devBtn.addEventListener('click', () => {
      devModeBypass();
      state.isPaid = true;
      state.fullVoiceDNA = generateFullVoiceDNA(state.answers, state.userName || 'User');
      saveProgress();
      state.screen = 'download';
      render();
    });
  }

  // Copy quick summary
  document.getElementById('copy-quick').addEventListener('click', () => {
    const summary = document.getElementById('quick-summary').textContent;
    navigator.clipboard.writeText(summary).then(() => {
      const btn = document.getElementById('copy-quick');
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy', 2000);
    });
  });

  // Restart button
  document.getElementById('restart-btn').addEventListener('click', () => {
    clearSession();
    Object.assign(state, {
      screen: 'landing',
      phase: 'text',
      currentQuestion: 0,
      answers: {},
      isPaid: false,
      basicOverview: '',
      fullVoiceDNA: ''
    });
    render();
  });
}

/**
 * Render Download Screen (PAID full Voice DNA)
 */
function renderDownload() {
  const voiceDNA = state.fullVoiceDNA || generateFullVoiceDNA(state.answers, state.userName || 'User');

  app.innerHTML = `
    <div class="screen active results">
      <div class="container">
        <div class="results__header">
          <h2 class="results__title">🎉 Your Full Voice DNA</h2>
          <p class="results__subtitle">Copy and paste this into any AI to write like you</p>
        </div>
        
        <div class="voice-dna" id="voice-dna">
          <button class="voice-dna__copy" id="copy-btn">Copy All</button>
          <pre>${escapeHtml(voiceDNA)}</pre>
        </div>
        
        <div class="results__actions">
          <button class="btn btn--primary" id="copy-full-btn">
            📋 Copy to Clipboard
          </button>
          <button class="btn btn--secondary" id="download-btn">
            💾 Download as .txt
          </button>
          <button class="btn btn--secondary" id="regenerate-btn">
            ↻ Regenerate
          </button>
        </div>
        
        <div class="results__tips">
          <h3>How to Use Your Voice DNA</h3>
          <ul>
            <li>Paste at the START of any ChatGPT, Claude, or Gemini conversation</li>
            <li>Say: "Write a LinkedIn post about [topic] using the voice profile above"</li>
            <li>For Substack: "Write an article about [topic] in my voice"</li>
            <li>The AI will match your tone, rhythm, and patterns</li>
          </ul>
        </div>
        
        <div style="text-align: center; margin-top: var(--space-3xl);">
          <button class="btn btn--secondary" id="new-profile-btn">
            Create New Profile
          </button>
        </div>
      </div>
    </div>
  `;

  // Copy functionality
  const copyAll = () => {
    navigator.clipboard.writeText(voiceDNA).then(() => {
      showCopied('copy-btn');
      showCopied('copy-full-btn');
    });
  };

  document.getElementById('copy-btn').addEventListener('click', copyAll);
  document.getElementById('copy-full-btn').addEventListener('click', copyAll);

  // Download as text file
  document.getElementById('download-btn').addEventListener('click', () => {
    const blob = new Blob([voiceDNA], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `twinfr-voice-dna-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // Regenerate
  document.getElementById('regenerate-btn').addEventListener('click', () => {
    state.fullVoiceDNA = generateFullVoiceDNA(state.answers, state.userName || 'User');
    render();
  });

  // New profile
  document.getElementById('new-profile-btn').addEventListener('click', () => {
    clearSession();
    Object.assign(state, {
      screen: 'landing',
      phase: 'text',
      currentQuestion: 0,
      answers: {},
      isPaid: false,
      basicOverview: '',
      fullVoiceDNA: ''
    });
    render();
  });
}

/**
 * Show copied feedback
 */
function showCopied(btnId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;

  const originalText = btn.textContent;
  btn.textContent = 'Copied!';
  btn.classList.add('voice-dna__copy--copied');

  setTimeout(() => {
    btn.textContent = originalText;
    btn.classList.remove('voice-dna__copy--copied');
  }, 2000);
}

/**
 * Escape HTML for safe display
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Simple markdown parser for basic overview
 */
function marked(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>');
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Also handle module load (Vite HMR)
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  init();
}
