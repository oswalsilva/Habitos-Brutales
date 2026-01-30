export type DayOfWeek = "Lun" | "Mar" | "Mié" | "Jue" | "Vie" | "Sáb" | "Dom";

export interface Habit {
  id: string;
  name: string;
  color: string;
  completedDays: DayOfWeek[];
  createdAt: number;
  totalCount: number; // <--- NUEVO CAMPO: Aquí guardamos el historial acumulado
}

export const DAYS: DayOfWeek[] = [
  "Lun",
  "Mar",
  "Mié",
  "Jue",
  "Vie",
  "Sáb",
  "Dom",
];

export const BRUTAL_COLORS = [
  "#ff90e8",
  "#ffc017",
  "#05a19c",
  "#ff5c00",
  "#5c1ae1",
  "#23a094",
];

// Actualizamos los datos iniciales para que no den error
export const INITIAL_HABITS: Habit[] = [
  {
    id: "1",
    name: "Leer 20 páginas",
    color: "#ffc017",
    completedDays: ["Lun", "Mar"],
    createdAt: Date.now(),
    totalCount: 15, // Ejemplo: ya llevaba 15 veces antes
  },
];
