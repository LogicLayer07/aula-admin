# Dashboard Implementation Guide

## Overview

This document describes the implementation of the Aula Admin Dashboard UI/UX based on the provided screenshot.

## Components Created

### 1. **Sidebar Component** (`/components/dashboard/Sidebar.tsx`)

A fully functional sidebar navigation with:

- **Aula Logo** at the top using the provided `/public/Logo.svg`
- **Main Navigation**:
  - Hjem (Home) - links to `/dashboard`
  - Vis kart (Show Map) - links to `/dashboard/map`
- **Help Section** at the bottom
- **User Profile** with avatar and sign-out functionality
- Active route highlighting
- Smooth hover transitions

### 2. **Dashboard Layout** (`/components/dashboard/DashboardLayout.tsx`)

A reusable layout wrapper that:

- Provides consistent sidebar + main content structure
- Manages responsive design
- Ensures proper scrolling behavior

### 3. **Stats Card Component** (`/components/dashboard/StatsCard.tsx`)

Displays engagement statistics with:

- Clean, minimalist design
- Label and value display
- Responsive grid layout

### 4. **Building Card Component** (`/components/dashboard/BuildingCard.tsx`)

Feature-rich cards showing building information:

- **Image display** with proper Next.js Image optimization
- **Type badges** (Lager, Gård, Annet) with color coding:
  - Lager (Storage) - Teal
  - Gård (Farm) - Green
  - Annet (Other) - Gray
- **Time stamps** (e.g., "47 minutter siden")
- **Action buttons**:
  - "Vis i kart" (Show on map)
  - "Rediger" (Edit)
- Hover effects and smooth transitions

## Pages Created

### 1. **Main Dashboard** (`/app/dashboard/page.tsx`)

Features:

- Welcome message: "Hei!"
- Subtitle: "Her kan du følge med på hva som rører seg inne på plattformen."
- **Engagement Section** with stats:
  - Antall besøkende: 5790
  - Antall bygg: 379
- **Buildings Section** with:
  - "Last ned som .csv" (Download as CSV) button
  - Grid of building cards (3 columns on desktop)
  - Mock data (ready to be replaced with API calls)

### 2. **Map Page** (`/app/dashboard/map/page.tsx`)

- Placeholder page for map functionality
- Consistent layout with main dashboard
- Coming soon message

### 3. **Help Page** (`/app/dashboard/help/page.tsx`)

- FAQ section with common questions
- Contact support section
- Action buttons for email and phone support

## Styling Updates

### **Global CSS** (`/app/globals.css`)

- Updated color scheme to match screenshot
- Light gray background (#F9FAFB)
- Custom scrollbar styling
- Removed dark mode gradient

### **Next.js Configuration** (`/next.config.js`)

- Added Unsplash image domain for remote images
- Enabled image optimization

## Design Features

### Color Palette

- **Background**: Gray-50 (#F9FAFB)
- **Cards**: White with gray borders
- **Text**: Gray-900 for headings, Gray-600 for body
- **Accents**: Teal, Green for badges

### Typography

- **Headings**: Bold, clear hierarchy
- **Body text**: Medium weight for readability
- **Norwegian language** throughout the UI

### User Experience

- **Responsive design**: Works on mobile, tablet, and desktop
- **Smooth transitions**: Hover effects on all interactive elements
- **Loading states**: Proper loading spinners
- **Authentication protection**: All pages check for user authentication

## File Structure

```
/home/me/Elias/aula-admin/
├── app/
│   ├── dashboard/
│   │   ├── page.tsx          # Main dashboard
│   │   ├── map/
│   │   │   └── page.tsx      # Map view
│   │   └── help/
│   │       └── page.tsx      # Help & support
│   └── globals.css           # Global styles
├── components/
│   └── dashboard/
│       ├── Sidebar.tsx       # Navigation sidebar
│       ├── DashboardLayout.tsx  # Layout wrapper
│       ├── StatsCard.tsx     # Statistics cards
│       └── BuildingCard.tsx  # Building information cards
├── public/
│   └── Logo.svg             # Aula logo
└── next.config.js           # Next.js configuration
```

## Usage

### Running the Application

```bash
npm install
npm run dev
```

The dashboard will be available at `http://localhost:3000/dashboard`

### Replacing Mock Data

The building data in `/app/dashboard/page.tsx` uses mock data. Replace it with your API:

```typescript
// Current mock data
const buildings = [
  {
    id: "1",
    title: "Tidligere butikk i sentrum",
    image: "https://images.unsplash.com/...",
    type: "Lager" as const,
    timeAgo: "47 minutter siden",
  },
  // ... more buildings
];

// Replace with API call
useEffect(() => {
  async function fetchBuildings() {
    const response = await fetch("/api/buildings");
    const data = await response.json();
    setBuildings(data);
  }
  fetchBuildings();
}, []);
```

## Features to Add

1. **CSV Export**: Implement actual CSV download functionality
2. **Map Integration**: Add interactive map with building markers
3. **Building CRUD**: Create, edit, and delete buildings
4. **Search & Filter**: Add search and filter options for buildings
5. **Pagination**: Add pagination for large building lists
6. **Real-time Updates**: WebSocket integration for live data

## Customization

### Changing Colors

Update Tailwind classes in components. Main colors used:

- `bg-gray-50` - Background
- `bg-white` - Cards
- `text-gray-900` - Headings
- `border-gray-200` - Borders

### Adding Navigation Items

Edit `/components/dashboard/Sidebar.tsx`:

```typescript
const navigation = [
  { name: "Hjem", href: "/dashboard", icon: HomeIcon },
  { name: "Vis kart", href: "/dashboard/map", icon: MapIcon },
  // Add more items here
];
```

## Notes

- All text is in Norwegian to match the screenshot
- Authentication is handled through the existing AuthContext
- Logo uses the provided SVG file
- Images are optimized using Next.js Image component
- Responsive design uses Tailwind's responsive classes

## Support

For questions or issues, refer to the main README.md or contact the development team.
