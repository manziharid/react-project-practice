
type OperationProps = {
    sign : string;
    onClick?: () => void;
}
export default function Operation({sign, onClick} : OperationProps){

    return(
        <button 
        onClick = {onClick}
        className="bg-oranger-400 text-3xl font-semibold text-black h-[70px]">
            {sign}
        </button>

    )
}