export default function TaskInput({
    title,
    setTitle,
    onSubmit,
    isEditing,
}) {
    return (
        <div className="task-input">
            <input
                type="text"
                value={title}
                placeholder="Enter task"
                onChange={(event) => setTitle(event.target.value)}
            />
            <button onClick={onSubmit}>
                {isEditing ? 'Update Task' : 'Add Task'}
            </button>
        </div>
    )
}
