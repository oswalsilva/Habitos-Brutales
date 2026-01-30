import React, { useState, useEffect } from "react";
import { Habit, DayOfWeek, INITIAL_HABITS } from "./constants";
import { HabitItem } from "./components/HabitItem";
import { AddHabitForm } from "./components/AddHabitForm";

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem("brutal_habits");
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });

  useEffect(() => {
    localStorage.setItem("brutal_habits", JSON.stringify(habits));
  }, [habits]);

  const handleAddHabit = (name: string, color: string) => {
    const newHabit: Habit = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      color,
      completedDays: [],
      createdAt: Date.now(),
      totalCount: 0, // Inicia en 0
    };
    setHabits([...habits, newHabit]);
  };

  const handleToggleDay = (habitId: string, day: DayOfWeek) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id === habitId) {
          const isCompleted = habit.completedDays.includes(day);
          const completedDays = isCompleted
            ? habit.completedDays.filter((d) => d !== day)
            : [...habit.completedDays, day];

          return { ...habit, completedDays };
        }
        return habit;
      }),
    );
  };
  const getStats = () => {
    if (habits.length === 0) return { saint: "N/A", sinner: "N/A" };

    // 1. Buscamos el hábito con MÁS días completados
    const saintHabit = [...habits].sort(
      (a, b) => b.completedDays.length - a.completedDays.length,
    )[0];

    // 2. Buscamos el hábito con MENOS días completados
    const sinnerHabit = [...habits].sort(
      (a, b) => a.completedDays.length - b.completedDays.length,
    )[0];

    return {
      saint:
        saintHabit.completedDays.length > 0 ? saintHabit.name : "Ninguno aún",
      sinner:
        sinnerHabit.completedDays.length < 7
          ? sinnerHabit.name
          : "¡Todos limpios!",
    };
  };

  const stats = getStats();

  const handleDeleteHabit = (habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  };

  // 🧠 LÓGICA NUEVA: EL GRAN RESETEO
  const handleResetWeek = () => {
    const confirm = window.confirm(
      "¿Estás listo para iniciar una nueva semana? \n\nEsto sumará tus progresos al historial y limpiará los días marcados.",
    );

    if (confirm) {
      setHabits((prev) =>
        prev.map((habit) => ({
          ...habit,
          // 1. Sumamos lo que hiciste esta semana a tu cuenta de ahorros (totalCount)
          totalCount: habit.totalCount + habit.completedDays.length,
          // 2. Limpiamos la semana visualmente
          completedDays: [],
        })),
      );
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto px-4 py-8 pb-20">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-1">
          Hábitos
          <br />
          Brutales
        </h1>

        {/* 1. LÓGICA DE BARRA GLOBAL (Derivada arriba de este return) */}
        {habits.length > 0 && (
          <div className="mt-8 mb-4 text-left">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-black uppercase italic tracking-widest">
                Disciplina Global
              </span>
              <span className="text-2xl font-black">
                {Math.round(
                  (habits.reduce((acc, h) => acc + h.completedDays.length, 0) /
                    (habits.length * 7)) *
                    100,
                )}
                %
              </span>
            </div>
            <div className="w-full h-6 bg-white brutal-border overflow-hidden">
              <div
                className="h-full bg-[#00ff41] transition-all duration-700 ease-out border-r-2 border-black"
                style={{
                  width: `${(habits.reduce((acc, h) => acc + h.completedDays.length, 0) / (habits.length * 7)) * 100}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* 2. TARJETAS PECADOR VS SANTO */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-yellow-300 brutal-border brutal-shadow-sm p-3 transform -rotate-2">
            <span className="block text-[10px] font-black uppercase mb-1">
              😇 EL SANTO
            </span>
            <p className="text-sm font-black uppercase truncate">
              {stats.saint}
            </p>
          </div>

          <div className="bg-red-500 brutal-border brutal-shadow-sm p-3 transform rotate-2 text-white">
            <span className="block text-[10px] font-black uppercase mb-1">
              🔥 EL PECADOR
            </span>
            <p className="text-sm font-black uppercase truncate">
              {stats.sinner}
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleResetWeek}
            className="bg-white brutal-border brutal-shadow px-4 py-2 text-sm font-black uppercase hover:bg-black hover:text-white transition-all active:translate-y-1 active:shadow-none"
          >
            🔄 Cerrar Semana & Guardar
          </button>
        </div>
      </header>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-black uppercase italic">Tus Misiones</h2>
          <span className="bg-white brutal-border brutal-shadow-sm px-2 py-1 text-xs font-black">
            {habits.length} ACTIVOS
          </span>
        </div>

        {habits.length === 0 ? (
          <div className="bg-gray-100 brutal-border brutal-shadow p-8 text-center italic font-bold">
            SIN HÁBITOS. AÑADE UNO ABAJO.
          </div>
        ) : (
          habits
            .sort((a, b) => b.createdAt - a.createdAt)
            .map((habit) => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onToggle={handleToggleDay}
                onDelete={handleDeleteHabit}
              />
            ))
        )}
      </section>

      <AddHabitForm onAdd={handleAddHabit} />

      <footer className="text-center opacity-40 font-black uppercase text-[10px] mt-10">
        Hábitos Brutales &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
