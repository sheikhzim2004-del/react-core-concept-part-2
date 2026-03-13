export default function Friend({friend}){

    const {
        name,
        email,
        username, 
        phone, 
        company: {name: companyName, catchPhrase, bs}, 
        address} = friend;


    return (
        <>
        <div className="nestedCard">
            <div>
            <h4>Name: {name}</h4>
            <p>UserName: {username}</p>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
        </div>
        <div>
            <h5>Company Name: {companyName}</h5>
            <p>CatchPhrase: {catchPhrase}</p>
            <p>BS: {bs}</p>
        </div>
        </div>
        </>
    )
}