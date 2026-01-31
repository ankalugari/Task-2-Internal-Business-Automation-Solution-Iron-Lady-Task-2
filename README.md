Demo Video Link: https://drive.google.com/file/d/1RVoKQ_ocYxfQNQ71ZW5TraH21fodXp3L/view?usp=sharing


# Iron Lady - Equipment & Maintenance Management System

## Overview
A comprehensive internal business automation solution designed for Iron Lady to streamline equipment tracking, maintenance scheduling, and work order management. This system reduces manual work, prevents equipment downtime, and improves operational efficiency.

## Problem Solved
Manual tracking of equipment and maintenance leads to:
- Missed maintenance schedules causing equipment failure
- Inefficient work order management
- Lack of visibility into equipment status
- Unexpected downtime and costs
- Poor resource allocation

## Solution Features

### 1. Equipment Inventory Management (CRUD)
- Complete equipment database with detailed specifications
- Track purchase date, cost, warranty, and location
- Serial number and manufacturer information
- Real-time status tracking (operational, maintenance, repair, retired)
- Search and filter capabilities

### 2. Automated Maintenance Scheduling
- Configurable maintenance frequency per equipment
- Automatic calculation of next maintenance dates
- Visual alerts for overdue and upcoming maintenance
- Complete maintenance history tracking
- Cost and time tracking per maintenance activity

### 3. Work Order Management System
- Create and track repair requests
- Priority levels (low, medium, high, critical)
- Assignment and status tracking
- Cost estimation and actual cost recording
- Resolution documentation

### 4. Analytics Dashboard
- Real-time operational metrics
- Equipment status overview
- Automated alerts for critical issues
- Upcoming maintenance visibility
- Work order statistics

### 5. Predictive Maintenance (AI/ML)
- Edge function analyzes maintenance patterns
- Predicts maintenance costs
- Generates intelligent recommendations
- Identifies overdue maintenance automatically
- Calculates optimal maintenance scheduling

## Technical Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for modern, responsive design
- Lucide React for icons
- Vite for fast development and building

### Backend
- Supabase PostgreSQL database
- Row Level Security (RLS) for data protection
- Automated triggers for maintenance calculations
- RESTful API through Supabase client

### AI/Automation
- Supabase Edge Function for predictive analytics
- Automated alert generation
- Cost prediction algorithms
- Intelligent recommendations

## Skills Demonstrated

### Java/Python Concepts
- Object-oriented data modeling
- Database schema design
- Business logic implementation
- Type safety with TypeScript

### Web Development
- Modern React architecture
- Component-based design
- Responsive UI/UX
- State management
- Form handling and validation

### Mobile Application Development
- Responsive design works on all devices
- Touch-friendly interface
- Mobile-first approach
- Progressive web app ready

### Automation
- Automated maintenance scheduling
- Trigger-based database updates
- Background job processing
- Alert generation

### Artificial Intelligence
- Predictive maintenance algorithms
- Cost prediction models
- Pattern recognition
- Recommendation engine

### Machine Learning Operations (MLOps)
- Serverless ML inference
- Edge computing for real-time predictions
- Data pipeline for analytics
- Model deployment via Edge Functions

## Database Schema

### Equipment Table
Stores all equipment with maintenance tracking, status, and specifications.

### Maintenance Records Table
Complete history of all maintenance activities with costs and details.

### Work Orders Table
Tracks all repair requests from creation to completion.

## Key Automation Features

1. **Auto-calculated Maintenance Dates**: System automatically calculates next maintenance based on frequency and last service date

2. **Real-time Alerts**: Dashboard shows critical alerts for overdue maintenance and urgent work orders

3. **Predictive Analytics**: Edge function analyzes patterns and predicts costs and issues

4. **Status Automation**: Work orders automatically track start and completion dates

5. **Data Integrity**: Automated triggers keep all data consistent and up-to-date

## Business Impact

- **Reduced Downtime**: Proactive maintenance prevents equipment failure
- **Cost Savings**: Predictive maintenance reduces emergency repairs
- **Improved Efficiency**: Automated scheduling eliminates manual tracking
- **Better Planning**: Analytics enable data-driven decisions
- **Compliance**: Complete maintenance history for audits
- **Resource Optimization**: Better technician assignment and scheduling

## Security

- Row Level Security on all tables
- Authentication required for all operations
- Secure API endpoints
- Data validation and sanitization
- Automated backups via Supabase

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure Supabase credentials in `.env`

3. Run development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Future Enhancements

- Email/SMS notifications for alerts
- Mobile app (iOS/Android)
- Barcode/QR code scanning
- Advanced analytics and reporting
- Integration with procurement systems
- Machine learning model training on historical data
- Predictive failure detection
- Automated parts ordering
