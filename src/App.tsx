import React, { useState } from "react";
import {
  Home,
  BookOpen,
  Leaf,
  BarChart2,
  ChevronRight,
  Globe,
  ArrowRight,
} from "lucide-react";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState("AI工具");

  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <h1 className="text-2xl font-semibold text-gray-800">我的AI空间</h1>
        <Leaf className="text-green-600" size={28} />
      </header>

      <nav className="flex justify-around px-4 py-3 bg-white shadow-sm sticky top-0 z-50">
        {["AI工具", "学术研究", "日常使用"].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentPage === tab
                ? "bg-black text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={() => setCurrentPage(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main className="px-6 py-4 space-y-6">
        {currentPage === "AI工具" && <AIPage />}
        {currentPage === "学术研究" && <ResearchPage />}
        {currentPage === "日常使用" && <DailyPage />}
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md">
        <div className="flex justify-around py-3">
          {[Home, BookOpen, Globe, BarChart2].map((Icon, index) => (
            <Icon key={index} size={26} className="text-gray-600" />
          ))}
        </div>
      </footer>
    </div>
  );
};

const AIPage = () => {
  const tools = [
    { title: "学习神器 GPT Tools", desc: "提供各种模型选择、生成文本、创作写作等技能。" },
    { title: "视觉识别 VLM", desc: "上传图片即可获得分析，适合工作记录和创意灵感。" },
    { title: "全能问答 Copilot", desc: "适合日常问答与工具整合，提高工作效率。" },
  ];
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">精选工具</h2>
      <div className="space-y-3">
        {tools.map((tool, i) => <Card key={i} title={tool.title} desc={tool.desc} />)}
      </div>
    </section>
  );
};

const ResearchPage = () => {
  const items = [
    { title: "论文阅读助手", desc: "自动总结论文、提取关键点，提高阅读效率。" },
    { title: "学术搜索与翻译", desc: "轻松搜索文献，并支持中英文快速转换。" },
  ];
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">科研强化工具</h2>
      <div className="space-y-3">
        {items.map((item, i) => <Card key={i} title={item.title} desc={item.desc} />)}
      </div>
    </section>
  );
};

const DailyPage = () => {
  const items = [
    { title: "生活问答助手", desc: "做饭、旅行、决策……AI帮你提供最优方案。" },
    { title: "健康建议", desc: "搭配饮食、锻炼计划等个性化指导。" },
  ];
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">生活助手推荐</h2>
      <div className="space-y-3">
        {items.map((item, i) => <Card key={i} title={item.title} desc={item.desc} />)}
      </div>
    </section>
  );
};

const Card = ({ title, desc }: { title: string; desc: string }) => (
  <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
    <div>
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">{desc}</p>
    </div>
    <ChevronRight size={22} className="text-gray-400" />
  </div>
);

export default App;
