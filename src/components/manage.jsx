import SpotlightCard from './SpotlightCard';
import './manage.css';

const teamMembers = [
    { name: 'Ashneer Grover', role: 'Marketing team' },
    { name: 'Freedy lina', role: 'Developer team' },
    { name: 'Juliana Jack', role: 'Finance team' },
    { name: 'Liam Noah', role: 'Marketing team' },
    { name: 'Benjamin Lucas', role: 'Finance team' },
];

function Manage() {
    return (
        <section id="manage" className="manage-section">
            <div className="manage-container">

                <SpotlightCard
                    className="manage-card"
                    spotlightColor="rgba(31, 192, 16, 0.15)"
                >
                    <div className="card-top-bar">
                        <div className="window-dots">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                    </div>



                    <div className="card-body">
                        <div className="team-header">
                            <h3>Team at a galance</h3>
                            <button className="edit-btn">Edit</button>
                        </div>

                        <ul className="team-list">
                            {teamMembers.map((member, index) => (
                                <li key={index} className="team-row">
                                    <div className="member-info">
                                        <span className="member-name">{member.name}</span>
                                        <span className="member-role">{member.role}</span>
                                    </div>
                                    <span className="more-options">•••</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </SpotlightCard>


                <div className="manage-content">
                    <h1>Manage your team<br />in one place</h1>
                    <p>
                        "Streamline team management with our all-in-one solution. Keep
                        communication, tasks, and files organized and accessible from one
                        central location. Increase productivity and collaboration, and say
                        goodbye to disorganized work."
                    </p>
                    <button className="try-btn">Try for free</button>
                </div>

            </div>
        </section>
    );
}

export default Manage;