// ============================================
// AI路线图 - 分页版本
// ============================================

// 全局变量
let currentPage = 0;
const totalPages = 8;
const pages = [];

// ============================================
// 页面内容定义
// ============================================

const pageContents = [
    // 第0页：阶段概览
    {
        title: "阶段概览",
        content: `
## 📋 阶段概览

| 阶段 | 时长 | 核心目标 | 关键技能 | 产出目标 |
|------|------|---------|---------|---------|
| 🟢 **初学** | 1个月 | 掌握LLM基础应用 | API调用、提示工程、开源模型 | Demo应用 |
| 🟡 **中级** | 2个月 | 构建生产级系统 | RAG、Agent、向量数据库 | 生产级应用 |
| 🔴 **高级** | 3个月 | 企业级系统落地 | LLMOps、微调、多模态 | 企业级平台 |

### 学习路径演进

\`\`\`
初学阶段（基础）
├── Python编程
├── LLM API调用
├── 提示工程
└── 简单应用构建

中级阶段（应用）
├── 向量数据库
├── RAG系统
├── Agent开发
└── 应用部署

高级阶段（工程）
├── 模型微调
├── LLMOps
├── 推理优化
├── 多模态应用
├── 模型评估
└── AI安全
\`\`\`

### 三个阶段的核心区别

**初学阶段 - 解决"如何用"**
- 目标：能够调用LLM API完成基本任务
- 技能：API调用、提示词优化、开源模型使用
- 产出：概念验证Demo

**中级阶段 - 解决"如何更智能"**
- 目标：让LLM结合外部知识，构建复杂应用
- 技能：RAG、Agent、向量数据库
- 产出：可用的生产级应用

**高级阶段 - 解决"如何更可靠"**
- 目标：构建可扩展、高性能、安全的企业级系统
- 技能：LLMOps、微调、推理优化
- 产出：企业级AI平台
        `
    },

    // 第1页：第一阶段 - 初学阶段
    {
        title: "第一阶段：初学阶段",
        content: `
## 📚 第一阶段：初学阶段（1个月）- 基础入门

### 核心目标
掌握LLM基础应用、API调用、提示工程，建立AI开发认知

### 必学技能与技术栈

#### 1. Python基础（巩固期）
- **数据结构**：列表、字典、集合、元组
- **面向对象**：类、继承、多态
- **异步编程**：async/await、并发
- **推荐工具**：Harvard CS50 Python、Real Python

#### 2. LLM API调用
- **主流API**：OpenAI API、Claude API、Google Gemini API
- **请求响应**：JSON格式、流式输出
- **参数调优**：temperature、top_p、max_tokens
- **推荐工具**：OpenAI SDK、Anthropic SDK、LangChain

#### 3. 提示工程（Prompt Engineering）
- **基础技巧**：明确指令、上下文管理、输出格式化
- **高级技巧**：Few-shot learning、Chain-of-Thought
- **调试工具**：PromptLayer、LangSmith
- **推荐资源**：Prompt Engineering Guide、OpenAI Cookbook

#### 4. 开源模型使用
- **主流模型**：Llama 3、Mistral、Qwen、Gemma
- **本地部署**：Ollama、LM Studio、llama.cpp
- **推荐工具**：HuggingFace Transformers、Ollama

#### 5. 操作链（Chains）
- **基础概念**：将多个LLM操作串联
- **常见模式**：Sequential、Router、MapReduce
- **推荐工具**：LangChain v0.3、LlamaIndex

#### 6. 多模态生成
- **文本生成**：代码生成、文案创作
- **图像生成**：Stable Diffusion、DALL-E
- **音频处理**：Whisper（语音转文字）、TTS
- **推荐工具**：Stable Diffusion、Whisper、Gradio

### 推荐学习资源

#### 在线课程
- **DeepLearning.ai - AI for Everyone**：AI基础入门
- **Fast.ai Practical Deep Learning**：实战导向
- **HuggingFace NLP Course**：Transformer基础

#### 官方文档
- **LangChain官方文档**：[docs.langchain.com](https://docs.langchain.com/)
- **OpenAI API文档**：[platform.openai.com/docs](https://platform.openai.com/docs)
- **HuggingFace文档**：[huggingface.co/docs](https://huggingface.co/docs)

### 实战项目建议

#### Week 1-2：GPT对话应用
\`\`\`python
# 项目目标
- 搭建简单的聊天界面
- 实现多轮对话记忆
- 添加流式输出
# 技术栈：OpenAI API + Streamlit
\`\`\`

#### Week 3：PDF文档总结工具
\`\`\`python
# 项目目标
- 上传PDF文档
- 提取文本内容
- 生成摘要和关键词
# 技术栈：PyPDF2 + OpenAI API + LangChain
\`\`\`
        `
    },

    // 第2页：第二阶段 - 中级阶段
    {
        title: "第二阶段：中级阶段",
        content: `
## 🎯 第二阶段：中级阶段（2个月）- 应用深化

### 核心目标
构建生产级RAG系统、AI Agent，掌握向量数据库和应用部署

### 必学技能与技术栈

#### 1. 向量数据库（Vector Databases）
- **核心概念**：Embedding、向量空间、相似度搜索
- **主流选择**：
  - **Pinecone**：托管服务，易用性强
  - **Chroma**：轻量级，本地部署友好
  - **Milvus**：开源，高性能
  - **Weaviate**：多模态支持
  - **Qdrant**：Rust实现，性能优异

#### 2. RAG系统（Retrieval-Augmented Generation）
- **基础RAG**：文档加载 → 分块 → 向量化 → 检索 → 生成
- **进阶RAG**：多文档检索、重排序、混合检索
- **推荐工具**：LangChain、LlamaIndex、DSPy

#### 3. Agent开发
- **基础Agent**：ReAct模式、工具调用
- **高级Agent**：自主规划、多Agent协作、记忆管理
- **Agent框架**：LangGraph、AutoGPT、CrewAI、Microsoft AutoGen

#### 4. 应用部署
- **托管平台**：HuggingFace Spaces、Streamlit Cloud、AWS SageMaker
- **监控与日志**：LangSmith、Weights & Biases

### 推荐学习资源

#### 完整指南
- **[Master LangChain in 2025](https://towardsai.net/p/machine-learning/master-langchain-in-2025-from-rag-to-tools-complete-guide)**
- **[Building a RAG System in 2025](https://blog.dataengineerthings.org/building-a-rag-system-in-2025-a-step-by-step-guide-44948608883a)**

#### 视频课程
- **[LangChain Mastery 2025](https://www.youtube.com/watch?v=Cyv-dgv80kE)**

### 实战项目建议

#### Month 1-1.5：企业知识库RAG系统
\`\`\`python
# 功能需求
- 文档上传（PDF、DOCX、TXT、Markdown）
- 智能分块（固定大小、语义分割）
- 向量化与存储（Chroma/Pinecone）
- 语义检索与重排序
- 引用溯源（返回来源文档）

# 技术栈
- LangChain/LlamaIndex
- Chroma/Pinecone
- Streamlit/Gradio
- LangSmith（监控）

# 评估指标
- 检索准确率 > 85%
- 响应时间 < 2秒
- 成本 < $0.01/查询
\`\`\`

#### Month 1.5-2：智能客服Agent
\`\`\`python
# 功能需求
- 工具集成（搜索、计算、API调用）
- 任务规划与分解
- 多Agent协作（客服+技术+售后）
- 记忆管理（用户偏好、历史记录）

# 技术栈
- LangGraph / CrewAI
- OpenAI Function Calling
- Redis（会话存储）

# 高级特性
- 情感分析、意图识别、知识图谱集成
\`\`\`
        `
    },

    // 第3页：第三阶段 - 高级阶段
    {
        title: "第三阶段：高级阶段",
        content: `
## 🏆 第三阶段：高级阶段（3个月）- 工程精通

### 核心目标
掌握LLMOps、模型微调、多模态应用，构建企业级AI系统

### 必学技能与技术栈

#### 1. 模型微调（Fine-tuning）
- **微调方法**：全量微调、PEFT（LoRA、QLoRA）
- **推荐工具**：Axolotl、Unsloth、TRL、PEFT
- **目标场景**：垂直领域（医疗、金融、法律、代码）

#### 2. LLMOps（LLM Operations）
- **模型版本管理**：MLflow、DVC、Weights & Biases
- **持续训练/部署**：CI/CD流水线、蓝绿部署
- **监控与可观测性**：模型性能监控、数据漂移检测
- **推荐工具**：Kubeflow、ZenML、AWS SageMaker

#### 3. 推理优化
- **量化**：FP16、INT8、INT4量化
- **推理加速**：vLLM、TensorRT-LLM、TGI
- **推荐工具**：DeepSpeed、HF Accelerate、bitsandbytes

#### 4. 多模态应用
- **图文理解**：GPT-4V、Claude 3.5 Vision、LLaVA
- **视频分析**：视频帧提取、时序理解
- **推荐工具**：CLIP、GPT-4V API、Unstructured

#### 5. AI安全
- **攻击防御**：Prompt Injection、Jailbreak、数据投毒
- **防御措施**：输入过滤、输出审查、红队测试
- **推荐工具**：Lakera Gandalf、Microsoft Guidance

### 推荐学习资源

#### LLMOps理论
- **[Understanding LLMOps](https://medium.com/@aditi.sikarwar25/understanding-llmops-the-new-standard-for-generative-ai-operations-2f47d500f471)**

#### 微调实战
- **[Fine-Tuning Llama 3 with LoRA](https://neptune.ai/blog/fine-tuning-llama-3-with-lora)**
- **[The Ultimate LLM Fine-Tuning Pipeline](https://www.comet.com/site/blog/mistral-llm-fine-tuning/)**

### 实战项目建议

#### Month 1：垂直领域模型微调
\`\`\`python
# 项目目标
- 选择垂直领域（医疗/金融/法律）
- 准备高质量数据集（1000+样本）
- 使用LoRA/QLoRA微调Llama 3或Mistral

# 技术栈
- Axolotl / Unsloth
- HuggingFace TRL
- PEFT / bitsandbytes

# 成功标准
- 准确率提升 > 15%
- 训练成本 < $100
- 推理延迟 < 500ms
\`\`\`

#### Month 2：端到端LLMOps系统
\`\`\`python
# 功能需求
- 数据管道（ETL）
- 模型训练流水线
- 自动化部署（CI/CD）
- 实时监控Dashboard

# 技术栈
- Kubeflow / ZenML
- MLflow（模型管理）
- Prometheus + Grafana（监控）
\`\`\`
        `
    },

    // 第4页：学习路径对比
    {
        title: "学习路径对比",
        content: `
## 📊 学习路径对比与演进

### 问题解决递进

| 阶段 | 解决的核心问题 | 技术深度 | 系统复杂度 | 产出目标 |
|------|--------------|---------|-----------|---------|
| **初学** | 如何使用LLM | API调用、Prompt优化 | Demo级 | 概念验证（POC） |
| **中级** | 如何让LLM更智能 | RAG、Agent、向量检索 | 生产级 | 可用产品 |
| **高级** | 如何让系统更可靠 | 工程化、优化、安全 | 企业级 | 可扩展平台 |

### 学习重点对比

#### 初学阶段（第1个月）
**时间分配**
- API学习：30%
- 提示工程：25%
- 开源模型：20%
- 实战项目：25%

**关键里程碑**
- ✅ 能独立调用LLM API
- ✅ 理解提示词工程原理
- ✅ 本地部署一个开源模型
- ✅ 完成2个实战项目

#### 中级阶段（第2-3个月）
**时间分配**
- RAG系统：40%
- Agent开发：30%
- 向量数据库：15%
- 部署与优化：15%

**关键里程碑**
- ✅ 独立构建RAG应用
- ✅ 开发具有工具调用能力的Agent
- ✅ 掌握至少一个向量数据库
- ✅ 部署应用到云平台

#### 高级阶段（第4-6个月）
**时间分配**
- 模型微调：25%
- LLMOps：30%
- 推理优化：20%
- 多模态与安全：25%

**关键里程碑**
- ✅ 完成一次模型微调
- ✅ 搭建LLMOps流水线
- ✅ 实现推理优化
- ✅ 构建企业级应用

### 技能树演进

\`\`\`
Month 1: 基础技能
├── Python编程 ⭐⭐⭐
├── API调用 ⭐⭐⭐
├── 提示工程 ⭐⭐⭐
└── 简单应用 ⭐⭐

Month 2-3: 应用技能
├── 向量数据库 ⭐⭐⭐⭐
├── RAG开发 ⭐⭐⭐⭐
├── Agent开发 ⭐⭐⭐
└── 应用部署 ⭐⭐⭐

Month 4-6: 工程技能
├── 模型微调 ⭐⭐⭐⭐
├── LLMOps ⭐⭐⭐⭐⭐
├── 推理优化 ⭐⭐⭐⭐
├── 多模态 ⭐⭐⭐
└── AI安全 ⭐⭐⭐
\`\`\`

### 学习建议

1. **循序渐进**：不要跳阶段，每个阶段都有其价值
2. **项目驱动**：理论+实践结合，做中学
3. **社区参与**：加入Discord、Reddit获取最新资讯
4. **建立作品集**：GitHub上展示完整项目
5. **持续学习**：AI技术更新快，保持学习习惯
        `
    },

    // 第5页：2025技术趋势
    {
        title: "2025技术趋势",
        content: `
## 🔥 2025年关键技术趋势

### 1. 开源模型爆发 🚀
- **Llama 3**（Meta）：性能逼近GPT-4，成本大幅降低
- **Mistral**：高效小模型，资源消耗少
- **Qwen**（阿里）：中文场景领先
- **Gemma**（Google）：轻量级，适合部署
- **趋势**：开源模型质量快速提升，成本下降10倍+

**影响**：
- 本地部署成为可能
- 企业可以私有化部署
- API成本大幅降低

### 2. Agent框架成熟 🤖
- **LangGraph**：状态图建模复杂Agent
- **CrewAI**：角色协作多Agent
- **Microsoft AutoGen**：多Agent对话
- **趋势**：从单Agent到多Agent协作系统

**应用场景**：
- 智能客服系统
- 自动化研究助理
- 软件开发团队
- 数据分析Agent

### 3. 推理成本下降 💰
- **量化技术**：INT4/INT8量化普及
- **蒸馏技术**：小模型达到大模型效果
- **推理加速**：vLLM、TGI高性能引擎
- **趋势**：本地部署成为可能，成本降低10倍+

**实际效果**：
- GPU需求降低
- 延迟减少50%+
- 吞吐量提升3-5倍

### 4. 多模态融合 🎨
- **GPT-4V**：视觉理解能力强大
- **Claude 3.5 Vision**：精细图像分析
- **LLaVA**：开源多模态模型
- **趋势**：图文音视频融合理解成为标配

**应用领域**：
- 文档智能处理
- 视频内容分析
- 医疗影像诊断
- 自动驾驶

### 5. LLMOps标准化 🔧
- **工具链成熟**：从实验到生产的完整工具
- **最佳实践**：457+生产案例总结
- **标准化流程**：Kubeflow、ZenML等平台
- **趋势**：LLMOps从概念走向落地

**核心能力**：
- 模型版本管理
- 持续训练/部署
- 性能监控
- A/B测试

### 6. AI安全重视 🛡️
- **对抗攻击**：Prompt Injection防御
- **隐私保护**：数据脱敏、联邦学习
- **合规要求**：AI法案、伦理规范
- **趋势**：安全成为生产必需品

**安全措施**：
- 输入过滤与净化
- 输出内容审查
- 红队测试
- 数据加密

### 2025年展望

**技术趋势**：
- 更强大的开源模型
- 更低的推理成本
- 更成熟的Agent框架
- 更完善的LLMOps工具链

**应用趋势**：
- 从Demo到生产级应用
- 从单一模态到多模态融合
- 从实验到规模化部署
- 从尝鲜到业务核心

**学习建议**：
1. 关注开源模型发展
2. 掌握Agent开发技能
3. 学习LLMOps最佳实践
4. 重视AI安全与合规
        `
    },

    // 第6页：快速启动建议
    {
        title: "快速启动建议",
        content: `
## 🚀 快速启动建议

### 如果你是完全新手

\`\`\`python
# Week 1-2：Python基础 + AI概念
- 学习Python基础（数据类型、函数、类）
- 了解机器学习基本概念
- 完成CS50 Python或类似课程

# Week 3-4：API入门
- 注册OpenAI/Anthropic账号
- 完成官方API教程
- 构建第一个聊天应用

# Month 2：框架学习
- 学习LangChain基础
- 完成官方RAG教程
- 构建文档问答系统

# Month 3-4：项目实战
- 构建1-2个完整项目
- 部署到HuggingFace Spaces
- 学习评估和优化

# Month 5-6：进阶学习
- 学习向量数据库
- 探索Agent开发
- 准备作品集
\`\`\`

### 如果你是有经验的开发者

\`\`\`python
# Month 1：快速入门
- 跳过基础，直接学习LangChain
- 掌握RAG核心概念
- 构建生产级RAG应用

# Month 2-3：深入应用
- 学习Agent开发
- 掌握向量数据库优化
- 实现复杂Agent系统

# Month 4-6：工程精通
- 学习模型微调（LoRA）
- 掌握LLMOps流程
- 构建端到端系统
\`\`\`

### 学习建议

#### 1. 项目驱动学习 📝
- 每学一个技术点，立即动手实践
- 不要只看教程，要动手写代码
- 遇到问题是正常的，善用搜索和社区

#### 2. 建立知识体系 📚
- 使用Notion/Obsidian记录学习笔记
- 画思维导图梳理知识点
- 写博客分享学习心得

#### 3. 参与社区 💬
- 加入Discord/Reddit社区
- 关注Twitter/X上的AI专家
- 参加线上/线下meetup

#### 4. 阅读论文 📄
- 关注arXiv，了解前沿技术
- 从经典论文开始
- 结合代码理解论文

#### 5. 构建作品集 🎨
- GitHub上展示完整项目
- 写技术博客
- 参加开源项目
- 准备精美的README

### 学习资源优先级

**必看（70%时间）**：
- 官方文档和教程
- 实战项目开发
- 优质在线课程

**选看（20%时间）**：
- 技术博客和文章
- YouTube视频教程
- 开源项目代码

**参考（10%时间）**：
- 学术论文
- 技术书籍
- 研究报告

### 时间管理建议

**每日学习**：
- 2小时：核心学习时间
- 30分钟：复习整理
- 30分钟：社区交流

**周末安排**：
- 周六：完整项目开发
- 周日：复习总结 + 下周规划

**里程碑**：
- 每个月完成一个大项目
- 每周达成一个小目标
- 每天都有可量化的进展
        `
    },

    // 第7页：推荐资源
    {
        title: "推荐资源",
        content: `
## 📖 推荐资源索引

### 综合路线图
- **[6-Month AI Engineer Roadmap - OpenCV](https://opencv.org/blog/ai-engineer-roadmap/)**
- **[Beginner Roadmap for AI Engineer](https://medium.com/@sivasankar99122/beginner-roadmap-for-ai-engineer-comprehensive-learning-path-8ca4794e2915)**
- **[Machine Learning Roadmap - roadmap.sh](https://roadmap.sh/machine-learning)**

### 在线课程平台

#### 入门级
- **[DeepLearning.ai](https://www.deeplearning.ai/)** - Andrew Ng的AI课程
- **[AI for Everyone](https://www.deeplearning.ai/ai-for-everyone/)** - 零基础入门
- **[Fast.ai](https://www.fast.ai/)** - 实战导向

#### 进阶级
- **[HuggingFace NLP Course](https://huggingface.co/learn/nlp-course/)** - NLP必修
- **[LangChain Course](https://docs.langchain.com/)** - 框架深入
- **[Full Stack Deep Learning](https://fullstackdeeplearning.com/)** - 端到端

### 官方文档
- **[OpenAI Documentation](https://platform.openai.com/docs)**
- **[Anthropic Claude Docs](https://docs.anthropic.com/)**
- **[LangChain Documentation](https://docs.langchain.com/)**
- **[LlamaIndex Documentation](https://docs.llamaindex.ai/)**

### 社区与资讯

#### 论坛
- **[Reddit - r/MachineLearning](https://www.reddit.com/r/MachineLearning/)**
- **[HuggingFace Forums](https://discuss.huggingface.co/)**
- **[Discord - LangChain](https://discord.gg/langchain)**

#### 博客
- **[OpenAI Research](https://openai.com/research)**
- **[Google AI Blog](https://ai.googleblog.com/)**
- **[The Gradient](https://thegradient.pub/)**

#### GitHub
- **[Awesome LLM](https://github.com/josephmisiti/awesome-machine-learning)**
- **[Awesome AI Engineering](https://github.com/e2b-dev/awesome-ai-engineering)**

### 实用工具

#### 开发工具
- **[Google Colab](https://colab.research.google.com/)** - 免费GPU
- **[HuggingFace Spaces](https://huggingface.co/spaces)** - 快速部署
- **[Replicate](https://replicate.com/)** - 模型托管

#### API平台
- **[OpenAI API](https://platform.openai.com/)**
- **[Anthropic API](https://www.anthropic.com/)**
- **[Together AI](https://www.together.ai/)**

### 认证与证书

#### 入门级
- **AI Engineer Azure Associate**
- **TensorFlow Developer Certificate**

#### 进阶级
- **ML Engineer Professional Certificate**
- **AWS Machine Learning Specialty**

### 数据集平台

#### 综合平台
- **[HuggingFace Datasets](https://huggingface.co/datasets)**
- **[Kaggle Datasets](https://www.kaggle.com/datasets)**

#### 特定领域
- **[Common Crawl](https://commoncrawl.org/)** - 网页数据
- **[The Pile](https://pile.eleuther.ai/)** - 大规模文本

### 论文追踪

#### 平台
- **[Papers with Code](https://paperswithcode.com/)**
- **[arXiv.org](https://arxiv.org/)**
- **[HuggingFace Papers](https://huggingface.co/papers)**

### 时事跟进

#### 资讯网站
- **[Machine Learning Mastery](https://machinelearningmastery.com/)**
- **[The Batch - DeepLearning.ai](https://www.deeplearning.ai/the-batch/)**
- **[AI News](https://artificialintelligence-news.com/)**

#### Twitter/X关注
- @OpenAI
- @AndrewYNg
- @hardmaru
- @goodfellow_ian

---

## 💡 最后的建议

1. **不要资源过载**：精选2-3个核心资源深入学习
2. **注重实践**：理论+项目，动手大于动眼
3. **保持耐心**：AI学习需要时间，不要急于求成
4. **持续更新**：技术更新快，保持学习习惯
5. **享受过程**：AI开发很有趣，享受创造的乐趣

---

**开始你的AI工程师之旅吧！🚀**

*最后更新：2025年1月*
        `
    }
];

