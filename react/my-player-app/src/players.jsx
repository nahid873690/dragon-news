import { use, useEffect } from "react"

export default function Players() {

    const [players, setplayers] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setplayers(data))
    }, [])

    return (
        <div className="card">
            <h4>Players: {players.length}</h4>
            <ol>
                {
                    Players.map(players => <li>{players.name}</li>)
                }
            </ol>
        </div>
    )
}