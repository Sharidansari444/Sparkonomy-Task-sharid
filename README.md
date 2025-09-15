# Frontend Dev Assignment - Invoice Dashboard

A responsive React application built with Vite and Tailwind CSS, designed to match the Figma design exactly.

## Features

- **Responsive Design**: Mobile-first approach with a maximum width container
- **Modern UI**: Clean, professional interface with gradient backgrounds
- **Status Management**: Various invoice status badges (Paid, Unpaid, Disputed, etc.)
- **Interactive Elements**: Time period selection, status updates
- **Component Architecture**: Modular, reusable components

## Technology Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript** - Programming language

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top navigation with back button and avatar
│   ├── Dashboard.jsx       # Main dashboard with earnings and trends
│   ├── InvoiceList.jsx     # List of invoices with status badges
│   ├── StatusBadge.jsx     # Reusable status badge component
│   ├── Footer.jsx          # Footer with logo and tagline
│   └── Icons.jsx           # SVG icon components
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## Design Features

- **Gradient Backgrounds**: Purple-to-blue gradients matching the Figma design
- **Status Badges**: Color-coded status indicators for different invoice states
- **Card Layout**: Clean card-based layout with proper spacing
- **Typography**: Roboto font family with proper weight hierarchy
- **Icons**: Custom SVG icons for better visual consistency

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Design Compliance

This application is built to match the provided Figma design exactly, including:
- Color schemes and gradients
- Typography and font weights
- Component spacing and layout
- Status badge colors and styles
- Icon usage and placement
- Responsive behavior

## Status Badge Types

- **Fully Paid**: Purple gradient with "Update Status" label
- **Unpaid**: Light grey background
- **Disputed**: Light pink background with pink text
- **Paid**: Light green background with green text
- **Partially Paid**: Light yellow background with yellow text
- **Overdue**: Light pink background with pink text
- **Awaited**: Light yellow background with yellow text
- **Draft**: Light grey background

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)