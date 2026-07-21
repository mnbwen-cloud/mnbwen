# Unlimited-OCR 深度分析报告

> 调研对象：[baidu/Unlimited-OCR](https://github.com/baidu/Unlimited-OCR) ｜ 论文：[arXiv:2606.23050](https://arxiv.org/abs/2606.23050)
> 报告日期：2026-07-22 ｜ 仓库数据截至：2026-07-21

---

## 一、项目一句话定位

**Unlimited-OCR 是百度于 2026 年 6 月开源的端到端长文档解析模型**，核心是用一种新的注意力机制（R-SWA）把 OCR 解码时的显存占用从「随输出变长而爆炸」压成「常数级」，从而能在一次前向传播里把**几十页 PDF 一次性解析成结构化 Markdown**，而不必像传统方案那样逐页切片、再拼接。

一句话：**它把 OCR 从"逐页识别"推进到"一次性长文档连续解析"**。

---

## 二、项目基本面（GitHub 实测）

| 指标 | 数据 |
|---|---|
| 仓库 | `baidu/Unlimited-OCR` |
| 创建时间 | 2026-06-18（6/22 正式发布，6/25 开源权重） |
| Stars | **16,250** |
| Forks | 1,501 |
| 开放 Issue | 58 |
| 主语言 | Python |
| 许可证 | 开源（百度_release，模型权重 HuggingFace/ModelScope 公开） |
| 代码规模 | 仓库约 91 MB（含 PDF 论文 + 本地 SGLang wheel） |
| 生态支持 | Transformers、vLLM、SGLang、ms-swift、百度云、ModelScope、HF Spaces |

**热度解读**：上线仅一个月即破 1.6 万 Star，且已有社区贡献者（Streamlit 可视化 Demo、WSL 部署方案等 Issue #70），说明技术方向切中了"长文档解析"这一真实痛点，社区自驱形成了 Demo / 部署 / 对比评测的二次传播链条。

---

## 三、它到底是什么 / 解决什么问题

### 3.1 问题的根源：LLM 做 OCR 的"长输出诅咒"

端到端 OCR（以 DeepSeek-OCR 为代表）用 LLM 当解码器，借语言先验提升识别效果。但代价是：**输出越长，KV cache 越大，显存与延迟随序列长度二次膨胀**，最终 OOM 崩溃。所以现有模型最多一次解析 1~2 页，长文档只能"逐页 for-loop + 外部调度拼接"——这会带来跨页表格断裂、阅读顺序错乱、上下文丢失等问题。

### 3.2 Unlimited-OCR 的解法：Reference Sliding Window Attention (R-SWA)

借鉴人类抄写时的认知模式（始终看着原文，但只记住最近写过的一小段），R-SWA 把解码器注意力拆成两部分：

- **视觉参考区（Full Vision Reference）**：对所有视觉 token 保持完整注意力，不丢视觉细节；
- **文本滑动窗（Sliding Window Text Attention）**：只对最近 128 个输出 token 做注意力，旧文本不入 KV cache；
- **结果**：KV cache 全程恒定 → **O(1) 常数显存**，单 token 生成延迟不随文档变长而退化。

![KV 缓存显存随输出长度变化](https://mdn.alipayobjects.com/one_clip/afts/img/xZzYTYFA7c4AAAAASfAAAAgAoEACAQFr/original)

> 上图：传统注意力显存随页数二次增长（50 页约 51GB，必然 OOM）；R-SWA 全程恒定约 1.2GB，可一口气解析 50+ 页。

### 3.3 架构与参数

| 组件 | 说明 |
|---|---|
| 基线 | DeepSeek-OCR（继承其 DeepEncoder + MoE 解码器） |
| 总参数 | **3B**（BF16） |
| 激活参数 | **约 570M**（MoE 路由，推理时只激活少量专家，吞吐高、功耗低） |
| 视觉编码 | DeepEncoder：1024×1024 图像 → **256 个视觉 token**（16× 压缩） |
| 解码注意力 | 全部替换为 R-SWA |
| 上下文长度 | 32K（标准最大长度下可转录数十页） |
| 训练数据 | 在 DeepSeek-OCR 基础上继续训练 **2M PDF 文档专用数据** |

**关键澄清**："Unlimited"≠真无限上下文，仍受 32K prefill 长度约束；它的"无限"指的是**解码过程中 KV cache 不增长**，因此长输出不会爆显存、不会越跑越慢。R-SWA 本身是通用解析注意力机制，论文指出同样适用于 ASR、翻译等 reference-based 长序列任务。

---

## 四、它能做什么（核心能力）

1. **单图解析（两种模式）**
   - `gundam`：base_size=1024, image_size=640, crop_mode=True（裁切模式，单页高精度）
   - `base`：base_size=1024, image_size=1024（整页，多页用此模式）
2. **多页连续解析**：多张页面图一次性输入，跨页保持表格/阅读顺序连续（`infer_multi`）
3. **PDF 直接解析**：PyMuPDF 把 PDF 按 300 DPI 转图，再做多页解析
4. **输出**：结构化 Markdown（含表格、公式 LaTeX、标题层级、阅读顺序），支持流式输出
5. **批量并发推理**：`infer.py` 自动起 SGLang 服务 + 线程池并发处理整个图片目录或 PDF
6. **多后端部署**：Transformers（本地）/ vLLM（生产，提供官方 Docker 镜像）/ SGLang（高并发，OpenAI 兼容 API）/ ms-swift（微调训练）

### 性能实测（论文 + 第三方）

- **OmniDocBench v1.6 综合 93.92%**，端到端 SOTA；
- 长文档场景速度较 DeepSeek-OCR **提升约 35%**；
- 单次前向可解析 **40~50+ 页 PDF**；
- 单张消费级 GPU 即可运行（3B 总参 / 570M 激活）。

---

## 五、竞品对比

### 5.1 精度对比（OmniDocBench，越高越好）

![OmniDocBench 基准对比](https://mdn.alipayobjects.com/one_clip/afts/img/IPoaS6xl0rUAAAAAR9AAAAgAoEACAQFr/original)

> 开放权重阵营（GLM-OCR 94.62、PaddleOCR-VL 94.50、Unlimited-OCR 93.92）整体已**超越闭源前沿 API**（GPT-5 ≈85.80、Gemini 3 Pro ≈84.20）。Unlimited-OCR 在精度第一梯队，且是其中**唯一主打长文档一次性解析**的模型。

### 5.2 成本对比（每千页 USD）

![文档解析 API 每千页成本对比](https://mdn.alipayobjects.com/one_clip/afts/img/tgiDRr62zzIAAAAAR9AAAAgAoEACAQFr/original)

> 自托管 Unlimited-OCR 每千页成本约 **$0.5**（仅 GPU 折旧+电费），而 Google Document AI 高达 **$47/千页**、Mindee **$50/千页**。**成本差近 100 倍**，这是商业化最大的利润空间来源。

### 5.3 差异化定位

| 维度 | 传统逐页 OCR | 通用 VLM (GPT-5/Gemini) | DeepSeek-OCR | **Unlimited-OCR** |
|---|---|---|---|---|
| 单次最大页数 | 1-2 页 | 受上下文限制 | 1-2 页 | **50+ 页** |
| 显存复杂度 | O(N²) | O(N²) | O(N²) | **O(1) 常数** |
| 跨页结构连续性 | 差（需拼接） | 一般 | 差 | **零拼接误差** |
| 单 token 延迟 | 随长度上升 | 随长度上升 | 随长度上升 | **全程恒定** |
| 自托管成本 | 低 | 不可自托管 | 低 | **极低** |
| 公式/表格还原 | 依赖后处理 | 较好 | 好 | **好** |

**核心壁垒**：长文档一次性解析 + 常数显存，这是目前其他开源模型都不具备的。R-SWA 机制还可迁移到 ASR/翻译，技术复用面广。

---

## 六、市场机会

![全球 IDP 市场规模预测](https://mdn.alipayobjects.com/one_clip/afts/img/18N0RpK57aMAAAAASAAAAAgAoEACAQFr/original)

- **全球智能文档处理（IDP）市场**：2025 年 $28.6 亿 → 2035 年 $134.8 亿，CAGR **16.45%**；
- **全球智能 OCR 市场**约 $44 亿，CAGR 33.1%（至 2030）；
- **中国 OCR 市场**：2026 年约 **82.3 亿元**，CAGR 22.4%；
- **亚太**增速最快（CAGR 18.25%），中国数字政务 + 银保监合规强制渗透是主要驱动；
- 保险业预计 2028 年在直通理赔处理技术上投入超 $42 亿，直接拉动文档抽取需求。

**结构性机会**：市场正从"通用能力竞争"转向"场景纵深 + 生态协同"。头部云厂商（百度/腾讯/阿里/华为）合计份额 48.6% 主打大客户订阅；垂直专业厂商（合合信息、达观等）占 33.1% 靠行业 Know-how；**新兴开源集成商份额 18.3%**——这正是 Unlimited-OCR 这类开源模型可切入的生态位：用极低自托管成本 + 长文档差异化能力，做中小客户的 SaaS / 行业垂直方案。

---

## 七、可落地的赚钱项目方向（重点）

基于 Unlimited-OCR 的差异化能力（长文档一次性解析 + 极低自托管成本 + 高精度），梳理 10 个可商业化方向：

![赚钱项目机会矩阵](https://mdn.alipayobjects.com/one_clip/afts/img/-jO4RqvORz0AAAAARzAAAAgAoEACAQFr/original)

> 横轴=落地难度，纵轴=收入潜力。右上角（高收入/适中难度）为优先方向。

| # | 项目方向 | 商业模式 | 差异化卖点 | 落地难度 | 收入潜力 | 启动建议 |
|---|---|---|---|---|---|---|
| 1 | **PDF→Markdown SaaS API** | 按页计费 API（$0.5-2/千页，仍比 Google 便宜 20-90 倍） | 长文档不切片、跨页表格不丢 | ★★★★ | ★★★★★ | SGLang 部署 + 简单计费网关，1-2 人可上线 |
| 2 | **企业知识库 / RAG 文档预处理服务** | 项目制 + 年订阅 | 一次性把整份标书/年报转干净 Markdown 直接入向量库 | ★★★★ | ★★★★★ | 对接 Dify/FastGPT/RAGFlow 生态，卖"预处理插件" |
| 3 | **金融研报 / 财报自动化解析** | 按份计费 + 数据订阅 | 跨页图表/表格结构化，准确率 95%+ | ★★★★★ | ★★★★★ | 需金融 Know-how，先做券商/基金 POC |
| 4 | **多语言文档翻译+OCR 一体化** | 按页计费 | OCR + 翻译流水线（R-SWA 也可用于翻译） | ★★★★★ | ★★★★ | 对接外贸/跨境电商，做多语种合同 |
| 5 | **票据/发票/合同批量结构化抽取** | 按票计费 | 批量并发 + 字段抽取后处理 | ★★★★★ | ★★★★★ | 需做字段校验层，瞄准财务共享中心 |
| 6 | **手写笔记/试卷批改教育产品** | SaaS 订阅 + 按校采购 | 手写公式/几何识别 | ★★★★ | ★★★★ | 对接 K12/在线教育，先做免费试用引流 |
| 7 | **开源增值服务（托管/微调/技术支持）** | 订阅 + 项目制 | 提供 Unlimited-OCR 托管 API + 行业微调 | ★★★★ | ★★★★ | 类似 vLLM/Modal 模式，靠工程化变现 |
| 8 | **学术论文/教材数字化平台** | 按页计费 + 版权分成 | 公式 LaTeX、参考文献结构化 | ★★★ | ★★★★ | 瞄准出版社/图书馆/科研机构 |
| 9 | **扫描件/古籍/档案数字化外包** | 项目制（按页/按卷） | 长卷宗一次性解析 | ★★★★ | ★★★ | 对接政务/档案馆外包 |
| 10 | **Chrome 插件/桌面端"文档转 Markdown"工具** | 免费引流 + 付费高级版 | 一键网页/PDF 转 MD，C 端获客 | ★★ | ★★★ | 个人开发者可快速验证，做流量入口 |

### 优先推荐组合（建议从这两条切入）

**🥇 首选：PDF→Markdown SaaS API + RAG 预处理（项目 1+2）**
- 理由：技术门槛最低（模型现成、SGLang 部署脚本仓库已提供）、市场需求最广（RAG 爆发期所有向量库都需要干净文档）、利润空间最大（自托管成本 $0.5/千页，售价 $2-5/千页，毛利 80%+）；
- 落地路径：租 1 张 A100/A800 → 跑官方 SGLang 镜像 → 包一层 OpenAI 兼容 API + 计费 → 对接 Dify/RAGFlow 应用市场获客；
- 风险点：模型迭代快，需持续跟版；大客户要私有化部署能力。

**🥈 次选：垂直行业票据/合同结构化抽取（项目 5）**
- 理由：单价高、客户付费意愿强（财务/合规刚需）、可叠加行业 Know-how 形成壁垒；
- 落地路径：在 OCR 之上加「字段抽取 + 校验 + 对账」后处理层，先做发票/合同两类高频单据，瞄准财务共享中心与律所；
- 风险点：强监管场景需人工复核流程，不能纯靠模型。

---

## 八、风险与注意事项

1. **模型仍在快速迭代**：仓库 6 月才上线，58 个开放 Issue，API/权重可能变动；商用需锁版本。
2. **"Unlimited"是营销命名**：仍受 32K 上下文约束，超长文档仍需分批；128K 版本论文提到是未来工作，尚未发布。
3. **强监管场景慎用**：票据/合同字段抽取建议 pipeline + 模型校验混合方案，纯端到端有合规风险。
4. **竞品围剿**：GLM-OCR、PaddleOCR-VL（同为百度系）、Mistral OCR4 精度相当甚至更高，且大厂云 OCR 在持续降价；差异化必须咬死"长文档一次性解析 + 极低自托管成本"这两点。
5. **硬件依赖**：3B 模型虽小，但长文档 prefill 仍需足够显存；商用需稳定 GPU 供给（A100/A800 或 H 系列）。
6. **许可证合规**：商用前务必确认仓库 LICENSE 条款（仓库内 LICENSE 文件需逐字核对，百度部分模型有商用限制条款）。

---

## 九、结论

Unlimited-OCR 不是"又一个 OCR 模型"，而是把 OCR 的问题定义从"单页能不能认"推进到"长文档能不能连续、稳定、高效解析"。其 **R-SWA 常数显存 + DeepEncoder 高压缩 + MoE 低激活**的组合，在精度第一梯队的同时，给出了目前开源模型里**唯一的长文档一次性解析能力**，且自托管成本仅为商业云 OCR 的 1/100。

**赚钱逻辑很简单**：用开源模型的极低边际成本，去抢占商业 OCR API 的高溢价市场——**中间的 100 倍价差就是利润**。最稳的切入点是「PDF→Markdown SaaS API + RAG 预处理」，技术门槛低、需求在爆发、毛利可观；有行业资源再叠加垂直票据/合同抽取，做高客单价。

---

### 附：关键链接
- 代码：https://github.com/baidu/Unlimited-OCR
- 模型：https://huggingface.co/baidu/Unlimited-OCR ｜ https://modelscope.cn/models/PaddlePaddle/Unlimited-OCR
- 论文：https://arxiv.org/abs/2606.23050
- 在线 Demo：https://huggingface.co/spaces/baidu/Unlimited-OCR
- vLLM 部署 Recipe：https://recipes.vllm.ai/baidu/Unlimited-OCR
- 百度云：https://cloud.baidu.com/doc/OCR/s/fmr1p39gb

### 附：图表索引
1. [OmniDocBench 基准对比](https://mdn.alipayobjects.com/one_clip/afts/img/IPoaS6xl0rUAAAAAR9AAAAgAoEACAQFr/original)
2. [KV 缓存显存随输出长度变化](https://mdn.alipayobjects.com/one_clip/afts/img/xZzYTYFA7c4AAAAASfAAAAgAoEACAQFr/original)
3. [文档解析 API 每千页成本对比](https://mdn.alipayobjects.com/one_clip/afts/img/tgiDRr62zzIAAAAAR9AAAAgAoEACAQFr/original)
4. [全球 IDP 市场规模预测](https://mdn.alipayobjects.com/one_clip/afts/img/18N0RpK57aMAAAAASAAAAAgAoEACAQFr/original)
5. [赚钱项目机会矩阵](https://mdn.alipayobjects.com/one_clip/afts/img/-jO4RqvORz0AAAAARzAAAAgAoEACAQFr/original)

*数据来源：GitHub 仓库实测（2026-07-21）、arXiv:2606.23050 论文、Codesota OmniDocBench/olmOCR-Bench 排行榜、aiocr.org、Grand View Research / Market Research Future IDP 市场报告、艾瑞咨询/IDC 中国 OCR 市场报告。*
