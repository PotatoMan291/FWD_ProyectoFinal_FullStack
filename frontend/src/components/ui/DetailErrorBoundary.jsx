import {Component} from 'react';
import {Link} from 'react-router-dom';

export default class DetailErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError() {
    return {hasError: true};
  }

  componentDidCatch(error, info) {
    // Mantener el detalle técnico en consola para facilitar el diagnóstico,
    // sin exponer información interna al usuario final.
    console.error('Error al renderizar el detalle administrativo:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const resource = this.props.resource === 'expedientes' ? 'expedientes' : 'tramites';
      const label = resource === 'expedientes' ? 'expediente' : 'trámite';
      return (
        <section className="mx-auto max-w-2xl rounded-xl border border-borde bg-white p-6 space-y-4" role="alert">
          <h1 className="text-xl font-bold">No fue posible mostrar el detalle</h1>
          <p className="text-muted">
            Ocurrió un error al presentar este {label}. El registro no se ha eliminado ni modificado.
            Podés volver al listado e intentarlo nuevamente.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="inline-flex rounded-lg bg-turquesa px-4 py-2.5 font-semibold text-white" to={`/${resource}`}>
              Volver al listado
            </Link>
            <button
              type="button"
              className="inline-flex rounded-lg border border-borde px-4 py-2.5 font-semibold"
              onClick={() => window.location.reload()}
            >
              Recargar página
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
