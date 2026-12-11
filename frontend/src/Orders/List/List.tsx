import { useState } from "react";
import { useApi } from "../../Hooks/useApi";
import { getOrders } from "../../api/orders";
import Loading from "../../Components/Loading";
import { Link } from "react-router";

function List() {
  const { data: orders, error, loading } = useApi(getOrders, []);

  // Estatus únicos en el orden de la tabla estados (Pendiente, En Camino, ...).
  const listEstatus: string[] = [
    ...new Set(
      [...orders]
        .sort((a, b) => a.estado_id - b.estado_id)
        .map((x) => x.estado),
    ),
  ];

  const [estatus, setEstatus] = useState("");

  const filteredOrders = (
    estatus ? orders.filter((order) => order.estado == estatus) : [...orders]
  )
    // Primero por estatus (Pendiente, En Camino, ...) y luego el más nuevo.
    .sort((a, b) => a.estado_id - b.estado_id || b.id - a.id);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <h2 className="shrink-0 text-sm font-bold text-on-surface">
          Pedidos Registrados
        </h2>

        <select
          value={estatus}
          onChange={(t) => setEstatus(t.target.value)}
          className="w-40 h-9 px-3 rounded-lg border border-border-subtle bg-surface text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-white transition-all"
          id="statusFilter"
          aria-label="Filtrar por estatus"
        >
          <option value="">Todos</option>
          {listEstatus.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="text-sm text-red-600 px-1">
          No se pudieron cargar los pedidos
        </p>
      )}
      {loading ? (
        <Loading />
      ) : (
        <div className="flex flex-col gap-2.5" id="orderList">
          {filteredOrders.map((item) => (
            <Link
              to={`/pedidos/${item.id}`}
              key={item.id}
              className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <article className="bg-surface-container-lowest rounded-xl p-4 border border-border-subtle shadow-sm flex flex-col gap-2.5 hover:border-primary/40 hover:shadow-md transition-all">
                {/* Cliente */}
                <h3 className="text-sm font-bold text-on-surface truncate">
                  {item.cliente}
                </h3>

                {/* Dirección y referencia */}
                <div className="flex flex-col gap-1.5 text-xs text-secondary">
                  <p className="flex items-start gap-1.5">
                    <span className="material-symbols-outlined text-[16px] leading-4 shrink-0">
                      location_on
                    </span>
                    <span className="text-on-surface">
                      {item.direccion_destino}
                    </span>
                  </p>
                  {item.descripcion && (
                    <p className="flex items-start gap-1.5">
                      <span className="material-symbols-outlined text-[16px] leading-4 shrink-0">
                        info
                      </span>
                      <span className="line-clamp-2">{item.descripcion}</span>
                    </p>
                  )}
                </div>

                {/* Estatus y precio */}
                <div className="flex items-center justify-between pt-2.5 border-t border-border-subtle/70">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-on-surface"
                    // Fondo suave con el color del estatus (hex + 20% de opacidad)
                    style={{ backgroundColor: `${item.estado_color}33` }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: item.estado_color }}
                    ></span>
                    {item.estado}
                  </span>
                  <span className="text-base font-bold text-primary">
                    ${item.precio}
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default List;
