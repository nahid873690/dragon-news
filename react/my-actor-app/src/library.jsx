import Book from './book';
export default function Library({books}){
    return (
        <div>
            <h3>My National Central Library</h3>
            <p>book collection : {books.length}</p>
            <p>address : </p>
            <ul>
                {
                    books.map(book => <Book key={book.id} book ={book}></Book>)
                }
            </ul>
        </div>
    )
}