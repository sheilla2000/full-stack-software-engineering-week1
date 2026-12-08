export interface Community {
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: string;
}

export class CommunitiesService {
  private communities: Community[] = [
    {
      id: "1",
      name: "Garissa Tech Community",
      description: "Tech lovers in Garissa learning to code",
      type: "Tech",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "PLP Learners",
      description: "PLP Full Stack students",
      type: "Education",
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  findOne(id: string): Community | undefined {
    return this.communities.find((c) => c.id === id);
  }

  create(data: Omit<Community, "id" | "createdAt">): Community {
    const newCommunity: Community = {
      id: (this.communities.length + 1).toString(),
      createdAt: new Date().toISOString(),
      ...data,
    };
    this.communities.push(newCommunity);
    return newCommunity;
  }
}
