import { Head, Link, router } from "@inertiajs/react"
import type { TestType } from "@/types"

export default function Test({ tests }: { tests: TestType[] }) {
    const handleDelete = (id: number, name: string) => {
        if (confirm(`¿Seguro que quieres eliminar ${name}?`)) {
            router.delete(`/test/delete/${id}`);
        }
    };

    return (
        <>
            <Head title="TestIndex" />
            <a href={`/test/create`} className="m-2 rounded-md border px-2 mr-2 font-medium text-xl cursor-pointer">create</a>
            <ul>
                {tests.map((test: TestType) => {
                    const { id, name, created_at, updated_at } = test;

                    return (
                        <li className="flex justify-between items-center m-2 p-1 border rounded-md min-w-auto" key={test.id}>
                            <section className="flex flex-col gap-1 ml-2">
                                <span>{name} con ID: {id}</span>
                                <span>Creado: {created_at}</span>
                                <span>Actualizado: {updated_at}</span>
                            </section>
                            <div className="flex gap-4">
                                <section>
                                    <Link href={`/test/edit/${id}`} className="rounded-md border px-2 mr-2 font-medium text-xl cursor-pointer">Edit</Link>
                                </section>
                                <section>
                                    <button
                                        onClick={() => handleDelete(id, name)}
                                        className="rounded-md border px-2 mr-2 font-medium text-xl cursor-pointer"
                                    >
                                        Delete
                                    </button>
                                </section>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}
