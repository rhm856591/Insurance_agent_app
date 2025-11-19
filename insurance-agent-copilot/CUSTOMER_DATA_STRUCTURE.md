# Customer Data Structure - Complete Guide

## 🎯 Key Differences: Leads vs Customers

### Leads (Prospects - NOT Customers)
```json
{
  "id": "lead-1",
  "name": "Potential Customer",
  "age": 35,
  "gender": "Male",
  "productInterest": ["Term Life", "Health Insurance"],  // INTEREST ONLY
  "conversionProbability": 75,
  "temperature": "hot",
  "policyNumber": null,  // NO POLICY
  "policies": []         // EMPTY
}
```

### Customers (Existing Policyholders)
```json
{
  "id": "cust-001",
  "name": "Rajesh Kumar",
  "age": 45,
  "gender": "Male",
  "isHNI": true,
  "proposerDetails": {
    "name": "Rajesh Kumar",
    "relationship": "Self",
    "age": 45,
    "gender": "Male"
  },
  "policies": [
    {
      "policyNumber": "LIC-2020-1001",
      "productName": "Jeevan Umang",
      "policyType": "Whole Life Plan",
      "sumAssured": 15000000,
      "premium": 45000,
      "status": "Active",
      "lifeInsured": {
        "name": "Rajesh Kumar",
        "relationship": "Self",
        "age": 45,
        "gender": "Male"
      }
    }
  ],
  "crossSellOpportunities": ["Pension Plans"],
  "upSellOpportunities": ["Increase coverage to 2Cr"]
}
```

---

## 📋 Complete Customer Fields

### Basic Information
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `id` | string | ✅ | `"cust-001"` | Format: cust-XXX |
| `name` | string | ✅ | `"Rajesh Kumar"` | Proposer name |
| `age` | number | ✅ | `45` | Current age |
| `gender` | string | ✅ | `"Male"` / `"Female"` | **NEW FIELD** |
| `dateOfBirth` | string | ✅ | `"1979-03-15"` | ISO format |
| `email` | string | ✅ | `"rajesh@example.com"` | Masked in UI |
| `phone` | string | ✅ | `"+91-9876501234"` | Masked in UI |
| `location` | string | ✅ | `"Delhi, NCR"` | City, State |
| `address` | string | ✅ | `"45 Connaught Place"` | Full address |

### Customer Classification
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `isHNI` | boolean | ✅ | `true` / `false` | **NEW FIELD** - High Net Worth Individual |
| `tags` | array | ✅ | `["HNI", "renewal-due"]` | Includes HNI/Non-HNI tag |

### Policy Information (REQUIRED for Customers)
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `policies` | array | ✅ | See below | **MUST have at least 1 policy** |
| `premium` | number | ✅ | `45000` | Total annual premium |

### Proposer Details (NEW)
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `proposerDetails` | object | ✅ | See below | **NEW FIELD** - Person who owns the policy |
| `proposerDetails.name` | string | ✅ | `"Rajesh Kumar"` | Usually same as customer name |
| `proposerDetails.relationship` | string | ✅ | `"Self"` | Relationship to life insured |
| `proposerDetails.age` | number | ✅ | `45` | Proposer age |
| `proposerDetails.gender` | string | ✅ | `"Male"` | Proposer gender |
| `proposerDetails.dateOfBirth` | string | ✅ | `"1979-03-15"` | Proposer DOB |

### Opportunities (Replaces productInterest)
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `crossSellOpportunities` | array | ✅ | `["Pension Plans"]` | **NEW FIELD** - Additional products to sell |
| `upSellOpportunities` | array | ✅ | `["Increase to 2Cr"]` | **NEW FIELD** - Coverage upgrades |

### Family Members
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `familyMembers` | array | ✅ | See below | Dependents and family |
| `familyMembers[].name` | string | ✅ | `"Sunita Kumar"` | Family member name |
| `familyMembers[].relationship` | string | ✅ | `"Spouse"` | Relationship type |
| `familyMembers[].age` | number | ✅ | `42` | Current age |
| `familyMembers[].isDependent` | boolean | ✅ | `true` | Is financially dependent |

### Enrichment Data
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `enrichment.income` | number | ✅ | `1800000` | Annual income |
| `enrichment.dependents` | number | ✅ | `3` | Number of dependents |
| `enrichment.pan` | string | ✅ | `"ABCD1234EF"` | **Masked in UI** |
| `enrichment.occupation` | string | ✅ | `"Business Owner"` | **NEW FIELD** |
| `enrichment.companyName` | string | ⚠️ | `"Kumar Enterprises"` | Optional |

