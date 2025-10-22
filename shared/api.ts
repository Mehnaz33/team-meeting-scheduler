// Student types
export interface Student {
  _id?: string;
  rollNumber: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  faceEncoding?: string;
  status: "Active" | "Inactive";
  enrollmentDate: string;
}

export interface StudentResponse {
  message: string;
  data?: Student;
  students?: Student[];
}

// Fee types
export interface Fee {
  _id?: string;
  semester: string;
  tuitionFee: number;
  hostelFee: number;
  transportFee: number;
  totalFee: number;
}

export interface FeeResponse {
  message: string;
  data?: Fee;
  fees?: Fee[];
}

// Payment types
export interface Payment {
  _id?: string;
  studentId: string;
  studentName: string;
  amount: number;
  paymentMethod: "JazzCash" | "Easypaisa" | "Bank Transfer" | "Credit Card";
  status: "Paid" | "Pending" | "Failed";
  transactionId?: string;
  date: string;
}

export interface PaymentResponse {
  message: string;
  data?: Payment;
  payments?: Payment[];
}

// Dashboard analytics
export interface DashboardStats {
  totalStudents: number;
  feesCollected: number;
  pendingPayments: number;
  currentSemesterRevenue: number;
  monthlyData: Array<{
    month: string;
    collected: number;
    pending: number;
  }>;
  departmentData: Array<{
    department: string;
    revenue: number;
  }>;
}

export interface DashboardResponse {
  message: string;
  stats: DashboardStats;
}

// Facial recognition types
export interface FacialRecognitionRequest {
  image: string; // base64 encoded image
  challanNumber?: string;
}

export interface FacialRecognitionResponse {
  success: boolean;
  message: string;
  studentId?: string;
  student?: Student;
}

// Registration
export interface RegistrationRequest {
  name: string;
  rollNumber: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  faceImage: string; // base64 encoded
}

export interface RegistrationResponse {
  success: boolean;
  message: string;
  student?: Student;
}

// Payment gateway mock
export interface PaymentGatewayRequest {
  amount: number;
  studentId: string;
  paymentMethod: "JazzCash" | "Easypaisa";
}

export interface PaymentGatewayResponse {
  success: boolean;
  message: string;
  transactionId?: string;
}

// Demo response (keep existing)
export interface DemoResponse {
  message: string;
}
