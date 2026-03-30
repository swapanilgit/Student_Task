export default function TaskItem({ task, onEdit, onDelete }) {
    return (
        <li className="task-item">
            <span>{task}</span>
            <div className="task-actions">
                <button onClick={onEdit}>Edit</button>
                <button onClick={onDelete}>Delete</button>
            </div>
        </li>
    )
}
