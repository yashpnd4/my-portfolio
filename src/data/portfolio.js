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
