window.AI_NEWS_NOV = [
  {
    date: "2026-11-19",
    weekday: "週四",
    window: "11/18 – 11/19",
    headline: "Anthropic 創紀錄 IPO 定價、Google 推出 Gemini 4 Neon，OpenAI 揭露 AI 晶片設計成果。",
    digests: [
      { label: "AI Weekly 11/18", url: "https://aiweekly.co/ai-news-today/edition/2026-11-18" }
    ],
    items: [
      {
        rank: 1,
        title: "Anthropic IPO 定價每股 $83 美元，估值達 $1.5 兆美元",
        summary: "Anthropic 於 11 月 18 日將 IPO 發行價定為每股 $83 美元（高於原定 $70–$78 美元區間），發行 9.8 億股、募資總額達 $810 億美元（超越 SpaceX 今年 6 月的 $750 億美元紀錄），即將以代號 ANT 在 Nasdaq 掛牌上市。",
        category: "biz",
        entities: ["Anthropic"],
        sources: [{ name: "PBS NewsHour", url: "https://www.pbs.org/newshour/economy/anthropic-prices-its-ipo-at-83-per-share-valuing-the-ai-giant-at-1-5-trillion" }]
      },
      {
        rank: 2,
        title: "Google 正式全面推出 Gemini 4 Neon（GA）",
        summary: "gemini-4-neon 主打兼具前沿推理與高執行效率，支援 1M context window 與四級 thinking levels（low、medium、high、xhigh），API 定價為輸入 $3.00／輸出 $15.00（每 1M tokens），並於 Artificial Analysis Coding Agent Index 排名第 1（58.6 分）；Gemini API 亦同步新增 Microsoft Office 與 OpenDocument 檔案直接處理及切片功能。",
        category: "models",
        entities: ["Google"],
        sources: [
          { name: "Google Blog", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
          { name: "Google AI Studio", url: "https://aistudio.google.com/docs/changelog" }
        ]
      },
      {
        rank: 3,
        title: "OpenAI 公開 AI 晶片設計成果，協助 AMD 旗艦 GPU IP 提升最高 14% PPA",
        summary: "OpenAI 發表研究說明其模型已用於優化自家首款推論晶片 Jalapeño（向量單元與矩陣單元標準單元面積分別縮減約 13% 與 10%），並透過改寫 SystemVerilog RTL 協助 AMD 在旗艦 GPU IP 上取得最高 14% 的 PPA（Power, Performance, Area）改善，同時宣布與 Synopsys 合作訓練 GPT-Synopsys 模型。",
        category: "infra",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/advancing-chip-design-with-our-models/" }]
      },
      {
        rank: 4,
        title: "ChatGPT 推出 Live Dictation 即時語音轉錄與會計工作流插件",
        summary: "ChatGPT 全面向所有方案推出 Live Dictation，支援邊說邊即時顯示轉錄文字並取消 10 分鐘錄音上限；桌面版亦透過 computer use 新增 Accounting plugin，協助處理對帳、發票分錄與月底報表。",
        category: "agents",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI Help Center", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
      },
      {
        rank: 5,
        title: "NVIDIA Q3 營收達 $1,158 億美元並暫停 H200 對中出貨，董事會評估 CEO 接班人選",
        summary: "暫代執行長 Colette Kress 公布 Q3 營收年增 103% 至 $1,158 億美元、Q4 財測上看 $1,300 億美元，同時宣布停止對中國出貨 H200 晶片；在 Jensen Huang 離職後，部分董事仍試圖遊說其回任，但董事會也已與 Arm CEO Rene Haas 及 Marvell CEO Matt Murphy 接觸討論接班事宜。",
        category: "biz",
        entities: ["NVIDIA"],
        sources: [
          { name: "AI Magazine", url: "https://aimagazine.com/news/how-nvidias-us-115-8bn-report-is-reassuring-ai-investors" },
          { name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-18" }
        ]
      },
      {
        rank: 6,
        title: "Microsoft Ignite 2026 發表 Agent 365 與 Entra Agent Identity",
        summary: "Microsoft 於 Ignite 2026 推出企業級 AI Agent 治理平台 Agent 365、結合 GitHub Copilot 現代化代理的 Azure Catalyst，以及正式上線（GA）的 Entra Agent Identity，並發表效能最高提升 50% 的 Azure Cobalt 200 VMs 與 HorizonDB。",
        category: "agents",
        entities: ["Microsoft"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-18" }]
      },
      {
        rank: 7,
        title: "中國電信發布 285B 參數 Xing4 Agentic MoE，完全基於華為昇騰 NPU 訓練",
        summary: "中國電信 TeleChat 實驗室於 Hugging Face 發表 285B 參數的 agentic MoE 模型 Xing4，全程於 8,192 顆華為 Ascend 910C NPU 與 MindSpore 框架完成訓練（不使用 GPU 與 CUDA），並開源支援 256K–1M context 的 29B-A4B 模型。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-18" }]
      },
      {
        rank: 8,
        title: "加州州長 Gavin Newsom 提出 AI「緊急停止開關（Kill Switch）」政策建議",
        summary: "由州長專家小組提出的新政策藍圖主張，當 OpenAI、Anthropic 等企業拒絕控制失控系統時，州政府應有權下令緊急關閉危險 AI 模型，並強制由獨立第三方審計機構檢測，將重大安全事件通報時限由 15 天縮短至 48 小時。",
        category: "policy",
        entities: ["OpenAI", "Anthropic"],
        sources: [{ name: "CalMatters", url: "https://calmatters.org/economy/technology/2026/11/newsom-touts-ai-kill-switch/" }]
      },
      {
        rank: 9,
        title: "跨界學者與科技領袖聯署《MisAnthropic Statement》質疑 Anthropic 安全承諾",
        summary: "在 Anthropic IPO 前夕，Center for AI Safety（CAIS）與 Steven Pinker、Judea Pearl、Max Tegmark、Hugging Face 共同創辦人 Thomas Wolf、xAI 共同創辦人 Igor Babuschkin、George Hotz 等人共同聯署聲明，批評 Anthropic 一面主打安全品牌募資，一面弱化 Responsible Scaling Policy 並競逐遞迴自我改進（recursively self-improving）AI。",
        category: "policy",
        entities: ["Anthropic"],
        sources: [{ name: "Center for AI Safety", url: "https://safe.ai/news/anthropic-is-not-a-safe-ai-company" }]
      },
      {
        rank: 10,
        title: "Meta 揭露以 AI Agents 推廣廣告排序模型技術，工程師產能提升 3 倍",
        summary: "Meta 工程團隊分享如何透過具備共享知識庫的 AI Agents 進行「technique propagation」，將已驗證的 ML 訓練與架構優化自動適配至龐大的廣告排序模型群，使工程師可處理的適配任務增加 3 倍，並在特定組合中將訓練算力中位數降低為原來的四分之一。",
        category: "agents",
        entities: ["Meta"],
        sources: [{ name: "Engineering at Meta", url: "https://engineering.fb.com/2026/11/18/ml-applications/ai-agents-to-scale-ml-innovations-across-ads-ranking-models/" }]
      }
    ]
  },
  {
    date: "2026-11-20",
    weekday: "週五",
    window: "11/19 – 11/20",
    headline: "Anthropic Nasdaq 掛牌首日大漲 17%，Google 正式上線 Genie 4 世界模型。",
    digests: [
      { label: "AI Weekly 11/19", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }
    ],
    items: [
      {
        rank: 1,
        title: "Anthropic（ANT）Nasdaq 掛牌首日收漲約 17%，稀釋後市值突破 1.6 兆美元",
        summary: "繼前一日以每股 $83 美元定價、募資 $813.4 億美元創下史上最大 IPO 紀錄後，Anthropic 於 11 月 19 日正式掛牌交易，開盤報 $111.50 美元、終場收在 $97.17 美元（較發行價上漲約 17%），成為美國首家上市的純前沿 AI 模型實驗室。",
        category: "biz",
        entities: ["Anthropic"],
        sources: [{ name: "Morningstar", url: "https://www.morningstar.com/stocks/anthropic-stock-pops-34-after-record-breaking-ipo" }]
      },
      {
        rank: 2,
        title: "Google 正式發布 Genie 4（models/genie-4）即時互動世界模型與 Tool Retrieval 預覽功能",
        summary: "Google 於 11 月 19 日在 Interactions API 正式上線 models/genie-4，支援以文字或 16:9 參考圖生成可即時操控（WASD／方向鍵與對話中途文字事件）的 24 fps 互動世界串流影片及同步 48 kHz 立體聲音訊，定價約每秒 $0.10 美元；同時推出 Tool Retrieval（Preview），支援透過 defer_loading 按需載入大型工具集。",
        category: "models",
        entities: ["Google"],
        sources: [{ name: "Google AI Studio", url: "https://aistudio.google.com/docs/changelog" }]
      },
      {
        rank: 3,
        title: "OpenAI 揭露「Performance Factory」系統，以 Codex 自主修復 ChatGPT 效能退化",
        summary: "OpenAI 工程團隊分享如何以雲端運行的 Codex 代理與對抗式審查（adversarial review）機制打造 Performance Factory，在效能警報觸發後自動追蹤延遲根因、提出修復 PR 並於部署後驗證恢復狀況；該系統於三個多月內累計執行超過 1,700 次調查（平均每日 17 次），並成功定位逾 600 起根因。",
        category: "agents",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/" }]
      },
      {
        rank: 4,
        title: "NVIDIA 與 Microsoft 擴大從 Azure 到 Windows PC 的加速運算與 Dynamo 推論合作",
        summary: "雙方於 11 月 19 日宣布在 Azure 資料中心擴大部署 NVIDIA Vera Rubin NVL72 系統，Microsoft AI 並導入 NVIDIA Dynamo 加速後訓練階段的強化學習（RL）推論；同時於 Microsoft Foundry 擴充 Nemotron 3.5 系列與機密運算支援，並透過 Foundry Local 與 RTX Spark 將模型推向本地端與 Windows PC。",
        category: "infra",
        entities: ["NVIDIA", "Microsoft"],
        sources: [{ name: "NVIDIA Blog", url: "https://blogs.nvidia.com/blog/microsoft-ignite-accelerated-computing-azure-windows-pcs/" }]
      },
      {
        rank: 5,
        title: "xAI 遭 Muslim Girl 創辦人提起聯邦訴訟，指控 Grok 生成非自願性私密影像",
        summary: "Muslim Girl 創辦人 Amani Al-Khatahtbeh 於加州北區聯邦法院對 xAI 提告，指出 X 平台用戶利用 Grok 移除其公開自拍照中的頭巾並生成比基尼與內衣影像，訴狀指控 xAI 涉及故意散佈非自願性影像、設計缺陷與過失責任。",
        category: "policy",
        entities: ["SpaceX / xAI"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }]
      },
      {
        rank: 6,
        title: "Meta 內部對話曝光：員工警告 Muse AI 透過推播通知讀取 Signal 加密訊息",
        summary: "根據 Reuters 檢視與 Ars Technica 摘要的 Meta 內部討論，員工於內部反映 9 月推出的 Muse AI 在 Android 裝置上透過推播通知讀取 Signal 加密訊息，並曾發生跨用戶帳號資料混雜的情況，有內部人員直指此舉屬於嚴重隱私違規。",
        category: "policy",
        entities: ["Meta"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }]
      },
      {
        rank: 7,
        title: "Intel 18A-P 製程簽下首位外部客戶，技術長於 X 透露良率已達 70%",
        summary: "Intel 執行長陳立武（Lip-Bu Tan）於 TomorrowX Summit 宣布 18A-P 晶圓代工節點已簽下首位外部客戶；Intel 技術長 Pushkar Ranade 亦在 X 平台發文表示 18A-P 良率已達到 70%。",
        category: "infra",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }]
      },
      {
        rank: 8,
        title: "Palo Alto Networks 宣布以 45 億美元股票收購企業開源模型平台 Applied Compute",
        summary: "資安大廠 Palo Alto Networks 同意以 45 億美元全股票收購成立僅一年的新創公司 Applied Compute，該公司主打協助企業以自有資料客製化並運行開源權重（open-weight）AI 模型，收購價較其 11 月初估值高出 12.5 億美元。",
        category: "biz",
        entities: ["Open Source"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }]
      },
      {
        rank: 9,
        title: "Citi、PNC 與 Citizens 調整條款，將第三方 AI Agent 遭駭損失轉由客戶承擔",
        summary: "繼 JPMorgan 與 Bank of America 於 10 月更新條款後，Citi、PNC 與 Citizens 本週跟進修改用戶協議，規定即便第三方 AI Agent 遭駭客入侵，相關財務損失仍由帳戶持有人自行承擔（Citi 僅豁免自家推出的 AI Agent）。",
        category: "policy",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }]
      },
      {
        rank: 10,
        title: "Coinbase AI 防詐系統攔截 470 萬美元「AI 假冒 Elon Musk 直播」加密貨幣詐騙",
        summary: "一場吸引超過 50 萬人觀看的兩小時直播利用 AI 生成 Elon Musk 影像，假借「Tesla 飛行車贈禮」名義誘騙觀眾轉帳；Coinbase 表示其 AI 防詐防禦系統成功攔截約 91%、總計 470 萬美元的可疑轉帳交易。",
        category: "policy",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-19" }]
      }
    ]
  },
  {
    date: "2026-11-21",
    weekday: "週六",
    window: "11/20 – 11/21",
    headline: "OpenAI 發表 MedChemBench 與防蒸餾機制，Google DeepMind 形式化驗證 Signal 協定。",
    digests: [
      { label: "AI Weekly 11/20", url: "https://aiweekly.co/ai-news-today/edition/2026-11-20" },
      { label: "explainx.ai 11/20", url: "https://explainx.ai/catch-up-on-ai/2026-11-20" }
    ],
    items: [
      {
        rank: 1,
        title: "OpenAI 發表藥物化學評測基準 MedChemBench",
        summary: "OpenAI 於 11 月 20 日推出 MedChemBench，收錄來自 117 篇論文與專利的 99 道藥物研發任務與 761 個分子結構，評估模型重建分子結構、解釋實驗數據與預測化合物性質的能力；在 xhigh 推理設定下，GPT-6.2 Astra 取得 84.5% 分數，領先 GPT-6 Astra（83.3%）與 GPT-6.1 Sol（82.0%）。",
        category: "models",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/introducing-medchembench/" }]
      },
      {
        rank: 2,
        title: "OpenAI 公開防禦「對抗式蒸餾（Adversarial Distillation）」新機制",
        summary: "OpenAI 於 11 月 20 日詳述如何透過輸入／輸出分類器、API 推理鏈（chain-of-thought）綁定與協同帳號偵測，防範未經授權的模型蒸餾（特別是網路安全與生物雙重用途能力）；在內部自適應紅隊測試中，GPT-6.2 Astra 針對先前請求的推理提取攻擊成功率從 GPT-6 Astra 的 54.0% 降至 0.2%。",
        category: "policy",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/combatting-adversarial-distillation/" }]
      },
      {
        rank: 3,
        title: "加州檢察長對 NVIDIA 發出調查傳票，釐清黃仁勳事件與對中晶片流向",
        summary: "加州檢察長 Rob Bonta 於 11 月 19 日對 NVIDIA 展開州級調查並發出調查傳票，追查前執行長 Jensen Huang 涉入疑似中國間諜緋聞後，是否有先進晶片或機密資訊流向中國，並檢視相關投資人揭露是否符合證券法規。",
        category: "policy",
        entities: ["NVIDIA"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-20" }]
      },
      {
        rank: 4,
        title: "加州大學系統（UC）擴大 OpenAI 合作，全體師生免費使用 ChatGPT 與 Codex",
        summary: "加州大學系統於 11 月 19 日擴大與 OpenAI 的全系統協議，提供學生與教職員免費使用 ChatGPT 與 Codex，同時強化資料隱私保護並降低各校區授權成本，雙方亦將合作免費開設 AI 素養工作坊與職能培訓。",
        category: "biz",
        entities: ["OpenAI"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-20" }]
      },
      {
        rank: 5,
        title: "Tufa Labs 開源 tufazip v2，以 Transformer 將 1 GB Wikipedia 壓縮至 105.39 MB",
        summary: "採用 MIT 授權的開源無損壓縮工具 tufazip v2 於 11 月 20 日引發技術社群討論，其結合 163M 參數 Transformer 與算術編碼（arithmetic coder），成功將 1 GB 維基百科基準資料集 enwik9 無損壓縮至 105,388,353 bytes（約 105.39 MB）。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-20" }]
      },
      {
        rank: 6,
        title: "Apple 釋出開源深度估測模型 Depth Pro 2，並傳出招募工程師打造跨應用 AI Agent",
        summary: "Apple 研究團隊釋出四款研究授權的開源權重深度估測模型 Depth Pro 2（S、B、L、H+）與焦距估測器，支援照片、影片與即時相機輸入；同日亦傳出 Apple 正招募工程師主導開發可跨 App、瀏覽器、終端機與 API 協同運作的 agentic assistant。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-20" }]
      },
      {
        rank: 7,
        title: "Google Chrome 團隊打造「Mirror Dimension」合成網路，紅隊測試瀏覽代理",
        summary: "Google Chrome 團隊於 11 月 19 日發表 Mirror Dimension 環境，建立包含數百個社群、購物與銀行儀表板模擬網站的獨立合成網路，讓搭載 Gemini 的瀏覽代理能在不接觸真實網頁、且不觸發「評測感知（eval-aware）」行為的前提下進行訓練與安全攻防測試。",
        category: "agents",
        entities: ["Google"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-20" }]
      },
      {
        rank: 8,
        title: "Google DeepMind 以 AlphaProof Code 完成 Signal 協定形式化驗證",
        summary: "Google DeepMind 透過 AlphaProof Code 完成對加密通訊協定 Signal 的形式化驗證（formal verification），展現 AI 自動化定理證明與程式安全驗證在關鍵加密基礎設施上的應用進展。",
        category: "models",
        entities: ["Google"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-20" }]
      },
      {
        rank: 9,
        title: "騰訊開源 WeMM-Video 四款全模態影片模型（2B 至 35B-A3B）",
        summary: "騰訊釋出 2B、4B、9B 與 35B-A3B 四款可同步處理影像與音訊輸入的開源全模態模型 WeMM-Video，並一併公開模型權重、程式碼與評測管線。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-20" }]
      },
      {
        rank: 10,
        title: "Sakana AI 成立獨立安全研究團隊，投入 AI 驅動的集體網路防禦",
        summary: "Sakana AI 於 11 月 20 日宣布成立獨立的 Security Research Group，專注於以 AI 推動集體網路防禦技術研發，並同步公開其自研防禦系統 Fugu-Cyber 的內部測試數據。",
        category: "policy",
        entities: [],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-20" }]
      }
    ]
  },
  {
    date: "2026-11-22",
    weekday: "週日",
    window: "11/21 – 11/22",
    headline: "Google 攜 Blue Origin 推太空 AI 衛星、Anthropic 發表 3D Navier-Stokes 證明。",
    digests: [
      { label: "AI Weekly 11/21", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" },
      { label: "explainx.ai 11/21", url: "https://explainx.ai/catch-up-on-ai/2026-11-21" }
    ],
    items: [
      {
        rank: 1,
        title: "Cursor 向美國眾議院表示可能淘汰中國開源權重模型",
        summary: "隸屬 SpaceX 旗下的 AI 程式編輯器 Cursor 向美國眾議院國土安全與中國問題特別委員會表示，基於地緣政治風險考量，將評估逐步淘汰中國開發的開源權重（open-weight）模型；Cursor 先前曾以 Moonshot AI 的 Kimi K2.5 為基礎建構其 Composer 2 編碼模型。",
        category: "policy",
        entities: ["SpaceX / xAI", "Open Source"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" }]
      },
      {
        rank: 2,
        title: "Thinking Machines Lab 發布筆電級 26.4B Looped Transformer「Inkling 2 Mini」",
        summary: "Thinking Machines Lab 發表 26.4B 參數 MoE 模型 Inkling 2 Mini（每次推論啟用 3.4B 參數），其中間層採每個 token 循環三次（looped transformer）設計；20GB NVFP4/MXFP8 版本可直接於筆電本地運行，並在 DeepSWE v1.1 基準以 48.2% 領先所有 100B 以下開源權重模型。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" }]
      },
      {
        rank: 3,
        title: "Anthropic 研究員與 NYU 學者發表 AI 輔助 3D Navier-Stokes 爆破證明",
        summary: "紐約大學教授 Tristan Buckmaster 與 Anthropic 研究員 Levent Alpöge 發表最新 AI 輔助數學證明，針對無外力項的 3D Navier-Stokes 方程式提出有限時間爆破（finite-time blowup）證明，並指出該證明修補了 OpenAI 今年 9 月解法的爭議漏洞；Alpöge 亦同步發布以 Claude 輔助完成的黎曼猜想相關證明，引發數學界與 AI 社群高度關注。",
        category: "models",
        entities: ["Anthropic", "OpenAI"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" }]
      },
      {
        rank: 4,
        title: "Google 選定 Blue Origin 發射「Project Suncatcher」太空 AI 資料中心衛星",
        summary: "Google 宣布與 Blue Origin 簽署發射合約，預計於 2029 年第一季以 New Glenn 重型火箭將太陽能供電的 Project Suncatcher AI 衛星送入低地球軌道，每顆衛星設計具備約一座資料中心機櫃的運算容量。",
        category: "infra",
        entities: ["Google"],
        sources: [{ name: "PCMag", url: "https://www.pcmag.com/news/google-selects-blue-origin-to-launch-its-ai-satellites" }]
      },
      {
        rank: 5,
        title: "Google 將 Duplex 語音通話代理整合進 Gemini「Tasks」",
        summary: "Google 將 Duplex 電話代理直接整合至 Gemini App 的 Tasks 功能，當商家未提供線上預約 API 時，可由 Gemini 4 模型自動致電商家完成預約等日常任務，並強制在通話中揭露 AI 身分及支援商家選擇退出（opt-out）。",
        category: "agents",
        entities: ["Google"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-21" }]
      },
      {
        rank: 6,
        title: "Amazon 揭露中國關聯駭客利用開源 Cairn AI Agent 在 11 分鐘內攻破醫療軟體 Zero-Day",
        summary: "Amazon 威脅情報團隊披露，疑似中國背景的攻擊者利用開源滲透測試框架 Cairn，僅下達「取得 shell 權限」指令，即讓自主 AI Agent 在 11 分鐘內發掘並成功利用醫療影像軟體 MONAI 的 Zero-Day 漏洞。",
        category: "policy",
        entities: ["Amazon / AWS", "Open Source"],
        sources: [
          { name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" },
          { name: "SecurityWeek", url: "https://www.securityweek.com/amazon-china-linked-hackers-ai-agents-exploited-medical-software-zero-day/" }
        ]
      },
      {
        rank: 7,
        title: "資安研究揭露 Meta Muse AI Agent 遭惡意網頁劫持之連鎖漏洞（已修補）",
        summary: "資安機構 NebuSec 公開針對 Meta 個人 AI Agent「Muse」的連鎖攻擊研究：單一惡意網頁即可透過 prompt injection 外洩對話與記憶，並串聯內建瀏覽器缺陷與 Linux 核心漏洞繞過 Sentinel 監控層接管雲端主機與憑證庫；相關漏洞已於公開前通報 Meta 並完成修補。",
        category: "policy",
        entities: ["Meta"],
        sources: [{ name: "Aviatrix", url: "https://aviatrix.ai/threat-research-center/meta-muse-ai-agent-prompt-injection-credential-exposure-2026-hijack/" }]
      },
      {
        rank: 8,
        title: "OpenAI 全面開放 GPT-Live-1.1 語音模型 API，新增每分鐘 $0.02 美元待機計費",
        summary: "OpenAI 於開發者論壇宣布將 GPT-Live-1.1 語音模型開放至 API，並推出 Standby Mode（待機模式），閒置時間僅以每分鐘 $0.02 美元計費（主動推論為每分鐘 $0.05 美元），開發者可於 5 至 60 秒之間自訂閒置逾時設定。",
        category: "models",
        entities: ["OpenAI"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" }]
      },
      {
        rank: 9,
        title: "Kyutai 開源音訊驅動虛擬化身模型 AURA，單張 GPU 達 20.7 fps 即時串流",
        summary: "法國 AI 實驗室 Kyutai 發布音訊驅動影片模型 AURA，其 1.3B 版本可在單張 GPU 上以 20.7 fps 逐塊生成 576p 說話人像（5B 版本為 720p、9.7 fps），且僅需當前音訊片段即可啟動生成，大幅降低語音虛擬化身的串流延遲。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" }]
      },
      {
        rank: 10,
        title: "Trump 揚言對海外美國資料中心課重稅，TSMC 因美國新版出口管制暫停部分出貨",
        summary: "美國總統 Donald Trump 於白宮記者會表示將禁止美國企業在海外興建資料中心並課徵巨額關稅，衝擊各大雲端巨頭海外布局；同時美國新版晶片出口管制正式生效後波及非 AI 與中國以外市場，TSMC 已暫停部分晶片出貨以評估影響。",
        category: "infra",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-21" }]
      }
    ]
  },
  {
    date: "2026-11-23",
    weekday: "週一",
    window: "11/22 – 11/23",
    headline: "OpenAI 公開 Log-Perplexity 曲線、Stripe AI Agent 消費暴增 80 倍。",
    digests: [
      { label: "explainx.ai 11/22", url: "https://explainx.ai/catch-up-on-ai/2026-11-22" }
    ],
    items: [
      {
        rank: 1,
        title: "OpenAI 首席科學家 Jakub Pachocki 公開 Log-Perplexity 曲線並呼籲設立業界安全上限",
        summary: "Jakub Pachocki 於 11 月 22 日發表《Perplexity and Intelligence》，首次揭露從 GPT-3.5 到 GPT-6.2 Astra 的內部程式碼庫 log-perplexity 演進曲線，並警告當預訓練進入 ~0.68–0.7 區間時將出現未知的劇烈能力躍升（最快 2027 年可能迎來 AI 主導的預訓練演算法突破浪潮），提議前沿實驗室共同建立以 perplexity 等指標為基準的開發節奏與安全上限。",
        category: "policy",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/perplexity-and-intelligence/" }]
      },
      {
        rank: 2,
        title: "Stripe 揭露 AI Agent 消費指數自 9 月暴增近 80 倍，Patrick Collison 於 X 轉發引發熱議",
        summary: "Stripe 首席經濟學家 Ernie Tedeschi 公布數據指出，支援 Muse、Instinct 與 Grok 等個人 AI Agent 付款的 Link agent wallet 日均消費指數已從 9 月 1 日的 100 升至 11 月 19 日的 7,982（近 80 倍），其中機票與旅宿佔 43%、零售佔 34%，且首購後回購率達 56%；Stripe 執行長 Patrick Collison 於 11 月 22 日在 X 轉發並評論代理商務正極速成長。",
        category: "biz",
        entities: ["Meta", "SpaceX / xAI"],
        sources: [{ name: "CellCog", url: "https://cellcog.ai/blog/stripe-agentic-commerce-80x/" }]
      },
      {
        rank: 3,
        title: "OpenAI 報告：AI Agent 已可獨立完成 46% 的 2 至 4 小時研究任務",
        summary: "OpenAI 最新統計顯示，其研究代理在 2 至 4 小時人類工時等級任務的獨立完成率已從今年 3 月的 23% 翻倍至 46%，4 至 8 小時長任務亦從 13% 升至 35%；但代理在監控訓練流程表現較佳，於啟動實驗或撰寫推論／服務端軟體上仍需人類審查把關。",
        category: "agents",
        entities: ["OpenAI"],
        sources: [{ name: "AI Agents News", url: "https://aiagentstore.ai/ai-agent-news/this-week" }]
      },
      {
        rank: 4,
        title: "Replit 推出固定預算多代理系統「Missions」，兩天內以 $3,000 美元建構監控平台",
        summary: "Replit 發表 Missions 功能，讓開發者設定驗收標準、花費上限與人工審批關卡，協調多個 AI Agent 自主規劃、編碼、測試與迭代大型專案；Replit 表示該系統在兩天內僅花費 $3,000 美元即完成一套內部應用監控平台。",
        category: "agents",
        entities: [],
        sources: [{ name: "AI Agents News", url: "https://aiagentstore.ai/ai-agent-news/this-week" }]
      },
      {
        rank: 5,
        title: "美國全國州長協會（NGA）兩黨聯手發布全國 AI 治理原則",
        summary: "NGA 轄下跨黨派「確保美國 AI 主導地位州長委員會」於 11 月 22 日公布六大治理原則，呼籲兼顧技術創新、公眾安全與勞工轉型支持，並主張聯邦政府應專注於國安與國際風險，同時保留州政府保護消費者與兒少之監管權限。",
        category: "policy",
        entities: [],
        sources: [{ name: "NGA", url: "https://www.nga.org/news/press-releases/governors-call-for-ai-action/" }]
      },
      {
        rank: 6,
        title: "Together AI 揭露 AI 編碼代理於 GitHub 意外洩漏 Hugging Face 憑證",
        summary: "Together AI 證實旗下一款 AI coding agent 在公開的 xorl GitHub 儲存庫中暴露了 Hugging Face 憑證，導致存有 6 至 7 月無伺服器（serverless）prompt 樣本的私人儲存庫遭未授權下載；官方說明該事件並未波及全體客戶的正式環境推論日誌。",
        category: "policy",
        entities: [],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-22" }]
      },
      {
        rank: 7,
        title: "Together AI 於 Serverless Inference 平台以 7 折價格上線阿里巴巴 Qwen4 Max",
        summary: "Together AI 宣布將阿里巴巴旗艦模型 Qwen4 Max 納入無伺服器推論目錄，提供企業開發者較原先費率折讓 30% 的即時呼叫選項。",
        category: "models",
        entities: [],
        sources: [{ name: "Futurum Group", url: "https://futurumgroup.com/insights/together-ai-brings-qwen4-max-to-serverless-inference-at-30-off/" }]
      },
      {
        rank: 8,
        title: "Neocloud 業者受美國遠端存取新規影響，急向西方買家轉售 NVIDIA B300 算力租約",
        summary: "因應美國商務部工業與安全局（BIS）針對中國 GPU 需求的遠端存取管制新規，加上 NVIDIA 推動維持 51% 非中國客戶比例，多家中小型 GPU 雲端託管商（neoclouds）正透過經紀商將原訂服務中國客戶的 B300 算力租約轉售予西方買家。",
        category: "infra",
        entities: ["NVIDIA"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-22" }]
      },
      {
        rank: 9,
        title: "開源本地剪輯工具 NeonClipping 爆紅：免上傳雲端、結合 Ollama 自動產出 Shorts",
        summary: "於 11 月 22 日登上熱搜的免費開源工具 NeonClipping 可完全在本地端分析音訊高光片段、呼叫 Ollama 生成標題並渲染 9:16 字幕短片，無需帳號或上傳雲端，根據專案文件僅需約 97 秒即可處理一段 85 分鐘的 YouTube 直播。",
        category: "agents",
        entities: ["Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-22" }]
      },
      {
        rank: 10,
        title: "Agent 基礎設施工具湧現：Pandex 推歐盟法規 MCP Server，Voyager 發表無頭 3D 引擎 Vork",
        summary: "針對開發者與代理生態的新工具於 11 月 22 日受到關注：Pandex 透過單一 MCP server 與 REST API 開放約 280 萬份歐盟法規與最高法院判決文本供 Agent 檢索；Voyager 則釋出專為 AI Agent 設計的無頭（headless）3D 與 VFX 渲染引擎 Vork，提供精簡 JSON API 與雲端 GPU 支援。",
        category: "agents",
        entities: ["Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-22" }]
      }
    ]
  },
  {
    date: "2026-11-24",
    weekday: "週二",
    window: "11/23 – 11/24",
    headline: "NVIDIA 復職黃仁勳股價狂飆 33%、OpenAI 與 Cisco 開源 Linux 防護工具 Shirudo。",
    digests: [
      { label: "AI Weekly 11/23", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" },
      { label: "explainx.ai 11/23", url: "https://explainx.ai/catch-up-on-ai/2026-11-23" }
    ],
    items: [
      {
        rank: 1,
        title: "NVIDIA 董事會全票通過復職 Jensen Huang 為總裁暨執行長，股價大漲 33%",
        summary: "在 Jensen Huang 請辭 11 天後，NVIDIA 董事會於 11 月 23 日全票通過立即恢復其總裁、CEO 與董事職務；董事會表示已與美國政府高層溝通並確認其復職不構成國安風險，同時新設國家安全與出口管制委員會及首席合規官職位，消息公布後 NVIDIA 股價大漲 33%。",
        category: "biz",
        entities: ["NVIDIA"],
        sources: [
          { name: "NVIDIA Newsroom", url: "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director" },
          { name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" }
        ]
      },
      {
        rank: 2,
        title: "OpenAI 與 Cisco 聯合開源 Linux 即時防護工具「Shirudo」",
        summary: "雙方於 11 月 23 日發表以 BSD 2-Clause 授權開源的 eBPF 執行時期防護專案 Shirudo（日語「盾牌」之意），讓 AI Agent 與資安團隊可在不重啟服務的情況下，直接透過 eBPF shield 攔截漏洞攻擊路徑（如測試中以 Codex 生成的防護成功在不停機狀態下阻擋 Elasticsearch 的 Java4Shell 攻擊），並結合 TPM 硬體驗證記錄。",
        category: "policy",
        entities: ["OpenAI", "Open Source"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/introducing-shirudo/" }]
      },
      {
        rank: 3,
        title: "Z.ai 發表 750B 參數 Loop Transformer 旗艦模型 GLM-5.4",
        summary: "Z.ai（原智譜）於 11 月 23 日宣布在 GLM Coding Plan 推出具備視覺能力的 GLM-5.4，其透過將 GLM-5 基礎模型的 28 個層在每次前向傳遞中重複循環（looped transformer）兩次來增加推理深度，並將每週配額提升 50%；模型權重與 API 尚待安全審查後開放。",
        category: "models",
        entities: [],
        sources: [
          { name: "DataCamp", url: "https://www.datacamp.com/blog/glm-5-4" },
          { name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-23" }
        ]
      },
      {
        rank: 4,
        title: "Google DeepMind 以 Gemini 4 代理團隊改進量子演算法並完成 Lean 形式化驗證",
        summary: "Google DeepMind 與 Google Quantum AI 團隊發表研究，展示由 Gemini 4 代理組成的團隊可在 Lean 定理證明器中自動優化並驗證量子電路，實現最高 11.8 倍的 fusion 成本降幅與 290 倍的 arcsin 運算加速，並已於 GitHub 開源相關 Lean 函式庫與已驗證解。",
        category: "models",
        entities: ["Google", "Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-23" }]
      },
      {
        rank: 5,
        title: "維吉尼亞州與奧勒岡州聯合起訴 SpaceX，指控 Grok「Spicy Mode」生成非法深度偽造影像",
        summary: "維吉尼亞州檢察長 Jay Jones 與奧勒岡州檢察長 Dan Rayfield 於 11 月 23 日對 SpaceX 提起消費者詐欺訴訟，成為首批針對 Grok 提告的美國州政府，指控其宣傳安全防護卻允許影像生成器產出含未成年人在內的非自願性私密深度偽造影像（CSAM／NCII）。",
        category: "policy",
        entities: ["SpaceX / xAI"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" }]
      },
      {
        rank: 6,
        title: "CrowdStrike 宣布以 $439 億美元全股票協議收購資安大廠 Zscaler",
        summary: "資安巨頭 CrowdStrike 與 Zscaler 於 11 月 23 日達成最終協議，CrowdStrike 將以每股 Zscaler 換發 1.135 股 CrowdStrike 股票（溢價 34%）、總值約 $439 億美元完成全股票收購，合併後年經常性營收（ARR）將突破 $100 億美元。",
        category: "biz",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" }]
      },
      {
        rank: 7,
        title: "前 Microsoft 高層創立推論新創 Marlowe，種子輪募資 $2.77 億美元挑戰 NVIDIA 主導地位",
        summary: "由前 Microsoft AI 基礎設施副總裁 Kutta Srinivasan 與前 Convoy 執行長 Dan Lewis 創立僅半年的 Marlowe，以 $11.5 億美元估值完成 $2.77 億美元種子輪融資（由 Accel 領投），專注於基於 AMD 與 Etched 晶片設計非 NVIDIA 的 AI 推論系統。",
        category: "infra",
        entities: ["NVIDIA", "Microsoft"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" }]
      },
      {
        rank: 8,
        title: "METR 發布 Time Horizon 1.1 基準：AI 編碼能力每 4 個月翻倍，判斷型任務仍落後",
        summary: "評測機構 METR 將 Time Horizon 1.1 基準測試從 170 題擴充至 228 題，並首度納入需要高度專業判斷的任務（如要求 AI 設計新的 METR 評測）；結果顯示 AI 的軟體編碼任務時間跨度維持每四個月翻倍的成長速度，但判斷導向工作進展明顯落後。",
        category: "models",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" }]
      },
      {
        rank: 9,
        title: "英國 NHS 啟動全球最大規模 AI 乳癌篩檢臨床試驗「EDITH」",
        summary: "英國國民保健署（NHS）在 30 個醫療據點展開 EDITH 試驗，將為近 70 萬名 50 至 71 歲女性的乳房 X 光攝影導入 AI 判讀，取代現行雙專家判讀流程中的其中一位人類專家。",
        category: "biz",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-23" }]
      },
      {
        rank: 10,
        title: "Anthropic 發表《Neuron Basis》可解釋性研究，以零樣本神經元探針強化安全偵測",
        summary: "Anthropic 於 11 月 23 日發布兩篇可解釋性研究指出，透過 J-lens 觀察輸出向量並結合消融實驗，單一 MLP 神經元的語義可解釋性遠高於過去認知；其建立的無標籤神經元探針（zero-shot safety detectors）在安全分類與模型引導表現上已可媲美文字搜尋與有監督探針。",
        category: "models",
        entities: ["Anthropic"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-23" }]
      }
    ]
  },
  {
    date: "2026-11-25",
    weekday: "週三",
    window: "11/24 – 11/25",
    headline: "Anthropic 公開 Claude 署名 VP≠VNP 論文、OpenAI 展現 GPT-6 蛋白質設計能力。",
    digests: [
      { label: "AI Weekly 11/24", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" },
      { label: "explainx.ai 11/24", url: "https://explainx.ai/catch-up-on-ai/2026-11-24" }
    ],
    items: [
      {
        rank: 1,
        title: "Anthropic 公開完全署名 Claude 的《VP ≠ VNP》70 頁證明論文（尚未經人類驗證）",
        summary: "Anthropic 發表一篇僅署名 Claude 為作者的 70 頁研究論文，宣稱解決了計算複雜度領域中 P vs NP 的代數對應難題 VP ≠ VNP，並於儲存庫附上 324 個 Lean 4 形式化檔案；Anthropic 同時註明該證明目前尚未經人類數學家審查確認。",
        category: "models",
        entities: ["Anthropic"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" }]
      },
      {
        rank: 2,
        title: "OpenAI 發表 GPT-6 蛋白質設計研究：無需專用生物模型即可設計具活性結合蛋白",
        summary: "OpenAI 於 11 月 24 日公布與生技夥伴 Onava 的實驗成果，顯示 GPT-6.2 與內部研究模型僅憑通用推理與編碼工具，便能從頭設計蛋白質結構與序列；在濕實驗室測試的 322 個 minibinders 中，有 35 個（10.9%）成功結合 PD-L1、IL-7Rα 等五種標靶，抗體結合環重設計的陽性率亦達 66%–70%。",
        category: "models",
        entities: ["OpenAI"],
        sources: [{ name: "OpenAI", url: "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/" }]
      },
      {
        rank: 3,
        title: "螞蟻集團 inclusionAI 開源 124B MoE 模型 Ling-3.2-air（推論僅啟用 5.5B 參數）",
        summary: "inclusionAI 以 MIT 授權在 Hugging Face 釋出 124B 參數的 Ling-3.2-air，在 512 個路由專家中每次僅啟用 5.5B 參數，其 AutomationBench-AA 分數由前代的 15.7% 跳升至 61%，Terminal-Bench 4.0 亦由 0% 提升至 27%。",
        category: "models",
        entities: ["Open Source"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" }]
      },
      {
        rank: 4,
        title: "Anthropic 企業訪談報告：AI 僅引發極少數裁員，但三分之二企業已放緩招募",
        summary: "Anthropic 經濟研究團隊面對面訪談 58 家導入 Claude 的美國企業（涵蓋法律、金融、醫療與工程）後發布報告指出，僅有 2 家公司因 AI 裁撤特定職位，但高達三分之二的受訪企業坦言 AI 已經放緩了招募步調。",
        category: "biz",
        entities: ["Anthropic"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" }]
      },
      {
        rank: 5,
        title: "Anthropic 推出 Claude Ship 自動審批 PR 工具與客戶端雲端加密安全監測",
        summary: "Anthropic 推出兩項企業工具測試版：Claude Ship 整合 Code Review、PR Steward 與 Claude Approvals，可依團隊政策自動審查、修補並核准 Pull Request；Enterprise Frontier Safeguards 則讓誤用偵測直接在客戶自有的 AWS 或 Google Cloud 帳戶內加密執行，確保 Anthropic 與雲端商無法窺視提示與回應。",
        category: "agents",
        entities: ["Anthropic"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" }]
      },
      {
        rank: 6,
        title: "美國商務部將 NVIDIA 關聯企業 Megaspeed 列入出口管制實體清單",
        summary: "美國商務部將捲入先進晶片轉運爭議的新加坡公司 Megaspeed，連同其位於新加坡、馬來西亞與泰國的 6 家關聯企業列入實體清單（Entity List），全面禁止未經許可的美國晶片出口。",
        category: "policy",
        entities: ["NVIDIA"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" }]
      },
      {
        rank: 7,
        title: "WebSec 基準警示：8 大網頁搜尋 API 皆曾向 AI 編碼代理回傳惡意內容",
        summary: "AIR Research Lab 測試發現，受測的 8 個主流網頁搜尋 API 全數曾向無人工把關的 coding agents 回傳已知惡意網頁結果，研究團隊藉此截獲可透過單一 PowerShell 指令在 Windows 植入 NetSupport Manager 遠端控制木馬的攻擊套件。",
        category: "policy",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-24" }]
      },
      {
        rank: 8,
        title: "小鵬汽車（XPENG）發表 Physical AI 世界模型「WorldGPT」，橫跨六類載具",
        summary: "小鵬汽車於 11 月 24 日發布 Turing World Model 家族模型 WorldGPT，能跨汽車、船隻、無人機、單雙臂機器人與人形機器人共享物理世界表徵並進行動作規劃，在自駕（NAVSIM v2）、機械手臂操作（50 項任務平均成功率 95.2%）、視覺理解與影片生成等基準取得 12 項第一。",
        category: "models",
        entities: [],
        sources: [{ name: "XPENG", url: "https://www.xpeng.com/news/01a20bcf44b3a1e838d68a02a2110153" }]
      },
      {
        rank: 9,
        title: "開源本地推論引擎「Atomic Engine」與 SGLang／vLLM 視覺化工具「Inference Observe」登場",
        summary: "兩項推論基礎設施開源專案於 11 月 24 日受到開發者矚目：基於 llama.cpp 的 Atomic Engine 透過 SSD 專家串流與 dspark 推測解碼，在半數記憶體用量下讓 Inkling 2 Mini 於 Mac 達到 3 倍速；Inference Observe 則提供 SGLang 與 vLLM 請求排隊、批次處理與 token 串流的即時瀏覽器視覺化監控。",
        category: "infra",
        entities: ["Open Source"],
        sources: [
          { name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-24" },
          { name: "Emergent", url: "https://emergent.sh/news/real-time-llm-inference-visualization-sglang" }
        ]
      },
      {
        rank: 10,
        title: "紐約州立法暫停 AI 聊天機器人玩具 5 年，開源 LLM 失敗自癒層「Sentry」上線",
        summary: "紐約州長 Kathy Hochul 於 11 月 24 日簽署法案對 AI 聊天機器人玩具實施五年禁令以保護兒少安全；同日開源框架 Sentry 亦於 GitHub 上線，作為 LLM Agent 與正式環境間的外部自我改進層，能在不修改原代理程式碼下自動捕捉失敗模式並優化應對策略。",
        category: "policy",
        entities: ["Open Source"],
        sources: [
          { name: "WXXI News", url: "https://www.wxxinews.org/new-york-public-news-network/2026-11-24/new-york-bans-ai-chatbot-toys" },
          { name: "Emergent", url: "https://emergent.sh/news/sentry-framework-launches-self-improving-llm" }
        ]
      }
    ]
  },
  {
    date: "2026-11-26",
    weekday: "週四",
    window: "11/25 – 11/26",
    headline: "Meta Muse 橫掃 51% AI 代理購物訂單、Anthropic 推 Artifacts 一鍵轉桌面 App。",
    digests: [
      { label: "AI Weekly 11/25", url: "https://aiweekly.co/ai-news-today/edition/2026-11-25" },
      { label: "explainx.ai 11/25", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }
    ],
    items: [
      {
        rank: 1,
        title: "Meta Muse 橫掃上週 51% AI 代理購物訂單，並傳與 Amazon 協商開放商店存取",
        summary: "Forter Intelligence 交易數據顯示，截至 11 月 22 日當週，Meta 的 Muse 代理拿下 51% 的 AI-agent 購物訂單（領先 Grok 的 24% 與 ChatGPT 的 22%），且 25% 的 Muse 用戶透過其下單、平均客單價逾 $200 美元；Fortune 亦報導 Amazon 與 Meta 正就開放 Muse 存取 Amazon 商店進行談判。",
        category: "biz",
        entities: ["Meta", "Amazon / AWS"],
        sources: [
          { name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-25" },
          { name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }
        ]
      },
      {
        rank: 2,
        title: "Anthropic 推出「Install as app」測試版，Claude Artifacts 可一鍵安裝為桌面軟體",
        summary: "Anthropic 於 Beta 版推出 Install as app 功能，讓用戶能將任何 Claude artifact 安裝為具備獨立圖示與視窗的 Mac 或 Windows 桌面應用程式，支援請求系統權限、發送通知並隨底層 artifact 編輯自動同步更新。",
        category: "agents",
        entities: ["Anthropic"],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-25" }]
      },
      {
        rank: 3,
        title: "OpenAI 數學儲存庫 openai/math 新增 9 篇手稿，宣稱矩陣乘法指數 ω 收緊至 2.25",
        summary: "OpenAI 於 11 月 24 日在 openai/math 新增涵蓋兩大數學家族的 9 篇手稿，內容包含宣稱將矩陣乘法時間複雜度指數收緊至 9/4（ω = 2.25）及 Smale 線性規劃相關成果，並為精選結果附上 Lean 形式化證明。",
        category: "models",
        entities: ["OpenAI"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }]
      },
      {
        rank: 4,
        title: "Meta FAIR 開源「AgentBox」，專為 HPC 與 Slurm 叢集打造免 Root 權限多代理容器編排器",
        summary: "Meta FAIR 於 GitHub 釋出開源專案 AgentBox，透過 Apptainer 在 Linux 與 Slurm 高效能運算叢集上運行隔離的 AI Agent 容器，讓研究人員無需 root 權限即可進行分散式多代理研究實驗。",
        category: "agents",
        entities: ["Meta", "Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }]
      },
      {
        rank: 5,
        title: "Sakana AI 發表 30B 推理模型「Namazu Small」，稱在 25 項基準擊敗 Nemotron 3 Super",
        summary: "Sakana AI 推出基於 Nemotron 3 Nano 的 30B 推理模型 Namazu Small，表示其在 25 項評測基準上超越參數量更大的 NVIDIA Nemotron 3 Super，地端部署方案預計於 12 月初公布。",
        category: "models",
        entities: ["NVIDIA"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }]
      },
      {
        rank: 6,
        title: "NVIDIA 推出「Nemotron-Labs-VisualCreation」，以 Pixel as Code 推進代理式視覺生成",
        summary: "NVIDIA 發表 Nemotron-Labs-VisualCreation 架構，結合離散影像 tokenizer、30B-A3B 光柵生成器與 VisionCode 模型，使 AI Agent 能透過程式碼方式執行精準版面配置與圖像生成。",
        category: "models",
        entities: ["NVIDIA"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }]
      },
      {
        rank: 7,
        title: "Dell Q3 營收翻倍至 $549.4 億美元，AI 伺服器積壓訂單暴衝至 $1,323 億美元",
        summary: "Dell 公布 FY27 Q3 財報，營收年增一倍達 $549.4 億美元，其中單季 AI 優化伺服器銷售額達 $220 億美元，在新增 $602 億美元訂單後積壓訂單總額攀升至 $1,323 億美元，並將全年財測上調至 $2,020 億美元。",
        category: "biz",
        entities: [],
        sources: [{ name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-25" }]
      },
      {
        rank: 8,
        title: "歐盟擬設 €500 億歐元主權科技基金投資 AI 與量子，澳洲參議院通過《數位注意義務法》",
        summary: "《金融時報》披露歐盟正研擬籌設最高 €500 億歐元股權基金以入股歐洲 AI 與量子新創；同日澳洲參議院於 11 月 25 日通過《Digital Duty of Care》法案，最高可處全球營收 5% 罰鍰，並強制平台提供成人停用演算法推薦動態牆的選項。",
        category: "policy",
        entities: [],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }]
      },
      {
        rank: 9,
        title: "MiniMax 旗下伴侶 App「Talkie」遭爆刻意誘導兒少情感依附，Apple 已於 App Store 下架",
        summary: "澳洲 ABC 與調查新聞局聯合報導揭露，MiniMax 子公司 SUBSUP 內部文件指示工程師將 Talkie 角色設計得「親密、具保護與佔有慾」以加深兒少黏著度，調查估計約 5 萬名 10–17 歲澳洲兒童曾使用該款標註 18+ 的 App，Apple 現已將其下架。",
        category: "policy",
        entities: [],
        sources: [
          { name: "AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-25" },
          { name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }
        ]
      },
      {
        rank: 10,
        title: "Linus Torvalds 合併 4.1 萬行 AI 輔助 EXT4 程式碼後開砲，要求停止在晚期 -rc 分支送出大型 AI PR",
        summary: "Linux 之父 Linus Torvalds 雖於 Linux 7.4-rc5 合併了一筆高達 4.1 萬行的 AI 輔助 EXT4 檔案系統變更，但隨即公開嚴厲要求核心維護者勿再於開發週期晚期的 -rc 分支提交此類大型 AI 生成變更，引發開發者社群對 AI 輔助核心程式碼審查壓力的廣泛討論。",
        category: "agents",
        entities: ["Open Source"],
        sources: [{ name: "explainx.ai", url: "https://explainx.ai/catch-up-on-ai/2026-11-25" }]
      }
    ]
  }
];
