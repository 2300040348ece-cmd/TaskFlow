
import { LayoutDashboard, CheckSquare, Clock, Settings, Zap } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Zap size={23} /></div>
        <h2>TaskFlow</h2>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        <a className="nav-item active" href="#">
          <LayoutDashboard size={19} /> Dashboard
        </a>
        <a className="nav-item" href="#tasks">
          <CheckSquare size={19} /> My Tasks
        </a>
        <a className="nav-item" href="#pending">
          <Clock size={19} /> Pending
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-item" href="#settings">
          <Settings size={19} /> Settings
        </a>
        <div className="profile">
          <div className="avatar">M</div>
          <div>
            <strong>Mani</strong>
            <small>Workspace Owner</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

