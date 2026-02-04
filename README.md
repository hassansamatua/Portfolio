# Professional Portfolio

A stunning portfolio website built with Next.js, Tailwind CSS, and MySQL, featuring an admin panel for content management.

## Features

- 🎨 **Modern Design**: Beautiful, responsive UI with Tailwind CSS
- 📱 **Mobile Responsive**: Works perfectly on all devices
- 🚀 **Next.js 14**: Latest React framework with App Router
- 🗄️ **MySQL Database**: Robust data storage and management
- 👨‍💼 **Admin Panel**: Complete CRUD operations for portfolio content
- 🔐 **Authentication**: Secure admin login system
- 📧 **Contact Form**: Functional contact message system
- 🌙 **Dark Mode**: Built-in dark/light theme support
- ⚡ **Performance**: Optimized for speed and SEO

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Lucide React
- **Backend**: Next.js API Routes, MySQL
- **Authentication**: JWT, bcryptjs
- **Package Manager**: pnpm
- **Styling**: Tailwind CSS with custom gradients and animations

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MySQL database server
- pnpm package manager (recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portifolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or if you don't have pnpm:
   npm install -g pnpm
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=portfolio
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Set up the database**
   - Create a MySQL database named `portfolio`
   - Run the SQL script from `database-setup.sql` to create tables and insert default data

5. **Run the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see your portfolio.

## Admin Panel

Access the admin panel at [http://localhost:3000/admin](http://localhost:3000/admin)

**Default Login Credentials:**
- Username: `admin`
- Password: `admin123`

### Admin Features

- **Dashboard**: Overview of portfolio statistics
- **Portfolio Sections**: Manage hero, about, and services sections
- **Projects**: Add, edit, and delete portfolio projects
- **Skills**: Manage technical skills and proficiency levels
- **Experience**: Update work experience entries
- **Contact Messages**: View and manage contact form submissions
- **Settings**: Update admin credentials

## Project Structure

```
src/
├── app/
│   ├── admin/           # Admin panel pages
│   ├── api/            # API routes
│   └── page.tsx        # Main portfolio page
├── components/         # Reusable React components
├── lib/               # Utility functions and database connection
└── styles/            # Global styles and CSS
```

## Customization

### Personalizing Your Portfolio

1. **Update Personal Information**
   - Edit `HeroSection.tsx` to change your name and introduction
   - Update `AboutSection.tsx` with your personal details
   - Modify `ContactSection.tsx` with your contact information

2. **Add Your Projects**
   - Use the admin panel to add your real projects
   - Update project URLs, GitHub links, and descriptions

3. **Customize Colors**
   - Modify Tailwind CSS configuration for different color schemes
   - Update gradient colors in components for personalized branding

### Database Schema

The application uses the following main tables:
- `portfolio_sections` - Dynamic content sections
- `projects` - Portfolio projects
- `skills` - Technical skills
- `experience` - Work experience
- `contact_messages` - Contact form submissions
- `admin_users` - Admin authentication

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed on any platform that supports Node.js and Next.js:
- Netlify
- AWS Amplify
- DigitalOcean
- Heroku

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

---

**Built with ❤️ using Next.js and Tailwind CSS**
