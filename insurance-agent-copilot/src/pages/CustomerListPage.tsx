import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Filter, ArrowLeft, Grid, List, Zap, TrendingUp, AlertCircle, DollarSign, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import CustomerCard from '../components/CustomerCard';
import BottomNavigation from '../components/BottomNavigation';
import customersData from '../data/mock/customers.json';

type FilterType = 'all' | 'followup' | 'renewal' | 'high-value' | 'positive' | 'negative' | 'high-score' | 'payment-failure' | 'cross-sell' | 'up-sell' | 'hni';
type ViewMode = 'list' | 'heatmap' | 'table';

export default function CustomerListPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialFilter = (searchParams.get('filter') as FilterType) || 'all';
  
  const [activeFilter, setActiveFilter] = useState<FilterType>(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  const filters: { id: FilterType; label: string; count?: number; icon?: any }[] = [
    { id: 'all', label: 'All Customers' },
    { id: 'renewal', label: 'Renewals Due', count: customersData.filter(l => l.tags.includes('renewal-due')).length, icon: RefreshCw },
    { id: 'payment-failure', label: 'Payment Issues', count: customersData.filter(l => l.tags.includes('payment-failure')).length, icon: AlertCircle },
    { id: 'cross-sell', label: 'Cross-sell', count: customersData.filter(l => (l as any).crossSellOpportunities?.length > 0).length, icon: TrendingUp },
    { id: 'up-sell', label: 'Up-sell', count: customersData.filter(l => (l as any).upSellOpportunities?.length > 0).length, icon: DollarSign },
    { id: 'high-value', label: 'High Value', count: customersData.filter(l => l.tags.includes('high-value')).length },
    { id: 'hni', label: 'HNI', count: customersData.filter(l => (l as any).isHNI === true).length },
    { id: 'followup', label: 'Follow-up', count: customersData.filter(l => l.tags.includes('follow-up')).length },
    { id: 'high-score', label: 'High AI Score', count: customersData.filter(l => (l.aiPriority?.score || 0) >= 80).length },
  ];

  const filteredCustomers = useMemo(() => {
    let filtered = [...customersData];

    // Apply filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(lead => {
        switch (activeFilter) {
          case 'positive':
            return lead.sentiment?.label === 'positive';
          case 'negative':
            return lead.sentiment?.label === 'negative';
          case 'high-score':
            return (lead.aiPriority?.score || 0) >= 80;
          case 'followup':
            return lead.tags.includes('follow-up');
          case 'renewal':
            return lead.tags.includes('renewal-due');
          case 'high-value':
            return lead.tags.includes('high-value');
          case 'payment-failure':
            return lead.tags.includes('payment-failure');
          case 'cross-sell':
            return (lead as any).crossSellOpportunities?.length > 0;
          case 'up-sell':
            return (lead as any).upSellOpportunities?.length > 0;
          case 'hni':
            return (lead as any).isHNI === true;
          default:
            return true;
        }
      });
    }

    // Sort by AI priority score (highest first)
    filtered.sort((a, b) => {
      const scoreA = a.aiPriority?.score || 0;
      const scoreB = b.aiPriority?.score || 0;
      return scoreB - scoreA;
    });

    // Enhanced Smart Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(customer =>
        customer.name.toLowerCase().includes(query) ||
        customer.location.toLowerCase().includes(query) ||
        customer.tags.some(tag => tag.toLowerCase().includes(query)) ||
        customer.sentiment?.label.toLowerCase().includes(query) ||
        (customer as any).crossSellOpportunities?.some((product: string) => product.toLowerCase().includes(query)) ||
        (customer as any).upSellOpportunities?.some((product: string) => product.toLowerCase().includes(query)) ||
        (customer as any).policies?.[0]?.productName?.toLowerCase().includes(query) ||
        (customer as any).policies?.[0]?.policyNumber?.toLowerCase().includes(query) ||
        (query.includes('high') && (customer.aiPriority?.score || 0) >= 80) ||
        (query.includes('low') && (customer.aiPriority?.score || 0) < 50) ||
        (query.includes('urgent') && customer.aiPriority?.urgencyLevel === 'critical') ||
        (query.includes('hni') && (customer as any).isHNI === true)
      );
    }

    return filtered;
  }, [activeFilter, searchQuery]);

  const getHeatmapColor = (score: number) => {
    if (score >= 90) return 'bg-red-500';
    if (score >= 80) return 'bg-orange-500';
    if (score >= 70) return 'bg-yellow-500';
    if (score >= 60) return 'bg-blue-500';
    return 'bg-gray-500';
  };

  const maskPhone = (phone: string) => {
    // Show only last 4 digits
    return phone.replace(/(\+\d{2}-)?\d+(\d{4})/, '****$2');
  };

  const maskEmail = (email: string) => {
    const [name, domain] = email.split('@');
    return `${name.substring(0, 2)}***@${domain}`;
  };

  const maskPAN = (pan?: string) => {
    if (!pan) return 'N/A';
    // Mask first 8 characters, show last 4
    return `****${pan.slice(-4)}`;
  };

  const TableView = () => (
    <div className="glass-effect rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-dark-hover border-b border-dark-border">
            <tr>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Name</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Policy #</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Product</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Mobile</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Email</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">PAN</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Income</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Best Time</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">Tags</th>
              <th className="px-3 py-2 text-left text-secondary-content font-medium">AI Insight</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer, index) => (
              <motion.tr
                key={customer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.02 }}
                onClick={() => navigate(`/customers/${customer.id}`)}
                className="border-b border-dark-border hover:bg-dark-hover cursor-pointer transition-colors"
              >
                <td className="px-3 py-3">
                  <div className="font-medium text-primary-content">{customer.name}</div>
                  <div className="text-[10px] text-secondary-content">{customer.age} yrs</div>
                </td>
                <td className="px-3 py-3 text-primary-content">
                  {(customer as any).policyNumber || '-'}
                </td>
                <td className="px-3 py-3">
                  <div className="text-primary-content truncate max-w-[120px]">
                    {(customer as any).policies?.[0]?.productName || (customer as any).policies?.[0]?.policyType || '-'}
                  </div>
                  {(customer as any).policies && (customer as any).policies.length > 1 && (
                    <div className="text-[10px] text-secondary-content">+{(customer as any).policies.length - 1} more</div>
                  )}
                </td>
                <td className="px-3 py-3 text-primary-content font-mono text-[10px]">
                  {maskPhone(customer.phone)}
                </td>
                <td className="px-3 py-3 text-primary-content text-[10px] truncate max-w-[150px]">
                  {maskEmail(customer.email)}
                </td>
                <td className="px-3 py-3 text-primary-content font-mono text-[10px]">
                  {maskPAN((customer as any).enrichment?.pan)}
                </td>
                <td className="px-3 py-3 text-primary-content">
                  {(customer as any).enrichment?.income 
                    ? `₹${((customer as any).enrichment.income / 100000).toFixed(1)}L`
                    : '-'
                  }
                </td>
                <td className="px-3 py-3 text-primary-content">
                  {(customer as any).engagement?.preferredContactTime || '-'}
                </td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    {customer.tags.slice(0, 2).map((tag, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 bg-primary/20 text-primary rounded text-[9px]"
                      >
                        {tag}
                      </span>
                    ))}
                    {customer.tags.length > 2 && (
                      <span className="text-[9px] text-secondary-content">+{customer.tags.length - 2}</span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1">
                    <div className="text-primary font-bold">{(customer as any).aiPriority?.score || 0}</div>
                    <div className="text-[9px] text-secondary-content truncate max-w-[100px]">
                      {(customer as any).aiPriority?.recommendedAction || '-'}
                    </div>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const HeatmapView = () => (
    <div className="grid grid-cols-4 gap-2">
      {filteredCustomers.map((customer) => (
        <motion.div
          key={customer.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => navigate(`/customers/${customer.id}`)}
          className={`
            aspect-square rounded-lg p-2 cursor-pointer transition-all hover:scale-105
            ${getHeatmapColor(customer.aiPriority?.score || 0)}
          `}
        >
          <div className="text-white text-xs font-medium truncate mb-1">
            {customer.name}
          </div>
          <div className="text-white/80 text-[10px] mb-1">
            {customer.aiPriority?.score || 0}
          </div>
          <div className="text-white/60 text-[8px] truncate">
            {customer.aiPriority?.urgencyLevel || 'low'}
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-page pb-24">
      <div className="px-4 pt-4 pb-4 max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/home')}
              className="w-8 h-8 rounded-full glass-effect flex items-center justify-center hover:border-primary/50 transition-all"
            >
              <ArrowLeft className="w-4 h-4 text-gray-400" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-primary-content">Customers</h1>
              <p className="text-[10px] text-secondary-content">
                {filteredCustomers.length} {filteredCustomers.length === 1 ? 'customer' : 'customers'}
              </p>
            </div>
          </div>
          
          {/* Refresh AI Button */}
          <button
            onClick={async () => {
              try {
                const response = await fetch('/api/refresh-ai-scores', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ type: 'customers' })
                });
                const data = await response.json();
                if (data.success) {
                  alert('✅ AI scores refreshed!');
                  window.location.reload();
                }
              } catch (error) {
                console.error('Error refreshing AI scores:', error);
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 glass-effect text-primary hover:border-primary/50 rounded-lg transition-all text-xs"
          >
            <Zap size={14} />
            <span>Refresh AI</span>
          </button>
          
          {/* View Toggle */}
          <div className="flex items-center gap-0.5 glass-effect rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-all ${
                viewMode === 'list' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-400 hover:text-primary-content'
              }`}
              title="Card View"
            >
              <List size={14} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded transition-all ${
                viewMode === 'table' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-400 hover:text-primary-content'
              }`}
              title="Table View"
            >
              <Grid size={14} />
            </button>
            <button
              onClick={() => setViewMode('heatmap')}
              className={`p-1.5 rounded transition-all ${
                viewMode === 'heatmap' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-400 hover:text-primary-content'
              }`}
              title="Heatmap View"
            >
              <Zap size={14} />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search customers..."
              className="w-full glass-effect rounded-xl pl-12 pr-4 py-2.5 text-primary-content placeholder-gray-500 outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 mb-4">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`
                px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-all flex items-center gap-1
                ${activeFilter === filter.id
                  ? 'bg-primary text-white'
                  : 'glass-effect text-secondary-content hover:border-primary/50'
                }
              `}
            >
              <span>{filter.label}</span>
              {filter.count !== undefined && (
                <span className={`
                  px-1 py-0.5 rounded-full text-[8px]
                  ${activeFilter === filter.id
                    ? 'bg-white/20'
                    : 'bg-dark-hover'
                  }
                `}>
                  {filter.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Customers Content */}
        {filteredCustomers.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {viewMode === 'list' && (
              <div className="space-y-3">
                {filteredCustomers.map((customer, index) => (
                  <motion.div
                    key={customer.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CustomerCard
                      customer={customer as any}
                      onClick={() => navigate(`/customers/${customer.id}`)}
                    />
                  </motion.div>
                ))}
              </div>
            )}
            {viewMode === 'table' && <TableView />}
            {viewMode === 'heatmap' && <HeatmapView />}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-dark-hover flex items-center justify-center mx-auto mb-3">
              <Filter className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-primary-content font-medium mb-2 text-sm">No customers found</h3>
            <p className="text-secondary-content text-xs">
              {searchQuery
                ? 'Try adjusting your search or filters'
                : 'No customers match the selected filter'
              }
            </p>
          </div>
        )}
      </div>



      {/* Bottom Navigation */}
      <BottomNavigation notificationCount={3} />
    </div>
  );
}
