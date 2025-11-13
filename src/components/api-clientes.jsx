import Link from 'next/link'
import Buscar from '@/components/buscar'
import { obtenerClienteAPI } from '@/lib/data'
import { eliminarClienteAPI } from '@/lib/action'
import ClienteEditarAPI from './api-cliente-editar'

async function Clientes({ query }) {

    const data = await obtenerClienteAPI(query);

    // Evitar que falle si data es null/undefined o no es array
    const clientes = Array.isArray(data) ? data : [];

    return (
        <>
            <h1 className='text-2xl text-slate-600 py-2 mb-2 border-b-2 border-b-slate-600'>
                Lista de clientes (API)
            </h1>

            <Buscar />

            <div className='flex flex-col'>
                {clientes
                    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)) // ordenar por fecha
                    .reverse()
                    .map((cliente) => (
                        <div key={cliente.id} className='p-2 odd:bg-slate-100 flex justify-between'>

                            <Link href={`/clientes-api/${cliente.id}`}>
                                {cliente.nombre}
                            </Link>

                            <div className='flex gap-6'>
                                <ClienteEditarAPI cliente={cliente} />
                                <form>
                                    <input type="hidden" name='id' value={cliente.id} />
                                    <button
                                        formAction={eliminarClienteAPI}
                                        title='ELIMINAR'
                                        className='text-xl'
                                    >
                                        
                                    </button>
                                </form>
                            </div>

                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default Clientes
