import React from 'react';

const IncomeTrendChart = () => {
  const data = [
    { month: 'Jan', income: 3.5, momGrowth: 0 },
    { month: 'Feb', income: 4.8, momGrowth: 40 },
    { month: 'Mar', income: 6.8, momGrowth: 55 },
    { month: 'Apr', income: 3.2, momGrowth: -50 },
    { month: 'May', income: 5.0, momGrowth: 65 },
    { month: 'Jun', income: 0.5, momGrowth: -100 }
  ];

  const maxIncome = 8;

  return (
    <div className="w-full h-78 bg-white rounded-lg p-4">
      {/* Chart Container */}
      <div className="relative w-full h-64">
        {/* Y-axis labels - Income (Left) */}
        <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-xs text-grey-text">
          <span>$8k</span>
          <span>$6k</span>
          <span>$4k</span>
          <span>$2k</span>
          <span>$0k</span>
        </div>

        {/* Y-axis labels - Growth (Right) */}
        <div className="absolute right-0 top-0 bottom-8 w-8 flex flex-col justify-between text-xs text-grey-text">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
          <span>-50%</span>
          <span>-100%</span>
        </div>

        {/* Chart Area */}
        <div className="absolute left-8 right-8 top-0 bottom-8">
          {/* Grid Lines */}
          <div className="absolute inset-0">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="absolute w-full border-t border-gray-200"
                style={{ top: `${i * 25}%` }}
              />
            ))}
          </div>

          {/* Bars - Income */}
          <div className="absolute inset-0 flex items-end justify-between px-2">
            {data.map((item, index) => (
              <div key={index} className="flex flex-col items-center w-8">
                <div
                  className="w-4 bg-gradient-primary rounded-sm"
                  style={{ height: `${(item.income / maxIncome) * 100}%` }}
                />
              </div>
            ))}
          </div>

          {/* Line - Growth */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B4513" />
                <stop offset="100%" stopColor="#A0522D" />
              </linearGradient>
            </defs>
            <path
              d={`M ${8 + (data[0].month === 'Jan' ? 0 : 0)} ${100 - ((data[0].momGrowth + 100) / 200) * 100} 
                  L ${8 + 32} ${100 - ((data[1].momGrowth + 100) / 200) * 100}
                  L ${8 + 64} ${100 - ((data[2].momGrowth + 100) / 200) * 100}
                  L ${8 + 96} ${100 - ((data[3].momGrowth + 100) / 200) * 100}
                  L ${8 + 128} ${100 - ((data[4].momGrowth + 100) / 200) * 100}
                  L ${8 + 160} ${100 - ((data[5].momGrowth + 100) / 200) * 100}`}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              fill="none"
            />
            {/* Data points */}
            {data.map((item, index) => (
              <circle
                key={index}
                cx={8 + index * 32}
                cy={100 - ((item.momGrowth + 100) / 200) * 100}
                r="3"
                fill="#8B4513"
              />
            ))}
          </svg>
        </div>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-8 right-8 flex justify-between px-2">
          {data.map((item, index) => (
            <span key={index} className="text-xs text-grey-text">
              {item.month}
            </span>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center items-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-primary rounded-sm"></div>
          <span className="text-xs text-grey-text">income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-amber-800"></div>
          <div className="w-2 h-2 bg-amber-800 rounded-full"></div>
          <span className="text-xs text-grey-text">momGrowth</span>
        </div>
      </div>
    </div>
  );
};

export default IncomeTrendChart;
