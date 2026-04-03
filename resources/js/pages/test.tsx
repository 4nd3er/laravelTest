import { Head } from "@inertiajs/react"
import type { TestType } from "@/types"

export default function Test({ test }: { test: TestType }) {
    const { id, name, created_at, updated_at } = test;

    return (
        <>
            <Head title="Test">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div>{name} con ID: {id}</div>
            <div>Creado: {created_at}</div>
            <div>Actualizado: {updated_at}</div>
        </>
    )
}
