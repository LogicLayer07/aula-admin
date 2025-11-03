# Aula Admin - Setup Guide

Follow these steps to set up your Aula Admin project.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and create a new project
2. Wait for your project to be fully set up
3. Go to **Settings** → **API** in your Supabase dashboard
4. Copy your **Project URL** and **anon/public** key

## Step 3: Configure Environment Variables

1. Copy the example environment file:

   ```bash
   cp env.example .env.local
   ```

2. Edit `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

## Step 4: Set Up Database

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the contents of `supabase/migrations/001_create_users_table.sql`
5. Paste it into the SQL editor and click **Run**

This will:

- Create the `users` table
- Set up Row Level Security (RLS) policies
- Create an automatic `updated_at` trigger

## Step 5: Run Development Server

```bash
npm run dev
```

Your application will be running at [http://localhost:3000](http://localhost:3000)

## Step 6: Test the Application

1. Navigate to [http://localhost:3000](http://localhost:3000)
2. You'll be redirected to the login page
3. Click "Sign up" to create a new account
4. Fill in your details and submit
5. You'll be logged in and redirected to the dashboard

## Database Schema

### Users Table

```sql
users (
  id UUID PRIMARY KEY,              -- References auth.users(id)
  email TEXT UNIQUE NOT NULL,       -- User's email
  full_name TEXT,                   -- User's full name
  avatar_url TEXT,                  -- Profile picture URL
  role TEXT,                        -- User role (admin, user, etc.)
  created_at TIMESTAMP,             -- Account creation date
  updated_at TIMESTAMP              -- Last update date
)
```

## Security Notes

1. **Row Level Security (RLS)** is enabled on the users table
2. Users can only view and update their own data
3. New user records are created automatically during sign up
4. Never commit `.env.local` to version control (it's in .gitignore)

## Project Structure

```
aula-admin/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Protected dashboard
│   ├── login/            # Login page
│   ├── signup/           # Sign up page
│   └── layout.tsx        # Root layout with AuthProvider
├── components/            # Reusable React components
├── contexts/              # React Context providers
│   └── AuthContext.tsx   # Authentication state management
├── lib/                   # Utility libraries
│   ├── supabase/         # Supabase client
│   └── types/            # TypeScript type definitions
└── supabase/             # Supabase migrations
    └── migrations/       # SQL migration files
```

## Authentication Flow

1. **Sign Up**

   - User submits email, password, and full name
   - Supabase Auth creates auth.users record
   - Application creates corresponding users table record
   - User is automatically logged in

2. **Sign In**

   - User submits email and password
   - Supabase Auth validates credentials
   - Session is created
   - User data is fetched from users table

3. **Session Management**

   - AuthContext manages authentication state
   - Session persists across page reloads
   - Automatic refresh of user data

4. **Sign Out**
   - Session is destroyed
   - User is redirected to login page

## Next Steps

- [ ] Customize the user interface
- [ ] Add role-based access control
- [ ] Create additional database tables for courses and content
- [ ] Implement file upload with Supabase Storage
- [ ] Add real-time features with Supabase Realtime
- [ ] Set up email templates in Supabase Auth

## Troubleshooting

### "Invalid API key" error

- Check that your `.env.local` file exists and has the correct values
- Restart the development server after changing environment variables

### User data not showing up

- Verify the users table was created in Supabase
- Check that RLS policies are set up correctly
- Look for errors in the browser console

### Sign up not working

- Confirm email is enabled in Supabase Auth settings
- Check if email confirmations are required (can be disabled for testing)
- Verify RLS policies allow insertion

## Support

For issues with:

- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)
- **Supabase**: [Supabase Documentation](https://supabase.com/docs)
- **TailwindCSS**: [Tailwind Documentation](https://tailwindcss.com/docs)
