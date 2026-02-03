import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const stored = await AsyncStorage.getItem("events");
    if (stored) {
      setEvents(JSON.parse(stored));
    }
  };

  const saveEvents = async (updatedEvents) => {
    setEvents(updatedEvents);
    await AsyncStorage.setItem("events", JSON.stringify(updatedEvents));
  };

  const createEvent = (event) => {
    const updated = [...events, event];
    saveEvents(updated);
  };

  const likeEvent = (eventId, userId) => {
    const updated = events.map((e) =>
      e.id === eventId
        ? {
            ...e,
            likes: e.likes.includes(userId)
              ? e.likes.filter((id) => id !== userId)
              : [...e.likes, userId],
          }
        : e
    );
    saveEvents(updated);
  };

  const registerEvent = (eventId, userId) => {
    const updated = events.map((e) =>
      e.id === eventId && !e.registrations.includes(userId)
        ? { ...e, registrations: [...e.registrations, userId] }
        : e
    );
    saveEvents(updated);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        createEvent,
        likeEvent,
        registerEvent,
        saveEvents,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
