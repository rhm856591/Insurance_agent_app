# System Architecture Overview

## 🏗️ Complete Customer Management System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE LAYER                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────┐         ┌──────────────────────────────┐     │
│  │  CustomerListPage │────────▶│     CustomerProfilePage      │     │
│  │                   │         │                               │     │
│  │  • Table View     │         │  • Customer Details           │     │
│  │  • Card View      │         │  • Renewal Countdown          │     │
│  │  • Heatmap View   │         │  • Follow-up Manager          │     │
│  │  • Smart Search   │         │  • Policy Portfolio           │     │
│  │  • Filters        │         │  • Key Moments                │     │
│  └──────────────────┘         │  • Communication Hub          │     │
│                                │  • AI Recommendations         │     │
│                                └──────────────────────────────┘     │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        COMPONENT LAYER                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐  │
│  │ SmartSearchBar   │  │ RenewalCountdown │  │ FollowUpManager │  │
│  │                  │  │                  │  │                 │  │
│  │ • Multi-field    │  │ • Color-coded    │  │ • Schedule      │  │
│  │ • AI suggestions │  │ • Countdown      │  │ • Track         │  │
│  │ • Keyboard nav   │  │ • Progress bar   │  │ • Complete      │  │
│  └──────────────────┘  └──────────────────┘  └─────────────────┘  │
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐                        │
│  │ PolicyPortfolio  │  │   KeyMoments     │                        │
│  │                  │  │                  │                        │
│  │ • Policy details │  │ • AI highlights  │                        │
│  │ • Expandable     │  │ • Importance     │                        │
│  │ • Totals         │  │ • Actions        │                        │
│  └──────────────────┘  └──────────────────┘                        │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    Customer Object                            │  │
│  │                                                               │  │
│  │  • Basic Info (name, age, contact)                          │  │
│  │  • Policies[] (policy details, renewals)                    │  │
│  │  • FollowUps[] (scheduled, completed, missed)               │  │
│  │  • KeyMoments[] (important interactions)                    │  │
│  │  • FamilyMembers[] (dependents)                             │  │
│  │  • Enrichment (income, occupation, PAN)                     │  │
│  │  • Engagement (response rate, preferred time)               │  │
│  │  • AI Data (priority score, sentiment, suggestions)         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       BACKEND API LAYER                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐       │
│  │ Search API     │  │ Follow-ups API │  │ Policies API   │       │
│  │                │  │                │  │                │       │
│  │ GET /search    │  │ POST /followups│  │ GET /policies  │       │
│  │                │  │ GET /followups │  │ GET /policy/:id│       │
│  └────────────────┘  │ PUT /followups │  └────────────────┘       │
│                      │ DELETE /followup│                           │
│  ┌────────────────┐  └────────────────┘  ┌────────────────┐       │
│  │ Key Moments    │                       │ Family API     │       │
│  │                │                       │                │       │
│  │ GET /moments   │                       │ GET /family    │       │
│  │ POST /moments  │                       │ POST /family   │       │
│  └────────────────┘                       └────────────────┘       │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        DATABASE LAYER                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │  customers   │  │   policies   │  │  followups   │             │
│  │              │  │              │  │              │             │
│  │ • id         │  │ • id         │  │ • id         │             │
│  │ • name       │  │ • customer_id│  │ • customer_id│             │
│  │ • dob        │  │ • policy_no  │  │ • scheduled  │             │
│  │ • occupation │  │ • type       │  │ • purpose    │             │
│  │ • ...        │  │ • sum_assured│  │ • status     │             │
│  └──────────────┘  │ • premium    │  │ • priority   │             │
│                    │ • renewal    │  └──────────────┘             │
│  ┌──────────────┐  │ • ...        │                               │
│  │ key_moments  │  └──────────────┘  ┌──────────────┐             │
│  │              │                     │family_members│             │
│  │ • id         │                     │              │             │
│  │ • customer_id│                     │ • id         │             │
│  │ • type       │                     │ • customer_id│             │
│  │ • summary    │                     │ • name       │             │
│  │ • importance │                     │ • relationship│            │
│  │ • ...        │                     │ • ...        │             │
│  └──────────────┘                     └──────────────┘             │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### Search Flow
```
User Input
    │
    ▼
SmartSearchBar
    │
    ├─▶ Filter by name
    ├─▶ Filter by policy
    ├─▶ Filter by phone
    ├─▶ Filter by email
    ├─▶ Filter by PAN
    └─▶ Filter by DOB
    │
    ▼
AI Suggestions
    │
    ▼
Customer Selection
    │
    ▼
Navigate to Profile
```

