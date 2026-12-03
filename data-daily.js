// 每日排程自動新增的日報資料（最新一期請插入陣列最上方）
// 支援「焦點新聞」、「重點概覽」與「深度分析」（產業界／政策面／市場反應／長期影響）三段式結構
// 亦向下相容歷史 AI 日報結構（models | agents | infra | policy | biz）
window.AI_NEWS_DAILY = [
  {
    date: "2026-12-03",
    weekday: "週四",
    window: "12/02 – 12/03（過去 24 小時）",
    format: "deep-brief",
    headline: "荷姆茲油輪遇襲推升油價與 Fed 升息壓力；美中歐晶片博弈白熱化，AI 記憶體與電網瓶頸倒逼能源修法。",
    overview: {
      summary: "過去 24 小時全球政經與科技脈絡圍繞「地緣能源衝擊 → 通膨與利率再緊縮 → AI 硬體與電力實體瓶頸」三大主軸高度連動。中東荷姆茲海峽危機把布蘭特原油推上每桶 95 美元，迫使聯準會將於 12 月 9 日再度升息、美債 10 年期殖利率突破 5.05%，進而衝擊日圓與新興亞幣。同一時間，AI 競賽正面臨雙重實體約束：美國收緊海外算力管制促使中國三大雲端巨頭轉向國產晶片並引發歐盟反制；全球資料中心狂搶記憶體與電力，一方面迫使 Tesla 取消車用 AI4.5 晶片，另一方面倒逼美國國會通過跨黨派能源審批改革法案，明定資料中心須分攤電網升級成本。",
      keyMetrics: [
        { label: "布蘭特原油", value: "$95.37 / 桶", note: "連漲 3 日；美 SPR 降至 1982 年來新低" },
        { label: "美國 10 年債殖利率", value: "5.05%", note: "單日跳升 13 bps；路透 93/93 預測 12/9 升息" },
        { label: "騰訊 2027 晶片轉向", value: "最高 50%", note: "原訂 300 億人民幣 NVIDIA 預算部分轉國產" },
        { label: "美國能源審批法案", value: "249 – 176", note: "眾院跨黨派通過送川普簽署，資料中心付電網費" }
      ],
      crossLinks: [
        "地緣衝突（荷姆茲海峽油輪觸雷）推升油價站上 95 美元 → 直接強化美國 3.8% PCE 通膨黏性。",
        "高通膨迫使聯準會維持鷹派升息（12/9 料升至 4.00%–4.25%）→ 美債殖利率破 5%、美元創 19 個月新高，與中國人行寬鬆護航 AI 形成鮮明對比。",
        "AI 資料中心擴張同時推升記憶體與電力缺口 → 記憶體漲價與頻寬受限導致 Tesla 棄用 AI4.5，電力缺口則促成美日同步推動能源審批與資料中心選址改革。"
      ]
    },
    digests: [
      { label: "Reuters 晶片預算轉向", url: "https://www.investing.com/news/stock-market-news/exclusivetencent-alibaba-and-bytedance-shift-nvidia-budgets-to-domestic-chips-after-us-curbs-sources-say-5060309" },
      { label: "Reuters 油價與海峽危機", url: "https://www.investing.com/news/commodities-news/oil-rises-for-a-third-day-as-gulf-shipping-attacks-increase-supply-worries-5063084" },
      { label: "Reuters 聯準會調查", url: "https://d2233.cms.socastsrm.com/2026/12/02/fed-to-raise-interest-rates-this-month-and-again-early-next-year-reuters-poll/" },
      { label: "Axios／Pivot 美國能源法案", url: "https://pivotnews.ai/energy/house-passes-bipartisan-permitting-bill-sending-energy" }
    ],
    items: [
      {
        rank: 1,
        title: "美中歐晶片博弈白熱化：騰訊、阿里、字節跳動將 2027 年 NVIDIA 預算轉向國產晶片，歐盟多國聯手反制美國《MATCH 法案》",
        summary: "路透 12 月 2 日獨家披露，因應美國上月收緊中國企業租用東南亞等海外資料中心 NVIDIA 算力，騰訊、阿里巴巴與字節跳動正將部分 2027 年預算轉向國產晶片（騰訊原訂至少 300 億人民幣預算最高擬移轉一半，燧原科技股價應聲飆漲 20%）。同日美司法部（DOJ）被爆已向 NVIDIA 發出刑事走私案證人傳票，而德法荷等歐盟多國貿易部長也聯手反對美國國會《MATCH 法案》域外管制 ASML。",
        category: "ai_semi",
        entities: ["NVIDIA", "華為 / 國產晶片", "ASML", "歐盟", "美國商務部 / DOJ"],
        analysis: {
          longTermImpact: "美國出口管制正從「實體晶片禁售」全面升級為「海外雲端算力封鎖＋走私刑事追訴＋盟友立法綁定」。此舉雖短期削弱中國尖端模型訓練速度，卻同時加速中國雲端巨頭在 2027 年資本支出中「結構性去美歐化」，為華為、平頭哥與燧原創造龐大內需練兵場；另一方面，美國若以《MATCH 法案》單邊施壓荷蘭與德國供應鏈（ASML、Zeiss、Trumpf），恐在跨大西洋科技聯盟內部埋下長遠信任裂痕。",
          perspectives: {
            industry: "騰訊預期仍以華為作為 2027 年最大國產晶片來源，並加碼投資標的燧原；阿里擴大自研平頭哥（T-Head），字節跳動同步加碼自研與寒武紀。業界主管坦言國產晶片短期恐拖慢前沿模型迭代速度且難以保證追平 NVIDIA，但對海外算力斷供的合規風險已無法忽視。歐洲設備巨頭 Zeiss 亦警告美國域外管制將對歐洲高科技業者施加不成比例負擔並打亂全球供應鏈。",
            policy: "美國司法部雖將 NVIDIA 列為「證人」而非調查目標（聚焦 Megaspeed 133 億美元合約與 Super Micro 疑似轉運流向），且商務部長 Howard Lutnick 同意赴參院銀行委員會作證，但國會壓力持續升高。歐盟貿易執委 Maroš Šefčovič 則公開反擊，強調「盟友間的出口管制必須協商，而非強加」，荷蘭國會議員直指《MATCH 法案》對 ASML 與荷蘭經濟具毀滅性。",
            market: "資本市場迅速重估供應鏈贏家與風險溢價：消息曝光後中國國產晶片商燧原科技（Enflame）股價急漲 20%；反觀美股 12 月 2 日受管制與作證餘波拖累，NVIDIA 股價收跌 3%，連帶壓抑那斯達克指數走弱 0.4%。"
          }
        },
        sources: [
          { name: "Reuters（中企轉向國產晶片）", url: "https://www.investing.com/news/stock-market-news/exclusivetencent-alibaba-and-bytedance-shift-nvidia-budgets-to-domestic-chips-after-us-curbs-sources-say-5060309" },
          { name: "Reuters（DOJ 傳喚 NVIDIA）", url: "https://www.investing.com/news/stock-market-news/us-doj-sends-subpoenas-to-nvidia-for-help-in-chip-smuggling-probes-bloomberg-news-reports-5060216" },
          { name: "POLITICO / Xinhua（歐盟反對 MATCH 法案）", url: "https://english.news.cn/20261202/ae4f5f5d830d4b68a2b01ef32541cc58/c.html" }
        ]
      },
      {
        rank: 2,
        title: "AI 記憶體瓶頸與先進製程現實考驗：Tesla 取消車用 AI4.5 晶片，日本 Rapidus 高階 AI 晶片量產延至 2028 財年",
        summary: "路透引述《The Information》於 12 月 3 日報導，Tesla 因開發遭遇記憶體頻寬不足與成本飆升，正式取消原訂用於自動駕駛的 AI4.5 晶片，改評估將原設計給機器人與資料中心的 AI5／AI6 降規改裝上車。同日日經亞洲揭露，日本晶圓代工國家隊 Rapidus 因先進製程技術難題，將高階 AI 晶片全面量產延後至 2028 財年，先從基礎製程站穩腳步。",
        category: "global_tech",
        entities: ["Tesla", "Rapidus", "TSMC", "OpenAI", "SpaceX"],
        analysis: {
          longTermImpact: "兩起事件共同揭示 2026 年底全球科技業的核心結構瓶頸：第一，AI 資料中心對高頻寬記憶體（HBM／DRAM）的龐大吸納效應，正推升全產業記憶體價格並實質擠壓車用與邊緣 AI 裝置的硬體路線圖；第二，先進邏輯製程的良率與封裝門檻極高，Rapidus 延後至 2028 財年與 Tesla Terafab 鎖定 2028 年 Q3 量產，意味未來兩年內台積電（TSMC）在高階 AI 晶片代工的獨占地位幾乎無可撼動。",
          perspectives: {
            industry: "Musk 早在 11 月即因記憶體成本與頻寬受限把 AI4.5 從 32GB 砍至 24GB，最終仍無法滿足資料吞吐需求而果斷止損；若轉向改裝 AI5／AI6，必須重新解決車規功耗與散熱限制。同時軟體生態也出現務實妥協：OpenAI 12 月 3 日撤回原先切斷 SpaceX 旗下 Grok Build（原 Cursor）模型存取的計畫，續約供應 GPT-6 Astra／Sol 6.2，顯示硬體與算力成本高企下，平台方更看重開發者通路變現。",
            policy: "Rapidus 是日本政府投入巨額補貼推動半導體復興與供應鏈自主的旗艦計畫，高階 AI 晶片量產推遲反映各國以政策補貼「彎道超車」先進製程的工程現實，短期內日美歐仍高度仰賴台灣先進代工產能與美韓記憶體供應。",
            market: "記憶體供需吃緊持續強化記憶體原廠定價權，但對下游終端與自研晶片車廠構成毛利與時程壓力；先進代工競爭對手量產遞延，則進一步鞏固台積電在 2027–2028 年高階 AI 晶片訂單能見度與定價能力。"
          }
        },
        sources: [
          { name: "Reuters / The Information（Tesla 取消 AI4.5）", url: "https://www.investing.com/news/stock-market-news/tesla-scraps-ai45-chip-over-memory-bandwidth-issues-the-information-reports-5062978" },
          { name: "Nikkei Asia（Rapidus 延後量產）", url: "https://asia.nikkei.com/business/tech/semiconductors/japan-s-rapidus-to-postpone-mass-production-of-high-end-ai-chips" },
          { name: "Reuters（OpenAI 續約 SpaceX Grok Build）", url: "https://www.investing.com/news/stock-market-news/openai-reverses-plan-to-cut-spacexowned-grok-build-access-to-its-models-5063024" }
        ]
      },
      {
        rank: 3,
        title: "荷姆茲海峽危機升級與能源供應警報：伊朗威脅封鎖波斯灣出口、油輪連環觸雷，布蘭特原油連三日站上 95 美元",
        summary: "美以對伊朗戰事邁入第九個月，川普表態不再尋求與德黑蘭達成協議，美財長 Scott Bessent 12 月 2 日宣稱「Operation Economic Outcast」封鎖行動已癱瘓伊朗石油貿易。伊朗國會議長強硬警告若封鎖不止「波斯灣無人能出口石油」，伊朗革命衛隊並稱多艘油輪在荷姆茲海峽觸雷起火，沙烏地聯軍亦在利雅德上空攔截胡塞巡弋飛彈。布蘭特原油 12 月 3 日連三日走升至 95.37 美元。",
        category: "geopolitics",
        entities: ["荷姆茲海峽", "伊朗", "美國財政部", "沙烏地阿拉伯", "Santos / LNG"],
        analysis: {
          longTermImpact: "儘管 11 月經荷姆茲海峽的原油流量已透過美軍護航與阿曼沿岸船對船轉運回升至戰前逾 80%，但 11 月仍發生 21 起船隻遇襲（僅次於 10 月的 35 起紀錄），使「高航運保險與繞道成本」成為長期油價新地板。更關鍵的是，美國戰略石油儲備（SPR）11 月底已跌至 2.705 億桶、創 1982 年 8 月以來新低，削弱西方應對突發斷供的政策彈藥，並加速全球資本重估中東以外（如澳洲）能源資產的戰略溢價。",
          perspectives: {
            industry: "航運與上游油氣版圖加速重組：由於中東 LNG 貿易受戰事干擾，澳洲躍升全球第二大天然氣出口國，美沙背景的 MidOcean Energy 12 月 2 日以 16.9% 溢價斥資約 29.3 億美元買下澳洲 Santos 13.05% 股權成最大股東，凸顯亞太非中東 LNG 資產搶手程度。",
            policy: "華盛頓與德黑蘭陷入「不戰不和」的消耗僵局：美國透過海軍封鎖與制裁把伊朗 10 月通膨推高至近 89%（食品漲逾 112%）、貨幣貶破 300 萬里亞爾兌 1 美元；伊朗則試圖藉由攻擊海峽油輪與威脅區域能源設施，迫使華府承受高油價與盟友通膨的政治代價。另方面，俄軍空襲烏克蘭與美歐對衝突外溢的警戒，亦使全球安全資源更加捉襟見肘。",
            market: "截至 12 月 3 日 03:57 GMT，2 月布蘭特原油升至每桶 95.37 美元、1 月 WTI 報 87.06 美元，12 月以來日日收紅；雖美國 EIA 商業原油與成品油庫存意外增加暫時抑制暴漲幅度，但 Santos 單日盤中大漲 16.4% 創 2014 年來新高，反映能源地緣風險溢價正深度定價於資產價格中。"
          }
        },
        sources: [
          { name: "Reuters（油價連三日走升）", url: "https://www.investing.com/news/commodities-news/oil-rises-for-a-third-day-as-gulf-shipping-attacks-increase-supply-worries-5063084" },
          { name: "Al Jazeera / Reuters（伊朗威脅波斯灣出口）", url: "https://www.aljazeera.com/news/2026/12/2/iran-threatens-gulf-oil-exports-as-trump-says-hes-not-looking-for-a-deal" },
          { name: "Reuters（MidOcean 入股 Santos）", url: "https://www.investing.com/news/stock-market-news/us-lng-investor-midocean-spends-almost-3-billion-in-santos-share-buying-5060590" }
        ]
      },
      {
        rank: 4,
        title: "美中貨幣政策分歧擴大：路透調查 93 位經濟學家一致預測聯準會 12 月 9 日升息，美債破 5.05% 衝擊亞幣；人行宣示維持寬鬆並評估 AI 風險",
        summary: "路透 12 月 2 日最新調查顯示，全數 93 位受訪經濟學家一致預測聯準會（Fed）將於 12 月 9 日再度升息一碼至 4.00%–4.25%，近六成更預期 2027 年 Q1 續升。鷹派預期推動美國 10 年期公債殖利率突破 5.05%、美元指數創 19 個月新高，日圓貶破 161 觸發干預警戒、印尼盾創歷史新低。相對地，中國人民銀行行長潘功勝 12 月 3 日宣示維持寬鬆立場，並首度系統性警示海外 AI 投資過度依賴高風險借貸與影子銀行的金融風險。",
        category: "macro",
        entities: ["Fed", "中國人行（PBOC）", "美債 / 美元", "日圓", "印尼盾"],
        analysis: {
          longTermImpact: "美國受關稅與中東戰爭油價衝擊，PCE 通膨回升至 3.8%（接近目標兩倍），迫使 Fed 重啟升息循環，在美國「實質利率接近零」的背景下，2027 年高利率環境恐遠比市場原預期持久。美債站上 5% 將墊高全球無風險利率基準、壓縮高估值科技股與新興市場流動性；而美緊（抗通膨）與中鬆（護科技創新與穩成長）的政策背離，將持續放大亞太匯市波動與跨境資本再配置。",
          perspectives: {
            industry: "高利率環境直接考驗 AI 巨頭的資本支出融資模式。潘功勝點出關鍵結構差異：部分國家 AI 建設高度仰賴高風險債務與影子銀行，大型 AI 企業甚至變相成為對中小企業放貸的「準金融機構」；相較之下，他強調中國領先 AI 模型商以股權融資為主，財務槓桿風險較低。企業端在 5% 債息環境下，將更嚴格檢視 AI 投資回報率（ROI）。",
            policy: "生活成本上漲已成為剛結束美國期中選舉（民主黨奪回參眾兩院多數）的決定性議題，加重 Fed 抗通膨的政治與公信力壓力。市場雖已定價 2027 年中前再升息三碼，但多數不認同理事 Waller 提出的單次 50 bps 激進升息。亞洲央行普遍陷入兩難：南韓央行警告核心通膨仍近 3%，日本面臨日圓破 161 的匯市干預壓力，印尼央行則被迫擴大外匯干預捍衛印尼盾。",
            market: "美國 10 年期公債殖利率跳升 13 bps 至 5.05%（近兩週首度破 5%），美元指數連漲五日至 104.72（2025 年 3 月來最高），美元兌日圓升破 161.00、印尼盾測試 18,400 歷史低點。12 月 2 日美股出現類股輪動：道瓊漲 0.6%、醫療保健漲 1.7%，科技與通訊服務承壓（那斯達克跌 0.4%、Alphabet 跌 2.8%、NVIDIA 跌 3%），黃金則在避險與實質利率拉鋸下震盪。"
          }
        },
        sources: [
          { name: "Reuters Poll（Fed 12 月升息調查）", url: "https://d2233.cms.socastsrm.com/2026/12/02/fed-to-raise-interest-rates-this-month-and-again-early-next-year-reuters-poll/" },
          { name: "Reuters Trading Day（股匯債收盤）", url: "https://www.investing.com/news/economy-news/trading-day-ai-nerves-dollars-verve-5062744" },
          { name: "Reuters（中國人行行長談 AI 與政策）", url: "https://www.investing.com/news/economy-news/chinas-central-bank-to-assess-ai-impact-keep-policy-supportive-governor-says-5063096" }
        ]
      },
      {
        rank: 5,
        title: "AI 耗電潮倒逼能源體制重構：美國眾議院通過跨黨派能源審批改革法案（資料中心自付電網升級）、日本引導算力赴電力充裕區、核電 80 年延役加速",
        summary: "美國眾議院以 249 對 176 票通過參議院先前過關的跨黨派能源審批改革法案並送交川普總統簽署：法案限縮《國家環境政策法》（NEPA）與《清潔水法》審查及訴訟期限、擴大聯邦跨州輸電權限、保護既有綠能許可，並納入關鍵條款要求 AI 資料中心自行支付電網升級成本。同日美國 Duke Energy 申請 Brunswick 核電廠延役 20 年至 80 年壽命，日本亦宣布引導資料中心進駐電力充裕區並鬆綁儲能供電規範。",
        category: "climate_energy",
        entities: ["美國國會", "AI 資料中心", "Duke Energy / 核電", "日本政府", "電網與儲能"],
        analysis: {
          longTermImpact: "這是美國多年來最具歷史意義的能源基建立法，標誌各國氣候與能源政策正式進入「AI 電力安全優先」新階段。短期內加速輸電線、核電延役與氣電／綠能併網，有望紓解 AI 算力擴張卡在電網排隊的瓶頸；但「資料中心自付電網升級費」一旦由 FERC 落地成細則，將重寫超大規模雲端商（hyperscalers）的資本支出結構，並加速算力選址向電力充裕與核能基載地區集中（如日本政策方向與歐美核電延役潮）。",
          perspectives: {
            industry: "法案罕見獲得化石燃料業、大型再生能源公會與 AFL-CIO 工會跨陣營支持，因各方皆受困於冗長併網與訴訟延宕。電力公用事業積極鎖定無碳基載：服務 870 萬戶的 Duke Energy 繼 Oconee 與 Robinson 核電廠後，12 月 2 日再向 NRC 申請北卡 Brunswick 核電廠兩機組延役至 2054／2056 年，目標讓旗下全數 6 座核電廠邁向 80 年壽命；法國總統馬克宏同日亦表態協助荷蘭建置核電計畫。",
            policy: "法案在民主黨陣營內部引發顯著撕裂：46 名民主黨眾議員投下贊成票換取「保護已核發綠能許可」條款，但環保選民聯盟（LCV）等核心環團強烈反對，憂心削弱環境審查與原住民部落參與權、為天然氣管線鬆綁。川普簽署後，FERC 與內政部將展開細則訂定，預計引爆科技巨頭、公用事業與州政府間新一輪電網成本分攤遊說戰。",
            market: "輸電設備商、電網工程承包商、大型儲能系統與既有核電運營商成為明確結構受惠者；相對地，對高度仰賴公用電網補貼的 AI 資料中心開發商而言，未來自建電源（如燃料電池、核電 PPA）與分攤電網升級資本支出將成為標配成本。"
          }
        },
        sources: [
          { name: "Pivot News / Axios（美國跨黨派能源審批法案）", url: "https://pivotnews.ai/energy/house-passes-bipartisan-permitting-bill-sending-energy" },
          { name: "OilPrice.com（Duke Energy 核電延役 20 年）", url: "https://oilprice.com/Company-News/Duke-Energy-Seeks-20-Year-Extension-for-Brunswick-Nuclear-Plant.html" },
          { name: "Arab News JP / AFP（日本引導資料中心至電力充裕區）", url: "https://www.arabnews.jp/en/business/japan-to-steer-data-centres-to-power-rich-sites-to-meet-rising-demand-3001727" }
        ]
      }
    ]
  }
];
