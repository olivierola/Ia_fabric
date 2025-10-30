import React from 'react';

interface CardProps {
  title: string;
  value: string;
  icon: React.ElementType;
}

const Card: React.FC<CardProps> = ({ title, value, icon: Icon }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg flex items-center">
      <div className="bg-slate-700 p-3 rounded-full mr-4">
        <Icon className="h-6 w-6 text-indigo-400" />
      </div>
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default Card;
