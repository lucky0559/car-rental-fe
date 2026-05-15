export interface CustomerProfile {
  id: string;
  userId: string;
  driverLicense: string;
  licenseExpiry: string;
  documentVerified: boolean;
  totalRentals: number;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
  };
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
}
