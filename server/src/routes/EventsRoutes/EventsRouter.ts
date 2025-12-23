import express from "express";
import {
  httpCreateEvent,
  httpGetAllEvents,
  httpGetEvent,
  httpUpdateEvent,
  httpDeleteEvent,
  httpSearchEvents,
} from "./EventsController.js";

const router = express.Router();

router.get("/", httpGetAllEvents);
router.post("/", httpCreateEvent);
router.get("/search", httpSearchEvents);
router.get("/:id", httpGetEvent);
router.put("/:id", httpUpdateEvent);
router.delete("/:id", httpDeleteEvent);

export default router;