// ============================================
// 初始化
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 AI路线图 - 分页版本加载中...');
    initTheme();
    initMobileMenu();
    initPages();
    initNavigation();
    initKeyboardShortcuts();
    loadProgress();
    initPageDots();

    // 显示第一页
    goToPage(0);

    console.log('✅ 页面初始化完成');
    console.log(`📖 当前第 ${currentPage + 1} 页，共 ${totalPages} 页`);
});

// ============================================
// 主题切换
// ============================================

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.remove('dark-mode', 'light-mode');
    document.body.classList.add(savedTheme + '-mode');

    themeToggle.addEventListener('click', function() {
        if (document.body.classList.contains('dark-mode')) {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ============================================
// 页面初始化
// ============================================

function initPages() {
    const container = document.getElementById('pageContainer');

    pageContents.forEach((page, index) => {
        const pageItem = document.createElement('div');
        pageItem.className = 'page-item';
        pageItem.id = `page-${index}`;

        const pageContent = document.createElement('div');
        pageContent.className = 'page-content';

        const markdownContent = document.createElement('div');
        markdownContent.className = 'markdown-content';
        markdownContent.innerHTML = marked.parse(page.content);

        pageContent.appendChild(markdownContent);
        pageItem.appendChild(pageContent);
        container.appendChild(pageItem);
    });

    // 默认第一页已经通过CSS隐藏，不需要额外操作
}

// ============================================
// 页面导航
// ============================================

function initNavigation() {
    // 导航链接点击事件
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageNum = parseInt(this.getAttribute('data-page'));
            goToPage(pageNum);
        });
    });

    // 上一页/下一页按钮
    updateButtonStates();
}

