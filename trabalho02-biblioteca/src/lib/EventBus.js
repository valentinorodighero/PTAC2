const subscribers = {};

/**
 * Registers a callback for an event
 * Returns a function to unsubscribe
 */
export function subscribe(eventName, callback) {
    if (!subscribers[eventName]) {
        subscribers[eventName] = [];
    }

    subscribers[eventName].push(callback);

    return () => {
        subscribers[eventName] = subscribers[eventName].filter(
            (subscriber) => subscriber !== callback
        );
    }
}

    /**
     * Notifies all subscribers of an event
     */
export function emit(eventName, data) {
    if (!subscribers[eventName]) {
        return;
    }
    subscribers[eventName].forEach((callback) => {callback(data)});
}