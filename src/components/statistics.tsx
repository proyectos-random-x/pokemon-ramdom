interface Props {
  wins: number;
  losses: number;
  winRate: number;
  onReset: () => void;
}

const Statistics = ({ wins, losses, winRate, onReset }: Props) => {
  return (
    <div className="card text-center mb-4">
      <div className="card-header">
        Estadísticas del Juego
      </div>
      <div className="card-body">
        <div className="row">
          <div className="col">
            <p className="h5">Victorias</p>
            <p className="display-6 text-success">{wins}</p>
          </div>
          <div className="col">
            <p className="h5">Derrotas</p>
            <p className="display-6 text-danger">{losses}</p>
          </div>
          <div className="col">
            <p className="h5">Efectividad</p>
            <p className="display-6 text-info">{winRate}%</p>
          </div>
        </div>
      </div>
      <div className="card-footer">
        <button className="btn btn-outline-secondary btn-sm" onClick={onReset}>
          Reiniciar Estadísticas
        </button>
      </div>
    </div>
  )
}

export default Statistics;