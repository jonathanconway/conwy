import { TypeOfConst } from "../utils/enum";

export const TrackingEvents = {
  Click: "click",
};

export type TrackingEvent = TypeOfConst<typeof TrackingEvents>;
