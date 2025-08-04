
export function Avatar({image}:{image:string})
{
    return(
        <div className="flex flex-col items-center lg:items-end justify-center w-full min-h-full">
            <img src={`images/${image}`} className="avatar" alt="Profile picture" />
        </div>
    );
}