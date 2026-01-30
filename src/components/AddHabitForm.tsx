import React, { useState } from "react";
import { BRUTAL_COLORS } from "../constants";

interface AddHabitFormProps {
  onAdd: (name: string, color: string) => void;
}

export const AddHabitForm: React.FC<AddHabitFormProps> = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [color, setColor] = useState(BRUTAL_COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), color);
      setName("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white brutal-border brutal-shadow p-5 mb-8 text-black"
    >
      <h3 className="text-lg font-black uppercase mb-4">Crear Nuevo Hábito</h3>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="VOY A..."
          className="brutal-border p-3 text-lg font-bold placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
          required
        />

        <div className="flex gap-2 flex-wrap">
          {BRUTAL_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-8 h-8 brutal-border brutal-shadow-sm ${color === c ? "scale-110 ring-2 ring-black" : ""}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <button
          type="submit"
          className="bg-black text-white font-black uppercase text-xl py-3 brutal-border brutal-shadow hover:bg-gray-800 transition-all active:translate-y-1 active:shadow-none mt-2"
        >
          Añadir a la Lista
        </button>
      </div>
    </form>
  );
};
