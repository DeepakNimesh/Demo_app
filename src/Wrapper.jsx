
export default function Wrapper({title,Children}){
    return(
        <div>
            <h2>{title}</h2>
            <div>
            {Children}
            </div>
        </div>
    )
}