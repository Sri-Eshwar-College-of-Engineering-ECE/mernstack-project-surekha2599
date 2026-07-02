# Deployment Guide - SymptomChecker

## Prerequisites

- GitHub account
- Vercel account (for frontend)
- Render or Railway account (for backend)
- MongoDB Atlas account (for database)

## Step 1: Setup MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user with username and password
4. Whitelist your IP address
5. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/symptom_checker`

## Step 2: Deploy Backend to Render

### Create Render Account

1. Go to https://render.com
2. Sign up and verify email

### Deploy Node.js Backend

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/symptom-checker.git
   git push -u origin main
   ```

2. **Create Render Service**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Select the backend directory

3. **Configure Environment**
   - Name: `symptom-checker-backend`
   - Environment: `Node`
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Instance Type: `Free`

4. **Add Environment Variables**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/symptom_checker
   JWT_SECRET=generate_a_random_string_here
   JWT_EXPIRE=7d
   REFRESH_TOKEN_SECRET=generate_another_random_string
   REFRESH_TOKEN_EXPIRE=30d
   NODE_ENV=production
   PORT=5000
   CORS_ORIGIN=https://your-frontend-url.vercel.app
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   ```

5. **Deploy**
   - Click "Deploy Service"
   - Wait for deployment to complete
   - Copy your backend URL: `https://symptom-checker-backend.onrender.com`

## Step 3: Deploy Frontend to Vercel

### Create Vercel Account

1. Go to https://vercel.com
2. Sign up with GitHub

### Deploy React Frontend

1. **Push frontend code to GitHub**

2. **Import Project in Vercel**
   - Click "Add New" → "Project"
   - Import your repository
   - Select the frontend directory as root

3. **Configure Build Settings**
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables**
   ```
   VITE_API_URL=https://symptom-checker-backend.onrender.com/api
   VITE_APP_NAME=SymptomChecker
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment
   - Your frontend is live at `https://your-project.vercel.app`

## Step 4: Setup Initial Data

### Seed Symptoms and Diseases

After deployment, populate your database:

1. **Login as Admin**
   - Email: `admin@symptomchecker.com`
   - Password: `admin@123` (change in first login)

2. **Create Initial Diseases** via Admin API or Admin Panel
   - Use the `/api/admin/diseases` endpoint
   - Or add through the admin interface

3. **Create Symptoms**
   - Add symptoms by category
   - Link to diseases

## Step 5: Configure Email Notifications

### Gmail Setup

1. **Enable 2-Factor Authentication**
   - Go to Google Account Settings
   - Enable 2FA

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select Mail and Windows Computer
   - Copy the app password

3. **Update Environment Variables**
   ```
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   ```

## Step 6: Setup Domain (Optional)

### Custom Domain for Frontend

1. **In Vercel Dashboard**
   - Go to Settings → Domains
   - Add your custom domain
   - Update DNS records as shown

### Custom Domain for Backend

1. **In Render Dashboard**
   - Go to Settings → Domains
   - Add your custom domain
   - Update DNS records

## Monitoring & Logs

### View Backend Logs
- Render Dashboard → Logs tab

### View Frontend Logs
- Vercel Dashboard → Deployments → Logs

### Database Monitoring
- MongoDB Atlas Dashboard → Monitoring tab

## Troubleshooting

### Common Issues

**Issue: CORS Error**
- Solution: Update CORS_ORIGIN in backend environment variables

**Issue: Database Connection Failed**
- Solution: Check MongoDB URI and whitelist IP address

**Issue: Email Not Sending**
- Solution: Verify Gmail app password and update EMAIL_PASSWORD

**Issue: 401 Unauthorized**
- Solution: Check JWT_SECRET matches between backend and token generation

## Performance Optimization

### Frontend
- Use lazy loading for routes
- Optimize images
- Enable compression
- Use CDN for static assets

### Backend
- Add database indexes
- Implement caching
- Use pagination for large datasets
- Monitor API response times

## Security Checklist

- ✅ Change default admin password
- ✅ Use strong JWT secrets
- ✅ Enable HTTPS
- ✅ Configure CORS properly
- ✅ Update all dependencies
- ✅ Setup rate limiting
- ✅ Enable database backups
- ✅ Regular security audits

## Backup & Disaster Recovery

### Database Backup
- Enable automatic backups in MongoDB Atlas
- Set retention to 35 days
- Download backup snapshots regularly

### Code Backup
- GitHub is your code backup
- Enable branch protection rules
- Require pull request reviews

## Scaling Recommendations

As your application grows:

1. **Frontend**
   - Upgrade to paid Vercel tier
   - Use Next.js for better performance

2. **Backend**
   - Upgrade Render to paid tier
   - Consider load balancing
   - Add caching layer (Redis)

3. **Database**
   - Upgrade MongoDB cluster
   - Enable sharding for large datasets
   - Setup read replicas

## Post-Deployment

### Setup Monitoring
1. Enable error tracking
2. Setup performance monitoring
3. Create alerts for critical errors

### Analytics
- Setup Google Analytics
- Monitor user engagement
- Track API usage

### Regular Maintenance
- Update dependencies monthly
- Review security logs
- Optimize database queries
- Clean up old data

## Support

For deployment issues:
1. Check logs first
2. Verify environment variables
3. Check database connectivity
4. Review CORS settings
5. Contact support if needed
