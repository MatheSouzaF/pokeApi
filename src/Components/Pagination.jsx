import React from "react";

export const Pagination = ({ page, onPrev, onNext }) => {
  return (
    <div className="flex items-center justify-center gap-5 mb-10 text-[#95D9C3]">
      <button onClick={onPrev} disabled={page === 1}>
        ◀ Anterior
      </button>
      <span>Página {page}</span>
      <button onClick={onNext}>Próxima ▶</button>
    </div>
  );
};