function goToPage(pageNum) {
    if (pageNum < 0 || pageNum >= totalPages) return;

    // 隐藏当前页
    document.querySelectorAll('.page-item').forEach(page => {
        page.classList.remove('active');
    });

    // 显示目标页
    const targetPage = document.getElementById(`page-${pageNum}`);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageNum;

        // 更新导航状态
        updateNavState();
        updateButtonStates();
        updatePageDots();
        updatePageIndicator();

        // 滚动到顶部
        document.querySelector('.main-content').scrollTop = 0;

        console.log(`📄 切换到第 ${pageNum + 1} 页`);
    }
}

function nextPage() {
    if (currentPage < totalPages - 1) {
        goToPage(currentPage + 1);
    }
}

function previousPage() {
    if (currentPage > 0) {
        goToPage(currentPage - 1);
    }
}

// ============================================
// UI更新
// ============================================

function updateNavState() {
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (parseInt(link.getAttribute('data-page')) === currentPage) {
            link.classList.add('active');
        }
    });
}

function updateButtonStates() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;
}

function updatePageIndicator() {
    document.getElementById('currentPage').textContent = currentPage + 1;
    document.getElementById('totalPages').textContent = totalPages;
}

function initPageDots() {
    const dotsContainer = document.getElementById('pageDots');
    dotsContainer.innerHTML = '';

    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.className = 'page-dot';
        dot.onclick = () => goToPage(i);
        dotsContainer.appendChild(dot);
    }

    updatePageDots();
}

