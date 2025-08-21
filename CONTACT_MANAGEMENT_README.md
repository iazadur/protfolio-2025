# Contact Management System

This document explains how to use the new dynamic contact management system for your portfolio website.

## Overview

The ContactSection is now fully dynamic and can be managed through the admin panel. All contact information, social links, and form settings can be updated without touching the code.

## Features

### 1. Dynamic Content

- **Section Title & Subtitle**: Customize the main heading and highlighted text
- **Description**: Update the section description text
- **Contact Information**: Manage email, phone, and location
- **Social Links**: Configure GitHub, LinkedIn, Twitter, and website URLs
- **Form Settings**: Control which form fields are displayed and customize button text

### 2. Form Customization

- Enable/disable the entire contact form
- Show/hide individual form fields (Name, Email, Subject, Message)
- Customize submit button text
- Form automatically adapts based on enabled fields

### 3. Admin Panel Integration

- Access via `/admin/contact`
- Real-time preview of changes
- Form validation and error handling
- Success/error notifications

## Setup Instructions

### 1. Database Setup

Run the contact seeding script to populate initial data:

```bash
npm run seed:contact
```

### 2. Access Admin Panel

1. Navigate to `/admin/contact`
2. Log in with your admin credentials
3. Start customizing your contact information

### 3. Update Contact Information

- **Header Content**: Modify title, subtitle, and description
- **Contact Info**: Update email, phone, and location
- **Social Links**: Add or modify social media URLs
- **Form Settings**: Configure form fields and button text

## API Endpoints

### GET `/api/contact`

Retrieves current contact information

### PUT `/api/contact`

Updates contact information (requires admin authentication)

## Data Structure

```typescript
interface Contact {
  title: string;
  subtitle: string;
  description: string;
  contactInfo: {
    email: string;
    phone: string;
    location: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    twitter?: string;
    website?: string;
  };
  formSettings: {
    enabled: boolean;
    fields: {
      name: boolean;
      email: boolean;
      subject: boolean;
      message: boolean;
    };
    submitButtonText: string;
  };
}
```

## Usage Examples

### Enable Only Name and Message Fields

```typescript
formSettings: {
  enabled: true,
  fields: {
    name: true,
    email: false,
    subject: false,
    message: true
  },
  submitButtonText: "Send Message"
}
```

### Disable Contact Form

```typescript
formSettings: {
  enabled: false,
  // ... other settings
}
```

## Benefits

1. **No Code Changes**: Update contact information without touching code
2. **Real-time Updates**: Changes appear immediately on the website
3. **Flexible Forms**: Customize form fields based on your needs
4. **Professional Management**: Easy-to-use admin interface
5. **Consistent Styling**: Maintains your portfolio's design aesthetic

## Troubleshooting

### Form Not Displaying

- Check if `formSettings.enabled` is set to `true`
- Ensure at least one form field is enabled

### Social Links Not Showing

- Verify that the social link URLs are not empty strings
- Check browser console for any JavaScript errors

### API Errors

- Ensure MongoDB is running and accessible
- Check admin authentication status
- Verify API route is properly configured

## Future Enhancements

- Contact form submission handling
- Email notifications for form submissions
- Analytics for contact form usage
- Multiple contact form templates
- Integration with CRM systems

## Support

For issues or questions about the contact management system, check the main project README or create an issue in the project repository.
