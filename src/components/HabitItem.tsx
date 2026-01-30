import React from "react";
import { Habit, DayOfWeek, DAYS } from "../constants";

interface HabitItemProps {
  habit: Habit;
  onToggle: (habitId: string, day: DayOfWeek) => void;
  onDelete: (habitId: string) => void;
}

export const HabitItem: React.FC<HabitItemProps> = ({
  habit,
  onToggle,
  onDelete,
}) => {
  const completionRate = Math.round((habit.completedDays.length / 7) * 100);

  // 🔍 LÓGICA DE SEGURIDAD: Usamos (habit.totalCount || 0) por si el dato es viejo o undefined
  const currentTotal = (habit.totalCount || 0) + habit.completedDays.length;

  return (
    <div className="bg-white brutal-border brutal-shadow p-4 mb-6 transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none text-black relative">
      {/* Etiqueta de Total Histórico */}
      <div className="absolute -top-3 -right-2 bg-yellow-300 text-black text-xs font-black uppercase px-2 py-1 brutal-border brutal-shadow-sm transform rotate-2 z-10">
        Total: {currentTotal}
      </div>

      {/* 🛠️ CAMBIO AQUÍ: Contenedor de cabecera ajustado */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-black uppercase tracking-tight leading-tight">
            {habit.name}
          </h3>
          <p className="text-sm font-bold opacity-60">
            {completionRate}% Semanal
          </p>
        </div>

        {/* 🛠️ CAMBIO AQUÍ: Botón eliminar con estilo Neobrutalista */}
        <button
          onClick={() => onDelete(habit.id)}
          className="bg-red-500 brutal-border brutal-shadow-sm px-2 py-0.5 text-[10px] font-black uppercase text-white hover:bg-red-600 transition-all active:translate-y-0.5 active:shadow-none"
        >
          ELIM
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {DAYS.map((day) => {
          const isCompleted = habit.completedDays.includes(day);
          return (
            <button
              key={day}
              onClick={() => onToggle(habit.id, day)}
              className={`
                flex flex-col items-center justify-center p-2 brutal-border brutal-shadow-sm transition-all
                ${isCompleted ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"}
                active:translate-y-0.5 active:shadow-none
              `}
            >
              <span className="text-[10px] font-black uppercase leading-none mb-1">
                {day[0]}
              </span>
              <div
                className={`w-3 h-3 rounded-full brutal-border ${isCompleted ? "bg-green-400" : "bg-transparent"}`}
              />
            </button>
          );
        })}
      </div>

      {/* Barra de progreso */}
      <div className="mt-4 h-3 w-full bg-white brutal-border overflow-hidden">
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${completionRate}%`, backgroundColor: habit.color }}
        />
      </div>
    </div>
  );
};
