import { create } from "zustand";

// =======================
// INTERFACES
// =======================
export interface Device {
  id: string;
  type: "robot" | "drone";
  battery: number;
  status: "activo" | "inactivo" | "mantenimiento";
}

export interface Reservation {
  id: string;
  deviceId: string;
  type: "traslado" | "grabacion";
  start: string; // ISO Datetime
  end: string;   // ISO Datetime
  status: "creada" | "cancelada" | "completada";
}

interface AppState {
  devices: Device[];
  reservations: Reservation[];

  addDevice: (d: Device) => void;
  addReservation: (r: Reservation) => { ok: boolean; error?: string };
  cancelReservation: (id: string) => void;
}

// =======================
// STORE
// =======================
export const useStore = create<AppState>((set, get) => ({
  devices: [],
  reservations: [],

  addDevice: (d) =>
    set((state) => ({
      devices: [...state.devices, d],
    })),

  addReservation: (r) => {
    const existing = get().reservations.filter(
      (res) => res.deviceId === r.deviceId
    );

    const newStart = new Date(r.start).getTime();
    const newEnd = new Date(r.end).getTime();

    for (const res of existing) {
      const s = new Date(res.start).getTime();
      const e = new Date(res.end).getTime();

      const overlap = newStart < e && newEnd > s;

      if (overlap) {
        return {
          ok: false,
          error: `Conflicto con la reserva ${res.id} (${res.start} → ${res.end})`,
        };
      }
    }

    set((state) => ({
      reservations: [...state.reservations, r],
    }));

    return { ok: true };
  },

  cancelReservation: (id) =>
    set((state) => ({
      reservations: state.reservations.map((r) =>
        r.id === id ? { ...r, status: "cancelada" } : r
      ),
    })),
}));
