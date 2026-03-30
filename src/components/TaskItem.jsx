export default function TaskItem({ task, onEdit, onDelete }) {
    return (
        <li>
            {task}
            <button onClick={onEdit}>Edit</button>
            <button onClick={onDelete}>Delete</button>
        </li>
    );
}