type ButtonProps = {
    value: number | string;
    onClick?: () => void;
}

export default function Button({ value, onClick }: ButtonProps) {
    return (
        <button  
        onClick={onClick}
        className="text-3xl font-semibold text-black  ">
            {value}
        </button>
    );
}