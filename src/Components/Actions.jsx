import { Plus, MoreVertical, CheckCircle2, Clock } from 'lucide-react';
import './Actions.css';

const Actions = () => {
  const tasks = [
    { id: 1, title: 'Update Project Documentation', status: 'Completed', time: '2h ago' },
    { id: 2, title: 'Review Pull Request #42', status: 'In Progress', time: '5h ago' },
    { id: 3, title: 'Client Feedback Meeting', status: 'Pending', time: 'Tomorrow' },
  ];

  return (
    <div className="actions-container">
      <div className="actions-toolbar">
        <h2>Quick Actions</h2>
        <button className="btn-add">
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-item">
            <div className="task-main">
              {task.status === 'Completed' ? 
                <CheckCircle2 className="icon-done" size={20} /> : 
                <Clock className="icon-pending" size={20} />
              }
              <div>
                p<strong>{task.title}</strong>
                <p className="task-meta">{task.time} • {task.status}</p>
              </div>
            </div>
            <button className="btn-ghost">
              <MoreVertical size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Actions;