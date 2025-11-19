# Leads vs Customers - Complete Separation

## 🎯 Key Differences

### Leads (Prospects)
**Location**: `/leads` routes
**Data File**: `src/data/mock/leads.json` (existing)
**ID Format**: `lead-1`, `lead-2`, `lead-3`, etc.

**Characteristics**:
- ❌ **NO issued policies** (prospects only)
- 🎯 Focus on **conversion**
- 📊 Conversion probability tracking
- 🔥 Temperature tracking (hot/warm/cold)
- 💬 Initial engagement and nurturing
- 📝 Product interest (not yet purchased)
- 🎪 Lead source tracking
- 📈 Conversion funnel metrics

**Example Lead**:
```json
{
  "id": "lead-1",
  "name": "Potential Customer",
  "productInterest": ["Term Life", "Health Insurance"],
  "policyNumber": null,  // NO POLICY YET
  "policies": [],        // EMPTY - No issued policies
  "conversionProbability": 75,
  "temperature": "hot"
}
```

---

### Customers (Existing Policyholders)
**Location**: `/customers` routes
**Data File**: `src/data/mock/customers.json` (NEW)
**ID Format**: `cust-001`, `cust-002`, `cust-003`, etc.

**Characteristics**:
- ✅ **HAS issued policies** (active policyholders)
- 🔄 Focus on **retention & growth**
- 📋 Policy management and renewals
- 💰 Premium payment tracking
- 🔔 Renewal reminders
- 📈 Cross-sell & up-sell opportunities
- 👨‍👩‍👧‍👦 Family member tracking
- 📅 Follow-up scheduling
- ⭐ Key moments tracking
- 💳 Payment failure management

**Example Customer**:
```json
{
  "id": "cust-001",
  "name": "Rajesh Kumar",
  "policyNumber": "LIC-2020-1001",  // HAS POLICY
  "policies": [                      // ACTIVE POLICIES
    {
      "policyNumber": "LIC-2020-1001",
      "policyType": "Whole Life Plan",
      "sumAssured": 15000000,
      "premium": 45000,
      "status": "Active",
      "renewalDate": "2024-12-10"
    }
  ],
  "tags": ["existing-customer", "renewal-due"],
  "followUps": [...],
  "keyMoments": [...]
}
```

---

## 📊 Data Structure Comparison

| Field | Leads | Customers |
|-------|-------|-----------|
| **ID Format** | `lead-X` | `cust-XXX` |
| **Policy Number** | ❌ null | ✅ LIC-YYYY-XXXX |
| **Policies Array** | ❌ Empty [] | ✅ Full array with details |
| **Policy Status** | ❌ N/A | ✅ Active/Lapsed/Paid-up |
| **Renewal Date** | ❌ N/A | ✅ Required |
| **Follow-ups** | ⚠️ Optional | ✅ Common |
| **Key Moments** | ⚠️ Rare | ✅ Common |
| **Family Members** | ⚠️ Optional | ✅ Common |
| **Temperature** | ✅ Hot/Warm/Cold | ⚠️ Less relevant |
| **Conversion Probability** | ✅ Primary metric | ⚠️ Less relevant |
| **Tags** | `interested`, `follow-up` | `renewal-due`, `payment-failure`, `cross-sell` |

---

## 🗂️ File Structure

```
src/data/mock/
├── leads.json              # Prospects (NO policies)
│   ├── lead-1
│   ├── lead-2
│   └── lead-3
│
└── customers.json          # Existing customers (HAS policies)
    ├── cust-001
    ├── cust-002
    ├── cust-003
    ├── cust-004
    └── cust-005
```

---

## 🔀 Customer Journey Flow

```
┌─────────────┐
│    LEAD     │  (Prospect)
│  lead-1     │
│             │
│ • No policy │
│ • Hot/Warm  │
│ • Converting│
└──────┬──────┘
       │
       │ Policy Issued
       │ (Conversion)
       ▼
┌─────────────┐
│  CUSTOMER   │  (Policyholder)
│  cust-001   │
│             │
│ • Has policy│
│ • Active    │
│ • Renewals  │
└─────────────┘
```

---

## 🎯 Use Cases

### Lead Management (`/leads`)
1. **Prospecting**: Finding new potential customers
2. **Nurturing**: Building relationships with prospects
3. **Converting**: Moving leads through sales funnel
4. **Qualifying**: Assessing lead quality and fit
5. **Following up**: Persistent engagement until conversion

### Customer Management (`/customers`)
1. **Renewal Management**: Ensuring policy continuity
2. **Payment Tracking**: Managing premium payments
3. **Cross-selling**: Offering additional products
4. **Up-selling**: Upgrading existing coverage
5. **Retention**: Keeping customers satisfied
6. **Service**: Handling claims and queries

---

## 📋 Sample Data

### 5 Customers Created

