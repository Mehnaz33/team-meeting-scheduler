# Developer Quick Reference Guide

Quick reference for developers working on the Automated Fees Management System.

## Project Structure at a Glance

```
root/
├── client/                    # React frontend
│   ├── pages/                # Route pages
│   │   ├── Dashboard.tsx      # Admin dashboard
│   │   ├── StudentRegister.tsx # Student signup
│   │   ├── StudentLogin.tsx   # Student facial login
│   │   ├── StudentDashboard.tsx
│   │   ├── StudentFees.tsx    # Payment page
│   │   └── Index.tsx          # Home page
│   ├── components/           # UI components
│   │   ├── ui/              # Shadcn UI components
│   │   ├── Layout.tsx       # Main layout wrapper
│   │   └── SummaryCard.tsx  # Dashboard card
│   ├── hooks/               # Custom React hooks
│   │   └── use-dashboard.ts # Data fetching hooks
│   ├── App.tsx              # Route definitions
│   └── global.css           # TailwindCSS theming
├── server/                   # Express backend
│   ├── routes/              # API endpoints
│   │   ├── students.ts
│   │   ├── fees.ts
│   │   ├── payments.ts
│   │   ├── analytics.ts
│   │   ├── facial-recognition.ts
│   │   └── payment-gateway.ts
│   ├── db.ts                # MongoDB setup
│   └── index.ts             # Express app
├── shared/                   # Shared types
│   └── api.ts               # TypeScript interfaces
├── flask-service/           # Python facial recognition
│   ├── app.py               # Flask endpoints
│   └── requirements.txt
└── public/                   # Static assets
```

## Common Tasks

### Add a New API Endpoint

1. **Create handler in `server/routes/new-route.ts`:**
```typescript
import { RequestHandler } from "express";

export const handleNewAction: RequestHandler = async (req, res) => {
  try {
    // Your logic here
    res.json({ message: "Success" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};
```

2. **Register in `server/index.ts`:**
```typescript
import * as newRoutes from "./routes/new-route";

// In createServer():
app.post("/api/new-endpoint", newRoutes.handleNewAction);
```

3. **Add TypeScript types in `shared/api.ts`**

### Add a New Page

1. **Create component in `client/pages/NewPage.tsx`:**
```typescript
import { useEffect, useState } from "react";

const NewPage = () => {
  return (
    <div>
      {/* Your JSX */}
    </div>
  );
};

export default NewPage;
```

2. **Add route in `client/App.tsx`:**
```typescript
import NewPage from "./pages/NewPage";

// In Routes:
<Route path="/new-page" element={<NewPage />} />
```

### Style Components

- Use **TailwindCSS** utility classes
- Use **CSS variables** from `global.css` for colors:
  ```tsx
  className="bg-primary text-primary-foreground"
  ```
- Use **shadcn/ui** pre-built components from `components/ui/`

### Fetch Data from API

Use the custom hooks in `hooks/use-dashboard.ts`:

```typescript
import { useStudents } from "@/hooks/use-dashboard";

const MyComponent = () => {
  const { data, isLoading, error } = useStudents();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{data?.students?.length} students</div>;
};
```

Or use `fetch` directly:

```typescript
const response = await fetch("/api/students");
const data = await response.json();
```

## Database Operations

### MongoDB Connection
- Automatically connects to `mongodb://localhost:27017/fees-management`
- Use `getStudentsCollection()`, `getFeesCollection()`, `getPaymentsCollection()`

### Query Examples

```typescript
import { getStudentsCollection } from "../db";
import { ObjectId } from "mongodb";

// Get all
const all = await getStudentsCollection().find().toArray();

// Get by ID
const student = await getStudentsCollection().findOne({
  _id: new ObjectId(id)
});

// Query by field
const students = await getStudentsCollection()
  .find({ department: "Engineering" })
  .toArray();

// Insert
const result = await getStudentsCollection().insertOne(doc);

// Update
await getStudentsCollection().updateOne(
  { _id: new ObjectId(id) },
  { $set: { status: "Active" } }
);

// Delete
await getStudentsCollection().deleteOne({
  _id: new ObjectId(id)
});
```

## Environment Variables

Create `.env` in root:
```env
MONGODB_URI=mongodb://localhost:27017/fees-management
FLASK_SERVICE_URL=http://localhost:5000
PORT=8080
NODE_ENV=development
```

## Running Locally

### Terminal 1: Main App
```bash
pnpm install
pnpm run dev
# Runs on http://localhost:8080
```

### Terminal 2: Flask Service (Optional)
```bash
cd flask-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
# Runs on http://localhost:5000
```

### Terminal 3: MongoDB (if local)
```bash
# macOS
brew services start mongodb-community

# Ubuntu
sudo systemctl start mongodb
```

