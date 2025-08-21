# Investment Platform MVP

A comprehensive investment platform built with Next.js, Supabase, and TypeScript. This platform allows users to invest in various plans, earn daily ROI, participate in a referral program, and manage their investments through a professional dashboard.

## Features

### User Features
- **Authentication**: Secure login/register with email verification
- **KYC Verification**: Complete profile verification system
- **Investment Plans**: Multiple investment options with different ROI rates
- **Daily ROI**: Automated daily return calculations and distributions
- **Referral System**: Multi-level referral commissions (5% L1, 2% L2, 1% L3)
- **Wallet Management**: Deposit funds, track balance, and transaction history
- **Withdrawal System**: Request withdrawals with bank details
- **Dashboard**: Comprehensive overview of investments and earnings

### Admin Features
- **Admin Panel**: Dedicated admin interface with authentication
- **User Management**: View and manage all users and KYC status
- **Investment Oversight**: Monitor all investments and performance
- **Withdrawal Processing**: Approve/reject withdrawal requests
- **Analytics Dashboard**: Real-time statistics and metrics

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS with custom design tokens

## Database Schema

### Core Tables
- `profiles` - User profiles and KYC information
- `investment_plans` - Available investment plans
- `investments` - User investments and tracking
- `transactions` - All financial transactions
- `withdrawal_requests` - Withdrawal requests and processing
- `referrals` - Referral tracking and commissions
- `admin_settings` - Platform configuration

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- Supabase account
- Git

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd investment-platform
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Setup Supabase**
   - Create a new Supabase project
   - Copy your project URL and anon key
   - Add environment variables to your deployment platform

4. **Run database migrations**
   Execute the SQL scripts in order:
   - `scripts/001_create_database_schema.sql`
   - `scripts/002_create_profile_trigger.sql`
   - `scripts/003_seed_investment_plans.sql`
   - `scripts/004_seed_admin_settings.sql`
   - `scripts/005_roi_engine.sql`
   - `scripts/006_admin_functions.sql`
   - `scripts/007_seed_demo_data.sql` (optional, for testing)

5. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

### Environment Variables

The following environment variables are automatically configured when using Supabase integration:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key

## Usage

### For Users
1. **Register**: Create account with email verification
2. **Complete KYC**: Fill out profile information for verification
3. **Deposit Funds**: Add money to your wallet
4. **Choose Investment**: Select from available investment plans
5. **Track Progress**: Monitor daily ROI and investment performance
6. **Refer Friends**: Earn commissions through referral program
7. **Request Withdrawals**: Withdraw earnings to your bank account

### For Admins
1. **Admin Login**: Access admin panel at `/admin/login`
2. **Dashboard**: View platform statistics and pending actions
3. **User Management**: Approve KYC requests and manage users
4. **Process Withdrawals**: Review and approve withdrawal requests
5. **Monitor Investments**: Track platform performance and user activity

## Investment Plans

### Basic Plan
- **Minimum**: $100
- **Maximum**: $999
- **Duration**: 30 days
- **Daily ROI**: 3%

### Standard Plan
- **Minimum**: $1,000
- **Maximum**: $4,999
- **Duration**: 60 days
- **Daily ROI**: 3%

### Premium Plan
- **Minimum**: $5,000
- **Maximum**: $19,999
- **Duration**: 90 days
- **Daily ROI**: 3%

### VIP Plan
- **Minimum**: $20,000
- **Maximum**: $99,999
- **Duration**: 120 days
- **Daily ROI**: 3%

## Referral System

- **Level 1**: 5% commission on direct referrals
- **Level 2**: 2% commission on second-level referrals  
- **Level 3**: 1% commission on third-level referrals

## Security Features

- Row Level Security (RLS) policies on all tables
- Secure authentication with Supabase Auth
- Input validation and sanitization
- Protected API routes
- Admin-only access controls
- Audit logging for all transactions

## API Endpoints

### Public Routes
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration

### Protected Routes
- `GET /api/investments` - Get user investments
- `POST /api/investments` - Create new investment
- `POST /api/wallet/deposit` - Process wallet deposit
- `POST /api/withdrawals` - Request withdrawal
- `POST /api/roi/process` - Process daily ROI (admin only)

### Admin Routes
- `POST /api/admin/auth` - Admin authentication
- `GET /api/admin/stats` - Platform statistics
- `PUT /api/admin/kyc/:id` - Update KYC status
- `PUT /api/admin/withdrawals/:id` - Process withdrawal

## Demo Data

The platform includes demo data for testing:

### Demo Users
- **demo@investor.com** - Main demo user with active investments
- **john@example.com** - Referred user with investments
- **sarah@example.com** - Pending KYC user
- **admin@platform.com** - Admin user

### Test Scenarios
- Active investments with daily ROI
- Referral commissions
- Pending withdrawal requests
- KYC approval workflow

## Deployment

This platform is designed to work seamlessly with Vercel:

1. **Push to GitHub**: Commit your code to a GitHub repository
2. **Connect Vercel**: Import your project in Vercel dashboard
3. **Add Supabase Integration**: Configure Supabase integration in Vercel
4. **Deploy**: Automatic deployment with environment variables

## Support

For technical support or questions about the platform:
- Review the documentation above
- Check the demo data and test scenarios
- Examine the database schema and API endpoints
- Test with the provided demo users

## License

This project is for demonstration purposes. Please ensure compliance with financial regulations in your jurisdiction before deploying to production.
