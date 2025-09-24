import React from 'react';
import CategoryCard from './CategoryCard';
import { BookOpen, Bot, Ticket, MessageCircle, FileText, Settings } from 'lucide-react';

const CategoryGrid = () => {
  const categories = [
    {
      icon: <BookOpen size={24} className="text-white" />,
      iconBgColor: 'bg-orange-500',
      title: 'Getting Started',
      description: 'Everything you need to get started with DexKor.',
      articleCount: 13,
    },
    {
      icon: <Bot size={24} className="text-white" />,
      iconBgColor: 'bg-green-600',
      title: 'AI in DexKor',
      description: 'Learn how to set up and manage AI features in DexKor, including AI Agents, Copilot, Agentic AI, performance tracking, data sources, and admin controls to automate support, improve efficiency, and deliver smarter customer experiences.',
      articleCount: 13,
    },
    {
      icon: <Ticket size={24} className="text-white" />,
      iconBgColor: 'bg-lime-600',
      title: 'Working with Tickets',
      description: 'Learn about ticket views, filters, ticket actions, replying to tickets, notes, insights, and activity history.',
      articleCount: 88,
    },
    {
      icon: <MessageCircle size={24} className="text-white" />,
      iconBgColor: 'bg-purple-600',
      title: 'Working with Live Chat',
      description: 'Learn about Live Chat, which connects customers directly with agents on your website and social media platforms like Facebook Messenger and Instagram.',
      articleCount: 25,
    },
    {
      icon: <Bot size={24} className="text-white" />,
      iconBgColor: 'bg-green-600',
      title: 'AI in DexKor',
      description: 'Learn how to set up and manage AI features in DexKor, including AI Agents, Copilot, Agentic AI, performance tracking, data sources, and admin controls to automate support, improve efficiency, and deliver smarter customer experiences.',
      articleCount: 13,
    },
    {
      icon: <Ticket size={24} className="text-white" />,
      iconBgColor: 'bg-lime-600',
      title: 'Working with Tickets',
      description: 'Learn about ticket views, filters, ticket actions, replying to tickets, notes, insights, and activity history.',
      articleCount: 88,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <CategoryCard key={index} {...category} />
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;