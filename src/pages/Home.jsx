import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Crosshair, Sparkles, Heart, Zap, Shield, Users, Activity } from 'lucide-react';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Crosshair, title: '科学维度划分' },
    { icon: Sparkles, title: '12种精准结果' },
    { icon: Heart, title: '专属配对推荐' },
    { icon: Zap, title: '动态视觉体验' },
  ];

  const aboTypes = [
    {
      title: "Alpha 强者主导",
      desc: "天生的领导者，具有强烈的责任感和保护欲，善于在团队中发挥主导作用，拥有强大的信息素压迫力。",
      icon: Shield,
      color: "primary"
    },
    {
      title: "Beta 平衡中坚",
      desc: "平衡的协调者，不受信息素影响，具有优秀的沟通能力和适应性，是团队和谐的重要力量。",
      icon: Users,
      color: "green"
    },
    {
      title: "Omega 治愈依赖",
      desc: "敏感细腻的支持者，具有强烈的共情能力和创造力，注重情感和细节，拥有治愈人心的力量。",
      icon: Activity,
      color: "purple"
    }
  ];

  return (
    <div className="flex flex-col items-center pt-20 pb-16 px-4">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
          解锁你的<span className="text-primary">ABO人格密码</span>
        </h1>

        <p className="text-base md:text-lg text-gray-500 leading-relaxed mb-8 max-w-2xl mx-auto">
          ABO世界观源自奇幻设定，包含Alpha（强者主导）、Beta（平衡中坚）、Omega（治愈依赖）三类性别，结合生理性别可组合为12种独特人格。本测试通过30道深度题目，精准定位你的ABO性别，解锁专属信息素味道、性格特质与最佳配对！
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="xl"
            className="w-48"
            onClick={() => navigate('/test')}
          >
            开始测试
          </Button>
          <Button
            variant="outline"
            size="xl"
            className="w-48"
            onClick={() => navigate('/history')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            历史记录
          </Button>
        </div>
      </div>

      {/* 4 Feature Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mb-12">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="hover:scale-[1.02]">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-gray-800 text-sm">{feature.title}</h3>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ABO Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-4xl mb-8">
        {aboTypes.map((item, index) => {
          const Icon = item.icon;
          const colorMap = {
            primary: { bg: 'bg-primary/5', iconBg: 'bg-primary/10', text: 'text-primary' },
            green: { bg: 'bg-green-50', iconBg: 'bg-green-100', text: 'text-green-600' },
            purple: { bg: 'bg-purple-50', iconBg: 'bg-purple-100', text: 'text-purple-600' }
          };
          const colors = colorMap[item.color];

          return (
            <div key={index} className={`rounded-2xl p-6 ${colors.bg} border border-gray-100/50`}>
              <div className={`w-10 h-10 rounded-lg ${colors.iconBg} flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 ${colors.text}`} />
              </div>
              <h3 className={`font-bold mb-2 ${colors.text}`}>{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Test Info Card */}
      <Card className="w-full max-w-4xl">
        <CardContent className="p-6">
          <h3 className="font-bold text-gray-900 mb-2">测试说明</h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            通过30道精心设计的题目，获得超过7个维度的详细性格分析报告。测试需要5-8分钟，但你将获得专业级的ABO人格洞察。
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500">
            <span className="flex items-center gap-1.5">
              <CheckIcon /> 深度性格分析
            </span>
            <span className="flex items-center gap-1.5">
              <CheckIcon /> 信息素味道解析
            </span>
            <span className="flex items-center gap-1.5">
              <CheckIcon /> 最佳配对推荐
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const CheckIcon = () => (
  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

export default Home;
