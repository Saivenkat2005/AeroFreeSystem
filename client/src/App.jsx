import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import api, { errorMessage } from './api.js';
import { useAuth } from './auth.jsx';

const AnalyticsChart = lazy(() => import('./AnalyticsChart.jsx'));

function App() {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading DevFlow…</div>;
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/app" replace /> : <AuthPage />} />
      <Route path="/register" element={user ? <Navigate to="/app" replace /> : <AuthPage register />} />
      <Route path="/app/*" element={user ? <WorkspaceApp /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to={user ? '/app' : '/login'} replace />} />
    </Routes>
  );
}

function AuthPage({ register = false }) {
  const { authenticate } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await authenticate(`/auth/${register ? 'register' : 'login'}`, form);
      navigate('/app');
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <Link className="brand brand-light" to="/login"><span className="brand-mark">D</span>devflow</Link>
        <div>
          <p className="eyebrow">A calmer way to collaborate</p>
          <h1>Make good work<br />flow together.</h1>
          <p className="auth-lede">Plan projects, keep your team in sync, and turn the next big idea into the next thing done.</p>
          <div className="auth-proof"><span className="proof-avatars">AM&nbsp; JK&nbsp; +</span><span>Built for teams that move forward.</span></div>
        </div>
        <span className="aside-foot">Projects · People · Progress</span>
      </section>
      <section className="auth-main">
        <div className="auth-card">
          <span className="eyebrow">{register ? 'GET STARTED' : 'WELCOME BACK'}</span>
          <h2>{register ? 'Create your account' : 'Sign in to DevFlow'}</h2>
          <p className="muted">{register ? 'Start organizing your work today.' : 'Your team is right where you left it.'}</p>
          {error && <div className="alert" role="alert">{error}</div>}
          <form onSubmit={submit} className="form-stack">
            {register && <label>Your name<input autoComplete="name" required minLength="2" maxLength="100" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>}
            <label>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
            <label>Password<input type="password" autoComplete={register ? 'new-password' : 'current-password'} required minLength={register ? 8 : 1} maxLength="128" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
            <button className="button button-primary full-width" disabled={busy}>{busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}</button>
          </form>
          <p className="auth-switch">{register ? 'Already have an account?' : 'New to DevFlow?'} <Link to={register ? '/login' : '/register'}>{register ? 'Sign in' : 'Create an account'}</Link></p>
        </div>
      </section>
    </main>
  );
}

const navigation = [
  { to: '/app/dashboard', icon: '⌂', label: 'Overview' },
  { to: '/app/projects', icon: '▦', label: 'Projects' },
  { to: '/app/tasks', icon: '✓', label: 'Tasks' },
  { to: '/app/team', icon: '♧', label: 'Team' },
  { to: '/app/notifications', icon: '◉', label: 'Notifications' },
  { to: '/app/analytics', icon: '▤', label: 'Analytics' },
  { to: '/app/settings', icon: '⚙', label: 'Settings' }
];

