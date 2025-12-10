import react from "react"


function Note ({note, onDelete}){

    return(
        <div className="note-container">
            <h4 className="note-title">{note.title}</h4>
            <p className="note-content">{note.content}</p>
            <p className="note-date">{note.created_at}</p>

            <p>

                <button
                className="delete-button"
                onClick = {()=>onDelete(note.id)}>
                    Delete
              </button>
            </p>
            
        </div>
    );

}


export default Note;
