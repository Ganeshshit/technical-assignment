import "./HomePage.css";

export default function HomePage() {
    return (
        <div className="home-wrapper">
            <div className="home-card">
                {/* Header */}
                <h1 className="home-title">Task Board Management System</h1>
                <p className="home-subtitle">
                    Organize your projects efficiently using Boards, Columns, and Tasks.
                </p>

                {/* Dummy Credentials */}
                <div className="credentials-box">
                    <h3>Demo Credentials</h3>
                    <p><strong>Username/email:</strong>shitganesh40@gmail.com</p>
                    <p><strong>Password:</strong>Ganesh@123</p>
                </div>

                {/* Workflow Section */}
                <div className="workflow-box">
                    <h3>Project Workflow</h3>
                    <ol>
                        <li>Register Account</li>
                        <li>Login to Dashboard</li>
                        <li>Create Board</li>
                        <li>Create Columns (To Do / In Progress / Done)</li>
                        <li>Create Tasks</li>
                        <li>Assign Tasks to Columns</li>
                        <li>Set Task Priority (Low / Medium / High)</li>
                        <li>Track Progress</li>
                    </ol>
                </div>

                {/* Buttons */}
                <div className="home-actions">
                    <a href="/register" className="btn primary">Register</a>
                    <a href="/login" className="btn secondary">Login</a>
                </div>
            </div>
        </div>
    );
}
