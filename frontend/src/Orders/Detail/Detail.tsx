import { Link, useParams } from "react-router";

function Detail() {
  // El id viene de la URL: /pedidos/:id
  const { id } = useParams();

  return (
    <section className="bg-surface-container-lowest rounded-2xl p-5 border border-border-subtle shadow-sm flex flex-col gap-4">
      <Link
        to="/"
        className="self-start flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition-all"
      >
        <span className="material-symbols-outlined text-[18px]">
          arrow_back
        </span>
        Regresar
      </Link>

      <h1 className="text-base font-bold text-on-surface">
        Detalle del pedido #{id}
      </h1>
    </section>
  );
}

export default Detail;
