// 每日排程自動新增的日報資料（最新一期請插入陣列最上方）
// 每期結構範例：
// {
//   date: "YYYY-MM-DD",
//   weekday: "週X",
//   window: "MM/DD – MM/DD",
//   headline: "本日一句重點摘要",
//   digests: [{ label: "AI Weekly MM/DD", url: "https://..." }],
//   items: [
//     {
//       rank: 1,
//       title: "新聞標題",
//       summary: "詳細摘要",
//       category: "models" | "agents" | "infra" | "policy" | "biz",
//       entities: ["OpenAI", "Anthropic", "Google", "NVIDIA", "Meta", "SpaceX / xAI", "Amazon / AWS", "Microsoft", "Open Source"],
//       sources: [{ name: "來源名稱", url: "https://..." }]
//     }
//   ]
// }
window.AI_NEWS_DAILY = [
];
