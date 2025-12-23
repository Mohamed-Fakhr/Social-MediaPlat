import {
  addEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  findEvent,
} from "../../model/Eventsmodel/eventsmodel.js";

import { Request, Response } from "express";

async function httpCreateEvent(req: Request, res: Response) {
  try {
    const eventData = req.body;
    if (
      !eventData.title ||
      !eventData.category ||
      !eventData.description ||
      !eventData.date ||
      !eventData.time ||
      !eventData.locationName ||
      !eventData.coverImage
    ) {
      return res.status(400).json({
        error: "Missing required fields",
        required:
          "title, category, description, date, time, locationName, and coverImage are required",
      });
    }
    console.log("Creating new event:", eventData);
    const newEvent = await addEvent(eventData);
    return res.status(201).json(newEvent);
  } catch (error) {
    return res.status(500).json({ error: "Failed to create event" });
  }
}

async function httpGetAllEvents(req: Request, res: Response) {
  try {
    console.log("Fetching all events...");
    const events = await getAllEvents();
    console.log("Events retrieved:", events);
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    return res.status(500).json({ error: "Failed to fetch events" });
  }
}

async function httpGetEvent(req: Request, res: Response) {
  try {
    const eventId = req.params.id;
    const event = await getEventById(eventId as string);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    return res.status(200).json(event);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch event" });
  }
}

// Update event
async function httpUpdateEvent(req: Request, res: Response) {
  try {
    const eventId = req.params.id;
    const updateData = req.body;

    const updatedEvent = await updateEvent(eventId as string, updateData);

    if (!updatedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }

    return res.status(200).json(updatedEvent);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update event" });
  }
}

// Delete event
async function httpDeleteEvent(req: Request, res: Response) {
  try {
    const eventId = req.params.id;
    const deletedEvent = await deleteEvent(eventId as string);

    if (!deletedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }

    return res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete event" });
  }
}

async function httpSearchEvents(req: Request, res: Response) {
  try {
    const { title, description, date, category } = req.query;

    // Build search criteria
    const searchCriteria: any = {};

    if (title) {
      searchCriteria.title = { $regex: title as string, $options: "i" };
    }
    if (description) {
      searchCriteria.description = {
        $regex: description as string,
        $options: "i",
      };
    }
    if (date) {
      searchCriteria.date = new Date(date as string);
    }
    if (category) {
      searchCriteria.category = category;
    }

    const events = await findEvent(searchCriteria);

    return res.status(200).json(events);
  } catch (error) {
    return res.status(500).json({ error: "Failed to search events" });
  }
}

// New calendar function

export {
  httpCreateEvent,
  httpGetAllEvents,
  httpGetEvent,
  httpUpdateEvent,
  httpDeleteEvent,
  httpSearchEvents,
};
