import { useState } from 'react'
import './App.css'

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  
  // 题目数据
  const problemData = {
    bambooLength: 100, // 竹竿长度 100cm (1米)
    aboveWater: 60,    // 出水面部分 60cm
    waterToTop: 20     // 水面到池口距离 20cm
  }

  // 计算结果
  const poolDepth = problemData.bambooLength - problemData.aboveWater + problemData.waterToTop

  const steps = [
    {
      title: "题目分析",
      content: "让我们先理解题目中的已知条件。",
      highlight: []
    },
    {
      title: "确定水下部分",
      content: `竹竿总长${problemData.bambooLength}cm，露出水面${problemData.aboveWater}cm，所以水下部分是 ${problemData.bambooLength} - ${problemData.aboveWater} = ${problemData.bambooLength - problemData.aboveWater}cm`,
      highlight: ["underwater"]
    },
    {
      title: "加上水面到池口的距离",
      content: `水下部分${problemData.bambooLength - problemData.aboveWater}cm 加上水面到池口的${problemData.waterToTop}cm，得到蓄水池深度：${problemData.bambooLength - problemData.aboveWater} + ${problemData.waterToTop} = ${poolDepth}cm`,
      highlight: ["total-depth"]
    },
    {
      title: "最终答案",
      content: `蓄水池的深度是 ${poolDepth}cm (${poolDepth/100}米)`,
      highlight: ["result"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">蓄水池深度测量问题</h1>
          <p className="text-lg text-gray-700">通过竹竿测量学习数学思维</p>
        </header>

        {/* 题目内容 */}
        <section className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">📖 题目</h2>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
            <p className="text-gray-700 leading-relaxed">
              用一根竹竿来测量蓄水池的深度。竹竿长1米，竖直插入水底，出水面60厘米。
              如果水面离池口有20厘米，蓄水池有多深？
            </p>
          </div>
          
          {/* 已知条件 */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center mb-2">
                <span className="text-2xl mr-2">🎋</span>
                <h3 className="font-semibold text-green-800">竹竿长度</h3>
              </div>
              <p className="text-2xl font-bold text-green-600">{problemData.bambooLength} cm</p>
              <p className="text-sm text-gray-600">(1米)</p>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="flex items-center mb-2">
                <span className="text-2xl mr-2">💧</span>
                <h3 className="font-semibold text-yellow-800">露出水面</h3>
              </div>
              <p className="text-2xl font-bold text-yellow-600">{problemData.aboveWater} cm</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center mb-2">
                <span className="text-2xl mr-2">🏊</span>
                <h3 className="font-semibold text-purple-800">水面到池口</h3>
              </div>
              <p className="text-2xl font-bold text-purple-600">{problemData.waterToTop} cm</p>
            </div>
          </div>
        </section>

        {/* 可视化演示 */}
        <section className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">🎨 可视化演示</h2>
          <div className="relative h-96 bg-gradient-to-b from-sky-200 to-blue-300 rounded-lg overflow-hidden">
            {/* 蓄水池容器 */}
            <div className="pool-container floating-animation">
              {/* 蓄水池墙壁 */}
              <div className="pool-wall">
                {/* 水 */}
                <div className="water"></div>
                
                {/* 竹竿 */}
                <div className="bamboo-stick">
                  {/* 水下部分 */}
                  <div className={`bamboo-underwater ${currentStep >= 1 ? 'step-highlight' : ''}`}></div>
                  
                  {/* 尺寸标注 */}
                  {/* 花括号指示器 */}
                  <div className="height-bracket bracket-above-water"></div>
                  {currentStep >= 1 && (
                    <div className="height-bracket bracket-underwater"></div>
                  )}
                  <div className={`height-bracket bracket-water-to-top ${currentStep >= 2 ? '' : 'opacity-30'}`}></div>
                  {currentStep >= 3 && (
                    <div className="height-bracket bracket-pool-depth"></div>
                  )}
                  
                  <div className="dimension-label label-above-water">
                    {problemData.aboveWater}cm
                  </div>
                  {currentStep >= 1 && (
                    <div className={`dimension-label label-underwater ${currentStep >= 1 ? 'step-highlight underwater-highlight' : ''}`}>
                      {problemData.bambooLength - problemData.aboveWater}cm
                    </div>
                  )}
                  <div className={`dimension-label label-water-to-top ${currentStep >= 2 ? 'step-highlight' : ''} ${currentStep >= 2 ? 'water-to-top-highlight' : ''}`}>
                    {problemData.waterToTop}cm
                  </div>
                  {currentStep >= 3 && (
                    <div className={`dimension-label label-pool-depth pool-depth-highlight`}>
                      {poolDepth}cm
                    </div>
                  )}
                </div>
                
                {/* 池口 */}
                <div className="pool-top"></div>
              </div>
            </div>
            
            {/* 图例 */}
            <div className="absolute top-4 left-4 bg-white bg-opacity-90 p-3 rounded-lg text-xs">
              <div className="flex items-center mb-1">
                <div className="w-3 h-3 bg-yellow-500 mr-2"></div>
                <span>竹竿</span>
              </div>
              <div className="flex items-center mb-1">
                <div className="w-3 h-3 bg-blue-400 mr-2"></div>
                <span>水</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-400 mr-2"></div>
                <span>蓄水池</span>
              </div>
            </div>
            
            {/* 动态提示 */}
            {currentStep === 1 && (
              <div className="absolute bottom-4 right-4 bg-yellow-100 border-l-4 border-yellow-400 p-3 rounded max-w-xs slide-in">
                <p className="text-sm font-semibold text-yellow-800">
                  💡 注意：水下部分 = 总长度 - 水上部分
                </p>
              </div>
            )}
            
            {currentStep === 2 && (
              <div className="absolute bottom-4 right-4 bg-purple-100 border-l-4 border-purple-400 p-3 rounded max-w-xs slide-in">
                <p className="text-sm font-semibold text-purple-800">
                  💡 深度 = 水下部分 + 水面到池口距离
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 解题步骤 */}
        <section className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">🧮 解题步骤</h2>
          
          {/* 步骤导航 */}
          <div className="flex flex-wrap gap-2 mb-6">
            {steps.map((step, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentStep === index
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                步骤 {index + 1}: {step.title}
              </button>
            ))}
          </div>
          
          {/* 当前步骤内容 */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              步骤 {currentStep + 1}: {steps[currentStep].title}
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              {steps[currentStep].content}
            </p>
          </div>
          
          {/* 导航按钮 */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
            >
              上一步
            </button>
            <button
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
            >
              下一步
            </button>
          </div>
        </section>

        {/* 最终答案 */}
        <section className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">✅ 最终答案</h2>
          <div className="text-center">
            <p className="text-3xl font-bold mb-2">{poolDepth} cm</p>
            <p className="text-xl">({poolDepth/100} 米)</p>
            <p className="mt-4 text-lg">蓄水池的深度是 {poolDepth} 厘米</p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App