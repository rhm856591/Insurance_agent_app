import { useState } from 'react';
import { Calendar, Clock, Plus, CheckCircle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FollowUp {
  id: string;
  scheduledDate: string;
  purpose: string;
  status: 'Scheduled' | 'Completed' | 'Missed' | 'Cancelled';
  notes?: string;
  completedDate?: string;
  priority?: 'Low' | 'Medium' | 'High';
}

interface FollowUpManagerProps {
  followUps: FollowUp[];
  onScheduleNew: (followUp: Omit<FollowUp, 'id'>) => void;
  onUpdate: (id: string, updates: Partial<FollowUp>) => void;
  onDelete: (id: string) => void;
  bestTimeToContact?: string;
}

export default function FollowUpManager({ 
  followUps, 
  onScheduleNew, 
  onUpdate, 
  onDelete,
  bestTimeToContact 
}: FollowUpManagerProps) {
  const [showNewFollowUp, setShowNewFollowUp] = useState(false);
  const [newFollowUp, setNewFollowUp] = useState({
    scheduledDate: '',
    purpose: '',
    notes: '',
    priority: 'Medium' as 'Low' | 'Medium' | 'High'
  });

  const sortedFollowUps = [...followUps].sort((a, b) => {
    // Scheduled first, then by date
    if (a.status === 'Scheduled' && b.status !== 'Scheduled') return -1;
    if (a.status !== 'Scheduled' && b.status === 'Scheduled') return 1;
    return new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime();
  });

  const upcomingFollowUps = sortedFollowUps.filter(f => f.status === 'Scheduled');
  const missedFollowUps = sortedFollowUps.filter(f => {
    if (f.status !== 'Scheduled') return false;
    return new Date(f.scheduledDate) < new Date();
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-semantic-success/20 text-semantic-success border-semantic-success/30';
      case 'Missed':
        return 'bg-semantic-error/20 text-semantic-error border-semantic-error/30';
      case 'Cancelled':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default:
        return 'bg-primary/20 text-primary border-primary/30';
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'High':
        return 'bg-semantic-error/20 text-semantic-error';
      case 'Medium':
        return 'bg-semantic-warning/20 text-semantic-warning';
      default:
        return 'bg-semantic-info/20 text-semantic-info';
    }
  };

  const handleScheduleNew = () => {
    if (!newFollowUp.scheduledDate || !newFollowUp.purpose) return;

    onScheduleNew({
      ...newFollowUp,
      status: 'Scheduled'
    });

    setNewFollowUp({
      scheduledDate: '',
      purpose: '',
      notes: '',
      priority: 'Medium'
    });
    setShowNewFollowUp(false);
  };

  const handleMarkComplete = (id: string) => {
    onUpdate(id, {
      status: 'Completed',
      completedDate: new Date().toISOString()
    });
  };

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-primary-content font-medium text-sm">Follow-ups</h3>
          {missedFollowUps.length > 0 && (
            <p className="text-xs text-semantic-error mt-0.5">
              {missedFollowUps.length} missed follow-up{missedFollowUps.length > 1 ? 's' : ''}
            </p>
          )}
        </div>
        <button
          onClick={() => setShowNewFollowUp(true)}
          className="flex items-center gap-1 px-3 py-1.5 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors text-xs"
        >
          <Plus size={14} />
          <span>Schedule</span>
        </button>
      </div>

      {/* AI Best Time Suggestion */}
      {bestTimeToContact && (
        <div className="mb-3 p-2 bg-primary/10 rounded-lg">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-primary" />
            <span className="text-xs text-primary">
              AI Recommendation: Best time to contact - {bestTimeToContact}
            </span>
          </div>
        </div>
      )}

      {/* New Follow-up Form */}
      <AnimatePresence>
        {showNewFollowUp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3 bg-dark-hover rounded-lg"
          >
            <h4 className="text-xs font-medium text-primary-content mb-3">Schedule New Follow-up</h4>
            <div className="space-y-2">
              <div>
                <label className="text-[10px] text-secondary-content mb-1 block">Date & Time</label>
                <input
                  type="datetime-local"
                  value={newFollowUp.scheduledDate}
                  onChange={(e) => setNewFollowUp({ ...newFollowUp, scheduledDate: e.target.value })}
                  className="w-full px-2 py-1.5 bg-dark-bg rounded text-xs text-primary-content outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="text-[10px] text-secondary-content mb-1 block">Purpose</label>
                <select
                  value={newFollowUp.purpose}
                  onChange={(e) => setNewFollowUp({ ...newFollowUp, purpose: e.target.value })}
                  className="w-full px-2 py-1.5 bg-dark-bg rounded text-xs text-primary-content outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="">Select purpose...</option>
                  <option value="Renewal Discussion">Renewal Discussion</option>
                  <option value="Payment Follow-up">Payment Follow-up</option>
                  <option value="Policy Review">Policy Review</option>
                  <option value="Cross-sell Opportunity">Cross-sell Opportunity</option>
                  <option value="Up-sell Discussion">Up-sell Discussion</option>
                  <option value="General Check-in">General Check-in</option>
                  <option value="Document Collection">Document Collection</option>
                  <option value="Claim Assistance">Claim Assistance</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-secondary-content mb-1 block">Priority</label>
                <div className="flex gap-2">
                  {(['Low', 'Medium', 'High'] as const).map(priority => (
                    <button
                      key={priority}
                      onClick={() => setNewFollowUp({ ...newFollowUp, priority })}
                      className={`flex-1 px-2 py-1 rounded text-xs transition-colors ${
                        newFollowUp.priority === priority
                          ? getPriorityColor(priority)
                          : 'bg-dark-bg text-secondary-content hover:bg-dark-hover'
                      }`}
                    >
                      {priority}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] text-secondary-content mb-1 block">Notes (Optional)</label>
                <textarea
                  value={newFollowUp.notes}
                  onChange={(e) => setNewFollowUp({ ...newFollowUp, notes: e.target.value })}
                  placeholder="Add any additional notes..."
                  rows={2}
                  className="w-full px-2 py-1.5 bg-dark-bg rounded text-xs text-primary-content outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleScheduleNew}
                  disabled={!newFollowUp.scheduledDate || !newFollowUp.purpose}
                  className="flex-1 px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Schedule
                </button>
                <button
                  onClick={() => setShowNewFollowUp(false)}
                  className="px-3 py-1.5 bg-dark-bg text-secondary-content rounded-lg hover:bg-dark-hover transition-colors text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Follow-ups List */}
      <div className="space-y-2">
        {sortedFollowUps.length === 0 ? (
          <div className="text-center py-8 text-secondary-content">
            <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">No follow-ups scheduled</p>
            <p className="text-[10px] mt-1">Click "Schedule" to add one</p>
          </div>
        ) : (
          sortedFollowUps.map((followUp) => {
            const isMissed = followUp.status === 'Scheduled' && new Date(followUp.scheduledDate) < new Date();
            const actualStatus = isMissed ? 'Missed' : followUp.status;

            return (
              <motion.div
                key={followUp.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3 rounded-lg border ${
                  isMissed 
                    ? 'bg-semantic-error/10 border-semantic-error/30' 
                    : 'bg-dark-hover border-dark-border'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xs font-medium text-primary-content">{followUp.purpose}</h4>
                      {followUp.priority && (
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${getPriorityColor(followUp.priority)}`}>
                          {followUp.priority}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-secondary-content">
                      <Calendar size={10} />
                      <span>{formatDate(followUp.scheduledDate)}</span>
                      {isMissed && (
                        <span className="text-semantic-error font-medium">• MISSED</span>
                      )}
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium border ${getStatusColor(actualStatus)}`}>
                    {actualStatus}
                  </span>
                </div>

                {followUp.notes && (
                  <p className="text-[10px] text-secondary-content mb-2 line-clamp-2">
                    {followUp.notes}
                  </p>
                )}

                {followUp.status === 'Scheduled' && (
                  <div className="flex gap-2 pt-2 border-t border-dark-border">
                    <button
                      onClick={() => handleMarkComplete(followUp.id)}
                      className="flex items-center gap-1 px-2 py-1 bg-semantic-success/20 text-semantic-success rounded text-[10px] hover:bg-semantic-success/30 transition-colors"
                    >
                      <CheckCircle size={10} />
                      <span>Complete</span>
                    </button>
                    <button
                      onClick={() => onDelete(followUp.id)}
                      className="flex items-center gap-1 px-2 py-1 bg-semantic-error/20 text-semantic-error rounded text-[10px] hover:bg-semantic-error/30 transition-colors"
                    >
                      <Trash2 size={10} />
                      <span>Delete</span>
                    </button>
                  </div>
                )}

                {followUp.status === 'Completed' && followUp.completedDate && (
                  <div className="text-[10px] text-semantic-success pt-2 border-t border-dark-border">
                    ✓ Completed on {formatDate(followUp.completedDate)}
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </div>

      {/* Summary Stats */}
      {sortedFollowUps.length > 0 && (
        <div className="mt-4 pt-4 border-t border-dark-border grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="text-lg font-bold text-primary">{upcomingFollowUps.length}</div>
            <div className="text-[10px] text-secondary-content">Scheduled</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-semantic-error">{missedFollowUps.length}</div>
            <div className="text-[10px] text-secondary-content">Missed</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-semantic-success">
              {sortedFollowUps.filter(f => f.status === 'Completed').length}
            </div>
            <div className="text-[10px] text-secondary-content">Completed</div>
          </div>
        </div>
      )}
    </div>
  );
}
