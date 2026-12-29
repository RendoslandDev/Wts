export interface Profile {
  name: string;
}

export interface Management {
  // add fields here
}

export const services: { profile: Profile; management: Management } = {
  profile: { name: "Western Transport Service" },
  management: {},
};

export const startingDate = new Date(1998, 8, 12);
export const presentDate = new Date(); // always today