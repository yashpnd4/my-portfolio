import React, { useState, useRef, useEffect } from 'react'

/* Full AI/ML roadmap: Python foundations -> managing LLMs */
const ROADMAP = [
  {
    id: 'foundations',
    stage: 'STAGE 01',
    title: 'Python Foundations',
    color: '#6366f1',
    nodes: [
      { id: 'python', label: 'Python Basics', detail: 'Variables, loops, functions, OOP — the language everything else runs on.', res: 'Python.org tutorial / CS50P' },
      { id: 'math', label: 'Math for ML', detail: 'Linear algebra, calculus, probability & statistics — the grammar of ML.', res: '3Blue1Brown, Khan Academy' },
      { id: 'numpy', label: 'NumPy & Pandas', detail: 'Arrays, DataFrames, cleaning and slicing real datasets.', res: 'Kaggle Learn courses' },
      { id: 'viz', label: 'Data Visualization', detail: 'Matplotlib & Seaborn — see the data before modeling it.', res: 'Kaggle, DataCamp' },
      { id: 'jupyter', label: 'Jupyter Notebooks', detail: 'The lab notebook of AI: code, notes and output in one place.', res: 'Google Colab (free GPU)' }
    ]
  },
  {
    id: 'coreml',
    stage: 'STAGE 02',
    title: 'Core Machine Learning',
    color: '#8b5cf6',
    nodes: [
      { id: 'sklearn', label: 'Scikit-learn', detail: 'Regression, classification, clustering — classic ML in a few lines.', res: 'scikit-learn.org docs' },
      { id: 'features', label: 'Feature Engineering', detail: 'Encoding, scaling, pipelines — good input beats clever models.', res: 'Kaggle Learn: Feature Engg.' },
      { id: 'eval', label: 'Model Evaluation', detail: 'Train/test split, cross-validation, precision vs recall, ROC.', res: 'Google ML Crash Course' },
      { id: 'projects1', label: 'ML Projects', detail: 'Titanic, house prices — small end-to-end builds.', res: 'Kaggle competitions' }
    ]
  },
  {
    id: 'deep',
    stage: 'STAGE 03',
    title: 'Deep Learning',
    color: '#a855f7',
    nodes: [
      { id: 'nn', label: 'Neural Networks', detail: 'Perceptrons to deep nets, activations, backpropagation.', res: '3Blue1Brown NN series' },
      { id: 'tf', label: 'TensorFlow / PyTorch', detail: 'The two big frameworks — pick one, build with it.', res: 'fast.ai, PyTorch tutorials' },
      { id: 'cnn', label: 'CNNs', detail: 'Convolutional networks — how machines see images.', res: 'CS231n Stanford notes' },
      { id: 'rnn', label: 'RNNs & Sequences', detail: 'Recurrent nets, LSTMs — the roots of language models.', res: 'Colah\u2019s blog' },
      { id: 'dlproj', label: 'DL Projects', detail: 'Image classifier, digit recognizer — GPU practice on Colab.', res: 'Google Colab, Kaggle' }
    ]
  },
  {
    id: 'llm',
    stage: 'STAGE 04',
    title: 'LLMs & Transformers',
    color: '#ec4899',
    nodes: [
      { id: 'nlp', label: 'NLP Basics', detail: 'Tokenization, embeddings — words become numbers.', res: 'HuggingFace NLP course' },
      { id: 'transformer', label: 'Transformer Architecture', detail: 'Attention is all you need — the engine inside GPT-style models.', res: 'Illustrated Transformer' },
      { id: 'huggingface', label: 'HuggingFace', detail: 'Models, datasets, pipelines — the app-store of open LLMs.', res: 'huggingface.co/learn' },
      { id: 'finetune', label: 'Fine-tuning & LoRA', detail: 'Teach a base model new tricks cheaply.', res: 'HF PEFT docs' },
      { id: 'rag', label: 'RAG', detail: 'Retrieval-Augmented Generation — LLMs grounded in your own data.', res: 'LangChain + LlamaIndex docs' }
    ]
  },
  {
    id: 'genai',
    stage: 'STAGE 05',
    title: 'Generative AI',
    color: '#f43f5e',
    nodes: [
      { id: 'prompt', label: 'Prompt Engineering', detail: 'System prompts, few-shot, CoT — getting quality out of models.', res: 'promptingguide.ai' },
      { id: 'agents', label: 'AI Agents', detail: 'Tools + memory + planning: LLMs that act, not just chat.', res: 'LangChain, CrewAI' },
      { id: 'vector', label: 'Vector Databases', detail: 'Embeddings at scale — Pinecone, Chroma, FAISS.', res: 'Chroma docs' },
      { id: 'multimodal', label: 'Multimodal AI', detail: 'Text + image + audio models — DALL·E, Whisper, CLIP.', res: 'OpenAI cookbook' }
    ]
  },
  {
    id: 'mlops',
    stage: 'STAGE 06',
    title: 'Managing & Deploying LLMs',
    color: '#f59e0b',
    nodes: [
      { id: 'api', label: 'LLM APIs & Serving', detail: 'OpenAI/Anthropic APIs, Ollama, vLLM — run models local or cloud.', res: 'Ollama, vLLM GitHub' },
      { id: 'deploy', label: 'MLOps Basics', detail: 'Docker, FastAPI, CI/CD — ship models behind endpoints.', res: 'Made With ML' },
      { id: 'quant', label: 'Quantization', detail: 'Shrink LLMs to run on small machines — GGUF, 4-bit.', res: 'llama.cpp docs' },
      { id: 'monitor', label: 'Evaluation & Safety', detail: 'Benchmarks, hallucination checks, guardrails, cost control.', res: 'Ragas, LangSmith' },
      { id: 'capstone', label: 'Capstone Project', detail: 'Your own RAG app or agent, deployed end-to-end.', res: 'This portfolio, one day' }
    ]
  }
]

