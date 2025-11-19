# Customer Management System - Complete Guide

## Overview
The Customer Management System is designed to help LIC agents track and manage existing customers whose policies have already been issued. The system provides AI-driven insights, renewal tracking, payment failure management, and cross-sell/up-sell opportunities.

---

## Features

### 1. Customer List View

#### Three View Modes:
- **Card View**: Detailed cards with customer information, policy details, and AI insights
- **Table View**: Comprehensive table with masked sensitive data (phone, email, PAN)
- **Heatmap View**: Visual priority map based on AI scores

#### Smart Filters:
- **Renewals Due**: Customers with upcoming policy renewals
- **Payment Issues**: Customers with failed payments requiring attention
- **Cross-sell**: Opportunities to sell additional products
- **Up-sell**: Opportunities to upgrade existing policies
- **High Value**: Premium customers
- **Hot/Warm/Cold**: Temperature-based engagement levels
- **Follow-up**: Customers requiring follow-up actions
- **High AI Score**: Customers with AI priority score ≥ 80

#### Data Display (Table View):
- Name & Age
- Policy Number
- Product Name
- Mobile Number (last 4 digits visible: ****1234)
- Email ID (masked: ab***@domain.com)
- PAN (last 4 characters: ****ABCD)
- Income Bracket (₹12.5L format)
- Best Time to Contact
- Tags (priority, high-value, etc.)
- AI Insights Summary

---

### 2. Customer Profile Page

#### Quick Actions:
- **Call**: Initiate call with AI-suggested talking points
- **WhatsApp**: Open WhatsApp communication hub
- **Email**: Send email with AI-generated templates
- **Map**: Navigate to customer location
- **AI Analysis**: Get real-time AI recommendations

#### Customer Information:
- **Policy Details**: Policy number, premium amount
- **Masked Personal Data**: 
  - Phone: ****1234
  - Email: ab***@domain.com
  - PAN: ****ABCD
- **Income Bracket**: Displayed in lakhs (₹12.5L)
- **Best Time to Contact**: Preferred communication window
- **Tags**: Visual indicators for status and opportunities

#### Renewal & Payment Alerts:
**Renewal Due Alert**:
- Visual warning with countdown
- "Send Renewal Reminder" button
- Grace period information

**Payment Failure Alert**:
- Critical alert with urgency indicator
- Grace period countdown (15 days)
- Quick actions:
  - Contact Customer
  - Send Payment Link
- Payment history and failure reason

#### Cross-sell & Up-sell Opportunities:
**Cross-sell Section**:
- AI-identified product recommendations
- Based on customer profile analysis
- Suggested products displayed as chips
- Example: Health Insurance, Pension Plans

**Up-sell Section**:
- Coverage upgrade recommendations
- Premium comparison (current vs. proposed)
- Income-based suggestions
- "Propose Upgrade" action button

#### AI Recommendations:
- **Next Best Action**: 
  - Recommended action type (call/email/WhatsApp)
  - Optimal timing
  - Confidence score
  - AI reasoning
  - Pre-generated message template

- **AI Priority Score**: 
  - Score out of 100
  - Detailed reasoning breakdown
  - Contributing factors

#### Product Assignment:
- View assigned policies/products
- Customer interests tracking
- Ability to assign new products
- AI-suggested product recommendations

#### Communication Hub:
- Integrated messaging (SMS, email, WhatsApp)
- Real-time typing indicators
- Read status tracking
- AI-generated reply suggestions
- Message history with timestamps

#### Timeline:
Chronological history with categorization:
- **Renewal Reminder**: Yellow badge, refresh icon
- **Payment Update**: Blue badge, dollar icon
- **Payment Failure**: Red "URGENT" badge
- **Cross-sell**: Green "OPPORTUNITY" badge
- **Up-sell**: Green "OPPORTUNITY" badge
- **Regular Interactions**: Call, message, email icons
- **New Messages**: Green highlight with "NEW" badge

#### Analytics & Insights:
- **Conversion Gauge**: Probability meter with confidence score
- **Sentiment Graph**: Trend analysis over time
- **Behavior Patterns**: 
  - Response time
  - Preferred communication channel
  - Engagement level

#### Real-time Updates:
- Live message listener
- New message alerts with count
- Auto-scroll to communication hub
- AI analysis trigger for new messages

---

## Data Privacy & Security

### Masked Data Display:
1. **Phone Numbers**: Only last 4 digits visible
   - Format: ****1234
   
2. **Email Addresses**: First 2 characters + domain
   - Format: ab***@domain.com
   
3. **PAN Numbers**: Only last 4 characters
   - Format: ****ABCD

### Full Data Access:
- Available only in secure communication channels
- Logged for audit purposes
- Requires proper authentication

---

## AI-Driven Features

### 1. Priority Scoring:
- Factors considered:
  - Sentiment score
  - Engagement level
  - Recency of interaction
  - Response rate
  - Payment history
  - Policy value

### 2. Next Best Action:
- Action type recommendation
- Optimal timing
- Confidence score (0-100%)
- Reasoning explanation
- Pre-generated message templates

### 3. Opportunity Detection:
**Cross-sell Identification**:
- Based on customer demographics
- Income level analysis
- Existing policy gaps
- Life stage considerations

