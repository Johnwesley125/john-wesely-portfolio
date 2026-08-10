/* ==========================================================================
   JOHN WESELY PORTFOLIO - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initThemeToggle();
  initScrollProgress();
  initNavigation();
  initProjectFilters();
  initTerminal();
});

/* --- 1. Typewriter Effect --- */
function initTypewriter() {
  const words = [
    'Software Engineer',
    'Full-Stack Developer',
    'AI/ML Enthusiast',
    'CS Student @ MLRITM'
  ];
  const element = document.getElementById('typing-element');
  if (!element) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      element.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      element.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --- 2. Dark / Light Theme Switcher --- */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Check localStorage or system preference
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    showToast(`Switched to ${newTheme.toUpperCase()} mode`);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-moon';
    } else {
      themeIcon.className = 'fa-solid fa-sun';
    }
  }
}

/* --- 3. Scroll Progress Bar & Nav Scroll Highlights --- */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  });
}

function initNavigation() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  // Mobile menu toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.querySelector('i').classList.toggle('fa-xmark');
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.querySelector('i').className = 'fa-solid fa-bars';
      });
    });
  }

  // Active navigation highlight on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --- 4. Project Filter Tabs --- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --- 5. Interactive Terminal CLI --- */
function initTerminal() {
  // Focus terminal input when clicking inside terminal window
  const terminalWindow = document.querySelector('.terminal-window');
  const terminalInput = document.getElementById('terminal-input');
  
  if (terminalWindow && terminalInput) {
    terminalWindow.addEventListener('click', () => {
      terminalInput.focus();
    });
  }
}

function handleTerminalSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('terminal-input');
  const terminalBody = document.getElementById('terminal-body');
  const command = input.value.trim().toLowerCase();

  if (!command) return;

  // Append User Command Line
  const commandLine = document.createElement('div');
  commandLine.className = 'terminal-line';
  commandLine.style.marginTop = '0.75rem';
  commandLine.innerHTML = `<span class="terminal-prompt">johnwesely@dev-box:~$</span> <span class="terminal-command">${escapeHtml(command)}</span>`;
  terminalBody.appendChild(commandLine);

  // Process Command Output
  const outputLine = document.createElement('div');
  outputLine.className = 'terminal-output';

  switch (command) {
    case 'help':
      outputLine.innerHTML = `
        Available commands:<br>
        • <strong style="color:var(--accent-primary)">whoami / bio</strong> : Detailed developer bio<br>
        • <strong style="color:var(--accent-primary)">skills</strong> : Core technical skill set<br>
        • <strong style="color:var(--accent-primary)">projects</strong> : List major portfolio projects<br>
        • <strong style="color:var(--accent-primary)">education</strong> : University degree & CGPA<br>
        • <strong style="color:var(--accent-primary)">contact</strong> : Email, phone & LinkedIn links<br>
        • <strong style="color:var(--accent-primary)">clear</strong> : Clear terminal terminal history
      `;
      break;

    case 'whoami':
    case 'bio':
      outputLine.innerHTML = `
        N John Wesely | Computer Science Student @ MLRITM (Hyderabad)<br>
        Aspiring Software Engineer focused on Full-Stack Web App Development, AI/ML model deployment, and Computer Vision.
      `;
      break;

    case 'skills':
      outputLine.innerHTML = `
        Languages : Java, Python, JavaScript, C, SQL<br>
        Frontend  : React.js, HTML5/CSS3<br>
        Backend   : Node.js, FastAPI, Express.js, MongoDB<br>
        AI / ML   : PyTorch, OpenCV, NLP, FastText, SageMaker<br>
        Tools     : Git, GitHub Actions, Jenkins, Power BI
      `;
      break;

    case 'projects':
      outputLine.innerHTML = `
        1. Deepfake Detection on Social Media [Python, FastText, NLP]<br>
        2. Edge AI Vehicle & Driver Analytics [Python, OpenCV, Edge AI]<br>
        3. Social Media Engagement Predictor [Kotlin, ML, LLMs]<br>
        4. QuantumRes Super-Resolution [PyTorch, Computer Vision]
      `;
      break;

    case 'education':
      outputLine.innerHTML = `
        Degree : B.Tech in Computer Science and Engineering<br>
        College: Marri Laxman Reddy Institute of Tech & Management (MLRITM)<br>
        CGPA   : 7.65 / 10 (2022 - 2026 Batch)
      `;
      break;

    case 'contact':
      outputLine.innerHTML = `
        Email   : johnwesely948@gmail.com<br>
        Phone   : +91 9347520027<br>
        LinkedIn: linkedin.com/in/john-wesely-92498432a<br>
        GitHub  : github.com/Johnwesley125
      `;
      break;

    case 'clear':
      terminalBody.innerHTML = '';
      input.value = '';
      return;

    default:
      outputLine.innerHTML = `<span style="color:#ef4444;">zsh: command not found: ${escapeHtml(command)}. Type <strong style="color:var(--text-primary)">help</strong> for available commands.</span>`;
  }

  terminalBody.appendChild(outputLine);
  input.value = '';
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* --- 6. Project Details Modal Handler --- */
const projectData = {
  1: {
    title: "Deepfake Detection on Social Media",
    category: "AI / NLP & Image Authentication",
    image: "assets/deepfake-detection.jpg",
    problem: "The rapid propagation of machine-generated deepfake images across social platforms undermines trust and security. Standard visual inspection fails to capture subtle pixel manipulations.",
    solution: "Engineered a Python detection framework leveraging FastText vector embeddings combined with NLP feature extraction models to classify synthetic content with high precision.",
    features: [
      "FastText embedding analysis for multimodal image-text metadata",
      "Heatmap visualizer pinpointing facial landmark manipulation zones",
      "Confidence scoring dashboard with sub-second inference metrics",
      "Batch evaluation capability for social media stream feeds"
    ],
    tech: ["Python", "NLP", "FastText", "LLMs", "Scikit-Learn", "OpenCV"],
    github: "https://github.com/Johnwesley125"
  },
  2: {
    title: "Edge AI Agents for Real-Time Vehicle Monitoring",
    category: "Computer Vision & Edge Computing",
    image: "assets/edge-ai.jpg",
    problem: "Cloud-reliant surveillance and driver monitoring systems suffer from bandwidth constraints and network latency delays in critical edge environments.",
    solution: "Built an on-device computer vision pipeline using OpenCV and embedded neural inference. Runs locally on edge hardware to monitor traffic flow, track vehicles, and flag driver fatigue.",
    features: [
      "Real-time license plate & vehicle type bounding box recognition",
      "Driver fatigue monitoring via PERCLOS (percentage of eye closure) tracking",
      "Zero cloud bandwidth latency requirement for real-time edge processing",
      "60+ FPS processing speed optimized for edge compute hardware"
    ],
    tech: ["Python", "OpenCV", "Edge AI", "TensorFlow", "Computer Vision"],
    github: "https://github.com/Johnwesley125"
  },
  3: {
    title: "Social Media Popularity Prediction Application",
    category: "Android Mobile & Machine Learning",
    image: "assets/social-media.jpg",
    problem: "Content creators and marketers struggle to gauge post reach and engagement before publication without data-driven viral analytics.",
    solution: "Developed an Android mobile app in Kotlin that interfaces with trained machine learning models and LLM topic analyzers to forecast engagement metrics based on post text and metadata.",
    features: [
      "Native Kotlin Android UI with interactive engagement charts",
      "LLM sentiment & trending hashtag topic popularity predictor",
      "Viral Potential Index score calculated prior to publishing",
      "Historical campaign tracking and performance comparison"
    ],
    tech: ["Kotlin", "Android Studio", "Machine Learning", "LLMs", "REST APIs"],
    github: "https://github.com/Johnwesley125"
  },
  4: {
    title: "QuantumRes: Image Super Resolution System",
    category: "Deep Learning & Vision AI",
    image: "assets/super-resolution.jpg",
    problem: "Low-resolution surveillance feeds and medical imagery lose key detail when enlarged using standard bilinear interpolation.",
    solution: "Constructed a PyTorch deep learning application using ESRGAN architectures to synthesize fine structural textures and upscale low-res input images to 4K resolution.",
    features: [
      "4x Deep Learning Super-Resolution upscaling engine",
      "PSNR (Peak Signal-to-Noise Ratio) & SSIM metric evaluation",
      "Custom sliders for edge refinement and texture synthesis intensity",
      "Side-by-side comparative inspection canvas"
    ],
    tech: ["Python", "PyTorch", "CNNs", "GANs", "OpenCV", "NumPy"],
    github: "https://github.com/Johnwesley125"
  }
};

