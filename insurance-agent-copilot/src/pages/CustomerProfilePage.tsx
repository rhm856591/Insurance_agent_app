import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Phone, MessageCircle, Mail, MapPin, Calendar, Tag, Zap, Target, AlertCircle, DollarSign, RefreshCw, TrendingUp, User, Heart, UserCircle, Shield, Wallet, Infinity, Banknote, UserCheck, FileText, CheckCircle, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import SentimentGraph from '../components/SentimentGraph';
import CommunicationHub from '../components/CommunicationHub';
import CallPopup from '../components/CallPopup';
import BottomNavigation from '../components/BottomNavigation';
import RenewalCountdown from '../components/RenewalCountdown';
import PolicyPortfolio from '../components/PolicyPortfolio';
import customersData from '../data/mock/customers.json';
import interactionsData from '../data/mock/interactions.json';
import { messageService, NewMessage } from '../services/messageService';

// Expose message service globally for testing
if (typeof window !== 'undefined') {
  (window as any).messageService = messageService;
  (window as any).simulateMessage = (customerId: string, content: string, type: 'whatsapp' | 'sms' | 'email' = 'whatsapp') => {
    return messageService.simulateNewMessage(customerId, content, type);
  };
}

export default function CustomerProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'timeline' | 'insights'>('timeline');
  const [showCallPopup, setShowCallPopup] = useState(false);
  const [newMessages, setNewMessages] = useState<NewMessage[]>([]);
  const [interactions, setInteractions] = useState(interactionsData.filter(i => i.leadId === id));

  const customer = customersData.find(l => l.id === id);
  const lead = customer; // Alias for compatibility

  // Listen for new messages
  useEffect(() => {
    if (!id) return;

    const handleNewMessage = (message: NewMessage) => {
      if (message.leadId === id) {
        setNewMessages(prev => [...prev, message]);
        // Add to interactions
        const newInteraction = {
          id: message.id,
          leadId: message.leadId,
          type: message.type as any,
          summary: message.content,
          createdAt: message.timestamp,
          isNew: true
        } as any;
        setInteractions(prev => [newInteraction, ...prev]);
      }
    };

    messageService.addMessageListener(handleNewMessage);
    
    return () => {
      messageService.removeMessageListener(handleNewMessage);
    };
  }, [id]);

  // Check for new messages on component mount
  useEffect(() => {
    if (id) {
      const existingNewMessages = messageService.getNewMessages(id);
      setNewMessages(existingNewMessages);
    }
  }, [id]);

  if (!customer || !lead) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Customer Not Found</h2>
          <button
            onClick={() => navigate('/customers')}
            className="text-primary hover:underline"
          >
            Back to Customers
          </button>
        </div>
      </div>
    );
  }

  // Mock sentiment data
  const sentimentData = [
    { date: '2024-11-01', score: 0.3, label: 'Nov 1' },
    { date: '2024-11-05', score: 0.5, label: 'Nov 5' },
    { date: '2024-11-08', score: 0.4, label: 'Nov 8' },
    { date: '2024-11-10', score: 0.7, label: 'Nov 10' },
    { date: '2024-11-13', score: 0.8, label: 'Nov 13' },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getInteractionIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <Phone size={16} />;
      case 'message':
      case 'whatsapp':
        return <MessageCircle size={16} />;
      case 'email':
        return <Mail size={16} />;
      case 'renewal-reminder':
        return <RefreshCw size={16} />;
      case 'payment-update':
      case 'payment-failure':
        return <DollarSign size={16} />;
      case 'cross-sell':
      case 'up-sell':
        return <TrendingUp size={16} />;
      default:
        return <Calendar size={16} />;
    }
  };

  const getInteractionColor = (type: string) => {
    switch (type) {
      case 'renewal-reminder':
        return 'bg-semantic-warning/20 text-semantic-warning';
      case 'payment-failure':
        return 'bg-semantic-error/20 text-semantic-error';
      case 'cross-sell':
      case 'up-sell':
        return 'bg-semantic-success/20 text-semantic-success';
      case 'call':
        return 'bg-semantic-success/20 text-semantic-success';
      case 'message':
      case 'whatsapp':
        return 'bg-green-500/20 text-green-400';
      default:
        return 'bg-primary/20 text-primary';
    }
  };

  const getInteractionCategory = (summary: string, type: string) => {
    const lowerSummary = summary.toLowerCase();
    if (lowerSummary.includes('renewal') || lowerSummary.includes('renew')) return 'renewal-reminder';
    if (lowerSummary.includes('payment') && (lowerSummary.includes('fail') || lowerSummary.includes('bounce'))) return 'payment-failure';
    if (lowerSummary.includes('payment') || lowerSummary.includes('premium')) return 'payment-update';
    if (lowerSummary.includes('cross-sell') || lowerSummary.includes('additional policy')) return 'cross-sell';
    if (lowerSummary.includes('upgrade') || lowerSummary.includes('increase coverage')) return 'up-sell';
    return type;
  };

  return (
    <div className="min-h-screen bg-page pb-24">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 glass-effect border-b border-dark-border px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/customers')}
              className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:border-primary/50 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-white">{lead.name}</h1>
              <p className="text-sm text-gray-400">{lead.location}</p>
            </div>
            {(lead as any).isHNI !== undefined && (
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
                (lead as any).isHNI 
                  ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30'
                  : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
              }`}>
                {(lead as any).isHNI ? 'HNI' : 'Non-HNI'}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-4">
              {/* Quick Actions */}
              <div className="glass-effect rounded-xl p-3">
                <div className="grid grid-cols-5 gap-2">
                  <button 
                    onClick={() => setShowCallPopup(true)}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-dark-hover transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-semantic-success/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-semantic-success" />
                    </div>
                    <span className="text-[10px] text-gray-400">Call</span>
                  </button>
                  <button 
                    onClick={() => {
                      const commHub = document.querySelector('[data-communication-hub]');
                      if (commHub) {
                        commHub.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-dark-hover transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <span className="text-[10px] text-gray-400">WhatsApp</span>
                  </button>
                  <button 
                    onClick={() => {
                      const commHub = document.querySelector('[data-communication-hub]');
                      if (commHub) {
                        commHub.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-dark-hover transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-semantic-info/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-semantic-info" />
                    </div>
                    <span className="text-[10px] text-gray-400">Email</span>
                  </button>
                  <button 
                    onClick={() => {
                      const address = encodeURIComponent(lead.address || lead.location || '');
                      window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
                    }}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-dark-hover transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-orange-400" />
                    </div>
                    <span className="text-[10px] text-gray-400">Map</span>
                  </button>
                  <button 
                    onClick={() => {
                      const aiParams = {
                        age: lead.age,
                        location: lead.location,
                        policies: (lead as any).policies,
                        crossSellOpportunities: (lead as any).crossSellOpportunities,
                        upSellOpportunities: (lead as any).upSellOpportunities,
                        isHNI: (lead as any).isHNI,
                        lastInteraction: lead.lastInteractionSummary,
                        aiPriority: (lead as any).aiPriority,
                        sentiment: (lead as any).sentiment,
                        enrichment: (lead as any).enrichment,
                        engagement: (lead as any).engagement,
                        newMessages: newMessages.length > 0 ? newMessages : undefined,
                        hasNewMessages: newMessages.length > 0
                      };
                      
                      navigate(`/ai?action=analyze&leadId=${lead.id}&leadName=${encodeURIComponent(lead.name)}&leadInfo=${encodeURIComponent(JSON.stringify(aiParams))}&newMessageCount=${newMessages.length}`);
                    }}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-dark-hover transition-colors relative"
                  >
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-purple-400" />
                      {newMessages.length > 0 && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-[8px] font-bold">{newMessages.length}</span>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-gray-400">AI</span>
                  </button>
                </div>
              </div>

              {/* Customer Details */}
              <div className="glass-effect rounded-xl p-4">
                <h3 className="text-primary-content font-medium mb-3 text-sm">Customer Information</h3>
                
                {/* Quick Policy Stats */}
                {(lead as any).policies && (lead as any).policies.length > 0 && (
                  <div className="mb-3 p-3 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg border border-primary/30">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-[10px] text-secondary-content mb-0.5">Active Policies</div>
                        <div className="text-primary font-bold text-lg">
                          {(lead as any).policies.filter((p: any) => p.status === 'Active').length}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-secondary-content mb-0.5">Total Coverage</div>
                        <div className="text-primary font-bold text-lg">
                          ₹{((lead as any).policies.reduce((sum: number, p: any) => sum + p.sumAssured, 0) / 10000000).toFixed(1)}Cr
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-secondary-content mb-0.5">Annual Premium</div>
                        <div className="text-primary-content font-medium text-sm">
                          ₹{((lead as any).policies.reduce((sum: number, p: any) => {
                            const frequencyMap: { [key: string]: number } = {
                              'Monthly': 12,
                              'Quarterly': 4,
                              'Half-Yearly': 2,
                              'Annual': 1
                            };
                            const multiplier = frequencyMap[p.premiumFrequency] || 1;
                            return sum + (p.premium * multiplier);
                          }, 0)).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-secondary-content mb-0.5">Customer Since</div>
                        <div className="text-primary-content font-medium text-sm">
                          {new Date((lead as any).policies.sort((a: any, b: any) => 
                            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
                          )[0].startDate).getFullYear()}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[10px] text-secondary-content mb-0.5">Age</div>
                    <div className="text-primary-content text-sm">{lead.age} years</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-secondary-content mb-0.5">Phone (Masked)</div>
                    <div className="text-primary-content text-sm font-mono">****{lead.phone.slice(-4)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-secondary-content mb-0.5">Email (Masked)</div>
                    <div className="text-primary-content text-xs truncate">
                      {lead.email.split('@')[0].substring(0, 2)}***@{lead.email.split('@')[1]}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-secondary-content mb-0.5">PAN (Masked)</div>
                    <div className="text-primary-content text-sm font-mono">
                      ****{(lead as any).enrichment?.pan?.slice(-4) || 'N/A'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-secondary-content mb-0.5">Income Bracket</div>
                    <div className="text-primary-content text-sm">
                      {(lead as any).enrichment?.income 
                        ? `₹${((lead as any).enrichment.income / 100000).toFixed(1)}L`
                        : 'N/A'
                      }
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-secondary-content mb-0.5">Best Time to Contact</div>
                    <div className="text-primary-content text-sm">
                      {(lead as any).engagement?.preferredContactTime || 'Anytime'}
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-dark-border">
                  <div className="flex items-center gap-2 text-secondary-content">
                    <MapPin size={14} />
                    <span className="text-xs line-clamp-1">{lead.address}</span>
                  </div>
                </div>

                {/* Tags */}
                {lead.tags && lead.tags.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-dark-border">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Tag size={14} className="text-secondary-content" />
                      {lead.tags.map((tag, index) => {
                        const isUrgent = ['renewal-due', 'payment-failure', 'follow-up'].includes(tag);
                        const isOpportunity = ['cross-sell-opportunity', 'up-sell-opportunity'].includes(tag);
                        return (
                          <span
                            key={index}
                            className={`px-2 py-0.5 rounded-md text-[10px] ${
                              isUrgent 
                                ? 'bg-semantic-error/20 text-semantic-error border border-semantic-error/30'
                                : isOpportunity
                                ? 'bg-semantic-success/20 text-semantic-success border border-semantic-success/30'
                                : 'dark:bg-dark-hover light:bg-gray-200 text-secondary-content'
                            }`}
                          >
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Family Members */}
              {(lead as any).familyMembers && (lead as any).familyMembers.length > 0 && (
                <div className="glass-effect rounded-xl p-4">
                  <h3 className="text-primary-content font-medium mb-3 text-sm">Family Members</h3>
                  <div className="space-y-2">
                    {(lead as any).familyMembers.map((member: any, index: number) => {
                      const memberPolicies = (lead as any).policies?.filter((p: any) => 
                        p.lifeInsured?.name === member.name
                      ) || [];
                      const hasCoverage = memberPolicies.length > 0;
                      
                      return (
                        <div 
                          key={index} 
                          className={`p-3 rounded-lg border ${
                            hasCoverage 
                              ? 'bg-green-500/10 border-green-500/30' 
                              : 'bg-orange-500/10 border-orange-500/30'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                hasCoverage ? 'bg-green-500/20' : 'bg-orange-500/20'
                              }`}>
                                {member.relationship === 'Spouse' ? <Heart className="w-5 h-5 text-pink-400" /> :
                                 member.relationship === 'Son' ? <User className="w-5 h-5 text-blue-400" /> :
                                 member.relationship === 'Daughter' ? <User className="w-5 h-5 text-pink-400" /> :
                                 member.relationship === 'Father' ? <User className="w-5 h-5 text-gray-400" /> :
                                 member.relationship === 'Mother' ? <User className="w-5 h-5 text-purple-400" /> : 
                                 <UserCircle className="w-5 h-5 text-gray-400" />}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-primary-content">{member.name}</div>
                                <div className="text-xs text-secondary-content">
                                  {member.relationship} • {member.age} years
                                  {member.isDependent && ' • Dependent'}
                                </div>
                                {hasCoverage && (
                                  <div className="mt-1 text-xs text-green-400 flex items-center gap-1">
                                    <CheckCircle className="w-3 h-3" />
                                    Covered under {memberPolicies.length} {memberPolicies.length === 1 ? 'policy' : 'policies'}
                                  </div>
                                )}
                                {!hasCoverage && (
                                  <div className="mt-1 text-xs text-orange-400">
                                    ⚠️ No coverage - Cross-sell opportunity
                                  </div>
                                )}
                              </div>
                            </div>
                            {hasCoverage && (
                              <div className="text-right">
                                <div className="text-xs font-medium text-green-400">
                                  ₹{(memberPolicies.reduce((sum: number, p: any) => sum + p.sumAssured, 0) / 10000000).toFixed(1)}Cr
                                </div>
                                <div className="text-[10px] text-secondary-content">coverage</div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Family Protection Score */}
                  <div className="mt-3 p-3 bg-primary/10 rounded-lg border border-primary/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-secondary-content">Family Protection Score</span>
                      <span className="text-sm font-bold text-primary">
                        {Math.round(((lead as any).familyMembers.filter((m: any) => 
                          (lead as any).policies?.some((p: any) => p.lifeInsured?.name === m.name)
                        ).length / (lead as any).familyMembers.length) * 100)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-dark-hover rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-green-500 transition-all"
                        style={{ 
                          width: `${((lead as any).familyMembers.filter((m: any) => 
                            (lead as any).policies?.some((p: any) => p.lifeInsured?.name === m.name)
                          ).length / (lead as any).familyMembers.length) * 100}%` 
                        }}
                      />
                    </div>
                    <div className="mt-2 text-[10px] text-secondary-content">
                      {(lead as any).familyMembers.filter((m: any) => 
                        (lead as any).policies?.some((p: any) => p.lifeInsured?.name === m.name)
                      ).length} of {(lead as any).familyMembers.length} family members covered
                    </div>
                  </div>
                </div>
              )}

              {/* Renewal & Payment Alerts */}
              {(lead.tags.includes('renewal-due') || lead.tags.includes('payment-failure')) && (
                <div className="glass-effect rounded-xl p-4 border-2 border-semantic-error/30">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-semantic-error" />
                    <h3 className="text-semantic-error font-medium text-sm">Action Required</h3>
                  </div>
                  
                  {lead.tags.includes('renewal-due') && (
                    <div className="bg-semantic-warning/10 rounded-lg p-3 mb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <RefreshCw className="w-4 h-4 text-semantic-warning" />
                        <span className="text-semantic-warning font-medium text-xs">Renewal Due</span>
                      </div>
                      <div className="text-xs text-primary-content">
                        Policy renewal is due within 30 days. Contact customer to ensure continuity.
                      </div>
                      <button className="mt-2 px-3 py-1 bg-semantic-warning/20 text-semantic-warning rounded-lg text-xs hover:bg-semantic-warning/30 transition-colors">
                        Send Renewal Reminder
                      </button>
                    </div>
                  )}

                  {lead.tags.includes('payment-failure') && (
                    <div className="bg-semantic-error/10 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <DollarSign className="w-4 h-4 text-semantic-error" />
                        <span className="text-semantic-error font-medium text-xs">Payment Failed</span>
                      </div>
                      <div className="text-xs text-primary-content mb-2">
                        Last payment attempt failed. Grace period: 15 days remaining.
                      </div>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-semantic-error/20 text-semantic-error rounded-lg text-xs hover:bg-semantic-error/30 transition-colors">
                          Contact Customer
                        </button>
                        <button className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-xs hover:bg-primary/30 transition-colors">
                          Send Payment Link
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Cross-sell & Up-sell Opportunities */}
              {(lead.tags.includes('cross-sell-opportunity') || lead.tags.includes('up-sell-opportunity')) && (
                <div className="glass-effect rounded-xl p-4 border-2 border-semantic-success/30">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-semantic-success" />
                    <h3 className="text-semantic-success font-medium text-sm">Growth Opportunities</h3>
                  </div>
                  
                  {lead.tags.includes('cross-sell-opportunity') && (
                    <div className="bg-semantic-success/10 rounded-lg p-3 mb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <Target className="w-4 h-4 text-semantic-success" />
                        <span className="text-semantic-success font-medium text-xs">Cross-sell Opportunity</span>
                      </div>
                      <div className="text-xs text-primary-content mb-2">
                        Customer profile suggests interest in Health Insurance and Pension Plans based on age and income.
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-semantic-success/20 text-semantic-success rounded text-[10px]">
                          Health Insurance
                        </span>
                        <span className="px-2 py-1 bg-semantic-success/20 text-semantic-success rounded text-[10px]">
                          Pension Plans
                        </span>
                      </div>
                    </div>
                  )}

                  {lead.tags.includes('up-sell-opportunity') && (
                    <div className="bg-primary/10 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium text-xs">Up-sell Opportunity</span>
                      </div>
                      <div className="text-xs text-primary-content mb-2">
                        Customer's income has increased. Consider upgrading coverage from ₹{lead.premium.toLocaleString()} to ₹{(lead.premium * 1.5).toLocaleString()}/yr.
                      </div>
                      <button className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-xs hover:bg-primary/30 transition-colors">
                        Propose Upgrade
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* AI Suggestions - Detailed */}
              {(lead as any).aiSuggestions && (
                <div className="glass-effect rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-primary" />
                    <h3 className="text-primary-content font-medium text-sm">AI Recommendations</h3>
                  </div>
                  
                  {/* Next Best Action */}
                  <div className="bg-primary/10 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-xs">Next Best Action</span>
                      <span className="text-xs text-secondary-content">
                        ({Math.round((lead as any).aiSuggestions.nextBestAction.confidence * 100)}% confidence)
                      </span>
                    </div>
                    <div className="text-xs text-primary-content mb-2">
                      <strong>Action:</strong> {(lead as any).aiSuggestions.nextBestAction.action.toUpperCase()} - {(lead as any).aiSuggestions.nextBestAction.timing}
                    </div>
                    <div className="text-xs text-secondary-content">
                      <strong>Reasoning:</strong> {(lead as any).aiSuggestions.nextBestAction.reasoning}
                    </div>
                    {(lead as any).aiSuggestions.nextBestAction.messageTemplate && (
                      <div className="mt-2 p-2 bg-dark-hover rounded text-xs text-secondary-content">
                        <strong>Suggested Message:</strong><br />
                        "{(lead as any).aiSuggestions.nextBestAction.messageTemplate}"
                      </div>
                    )}
                  </div>

                  {/* AI Priority Reasoning */}
                  {(lead as any).aiPriority && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-secondary-content">AI Priority Score</span>
                        <span className="text-sm font-bold text-primary">{(lead as any).aiPriority.score}/100</span>
                      </div>
                      <div className="text-xs text-secondary-content">
                        <strong>Why this score:</strong>
                        <ul className="mt-1 space-y-1">
                          {(lead as any).aiPriority.reasoning.map((reason: string, index: number) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary">•</span>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Policy Overview Summary */}
              {(lead as any).policies && (lead as any).policies.length > 0 && (
                <div className="glass-effect rounded-xl p-4 mb-4">
                  <h3 className="text-primary-content font-medium mb-4 text-sm">Policy Overview</h3>
                  
                  {/* Summary Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-3 border border-primary/30">
                      <div className="text-[10px] text-secondary-content mb-1">Total Policies</div>
                      <div className="text-2xl font-bold text-primary">{(lead as any).policies.length}</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-lg p-3 border border-green-500/30">
                      <div className="text-[10px] text-secondary-content mb-1">Total Coverage</div>
                      <div className="text-lg font-bold text-green-400">
                        ₹{((lead as any).policies.reduce((sum: number, p: any) => sum + p.sumAssured, 0) / 10000000).toFixed(1)}Cr
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-lg p-3 border border-blue-500/30">
                      <div className="text-[10px] text-secondary-content mb-1">Annual Premium</div>
                      <div className="text-lg font-bold text-blue-400">
                        ₹{((lead as any).policies.reduce((sum: number, p: any) => {
                          const frequencyMap: { [key: string]: number } = {
                            'Monthly': 12,
                            'Quarterly': 4,
                            'Half-Yearly': 2,
                            'Annual': 1
                          };
                          const multiplier = frequencyMap[p.premiumFrequency] || 1;
                          return sum + (p.premium * multiplier);
                        }, 0) / 1000).toFixed(0)}K
                      </div>
                    </div>
                  </div>

                  {/* Policy Type Breakdown */}
                  <div className="mb-4">
                    <div className="text-xs text-secondary-content mb-2">Policy Types</div>
                    <div className="space-y-2">
                      {Array.from(new Set((lead as any).policies.map((p: any) => p.policyType))).map((type: any) => {
                        const policiesOfType = (lead as any).policies.filter((p: any) => p.policyType === type);
                        const totalCoverage = policiesOfType.reduce((sum: number, p: any) => sum + p.sumAssured, 0);
                        return (
                          <div key={type} className="flex items-center justify-between p-2 bg-dark-hover rounded-lg">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                {type.toLowerCase().includes('term') ? <Shield className="w-4 h-4 text-blue-400" /> :
                                 type.toLowerCase().includes('endowment') ? <Wallet className="w-4 h-4 text-green-400" /> :
                                 type.toLowerCase().includes('whole') ? <Infinity className="w-4 h-4 text-purple-400" /> :
                                 type.toLowerCase().includes('money back') ? <Banknote className="w-4 h-4 text-yellow-400" /> :
                                 type.toLowerCase().includes('pension') ? <UserCheck className="w-4 h-4 text-orange-400" /> : 
                                 <FileText className="w-4 h-4 text-gray-400" />}
                              </div>
                              <div>
                                <div className="text-xs font-medium text-primary-content">{type}</div>
                                <div className="text-[10px] text-secondary-content">
                                  {policiesOfType.length} {policiesOfType.length === 1 ? 'policy' : 'policies'}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs font-medium text-primary">
                                ₹{(totalCoverage / 10000000).toFixed(1)}Cr
                              </div>
                              <div className="text-[10px] text-secondary-content">coverage</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Family Members Covered */}
                  {(lead as any).policies.some((p: any) => p.lifeInsured) && (
                    <div className="mb-4">
                      <div className="text-xs text-secondary-content mb-2">Family Members Covered</div>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(new Set((lead as any).policies
                          .filter((p: any) => p.lifeInsured)
                          .map((p: any) => p.lifeInsured.name)))
                          .map((name: any) => {
                            const policy = (lead as any).policies.find((p: any) => p.lifeInsured?.name === name);
                            return (
                              <div key={name} className="px-3 py-2 bg-primary/10 rounded-lg border border-primary/30">
                                <div className="text-xs font-medium text-primary-content">{name}</div>
                                <div className="text-[10px] text-secondary-content">
                                  {policy?.lifeInsured?.relationship} • {policy?.lifeInsured?.age}y
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  {/* Riders Summary */}
                  {(lead as any).policies.some((p: any) => p.riders && p.riders.length > 0) && (
                    <div>
                      <div className="text-xs text-secondary-content mb-2">Active Riders</div>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(new Set((lead as any).policies
                          .flatMap((p: any) => p.riders || [])))
                          .map((rider: any) => (
                            <span
                              key={rider}
                              className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-[10px] border border-purple-500/30 flex items-center gap-1"
                            >
                              <CheckCircle className="w-3 h-3" />
                              {rider}
                            </span>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Policy Portfolio - Detailed View */}
              {(lead as any).policies && (lead as any).policies.length > 0 && (
                <PolicyPortfolio policies={(lead as any).policies} />
              )}

              {/* Cross-sell & Up-sell Opportunities */}
              {((lead as any).crossSellOpportunities?.length > 0 || (lead as any).upSellOpportunities?.length > 0) && (
                <div className="glass-effect rounded-xl p-4">
                  <h3 className="text-primary-content font-medium mb-3 text-sm">Growth Opportunities</h3>
                  
                  {(lead as any).crossSellOpportunities?.length > 0 && (
                    <div className="mb-3">
                      <div className="text-xs text-secondary-content mb-2">Cross-sell Opportunities</div>
                      <div className="flex flex-wrap gap-2">
                        {(lead as any).crossSellOpportunities.map((product: string, index: number) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-semantic-success/20 text-semantic-success rounded-full text-xs border border-semantic-success/30 flex items-center gap-1.5"
                          >
                            <TrendingUp className="w-3.5 h-3.5" />
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(lead as any).upSellOpportunities?.length > 0 && (
                    <div>
                      <div className="text-xs text-secondary-content mb-2">Up-sell Opportunities</div>
                      <div className="flex flex-wrap gap-2">
                        {(lead as any).upSellOpportunities.map((product: string, index: number) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs border border-primary/30 flex items-center gap-1.5"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}



              {/* Communication Hub */}
              <div data-communication-hub>
                <CommunicationHub
                  leadName={lead.name}
                  leadPhone={lead.phone}
                  leadEmail={lead.email}
                  lastInteraction={lead.lastInteractionSummary}
                  productInterest={(lead as any).crossSellOpportunities || []}
                  aiSuggestion={(lead as any).aiSuggestions?.nextBestAction}
                />
              </div>

              {/* Last Interaction Summary */}
              <div className="glass-effect rounded-xl p-4">
                <h3 className="text-primary-content font-medium mb-2 text-sm">Last Interaction</h3>
                <p className="text-secondary-content text-xs leading-relaxed line-clamp-2">
                  {lead.lastInteractionSummary}
                </p>
                <div className="mt-2 text-[10px] text-gray-500">
                  {formatDate(lead.lastInteractionDate)}
                </div>
              </div>

              {/* Tabs */}
              <div className="glass-effect rounded-xl overflow-hidden">
                <div className="flex border-b border-dark-border">
                  <button
                    onClick={() => setActiveTab('timeline')}
                    className={`flex-1 px-4 py-2.5 text-xs font-medium transition-colors ${
                      activeTab === 'timeline'
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    Timeline
                  </button>
                  <button
                    onClick={() => setActiveTab('insights')}
                    className={`flex-1 px-4 py-2.5 text-xs font-medium transition-colors ${
                      activeTab === 'insights'
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    Insights
                  </button>
                </div>

                <div className="p-4">
                  {activeTab === 'timeline' && (
                    <div className="space-y-3">
                      {/* New Message Alert */}
                      {newMessages.length > 0 && (
                        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-green-400 font-medium text-xs">
                              {newMessages.length} New Message{newMessages.length > 1 ? 's' : ''}
                            </span>
                          </div>
                          <p className="text-xs text-secondary-content">
                            Latest: "{newMessages[newMessages.length - 1]?.content.substring(0, 50)}..."
                          </p>
                          <button
                            onClick={() => {
                              navigate(`/ai?action=analyze&leadId=${id}&leadName=${encodeURIComponent(lead?.name || '')}&newMessage=${encodeURIComponent(newMessages[newMessages.length - 1]?.content || '')}&messageType=${newMessages[newMessages.length - 1]?.type}`);
                            }}
                            className="text-xs text-green-400 hover:underline mt-1"
                          >
                            Analyze with AI →
                          </button>
                        </div>
                      )}

                      {interactions.length > 0 ? (
                        interactions.map((interaction) => {
                          const category = getInteractionCategory(interaction.summary, interaction.type);
                          const colorClass = getInteractionColor(category);
                          
                          return (
                            <motion.div
                              key={interaction.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              className={`flex gap-4 ${(interaction as any).isNew ? 'bg-green-500/5 rounded-lg p-2 border border-green-500/20' : ''}`}
                            >
                              <div className="flex-shrink-0 relative">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  (interaction as any).isNew 
                                    ? 'bg-green-500/20 text-green-400' 
                                    : colorClass
                                }`}>
                                  {getInteractionIcon(category)}
                                  {(interaction as any).isNew && (
                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full flex items-center justify-center">
                                      <span className="text-white text-[8px] font-bold">!</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-start justify-between mb-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-primary-content font-medium capitalize text-xs">
                                      {category.replace('-', ' ')}
                                    </h4>
                                    {(interaction as any).isNew && (
                                      <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 rounded-full text-[8px] font-medium">
                                        NEW
                                      </span>
                                    )}
                                    {category === 'renewal-reminder' && (
                                      <span className="px-1.5 py-0.5 bg-semantic-warning/20 text-semantic-warning rounded-full text-[8px] font-medium">
                                        RENEWAL
                                      </span>
                                    )}
                                    {category === 'payment-failure' && (
                                      <span className="px-1.5 py-0.5 bg-semantic-error/20 text-semantic-error rounded-full text-[8px] font-medium">
                                        URGENT
                                      </span>
                                    )}
                                    {(category === 'cross-sell' || category === 'up-sell') && (
                                      <span className="px-1.5 py-0.5 bg-semantic-success/20 text-semantic-success rounded-full text-[8px] font-medium">
                                        OPPORTUNITY
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-[10px] text-gray-500">
                                    {formatDate(interaction.createdAt)}
                                  </span>
                                </div>
                                <p className="text-xs text-secondary-content line-clamp-2">{interaction.summary}</p>
                                {interaction.duration && (
                                  <div className="text-[10px] text-gray-500 mt-1">
                                    Duration: {Math.floor(interaction.duration / 60)} min
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          );
                        })
                      ) : (
                        <div className="text-center py-8 text-gray-400">
                          No interactions yet
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'insights' && (
                    <div className="space-y-3">
                      <div className="text-xs text-secondary-content">
                        <h4 className="text-primary-content font-medium mb-2 text-sm">Opportunities</h4>
                        <div className="flex flex-wrap gap-2">
                          {(lead as any).crossSellOpportunities?.map((product: string, index: number) => (
                            <span
                              key={`cross-${index}`}
                              className="px-3 py-1 bg-semantic-success/20 text-semantic-success rounded-full text-xs inline-flex items-center gap-1.5"
                            >
                              <TrendingUp className="w-3.5 h-3.5" />
                              {product}
                            </span>
                          ))}
                          {(lead as any).upSellOpportunities?.map((product: string, index: number) => (
                            <span
                              key={`up-${index}`}
                              className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs inline-flex items-center gap-1.5"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                              {product}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(lead as any).policies && (lead as any).policies.length > 0 && (
                        <div className="pt-3 border-t border-dark-border">
                          <h4 className="text-primary-content font-medium mb-2 text-sm">Policy Status</h4>
                          <p className="text-xs text-secondary-content">
                            Customer has {(lead as any).policies.length} active {(lead as any).policies.length === 1 ? 'policy' : 'policies'} with total coverage of ₹
                            {((lead as any).policies.reduce((sum: number, p: any) => sum + p.sumAssured, 0) / 10000000).toFixed(1)}Cr.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Analytics */}
            <div className="space-y-4">
              {(lead as any).policies && (lead as any).policies.length > 0 && (lead as any).policies[0].renewalDate && (
                <RenewalCountdown
                  renewalDate={(lead as any).policies[0].renewalDate}
                  policyNumber={(lead as any).policies[0].policyNumber}
                />
              )}

              <SentimentGraph dataPoints={sentimentData} />
            </div>
          </div>
        </div>
      </div>

      {/* Call Popup */}
      <CallPopup
        isOpen={showCallPopup}
        onClose={() => setShowCallPopup(false)}
        leadName={lead.name}
        leadPhone={lead.phone || ''}
        nextBestAction={(lead as any).aiSuggestions?.nextBestAction}
      />

      {/* Bottom Navigation */}
      <BottomNavigation notificationCount={3} />
    </div>
  );
}