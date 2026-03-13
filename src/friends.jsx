import { use } from "react";
import Friend from "./friend";

export default function Friends ({friendsPromiss}){
    const friends = use(friendsPromiss);
    console.log(friends)
    return(
        <div className="card">
            <h2>My Friends: {friends.length}</h2>
            {
                friends.map(friend => <Friend key={friend.id} friend={friend}></Friend>)
            }

        </div>
    )
}