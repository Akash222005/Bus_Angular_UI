export interface BusMaster {
    busId: number;
    busNumber: string;
    busName: string;
    busType: string;
    totalSeats: number;
    sourceCity: string;
    destinationCity: string;
    departureTime: string;
    fare: number;
    isActive: boolean;
    createdBy?: string;
    createdDate?: string;
    updatedBy?: string;
    updatedDate?: string;
}