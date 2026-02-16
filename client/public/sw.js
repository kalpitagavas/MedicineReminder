self.addEventListener('push', function(event) {
    const data = event.data.json();
    
    // Change 'option' to 'options' here!
    const options = { 
        body: data.body,
        icon: 'https://cdn-icons-png.flaticon.com/512/822/822143.png',
        badge: 'https://cdn-icons-png.flaticon.com/512/822/822143.png',
        data: data.data 
    };

    event.waitUntil(
        // Now 'options' here matches the name above
        self.registration.showNotification(data.title, options)
    );
});