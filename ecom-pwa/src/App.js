import React from 'react';

function App() {
  return (
    <div>
      <h1>🛒 Welcome to ShopPWA</h1>
      <button onClick={enableNotifications}>Enable Notifications</button>
    </div>
  );
}

function enableNotifications() {
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      navigator.serviceWorker.getRegistration().then(reg => {
        reg.showNotification("Welcome!", {
          body: "Thank you for enabling notifications 🎉",
          icon: "/public/icons/icon-192.png"
        });
      });
    }
  });
}

export default App;
