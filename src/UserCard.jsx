export function UserCard({user}){
    return(
        <div>
            <h3>User name:{user.name}</h3>
            <p>Role:{user.role}</p>
            <p>Country:{user.country}</p>
        </div>
    )
}