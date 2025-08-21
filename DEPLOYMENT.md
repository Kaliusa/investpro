# Deployment Guide

## Quick Deploy to Vercel

### Option 1: One-Click Deploy
1. Click the "Publish" button in the v0 interface
2. Connect your GitHub account
3. Add Supabase integration in Vercel project settings
4. Run database migrations in Supabase SQL editor

### Option 2: Manual Deploy
1. Download the project ZIP from v0
2. Extract and push to GitHub repository
3. Import project in Vercel dashboard
4. Add Supabase integration
5. Deploy automatically

## Database Setup

### Required Scripts (run in order):
1. `001_create_database_schema.sql` - Core tables and RLS policies
2. `002_create_profile_trigger.sql` - Auto-create profiles on signup
3. `003_seed_investment_plans.sql` - Investment plan data
4. `004_seed_admin_settings.sql` - Platform configuration
5. `005_roi_engine.sql` - ROI calculation functions
6. `006_admin_functions.sql` - Admin management functions
7. `007_seed_demo_data.sql` - Demo data (optional)

### Environment Variables
Automatically configured with Supabase integration:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Post-Deployment Checklist

- [ ] Database migrations completed
- [ ] Demo data loaded (optional)
- [ ] Admin account created
- [ ] Investment plans configured
- [ ] ROI engine tested
- [ ] Withdrawal system tested
- [ ] Email verification working
- [ ] All pages loading correctly

## Production Considerations

### Security
- Enable RLS on all tables ✅
- Validate all user inputs ✅
- Use service role key only in API routes ✅
- Implement rate limiting (recommended)
- Add CAPTCHA to forms (recommended)

### Performance
- Database indexing on frequently queried columns
- Image optimization for better loading
- CDN configuration for static assets
- Database connection pooling

### Compliance
- Review financial regulations in your jurisdiction
- Implement proper KYC/AML procedures
- Add terms of service and privacy policy
- Consider regulatory compliance requirements

### Monitoring
- Set up error tracking (Sentry recommended)
- Monitor database performance
- Track user engagement metrics
- Set up uptime monitoring

## Troubleshooting

### Common Issues
1. **Database connection errors**: Check environment variables
2. **Authentication issues**: Verify Supabase configuration
3. **RLS policy errors**: Ensure policies are properly set
4. **ROI not calculating**: Check cron job setup
5. **Admin access denied**: Verify admin user creation

### Support Resources
- Supabase documentation
- Next.js deployment guides
- Vercel troubleshooting docs
- v0 community support
