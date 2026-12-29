export interface ICreateLocationRequest {
    name: string;
    timezone: string;
    address: {
        country: string;
        city: string;
        street: string;
        houseNumber: string;
        postalCode: string;
    };
}