export default function Testimonials() {
  const [selected, setSelected] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const canvasRef = useRef(null)
  const drag = useRef(null)

  /* native non-passive wheel so zoom doesn't fight the section scroll */
  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      setZoom(z => Math.min(1.6, Math.max(0.5, z - e.deltaY * 0.0012)))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  /* drag-to-pan the map (mouse + touch via pointer events) */
  const onPointerDown = (e) => {
    if (e.target.closest('.mm-node, .mm-detail, .mm-controls')) return
    drag.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y }
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    setPan({
      x: drag.current.px + (e.clientX - drag.current.sx),
      y: drag.current.py + (e.clientY - drag.current.sy)
    })
  }
  const onPointerUp = () => { drag.current = null }

  const reset = () => { setZoom(1); setPan({ x: 0, y: 0 }) }

  return (
    <>
      <h2 className="section-title">My AI/ML Journey</h2>
      <p className="section-lead">
        The full path — from Python basics to running and managing LLMs.
        Click a node to learn what it is · drag to pan · scroll to zoom.
      </p>

      <div
        className="mm-canvas"
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div className="mm-world" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>
          {ROADMAP.map((stage) => (
            <div key={stage.id} className="mm-branch" style={{ '--stage-color': stage.color }}>
              <div className="mm-stage">
                <div className="mm-stage__badge">{stage.stage}</div>
                <div className="mm-stage__title">{stage.title}</div>
                <div className="mm-stage__count">{stage.nodes.length} topics</div>
              </div>
              <div className="mm-nodes">
                {stage.nodes.map(n => (
                  <button
                    key={n.id}
                    className={`mm-node ${selected?.id === n.id ? 'mm-node--active' : ''}`}
                    onClick={() => setSelected(selected?.id === n.id ? null : n)}
                  >
                    <span className="mm-node__dot" />
                    <span className="mm-node__label">{n.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="mm-detail">
            <button className="mm-detail__close" onClick={() => setSelected(null)}>×</button>
            <div className="mm-detail__label">{selected.label}</div>
            <p className="mm-detail__text">{selected.detail}</p>
            <div className="mm-detail__res">
              <span>Start here</span> {selected.res}
            </div>
          </div>
        )}

        <div className="mm-controls">
          <button onClick={() => setZoom(z => Math.min(1.6, z + 0.1))} aria-label="Zoom in">+</button>
          <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} aria-label="Zoom out">−</button>
          <button onClick={reset}>Reset</button>
        </div>
      </div>
    </>
  )
}
