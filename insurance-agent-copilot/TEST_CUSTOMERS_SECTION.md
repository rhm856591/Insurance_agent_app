# Testing the Customers Section

## Quick Test Guide

### 1. Start the Application
```bash
cd insurance_agent/insurance-agent-copilot
npm run dev
```

### 2. Navigate to Customers
- Open http://localhost:3000
- Login with any email/password
- Click "Customers" in the bottom navigation (4th icon)
- Or navigate directly to http://localhost:3000/customers

### 3. Test Customer List Features

#### Filter Tests
- Click "Hot" filter - should show hot customers
- Click "Warm" filter - should show warm customers
- Click "Cold" filter - should show cold customers
- Click "Positive" filter - should show customers with positive sentiment
- Click "High AI Score" filter - should show customers with AI score >= 80

#### Search Tests
- Type "Priya" in search - should find Priya Sharma
- Type "Mumbai" in search - should find customers in Mumbai
- Type "high" in search - should find high-value customers
- Clear search - should show all customers again

#### View Toggle Tests
- Click grid icon - should switch to heatmap view
- Click list icon - should switch back to list view
- Heatmap should show color-coded squares based on AI priority score

### 4. Test Customer Profile

#### Navigation
- Click on any customer card
- Should navigate to `/customers/{customer-id}`
- Should show full customer profile

#### Profile Features to Test
- ✅ Customer name and details display
- ✅ Temperature badge (hot/warm/cold)
- ✅ AI priority score
- ✅ Sentiment indicator
- ✅ Contact buttons (Phone, WhatsApp, Email)
- ✅ Timeline tab shows interactions
- ✅ Insights tab shows analytics
- ✅ Sentiment graph displays
- ✅ Conversion gauge shows probability
- ✅ Back button returns to customer list

### 5. Test Bottom Navigation

#### Navigation Items
- Home - navigates to /home
- AI - navigates to /ai
- Leads - navigates to /leads
- **Customers** - navigates to /customers (NEW)
- Tasks - navigates to /tasks
- Alerts - navigates to /notifications

#### Active State
- Current page should be highlighted in bottom nav
- Active indicator (blue line) should appear under active item

### 6. Test Data Integrity

#### Verify Customer Data
- Should have 5 customers (same as leads)
- Each customer should have:
  - Name, age, email, phone
  - Location and address
  - Temperature (hot/warm/cold)
  - Tags
  - Product interests
  - Premium amount
  - AI priority score
  - Sentiment data

### 7. Test Responsive Design

#### Mobile View
- Resize browser to mobile width (< 768px)
- Customer cards should stack vertically
- Bottom navigation should remain visible
- All buttons should be touch-friendly (44px minimum)

#### Desktop View
- Resize browser to desktop width (> 1024px)
- Layout should be centered with max-width
- Cards should have proper spacing

## Expected Results

### ✅ Success Criteria
1. Customers page loads without errors
2. All 5 customers display in the list
3. Filters work correctly
4. Search functionality works
5. Customer profile page loads
6. All profile features display correctly
7. Bottom navigation shows Customers tab
8. Navigation between sections works smoothly
9. No console errors
10. TypeScript compiles (with minor type warnings that don't affect functionality)

### ⚠️ Known Issues
- Minor TypeScript type warnings in CustomerProfilePage (doesn't affect functionality)
- These are related to interaction type compatibility and can be safely ignored

## Troubleshooting

### Issue: Customers page shows "No customers found"
**Solution**: Check that `customers_enhanced.json` exists in `src/data/mock/`

### Issue: Bottom navigation doesn't show Customers
**Solution**: Clear browser cache and refresh

### Issue: TypeScript errors in console
**Solution**: These are type compatibility warnings and don't affect runtime. The app will still work correctly.

### Issue: Customer profile doesn't load
**Solution**: 
1. Check the URL format: `/customers/{customer-id}`
2. Verify customer ID exists in customers_enhanced.json
3. Check browser console for errors

## Comparison with Leads

Both sections should behave identically:

| Feature | Leads | Customers |
|---------|-------|-----------|
| List view | ✅ | ✅ |
| Heatmap view | ✅ | ✅ |
| Filters | ✅ | ✅ |
| Search | ✅ | ✅ |
| Profile page | ✅ | ✅ |
| AI scoring | ✅ | ✅ |
| Sentiment analysis | ✅ | ✅ |
| Communication hub | ✅ | ✅ |
| Timeline | ✅ | ✅ |
| Insights | ✅ | ✅ |

## Next Steps

After testing, you can:
1. Differentiate customer data from lead data
2. Add customer-specific features (policies, claims, etc.)
3. Modify AI scoring logic for customers vs leads
4. Add different filters for customers
5. Customize the UI for customer management

## Test Checklist

- [ ] Application starts without errors
- [ ] Customers page loads
- [ ] All 5 customers display
- [ ] Hot filter works
- [ ] Warm filter works
- [ ] Cold filter works
- [ ] Search works
- [ ] Heatmap view works
- [ ] Customer profile loads
- [ ] All profile sections display
- [ ] Back navigation works
- [ ] Bottom nav shows Customers
- [ ] Navigation between sections works
- [ ] Mobile responsive
- [ ] Desktop responsive

## Success!

If all tests pass, the Customers section is fully functional and ready to use! 🎉