function WorkspaceApp() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [workspaces, setWorkspaces] = useState([]);
  const [workspace, setWorkspace] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);

  async function loadWorkspaces() {
    try {
      const { data } = await api.get('/workspaces');
      const list = data.data.workspaces;
      setWorkspaces(list);
      const saved = localStorage.getItem('devflow-workspace');
      setWorkspace(list.find((item) => item._id === saved) || list[0] || null);
      setError('');
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { loadWorkspaces(); }, []);

  function chooseWorkspace(id) {
    const selected = workspaces.find((item) => item._id === id);
    setWorkspace(selected || null);
    if (selected) localStorage.setItem('devflow-workspace', selected._id);
  }

  function created(workspaceItem) {
    setWorkspaces([workspaceItem, ...workspaces]);
    setWorkspace(workspaceItem);
    localStorage.setItem('devflow-workspace', workspaceItem._id);
  }

  if (busy) return <div className="loading-screen">Loading your workspace…</div>;
  if (error) return <main className="centered-state"><p className="alert">{error}</p><button className="button button-primary" onClick={loadWorkspaces}>Try again</button></main>;
  if (!workspace) return <CreateWorkspace onCreated={created} onLogout={() => { logout(); navigate('/login'); }} />;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/app/dashboard"><span className="brand-mark">D</span>devflow</Link>
        <div className="workspace-switch">
          <span className="workspace-icon">{workspace.name.slice(0, 1).toUpperCase()}</span>
          <select aria-label="Select workspace" value={workspace._id} onChange={(event) => chooseWorkspace(event.target.value)}>
            {workspaces.map((item) => <option value={item._id} key={item._id}>{item.name}</option>)}
          </select>
        </div>
        <p className="nav-heading">WORKSPACE</p>
        <nav className="side-nav">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon">{item.icon}</span>{item.label}</NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="user-card"><span className="avatar">{initials(user.name)}</span><span className="user-copy"><b>{user.name}</b><small>{user.email}</small></span><button aria-label="Sign out" className="icon-button" title="Sign out" onClick={() => { logout(); navigate('/login'); }}>↗</button></div>
        </div>
      </aside>
      <main className="main-panel">
        <header className="topbar"><span className="breadcrumb">Workspace <span>/</span> <b>{workspace.name}</b></span><div className="top-actions"><span className="status-dot" /> All changes saved</div></header>
        <div className="content-area">
          <Routes>
            <Route index element={<Dashboard workspace={workspace} />} />
            <Route path="dashboard" element={<Dashboard workspace={workspace} />} />
            <Route path="projects" element={<Projects workspace={workspace} />} />
            <Route path="tasks" element={<Tasks workspace={workspace} />} />
            <Route path="team" element={<Team workspace={workspace} />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="analytics" element={<Analytics workspace={workspace} />} />
            <Route path="settings" element={<Settings workspace={workspace} user={user} onUpdated={loadWorkspaces} />} />
            <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function CreateWorkspace({ onCreated, onLogout }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault();
    try {
      const { data } = await api.post('/workspaces', { name });
      onCreated(data.data.workspace);
    } catch (requestError) { setError(errorMessage(requestError)); }
  }
  return <main className="centered-state"><div className="empty-card"><span className="brand-mark">D</span><p className="eyebrow">ONE LAST THING</p><h1>Create your workspace</h1><p className="muted">A shared home for your projects and team.</p>{error && <p className="alert">{error}</p>}<form onSubmit={submit} className="form-stack"><label>Workspace name<input autoFocus required minLength="2" maxLength="120" value={name} onChange={(event) => setName(event.target.value)} /></label><button className="button button-primary full-width">Create workspace</button></form><button className="text-button" onClick={onLogout}>Sign out</button></div></main>;
}

function Dashboard({ workspace }) {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activity, setActivity] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([
      api.get(`/workspaces/${workspace._id}/analytics`),
      api.get(`/workspaces/${workspace._id}/projects`),
      api.get(`/workspaces/${workspace._id}/activity?limit=5`)
    ]).then(([analytics, projectResponse, activityResponse]) => {
      setStats(analytics.data.data.counts);
      setProjects(projectResponse.data.data.projects.slice(0, 4));
      setActivity(activityResponse.data.data.activity);
    }).catch((requestError) => setError(errorMessage(requestError)));
  }, [workspace._id]);
  return <Page title="Good work starts here." subtitle="Here’s what’s happening across your workspace." action={<Link className="button button-primary" to="/app/tasks">＋ New task</Link>}>
    {error && <p className="alert">{error}</p>}
    <div className="stats-grid">
      <Stat label="Projects" value={stats?.projects ?? '—'} icon="▦" tone="blue" />
      <Stat label="Open tasks" value={stats?.pending ?? '—'} icon="◷" tone="violet" />
      <Stat label="Completed tasks" value={stats?.done ?? '—'} icon="✓" tone="green" />
      <Stat label="Overdue" value={stats?.overdue ?? '—'} icon="!" tone="orange" />
    </div>
    <div className="dashboard-grid">
      <section className="panel"><div className="panel-heading"><div><h2>Projects</h2><p className="muted">Your team’s current focus</p></div><Link to="/app/projects" className="subtle-link">View all →</Link></div>
        {projects.length ? <div className="project-list">{projects.map((project) => <Link className="project-row" to="/app/projects" key={project._id}><span className="project-badge">{project.name.slice(0, 1).toUpperCase()}</span><span className="project-name"><b>{project.name}</b><small>{project.description || 'No description'}</small></span><span className={`pill ${project.status}`}>{label(project.status)}</span></Link>)}</div> : <EmptyState title="No projects yet" text="Create a project to give your tasks a home." link="/app/projects" linkText="Create a project" />}
      </section>
      <section className="panel"><div className="panel-heading"><div><h2>Recent activity</h2><p className="muted">Latest updates from your team</p></div></div>
        {activity.length ? <div className="activity-list">{activity.map((item) => <div className="activity-row" key={item._id}><span className="activity-dot" /><span><b>{item.actor?.name || 'A teammate'}</b> {activityText(item.action)} <strong>{item.details}</strong><small>{timeAgo(item.createdAt)}</small></span></div>)}</div> : <EmptyState title="A fresh start" text="Project and task updates will show up here." />}
      </section>
    </div>
  </Page>;
}

