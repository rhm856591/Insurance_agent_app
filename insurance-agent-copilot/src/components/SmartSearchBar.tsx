import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchSuggestion {
  id: string;
  name: string;
  policyNumber?: string;
  phone?: string;
  email?: string;
  matchType: 'name' | 'policy' | 'phone' | 'email' | 'pan' | 'dob';
  matchText: string;
}

interface SmartSearchBarProps {
  onSearch: (query: string) => void;
  onSelectCustomer?: (customerId: string) => void;
  customers: any[];
  placeholder?: string;
}

export default function SmartSearchBar({ 
  onSearch, 
  onSelectCustomer, 
  customers,
  placeholder = "Search by name, policy, mobile, email, PAN, DOB..." 
}: SmartSearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const searchQuery = query.toLowerCase();
    const matches: SearchSuggestion[] = [];

    customers.forEach(customer => {
      // Search by name
      if (customer.name.toLowerCase().includes(searchQuery)) {
        matches.push({
          id: customer.id,
          name: customer.name,
          policyNumber: customer.policyNumber,
          phone: customer.phone,
          email: customer.email,
          matchType: 'name',
          matchText: customer.name
        });
      }

      // Search by policy number
      if (customer.policyNumber?.toLowerCase().includes(searchQuery)) {
        matches.push({
          id: customer.id,
          name: customer.name,
          policyNumber: customer.policyNumber,
          phone: customer.phone,
          email: customer.email,
          matchType: 'policy',
          matchText: customer.policyNumber
        });
      }

      // Search by phone (last 4 digits or full)
      const phoneDigits = customer.phone.replace(/\D/g, '');
      if (phoneDigits.includes(searchQuery.replace(/\D/g, ''))) {
        matches.push({
          id: customer.id,
          name: customer.name,
          policyNumber: customer.policyNumber,
          phone: customer.phone,
          email: customer.email,
          matchType: 'phone',
          matchText: `****${phoneDigits.slice(-4)}`
        });
      }

      // Search by email
      if (customer.email.toLowerCase().includes(searchQuery)) {
        matches.push({
          id: customer.id,
          name: customer.name,
          policyNumber: customer.policyNumber,
          phone: customer.phone,
          email: customer.email,
          matchType: 'email',
          matchText: customer.email
        });
      }

      // Search by PAN
      if (customer.enrichment?.pan?.toLowerCase().includes(searchQuery)) {
        matches.push({
          id: customer.id,
          name: customer.name,
          policyNumber: customer.policyNumber,
          phone: customer.phone,
          email: customer.email,
          matchType: 'pan',
          matchText: `****${customer.enrichment.pan.slice(-4)}`
        });
      }

      // Search by DOB (if exists)
      if (customer.dateOfBirth?.includes(searchQuery)) {
        matches.push({
          id: customer.id,
          name: customer.name,
          policyNumber: customer.policyNumber,
          phone: customer.phone,
          email: customer.email,
          matchType: 'dob',
          matchText: customer.dateOfBirth
        });
      }
    });

    // Remove duplicates and limit to 5 suggestions
    const uniqueMatches = matches.filter((match, index, self) =>
      index === self.findIndex(m => m.id === match.id && m.matchType === match.matchType)
    ).slice(0, 5);

    setSuggestions(uniqueMatches);
    setShowSuggestions(uniqueMatches.length > 0);
  }, [query, customers]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelectSuggestion(suggestions[selectedIndex]);
        } else {
          onSearch(query);
          setShowSuggestions(false);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleSelectSuggestion = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.name);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    onSearch(suggestion.name);
    if (onSelectCustomer) {
      onSelectCustomer(suggestion.id);
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    onSearch('');
    inputRef.current?.focus();
  };

  const getMatchTypeLabel = (type: string) => {
    switch (type) {
      case 'name': return 'Name';
      case 'policy': return 'Policy';
      case 'phone': return 'Phone';
      case 'email': return 'Email';
      case 'pan': return 'PAN';
      case 'dob': return 'DOB';
      default: return '';
    }
  };

  const getMatchTypeColor = (type: string) => {
    switch (type) {
      case 'name': return 'bg-primary/20 text-primary';
      case 'policy': return 'bg-blue-500/20 text-blue-400';
      case 'phone': return 'bg-green-500/20 text-green-400';
      case 'email': return 'bg-purple-500/20 text-purple-400';
      case 'pan': return 'bg-orange-500/20 text-orange-400';
      case 'dob': return 'bg-pink-500/20 text-pink-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder={placeholder}
          className="w-full glass-effect rounded-xl pl-12 pr-12 py-2.5 text-primary-content placeholder-gray-500 outline-none focus:ring-2 focus:ring-primary/50 text-sm"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-primary-content transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* AI Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            ref={suggestionsRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 glass-effect rounded-xl overflow-hidden z-50 border border-dark-border"
          >
            <div className="p-2 border-b border-dark-border">
              <div className="flex items-center gap-2 text-xs text-secondary-content">
                <span className="text-primary">✨</span>
                <span>AI Smart Search - Did you mean:</span>
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={`${suggestion.id}-${suggestion.matchType}`}
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className={`
                    w-full px-4 py-3 text-left hover:bg-dark-hover transition-colors
                    ${index === selectedIndex ? 'bg-dark-hover' : ''}
                  `}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-primary-content truncate">
                          {suggestion.name}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${getMatchTypeColor(suggestion.matchType)}`}>
                          {getMatchTypeLabel(suggestion.matchType)}
                        </span>
                      </div>
                      <div className="text-xs text-secondary-content">
                        {suggestion.matchType === 'name' && suggestion.policyNumber && (
                          <span>Policy: {suggestion.policyNumber}</span>
                        )}
                        {suggestion.matchType === 'policy' && (
                          <span>Policy: {suggestion.matchText}</span>
                        )}
                        {suggestion.matchType === 'phone' && (
                          <span>Phone: {suggestion.matchText}</span>
                        )}
                        {suggestion.matchType === 'email' && (
                          <span className="truncate block">{suggestion.matchText}</span>
                        )}
                        {suggestion.matchType === 'pan' && (
                          <span>PAN: {suggestion.matchText}</span>
                        )}
                        {suggestion.matchType === 'dob' && (
                          <span>DOB: {suggestion.matchText}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-[10px] text-gray-500">
                      {suggestion.policyNumber && suggestion.matchType !== 'policy' && (
                        <div>{suggestion.policyNumber}</div>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
