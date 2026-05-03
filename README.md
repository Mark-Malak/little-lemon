# Little Lemon Restaurant Reservation System

A modern, accessible React application for making table reservations at Little Lemon restaurant. This project demonstrates best practices in React development, accessibility, form validation, and user experience design.

## 🌟 Features

- **Interactive Booking Form**: Complete reservation system with real-time validation
- **Dynamic Time Slots**: Available times update based on selected date
- **Form Validation**: Comprehensive client-side validation with user-friendly error messages
- **Accessibility**: WCAG compliant with proper ARIA labels and semantic HTML
- **Responsive Design**: Mobile-first design that works on all devices
- **User Feedback**: SweetAlert2 notifications for form submission status
- **Error Handling**: Graceful error handling for API failures and edge cases

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd little-lemon
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🧪 Testing

Run the test suite to ensure all functionality works correctly:

```bash
npm test
```

The test suite includes:
- Component rendering tests
- Form validation tests
- User interaction tests
- Accessibility tests
- Error handling tests

## 📁 Project Structure

```
src/
├── components/
│   ├── Booking.js           # Booking page wrapper
│   ├── BookingForm.js       # Main reservation form
│   ├── ConfirmedBooking.js  # Confirmation page
│   ├── Footer.js           # Site footer
│   ├── Header.js           # Site header with hero section
│   ├── Main.js             # Main routing component
│   ├── Menu.js             # Restaurant menu display
│   └── Nav.js              # Navigation component
├── images/                 # Static images
├── App.css                 # Global styles
├── BookingForm.css         # Booking form specific styles
├── App.js                  # Main app component
├── App.test.js             # Test suite
└── index.js                # App entry point
```

## 🎯 Key Components

### BookingForm Component
- **Form Validation**: Real-time validation with clear error messages
- **Accessibility**: Proper ARIA labels, semantic HTML, keyboard navigation
- **User Experience**: Loading states, success/error notifications
- **Data Handling**: Controlled components with proper state management

### Main Component
- **State Management**: useReducer for available times state
- **API Simulation**: Mock API functions for time fetching and form submission
- **Error Handling**: Try-catch blocks for robust error management
- **Routing**: React Router for navigation between pages

## ♿ Accessibility Features

- **Semantic HTML**: Proper use of headings, sections, and landmarks
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: High contrast ratios for readability
- **Focus Management**: Visible focus indicators and logical tab order
- **Error Announcements**: Screen reader friendly error messages

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Flexible Layout**: CSS Grid and Flexbox for responsive layouts
- **Touch Friendly**: Appropriate touch targets for mobile users
- **Progressive Enhancement**: Works without JavaScript (graceful degradation)

## 🛠️ Technologies Used

- **React**: Frontend framework with hooks
- **React Router**: Client-side routing
- **SweetAlert2**: User notification library
- **CSS3**: Modern styling with responsive design
- **Jest & React Testing Library**: Testing framework
- **Create React App**: Build tooling and development server

## 🔧 Development Guidelines

### Code Style
- ESLint configuration for consistent code quality
- Prettier for code formatting
- Semantic commit messages

### Component Structure
- Functional components with hooks
- Proper prop validation
- Clear separation of concerns
- Comprehensive JSDoc comments

### Testing Strategy
- Unit tests for all components
- Integration tests for user flows
- Accessibility testing
- Error boundary testing

## 🚨 Error Handling

The application handles various error scenarios:

- **Form Validation Errors**: Real-time feedback for invalid inputs
- **API Failures**: Graceful degradation with user notifications
- **Network Issues**: Retry mechanisms and offline handling
- **Invalid Dates**: Prevention of past date selections
- **Loading States**: User feedback during async operations

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is part of the Meta Front-End Developer Professional Certificate program.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

For questions or issues, please check the test suite or create an issue in the repository.

---

**Built with ❤️ for the Little Lemon restaurant**

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
