import { use } from "react"

export default function Users({userFetch}){
const users = use(userFetch);
    return(
        <div className="card">
            <h2>Users: {users.length}</h2>
        </div>
    )
}