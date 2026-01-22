import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Calendar, ChevronRight } from 'lucide-react';
import { aboTypes } from '../utils/testData';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const History = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem('abo_history');
        if (saved) {
            try {
                setHistory(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse history', e);
            }
        }
    }, []);

    const clearHistory = () => {
        if (window.confirm('确定要清空所有历史记录吗？')) {
            localStorage.removeItem('abo_history');
            setHistory([]);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="max-w-2xl mx-auto py-8 px-4 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-900">历史记录</h1>
                {history.length > 0 && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearHistory}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                        <Trash2 size={16} className="mr-2" />
                        清空记录
                    </Button>
                )}
            </div>

            {history.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 mb-4">
                        <Calendar size={32} />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">暂无测试记录</h3>
                    <p className="text-text-secondary mb-6">您还没有进行过任何测试</p>
                    <Button onClick={() => navigate('/test')}>开始测试</Button>
                </div>
            ) : (
                <div className="grid gap-4">
                    {history.map((item) => {
                        const aboType = aboTypes[item.result.resultType];
                        return (
                            <Card
                                key={item.id}
                                className="cursor-pointer hover:border-primary/30 group"
                                onClick={() => navigate('/result', { state: { result: item.result } })}
                            >
                                <CardContent className="p-5 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full ${aboType.color?.split(' ')[0] || 'bg-primary'} text-white flex items-center justify-center font-bold text-lg`}>
                                            {item.result.resultType[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{aboType.name} ({item.result.resultType})</h4>
                                            <div className="flex items-center text-xs text-text-secondary mt-1">
                                                <Calendar size={12} className="mr-1" />
                                                {formatDate(item.date)}
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="text-gray-300 group-hover:text-primary transition-colors" />
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default History;
