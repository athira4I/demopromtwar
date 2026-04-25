import { Trophy, Target, Flame, Brain, TrendingUp, Clock } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: "Learning Streak", value: "7 Days", icon: <Flame className="text-orange-500" />, bg: "bg-orange-50" },
    { label: "Concepts Mastered", value: "24", icon: <Brain className="text-purple-500" />, bg: "bg-purple-50" },
    { label: "Current Level", value: "Intermediate", icon: <Trophy className="text-yellow-500" />, bg: "bg-yellow-50" },
    { label: "Study Time", value: "12h 30m", icon: <Clock className="text-blue-500" />, bg: "bg-blue-50" },
  ];

  const recentTopics = [
    { name: "React Hooks", progress: 85, color: "bg-blue-500" },
    { name: "Node.js Basics", progress: 60, color: "bg-green-500" },
    { name: "MongoDB Aggregations", progress: 30, color: "bg-purple-500" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, Alex! 👋</h1>
        <p className="text-slate-500 mt-2">Here's your learning progress for today.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area (Mock) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Learning Activity</h2>
            <button className="text-sm font-medium text-primary-600 hover:text-primary-700">View Report</button>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {/* Mock Chart Bars */}
            {[40, 70, 45, 90, 65, 85, 100].map((height, i) => (
              <div key={i} className="w-full bg-slate-100 rounded-t-lg relative group">
                <div 
                  className="absolute bottom-0 w-full bg-primary-500 rounded-t-lg transition-all duration-500 group-hover:bg-primary-400"
                  style={{ height: `${height}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-sm text-slate-400 font-medium">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        {/* Focus Areas */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Target className="text-primary-500" />
            Current Focus
          </h2>
          
          <div className="space-y-6">
            {recentTopics.map((topic, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-slate-700">{topic.name}</span>
                  <span className="text-slate-500 text-sm">{topic.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className={`h-2.5 rounded-full ${topic.color}`} style={{ width: `${topic.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-8 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium py-3 rounded-xl transition-colors border border-slate-200">
            Start Next Lesson
          </button>
        </div>
      </div>
    </div>
  );
}
