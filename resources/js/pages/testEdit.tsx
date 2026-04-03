import { useForm } from '@inertiajs/react';
import React from 'react';
import type { TestType } from "@/types";

export default function TestCreate({ test }: { test: TestType }) {
    const { data, setData, put } = useForm({
        name: test.name
    });

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        put(`/test/edit/${test.id}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                className="m-8 border shadow-xl rounded-md"
                type="text"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
            />

            <button className="cursor-pointer border rounded-md px-2" type="submit">Submit</button>
        </form>
    );
}