function Projects({ workspace }) {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', dueDate: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function load() {
    try { const { data } = await api.get(`/workspaces/${workspace._id}/projects`); setProjects(data.data.projects); setError(''); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  useEffect(() => { load(); }, [workspace._id]);
  async function create(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await api.post(`/workspaces/${workspace._id}/projects`, { ...form, dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null });
      setForm({ name: '', description: '', dueDate: '' });
      await load();
    } catch (requestError) { setError(errorMessage(requestError)); }
    finally { setBusy(false); }
  }
  async function changeStatus(project, status) {
    try { await api.patch(`/workspaces/${workspace._id}/projects/${project._id}`, { status }); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  async function updateProject(projectId, data) {
    try { await api.patch(`/workspaces/${workspace._id}/projects/${projectId}`, data); await load(); return true; }
    catch (requestError) { setError(errorMessage(requestError)); return false; }
  }
  async function deleteProject(project) {
    if (!window.confirm(`Delete "${project.name}" and all its tasks?`)) return;
    try { await api.delete(`/workspaces/${workspace._id}/projects/${project._id}`); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  return <Page title="Projects" subtitle="Bring related work together and see it through." action={<span className="count-chip">{projects.length} projects</span>}>
    {error && <p className="alert">{error}</p>}
    <section className="panel create-panel"><div className="panel-heading"><div><h2>Create a project</h2><p className="muted">Give your next milestone a clear direction.</p></div></div>
      <form className="inline-form" onSubmit={create}><label>Project name<input required minLength="2" maxLength="120" placeholder="e.g. Website refresh" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Description<input maxLength="1000" placeholder="What are we working on?" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><label>Due date<input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label><button className="button button-primary" disabled={busy}>{busy ? 'Creating…' : 'Create project'}</button></form>
    </section>
    <div className="project-cards">{projects.map((project) => <ProjectCard key={project._id} project={project} editable={['owner', 'admin'].includes(workspace.role)} onStatus={changeStatus} onUpdate={updateProject} onDelete={deleteProject} />)}</div>
    {!projects.length && <EmptyState title="Your project list is clear" text="Create a project above to start organizing team work." />}
  </Page>;
}

function ProjectCard({ project, editable, onStatus, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: project.name, description: project.description || '', dueDate: project.dueDate ? new Date(project.dueDate).toISOString().slice(0, 10) : '' });
  useEffect(() => {
    setForm({ name: project.name, description: project.description || '', dueDate: project.dueDate ? new Date(project.dueDate).toISOString().slice(0, 10) : '' });
  }, [project]);
  async function save(event) {
    event.preventDefault();
    if (await onUpdate(project._id, { ...form, dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null })) {
      setEditing(false);
    }
  }
  return <article className="panel project-card">
    <div className="project-card-top"><span className="project-badge">{project.name.slice(0, 1).toUpperCase()}</span><select aria-label={`Status for ${project.name}`} value={project.status} disabled={!editable} onChange={(event) => onStatus(project, event.target.value)}><option value="active">Active</option><option value="on-hold">On hold</option><option value="completed">Completed</option></select></div>
    {editing ? <form className="project-edit-form" onSubmit={save}><label>Project name<input required minLength="2" maxLength="120" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Description<input maxLength="1000" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><label>Due date<input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label><div className="card-actions"><button className="button button-primary">Save</button><button type="button" className="text-button" onClick={() => setEditing(false)}>Cancel</button></div></form> : <><h2>{project.name}</h2><p className="muted">{project.description || 'No description added yet.'}</p><div className="progress-summary"><span>Progress</span><b>{project.progress || 0}%</b></div><div className="progress-track"><span style={{ width: `${project.progress || 0}%` }} /></div><div className="project-meta"><span>{project.completedTaskCount || 0} of {project.taskCount || 0} tasks complete</span><Link to="/app/tasks" className="subtle-link">View tasks →</Link></div>{editable && <div className="card-actions"><button className="text-button" onClick={() => setEditing(true)}>Edit details</button><button className="text-button danger-text" onClick={() => onDelete(project)}>Delete project</button></div>}</>}
  </article>;
}

function Tasks({ workspace }) {
  const [tasks, setTasks] = useState([]);
  const [options, setOptions] = useState({ projects: [], members: [] });
  const [form, setForm] = useState({ title: '', project: '', priority: 'medium', assignee: '', dueDate: '' });
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [error, setError] = useState('');
  async function load() {
    try {
      const filters = new URLSearchParams({ limit: '100' });
      if (search.trim()) filters.set('search', search.trim());
      if (projectFilter) filters.set('project', projectFilter);
      const [taskResponse, optionsResponse] = await Promise.all([
        api.get(`/workspaces/${workspace._id}/tasks?${filters}`),
        api.get(`/workspaces/${workspace._id}/task-options`)
      ]);
      setTasks(taskResponse.data.data.tasks);
      const nextOptions = optionsResponse.data.data;
      setOptions(nextOptions);
      setForm((current) => ({
        ...current,
        project: nextOptions.projects.some((project) => project._id === current.project)
          ? current.project
          : nextOptions.projects[0]?._id || ''
      }));
    } catch (requestError) { setError(errorMessage(requestError)); }
  }
  useEffect(() => { load(); }, [workspace._id, search, projectFilter]);
  async function create(event) {
    event.preventDefault();
    try {
      await api.post(`/workspaces/${workspace._id}/tasks`, {
        ...form, assignee: form.assignee || null, dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null
      });
      setForm((current) => ({ ...current, title: '', dueDate: '', assignee: '' }));
      setError('');
      await load();
    } catch (requestError) { setError(errorMessage(requestError)); }
  }
  async function updateStatus(taskId, status) {
    try { await api.patch(`/workspaces/${workspace._id}/tasks/${taskId}`, { status }); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  async function updateTask(taskId, data) {
    try { await api.patch(`/workspaces/${workspace._id}/tasks/${taskId}`, data); await load(); return true; }
    catch (requestError) { setError(errorMessage(requestError)); return false; }
  }
  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try { await api.delete(`/workspaces/${workspace._id}/tasks/${task._id}`); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  return <Page title="Task board" subtitle="Keep small steps visible and momentum moving." action={<div className="task-filters"><input aria-label="Search tasks" placeholder="Search tasks…" value={search} onChange={(event) => setSearch(event.target.value)} /><select aria-label="Filter by project" value={projectFilter} onChange={(event) => setProjectFilter(event.target.value)}><option value="">All projects</option>{options.projects.map((project) => <option value={project._id} key={project._id}>{project.name}</option>)}</select></div>}>
    {error && <p className="alert">{error}</p>}
    {!options.projects.length && <div className="notice">Create a project before adding tasks. <Link to="/app/projects">Go to projects →</Link></div>}
    {options.projects.length > 0 && <section className="panel create-panel"><div className="panel-heading"><div><h2>Add a task</h2><p className="muted">Assign a teammate and set a clear next step.</p></div></div>
      <form className="task-form" onSubmit={create}><label>Task title<input required minLength="2" maxLength="200" placeholder="What needs to get done?" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label><label>Project<select required value={form.project} onChange={(event) => setForm({ ...form, project: event.target.value })}>{options.projects.map((project) => <option value={project._id} key={project._id}>{project.name}</option>)}</select></label><label>Assignee<select value={form.assignee} onChange={(event) => setForm({ ...form, assignee: event.target.value })}><option value="">Unassigned</option>{options.members.map((member) => <option value={member.user._id} key={member._id}>{member.user.name}</option>)}</select></label><label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label><label>Due date<input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label><button className="button button-primary">Add task</button></form>
    </section>}
    <div className="task-board">{['todo', 'in-progress', 'done'].map((status) => {
      const column = tasks.filter((task) => task.status === status);
      return <section className="task-column" key={status}><div className="column-heading"><span className={`column-dot ${status}`} /><h2>{label(status)}</h2><span className="count-chip">{column.length}</span></div>
        {column.length ? column.map((task) => <TaskCard task={task} members={options.members} key={task._id} onStatus={updateStatus} onUpdate={updateTask} onDelete={deleteTask} />) : <p className="column-empty">Nothing here yet</p>}
      </section>;
    })}</div>
  </Page>;
}

function TaskCard({ task, members, onStatus, onUpdate, onDelete }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(taskForm(task));
  useEffect(() => setForm(taskForm(task)), [task]);
  async function save(event) {
    event.preventDefault();
    const saved = await onUpdate(task._id, {
      ...form,
      assignee: form.assignee || null,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null
    });
    if (saved) setEditing(false);
  }
  return <article className="task-card">
    <div className="task-card-top"><span className={`priority ${task.priority}`}>{task.priority} priority</span><div className="task-card-actions"><button className="text-button" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Comments'}</button><button className="text-button" onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : 'Edit'}</button><button className="text-button danger-text" onClick={() => onDelete(task)}>Delete</button></div></div>
    {editing ? <form className="task-edit-form" onSubmit={save}><label>Title<input required minLength="2" maxLength="200" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label><label>Description<input maxLength="2000" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label><label>Assignee<select value={form.assignee} onChange={(event) => setForm({ ...form, assignee: event.target.value })}><option value="">Unassigned</option>{members.map((member) => <option value={member.user._id} key={member._id}>{member.user.name}</option>)}</select></label><div className="task-edit-bottom"><label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label><label>Due date<input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label></div><button className="button button-primary">Save task</button></form> : <><h3>{task.title}</h3><p className="task-project">{task.project?.name || 'Project'}{task.dueDate ? ` · Due ${new Date(task.dueDate).toLocaleDateString()}` : ''}</p><div className="task-card-bottom"><span className="assignee">{task.assignee ? <><span className="mini-avatar">{initials(task.assignee.name)}</span>{task.assignee.name}</> : 'Unassigned'}</span><select aria-label={`Update status for ${task.title}`} value={task.status} onChange={(event) => onStatus(task._id, event.target.value)}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select></div></>}
    {open && <TaskComments taskId={task._id} />}
  </article>;
}

function taskForm(task) {
  return {
    title: task.title,
    description: task.description || '',
    priority: task.priority,
    assignee: task.assignee?._id || '',
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ''
  };
}

function TaskComments({ taskId }) {
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  async function load() {
    try { const { data } = await api.get(`/tasks/${taskId}/comments`); setComments(data.data.comments); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  useEffect(() => { load(); }, [taskId]);
  async function submit(event) {
    event.preventDefault();
    try { await api.post(`/tasks/${taskId}/comments`, { body }); setBody(''); setError(''); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  return <div className="comments"><b>Discussion</b>{error && <small className="error-text">{error}</small>}{comments.map((comment) => <p key={comment._id}><strong>{comment.author.name}</strong> {comment.body}</p>)}<form onSubmit={submit}><input required maxLength="2000" aria-label="Write a comment" placeholder="Add a comment…" value={body} onChange={(event) => setBody(event.target.value)} /><button className="text-button">Send</button></form></div>;
}

function Team({ workspace }) {
  const [members, setMembers] = useState([]);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('member');
  const [error, setError] = useState('');
  async function load() {
    try { const { data } = await api.get(`/workspaces/${workspace._id}/members`); setMembers(data.data.members); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  useEffect(() => { load(); }, [workspace._id]);
  async function invite(event) {
    event.preventDefault();
    try { await api.post(`/workspaces/${workspace._id}/members`, { email, role }); setEmail(''); setError(''); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  async function remove(userId) {
    if (!window.confirm('Remove this member from the workspace?')) return;
    try { await api.delete(`/workspaces/${workspace._id}/members/${userId}`); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  const canManage = ['owner', 'admin'].includes(workspace.role);
  return <Page title="Team" subtitle="The people who make this workspace work.">
    {error && <p className="alert">{error}</p>}
    {canManage && <section className="panel create-panel"><div className="panel-heading"><div><h2>Invite a teammate</h2><p className="muted">They need an account before you can add them.</p></div></div><form className="inline-form" onSubmit={invite}><label>Email address<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label><label>Role<select value={role} onChange={(event) => setRole(event.target.value)}><option value="member">Member</option><option value="admin">Admin</option></select></label><button className="button button-primary">Add member</button></form></section>}
    <section className="panel"><div className="panel-heading"><div><h2>Workspace members</h2><p className="muted">{members.length} people</p></div></div><div className="member-list">{members.map((member) => <div className="member-row" key={member._id}><span className="avatar">{initials(member.user.name)}</span><div className="member-copy"><b>{member.user.name}</b><small>{member.user.email}</small></div><span className="role-tag">{member.role}</span>{canManage && member.role !== 'owner' && <button className="text-button danger-text" onClick={() => remove(member.user._id)}>Remove</button>}</div>)}</div></section>
  </Page>;
}

function Notifications() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  async function load() {
    try { const { data } = await api.get('/notifications'); setItems(data.data.notifications); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  useEffect(() => { load(); }, []);
  async function markRead(id) {
    try { await api.patch(`/notifications/${id}/read`); await load(); }
    catch (requestError) { setError(errorMessage(requestError)); }
  }
  return <Page title="Notifications" subtitle="A quick look at the updates that need your attention.">{error && <p className="alert">{error}</p>}{items.length ? <section className="panel notification-list">{items.map((item) => <article className={`notification-row ${item.readAt ? '' : 'unread'}`} key={item._id}><span className="notification-icon">◉</span><div><b>{item.message}</b><small>{item.workspace?.name} · {timeAgo(item.createdAt)}</small></div>{!item.readAt && <button className="text-button" onClick={() => markRead(item._id)}>Mark read</button>}</article>)}</section> : <EmptyState title="You’re all caught up" text="New task assignments and comments will appear here." />}</Page>;
}

function Analytics({ workspace }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get(`/workspaces/${workspace._id}/analytics`).then(({ data: result }) => setData(result.data)).catch((requestError) => setError(errorMessage(requestError))); }, [workspace._id]);
  const chartData = data ? [{ name: 'Tasks', Completed: data.counts.done, Open: data.counts.pending, Overdue: data.counts.overdue }] : [];
  return <Page title="Analytics" subtitle="A simple pulse check on your team’s work.">{error && <p className="alert">{error}</p>}<div className="stats-grid"><Stat label="Projects" value={data?.counts.projects ?? '—'} icon="▦" tone="blue" /><Stat label="All tasks" value={data?.counts.total ?? '—'} icon="✓" tone="violet" /><Stat label="Completed" value={data?.counts.done ?? '—'} icon="↗" tone="green" /><Stat label="Overdue" value={data?.counts.overdue ?? '—'} icon="!" tone="orange" /></div><section className="panel chart-panel"><div className="panel-heading"><div><h2>Task status</h2><p className="muted">Tasks across this workspace</p></div></div><div className="chart"><Suspense fallback={<p className="muted">Loading chart…</p>}><AnalyticsChart data={chartData} /></Suspense></div></section><section className="panel"><div className="panel-heading"><div><h2>Team productivity</h2><p className="muted">Tasks completed by assigned teammate</p></div></div>{data?.teamProductivity.length ? data.teamProductivity.map((person) => <div className="productivity-row" key={person.user}><span className="mini-avatar">{initials(person.name)}</span><span>{person.name}</span><span className="muted">{person.completed} / {person.total} complete</span></div>) : <p className="muted">Assign tasks to teammates to see team progress.</p>}</section></Page>;
}

function Settings({ workspace, user, onUpdated }) {
  const [name, setName] = useState(workspace.name);
  const [description, setDescription] = useState(workspace.description || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    setName(workspace.name);
    setDescription(workspace.description || '');
  }, [workspace._id, workspace.name, workspace.description]);
  async function save(event) {
    event.preventDefault();
    try { await api.patch(`/workspaces/${workspace._id}`, { name, description }); setMessage('Workspace settings saved.'); setError(''); onUpdated(); }
    catch (requestError) { setError(errorMessage(requestError)); setMessage(''); }
  }
  async function deleteWorkspace() {
    if (!window.confirm(`Permanently delete "${workspace.name}" and its projects and tasks?`)) return;
    try {
      await api.delete(`/workspaces/${workspace._id}`);
      localStorage.removeItem('devflow-workspace');
      setMessage('');
      setError('');
      await onUpdated();
    } catch (requestError) { setError(errorMessage(requestError)); }
  }
  const canManage = ['owner', 'admin'].includes(workspace.role);
  return <Page title="Settings" subtitle="Manage your profile and workspace details.">{error && <p className="alert">{error}</p>}{message && <p className="success-message">{message}</p>}<section className="panel settings-panel"><div className="panel-heading"><div><h2>Your account</h2><p className="muted">Personal details associated with your account.</p></div></div><div className="settings-person"><span className="avatar large">{initials(user.name)}</span><div><b>{user.name}</b><small>{user.email}</small></div></div></section><section className="panel settings-panel"><div className="panel-heading"><div><h2>Workspace details</h2><p className="muted">Keep your team’s shared space recognizable.</p></div></div>{canManage ? <form className="form-stack settings-form" onSubmit={save}><label>Workspace name<input required minLength="2" maxLength="120" value={name} onChange={(event) => setName(event.target.value)} /></label><label>Description<textarea maxLength="500" rows="3" value={description} onChange={(event) => setDescription(event.target.value)} /></label><button className="button button-primary">Save changes</button></form> : <p className="muted">Only workspace admins can edit these details.</p>}</section>{workspace.role === 'owner' && <section className="panel danger-zone"><div><h2>Delete workspace</h2><p>This permanently removes all members, projects, tasks, comments, and workspace activity.</p></div><button className="button button-danger" onClick={deleteWorkspace}>Delete workspace</button></section>}</Page>;
}

function Page({ title, subtitle, action, children }) {
  return <><div className="page-heading"><div><h1>{title}</h1><p className="muted">{subtitle}</p></div>{action}</div>{children}</>;
}
function Stat({ label: title, value, icon, tone }) { return <article className="panel stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><span>{title}</span><strong>{value}</strong></div></article>; }
function EmptyState({ title, text, link, linkText }) { return <div className="empty-state"><span className="empty-icon">✳</span><h3>{title}</h3><p>{text}</p>{link && <Link className="subtle-link" to={link}>{linkText} →</Link>}</div>; }
function initials(name = '') { return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase(); }
function label(value) { return value.replace('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()); }
function timeAgo(value) { const minutes = Math.max(1, Math.floor((Date.now() - new Date(value).getTime()) / 60000)); return minutes < 60 ? `${minutes}m ago` : minutes < 1440 ? `${Math.floor(minutes / 60)}h ago` : `${Math.floor(minutes / 1440)}d ago`; }
function activityText(action) { return ({ 'workspace.created': 'created the workspace', 'project.created': 'created project', 'project.updated': 'updated project', 'task.created': 'created task', 'task.updated': 'updated task', 'task.comment_added': 'commented on task' })[action] || 'updated the workspace'; }

export default App;