---

## 📋 Policy Object Structure

### Required Fields
```json
{
  "policyNumber": "LIC-2020-1001",
  "policyType": "Whole Life Plan",
  "productName": "Jeevan Umang",
  "sumAssured": 15000000,
  "premium": 45000,
  "premiumFrequency": "Annual",
  "tenure": 30,
  "policyTerm": 30,
  "paymentTerm": 25,
  "startDate": "2020-04-10",
  "maturityDate": "2050-04-10",
  "renewalDate": "2024-12-10",
  "status": "Active",
  "lifeInsured": {
    "name": "Rajesh Kumar",
    "relationship": "Self",
    "age": 45,
    "gender": "Male",
    "dateOfBirth": "1979-03-15"
  },
  "riders": ["Accidental Death Benefit", "Critical Illness"]
}
```

### Policy Fields Explained
| Field | Type | Required | Example | Notes |
|-------|------|----------|---------|-------|
| `policyNumber` | string | ✅ | `"LIC-2020-1001"` | Unique policy ID |
| `policyType` | string | ✅ | `"Whole Life Plan"` | Policy category |
| `productName` | string | ✅ | `"Jeevan Umang"` | **NEW FIELD** - Actual product name |
| `sumAssured` | number | ✅ | `15000000` | Coverage amount |
| `premium` | number | ✅ | `45000` | Annual premium |
| `premiumFrequency` | string | ✅ | `"Annual"` | Payment frequency |
| `tenure` | number | ✅ | `30` | Policy duration |
| `policyTerm` | number | ✅ | `30` | Total term |
| `paymentTerm` | number | ✅ | `25` | Payment period |
| `startDate` | string | ✅ | `"2020-04-10"` | Policy start |
| `maturityDate` | string | ✅ | `"2050-04-10"` | Policy maturity |
| `renewalDate` | string | ✅ | `"2024-12-10"` | Next renewal |
| `status` | string | ✅ | `"Active"` | Policy status |
| `lifeInsured` | object | ✅ | See below | **NEW FIELD** - Person insured |
| `riders` | array | ✅ | `["Critical Illness"]` | Attached riders |

### Life Insured Object (NEW)
```json
{
  "name": "Rajesh Kumar",
  "relationship": "Self",
  "age": 45,
  "gender": "Male",
  "dateOfBirth": "1979-03-15"
}
```

**Important**: 
- If `relationship === "Self"`, proposer and life insured are same person
- If `relationship !== "Self"`, they are different (e.g., husband buying for wife)

---

## 🎨 UI Display Rules

### Customer Card (List View)

**Prominently Display**:
1. **Policy Information** (Top section with gradient background)
   - Product Name (e.g., "Jeevan Umang")
   - Policy Number (e.g., "LIC-2020-1001")
   - HNI Badge (if applicable)
   - Coverage Amount (e.g., "₹1.5Cr")
   - Premium (e.g., "₹45K")
   - Status (e.g., "Active")

2. **Life Insured** (if different from proposer)
   - Name and relationship
   - Only show if `lifeInsured.relationship !== "Self"`

3. **Customer Details**
   - Gender
   - Income
   - Family: "2 dependents"

4. **Opportunities**
   - Cross-sell badges (green with 📈)
   - Up-sell badges (blue with ⬆️)

### Customer Profile (Detail View)

**Show All Fields**:
- Proposer Details section
- Complete policy portfolio
- Life insured for each policy
- Family members list
- Cross-sell/up-sell opportunities
- Follow-ups
- Key moments
- Past conversation summary

---

## 📊 Sample Data

### Customer 1: Self-Insured HNI
```json
{
  "id": "cust-001",
  "name": "Rajesh Kumar",
  "gender": "Male",
  "isHNI": true,
  "proposerDetails": {
    "name": "Rajesh Kumar",
    "relationship": "Self"
  },
  "policies": [{
    "productName": "Jeevan Umang",
    "lifeInsured": {
      "name": "Rajesh Kumar",
      "relationship": "Self"
    }
  }],
  "familyMembers": [
    {"name": "Sunita Kumar", "relationship": "Spouse", "isDependent": true},
    {"name": "Ananya Kumar", "relationship": "Daughter", "isDependent": true}
  ],
  "crossSellOpportunities": ["Pension Plans"],
  "upSellOpportunities": ["Increase to 2Cr"]
}
```

