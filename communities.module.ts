import { CommunitiesController } from "./communities.controller";
import { CommunitiesService } from "./communities.service";

export const CommunitiesModule = {
  controller: new CommunitiesController(),
  service: new CommunitiesService(),
};
