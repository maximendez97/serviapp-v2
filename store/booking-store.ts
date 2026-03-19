import { create } from 'zustand';
import type { Booking, TransactionStatus } from '@/types/database';

interface BookingState {
  activeBookings: Booking[];
  selectedBooking: Booking | null;
  setActiveBookings: (bookings: Booking[]) => void;
  setSelectedBooking: (booking: Booking | null) => void;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
  updateEscrowStatus: (bookingId: string, status: TransactionStatus) => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  activeBookings: [],
  selectedBooking: null,
  setActiveBookings: (activeBookings) => set({ activeBookings }),
  setSelectedBooking: (selectedBooking) => set({ selectedBooking }),
  updateBookingStatus: (bookingId, status) =>
    set({
      activeBookings: get().activeBookings.map((b) =>
        b.id === bookingId ? { ...b, status } : b
      ),
    }),
  updateEscrowStatus: (bookingId, status) =>
    set({
      activeBookings: get().activeBookings.map((b) =>
        b.id === bookingId && b.transaction
          ? { ...b, transaction: { ...b.transaction, status } }
          : b
      ),
    }),
}));
