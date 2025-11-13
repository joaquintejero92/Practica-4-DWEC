'use client'
import { editarClienteAPI, editarClienteDB } from "@/lib/action";
import { useState } from "react";


function ClienteEditarAPI({ cliente }) {
    const [visible, setVisible] = useState(false)

    return (
        <>
            {visible &&
                <form className='my-10 grid grid-cols-[150px_auto] gap-4'>
                    <input type="hidden" name='id' defaultValue={cliente.id} />

                    <label htmlFor='nombre'>Nombre</label>
                    <input
                        required
                        id='nombre'
                        name='nombre'
                        defaultValue={cliente.nombre}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />

                    <label htmlFor='apellidos'>Apellidos:</label>
                    <input
                        required
                        id='apellidos'
                        name='apellidos'
                        defaultValue={cliente.apellidos}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />

                    <label htmlFor='direccion'>Direccion:</label>
                    <input
                        required
                        id='direccion'
                        name='direccion'
                        defaultValue={cliente.direccion}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />
                    <label htmlFor='email'>Email:</label>
                    <input
                        required
                        id='email'
                        name='email'
                        defaultValue={cliente.email}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />
                    <label htmlFor='telefono'>Telefono:</label>
                    <input
                        required
                        id='telefono'
                        name='telefono'
                        defaultValue={cliente.email}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />
                    

                    <div className='col-span-2 grid gap-2'>
                        <button formAction={editarClienteAPI} className='bg-green-600 text-white px-4 py-2 rounded-xl'>
                            Actualizar cliente
                        </button>
                    </div>
                </form>
            }
            <span onClick={() => setVisible(!visible)}>
                {visible ? "✖" : "📝"}
            </span>
        </>
    );
}

export default ClienteEditarAPI;