const VAPID_PUBLIC_KEY = "BHU-LEqhmqet_gUC2kACsyqUZSP4j7jF44ZHEUX4DiWhwAY19yYSKHasvpONVaHAQFN9HjvCTJzskLKbeeWO_fE";

function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

export async function subscribeUser() {
    // 1. Wait for the background brain to be ready
    const register = await navigator.serviceWorker.ready;
    
    // 2. Ask the browser for permission
    const subscription = await register.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
    });

    // 3. Save this user to your database
    const response = await fetch('http://localhost:8000/api/users/register', {
        method: 'POST',
        body: JSON.stringify({
            name: "User_" + Math.floor(Math.random() * 1000), 
            subscription: subscription,
            reminderTime: "00:00",
            medicineName: "System Setup"
        }),
        headers: { 'Content-Type': 'application/json' }
    });
    
    const result = await response.json();
    console.log("Registered User ID:", result.data._id);
    alert("System Ready! Save the ID from console to your App.js");
}