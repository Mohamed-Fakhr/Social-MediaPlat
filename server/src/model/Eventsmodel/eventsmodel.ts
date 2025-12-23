import Event from "./eventsmongo.js";
interface IEvent {
  title: string;
  category: string;
  privacy: string;
  description: string;
  date: Date;
  time: string;
  locationName: string;
  address?: string;
  ticketPrice?: number;
  maxAttendees?: number;
  coverImage: string;
  createdBy: string;
  attendees?: string[];
}

async function addEvent(newEvent: IEvent) {
  try {
    if (
      !newEvent.title ||
      !newEvent.category ||
      !newEvent.description ||
      !newEvent.date ||
      !newEvent.time ||
      !newEvent.locationName ||
      !newEvent.coverImage ||
      !newEvent.createdBy
    ) {
      throw new Error("Missing required fields");
    }

    const event = await Event.create(newEvent);
    console.log("Event added successfully:", event);
    return event;
  } catch (error) {
    console.error("Error adding event:", error);
  }
}

async function getAllEvents() {
  try {
    const events = await Event.find()
      .populate("createdBy", "username")
      .populate("attendees", "username");

    if (!events) {
      throw new Error("No events found");
    }

    console.log("Events fetched successfully:", events);
    return events;
  } catch (error) {
    console.error("Error fetching events:", error);
    throw error; // Propagate the error to the caller
  }
}

// Get event by ID
async function getEventById(eventId: string) {
  try {
    return await Event.findById(eventId)
      .populate("createdBy", "username")
      .populate("attendees", "username");
  } catch (error) {
    console.error("Error adding event:", error);
  }
}

// Update event
async function updateEvent(eventId: string, updateData: Partial<IEvent>) {
  try {
    return await Event.findByIdAndUpdate(eventId, updateData, { new: true });
  } catch (error) {
    console.error("Error adding event:", error);
  }
}
async function findEvent(searchCriteria: any) {
  try {
    return await Event.find(searchCriteria)
      .populate("createdBy", "username")
      .populate("attendees", "username");
  } catch (error) {
    console.error("Error adding event:", error);
  }
}

async function deleteEvent(eventId: string) {
  try {
    return await Event.findByIdAndDelete(eventId);
  } catch (error) {
    console.error("Error adding event:", error);
  }
}

export {
  addEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  findEvent,
  deleteEvent,
};
