import React from 'react';

interface Category {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange
}) => {
  return (
<div className="bg-rose-50 py-6 border-b border-gold-200 animate-fade-in">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center space-x-1 overflow-x-auto pb-2">
      {categories.map((category, index) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 transform hover:scale-105 hover:shadow-md animate-slide-up ${
            selectedCategory === category.id
              ? 'bg-gradient-to-r from-gold-200 to-rose-200 text-midnight shadow-lg border border-gold-300'
              : 'bg-alabaster text-rose-700 hover:bg-gradient-to-r hover:from-gold-200 hover:to-rose-200 hover:text-midnight border border-rose-200 hover:border-gold-300'
          }`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {category.name}
        </button>
      ))}
    </div>
  </div>
</div>



  );
};

export default CategoryFilter;