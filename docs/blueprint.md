# **App Name**: CycleTech Global

## Core Features:

- User Authentication: Secure user registration and login with role-based access control (donor, recycler, artist).
- E-waste Listing: Allow users to list e-waste items with details like category, weight, and image upload via Firebase Storage.
- Carbon Savings Calculation: Automatically calculate and display carbon savings based on item weight and category using predefined factors (Laptops: 20kg CO2/kg, Smartphones: 50kg CO2/kg, General E-waste: 2.5kg CO2/kg).
- Realtime Data Display: Update item details (location, carbon saving) in realtime with geospacial location features.
- Role-Based Access Control: Enforce Firestore security rules where only certified recyclers can update item status to 'recycled', and users can only edit/delete their own items.
- Impact Tracking: Aggregate and display total CO2 saved across the platform in real-time.
- AI Tool Recommendation: LLM tool that suggests relevant recycling resources or artistic applications for e-waste based on item category and condition.

## Style Guidelines:

- Primary color: Vibrant cyan (#42C2F5) to convey technology and environmental awareness. 
- Background color: Light gray (#F0F4F7), a very desaturated version of the primary color, for a clean and modern look.
- Accent color: Electric green (#7CFC00), a slightly lighter analogous color, to highlight eco-friendly actions and CTAs.
- Body and headline font: 'Inter', a sans-serif font for clean and modern readability.
- Use clean, line-based icons to represent e-waste categories, user roles, and environmental impact.
- Employ a responsive, grid-based layout for consistent display across devices.
- Use subtle transitions and animations to provide feedback on user actions, like uploading or recycling items.