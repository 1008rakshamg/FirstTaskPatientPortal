# Preschedule Patient Portal

A modern, responsive patient portal built with React, Tailwind CSS, and Framer Motion. This application provides a comprehensive healthcare management system with beautiful animations and a user-friendly interface.

## Features

### 🏠 **HomePage**
- **Time-based greeting** (Good Morning/Afternoon/Evening)
- **Hero section** with smooth animations
- **Why Choose Us** section with animated feature cards
- **Contact section** with call-to-action
- **Professional footer** with links and contact information
- **Fully responsive** design for all devices

### 👤 **User Authentication**
- **Registration form** with multi-step process and validation
- **Login system** supporting email/phone authentication
- **Forgot password** functionality
- **Social login options** (Google, Facebook)
- **Form validation** with real-time error handling

### 📋 **Patient Profile Management**
- **Editable profile** with personal and medical information
- **Avatar upload** functionality
- **Appointment history** and booking
- **Medical information** tracking (blood group, allergies, emergency contacts)
- **Responsive profile** layout

### ✨ **Animations & Design**
- **Framer Motion** animations throughout the app
- **Smooth transitions** on page load and scroll
- **Hover effects** on interactive elements
- **Healthcare-themed** color scheme (blues, whites, soft tones)
- **Modern typography** with Inter font family

## Tech Stack

- **React 18** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Modern JavaScript** (ES6+)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download** the project to your local machine

2. **Navigate** to the project directory:
   ```bash
   cd NewPatientPortal
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm start
   ```

5. **Open your browser** and visit `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── HomePage.js          # Landing page with hero section
│   ├── Registration.js      # Multi-step registration form
│   ├── Login.js            # Login and forgot password
│   └── Profile.js          # Patient profile management
├── index.css               # Global styles and Tailwind imports
├── index.js                # React app entry point
└── App.js                  # Main app component with routing
```

## Key Features Implemented

### 🎯 **Form Validation**
- **Real-time validation** with error messages
- **Age verification** (minimum 16 years)
- **Strong password requirements**
- **Email and phone format validation**
- **PIN code validation** (6 digits)

### 🎨 **Responsive Design**
- **Mobile-first** approach
- **Tablet and desktop** optimized layouts
- **Flexible grid systems**
- **Touch-friendly** interface elements

### 🔒 **Security Features**
- **Password strength** requirements
- **Form validation** to prevent invalid data
- **Secure authentication** flow
- **Privacy-focused** design

### 📱 **User Experience**
- **Intuitive navigation** between pages
- **Loading states** and transitions
- **Error handling** with user-friendly messages
- **Accessibility** considerations

## Customization

### Colors
The app uses a healthcare-themed color palette defined in `tailwind.config.js`:
- **Primary Blue**: #2563eb
- **Light Blue**: #dbeafe
- **Medical Green**: #10b981
- **Neutral Grays**: Various shades

### Animations
Framer Motion animations can be customized in each component:
- **Entry animations**: Fade-in, slide-up effects
- **Hover animations**: Scale and color transitions
- **Stagger animations**: Sequential element appearances

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact:
- Email: support@preschedule.com
- Phone: 1-800-PRESCHEDULE

---

**Built with ❤️ for better healthcare management**