function openProjectModal(id) {
  const data = projectData[id];
  if (!data) return;

  const content = document.getElementById('project-modal-content');
  content.innerHTML = `
    <div style="position: relative; width: 100%; height: 260px; border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 1.5rem;">
      <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 100%; object-fit: cover;">
      <span class="project-category-badge">${data.category}</span>
    </div>

    <h2 style="font-size: 1.6rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.75rem;">${data.title}</h2>
    
    <div style="margin-bottom: 1.25rem;">
      <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--accent-primary); margin-bottom: 0.25rem;">PROBLEM STATEMENT</h4>
      <p style="color: var(--text-secondary); font-size: 0.92rem;">${data.problem}</p>
    </div>

    <div style="margin-bottom: 1.25rem;">
      <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--accent-primary); margin-bottom: 0.25rem;">ENGINEERING SOLUTION</h4>
      <p style="color: var(--text-secondary); font-size: 0.92rem;">${data.solution}</p>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--accent-primary); margin-bottom: 0.5rem;">KEY ARCHITECTURE FEATURES</h4>
      <ul style="padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.7;">
        ${data.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;">
      ${data.tech.map(t => `<span class="tech-tag" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;">${t}</span>`).join('')}
    </div>

    <div style="display: flex; gap: 1rem; border-top: 1px solid var(--border-color); padding-top: 1.25rem;">
      <a href="${data.github}" target="_blank" class="btn btn-primary" style="font-size: 0.9rem;">
        <i class="fa-brands fa-github"></i> View GitHub Repository
      </a>
      <button onclick="closeProjectModal()" class="btn btn-secondary" style="font-size: 0.9rem;">Close</button>
    </div>
  `;

  document.getElementById('project-modal').classList.add('active');
}

function closeProjectModal() {
  document.getElementById('project-modal').classList.remove('active');
}

/* --- 7. Resume Modal Handler --- */
function openResumeModal() {
  document.getElementById('resume-modal').classList.add('active');
}

function closeResumeModal() {
  document.getElementById('resume-modal').classList.remove('active');
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
  const projModal = document.getElementById('project-modal');
  const resModal = document.getElementById('resume-modal');
  if (e.target === projModal) closeProjectModal();
  if (e.target === resModal) closeResumeModal();
});

/* --- 8. Copy to Clipboard & Toast Helper --- */
function copyToClipboard(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} copied to clipboard!`);
  }).catch(() => {
    showToast(`Failed to copy ${label}`);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* --- 9. Contact Form Preset & Submission --- */
function applyPreset(topic) {
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  
  if (subjectInput && messageInput) {
    subjectInput.value = `Inquiry regarding: ${topic}`;
    messageInput.value = `Hello John,\n\nI would like to get in touch regarding a potential ${topic} at our organization. Let's schedule a conversation!\n\nBest regards,`;
    messageInput.focus();
    showToast(`Applied preset topic: "${topic}"`);
  }
}

function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('contact-name').value;
  
  showToast(`Thank you ${name}! Your message has been sent successfully.`);
  document.getElementById('contact-form').reset();
}