## Code Patterns

### Express Route Handler
```typescript
export const handleRequest: RequestHandler = async (req, res) => {
  try {
    // Extract data
    const { id } = req.params;
    const { name } = req.body;

    // Validate
    if (!id || !name) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // Process
    const result = await db.collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { name } }
    );

    // Respond
    res.json({ message: "Success", data: result });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Error" });
  }
};
```

### React Component with Hooks
```typescript
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const MyComponent = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/endpoint");
        const result = await response.json();
        setData(result);
      } catch (error) {
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <Button onClick={() => {/* action */}}>
        Click me
      </Button>
    </div>
  );
};

export default MyComponent;
```

### Custom Hook
```typescript
import { useQuery } from "@tanstack/react-query";

export function useMyData() {
  return useQuery({
    queryKey: ["my-data"],
    queryFn: async () => {
      const response = await fetch("/api/my-endpoint");
      return response.json();
    },
  });
}
```

## Testing

### Manual Testing Checklist

**Admin Dashboard:**
- [ ] Can view summary cards with numbers
- [ ] Charts display correctly
- [ ] Can see student table
- [ ] Can view fee structure
- [ ] Can see recent payments

**Student Registration:**
- [ ] Form validation works
- [ ] Can upload image
- [ ] Submission creates student record
- [ ] Redirects to login

**Student Login:**
- [ ] Can enter Challan Number
- [ ] Camera opens
- [ ] Can capture photo
- [ ] Face verification works (with Flask service)
- [ ] Redirects to student dashboard

**Student Dashboard:**
- [ ] Shows correct student info
- [ ] Displays fees and payment status
- [ ] Can access all tabs (Fees, History, Profile, etc)
- [ ] Can proceed to payment

**Payment:**
- [ ] Can select semester
- [ ] Shows correct fee breakdown
- [ ] Can select payment method
- [ ] Mock gateway processes payment
- [ ] Payment appears in history

## Common Errors & Solutions

### "Cannot find module 'mongodb'"
**Solution:** Run `pnpm install`

### "MongoServerSelectionError"
**Solution:** Start MongoDB or set correct `MONGODB_URI`

### "CORS error"
**Solution:** CORS is already enabled. Check browser console for specific origin issue.

### "Flask service not responding"
**Solution:** Start Flask service or system uses fallback auth

### "Face not recognized"
**Solution:** Ensure good lighting, clear face. Check if Flask service is running.

### Port already in use
**Solution:** Find and kill process:
```bash
lsof -i :8080
kill -9 <PID>
```

## Debugging

### Enable Logging
Add console.log statements:
```typescript
console.log("Debug info:", value);
console.error("Error:", error);
```

### Check Network Requests
- Open browser DevTools (F12)
- Go to Network tab
- See all API calls
- Check response status and data

### MongoDB Shell
```bash
mongosh

# Show databases
show databases

# Use database
use fees-management

# Show collections
show collections

# Query
db.students.find()
```

## Useful Commands

```bash
# Build for production
pnpm run build

# Start production build
pnpm run start

# Type checking
pnpm run typecheck

# Format code
pnpm run format.fix

# Run tests
pnpm run test

# Reinstall dependencies
pnpm install

# Clean install
rm -rf node_modules pnpm-lock.yaml && pnpm install
```

## Resources

- **React:** https://react.dev
- **Express:** https://expressjs.com
- **MongoDB:** https://docs.mongodb.com
- **TailwindCSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com
- **React Router:** https://reactrouter.com
- **React Query:** https://tanstack.com/query

## Code Style

- Use **TypeScript** for type safety
- Follow **camelCase** for variables/functions
- Use **PascalCase** for React components
- Use **UPPERCASE** for constants
- Add JSDoc comments for functions
- Use meaningful variable names

Example:
```typescript
/**
 * Fetches student data from API
 * @param studentId - The student MongoDB ID
 * @returns Student object or null
 */
function getStudentData(studentId: string): Promise<Student | null> {
  // Implementation
}
```

## Performance Tips

1. **Use React Query** for API calls (caching, refetching)
2. **Lazy load** components with `React.lazy()`
3. **Memoize** components with `React.memo()`
4. **Use useCallback** for event handlers
5. **Index MongoDB fields** for common queries
6. **Limit API responses** with pagination
7. **Use CDN** for static assets

## Next Steps to Learn

1. Add JWT authentication
2. Implement role-based access control
3. Add email notifications
4. Create PDF receipts
5. Add SMS alerts
6. Deploy to production
7. Set up CI/CD pipeline
8. Add automated tests
9. Implement caching
10. Add real payment gateway

---

Happy coding! 🚀
