export default function testCreate() {
    return (
        <form method="POST" action="/test/create">
            <input
                className="m-8 border shadow-xl rounded-md"
                type="text"
                name='name'
            />
            <button className="cursor-pointer border rounded-md px-2" type="submit">Submit</button>
        </form>
    )
}
