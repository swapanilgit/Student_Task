import TaskItem from './TaskItem'

export default function TaskList({ tasks, onEdit, onDelete }) {
    return (
        <ul className="task-list">
            {tasks.map((task, index) => (
                <TaskItem
                    key={index}
                    task={task}
                    onEdit={() => onEdit(index)}
                    onDelete={() => onDelete(index)}
                />
            ))}
        </ul>
    )
}