function updatePageDots() {
    const dots = document.querySelectorAll('.page-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentPage) {
            dot.classList.add('active');
        }
    });
}

// ============================================
// 键盘快捷键
// ============================================

function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // 左箭头：上一页
        if (e.key === 'ArrowLeft' && !e.shiftKey && !e.ctrlKey) {
            e.preventDefault();
            previousPage();
        }
        // 右箭头：下一页
        else if (e.key === 'ArrowRight' && !e.shiftKey && !e.ctrlKey) {
            e.preventDefault();
            nextPage();
        }
    });

    console.log('⌨️ 键盘快捷键已启用：← 上一页 | → 下一页');
}

// ============================================
// 移动端菜单
// ============================================

function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const sidebar = document.getElementById('sidebar');

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            sidebar.classList.toggle('active');
        });

        // 点击内容区域关闭菜单
        document.querySelector('.main-content').addEventListener('click', function() {
            if (window.innerWidth <= 1024) {
                mobileToggle.classList.remove('active');
                sidebar.classList.remove('active');
            }
        });
    }
}

// ============================================
// 学习进度
// ============================================

function loadProgress() {
    const progress = JSON.parse(localStorage.getItem('learningProgress') || '{}');
    ['beginner', 'intermediate', 'advanced'].forEach(stage => {
        const value = progress[stage] || 0;
        const progressBar = document.getElementById(`progress-${stage}`);
        if (progressBar) {
            progressBar.style.width = value + '%';
        }
    });
}

