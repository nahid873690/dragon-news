export default function App(){
    function handleClick(){
        alert("why you click me:");
    }
    return (
        <div className="flex Justify-center">
            <button onClick={handleClick} className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg"> Click Me </button>
        </div>
    )
}