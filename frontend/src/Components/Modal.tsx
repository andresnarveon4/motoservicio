import { useEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children?: ReactNode;
}

/**
 * Modal basado en <dialog>: el navegador ya oscurece el fondo,
 * cierra con Escape y mantiene el foco dentro del modal.
 */
function Modal({ abierto, titulo, onCerrar, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (abierto && !dialog.open) dialog.showModal();
    if (!abierto && dialog.open) dialog.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogRef}
      // Se dispara al cerrar con Escape
      onClose={onCerrar}
      // Clic fuera del contenido (en el fondo oscuro) cierra el modal
      onClick={(e) => {
        if (e.target === dialogRef.current) onCerrar();
      }}
      aria-labelledby="modal-titulo"
      className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl border border-border-subtle bg-surface-container-lowest p-0 text-on-surface shadow-xl backdrop:bg-black/40"
    >
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between">
          <h2 id="modal-titulo" className="text-base font-bold">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-secondary hover:bg-surface-container-low transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export default Modal;