function updateProgress(stage) {
    const newProgress = prompt(`输入${stage}阶段的进度百分比 (0-100):`);
    if (newProgress !== null && !isNaN(newProgress)) {
        const value = Math.max(0, Math.min(100, parseInt(newProgress)));
        const progress = JSON.parse(localStorage.getItem('learningProgress') || '{}');
        progress[stage] = value;
        localStorage.setItem('learningProgress', JSON.stringify(progress));

        const progressBar = document.getElementById(`progress-${stage}`);
        if (progressBar) {
            progressBar.style.width = value + '%';
        }

        console.log(`📊 ${stage} 进度已更新为 ${value}%`);
    }
}

// ============================================
// 代码高亮
// ============================================

// 配置marked
marked.setOptions({
    breaks: true,
    gfm: true,
    highlight: function(code, lang) {
        if (lang && hljs.getLanguage(lang)) {
            return hljs.highlight(code, { language: lang }).value;
        }
        return hljs.highlightAuto(code).value;
    }
});

// ============================================
// 页面加载完成
// ============================================

window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '1';
    }, 100);

    console.log('');
    console.log('🚀 ========================================');
    console.log('🚀 AI路线图 - 分页版本已加载');
    console.log('🚀 ========================================');
    console.log(`📄 总页数: ${totalPages}`);
    console.log(`📊 当前主题: ${localStorage.getItem('theme') || 'dark'}`);
    console.log('⌨️ 快捷键: ← 上一页 | → 下一页');
    console.log('💡 提示: 点击进度条可以更新学习进度');
    console.log('');
});

// 将函数暴露到全局作用域
window.goToPage = goToPage;
window.nextPage = nextPage;
window.previousPage = previousPage;
window.updateProgress = updateProgress;
