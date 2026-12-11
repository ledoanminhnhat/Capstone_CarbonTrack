export const ACTIVITY_LOGGED_EVENT = "ct-activity-logged";

export const notifyActivityLogged = () => window.dispatchEvent(new Event(ACTIVITY_LOGGED_EVENT));