### Renewal Management Flow
```
Customer Data
    │
    ▼
Calculate Days Until Renewal
    │
    ├─▶ >30 days → Green
    ├─▶ 15-30 days → Amber
    ├─▶ <15 days → Red
    └─▶ Overdue → Red + Alert
    │
    ▼
Display Countdown
    │
    ▼
Agent Action
    │
    ├─▶ Send Reminder
    ├─▶ Schedule Call
    └─▶ Update Status
```

### Follow-up Flow
```
Agent Action
    │
    ├─▶ Schedule New
    │   │
    │   ├─▶ Select Date/Time
    │   ├─▶ Choose Purpose
    │   ├─▶ Set Priority
    │   └─▶ Add Notes
    │       │
    │       ▼
    │   Save to State/API
    │
    ├─▶ Mark Complete
    │   │
    │   ▼
    │   Update Status
    │
    └─▶ Delete
        │
        ▼
        Remove from List
```

### Policy View Flow
```
Customer Profile
    │
    ▼
Load Policies
    │
    ▼
Display Portfolio
    │
    ├─▶ Summary View
    │   │
    │   ├─▶ Total Coverage
    │   └─▶ Annual Premium
    │
    └─▶ Detailed View
        │
        ├─▶ Policy Type
        ├─▶ Sum Assured
        ├─▶ Premium Details
        ├─▶ Dates
        ├─▶ Riders
        └─▶ Progress
```

### Key Moments Flow
```
Customer Interactions
    │
    ├─▶ AI Detection (Future)
    └─▶ Manual Entry
    │
    ▼
Categorize
    │
    ├─▶ Concern
    ├─▶ Opportunity
    ├─▶ Milestone
    ├─▶ Complaint
    └─▶ Praise
    │
    ▼
Set Importance
    │
    ├─▶ Critical
    ├─▶ High
    ├─▶ Medium
    └─▶ Low
    │
    ▼
Display with Actions
    │
    └─▶ Suggested Next Steps
```

---

## 🔄 Component Interaction Map

```
┌─────────────────────────────────────────────────────────────┐
│                    CustomerListPage                          │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              SmartSearchBar                         │    │
│  │  • Filters customers array                         │    │
│  │  • Emits onSearch(query)                          │    │
│  │  • Emits onSelectCustomer(id)                     │    │
│  └────────────────────────────────────────────────────┘    │
│                          │                                   │
│                          ▼                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Filtered Customer List                 │    │
│  │  • Maps through filtered customers                 │    │
│  │  • Renders CustomerCard for each                  │    │
│  └────────────────────────────────────────────────────┘    │
│                          │                                   │
│                          ▼                                   │
│                  onClick → Navigate                          │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  CustomerProfilePage                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           RenewalCountdown                          │    │
│  │  • Receives: renewalDate, policyNumber            │    │
│  │  • Calculates: days remaining, urgency            │    │
│  │  • Displays: countdown, progress, alerts          │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           FollowUpManager                           │    │
│  │  • Receives: followUps[], callbacks               │    │
│  │  • Emits: onScheduleNew, onUpdate, onDelete      │    │
│  │  • Manages: local state for follow-ups           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           PolicyPortfolio                           │    │
│  │  • Receives: policies[]                           │    │
│  │  • Calculates: totals, progress                  │    │
│  │  • Displays: expandable policy cards             │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           KeyMoments                                │    │
│  │  • Receives: moments[]                            │    │
│  │  • Sorts: by importance and date                 │    │
│  │  • Displays: categorized moments with actions    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 State Management

### CustomerListPage State
```typescript
{
  searchQuery: string,
  activeFilter: FilterType,
  viewMode: 'list' | 'table' | 'heatmap',
  filteredCustomers: Customer[]
}
```

### CustomerProfilePage State
```typescript
{
  customer: Customer,
  followUps: FollowUp[],
  interactions: Interaction[],
  newMessages: NewMessage[],
  showCallPopup: boolean,
  activeTab: 'timeline' | 'insights'
}
```

### Component-Level State
```typescript
// SmartSearchBar
{
  query: string,
  suggestions: SearchSuggestion[],
  showSuggestions: boolean,
  selectedIndex: number
}

