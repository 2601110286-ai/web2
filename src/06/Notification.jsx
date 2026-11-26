import React from "react";

class Notification extends React.Component {
    render() {
        return (
            <div className="notification">
                <span className="notification-icon">
                    🔔
                </span>

                <span className="notification-message">
                    {this.props.message}
                </span>
            </div>
        );
    }
}

export default Notification;