### Customer 2: Non-HNI with Cross-sell
```json
{
  "id": "cust-004",
  "name": "Anita Deshmukh",
  "gender": "Female",
  "isHNI": false,
  "tags": ["Non-HNI", "cross-sell-opportunity"],
  "crossSellOpportunities": ["Health Insurance"],
  "upSellOpportunities": [],
  "familyMembers": [
    {"name": "Isha Deshmukh", "relationship": "Daughter", "isDependent": true}
  ]
}
```

---

## ✅ Validation Rules

### Required for ALL Customers:
- [x] Must have `id` in format `cust-XXX`
- [x] Must have `gender` field
- [x] Must have `isHNI` boolean
- [x] Must have `proposerDetails` object
- [x] Must have at least 1 policy in `policies` array
- [x] Each policy must have `productName`
- [x] Each policy must have `lifeInsured` object
- [x] Must have `crossSellOpportunities` array (can be empty)
- [x] Must have `upSellOpportunities` array (can be empty)
- [x] Must have `familyMembers` array (can be empty)
- [x] Tags must include "HNI" or "Non-HNI"

### Data Masking in UI:
- Phone: Show only last 4 digits (`****1234`)
- Email: Mask username (`ab***@domain.com`)
- PAN: Show only last 4 characters (`****34EF`)

---

## 🔄 Migration from Old Structure

### Old Structure (WRONG):
```json
{
  "id": "lead-1",  // ❌ Wrong ID format
  "productInterest": ["Term Life"],  // ❌ For leads only
  "conversionProbability": 75,  // ❌ For leads only
  "temperature": "hot",  // ❌ For leads only
  "policies": []  // ❌ Empty for customers
}
```

### New Structure (CORRECT):
```json
{
  "id": "cust-001",  // ✅ Correct ID format
  "gender": "Male",  // ✅ Required
  "isHNI": true,  // ✅ Required
  "proposerDetails": {...},  // ✅ Required
  "policies": [{...}],  // ✅ Must have policies
  "crossSellOpportunities": [...],  // ✅ Replaces productInterest
  "upSellOpportunities": [...]  // ✅ New field
}
```

---

## 📝 Summary of Changes

### Added Fields:
1. ✅ `gender` - Male/Female
2. ✅ `isHNI` - true/false
3. ✅ `proposerDetails` - Object with proposer info
4. ✅ `crossSellOpportunities` - Array of products to cross-sell
5. ✅ `upSellOpportunities` - Array of upgrade opportunities
6. ✅ `policies[].productName` - Actual product name
7. ✅ `policies[].lifeInsured` - Object with insured person details
8. ✅ `enrichment.occupation` - Customer occupation

### Removed Fields (for Customers):
1. ❌ `productInterest` - Replaced by crossSellOpportunities
2. ❌ `conversionProbability` - Only for leads
3. ❌ `temperature` - Only for leads

### Changed Fields:
1. 🔄 `tags` - Now includes "HNI" or "Non-HNI"
2. 🔄 `policies` - Must have at least 1 policy (not empty)

---

## 🎯 Use Cases

### Display Policy on Card:
```typescript
const policy = customer.policies[0];
return (
  <div>
    <h3>{policy.productName}</h3>
    <p>{policy.policyNumber}</p>
    <p>Coverage: ₹{(policy.sumAssured / 10000000).toFixed(1)}Cr</p>
    {customer.isHNI && <Badge>HNI</Badge>}
  </div>
);
```

### Show Life Insured:
```typescript
const policy = customer.policies[0];
if (policy.lifeInsured.relationship !== "Self") {
  return (
    <div>
      Life Insured: {policy.lifeInsured.name} ({policy.lifeInsured.relationship})
    </div>
  );
}
```

### Display Opportunities:
```typescript
{customer.crossSellOpportunities.map(opp => (
  <Badge color="green">📈 {opp}</Badge>
))}
{customer.upSellOpportunities.map(opp => (
  <Badge color="blue">⬆️ {opp}</Badge>
))}
```

### Show Family:
```typescript
const dependents = customer.familyMembers.filter(m => m.isDependent);
return <p>Family: {dependents.length} dependent(s)</p>;
```

---

**Status**: ✅ Complete
**Version**: 2.0.0
**Last Updated**: November 2024
