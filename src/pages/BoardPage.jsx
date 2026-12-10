import { useParams } from "react-router-dom"

const BoardPage = () => {
    const {boardId} = useParams();

    return (
        <div>
            <p>{boardId}</p>
        </div>
    )
}

export default BoardPage
