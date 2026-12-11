export const PROFILE = {
  name: 'Yash Pandey',
  shortName: 'YASH PANDEY',
  badge: '1st-year CS student · Learning by building',
  headline: 'Creative Web & AI/ML Learner.',
  subtitle:
    'Building fast, interactive web experiences and exploring Three.js, Python, and AI/ML — one real project at a time.',
  githubUsername: 'yashpnd4',
  // Messages from the Contact form are sent directly to this email via FormSubmit.co
  email: 'yashpnd4@gmail.com',
  // Optional: paste a free https://web3forms.com access key if you prefer Web3Forms over FormSubmit
  web3formsKey: '',
  socials: [
    { label: 'GitHub', url: 'https://github.com/yashpnd4' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yash-pandey-1a3564423' },
    { label: 'X / Twitter', url: 'https://x.com/yashpandey55' },
    { label: 'Instagram', url: 'https://instagram.com/itsyash.root' }
  ],
  heroTags: ['React & Vite', 'Three.js / WebGL', 'Python & AI/ML', 'Open Source']
}

export const FEATURED_PROJECTS = [
  {
    id: 'my-portfolio',
    title: 'Interactive 3D Portfolio',
    category: 'Web & 3D',
    year: '2026',
    status: 'Live',
    description:
      'Personal portfolio built with React, Vite, and lightweight Three.js shaders with an optional Lite Mode for instant, lag-free browsing.',
    tags: ['React', 'Vite', 'Three.js', 'GLSL'],
    repoUrl: 'https://github.com/yashpnd4/my-portfolio',
    liveUrl: 'https://myportfolio.cc.cd'
  },
  {
    id: 'aiml-roadmap',
    title: 'Interactive AI/ML Study Tracker',
    category: 'AI / ML',
    year: '2026',
    status: 'Built-in Tool',
    description:
      'A 6-stage, 28-topic interactive learning roadmap from Python basics to deploying LLMs, complete with free resources and local progress tracking.',
    tags: ['Python', 'PyTorch', 'LLMs', 'LocalStorage'],
    repoUrl: 'https://github.com/yashpnd4',
    sectionLink: 'journey'
  },
  {
    id: 'shader-lab',
    title: 'GLSL Noise & Fresnel Studies',
    category: 'Web & 3D',
    year: '2026',
    status: 'Experiment',
    description:
      'Custom vertex displacement and iridescent fresnel fragment shaders tuned to run smoothly at 60 FPS without heavy post-processing overhead.',
    tags: ['GLSL', 'WebGL', 'Shaders'],
    repoUrl: 'https://github.com/yashpnd4'
  }
]

export const CAPABILITIES = [
  {
    icon: '◈',
    title: 'Fast Frontend UI',
    desc: 'Responsive, accessible React & Vite websites engineered for quick loading, clean layout, and zero scroll lag.'
  },
  {
    icon: '△',
    title: 'Lightweight 3D & Shaders',
    desc: 'Interactive Three.js scenes and custom GLSL shaders balanced with performance budgets and reduced-motion support.'
  },
  {
    icon: '⚡',
    title: 'Python & ML Foundations',
    desc: 'Exploring NumPy, Pandas, Scikit-learn, and neural networks through hands-on notebooks and small end-to-end builds.'
  },
  {
    icon: '✦',
    title: 'Open to Collaborate',
    desc: 'Always excited to team up with fellow students on hackathons, open-source practice repos, and study projects.'
  }
]

export const STATS = [
  { value: '60 FPS', label: 'Performance Target' },
  { value: '28', label: 'AI/ML Topics Mapped' },
  { value: '100%', label: 'Free & Open Stack' },
  { value: '1st Yr', label: 'Learning in Public' }
]

export const PROCESS = [
  { num: '01', title: 'Curiosity', desc: 'I find something I do not understand and dig into how it actually works.' },
  { num: '02', title: 'Learn', desc: 'Docs, tutorials, and debugging broken code until the mental model clicks.' },
  { num: '03', title: 'Build', desc: 'Ship a small, real project instead of getting stuck in tutorial loops.' },
  { num: '04', title: 'Share', desc: 'Publish the code, gather feedback, and improve the next iteration.' }
]

export const TECH_STACK = [
  { name: 'React', group: 'Frontend' },
  { name: 'Vite', group: 'Frontend' },
  { name: 'JavaScript', group: 'Frontend' },
  { name: 'HTML & CSS', group: 'Frontend' },
  { name: 'Tailwind', group: 'Frontend' },
  { name: 'Three.js', group: '3D & Graphics' },
  { name: 'GLSL Shaders', group: '3D & Graphics' },
  { name: 'Figma', group: '3D & Graphics' },
  { name: 'Python', group: 'AI & Backend' },
  { name: 'Node.js', group: 'AI & Backend' },
  { name: 'Git & GitHub', group: 'Tooling' }
]

export const ROADMAP = [
  {
    id: 'foundations',
    stage: 'STAGE 01',
    title: 'Python Foundations',
    color: '#6366f1',
    nodes: [
      { id: 'python', label: 'Python Basics', detail: 'Variables, loops, functions, OOP — the language everything else runs on.', res: 'CS50P / Python.org Docs', url: 'https://docs.python.org/3/tutorial/' },
      { id: 'math', label: 'Math for ML', detail: 'Linear algebra, calculus, probability & statistics — the grammar of ML.', res: '3Blue1Brown Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
      { id: 'numpy', label: 'NumPy & Pandas', detail: 'Arrays, DataFrames, cleaning and slicing real datasets.', res: 'Kaggle Learn: Pandas', url: 'https://www.kaggle.com/learn/pandas' },
      { id: 'viz', label: 'Data Visualization', detail: 'Matplotlib & Seaborn — inspect data distributions before modeling.', res: 'Kaggle Data Visualization', url: 'https://www.kaggle.com/learn/data-visualization' },
      { id: 'jupyter', label: 'Jupyter Notebooks', detail: 'The lab notebook of AI: code, notes, and charts in one place.', res: 'Google Colab (Free GPU)', url: 'https://colab.research.google.com/' }
    ]
  },
  {
    id: 'coreml',
    stage: 'STAGE 02',
    title: 'Core Machine Learning',
    color: '#8b5cf6',
    nodes: [
      { id: 'sklearn', label: 'Scikit-learn', detail: 'Regression, classification, clustering — classic ML in a few lines.', res: 'Scikit-learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
      { id: 'features', label: 'Feature Engineering', detail: 'Encoding, scaling, pipelines — clean inputs beat overly complex models.', res: 'Kaggle Feature Engineering', url: 'https://www.kaggle.com/learn/feature-engineering' },
      { id: 'eval', label: 'Model Evaluation', detail: 'Train/test split, cross-validation, precision vs recall, ROC curves.', res: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
      { id: 'projects1', label: 'ML Mini-Projects', detail: 'Titanic survival, house price prediction — small end-to-end builds.', res: 'Kaggle Competitions', url: 'https://www.kaggle.com/competitions' }
    ]
  },
  {
    id: 'deep',
    stage: 'STAGE 03',
    title: 'Deep Learning',
    color: '#a855f7',
    nodes: [
      { id: 'nn', label: 'Neural Networks', detail: 'Perceptrons, activation functions, loss, and backpropagation.', res: '3Blue1Brown Neural Networks', url: 'https://www.3blue1brown.com/topics/neural-networks' },
      { id: 'tf', label: 'PyTorch / TensorFlow', detail: 'Pick one deep learning framework and build models from scratch.', res: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' },
      { id: 'cnn', label: 'CNNs', detail: 'Convolutional neural networks — how models learn visual features.', res: 'Stanford CS231n Notes', url: 'https://cs231n.github.io/' },
      { id: 'rnn', label: 'RNNs & Sequences', detail: 'Recurrent nets and LSTMs — the bridge toward modern sequence modeling.', res: 'Colah Understanding LSTMs', url: 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/' },
      { id: 'dlproj', label: 'DL Projects', detail: 'Image classifier or digit recognizer trained on free Colab GPUs.', res: 'fast.ai Practical Deep Learning', url: 'https://course.fast.ai/' }
    ]
  },
  {
    id: 'llm',
    stage: 'STAGE 04',
    title: 'LLMs & Transformers',
    color: '#ec4899',
    nodes: [
      { id: 'nlp', label: 'NLP & Embeddings', detail: 'Tokenization and vector embeddings — turning text into geometry.', res: 'Hugging Face NLP Course', url: 'https://huggingface.co/learn/nlp-course' },
      { id: 'transformer', label: 'Transformer Architecture', detail: 'Self-attention and multi-head attention — the engine behind modern LLMs.', res: 'The Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/' },
      { id: 'huggingface', label: 'Hugging Face Hub', detail: 'Open-weight models, datasets, and inference pipelines.', res: 'Hugging Face Learn', url: 'https://huggingface.co/learn' },
      { id: 'finetune', label: 'Fine-tuning & LoRA', detail: 'Adapt open models to specific tasks efficiently with PEFT.', res: 'Hugging Face PEFT Docs', url: 'https://huggingface.co/docs/peft' },
      { id: 'rag', label: 'RAG Systems', detail: 'Retrieval-Augmented Generation — ground LLMs in your own documents.', res: 'LlamaIndex / RAG Guides', url: 'https://docs.llamaindex.ai/' }
    ]
  },
  {
    id: 'genai',
    stage: 'STAGE 05',
    title: 'Generative AI & Agents',
    color: '#f43f5e',
    nodes: [
      { id: 'prompt', label: 'Prompt Engineering', detail: 'Structured outputs, few-shot examples, and reliable task framing.', res: 'Prompting Guide', url: 'https://www.promptingguide.ai/' },
      { id: 'agents', label: 'AI Agents', detail: 'Tools, memory, and planning loops so models can take verified actions.', res: 'Anthropic / OpenAI Agent Guides', url: 'https://platform.openai.com/docs/guides/agents' },
      { id: 'vector', label: 'Vector Databases', detail: 'Semantic similarity search with FAISS, Chroma, or pgvector.', res: 'Chroma Docs', url: 'https://docs.trychroma.com/' },
      { id: 'multimodal', label: 'Multimodal AI', detail: 'Working across text, images, and audio models.', res: 'OpenAI Cookbook', url: 'https://cookbook.openai.com/' }
    ]
  },
  {
    id: 'mlops',
    stage: 'STAGE 06',
    title: 'Deploying & Managing LLMs',
    color: '#f59e0b',
    nodes: [
      { id: 'api', label: 'Local & Cloud Serving', detail: 'Run models locally with Ollama/vLLM or serve behind FastAPI.', res: 'Ollama Docs', url: 'https://ollama.com/' },
      { id: 'deploy', label: 'MLOps Basics', detail: 'Docker, CI/CD, and lightweight API packaging.', res: 'Made With ML', url: 'https://madewithml.com/' },
      { id: 'quant', label: 'Quantization', detail: 'Run 4-bit GGUF models fast on consumer laptops.', res: 'llama.cpp GitHub', url: 'https://github.com/ggml-org/llama.cpp' },
      { id: 'monitor', label: 'Eval & Guardrails', detail: 'Test latency, accuracy, hallucination checks, and cost.', res: 'Ragas Docs', url: 'https://docs.ragas.io/' },
      { id: 'capstone', label: 'End-to-End Capstone', detail: 'A deployed RAG or agent app linked directly on this portfolio.', res: 'Your GitHub Profile', url: 'https://github.com/yashpnd4' }
    ]
  }
]

export const FAQS = [
  {
    q: 'What are you studying?',
    a: 'I am a 1st-year college student teaching myself full-stack web development, 3D graphics, and AI/ML alongside coursework.'
  },
  {
    q: 'Are you open to collaborations?',
    a: 'Yes! I am happy to collaborate on student builds, hackathons, open-source issues, or study projects.'
  },
  {
    q: 'Why is this portfolio fast now?',
    a: 'Heavy post-processing passes, mousemove re-renders, and scroll-hijacking were removed. You can also toggle Lite Mode anytime in the top bar.'
  },
  {
    q: 'Can I use the AI/ML roadmap?',
    a: 'Yes — it is 100% free. Check off topics as you learn and your progress stays saved in your browser.'
  }
]

export const ACTIONS = [
  {
    icon: '▲',
    title: 'Building in public',
    desc: 'Shipping small React, Three.js, and Python experiments instead of staying in tutorial loops.',
    meta: 'Daily practice'
  },
  {
    icon: '⬢',
    title: 'Learning AI/ML',
    desc: 'Working through the roadmap from Python and data handling to models I can actually deploy.',
    meta: 'Current focus'
  },
  {
    icon: '✦',
    title: 'Open to collaborate',
    desc: 'Happy to join student hackathons, open-source practice builds, and study projects.',
    meta: 'Let’s build'
  }
]

export const REFLECTIONS = [
  {
    date: 'Dec 2026',
    read: '4 min',
    title: 'Why I stopped tutorial looping',
    excerpt: 'Shipping tiny, imperfect projects taught me more than watching another perfect tutorial ever did.',
    tags: ['mindset', 'learning', 'webdev']
  },
  {
    date: 'Nov 2026',
    read: '6 min',
    title: 'Designing 3D for mobile first',
    excerpt: 'Camera framing, pixel ratio, and touch targets matter as much as the shader itself on a phone.',
    tags: ['threejs', 'mobile', 'performance']
  },
  {
    date: 'Oct 2026',
    read: '8 min',
    title: 'My first local LLM experiments',
    excerpt: 'Running quantized models locally showed me the gap between demos and reliable AI products.',
    tags: ['llm', 'python', 'mlops']
  }
]

export const DESIGN_WORK = [
  {
    title: 'Immersive portfolio system',
    desc: 'A dark, full-screen interface where WebGL, glass cards, and motion share one visual language.',
    tags: ['UI concept', 'React', 'Three.js'],
    gradient: 'radial-gradient(circle at 25% 20%, #8b5cf6 0, transparent 42%), radial-gradient(circle at 80% 75%, #ec4899 0, transparent 45%), linear-gradient(135deg, #111827, #312e81)'
  },
  {
    title: 'AI/ML roadmap interface',
    desc: 'A draggable learning map with zoom, stage navigation, detail panels, and saved progress.',
    tags: ['UX', 'Canvas', 'LocalStorage'],
    gradient: 'radial-gradient(circle at 15% 80%, #06b6d4 0, transparent 40%), radial-gradient(circle at 85% 15%, #8b5cf6 0, transparent 45%), linear-gradient(135deg, #0f172a, #164e63)'
  },
  {
    title: 'Shader lab visuals',
    desc: 'Noise displacement, fresnel glow, and orbit studies tuned to stay smooth on modest hardware.',
    tags: ['Graphics', 'GLSL', 'WebGL'],
    gradient: 'radial-gradient(circle at 50% 45%, #f59e0b 0, transparent 34%), radial-gradient(circle at 82% 20%, #ef4444 0, transparent 42%), linear-gradient(135deg, #111827, #4c1d95)'
  }
]

export const EXPERIENCE = [
  {
    year: '2026',
    role: 'Student · Creative Developer',
    title: 'Building Interactive 3D Portfolio',
    desc: 'Designed and shipped a Three.js-powered portfolio with custom GLSL shaders, post-processing effects, and mobile-first responsive layout.',
    tags: ['React', 'Three.js', 'GLSL', 'Vite']
  },
  {
    year: '2026',
    role: 'AI/ML Learner',
    title: 'AI/ML Study Roadmap Tracker',
    desc: 'Created an interactive 6-stage, 28-topic mind map for tracking AI/ML progress with drag-to-pan, zoom, and localStorage persistence.',
    tags: ['Python', 'PyTorch', 'LocalStorage', 'Canvas']
  },
  {
    year: '2025',
    role: 'Beginner Developer',
    title: 'First React & Three.js Experiments',
    desc: 'Started learning frontend development with React, Vite, and lightweight WebGL shaders. Built small interactive tools and visual experiments.',
    tags: ['React', 'JavaScript', 'HTML/CSS', 'Three.js']
  },
  {
    year: '2025',
    role: 'Python Student',
    title: 'Python Foundations & Data Analysis',
    desc: 'Completed Python basics, NumPy, Pandas, and data visualization. Built mini-projects for data cleaning and exploratory analysis.',
    tags: ['Python', 'NumPy', 'Pandas', 'Matplotlib']
  }
]

export const SKILLS = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'Vite', level: 75 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind', level: 70 }
    ]
  },
  {
    group: '3D & Graphics',
    items: [
      { name: 'Three.js', level: 75 },
      { name: 'GLSL Shaders', level: 65 },
      { name: 'WebGL', level: 60 },
      { name: 'Figma', level: 70 }
    ]
  },
  {
    group: 'AI & Backend',
    items: [
      { name: 'Python', level: 70 },
      { name: 'Node.js', level: 60 },
      { name: 'Git & GitHub', level: 80 },
      { name: 'PyTorch', level: 50 }
    ]
  }
]

export const CASE_STUDIES = [
  {
    id: 'portfolio-3d',
    category: 'Web & 3D',
    title: 'Interactive 3D Portfolio',
    shortDesc: 'A creative developer portfolio with custom GLSL shaders, post-processing, and mobile-responsive design.',
    challenge: 'Create a visually striking portfolio that remains performant on mid-range mobile devices while showcasing 3D graphics skills.',
    solution: 'Used React + Three.js with a lite mode toggle, custom vertex/fragment shaders for the main sphere, and minimal post-processing to balance visuals and FPS.',
    result: 'Maintains 60 FPS target on most devices with an optional FX-reduced mode for slower hardware.',
    tags: ['React', 'Three.js', 'GLSL', 'Performance'],
    repoUrl: 'https://github.com/yashpnd4/my-portfolio',
    liveUrl: 'https://myportfolio.cc.cd'
  },
  {
    id: 'aiml-roadmap',
    category: 'AI / ML',
    title: 'Interactive AI/ML Study Tracker',
    shortDesc: 'A 6-stage, 28-topic mind map roadmap with drag-to-pan, zoom, and local progress tracking.',
    challenge: 'Make a complex learning roadmap navigable and interactive without overwhelming the user.',
    solution: 'Built a draggable canvas with stage-based branching, zoom controls, per-node detail panels, and localStorage persistence.',
    result: 'Users can track their AI/ML learning progress visually and persist it in their browser.',
    tags: ['Python', 'PyTorch', 'LLMs', 'LocalStorage'],
    repoUrl: 'https://github.com/yashpnd4',
    sectionLink: 'journey'
  },
  {
    id: 'shader-lab',
    category: 'Web & 3D',
    title: 'GLSL Noise & Fresnel Studies',
    shortDesc: 'Custom vertex displacement and iridescent fresnel fragment shaders tuned for smooth 60 FPS performance.',
    challenge: 'Write performant custom shaders that create interesting visual effects without heavy post-processing overhead.',
    solution: 'Implemented Simplex noise displacement in the vertex shader and iridescent color mixing in the fragment shader with fresnel term.',
    result: 'A collection of shader experiments that run smoothly even on integrated graphics.',
    tags: ['GLSL', 'WebGL', 'Shaders'],
    repoUrl: 'https://github.com/yashpnd4'
  }
]

export const BLOG_POSTS = [
  {
    id: 'why-stopped-tutorial-looping',
    date: 'Dec 2026',
    read: '4 min',
    title: 'Why I Stopped Tutorial Looping',
    excerpt: 'The moment I started shipping tiny broken projects instead of watching more videos, everything clicked. Here is what changed.',
    tags: ['mindset', 'learning', 'webdev'],
    url: '#'
  },
  {
    id: 'threejs-mobile-performance',
    date: 'Nov 2026',
    read: '6 min',
    title: 'Three.js Performance on Mobile',
    excerpt: 'How I kept this portfolio at 60 FPS on mid-range phones without heavy post-processing or expensive passes.',
    tags: ['threejs', 'performance', 'mobile'],
    url: '#'
  },
  {
    id: 'first-llm-finetune',
    date: 'Oct 2026',
    read: '8 min',
    title: 'My First LLM Fine-tune',
    excerpt: 'Running a 4-bit GGUF model on a consumer laptop with llama.cpp — what worked and what did not.',
    tags: ['llm', 'python', 'mlops'],
    url: '#'
  }
]
