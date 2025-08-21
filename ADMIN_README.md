# Portfolio Admin Dashboard

A comprehensive admin dashboard for managing your portfolio website content, built with Next.js, TypeScript, and MongoDB.

## Features

### 🎯 Dashboard Overview

- **Real-time Statistics**: Portfolio views, messages, projects, and skills count
- **Recent Activity Feed**: Latest messages and portfolio views
- **Quick Navigation**: Easy access to all admin sections

### 👤 Profile Management

- Edit personal information (name, email, title, location, bio)
- Update social media links
- Real-time profile updates

### 🚀 Projects Management

- View all portfolio projects
- Project status tracking (Active, Completed, Archived)
- Technology stack display
- Last updated timestamps

### 💼 Experience Management

- Professional experience timeline
- Company and position details
- Employment type classification

### 📧 Contact Messages

- View all incoming contact form submissions
- Message priority levels (High, Medium, Low)
- Read/Unread status tracking
- Export functionality

### ⚙️ Settings & Configuration

- Profile visibility controls
- Contact form enable/disable
- Notification preferences
- Analytics settings

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB database
- Environment variables configured

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd protfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp env.example .env.local
   ```

   Add your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```

4. **Seed the database with sample data**

   ```bash
   npm run seed
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

6. **Access the admin dashboard**
   Navigate to `http://localhost:3000/admin`

## 🗄️ Database Schema

### Collections

#### `profiles`

- Personal information and social links
- Avatar and contact details

#### `projects`

- Project details and metadata
- Technology stack and status
- Live URLs and GitHub links

#### `experiences`

- Professional work history
- Company and position details
- Achievement highlights

#### `skills`

- Technical skills and proficiency levels
- Category classification
- Icon representations

#### `messages`

- Contact form submissions
- Priority and status tracking
- Timestamp information

#### `adminSettings`

- Dashboard configuration
- Notification preferences
- Privacy controls

#### `analytics`

- Portfolio view tracking
- Date-based statistics
- Performance metrics

## 🔧 API Endpoints

### `GET /api/admin`

Fetches all dashboard data including:

- Statistics and counts
- Profile information
- Projects, experience, and skills
- Recent messages and activities
- Admin settings

### `PUT /api/admin`

Updates specific data types:

- Profile updates
- Settings modifications

## 🎨 Dark Mode Support

The admin dashboard features a comprehensive dark mode design with:

- **Consistent Color Scheme**: Slate-based dark theme
- **Proper Contrast**: Ensures readability in both light and dark modes
- **Smooth Transitions**: Elegant theme switching animations
- **Accessibility**: High contrast ratios for better visibility

### Dark Mode Colors

- **Background**: `slate-900` to `slate-800` gradients
- **Cards**: `slate-800` with `slate-700` borders
- **Text**: `slate-100` for headings, `slate-300` for body text
- **Accents**: Blue and purple gradients for interactive elements

## 📱 Responsive Design

- **Mobile First**: Optimized for all screen sizes
- **Grid Layout**: Adaptive column layouts
- **Touch Friendly**: Optimized for mobile interactions
- **Breakpoints**: Tailwind CSS responsive utilities

## 🚀 Deployment

### Local Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

### Docker Deployment

```bash
docker-compose up -d
```

## 🔒 Security Considerations

- **API Protection**: Implement authentication for admin routes
- **Input Validation**: Sanitize all user inputs
- **Rate Limiting**: Prevent API abuse
- **Environment Variables**: Secure sensitive configuration

## 🧪 Testing

### Manual Testing

1. Test all CRUD operations
2. Verify dark mode functionality
3. Check responsive behavior
4. Test error handling

### Automated Testing (Future)

- Unit tests for components
- Integration tests for API endpoints
- E2E tests for user workflows

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**

   - Verify MongoDB URI in environment variables
   - Check MongoDB service status
   - Ensure network connectivity

2. **Data Not Loading**

   - Check browser console for errors
   - Verify API endpoint responses
   - Check database collections exist

3. **Dark Mode Issues**
   - Clear browser cache
   - Check CSS custom properties
   - Verify Tailwind configuration

### Debug Mode

Enable debug logging by setting:

```env
DEBUG=true
```

## 📈 Performance Optimization

- **Lazy Loading**: Components load on demand
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Caching**: API response caching strategies

## 🔄 Updates and Maintenance

### Regular Tasks

- Monitor database performance
- Update dependencies
- Review security patches
- Backup database regularly

### Version Updates

- Test compatibility with new versions
- Update TypeScript types
- Verify API compatibility
- Check breaking changes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review troubleshooting section

---

**Built with ❤️ using Next.js, TypeScript, and MongoDB**
