import React, { useState } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { RotateCcw, Share2, Swords, Leaf, Heart, ChevronDown, ChevronUp, ScrollText } from 'lucide-react';
import { aboTypes } from '../utils/testData';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

// 获取对应的图标组件
const getTypeIcon = (iconName) => {
  const iconClass = "w-12 h-12 text-white";
  switch (iconName) {
    case 'swords':
      return <Swords className={iconClass} />;
    case 'leaf':
      return <Leaf className={iconClass} />;
    case 'heart':
      return <Heart className={iconClass} />;
    default:
      return <Heart className={iconClass} />;
  }
};

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result } = location.state || {};
  const [isExpanded, setIsExpanded] = useState(false);

  if (!result) {
    return <Navigate to="/" replace />;
  }

  const aboType = aboTypes[result.resultType];

  return (
    <div className="max-w-2xl mx-auto py-6 px-4 animate-in slide-in-from-bottom-8 fade-in duration-700">
      {/* 主要结果卡片 */}
      <Card className="mb-4 overflow-hidden border-2 border-pink-100">
        <div className="relative bg-gradient-to-br from-pink-50 via-white to-purple-50 p-8 text-center">
          {/* 装饰性背景元素 */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-purple-200/30 to-transparent rounded-full translate-x-1/2 translate-y-1/2"></div>

          {/* 图标 */}
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${aboType.color} shadow-lg shadow-pink-500/20 mb-5`}>
            {getTypeIcon(aboType.icon)}
          </div>

          {/* 标题 */}
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-600 mb-4">
            {aboType.name}
          </h1>

          {/* 信息素标签 */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white text-sm font-medium mb-5 shadow-sm">
            信息素：{aboType.pheromone}
          </div>

          {/* 特质口号按钮 */}
          <div className="mt-2">
            <div className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 text-amber-900 font-bold text-lg shadow-lg shadow-amber-400/30 border border-amber-300">
              {aboType.slogan}
            </div>
          </div>
        </div>
      </Card>

      {/* 鉴定详情卡片 */}
      <Card className="mb-6 border-2 border-pink-100">
        <CardContent className="p-0">
          {/* 标题栏 */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <ScrollText className="w-5 h-5 text-pink-500" />
              <span className="font-bold text-gray-800">鉴定详情</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              <span>{isExpanded ? '收起' : '展开'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </button>

          {/* 详情内容 */}
          <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[800px]' : 'max-h-32'}`}>
            <div className="px-4 pb-4">
              <p className="text-gray-600 leading-relaxed text-sm">
                {aboType.description}
              </p>
              {isExpanded && aboType.detailedDesc && (
                <p className="text-gray-600 leading-relaxed text-sm mt-3">
                  {aboType.detailedDesc}
                </p>
              )}
            </div>
          </div>

          {/* 渐变遮罩（未展开时） */}
          {!isExpanded && (
            <div className="h-8 bg-gradient-to-t from-white to-transparent -mt-8 relative pointer-events-none"></div>
          )}
        </CardContent>
      </Card>

      {/* 性格特质与理想配对 */}
      <Card className="mb-6 border-2 border-pink-100">
        <CardContent className="p-5">
          <div className="grid md:grid-cols-2 gap-6">
            {/* 性格特质 */}
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-1 h-5 bg-gradient-to-b from-pink-500 to-rose-500 rounded-full mr-2"></span>
                性格特质
              </h3>
              <div className="flex flex-wrap gap-2">
                {aboType.traits.map((trait, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gradient-to-r from-pink-50 to-rose-50 text-pink-700 rounded-lg text-sm font-medium border border-pink-100"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* 理想配对 */}
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-2"></span>
                理想配对
              </h3>
              <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100 text-purple-800 font-medium flex items-center gap-2">
                <span className="text-lg">💕</span>
                最佳伴侣：{aboType.idealMatch}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 操作按钮 */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          onClick={() => navigate('/test')}
          className="shadow-lg shadow-primary/20"
        >
          <RotateCcw className="mr-2 w-4 h-4" /> 重新测试
        </Button>
        <Button variant="outline" onClick={() => {
          if (window.miaoda && window.miaoda.share) {
            window.miaoda.share({
              title: `我的ABO人格是${aboType.name}！`,
              desc: aboType.description,
            });
          } else {
            alert('分享功能暂不可用');
          }
        }}>
          <Share2 className="mr-2 w-4 h-4" /> 分享结果
        </Button>
      </div>
    </div>
  );
};

export default Result;
