import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  icon: React.ReactNode;
  iconBgColor: string;
  title: string;
  description: string;
  articleCount: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  icon,
  iconBgColor,
  title,
  description,
  articleCount,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:border-gray-300 cursor-pointer group">
      {/* Icon */}
      <div className={`w-12 h-12 ${iconBgColor} rounded-full flex items-center justify-center mb-4`}>
        {icon}
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center text-blue-600 text-sm font-medium group-hover:text-blue-700 transition-colors">
          <span>{articleCount} Articles</span>
          <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;