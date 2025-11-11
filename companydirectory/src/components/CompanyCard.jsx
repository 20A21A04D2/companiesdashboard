import React,{useState} from "react";
import { Building2, MapPin, Briefcase, Users, Calendar } from "lucide-react";
const CompanyCard = ({ company, searchTerm }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const highlightText = (text) => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, i) => 
      regex.test(part) ? (
        <mark key={i} className="bg-gradient-to-r from-yellow-200 to-yellow-300 px-1 rounded font-semibold">{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
      
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${company.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
      
      <div className="absolute top-4 right-4 text-4xl transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
        {company.icon}
      </div>
      
      <div className="relative">
        <div className="flex items-start gap-3 mb-4">
          <div className={`bg-gradient-to-br ${company.color} p-3 rounded-xl shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}>
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
              {highlightText(company.name)}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-purple-500" />
              <span>{company.location}</span>
            </div>
          </div>
        </div>
        
        <p className="text-gray-700 text-sm mb-5 line-clamp-2 leading-relaxed">
          {company.description}
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${company.color} text-white rounded-full text-xs font-bold shadow-md`}>
              <Briefcase className="w-3.5 h-3.5" />
              {company.industry}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-gray-600">
              <Users className="w-4 h-4 text-blue-500" />
              <span className="font-semibold">{company.employees}</span> employees
            </div>
            <div className="flex items-center gap-1.5 text-gray-600">
              <Calendar className="w-4 h-4 text-green-500" />
              <span className="font-semibold">Est. {company.founded}</span>
            </div>
          </div>
        </div>

        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${company.color} transform origin-left transition-transform duration-500 ${isHovered ? 'scale-x-100' : 'scale-x-0'}`}></div>
      </div>
    </div>
  );
};
export default CompanyCard;