import { Calendar, AlertCircle } from 'lucide-react';

interface RenewalCountdownProps {
  renewalDate: string;
  policyNumber?: string;
  compact?: boolean;
}

export default function RenewalCountdown({ renewalDate, policyNumber, compact = false }: RenewalCountdownProps) {
  const calculateDaysUntilRenewal = () => {
    const today = new Date();
    const renewal = new Date(renewalDate);
    const diffTime = renewal.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilRenewal = calculateDaysUntilRenewal();

  const getUrgencyLevel = () => {
    if (daysUntilRenewal < 0) return 'overdue';
    if (daysUntilRenewal <= 15) return 'urgent';
    if (daysUntilRenewal <= 30) return 'warning';
    return 'normal';
  };

  const urgency = getUrgencyLevel();

  const getColorClasses = () => {
    switch (urgency) {
      case 'overdue':
        return {
          bg: 'bg-semantic-error/20',
          text: 'text-semantic-error',
          border: 'border-semantic-error/30',
          badge: 'bg-semantic-error',
          icon: 'text-semantic-error'
        };
      case 'urgent':
        return {
          bg: 'bg-red-500/20',
          text: 'text-red-400',
          border: 'border-red-500/30',
          badge: 'bg-red-500',
          icon: 'text-red-400'
        };
      case 'warning':
        return {
          bg: 'bg-semantic-warning/20',
          text: 'text-semantic-warning',
          border: 'border-semantic-warning/30',
          badge: 'bg-semantic-warning',
          icon: 'text-semantic-warning'
        };
      default:
        return {
          bg: 'bg-semantic-success/20',
          text: 'text-semantic-success',
          border: 'border-semantic-success/30',
          badge: 'bg-semantic-success',
          icon: 'text-semantic-success'
        };
    }
  };

  const colors = getColorClasses();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getUrgencyText = () => {
    if (daysUntilRenewal < 0) return 'OVERDUE';
    if (daysUntilRenewal === 0) return 'TODAY';
    if (daysUntilRenewal === 1) return 'TOMORROW';
    if (daysUntilRenewal <= 15) return 'URGENT';
    if (daysUntilRenewal <= 30) return 'SOON';
    return 'UPCOMING';
  };

  if (compact) {
    return (
      <div className={`flex items-center gap-2 px-2 py-1 rounded-lg border ${colors.bg} ${colors.border}`}>
        <div className={`w-2 h-2 rounded-full ${colors.badge} ${urgency === 'urgent' || urgency === 'overdue' ? 'animate-pulse' : ''}`} />
        <div className="flex items-center gap-1">
          <Calendar size={12} className={colors.icon} />
          <span className={`text-xs font-medium ${colors.text}`}>
            {daysUntilRenewal < 0 ? `${Math.abs(daysUntilRenewal)}d overdue` : `${daysUntilRenewal}d`}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`glass-effect rounded-xl p-4 border-2 ${colors.border}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-10 h-10 rounded-full ${colors.bg} flex items-center justify-center`}>
            {urgency === 'overdue' || urgency === 'urgent' ? (
              <AlertCircle className={`w-5 h-5 ${colors.icon}`} />
            ) : (
              <Calendar className={`w-5 h-5 ${colors.icon}`} />
            )}
          </div>
          <div>
            <h3 className="text-primary-content font-medium text-sm">Policy Renewal</h3>
            {policyNumber && (
              <p className="text-xs text-secondary-content">{policyNumber}</p>
            )}
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${colors.badge} text-white`}>
          {getUrgencyText()}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-secondary-content">Renewal Date</span>
          <span className="text-sm font-medium text-primary-content">{formatDate(renewalDate)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-secondary-content">Days Remaining</span>
          <span className={`text-2xl font-bold ${colors.text}`}>
            {daysUntilRenewal < 0 ? Math.abs(daysUntilRenewal) : daysUntilRenewal}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="w-full h-2 bg-dark-hover rounded-full overflow-hidden">
            <div 
              className={`h-full ${colors.badge} transition-all duration-500`}
              style={{ 
                width: `${Math.max(0, Math.min(100, ((90 - daysUntilRenewal) / 90) * 100))}%` 
              }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[9px] text-gray-500">90 days</span>
            <span className="text-[9px] text-gray-500">Today</span>
          </div>
        </div>

        {/* Action Message */}
        {urgency === 'overdue' && (
          <div className={`mt-3 p-2 rounded-lg ${colors.bg}`}>
            <p className={`text-xs ${colors.text} font-medium`}>
              ⚠️ Policy renewal is overdue. Contact customer immediately!
            </p>
          </div>
        )}
        {urgency === 'urgent' && (
          <div className={`mt-3 p-2 rounded-lg ${colors.bg}`}>
            <p className={`text-xs ${colors.text} font-medium`}>
              🔔 Renewal due soon. Schedule follow-up call today.
            </p>
          </div>
        )}
        {urgency === 'warning' && (
          <div className={`mt-3 p-2 rounded-lg ${colors.bg}`}>
            <p className={`text-xs ${colors.text}`}>
              📅 Send renewal reminder to customer.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
