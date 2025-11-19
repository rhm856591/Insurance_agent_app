import { Sparkles, AlertTriangle, TrendingUp, MessageCircle, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface KeyMoment {
  id: string;
  date: string;
  type: 'concern' | 'opportunity' | 'milestone' | 'complaint' | 'praise';
  summary: string;
  importance: 'low' | 'medium' | 'high' | 'critical';
  context?: string;
  source?: 'call' | 'email' | 'whatsapp' | 'meeting';
}

interface KeyMomentsProps {
  moments: KeyMoment[];
  compact?: boolean;
}

export default function KeyMoments({ moments, compact = false }: KeyMomentsProps) {
  const sortedMoments = [...moments].sort((a, b) => {
    // Sort by importance first, then by date
    const importanceOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    const importanceDiff = importanceOrder[a.importance] - importanceOrder[b.importance];
    if (importanceDiff !== 0) return importanceDiff;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'concern':
        return <AlertTriangle className="w-4 h-4" />;
      case 'opportunity':
        return <TrendingUp className="w-4 h-4" />;
      case 'milestone':
        return <Sparkles className="w-4 h-4" />;
      case 'complaint':
        return <AlertTriangle className="w-4 h-4" />;
      case 'praise':
        return <Sparkles className="w-4 h-4" />;
      default:
        return <MessageCircle className="w-4 h-4" />;
    }
  };

  const getSourceIcon = (source?: string) => {
    switch (source) {
      case 'call':
        return <Phone size={10} />;
      case 'email':
        return <Mail size={10} />;
      case 'whatsapp':
        return <MessageCircle size={10} />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'concern':
        return {
          bg: 'bg-semantic-warning/20',
          text: 'text-semantic-warning',
          border: 'border-semantic-warning/30',
          icon: 'text-semantic-warning'
        };
      case 'opportunity':
        return {
          bg: 'bg-semantic-success/20',
          text: 'text-semantic-success',
          border: 'border-semantic-success/30',
          icon: 'text-semantic-success'
        };
      case 'milestone':
        return {
          bg: 'bg-primary/20',
          text: 'text-primary',
          border: 'border-primary/30',
          icon: 'text-primary'
        };
      case 'complaint':
        return {
          bg: 'bg-semantic-error/20',
          text: 'text-semantic-error',
          border: 'border-semantic-error/30',
          icon: 'text-semantic-error'
        };
      case 'praise':
        return {
          bg: 'bg-green-500/20',
          text: 'text-green-400',
          border: 'border-green-500/30',
          icon: 'text-green-400'
        };
      default:
        return {
          bg: 'bg-gray-500/20',
          text: 'text-gray-400',
          border: 'border-gray-500/30',
          icon: 'text-gray-400'
        };
    }
  };

  const getImportanceBadge = (importance: string) => {
    switch (importance) {
      case 'critical':
        return 'bg-semantic-error text-white';
      case 'high':
        return 'bg-semantic-warning text-white';
      case 'medium':
        return 'bg-semantic-info text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (moments.length === 0) {
    return null;
  }

  if (compact) {
    return (
      <div className="glass-effect rounded-xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="text-xs font-medium text-primary-content">Key Moments</h3>
          <span className="text-[10px] text-secondary-content">({moments.length})</span>
        </div>
        <div className="space-y-2">
          {sortedMoments.slice(0, 3).map((moment) => {
            const colors = getTypeColor(moment.type);
            return (
              <div
                key={moment.id}
                className={`p-2 rounded-lg border ${colors.bg} ${colors.border}`}
              >
                <div className="flex items-start gap-2">
                  <div className={colors.icon}>
                    {getTypeIcon(moment.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs ${colors.text} line-clamp-2`}>
                      {moment.summary}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] text-secondary-content">{formatDate(moment.date)}</span>
                      {moment.source && (
                        <div className="flex items-center gap-0.5 text-secondary-content">
                          {getSourceIcon(moment.source)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {moments.length > 3 && (
            <div className="text-center text-[10px] text-secondary-content">
              +{moments.length - 3} more moments
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-primary-content">AI Key Moments</h3>
          <p className="text-[10px] text-secondary-content">Important highlights from customer interactions</p>
        </div>
      </div>

      <div className="space-y-3">
        {sortedMoments.map((moment, index) => {
          const colors = getTypeColor(moment.type);
          return (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border-2 ${colors.bg} ${colors.border}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full ${colors.bg} flex items-center justify-center flex-shrink-0 ${colors.icon}`}>
                  {getTypeIcon(moment.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${getImportanceBadge(moment.importance)}`}>
                        {moment.importance}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${colors.bg} ${colors.text} capitalize`}>
                        {moment.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-secondary-content">
                      {moment.source && getSourceIcon(moment.source)}
                      <span>{formatDate(moment.date)}</span>
                    </div>
                  </div>
                  
                  <p className={`text-sm ${colors.text} font-medium mb-2`}>
                    {moment.summary}
                  </p>
                  
                  {moment.context && (
                    <p className="text-xs text-secondary-content">
                      {moment.context}
                    </p>
                  )}

                  {/* Action Suggestions based on type */}
                  {moment.type === 'concern' && moment.importance === 'high' && (
                    <div className="mt-2 p-2 bg-dark-hover rounded text-xs text-secondary-content">
                      💡 <strong>Suggested Action:</strong> Schedule immediate follow-up call to address concerns
                    </div>
                  )}
                  {moment.type === 'opportunity' && (
                    <div className="mt-2 p-2 bg-dark-hover rounded text-xs text-secondary-content">
                      💡 <strong>Suggested Action:</strong> Prepare proposal and contact within 48 hours
                    </div>
                  )}
                  {moment.type === 'complaint' && (
                    <div className="mt-2 p-2 bg-dark-hover rounded text-xs text-secondary-content">
                      ⚠️ <strong>Urgent:</strong> Escalate to manager and resolve within 24 hours
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-4 pt-4 border-t border-dark-border grid grid-cols-3 gap-2">
        <div className="text-center">
          <div className="text-lg font-bold text-semantic-error">
            {moments.filter(m => m.type === 'concern' || m.type === 'complaint').length}
          </div>
          <div className="text-[10px] text-secondary-content">Concerns</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-semantic-success">
            {moments.filter(m => m.type === 'opportunity').length}
          </div>
          <div className="text-[10px] text-secondary-content">Opportunities</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-primary">
            {moments.filter(m => m.type === 'milestone' || m.type === 'praise').length}
          </div>
          <div className="text-[10px] text-secondary-content">Positive</div>
        </div>
      </div>
    </div>
  );
}