// FollowUpManager
{
  showNewFollowUp: boolean,
  newFollowUp: FollowUpForm
}

// PolicyPortfolio
{
  expandedPolicy: string | null
}
```

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Security Layers                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Layer 1: Data Masking (Frontend)                          │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • Phone: ****1234                                 │    │
│  │  • Email: ab***@domain.com                        │    │
│  │  • PAN: ****ABCD                                  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 2: Authentication                                    │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • JWT tokens                                      │    │
│  │  • Session management                              │    │
│  │  • Role-based access                               │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 3: API Security                                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • HTTPS only                                      │    │
│  │  • Rate limiting                                   │    │
│  │  • Input validation                                │    │
│  │  • SQL injection prevention                        │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 4: Audit Trail                                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • All actions logged                              │    │
│  │  • User tracking                                   │    │
│  │  • Timestamp recording                             │    │
│  │  • Change history                                  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Design Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    Device Breakpoints                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Mobile (< 640px)                                           │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • Single column layout                            │    │
│  │  • Compact components                              │    │
│  │  • Bottom navigation                               │    │
│  │  • Collapsible sections                            │    │
│  │  • Touch-friendly buttons                          │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Tablet (640px - 1024px)                                    │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • Two column layout                               │    │
│  │  • Expanded components                             │    │
│  │  • Side navigation                                 │    │
│  │  • More details visible                            │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Desktop (> 1024px)                                         │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • Three column layout                             │    │
│  │  • Full components                                 │    │
│  │  • All features visible                            │    │
│  │  • Keyboard shortcuts                              │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Performance Optimization

```
┌─────────────────────────────────────────────────────────────┐
│                Performance Strategies                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Code Splitting                                          │
│     • Lazy load components                                  │
│     • Route-based splitting                                 │
│     • Dynamic imports                                       │
│                                                              │
│  2. Memoization                                             │
│     • useMemo for expensive calculations                    │
│     • useCallback for functions                             │
│     • React.memo for components                             │
│                                                              │
│  3. Virtualization                                          │
│     • Virtual scrolling for long lists                      │
│     • Windowing for large datasets                          │
│     • Pagination for API calls                              │
│                                                              │
│  4. Caching                                                 │
│     • Local storage for preferences                         │
│     • Session storage for temp data                         │
│     • API response caching                                  │
│                                                              │
│  5. Debouncing                                              │
│     • Search input debounced                                │
│     • API calls throttled                                   │
│     • Scroll events optimized                               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Analytics & Monitoring

```
┌─────────────────────────────────────────────────────────────┐
│                  Analytics Events                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  User Actions                                               │
│  • search_performed                                         │
│  • customer_viewed                                          │
│  • followup_scheduled                                       │
│  • policy_expanded                                          │
│  • key_moment_viewed                                        │
│                                                              │
│  Performance Metrics                                        │
│  • page_load_time                                           │
│  • search_response_time                                     │
│  • component_render_time                                    │
│  • api_response_time                                        │
│                                                              │
│  Business Metrics                                           │
│  • renewal_conversion_rate                                  │
│  • followup_completion_rate                                 │
│  • search_success_rate                                      │
│  • agent_productivity                                       │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Future Architecture Enhancements

### Phase 2
- WebSocket for real-time updates
- Redis for caching
- Elasticsearch for advanced search
- Message queue for async tasks

### Phase 3
- Microservices architecture
- GraphQL API
- CDN for static assets
- Load balancing

---

**Architecture Version**: 1.0.0
**Last Updated**: November 2024
**Status**: Production Ready
