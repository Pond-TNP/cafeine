// app/page.tsx

import './chat-page.css';
import Image from 'next/image';

export default function HomePage() {
  return (

    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', margin: 0, padding: 0 }}>
        <div className="sidebar">
            <div className="header">
                <div className="logo"></div>
                <div className="project-name">Carefeine</div>
            </div>

            <div className="search-bar">
                <input type="text" placeholder="Search" />
            </div>

            <div className="chat-section">
                <h3>Chat</h3>
                <div className="chat-list">
                    <div className="chat-date-group">
                        <h4>Today</h4>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXXXXXXXX</div>
                    </div>
                    <div className="chat-date-group">
                        <h4>Yesterday</h4>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXX</div>
                    </div>
                    <div className="chat-date-group">
                        <h4>Previousday</h4>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXXX</div>
                    </div>
                     <div className="chat-date-group">
                        <h4>Older</h4>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXXX</div>
                        <div className="chat-item">XXXXXXXX</div>
                    </div>
                    <div className="chat-date-group">
                        <h4>Before That</h4>
                        <div className="chat-item">XXXXXXXXXXXXXXXXXXXXXXXXXX</div>
                    </div>
                </div>
            </div>

            <div className="profile-section">
                <div className="profile-pic"></div>
                <div className="profile-name">FName LName</div>
            </div>
        </div>

        <div className="main-content">
            <div className="chat-messages">
                <div className="message-bubble received">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </div>
                <div className="message-bubble sent">
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </div>
                <div className="message-bubble received">
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </div>
                 <div className="message-bubble sent">
                    Nisi ut aliquip ex ea commodo consequat.
                </div>
                 <div className="message-bubble received">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.
                </div>
                 <div className="message-bubble sent">
                    Dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </div>
            </div>
            <div className="message-input-container">
                <input type="text" className="message-input" placeholder="Send a Message" />
            </div>
        </div>
    </div>
  );
}