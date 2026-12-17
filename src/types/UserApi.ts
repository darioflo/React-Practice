export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: ApiAddress;
  phone: string;
  website: string;
  company: ApiCompany;
}

export interface ApiAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface ApiCompany {
  name: string;
  catchPhrase: string;
  bs: string;
}
