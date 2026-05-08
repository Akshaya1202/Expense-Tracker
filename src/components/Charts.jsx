import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
  } from "recharts";
  
  const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];
  
  export default function Charts({ expenses = [] }) {
    const categoryData = Object.values(
      expenses.reduce((acc, exp) => {
        const category = exp.category || "Other";
  
        if (!acc[category]) {
          acc[category] = { name: category, value: 0, fill: COLORS[Object.keys(acc).length % COLORS.length],};
        }
  
        acc[category].value += Number(exp.amount || 0);
  
        return acc;
      }, {})
    );
  
    if (categoryData.length === 0) {
      return (
        <div className="text-zinc-400 text-center mt-6">
          No data to display
        </div>
      );
    }
  
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        
        {/* Bar Chart */}
        <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4 h-[280px]">
          <h3 className="text-zinc-100 text-sm mb-2">
            Category Spend (Bar)
          </h3>
  
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={categoryData} accessibilityLayer={false}>
              <XAxis dataKey="name" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              {/* <Tooltip /> */}
              <Bar
                dataKey="value"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
                activeBar={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
  
        {/* Pie Chart */}
        <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4 h-[280px]">
          <h3 className="text-zinc-100 text-sm mb-2">
            Category Distribution
          </h3>
  
          <ResponsiveContainer width="100%" height="90%">
            <PieChart accessibilityLayer={false}>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                label
                fill="#6366f1"
                activeIndex={-1}
                stroke="none"
              >
              </Pie>
              {/* <Tooltip /> */}
            </PieChart>
          </ResponsiveContainer>
        </div>
  
      </div>
    );
  }