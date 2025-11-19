import { Shield, DollarSign, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Policy {
  policyNumber: string;
  policyType: string;
  sumAssured: number;
  premium: number;
  premiumFrequency: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual';
  tenure: number;
  policyTerm: number;
  paymentTerm: number;
  startDate: string;
  maturityDate: string;
  renewalDate?: string;
  status: 'Active' | 'Lapsed' | 'Paid-up' | 'Matured';
  riders?: string[];
}

interface PolicyPortfolioProps {
  policies: Policy[];
  compact?: boolean;
}

export default function PolicyPortfolio({ policies, compact = false }: PolicyPortfolioProps) {
  const [expandedPolicy, setExpandedPolicy] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)}L`;
    return `₹${amount.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-semantic-success/20 text-semantic-success border-semantic-success/30';
      case 'Lapsed':
        return 'bg-semantic-error/20 text-semantic-error border-semantic-error/30';
      case 'Paid-up':
        return 'bg-semantic-warning/20 text-semantic-warning border-semantic-warning/30';
      case 'Matured':
        return 'bg-semantic-info/20 text-semantic-info border-semantic-info/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPolicyTypeIcon = (type: string) => {
    if (type.toLowerCase().includes('term')) return '🛡️';
    if (type.toLowerCase().includes('endowment')) return '💰';
    if (type.toLowerCase().includes('ulip')) return '📈';
    if (type.toLowerCase().includes('whole')) return '♾️';
    if (type.toLowerCase().includes('money back')) return '💵';
    if (type.toLowerCase().includes('pension')) return '👴';
    if (type.toLowerCase().includes('child')) return '👶';
    return '📋';
  };

  const calculateYearsRemaining = (maturityDate: string) => {
    const today = new Date();
    const maturity = new Date(maturityDate);
    const diffTime = maturity.getTime() - today.getTime();
    const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365);
    return Math.max(0, diffYears).toFixed(1);
  };

  const totalSumAssured = policies.reduce((sum, policy) => sum + policy.sumAssured, 0);
  const totalAnnualPremium = policies.reduce((sum, policy) => {
    const multiplier = {
      'Monthly': 12,
      'Quarterly': 4,
      'Half-Yearly': 2,
      'Annual': 1
    }[policy.premiumFrequency] || 1;
    return sum + (policy.premium * multiplier);
  }, 0);

  if (compact) {
    return (
      <div className="glass-effect rounded-xl p-4">
        <h3 className="text-primary-content font-medium text-sm mb-3">Policy Portfolio</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="p-3 bg-primary/10 rounded-lg">
            <div className="text-[10px] text-secondary-content mb-1">Total Coverage</div>
            <div className="text-lg font-bold text-primary">{formatCurrency(totalSumAssured)}</div>
          </div>
          <div className="p-3 bg-dark-hover rounded-lg">
            <div className="text-[10px] text-secondary-content mb-1">Annual Premium</div>
            <div className="text-lg font-bold text-primary-content">{formatCurrency(totalAnnualPremium)}</div>
          </div>
        </div>
        <div className="space-y-2">
          {policies.map((policy) => (
            <div key={policy.policyNumber} className="p-2 bg-dark-hover rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getPolicyTypeIcon(policy.policyType)}</span>
                  <div>
                    <div className="text-xs font-medium text-primary-content">{policy.policyType}</div>
                    <div className="text-[10px] text-secondary-content">{policy.policyNumber}</div>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium border ${getStatusColor(policy.status)}`}>
                  {policy.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-primary-content font-medium text-sm">Policy Portfolio</h3>
        <span className="text-xs text-secondary-content">{policies.length} {policies.length === 1 ? 'Policy' : 'Policies'}</span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg border border-primary/30">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-[10px] text-secondary-content">Total Coverage</span>
          </div>
          <div className="text-xl font-bold text-primary">{formatCurrency(totalSumAssured)}</div>
        </div>
        <div className="p-3 bg-dark-hover rounded-lg border border-dark-border">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-primary-content" />
            <span className="text-[10px] text-secondary-content">Annual Premium</span>
          </div>
          <div className="text-xl font-bold text-primary-content">{formatCurrency(totalAnnualPremium)}</div>
        </div>
      </div>

      {/* Policies List */}
      <div className="space-y-3">
        {policies.map((policy) => (
          <motion.div
            key={policy.policyNumber}
            className="border border-dark-border rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setExpandedPolicy(expandedPolicy === policy.policyNumber ? null : policy.policyNumber)}
              className="w-full p-3 bg-dark-hover hover:bg-dark-hover/80 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-2xl">{getPolicyTypeIcon(policy.policyType)}</div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-primary-content">{policy.policyType}</h4>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium border ${getStatusColor(policy.status)}`}>
                        {policy.status}
                      </span>
                    </div>
                    <div className="text-xs text-secondary-content mb-2">{policy.policyNumber}</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-secondary-content">Coverage: </span>
                        <span className="text-primary font-medium">{formatCurrency(policy.sumAssured)}</span>
                      </div>
                      <div>
                        <span className="text-secondary-content">Premium: </span>
                        <span className="text-primary-content font-medium">{formatCurrency(policy.premium)}/{policy.premiumFrequency}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {expandedPolicy === policy.policyNumber ? (
                  <ChevronUp className="w-4 h-4 text-gray-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                )}
              </div>
            </button>

            <AnimatePresence>
              {expandedPolicy === policy.policyNumber && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-dark-border"
                >
                  <div className="p-4 space-y-3">
                    {/* Policy Terms */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-2 bg-dark-bg rounded">
                        <div className="flex items-center gap-1 mb-1">
                          <Clock size={12} className="text-secondary-content" />
                          <span className="text-[10px] text-secondary-content">Policy Term</span>
                        </div>
                        <div className="text-sm font-medium text-primary-content">{policy.policyTerm} years</div>
                      </div>
                      <div className="p-2 bg-dark-bg rounded">
                        <div className="flex items-center gap-1 mb-1">
                          <DollarSign size={12} className="text-secondary-content" />
                          <span className="text-[10px] text-secondary-content">Payment Term</span>
                        </div>
                        <div className="text-sm font-medium text-primary-content">{policy.paymentTerm} years</div>
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary-content">Start Date</span>
                        <span className="text-primary-content font-medium">{formatDate(policy.startDate)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary-content">Maturity Date</span>
                        <span className="text-primary-content font-medium">{formatDate(policy.maturityDate)}</span>
                      </div>
                      {policy.renewalDate && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-secondary-content">Next Renewal</span>
                          <span className="text-primary font-medium">{formatDate(policy.renewalDate)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary-content">Years Remaining</span>
                        <span className="text-primary-content font-medium">{calculateYearsRemaining(policy.maturityDate)} years</span>
                      </div>
                    </div>

                    {/* Riders */}
                    {policy.riders && policy.riders.length > 0 && (
                      <div>
                        <div className="text-[10px] text-secondary-content mb-2">Riders Attached</div>
                        <div className="flex flex-wrap gap-1">
                          {policy.riders.map((rider, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-primary/20 text-primary rounded text-[10px]"
                            >
                              {rider}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Progress Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-secondary-content mb-1">
                        <span>Policy Progress</span>
                        <span>{Math.round(((policy.policyTerm - parseFloat(calculateYearsRemaining(policy.maturityDate))) / policy.policyTerm) * 100)}%</span>
                      </div>
                      <div className="w-full h-2 bg-dark-bg rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-primary-dark transition-all duration-500"
                          style={{ 
                            width: `${((policy.policyTerm - parseFloat(calculateYearsRemaining(policy.maturityDate))) / policy.policyTerm) * 100}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