1. **cust-001: Rajesh Kumar**
   - Whole Life Plan (₹45,000/yr)
   - Renewal due Dec 2024
   - Cross-sell opportunity: Pension Plans

2. **cust-002: Meera Patel**
   - Endowment Plan (₹35,000/yr)
   - Up-sell opportunity: Child Education
   - High priority (Score: 94)

3. **cust-003: Vikram Singh**
   - Money Back Plan (₹55,000/yr)
   - Payment failure - needs attention
   - Critical priority

4. **cust-004: Anita Deshmukh**
   - Term Life (₹28,000/yr)
   - Cross-sell: Health Insurance
   - Medium priority

5. **cust-005: Suresh Iyer**
   - Pension Plan (₹40,000/yr)
   - Low engagement - needs re-engagement
   - Low priority

---

## 🔧 Technical Implementation

### Routes

**Leads**:
```typescript
/leads              → LeadListPage
/leads/:id          → LeadProfilePage (id = lead-1, lead-2, etc.)
```

**Customers**:
```typescript
/customers          → CustomerListPage
/customers/:id      → CustomerProfilePage (id = cust-001, cust-002, etc.)
```

### Data Files

**Leads**:
```typescript
import leadsData from '../data/mock/leads.json';
// Contains: lead-1, lead-2, lead-3, etc.
```

**Customers**:
```typescript
import customersData from '../data/mock/customers.json';
// Contains: cust-001, cust-002, cust-003, etc.
```

---

## ✅ Verification Checklist

- [x] Separate data files created
  - [x] `leads.json` (existing)
  - [x] `customers.json` (NEW)

- [x] Different ID formats
  - [x] Leads: `lead-X`
  - [x] Customers: `cust-XXX`

- [x] Customers have policies
  - [x] All 5 customers have issued policies
  - [x] Policy numbers in format `LIC-YYYY-XXXX`
  - [x] All policies have status "Active"

- [x] Different routes
  - [x] `/leads/:id` uses leads data
  - [x] `/customers/:id` uses customers data

- [x] No overlap
  - [x] No `lead-X` IDs in customers.json
  - [x] No `cust-XXX` IDs in leads.json

---

## 🎨 UI Differences

### Lead Page Features
- Conversion probability gauge
- Temperature indicators (Hot/Warm/Cold)
- Lead source tracking
- Qualification status
- Next best action for conversion

### Customer Page Features (Additional)
- ✅ **Renewal countdown** with color coding
- ✅ **Policy portfolio** with detailed view
- ✅ **Follow-up manager** with scheduling
- ✅ **Key moments** highlighting
- ✅ **Payment failure alerts**
- ✅ **Cross-sell opportunities**
- ✅ **Up-sell recommendations**
- ✅ **Family members** display

---

## 📊 Metrics Tracking

### Lead Metrics
- Conversion rate
- Lead quality score
- Time to conversion
- Lead source effectiveness
- Agent performance

### Customer Metrics
- Renewal rate
- Policy lapse rate
- Cross-sell conversion
- Up-sell success rate
- Customer lifetime value
- Payment failure rate
- Customer satisfaction

---

## 🔄 Migration Path

When a lead converts to a customer:

1. **Create customer record** with new ID (`cust-XXX`)
2. **Copy relevant data** from lead
3. **Add policy information** (issued policy details)
4. **Update tags** (remove lead tags, add customer tags)
5. **Archive lead record** (mark as converted)
6. **Link records** (maintain conversion history)

---

## 🚀 Benefits of Separation

### For Agents
- ✅ Clear distinction between prospects and customers
- ✅ Different workflows for each
- ✅ Focused actions based on status
- ✅ Better organization

### For System
- ✅ Cleaner data structure
- ✅ Easier to maintain
- ✅ Better performance (smaller datasets)
- ✅ Clearer business logic

### For Business
- ✅ Accurate metrics
- ✅ Better reporting
- ✅ Clear funnel tracking
- ✅ Improved decision making

---

## 📝 Summary

**Before**: 
- ❌ Same IDs (`lead-1`, `lead-2`) used for both
- ❌ Confusing data structure
- ❌ Mixed prospects and customers

**After**:
- ✅ Separate IDs (`lead-X` vs `cust-XXX`)
- ✅ Clear data separation
- ✅ Distinct workflows
- ✅ All customers have issued policies
- ✅ Different routes and pages

---

**Status**: ✅ **COMPLETE**

**Files Updated**:
- Created: `src/data/mock/customers.json`
- Updated: `src/pages/CustomerListPage.tsx`
- Updated: `src/pages/CustomerProfilePage.tsx`
- Deleted: `src/data/mock/customers_enhanced.json` (old file with wrong IDs)

**Next Steps**:
1. Test `/customers` route with new data
2. Verify all 5 customers display correctly
3. Test policy portfolio component
4. Test renewal countdown
5. Test follow-up manager

---

*Last Updated: November 2024*
*Version: 2.0.0 - Complete Separation*
