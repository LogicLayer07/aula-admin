# Aula Admin

Admin Site for Aula — manage courses, users, and content with secure, role-based access.

## Tech Stack

- **Next.js 15+** - React framework with App Router
- **Supabase** - Backend as a Service (using supabase-js)
- **TailwindCSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

## Features

- ✅ Authentication with Supabase Auth
- ✅ User management with AuthContext
- ✅ Protected routes
- ✅ User data fetched from Supabase users table
- ✅ Modern, responsive UI with TailwindCSS
- ✅ TypeScript for type safety

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project on [Supabase](https://supabase.com)
2. Go to Settings > API to get your credentials
3. Copy `.env.local.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Create Users Table in Supabase

Run this SQL in your Supabase SQL Editor:

```sql
-- Create users table
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own data"
  ON users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own data"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Allow service role to insert (for sign up)
CREATE POLICY "Service role can insert users"
  ON users FOR INSERT
  WITH CHECK (true);
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Project Structure

```
aula-admin/
├── app/                    # Next.js App Router
│   ├── dashboard/         # Protected dashboard page
│   ├── login/            # Login page
│   ├── signup/           # Sign up page
│   ├── layout.tsx        # Root layout with AuthProvider
│   ├── page.tsx          # Home page (redirects)
│   └── globals.css       # Global styles
├── components/            # Reusable components
│   └── ProtectedRoute.tsx # Route protection component
├── contexts/              # React contexts
│   └── AuthContext.tsx   # Authentication context
├── lib/                   # Utility libraries
│   ├── supabase/
│   │   └── client.ts     # Supabase client
│   └── types/
│       └── user.ts       # User type definitions
├── .env.local.example    # Environment variables template
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # TailwindCSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Authentication Flow

1. **Sign Up**: Creates user in Supabase Auth and users table
2. **Sign In**: Authenticates with Supabase Auth
3. **Session Management**: AuthContext manages session state
4. **User Data**: Fetched from users table on auth state change
5. **Protected Routes**: Redirects to login if not authenticated

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Next Steps

- [ ] Add role-based access control
- [ ] Implement course management
- [ ] Add user management interface
- [ ] Create content management system
- [ ] Add file upload with Supabase Storage
- [ ] Implement real-time features with Supabase Realtime

## License

MIT
