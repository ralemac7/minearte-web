// Quién está comprando. Sin sesión: "Desconocido" con la cabeza de interrogante.
export default function UserCard({ username, onLogin, onLogout }) {
  const head = username ? encodeURIComponent(username) : 'MHF_Question'

  return (
    <div className="border-b-4 border-black bg-carbon-800 p-5">
      <div className="flex items-center gap-3">
        <img src={`https://mc-heads.net/avatar/${head}/40`} alt="" width="40" height="40" />
        <p className="min-w-0 text-humo-300">
          Compras para
          <strong className="block truncate text-humo-50">{username || 'Desconocido'}</strong>
        </p>
      </div>
      <button
        type="button"
        onClick={username ? onLogout : onLogin}
        className={`${username ? 'btn-secundario' : 'btn-principal'} mt-4 w-full !py-2 text-sm`}
      >
        {username ? 'Cambiar de usuario' : 'Identificarse'}
      </button>
    </div>
  )
}
