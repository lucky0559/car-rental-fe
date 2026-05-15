import { Car } from './cars';
import { Payment } from './payments';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Booking {
  id: string;
  customerId: string;
  carId: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  totalPrice: string;
  cancellationReason?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
  car?: Car;
  payment?: Payment;
}

export interface CreateBookingRequest {
  carId: string;
  startDate: string;
  endDate: string;
}

export interface CancelBookingRequest {
  reason: string;
}
