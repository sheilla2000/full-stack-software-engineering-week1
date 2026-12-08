import { CommunitiesService, Community } from "./communities.service";

export class CommunitiesController {
  constructor(private service = new CommunitiesService()) {}

  getAll(search?: string): Community[] {
    return this.service.findAll(search);
  }

  getOne(id: string): Community | { error: string } {
    const found = this.service.findOne(id);
    if (!found) return { error: "Community not found - 404" };
    return found;
  }

  create(data: Omit<Community, "id" | "createdAt">): Community {
    return this.service.create(data);
  }
}