**Up-sell Identification**:
- Income growth tracking
- Coverage adequacy analysis
- Premium affordability
- Customer satisfaction level

### 4. Risk Detection:
- Payment failure prediction
- Churn risk assessment
- Renewal likelihood
- Engagement drop alerts

---

## Workflow Examples

### Renewal Management:
1. Filter customers by "Renewals Due"
2. View customer profile
3. Check renewal alert section
4. Review AI recommendations
5. Send renewal reminder via preferred channel
6. Track response in timeline
7. Follow up based on AI suggestions

### Payment Failure Resolution:
1. Filter by "Payment Issues"
2. Open customer profile
3. Review payment failure alert
4. Check grace period remaining
5. Contact customer via preferred channel
6. Send payment link
7. Document interaction in timeline
8. Set follow-up reminder

### Cross-sell Opportunity:
1. Filter by "Cross-sell"
2. Review AI-identified opportunities
3. Check customer profile and income
4. Review suggested products
5. Prepare pitch using AI templates
6. Contact during best time window
7. Assign new products if interested
8. Track in timeline

### Up-sell Campaign:
1. Filter by "Up-sell"
2. Review income growth data
3. Check AI upgrade recommendations
4. Calculate new premium
5. Prepare comparison document
6. Contact customer
7. Present upgrade proposal
8. Process if accepted

---

## Best Practices

### Communication:
- Always contact during preferred time windows
- Use customer's preferred channel (WhatsApp/Call/Email)
- Leverage AI-generated message templates
- Personalize based on customer history

### Priority Management:
- Focus on high AI score customers first
- Address payment failures immediately
- Renewals within 30 days are critical
- Balance opportunities with urgent tasks

### Data Handling:
- Never share full PAN/phone in unsecured channels
- Use masked data in screenshots/reports
- Log all customer interactions
- Maintain audit trail

### AI Utilization:
- Review AI reasoning before acting
- Customize AI templates for personal touch
- Track AI recommendation success rate
- Provide feedback on AI suggestions

---

## Technical Details

### Customer Data Structure:
```json
{
  "id": "lead-11",
  "name": "Customer Name",
  "policyNumber": "POL-2022-008",
  "premium": 45000,
  "tags": ["payment-failure", "existing-customer"],
  "enrichment": {
    "income": 1800000,
    "pan": "ABCD1234EF"
  },
  "engagement": {
    "preferredContactTime": "2-4 PM",
    "communicationChannel": "whatsapp"
  },
  "aiPriority": {
    "score": 88,
    "urgencyLevel": "critical"
  }
}
```

### Filter Types:
- `all`: All customers
- `renewal`: Renewal due
- `payment-failure`: Payment issues
- `cross-sell`: Cross-sell opportunities
- `up-sell`: Up-sell opportunities
- `high-value`: High-value customers
- `hot/warm/cold`: Temperature filters
- `followup`: Follow-up required
- `high-score`: AI score ≥ 80

### View Modes:
- `list`: Card view with detailed information
- `table`: Tabular view with masked data
- `heatmap`: Visual priority heatmap

---

## Sample Customers

### Payment Failure Example:
- **Name**: Kavita Desai
- **Policy**: POL-2022-008
- **Issue**: Payment failed - insufficient funds
- **Action**: 15-day extension granted
- **Priority**: Critical (Score: 88)

### Up-sell Example:
- **Name**: Suresh Kumar
- **Policy**: POL-2021-015
- **Opportunity**: Income increased 40%
- **Recommendation**: Upgrade from 50L to 1Cr coverage
- **Priority**: High (Score: 90)

### Renewal Example:
- **Name**: Amit Patel
- **Policy**: POL-2023-001
- **Status**: Renewal due within 30 days
- **Opportunity**: Cross-sell health coverage
- **Priority**: Medium (Score: 75)

---

## Navigation

### Access Customer Management:
1. From Home: Click "Customers" card
2. From Bottom Nav: Tap "Customers" icon
3. From AI Assistant: Ask "Show customers with renewals due"

### Quick Filters:
- Tap filter chips at top of list
- Use search bar for name/location/tag search
- Switch view modes with top-right toggle

### Customer Profile:
- Tap any customer card
- Use quick actions for immediate contact
- Scroll to Communication Hub for messaging
- Check Timeline for interaction history

---

## Support & Troubleshooting

### Common Issues:

**Q: Why can't I see full phone numbers?**
A: Phone numbers are masked for security. Full numbers available in call/message actions.

**Q: How is AI priority calculated?**
A: Based on sentiment, engagement, recency, response rate, and policy value.

**Q: What triggers a payment failure alert?**
A: Failed payment attempts with active grace period.

**Q: How often are AI scores updated?**
A: Real-time with each interaction, or manually via "Refresh AI" button.

---

## Future Enhancements

- Automated renewal reminders
- Payment link generation
- Document upload for policy changes
- Video call integration
- Multi-language support
- Bulk actions for filtered customers
- Advanced analytics dashboard
- Predictive churn modeling

---

## Conclusion

The Customer Management System provides a comprehensive solution for managing existing LIC customers with AI-driven insights, automated workflows, and intelligent opportunity detection. By leveraging masked data display, real-time updates, and smart prioritization, agents can efficiently manage their customer portfolio while maintaining data security and maximizing revenue opportunities.
